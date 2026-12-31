import type { PauseBloomWindow, SfxCue } from "../components/nbe/CinemaAudioBedNBE";
import type { BeatSpec, SubBeatSpec, WordTiming } from "./autoBeatTimeline";
import { findWordFrame } from "./autoBeatTimeline";

export type { BeatSpec, PauseBloomWindow, SfxCue, SubBeatSpec, WordTiming };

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

export const CHAPTER_TRANSITION_SFX: readonly string[] = [
  "audio/sfx/sfx_whoosh_tight.wav",
  "audio/sfx/sfx_paper_slide.wav",
  "audio/sfx/sfx_card_slap.wav",
];

export const VERTICAL_TRANSITION_SFX: readonly string[] = [
  "audio/sfx/sfx_whoosh_tight.wav",
  "audio/sfx/sfx_card_slap.wav",
  "audio/sfx/sfx_paper_slide.wav",
];

/** Retrieve a chapter by id from an EpisodeTimeline. */
export function getChapter(timeline: EpisodeTimeline, id: string): ChapterTimeline {
  const found = timeline.chapters.find((c) => c.id === id);
  if (!found) {
    throw new Error(`Missing chapter ${id} in ${timeline.episode}_timeline.json`);
  }
  return found;
}

/** Retrieve a vertical short by id from a VerticalPackTimeline. */
export function getVertical(pack: VerticalPackTimeline, id: string): VerticalTimeline {
  const found = pack.verticals.find((v) => v.id === id);
  if (!found) {
    throw new Error(`Missing vertical '${id}' in ${pack.episode}_verticals_timeline.json`);
  }
  return found;
}

/** Find a beat by role or id on any ChapterTimeline or VerticalTimeline segment. */
export function getBeat(
  segment: Pick<ChapterTimeline, "id" | "beats"> | Pick<VerticalTimeline, "id" | "beats">,
  role: string,
): BeatSpec {
  const found = segment.beats.find((b) => b.role === role || b.id === role);
  if (!found) {
    throw new Error(`Missing beat '${role}' in segment ${segment.id}`);
  }
  return found;
}

export const getVBeat = getBeat;

/** Partition a beat evenly into contiguous local sub-shots capped at maxLen frames (default 136f for 16:9). */
export function sliceSubShots(beat: BeatSpec, maxLen = 136): SubBeatSpec[] {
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
    out.push({
      id: `${beat.id}_s${String(i + 1).padStart(2, "0")}`,
      startFrame: cursor,
      durationFrames: dur,
    });
    cursor += dur;
  }
  return out;
}

/** Partition a 9:16 beat into sub-shots capped at 92 frames (~3.07s) for vertical pacing. */
export function sliceVSubShots(beat: BeatSpec, maxLen = 92): SubBeatSpec[] {
  return sliceSubShots(beat, maxLen);
}

/** Resolve the local frame inside `beat` where `keyword` is spoken in `segment.words`. */
export function wordCueLocal(
  segment: { words: WordTiming[] },
  beat: BeatSpec,
  keyword: string,
  fallbackFrame = 18,
  fps = 30,
  tailPadFrames = 18,
): number {
  const safeFps = fps || 30;
  const beatStartSec = beat.startFrame / safeFps;
  const beatEndSec = beat.endFrame / safeFps;
  return Math.min(
    Math.max(0, beat.durationFrames - tailPadFrames),
    findWordFrame(segment.words, keyword, beatStartSec, safeFps, fallbackFrame, beatEndSec),
  );
}

/** 9:16 convenience wrapper for wordCueLocal with tighter default fallback (12f) and tail guard (10f). */
export function vWordCueLocal(
  clip: { words: WordTiming[] },
  beat: BeatSpec,
  keyword: string,
  fallbackFrame = 12,
  fps = 30,
): number {
  return wordCueLocal(clip, beat, keyword, fallbackFrame, fps, 10);
}

export interface BuildBeatSfxOptions {
  durationFrames?: number;
  sfxCycle?: readonly string[];
}

