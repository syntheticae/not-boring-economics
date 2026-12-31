import timelineRaw from "../../../data/ep33_verticals_timeline.json";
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

export const EP33_VERTICAL_COMP_IDS: Record<string, string> = {
  short1: "Ep33Short1Vertical",
  short2: "Ep33Short2Vertical",
};

const helpers = createVerticalHelpers(timelineRaw);
export const EP33_VERTICALS_TIMELINE = helpers.timeline;
export const getEp33Vertical = helpers.getVertical;
export const { getVBeat, sliceVSubShots, vWordCueLocal, buildVerticalSfx, buildVerticalBlooms } = helpers;
