import timelineRaw from "../../../data/ep25_verticals_timeline.json";
import type { PauseBloomWindow, SfxCue } from "../../../components/nbe/CinemaAudioBedNBE";
import type { BeatSpec, SubBeatSpec, WordTiming } from "../../../lib/autoBeatTimeline";
import { findWordFrame } from "../../../lib/autoBeatTimeline";

export type VerticalTimeline = {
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
  maxBeatSec: number;
  pauseWindowsSec?: Array<[number, number]>;
  brollDurationSec?: number;
  beats: BeatSpec[];
  words: WordTiming[];
};

export type VerticalPackTimeline = {
  episode: string;
  voice: string;
  model: string;
  fps: number;
  width: number;
  height: number;
  verticals: VerticalTimeline[];
};

export const EP25_VERTICAL_COMP_IDS: Record<string, string> = {
  short1: "Ep25Short1Vertical",
  short2: "Ep25Short2Vertical",
};

export const EP25_VERTICALS_TIMELINE = timelineRaw as unknown as VerticalPackTimeline;

export function getEp25Vertical(id: string): VerticalTimeline {
  const found = EP25_VERTICALS_TIMELINE.verticals.find((v) => v.id === id);
  if (!found) {
    throw new Error(`Missing vertical '${id}' in ep25_verticals_timeline.json`);
  }
  return found;
}

export function getVBeat(clip: VerticalTimeline, role: string): BeatSpec {
  const found = clip.beats.find((b) => b.role === role || b.id === role);
  if (!found) {
    throw new Error(`Missing beat '${role}' in vertical ${clip.id}`);
  }
  return found;
}

export function sliceVSubShots(beat: BeatSpec, maxLen = 92): SubBeatSpec[] {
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

export function vWordCueLocal(
  clip: VerticalTimeline,
  beat: BeatSpec,
  keyword: string,
  fallbackFrame = 12,
): number {
  const fps = EP25_VERTICALS_TIMELINE.fps || 30;
  return Math.min(
    Math.max(0, beat.durationFrames - 10),
    findWordFrame(clip.words, keyword, beat.startFrame / fps, fps, fallbackFrame, beat.endFrame / fps),
  );
}

const TRANSITION_SFX = [
  "audio/sfx/sfx_whoosh_tight.wav",
  "audio/sfx/sfx_card_slap.wav",
  "audio/sfx/sfx_paper_slide.wav",
];

export function buildVerticalSfx(beats: BeatSpec[], extra: SfxCue[] = []): SfxCue[] {
  const cues: SfxCue[] = beats.map((b, i) => ({
    frame: Math.max(0, b.startFrame),
    src: TRANSITION_SFX[i % TRANSITION_SFX.length],
    volume: i === 0 ? 0.22 : 0.2,
    durationFrames: 16,
  }));
  return [...cues, ...extra].sort((a, b) => a.frame - b.frame);
}

export function buildVerticalBlooms(beats: BeatSpec[]): PauseBloomWindow[] {
  return beats.slice(1).map((b) => ({
    startFrame: Math.max(10, b.startFrame - 5),
    endFrame: b.startFrame + 14,
    fadeFrames: 6,
  }));
}
