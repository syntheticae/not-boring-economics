import timelineRaw from "../../../data/ep24_timeline.json";
import type { PauseBloomWindow, SfxCue } from "../../../components/nbe/CinemaAudioBedNBE";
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
  silenceDipsSec?: Array<[number, number]>;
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
  bgmMode?: string;
  totalFrames: number;
  totalDurationSec: number;
  chapters: ChapterTimeline[];
};

export const EP24_CHAPTER_COMP_IDS: Record<string, string> = {
  ch01: "Ep24Ch01ColdOpen",
  ch02: "Ep24Ch02DeliveryTrap",
  ch03: "Ep24Ch03ShortReversal",
  ch04: "Ep24Ch04CongressAndCourt",
  ch05: "Ep24Ch05VaultDiorama3D",
  ch06: "Ep24Ch06VolatilityParadox",
  ch07: "Ep24Ch07ModernLegacy",
};

export const EP24_TIMELINE = timelineRaw as unknown as EpisodeTimeline;

export function getEp24Chapter(id: string): ChapterTimeline {
  const found = EP24_TIMELINE.chapters.find((c) => c.id === id);
  if (!found) {
    throw new Error(`Missing chapter ${id} in ep24_timeline.json`);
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

export function sliceSubShots(beat: BeatSpec, maxLen = 138): SubBeatSpec[] {
  const total = Math.max(1, beat.durationFrames);
  if (total <= maxLen) {
    return [{ id: `${beat.id}_s01`, startFrame: 0, durationFrames: total }];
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
  const fps = EP24_TIMELINE.fps || 30;
  const beatStartSec = beat.startFrame / fps;
  const beatEndSec = beat.endFrame / fps;
  return Math.min(
    Math.max(0, beat.durationFrames - 18),
    findWordFrame(ch.words, keyword, beatStartSec, fps, fallbackFrame, beatEndSec),
  );
}

const TRANSITION_SFX = [
  "audio/sfx/sfx_whoosh_tight.wav",
  "audio/sfx/sfx_paper_slide.wav",
  "audio/sfx/sfx_card_slap.wav",
];

/** Cap 16:9 transition SFX <= 0.22 so single-pass loudnorm hits -14 LUFS cleanly. */
export function buildBeatSfx(beats: BeatSpec[], extra: SfxCue[] = []): SfxCue[] {
  const cues: SfxCue[] = beats.map((b, i) => ({
    frame: Math.max(0, b.startFrame),
    src: TRANSITION_SFX[i % TRANSITION_SFX.length],
    volume: i === 0 ? 0.22 : 0.2,
    durationFrames: 18,
  }));
  return [...cues, ...extra].sort((a, b) => a.frame - b.frame);
}

/** Natural +2.0 dB studio music bloom windows across chapter beat boundaries so CC0 music breathes. */
export function buildBeatBlooms(beats: BeatSpec[]): PauseBloomWindow[] {
  return beats.slice(1).map((b) => ({
    startFrame: Math.max(12, b.startFrame - 6),
    endFrame: b.startFrame + 16,
    fadeFrames: 8,
  }));
}
