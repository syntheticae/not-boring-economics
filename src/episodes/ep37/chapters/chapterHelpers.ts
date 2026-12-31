import timelineRaw from "../../../data/ep37_timeline.json";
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

export const EP37_CHAPTER_COMP_IDS: Record<string, string> = {
  ch01: "Ep37Ch01",
  ch02: "Ep37Ch02",
  ch03: "Ep37Ch03",
  ch04: "Ep37Ch04",
  ch05: "Ep37Ch05",
  ch06: "Ep37Ch06",
  ch07: "Ep37Ch07",
};

const helpers = createChapterHelpers(timelineRaw);
export const EP37_TIMELINE = helpers.timeline;
export const getEp37Chapter = helpers.getChapter;
export const { getBeat, sliceSubShots, wordCueLocal, buildBeatSfx, buildBeatBlooms } = helpers;