/** Build beat-boundary transition SFX cues (deduplicated against explicit extra cues within 12f). */
export function buildBeatSfx(
  beats: BeatSpec[],
  extra: SfxCue[] = [],
  options: BuildBeatSfxOptions = {},
): SfxCue[] {
  const cycle = options.sfxCycle && options.sfxCycle.length > 0 ? options.sfxCycle : CHAPTER_TRANSITION_SFX;
  const durationFrames = options.durationFrames ?? 24;
  const cues: SfxCue[] = [];
  beats.forEach((b, i) => {
    const f = Math.max(0, b.startFrame);
    const hasExplicitNear = extra.some((e) => Math.abs(e.frame - f) <= 12);
    if (!hasExplicitNear) {
      cues.push({
        frame: f,
        src: cycle[i % cycle.length],
        volume: i === 0 ? 0.16 : 0.14,
        durationFrames,
      });
    }
  });
  return [...cues, ...extra].sort((a, b) => a.frame - b.frame);
}

/** 9:16 convenience wrapper for beat-boundary transition SFX (20f duration). */
export function buildVerticalSfx(beats: BeatSpec[], extra: SfxCue[] = []): SfxCue[] {
  return buildBeatSfx(beats, extra, {
    durationFrames: 20,
    sfxCycle: VERTICAL_TRANSITION_SFX,
  });
}

export interface BuildBeatBloomsOptions {
  minStartFrame?: number;
  leadFrames?: number;
  trailFrames?: number;
  fadeFrames?: number;
}

/** Natural studio music bloom windows across chapter beat boundaries so CC0 music breathes. */
export function buildBeatBlooms(
  beats: BeatSpec[],
  options: BuildBeatBloomsOptions = {},
): PauseBloomWindow[] {
  const minStart = options.minStartFrame ?? 12;
  const lead = options.leadFrames ?? 6;
  const trail = options.trailFrames ?? 16;
  const fadeFrames = options.fadeFrames ?? 8;
  return beats.slice(1).map((b) => ({
    startFrame: Math.max(minStart, b.startFrame - lead),
    endFrame: b.startFrame + trail,
    fadeFrames,
  }));
}

/** 9:16 convenience wrapper for shorter vertical beat music bloom windows. */
export function buildVerticalBlooms(beats: BeatSpec[]): PauseBloomWindow[] {
  return buildBeatBlooms(beats, {
    minStartFrame: 10,
    leadFrames: 5,
    trailFrames: 14,
    fadeFrames: 6,
  });
}

/** Factory to create a 10-line chapterHelpers.ts wrapper bound to an episode's timeline JSON. */
export function createChapterHelpers(timelineRaw: unknown) {
  const timeline = timelineRaw as EpisodeTimeline;
  const fps = timeline.fps || 30;
  return {
    timeline,
    getChapter: (id: string) => getChapter(timeline, id),
    getBeat,
    sliceSubShots,
    wordCueLocal: (ch: ChapterTimeline, beat: BeatSpec, keyword: string, fallbackFrame = 18) =>
      wordCueLocal(ch, beat, keyword, fallbackFrame, fps, 18),
    buildBeatSfx,
    buildBeatBlooms,
  };
}

/** Factory to create a 10-line verticalHelpers.ts wrapper bound to an episode's verticals timeline JSON. */
export function createVerticalHelpers(timelineRaw: unknown) {
  const timeline = timelineRaw as VerticalPackTimeline;
  const fps = timeline.fps || 30;
  return {
    timeline,
    getVertical: (id: string) => getVertical(timeline, id),
    getVBeat: getBeat,
    sliceVSubShots,
    vWordCueLocal: (clip: VerticalTimeline, beat: BeatSpec, keyword: string, fallbackFrame = 12) =>
      vWordCueLocal(clip, beat, keyword, fallbackFrame, fps),
    buildVerticalSfx,
    buildVerticalBlooms,
  };
}
