import React from "react";
import { Composition, Folder, Still, registerRoot } from "remotion";
import { Ep14ThumbA } from "./Ep14Thumbnails";
import { Ep14Ch01ColdOpen } from "./chapters/Ep14Ch01ColdOpen";
import { Ep14Ch02TheThirtyDollarSplit } from "./chapters/Ep14Ch02TheThirtyDollarSplit";
import { Ep14Ch03TheCaptiveInsuranceVault } from "./chapters/Ep14Ch03TheCaptiveInsuranceVault";
import { Ep14Ch04TheFiveBillionTaxIllusion } from "./chapters/Ep14Ch04TheFiveBillionTaxIllusion";
import { Ep14Ch05TheFloatEngine3D } from "./chapters/Ep14Ch05TheFloatEngine3D";
import { Ep14Ch06UberOneVsRivals } from "./chapters/Ep14Ch06UberOneVsRivals";
import { Ep14Ch07TheRobotaxiParadox } from "./chapters/Ep14Ch07TheRobotaxiParadox";
import { EP14_CHAPTER_COMP_IDS, getEp14Chapter } from "./chapters/chapterHelpers";
import { Ep14Short1Vertical } from "./verticals/Ep14Short1Vertical";
import { Ep14Short2Vertical } from "./verticals/Ep14Short2Vertical";
import { EP14_VERTICAL_COMP_IDS, getEp14Vertical } from "./verticals/verticalHelpers";

const CHAPTER_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep14Ch01ColdOpen },
  { id: "ch02", comp: Ep14Ch02TheThirtyDollarSplit },
  { id: "ch03", comp: Ep14Ch03TheCaptiveInsuranceVault },
  { id: "ch04", comp: Ep14Ch04TheFiveBillionTaxIllusion },
  { id: "ch05", comp: Ep14Ch05TheFloatEngine3D },
  { id: "ch06", comp: Ep14Ch06UberOneVsRivals },
  { id: "ch07", comp: Ep14Ch07TheRobotaxiParadox },
];

const VERTICAL_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep14Short1Vertical },
  { id: "short2", comp: Ep14Short2Vertical },
];

export const Ep14Compositions: React.FC = () =>
  React.createElement(
    Folder,
    { name: "NotBoringEconomics-EP14" },
    ...CHAPTER_COMPS.map(({ id, comp }) => {
      const ch = getEp14Chapter(id);
      const compId = ch.compId || EP14_CHAPTER_COMP_IDS[id];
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
      const v = getEp14Vertical(id);
      const compId = v.compId || EP14_VERTICAL_COMP_IDS[id];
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
      id: "Ep14ThumbA",
      component: Ep14ThumbA,
      width: 1280,
      height: 720,
    }),
  );

registerRoot(Ep14Compositions);
