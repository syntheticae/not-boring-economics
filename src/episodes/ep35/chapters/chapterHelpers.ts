import timelineRaw from "../../../data/ep35_timeline.json";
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

export const EP35_CHAPTER_COMP_IDS: Record<string, string> = {
  ch01: "Ep35Ch01EmptyTreadmillHook",
  ch02: "Ep35Ch02OversoldFloorMath",
  ch03: "Ep35Ch03PayingNotToGo",
  ch04: "Ep35Ch04AchAndFranchiseToll",
  ch05: "Ep35Ch05EquipmentRefreshMachine",
  ch06: "Ep35Ch06LuxuryVsSecuritizedDebt",
  ch07: "Ep35Ch07ClickToCancelAndHorizon",
};

const helpers = createChapterHelpers(timelineRaw);
export const EP35_TIMELINE = helpers.timeline;
export const getEp35Chapter = helpers.getChapter;
export const { getBeat, sliceSubShots, wordCueLocal, buildBeatSfx, buildBeatBlooms } = helpers;
