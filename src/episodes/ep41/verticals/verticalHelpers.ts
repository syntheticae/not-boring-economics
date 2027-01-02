import timelineRaw from "../../../data/ep41_verticals_timeline.json";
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

export const EP41_VERTICAL_COMP_IDS: Record<string, string> = {
  short1: "Ep41Short1Vertical",
  short2: "Ep41Short2Vertical",
};

const helpers = createVerticalHelpers(timelineRaw);
export const EP41_VERTICALS_TIMELINE = helpers.timeline;
export const getEp41Vertical = helpers.getVertical;
export const { getVBeat, sliceVSubShots, vWordCueLocal, buildVerticalSfx, buildVerticalBlooms } = helpers;
