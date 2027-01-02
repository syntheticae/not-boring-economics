import timelineRaw from "../../../data/ep40_timeline.json";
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

export const EP40_CHAPTER_COMP_IDS: Record<string, string> = {
  ch01: "Ep40Ch01",
  ch02: "Ep40Ch02",
  ch03: "Ep40Ch03",
  ch04: "Ep40Ch04",
  ch05: "Ep40Ch05",
  ch06: "Ep40Ch06",
  ch07: "Ep40Ch07",
};

const helpers = createChapterHelpers(timelineRaw);
export const EP40_TIMELINE = helpers.timeline;
export const getEp40Chapter = helpers.getChapter;
export const { getBeat, sliceSubShots, wordCueLocal, buildBeatSfx, buildBeatBlooms } = helpers;
