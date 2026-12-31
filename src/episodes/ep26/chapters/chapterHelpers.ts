import timelineRaw from "../../../data/ep26_timeline.json";
import { createChapterHelpers } from "../../../lib/episodeHelpers";

export type {
  BeatSpec,
  ChapterTimeline,
  EpisodeTimeline,
  PauseBloomWindow,
  SfxCue,
  SubBeatSpec,
  WordTiming,
} from "../../../lib/episodeHelpers";

export const EP26_CHAPTER_COMP_IDS: Record<string, string> = {
  ch01: "Ep26Ch01BalanceSheetHook",
  ch02: "Ep26Ch02FloatOrigins",
  ch03: "Ep26Ch03ZeroPercentMath",
  ch04: "Ep26Ch04BreakageEngine",
  ch05: "Ep26Ch05VaultLoop3D",
  ch06: "Ep26Ch06PeerComparison",
  ch07: "Ep26Ch07LimitsAndReality",
};

const helpers = createChapterHelpers(timelineRaw);
export const EP26_TIMELINE = helpers.timeline;
export const getEp26Chapter = helpers.getChapter;
export const { getBeat, sliceSubShots, wordCueLocal, buildBeatSfx, buildBeatBlooms } = helpers;
