import timelineRaw from "../../../data/ep44_timeline.json";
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

export const EP44_CHAPTER_COMP_IDS: Record<string, string> = {
  ch01: "Ep44Ch01",
  ch02: "Ep44Ch02",
  ch03: "Ep44Ch03",
  ch04: "Ep44Ch04",
  ch05: "Ep44Ch05",
  ch06: "Ep44Ch06",
  ch07: "Ep44Ch07",
};

const helpers = createChapterHelpers(timelineRaw);
export const EP44_TIMELINE = helpers.timeline;
export const getEp44Chapter = helpers.getChapter;
export const { getBeat, sliceSubShots, wordCueLocal, buildBeatSfx, buildBeatBlooms } = helpers;
