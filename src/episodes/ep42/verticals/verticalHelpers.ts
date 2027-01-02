import timelineRaw from "../../../data/ep42_verticals_timeline.json";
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

export const EP42_VERTICAL_COMP_IDS: Record<string, string> = {
  short1: "Ep42Short1Vertical",
  short2: "Ep42Short2Vertical",
};

const helpers = createVerticalHelpers(timelineRaw);
export const EP42_VERTICALS_TIMELINE = helpers.timeline;
export const getEp42Vertical = helpers.getVertical;
export const { getVBeat, sliceVSubShots, vWordCueLocal, buildVerticalSfx, buildVerticalBlooms } = helpers;
