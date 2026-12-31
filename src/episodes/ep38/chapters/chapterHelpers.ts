import timelineRaw from "../../../data/ep38_timeline.json";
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

export const EP38_CHAPTER_COMP_IDS: Record<string, string> = {
  ch01: "Ep38Ch01",
  ch02: "Ep38Ch02",
  ch03: "Ep38Ch03",
  ch04: "Ep38Ch04",
  ch05: "Ep38Ch05",
  ch06: "Ep38Ch06",
  ch07: "Ep38Ch07",
};

const helpers = createChapterHelpers(timelineRaw);
export const EP38_TIMELINE = helpers.timeline;
export const getEp38Chapter = helpers.getChapter;
export const { getBeat, sliceSubShots, wordCueLocal, buildBeatSfx, buildBeatBlooms } = helpers;
