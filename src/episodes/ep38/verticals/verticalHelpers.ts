import timelineRaw from "../../../data/ep38_verticals_timeline.json";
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

export const EP38_VERTICAL_COMP_IDS: Record<string, string> = {
  short1: "Ep38Short1Vertical",
  short2: "Ep38Short2Vertical",
};

const helpers = createVerticalHelpers(timelineRaw);
export const EP38_VERTICALS_TIMELINE = helpers.timeline;
export const getEp38Vertical = helpers.getVertical;
export const { getVBeat, sliceVSubShots, vWordCueLocal, buildVerticalSfx, buildVerticalBlooms } = helpers;
