import timelineRaw from "../../../data/ep28_verticals_timeline.json";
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

export const EP28_VERTICAL_COMP_IDS: Record<string, string> = {
  short1: "Ep28Short1Vertical",
  short2: "Ep28Short2Vertical",
};

const helpers = createVerticalHelpers(timelineRaw);
export const EP28_VERTICALS_TIMELINE = helpers.timeline;
export const getEp28Vertical = helpers.getVertical;
export const { getVBeat, sliceVSubShots, vWordCueLocal, buildVerticalSfx, buildVerticalBlooms } = helpers;
