#!/usr/bin/env node
/**
 * Persistent-browser batch still renderer for Not Boring Economics (v4.2).
 *
 * Uses already-installed `@remotion/renderer` (`openBrowser`, `getCompositions`,
 * `selectComposition`, `renderStill`) to reuse ONE headless Chromium instance
 * and cached composition metadata across all episode stills — eliminating
 * dozens of cold browser launches and 30s timeout flakes.
 *
 * Usage:
 *   node scripts/render_stills_batch.mjs --bundle out/ep07-bundle --jobs out/ep07_stills/_jobs.json --concurrency 2
 */

import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import {
  getCompositions,
  openBrowser,
  renderStill,
  selectComposition,
} from "@remotion/renderer";

function parseArgs(argv) {
  const args = {
    bundle: "",
    jobs: "",
    concurrency: 2,
    timeoutMs: 60000,
    gl: "swangle",
  };
  for (let i = 0; i < argv.length; i++) {
    const k = argv[i];
    const v = argv[i + 1];
    if (k === "--bundle" && v) {
      args.bundle = v;
      i++;
    } else if (k === "--jobs" && v) {
      args.jobs = v;
      i++;
    } else if (k === "--concurrency" && v) {
      args.concurrency = Math.max(1, Number.parseInt(v, 10) || 2);
      i++;
    } else if (k === "--timeout-ms" && v) {
      args.timeoutMs = Math.max(15000, Number.parseInt(v, 10) || 60000);
      i++;
    } else if (k === "--gl" && v) {
      args.gl = v;
      i++;
    }
  }
  if (!args.bundle || !args.jobs) {
    console.error(
      "Usage: node scripts/render_stills_batch.mjs --bundle <bundleDir> --jobs <jobs.json> [--concurrency 2] [--timeout-ms 60000] [--gl swangle]"
    );
    process.exit(2);
  }
  return args;
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const serveUrl = path.resolve(opts.bundle);
  const jobsPath = path.resolve(opts.jobs);
  const jobs = JSON.parse(fs.readFileSync(jobsPath, "utf8"));

  if (!Array.isArray(jobs) || jobs.length === 0) {
    console.log(JSON.stringify({ rendered: 0, elapsedSec: 0, failures: [] }));
    return;
  }

  const t0 = Date.now();
  const chromiumOptions = { gl: opts.gl };
  const browser = await openBrowser("chrome", {
    chromiumOptions,
    logLevel: "error",
  });

  const failures = [];
  let rendered = 0;

  try {
    const tBrowser = ((Date.now() - t0) / 1000).toFixed(1);
    console.log(`[batch] Chromium ready in ${tBrowser}s (gl=${opts.gl}, concurrency=${opts.concurrency}, jobs=${jobs.length})`);

    // Discover all compositions once using the shared browser instance
    const compMap = new Map();
    try {
      const comps = await getCompositions(serveUrl, {
        puppeteerInstance: browser,
        chromiumOptions,
        timeoutInMilliseconds: opts.timeoutMs,
        logLevel: "error",
      });
      for (const c of comps) {
        compMap.set(c.id, c);
      }
      console.log(`[batch] Cached ${compMap.size} compositions in ${((Date.now() - t0) / 1000).toFixed(1)}s`);
    } catch (err) {
      console.warn(`[batch] getCompositions fallback to per-id selectComposition: ${err?.message || err}`);
    }

    // Ensure every needed compId is cached before fanning out workers
    const uniqueIds = [...new Set(jobs.map((j) => j.comp))];
    for (const id of uniqueIds) {
      if (!compMap.has(id)) {
        const comp = await selectComposition({
          serveUrl,
          id,
          puppeteerInstance: browser,
          chromiumOptions,
          timeoutInMilliseconds: opts.timeoutMs,
          logLevel: "error",
        });
        compMap.set(id, comp);
      }
    }

    const renderOne = async (job) => {
      const composition = compMap.get(job.comp);
      if (!composition) {
        throw new Error(`Composition '${job.comp}' not found in bundle`);
      }
      const outPath = path.resolve(job.output);
      fs.mkdirSync(path.dirname(outPath), { recursive: true });
      const st = Date.now();
      await renderStill({
        composition,
        serveUrl,
        output: outPath,
        frame: Number(job.frame),
        imageFormat: "png",
        puppeteerInstance: browser,
        chromiumOptions,
        timeoutInMilliseconds: opts.timeoutMs,
        overwrite: true,
        logLevel: "error",
      });
      const dt = Date.now() - st;
      rendered += 1;
      console.log(`[still] ${path.basename(outPath)} (${job.comp} f${job.frame}) [${dt}ms]`);
    };

    // Bounded concurrent pool sharing ONE Chromium instance
    let cursor = 0;
    const retryQueue = [];
    const workerCount = Math.min(opts.concurrency, jobs.length);
    const workers = Array.from({ length: workerCount }, async () => {
      while (true) {
        const idx = cursor++;
        if (idx >= jobs.length) break;
        const job = jobs[idx];
        try {
          await renderOne(job);
        } catch (err) {
          console.warn(`[batch] Retry queued for ${path.basename(job.output)}: ${err?.message || err}`);
          retryQueue.push(job);
        }
      }
    });
    await Promise.all(workers);

    // Sequential retry pass for any transient tab glitch
    for (const job of retryQueue) {
      try {
        await renderOne(job);
      } catch (err) {
        failures.push(`${job.kind || "still"}:${job.comp}@f${job.frame} (${path.basename(job.output)}): ${err?.message || err}`);
      }
    }
  } finally {
    try {
      await browser.close({ silent: true });
    } catch {
      // ignore close errors during shutdown
    }
  }

  const elapsedSec = Number(((Date.now() - t0) / 1000).toFixed(1));
  console.log(JSON.stringify({ rendered, total: jobs.length, elapsedSec, failures }));
  if (failures.length > 0) {
    console.error("[batch] Failed stills:\n" + failures.join("\n"));
    process.exit(1);
  }
}

main().catch((err) => {
  console.error("[batch] Fatal error:", err?.stack || err);
  process.exit(1);
});
