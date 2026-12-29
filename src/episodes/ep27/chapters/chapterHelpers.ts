import timelineRaw from "../../../data/ep27_timeline.json";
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

export const EP27_CHAPTER_COMP_IDS: Record<string, string> = {
  ch01: "Ep27Ch01PriceParadoxHook",
  ch02: "Ep27Ch02HarborGangMap",
  ch03: "Ep27Ch03RopeCuttingLadder",
  ch04: "Ep27Ch04TailNotchRulebook",
  ch05: "Ep27Ch05Commons3DStage",
  ch06: "Ep27Ch06CodCounterfactual",
  ch07: "Ep27Ch07WarmingStressTest",
};

const helpers = createChapterHelpers(timelineRaw);
export const EP27_TIMELINE = helpers.timeline;
export const getEp27Chapter = helpers.getChapter;
export const { getBeat, sliceSubShots, wordCueLocal, buildBeatSfx, buildBeatBlooms } = helpers;
