import timelineRaw from "../../../data/ep34_verticals_timeline.json";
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

export const EP34_VERTICAL_COMP_IDS: Record<string, string> = {
  short1: "Ep34Short1Vertical",
  short2: "Ep34Short2Vertical",
};

const helpers = createVerticalHelpers(timelineRaw);
export const EP34_VERTICALS_TIMELINE = helpers.timeline;
export const getEp34Vertical = helpers.getVertical;
export const { getVBeat, sliceVSubShots, vWordCueLocal, buildVerticalSfx, buildVerticalBlooms } = helpers;
