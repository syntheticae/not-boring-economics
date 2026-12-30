import timelineRaw from "../../../data/ep31_timeline.json";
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

export const EP31_CHAPTER_COMP_IDS: Record<string, string> = {
  ch01: "Ep31Ch01MarkupParadoxHook",
  ch02: "Ep31Ch02PourCostIllusion",
  ch03: "Ep31Ch03PrimeCostSqueeze",
  ch04: "Ep31Ch04EmptyTuesdayBurn",
  ch05: "Ep31Ch05BarFloorDiorama",
  ch06: "Ep31Ch06QuotaAndLiabilityTrap",
  ch07: "Ep31Ch07WhoActuallySurvives",
};

const helpers = createChapterHelpers(timelineRaw);
export const EP31_TIMELINE = helpers.timeline;
export const getEp31Chapter = helpers.getChapter;
export const { getBeat, sliceSubShots, wordCueLocal, buildBeatSfx, buildBeatBlooms } = helpers;
