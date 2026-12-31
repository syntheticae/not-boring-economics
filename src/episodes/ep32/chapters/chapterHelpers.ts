import timelineRaw from "../../../data/ep32_timeline.json";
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

export const EP32_CHAPTER_COMP_IDS: Record<string, string> = {
  ch01: "Ep32Ch01DoughParadoxHook",
  ch02: "Ep32Ch02OriginOfTheCommissary",
  ch03: "Ep32Ch03RevenueMixVsProfit",
  ch04: "Ep32Ch04FiftyFiftyRebateTrap",
  ch05: "Ep32Ch05DoughCommissaryDiorama",
  ch06: "Ep32Ch06PizzaWarsPeerAudit",
  ch07: "Ep32Ch07LogisticsEmpireTakeaway",
};

const helpers = createChapterHelpers(timelineRaw);
export const EP32_TIMELINE = helpers.timeline;
export const getEp32Chapter = helpers.getChapter;
export const { getBeat, sliceSubShots, wordCueLocal, buildBeatSfx, buildBeatBlooms } = helpers;
