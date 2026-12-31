"""Comprehensive unit & regression tests for the Not Boring Economics v5.4 pipeline."""

from __future__ import annotations

import json
import re
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SCRIPTS_DIR = ROOT / "scripts"
HOOKS_DIR = ROOT / ".agents" / "skills" / "nbe-yt-hooks"

if str(SCRIPTS_DIR) not in sys.path:
    sys.path.insert(0, str(SCRIPTS_DIR))
if str(HOOKS_DIR) not in sys.path:
    sys.path.insert(0, str(HOOKS_DIR))

import audit_script_craft  # noqa: E402
import hookscore  # noqa: E402
import pre_flight_lint  # noqa: E402
import render_episode_stills  # noqa: E402
import tts_pronunciation  # noqa: E402


class TestV54Pipeline(unittest.TestCase):
    def test_tts_pronunciation_roundtrip(self) -> None:
        display = "Every startup buys .ai and .io domains under Identity Digital's deal."
        overrides = {"Identity Digital's": "run by Identity Digital"}
        tts_text, spans = tts_pronunciation.build_tts_text(display, overrides=overrides)
        self.assertIn("dot A I", tts_text)
        self.assertIn("dot I O", tts_text)
        self.assertIn("run by Identity Digital", tts_text)
        self.assertNotIn("dot-AI", display)

        # Simulate word timestamps on expanded tts_text
        tokens = tts_text.split()
        aligned = [
            {"word": tok, "startSec": round(i * 0.25, 2), "endSec": round((i + 1) * 0.25, 2)}
            for i, tok in enumerate(tokens)
        ]
        remapped = tts_pronunciation.remap_aligned_words(aligned, display, spans)
        words = [w["word"] for w in remapped]
        self.assertIn(".ai", words)
        self.assertIn(".io", words)
        self.assertNotIn("dot", [w.lower() for w in words])
        for w in remapped:
            self.assertLessEqual(w["startSec"], w["endSec"])

    def test_hookscore_calibrated_for_economics(self) -> None:
        hooks = [
            "Your $160 .ai startup fee pays half a tiny Caribbean island's entire national budget.",
            "Starbucks holds $1.7 billion of your cash at zero percent interest — and never pays you a dime.",
            "Rolex refuses to sell you a $10,000 watch even when you walk in with cash.",
        ]
        for h in hooks:
            res = audit_script_craft.score_hook(h)
            self.assertIsNotNone(res)
            self.assertGreaterEqual(res["score"], 65, f"Expected >=65 for natural econ hook: {h} -> {res}")

    def test_audit_script_craft_v54_hazards_and_strict_gates(self) -> None:
        hazards = audit_script_craft.audit_tts_hazards(
            "Reports show dot-AI grew cautiously while a single-trader won Identity Digital's contract."
        )
        self.assertGreaterEqual(hazards["errorCount"], 1, f"Expected ERROR on dot-AI leak: {hazards}")
        self.assertGreaterEqual(hazards["warningCount"], 2, f"Expected slur warnings: {hazards}")

        # Verify v54_strict catches 3-sent >=6 number wall, 0 Short pauses, <105w Short, and N-1 stem clone
        bad_chs = {
            "ch01": "Your startup fee goes to Anguilla. In 2023 it made $32M, in 2024 $38M, in 2025 $85M, 47.5%, $134M, and 51.5% across 15,000 people.",
            "ch02": "Another chapter without direct viewer address at all. " * 22,
            "ch03": "A second straight middle chapter without direct viewer address. " * 22,
        }
        bad_vts = {"short1": "Short one has no pause marker and too few words about dot-AI."}
        errs, _, _ = audit_script_craft.audit_script_spec(
            bad_chs,
            bad_vts,
            {"short1": "Bad Short"},
            strict=True,
            v54_strict=True,
            prev_ch01_opener="Your startup pays a hidden landlord.",
        )
        joined = "\n".join(errs)
        self.assertIn("N-1 2-word opener stem", joined)
        self.assertIn("consecutive middle chapters with 0 'you'", joined)
        self.assertIn("dot-AI", joined)
        self.assertIn("PAUSE", joined)

    def test_pre_flight_lint_jsx_arrow_and_ep25_clean(self) -> None:
        sample = '<IslandDomainDiorama subtitle="GLOBAL DNS -> ISLAND TREASURY" editorialLayer={{ notes: [] }} />'
        tags = list(pre_flight_lint._iter_jsx_tags(sample, re.compile(r"<[A-Za-z0-9_]*Diorama\b")))
        self.assertEqual(len(tags), 1)
        self.assertIn("editorialLayer=", tags[0].attrs)

        res = subprocess.run(
            [sys.executable, str(SCRIPTS_DIR / "pre_flight_lint.py"), "--episode", "ep25", "--pre-still"],
            cwd=str(ROOT),
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(res.returncode, 0, f"EP25 pre-still lint failed:\n{res.stdout}\n{res.stderr}")
        payload = json.loads(res.stdout)
        self.assertTrue(payload["ok"])
        self.assertEqual(payload["errorCount"], 0)

    def test_render_episode_stills_diorama_frames_and_roi(self) -> None:
        diorama_frames = render_episode_stills.parse_diorama_3d_frames("ep25", "ch05", "Ep25Ch05IslandDiorama")
        self.assertEqual(diorama_frames, 768)
        mid = render_episode_stills._diorama_safe_midpoint(0, 1200, diorama_frames, 2178)
        self.assertGreaterEqual(mid, 120)
        self.assertLess(mid, diorama_frames)

    def test_session_brief_and_timeline_summary_budgets(self) -> None:
        sb = subprocess.run(
            [sys.executable, str(SCRIPTS_DIR / "session_brief.py"), "--episode", "auto"],
            cwd=str(ROOT),
            capture_output=True,
            text=True,
            check=True,
        )
        self.assertLess(len(sb.stdout.encode("utf-8")), 3072, "session_brief.py must stay < 3 KB")
        data = json.loads(sb.stdout)
        reg = json.loads((ROOT / "data" / "episode_registry.json").read_text(encoding="utf-8"))
        completed = [e for e in (reg.get("episodes") or []) if e.get("status") == "completed"]
        last_num = max(int(str(e["id"]).lower().lstrip("ep")) for e in completed)
        self.assertEqual(data["episode"], f"ep{last_num + 1:02d}")
        self.assertEqual(len(data["nextBgmActs"]), 1)
        last_bgm = (completed[-1].get("bgmActs") or [None])[0]
        if last_bgm:
            self.assertNotEqual(data["nextBgmActs"][0], last_bgm)

        ts = subprocess.run(
            [sys.executable, str(SCRIPTS_DIR / "timeline_summary.py"), "--episode", "ep25"],
            cwd=str(ROOT),
            capture_output=True,
            text=True,
            check=True,
        )
        self.assertLess(len(ts.stdout.encode("utf-8")), 2048, "timeline_summary.py must stay < 2 KB")
        tdata = json.loads(ts.stdout)
        self.assertEqual(len(tdata["chapters"]), 7)
        self.assertEqual(len(tdata["verticals"]), 2)

    def test_scaffold_and_closeout_dry_runs(self) -> None:
        sc = subprocess.run(
            [sys.executable, str(SCRIPTS_DIR / "scaffold_episode_tsx.py"), "--episode", "ep25", "--dry-run"],
            cwd=str(ROOT),
            capture_output=True,
            text=True,
            check=True,
        )
        self.assertIn("ep25", sc.stdout)

        proof_dir = ROOT / "out" / "proof_ep25"
        if proof_dir.exists():
            co = subprocess.run(
                [
                    sys.executable,
                    str(SCRIPTS_DIR / "closeout_episode.py"),
                    "finalize",
                    "--episode",
                    "ep25",
                    "--run-id",
                    "52446066058",
                    "--proof-dir",
                    str(proof_dir),
                    "--bgm-act-count",
                    "1",
                    "--dry-run",
                ],
                cwd=str(ROOT),
                capture_output=True,
                text=True,
                check=True,
            )
            self.assertIn("PASS", co.stdout)

    def test_qa_thumbnail_compare_ab(self) -> None:
        t25 = ROOT / "Final" / "Episode 25" / "Ep25_Thumb_A.png"
        t24 = ROOT / "Final" / "Episode 24" / "Ep24_Thumb_A.png"
        with tempfile.TemporaryDirectory() as tmp:
            out_dir = Path(tmp) / "ab"
            res = subprocess.run(
                [
                    sys.executable,
                    str(SCRIPTS_DIR / "qa_thumbnail.py"),
                    "--episode",
                    "ep26",
                    "--compare-ab",
                    str(t25),
                    str(t24),
                    "--out-dir",
                    str(out_dir),
                    "--no-fail",
                ],
                cwd=str(ROOT),
                capture_output=True,
                text=True,
                check=True,
            )
            board = out_dir / "gate_a_ab_board.png"
            self.assertTrue(board.exists() and board.stat().st_size > 10000)
            parsed = json.loads(res.stdout)
            self.assertIn("optA", parsed)
            self.assertIn("optB", parsed)
            self.assertEqual(parsed["optA"]["checks"]["palette_repeat_check"]["bgFamily"], "SKY_TEAL")
            self.assertEqual(parsed["optB"]["checks"]["palette_repeat_check"]["bgFamily"], "WARM_CREAM")
            self.assertFalse(parsed["optA"]["checks"]["palette_repeat_check"]["pass"])
            self.assertFalse(parsed["optB"]["checks"]["palette_repeat_check"]["pass"])


if __name__ == "__main__":
    unittest.main()
