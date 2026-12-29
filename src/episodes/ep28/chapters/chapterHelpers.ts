import timelineRaw from "../../../data/ep28_timeline.json";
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

export const EP28_CHAPTER_COMP_IDS: Record<string, string> = {
  ch01: "Ep28Ch01ShrinkParadoxHook",
  ch02: "Ep28Ch02PayrollSpreadsheetDream",
  ch03: "Ep28Ch03TheMarginTrap",
  ch04: "Ep28Ch04TheBananaTrickAndErrors",
  ch05: "Ep28Ch05KioskLeakage3D",
  ch06: "Ep28Ch06TheGreatRetailRetreat",
  ch07: "Ep28Ch07ExpressKiosksAndAIVision",
};

const helpers = createChapterHelpers(timelineRaw);
export const EP28_TIMELINE = helpers.timeline;
export const getEp28Chapter = helpers.getChapter;
export const { getBeat, sliceSubShots, wordCueLocal, buildBeatSfx, buildBeatBlooms } = helpers;
