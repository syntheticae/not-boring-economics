import timelineRaw from "../../../data/ep27_verticals_timeline.json";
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

export const EP27_VERTICAL_COMP_IDS: Record<string, string> = {
  short1: "Ep27Short1Vertical",
  short2: "Ep27Short2Vertical",
};

const helpers = createVerticalHelpers(timelineRaw);
export const EP27_VERTICALS_TIMELINE = helpers.timeline;
export const getEp27Vertical = helpers.getVertical;
export const { getVBeat, sliceVSubShots, vWordCueLocal, buildVerticalSfx, buildVerticalBlooms } = helpers;
