import timelineRaw from "../../../data/ep29_verticals_timeline.json";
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

export const EP29_VERTICAL_COMP_IDS: Record<string, string> = {
  short1: "Ep29Short1Vertical",
  short2: "Ep29Short2Vertical",
};

const helpers = createVerticalHelpers(timelineRaw);
export const EP29_VERTICALS_TIMELINE = helpers.timeline;
export const getEp29Vertical = helpers.getVertical;
export const { getVBeat, sliceVSubShots, vWordCueLocal, buildVerticalSfx, buildVerticalBlooms } = helpers;
