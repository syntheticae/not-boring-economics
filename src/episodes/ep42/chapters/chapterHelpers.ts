import timelineRaw from "../../../data/ep42_timeline.json";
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

export const EP42_CHAPTER_COMP_IDS: Record<string, string> = {
  ch01: "Ep42Ch01",
  ch02: "Ep42Ch02",
  ch03: "Ep42Ch03",
  ch04: "Ep42Ch04",
  ch05: "Ep42Ch05",
  ch06: "Ep42Ch06",
  ch07: "Ep42Ch07",
};

const helpers = createChapterHelpers(timelineRaw);
export const EP42_TIMELINE = helpers.timeline;
export const getEp42Chapter = helpers.getChapter;
export const { getBeat, sliceSubShots, wordCueLocal, buildBeatSfx, buildBeatBlooms } = helpers;
