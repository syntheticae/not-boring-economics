import React from "react";
import { Composition, Folder, Still, registerRoot } from "remotion";
import { Ep34ThumbA } from "./Ep34Thumbnails";
import { Ep34Ch01TwelveDollarBuffetHook } from "./chapters/Ep34Ch01TwelveDollarBuffetHook";
import { Ep34Ch02CrossSubsidyAndGyms } from "./chapters/Ep34Ch02CrossSubsidyAndGyms";
import { Ep34Ch03AdverseSelectionSpiral } from "./chapters/Ep34Ch03AdverseSelectionSpiral";
import { Ep34Ch04BeefEggsWageSqueeze } from "./chapters/Ep34Ch04BeefEggsWageSqueeze";
import { Ep34Ch05SteamTableWasteTrap } from "./chapters/Ep34Ch05SteamTableWasteTrap";
import { Ep34Ch06GreatBuffetExtinction } from "./chapters/Ep34Ch06GreatBuffetExtinction";
import { Ep34Ch07HowSurvivorsRewriteMath } from "./chapters/Ep34Ch07HowSurvivorsRewriteMath";
import { EP34_CHAPTER_COMP_IDS, getEp34Chapter } from "./chapters/chapterHelpers";
import { Ep34Short1Vertical } from "./verticals/Ep34Short1Vertical";
import { Ep34Short2Vertical } from "./verticals/Ep34Short2Vertical";
import { EP34_VERTICAL_COMP_IDS, getEp34Vertical } from "./verticals/verticalHelpers";

const CHAPTER_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep34Ch01TwelveDollarBuffetHook },
  { id: "ch02", comp: Ep34Ch02CrossSubsidyAndGyms },
  { id: "ch03", comp: Ep34Ch03AdverseSelectionSpiral },
  { id: "ch04", comp: Ep34Ch04BeefEggsWageSqueeze },
  { id: "ch05", comp: Ep34Ch05SteamTableWasteTrap },
  { id: "ch06", comp: Ep34Ch06GreatBuffetExtinction },
  { id: "ch07", comp: Ep34Ch07HowSurvivorsRewriteMath },
];

const VERTICAL_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep34Short1Vertical },
  { id: "short2", comp: Ep34Short2Vertical },
];

export const Ep34Compositions: React.FC = () =>
  React.createElement(
    Folder,
    { name: "NotBoringEconomics-EP34" },
    ...CHAPTER_COMPS.map(({ id, comp }) => {
      const ch = getEp34Chapter(id);
      const compId = ch.compId || EP34_CHAPTER_COMP_IDS[id];
      return React.createElement(Composition, {
        key: compId,
        id: compId,
        component: comp,
        durationInFrames: ch.durationFrames,
        fps: 30,
        width: 1920,
        height: 1080,
      });
    }),
    ...VERTICAL_COMPS.map(({ id, comp }) => {
      const v = getEp34Vertical(id);
      const compId = v.compId || EP34_VERTICAL_COMP_IDS[id];
      return React.createElement(Composition, {
        key: compId,
        id: compId,
        component: comp,
        durationInFrames: v.durationFrames,
        fps: 30,
        width: 1080,
        height: 1920,
      });
    }),
    React.createElement(Still, {
      id: "Ep34ThumbA",
      component: Ep34ThumbA,
      width: 1280,
      height: 720,
    }),
  );

registerRoot(Ep34Compositions);
