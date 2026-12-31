import timelineRaw from "../../../data/ep34_timeline.json";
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

export const EP34_CHAPTER_COMP_IDS: Record<string, string> = {
  ch01: "Ep34Ch01TwelveDollarBuffetHook",
  ch02: "Ep34Ch02CrossSubsidyAndGyms",
  ch03: "Ep34Ch03AdverseSelectionSpiral",
  ch04: "Ep34Ch04BeefEggsWageSqueeze",
  ch05: "Ep34Ch05SteamTableWasteTrap",
  ch06: "Ep34Ch06GreatBuffetExtinction",
  ch07: "Ep34Ch07HowSurvivorsRewriteMath",
};

const helpers = createChapterHelpers(timelineRaw);
export const EP34_TIMELINE = helpers.timeline;
export const getEp34Chapter = helpers.getChapter;
export const { getBeat, sliceSubShots, wordCueLocal, buildBeatSfx, buildBeatBlooms } = helpers;
