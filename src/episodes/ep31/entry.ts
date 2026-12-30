import React from "react";
import { Composition, Folder, Still, registerRoot } from "remotion";
import { Ep31ThumbA } from "./Ep31Thumbnails";
import { Ep31Ch01MarkupParadoxHook } from "./chapters/Ep31Ch01MarkupParadoxHook";
import { Ep31Ch02PourCostIllusion } from "./chapters/Ep31Ch02PourCostIllusion";
import { Ep31Ch03PrimeCostSqueeze } from "./chapters/Ep31Ch03PrimeCostSqueeze";
import { Ep31Ch04EmptyTuesdayBurn } from "./chapters/Ep31Ch04EmptyTuesdayBurn";
import { Ep31Ch05BarFloorDiorama } from "./chapters/Ep31Ch05BarFloorDiorama";
import { Ep31Ch06QuotaAndLiabilityTrap } from "./chapters/Ep31Ch06QuotaAndLiabilityTrap";
import { Ep31Ch07WhoActuallySurvives } from "./chapters/Ep31Ch07WhoActuallySurvives";
import { EP31_CHAPTER_COMP_IDS, getEp31Chapter } from "./chapters/chapterHelpers";
import { Ep31Short1Vertical } from "./verticals/Ep31Short1Vertical";
import { Ep31Short2Vertical } from "./verticals/Ep31Short2Vertical";
import { EP31_VERTICAL_COMP_IDS, getEp31Vertical } from "./verticals/verticalHelpers";

const CHAPTER_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep31Ch01MarkupParadoxHook },
  { id: "ch02", comp: Ep31Ch02PourCostIllusion },
  { id: "ch03", comp: Ep31Ch03PrimeCostSqueeze },
  { id: "ch04", comp: Ep31Ch04EmptyTuesdayBurn },
  { id: "ch05", comp: Ep31Ch05BarFloorDiorama },
  { id: "ch06", comp: Ep31Ch06QuotaAndLiabilityTrap },
  { id: "ch07", comp: Ep31Ch07WhoActuallySurvives },
];

const VERTICAL_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep31Short1Vertical },
  { id: "short2", comp: Ep31Short2Vertical },
];

export const Ep31Compositions: React.FC = () =>
  React.createElement(
    Folder,
    { name: "NotBoringEconomics-EP31" },
    ...CHAPTER_COMPS.map(({ id, comp }) => {
      const ch = getEp31Chapter(id);
      const compId = ch.compId || EP31_CHAPTER_COMP_IDS[id];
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
      const v = getEp31Vertical(id);
      const compId = v.compId || EP31_VERTICAL_COMP_IDS[id];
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
      id: "Ep31ThumbA",
      component: Ep31ThumbA,
      width: 1280,
      height: 720,
    }),
  );

registerRoot(Ep31Compositions);
