import timelineRaw from "../../../data/ep33_timeline.json";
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

export const EP33_CHAPTER_COMP_IDS: Record<string, string> = {
  ch01: "Ep33Ch01CurbDropParadoxHook",
  ch02: "Ep33Ch02RejectedNobelPaper",
  ch03: "Ep33Ch03AkerlofUnravelingMath",
  ch04: "Ep33Ch04EmpiricalDepreciationCurve",
  ch05: "Ep33Ch05RealWorldAutoTests",
  ch06: "Ep33Ch06CounteractingInstitutions",
  ch07: "Ep33Ch07BeyondTheCarLot",
};

const helpers = createChapterHelpers(timelineRaw);
export const EP33_TIMELINE = helpers.timeline;
export const getEp33Chapter = helpers.getChapter;
export const { getBeat, sliceSubShots, wordCueLocal, buildBeatSfx, buildBeatBlooms } = helpers;
