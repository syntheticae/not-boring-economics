import timelineRaw from "../../../data/ep37_verticals_timeline.json";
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

export const EP37_VERTICAL_COMP_IDS: Record<string, string> = {
  short1: "Ep37Short1Vertical",
  short2: "Ep37Short2Vertical",
};

const helpers = createVerticalHelpers(timelineRaw);
export const EP37_VERTICALS_TIMELINE = helpers.timeline;
export const getEp37Vertical = helpers.getVertical;
export const { getVBeat, sliceVSubShots, vWordCueLocal, buildVerticalSfx, buildVerticalBlooms } = helpers;
