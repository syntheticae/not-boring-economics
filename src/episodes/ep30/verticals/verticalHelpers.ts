import timelineRaw from "../../../data/ep30_verticals_timeline.json";
import { createVerticalHelpers } from "../../../lib/episodeHelpers";

export type {
  BeatSpec,
  PauseBloomWindow,
  SfxCue,
  SubBeatSpec,
  VerticalPackTimeline,
  VerticalTimeline,
  WordTiming,
} from "../../../lib/episodeHelpers";

export const EP30_VERTICAL_COMP_IDS: Record<string, string> = {
  short1: "Ep30Short1Vertical",
  short2: "Ep30Short2Vertical",
};

const helpers = createVerticalHelpers(timelineRaw);
export const EP30_VERTICALS_TIMELINE = helpers.timeline;
export const getEp30Vertical = helpers.getVertical;
export const { getVBeat, sliceVSubShots, vWordCueLocal, buildVerticalSfx, buildVerticalBlooms } = helpers;
