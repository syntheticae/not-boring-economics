import timelineRaw from "../../../data/ep26_verticals_timeline.json";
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

export const EP26_VERTICAL_COMP_IDS: Record<string, string> = {
  short1: "Ep26Short1Vertical",
  short2: "Ep26Short2Vertical",
};

const helpers = createVerticalHelpers(timelineRaw);
export const EP26_VERTICALS_TIMELINE = helpers.timeline;
export const getEp26Vertical = helpers.getVertical;
export const { getVBeat, sliceVSubShots, vWordCueLocal, buildVerticalSfx, buildVerticalBlooms } = helpers;
