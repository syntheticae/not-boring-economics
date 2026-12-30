import timelineRaw from "../../../data/ep31_verticals_timeline.json";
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

export const EP31_VERTICAL_COMP_IDS: Record<string, string> = {
  short1: "Ep31Short1Vertical",
  short2: "Ep31Short2Vertical",
};

const helpers = createVerticalHelpers(timelineRaw);
export const EP31_VERTICALS_TIMELINE = helpers.timeline;
export const getEp31Vertical = helpers.getVertical;
export const { getVBeat, sliceVSubShots, vWordCueLocal, buildVerticalSfx, buildVerticalBlooms } = helpers;
