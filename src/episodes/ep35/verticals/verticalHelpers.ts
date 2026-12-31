import timelineRaw from "../../../data/ep35_verticals_timeline.json";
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

export const EP35_VERTICAL_COMP_IDS: Record<string, string> = {
  short1: "Ep35Short1Vertical",
  short2: "Ep35Short2Vertical",
};

const helpers = createVerticalHelpers(timelineRaw);
export const EP35_VERTICALS_TIMELINE = helpers.timeline;
export const getEp35Vertical = helpers.getVertical;
export const { getVBeat, sliceVSubShots, vWordCueLocal, buildVerticalSfx, buildVerticalBlooms } = helpers;
