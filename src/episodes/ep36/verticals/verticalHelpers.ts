import timelineRaw from "../../../data/ep36_verticals_timeline.json";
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

export const EP36_VERTICAL_COMP_IDS: Record<string, string> = {
  short1: "Ep36Short1Vertical",
  short2: "Ep36Short2Vertical",
};

const helpers = createVerticalHelpers(timelineRaw);
export const EP36_VERTICALS_TIMELINE = helpers.timeline;
export const getEp36Vertical = helpers.getVertical;
export const { getVBeat, sliceVSubShots, vWordCueLocal, buildVerticalSfx, buildVerticalBlooms } = helpers;
