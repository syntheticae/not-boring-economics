import timelineRaw from "../../../data/ep04_verticals_timeline.json";
import type { SfxCue } from "../../../components/nbe/CinemaAudioBedNBE";
import type { BeatSpec, WordTiming } from "../../../lib/autoBeatTimeline";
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

export const EP04_VERTICAL_COMP_IDS: Record<string, string> = {
  teaser1: "Ep04Teaser1Vertical",
  short1: "Ep04Short1Vertical",
  short2: "Ep04Short2Vertical",
};

export const EP04_VERTICALS_TIMELINE = timelineRaw as unknown as VerticalPackTimeline;

export function getEp04Vertical(id: string): VerticalTimeline {
  const found = EP04_VERTICALS_TIMELINE.verticals.find((v) => v.id === id);
  if (!found) {
    throw new Error(`Missing vertical '${id}' in ep04_verticals_timeline.json`);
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

export function vWordCueLocal(
  clip: VerticalTimeline,
  beat: BeatSpec,
  keyword: string,
  fallbackFrame = 12,
): number {
  const fps = EP04_VERTICALS_TIMELINE.fps || 30;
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
    volume: i === 0 ? 0.32 : 0.24,
    durationFrames: 16,
  }));
  return [...cues, ...extra].sort((a, b) => a.frame - b.frame);
}

export function splitHalf(dur: number): [number, number] {
  const first = Math.floor(dur / 2);
  return [first, dur - first];
}
