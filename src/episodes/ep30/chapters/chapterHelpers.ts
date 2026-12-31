import timelineRaw from "../../../data/ep30_timeline.json";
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

export const EP30_CHAPTER_COMP_IDS: Record<string, string> = {
  ch01: "Ep30Ch01HiddenCityHook",
  ch02: "Ep30Ch02DeregulationOrigin",
  ch03: "Ep30Ch03FortressHubMath",
  ch04: "Ep30Ch04YieldManagementEngine",
  ch05: "Ep30Ch05HubSpokeRunway3D",
  ch06: "Ep30Ch06SkiplaggedLawsuits",
  ch07: "Ep30Ch07CrossSubsidyTrap",
};

const helpers = createChapterHelpers(timelineRaw);
export const EP30_TIMELINE = helpers.timeline;
export const getEp30Chapter = helpers.getChapter;
export const { getBeat, sliceSubShots, wordCueLocal, buildBeatSfx, buildBeatBlooms } = helpers;
