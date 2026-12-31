import timelineRaw from "../../../data/ep36_timeline.json";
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

export const EP36_CHAPTER_COMP_IDS: Record<string, string> = {
  ch01: "Ep36Ch01",
  ch02: "Ep36Ch02",
  ch03: "Ep36Ch03",
  ch04: "Ep36Ch04",
  ch05: "Ep36Ch05",
  ch06: "Ep36Ch06",
  ch07: "Ep36Ch07",
};

const helpers = createChapterHelpers(timelineRaw);
export const EP36_TIMELINE = helpers.timeline;
export const getEp36Chapter = helpers.getChapter;
export const { getBeat, sliceSubShots, wordCueLocal, buildBeatSfx, buildBeatBlooms } = helpers;
