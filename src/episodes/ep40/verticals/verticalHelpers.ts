import timelineRaw from "../../../data/ep40_verticals_timeline.json";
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

export const EP40_VERTICAL_COMP_IDS: Record<string, string> = {
  short1: "Ep40Short1Vertical",
  short2: "Ep40Short2Vertical",
};

const helpers = createVerticalHelpers(timelineRaw);
export const EP40_VERTICALS_TIMELINE = helpers.timeline;
export const getEp40Vertical = helpers.getVertical;
export const { getVBeat, sliceVSubShots, vWordCueLocal, buildVerticalSfx, buildVerticalBlooms } = helpers;
