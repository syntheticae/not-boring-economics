import timelineRaw from "../../../data/ep06_timeline.json";
import type { SfxCue } from "../../../components/nbe/CinemaAudioBedNBE";
import type { BeatSpec, SubBeatSpec, WordTiming } from "../../../lib/autoBeatTimeline";
import { findWordFrame } from "../../../lib/autoBeatTimeline";

export type ChapterTimeline = {
  id: string;
  compId: string;
  title: string;
  voSrc: string;
  bgmSrc: string;
  voDurationSec: number;
  durationFrames: number;
  durationSec: number;
  alignmentEngine: string;
  maxInternalSilenceSec: number;
  startSecInMaster: number;
  brollDurationSec?: number;
  beats: BeatSpec[];
  words: WordTiming[];
};

export type EpisodeTimeline = {
  episode: string;
  title: string;
  thumbnail: string;
  voice: string;
  model: string;
  fps: number;
  totalFrames: number;
  totalDurationSec: number;
  chapters: ChapterTimeline[];
};

export const EP06_CHAPTER_COMP_IDS: Record<string, string> = {
  ch01: "Ep06Ch01ColdOpen",
  ch02: "Ep06Ch02MozartTrap",
  ch03: "Ep06Ch03WageLink",
  ch04: "Ep06Ch04ChartOfCentury",
  ch05: "Ep06Ch05FactoryVsChair3D",
  ch06: "Ep06Ch06ThePlotTwist",
  ch07: "Ep06Ch07VerdictAndAI",
};

export const EP06_TIMELINE = timelineRaw as unknown as EpisodeTimeline;

export function getEp06Chapter(id: string): ChapterTimeline {
  const found = EP06_TIMELINE.chapters.find((c) => c.id === id);
  if (!found) {
    throw new Error(`Missing chapter ${id} in ep06_timeline.json`);
  }
  return found;
}

export function getBeat(ch: ChapterTimeline, role: string): BeatSpec {
  const found = ch.beats.find((b) => b.role === role || b.id === role);
  if (!found) {
    throw new Error(`Missing beat '${role}' in chapter ${ch.id}`);
  }
  return found;
}

export function sliceSubShots(beat: BeatSpec, maxLen = 150): SubBeatSpec[] {
  const total = Math.max(1, beat.durationFrames);
  if (total <= maxLen) {
    return [{ id: `${beat.id}_s01`, startFrame: 0, durationFrames: total }];
  }
  const src = beat.subBeats && beat.subBeats.length > 0 ? beat.subBeats : null;
  if (src && src.every((s) => s.durationFrames <= maxLen)) {
    return src;
  }
  const count = Math.ceil(total / maxLen);
  const base = Math.floor(total / count);
  const rem = total - base * count;
  const out: SubBeatSpec[] = [];
  let cursor = 0;
  for (let i = 0; i < count; i++) {
    const dur = base + (i < rem ? 1 : 0);
    out.push({ id: `${beat.id}_s${String(i + 1).padStart(2, "0")}`, startFrame: cursor, durationFrames: dur });
    cursor += dur;
  }
  return out;
}

export function wordCueLocal(
  ch: ChapterTimeline,
  beat: BeatSpec,
  keyword: string,
  fallbackFrame = 18,
): number {
  const fps = EP06_TIMELINE.fps || 30;
  const beatStartSec = beat.startFrame / fps;
  const beatEndSec = beat.endFrame / fps;
  return Math.min(
    Math.max(0, beat.durationFrames - 18),
    findWordFrame(ch.words, keyword, beatStartSec, fps, fallbackFrame, beatEndSec),
  );
}

export const wordFrame = wordCueLocal;

const TRANSITION_SFX = [
  "audio/sfx/sfx_whoosh_tight.wav",
  "audio/sfx/sfx_paper_slide.wav",
  "audio/sfx/sfx_card_slap.wav",
];

export function buildBeatSfx(beats: BeatSpec[], extra: SfxCue[] = []): SfxCue[] {
  const cues: SfxCue[] = beats.map((b, i) => ({
    frame: Math.max(0, b.startFrame),
    src: TRANSITION_SFX[i % TRANSITION_SFX.length],
    volume: i === 0 ? 0.3 : 0.28,
    durationFrames: 18,
  }));
  return [...cues, ...extra].sort((a, b) => a.frame - b.frame);
}

export function evenSlices(total: number, parts: number): Array<{ start: number; dur: number }> {
  const n = Math.max(1, parts);
  const base = Math.floor(total / n);
  const rem = total - base * n;
  const out: Array<{ start: number; dur: number }> = [];
  let cursor = 0;
  for (let i = 0; i < n; i++) {
    const dur = base + (i < rem ? 1 : 0);
    out.push({ start: cursor, dur });
    cursor += dur;
  }
  return out;
}
