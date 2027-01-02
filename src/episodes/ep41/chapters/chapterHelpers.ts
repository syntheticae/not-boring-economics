import timelineRaw from "../../../data/ep41_timeline.json";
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

export const EP41_CHAPTER_COMP_IDS: Record<string, string> = {
  ch01: "Ep41Ch01",
  ch02: "Ep41Ch02",
  ch03: "Ep41Ch03",
  ch04: "Ep41Ch04",
  ch05: "Ep41Ch05",
  ch06: "Ep41Ch06",
  ch07: "Ep41Ch07",
};

const helpers = createChapterHelpers(timelineRaw);
export const EP41_TIMELINE = helpers.timeline;
export const getEp41Chapter = helpers.getChapter;
export const { getBeat, sliceSubShots, wordCueLocal, buildBeatSfx, buildBeatBlooms } = helpers;
