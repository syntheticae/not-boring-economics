import timelineRaw from "../../../data/ep43_verticals_timeline.json";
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

export const EP43_VERTICAL_COMP_IDS: Record<string, string> = {
  short1: "Ep43Short1Vertical",
  short2: "Ep43Short2Vertical",
};

const helpers = createVerticalHelpers(timelineRaw);
export const EP43_VERTICALS_TIMELINE = helpers.timeline;
export const getEp43Vertical = helpers.getVertical;
export const { getVBeat, sliceVSubShots, vWordCueLocal, buildVerticalSfx, buildVerticalBlooms } = helpers;
