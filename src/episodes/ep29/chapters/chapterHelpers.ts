import timelineRaw from "../../../data/ep29_timeline.json";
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

export const EP29_CHAPTER_COMP_IDS: Record<string, string> = {
  ch01: "Ep29Ch01TollBoothHook",
  ch02: "Ep29Ch02FresnoChaosOrigin",
  ch03: "Ep29Ch03TheTollMath",
  ch04: "Ep29Ch04ZeroRiskMachine",
  ch05: "Ep29Ch05TollBridge3D",
  ch06: "Ep29Ch06RegulationThreat",
  ch07: "Ep29Ch07TollBoothTakeaway",
};

const helpers = createChapterHelpers(timelineRaw);
export const EP29_TIMELINE = helpers.timeline;
export const getEp29Chapter = helpers.getChapter;
export const { getBeat, sliceSubShots, wordCueLocal, buildBeatSfx, buildBeatBlooms } = helpers;
