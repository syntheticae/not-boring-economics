import timelineRaw from "../../../data/ep32_verticals_timeline.json";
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

export const EP32_VERTICAL_COMP_IDS: Record<string, string> = {
  short1: "Ep32Short1Vertical",
  short2: "Ep32Short2Vertical",
};

const helpers = createVerticalHelpers(timelineRaw);
export const EP32_VERTICALS_TIMELINE = helpers.timeline;
export const getEp32Vertical = helpers.getVertical;
export const { getVBeat, sliceVSubShots, vWordCueLocal, buildVerticalSfx, buildVerticalBlooms } = helpers;
