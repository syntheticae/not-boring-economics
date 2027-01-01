import timelineRaw from "../../../data/ep39_timeline.json";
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

export const EP39_CHAPTER_COMP_IDS: Record<string, string> = {
  ch01: "Ep39Ch01",
  ch02: "Ep39Ch02",
  ch03: "Ep39Ch03",
  ch04: "Ep39Ch04",
  ch05: "Ep39Ch05",
  ch06: "Ep39Ch06",
  ch07: "Ep39Ch07",
};

const helpers = createChapterHelpers(timelineRaw);
export const EP39_TIMELINE = helpers.timeline;
export const getEp39Chapter = helpers.getChapter;
export const { getBeat, sliceSubShots, wordCueLocal, buildBeatSfx, buildBeatBlooms } = helpers;
