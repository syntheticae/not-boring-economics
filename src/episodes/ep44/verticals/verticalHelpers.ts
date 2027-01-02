import timelineRaw from "../../../data/ep44_verticals_timeline.json";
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

export const EP44_VERTICAL_COMP_IDS: Record<string, string> = {
  short1: "Ep44Short1Vertical",
  short2: "Ep44Short2Vertical",
};

const helpers = createVerticalHelpers(timelineRaw);
export const EP44_VERTICALS_TIMELINE = helpers.timeline;
export const getEp44Vertical = helpers.getVertical;
export const { getVBeat, sliceVSubShots, vWordCueLocal, buildVerticalSfx, buildVerticalBlooms } = helpers;
