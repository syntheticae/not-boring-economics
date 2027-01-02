import timelineRaw from "../../../data/ep43_timeline.json";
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

export const EP43_CHAPTER_COMP_IDS: Record<string, string> = {
  ch01: "Ep43Ch01",
  ch02: "Ep43Ch02",
  ch03: "Ep43Ch03",
  ch04: "Ep43Ch04",
  ch05: "Ep43Ch05",
  ch06: "Ep43Ch06",
  ch07: "Ep43Ch07",
};

const helpers = createChapterHelpers(timelineRaw);
export const EP43_TIMELINE = helpers.timeline;
export const getEp43Chapter = helpers.getChapter;
export const { getBeat, sliceSubShots, wordCueLocal, buildBeatSfx, buildBeatBlooms } = helpers;
