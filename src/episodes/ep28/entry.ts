import React from "react";
import { Composition, Folder, Still, registerRoot } from "remotion";
import { Ep28ThumbA } from "./Ep28Thumbnails";
import { Ep28Ch01ShrinkParadoxHook } from "./chapters/Ep28Ch01ShrinkParadoxHook";
import { Ep28Ch02PayrollSpreadsheetDream } from "./chapters/Ep28Ch02PayrollSpreadsheetDream";
import { Ep28Ch03TheMarginTrap } from "./chapters/Ep28Ch03TheMarginTrap";
import { Ep28Ch04TheBananaTrickAndErrors } from "./chapters/Ep28Ch04TheBananaTrickAndErrors";
import { Ep28Ch05KioskLeakage3D } from "./chapters/Ep28Ch05KioskLeakage3D";
import { Ep28Ch06TheGreatRetailRetreat } from "./chapters/Ep28Ch06TheGreatRetailRetreat";
import { Ep28Ch07ExpressKiosksAndAIVision } from "./chapters/Ep28Ch07ExpressKiosksAndAIVision";
import { EP28_CHAPTER_COMP_IDS, getEp28Chapter } from "./chapters/chapterHelpers";
import { Ep28Short1Vertical } from "./verticals/Ep28Short1Vertical";
import { Ep28Short2Vertical } from "./verticals/Ep28Short2Vertical";
import { EP28_VERTICAL_COMP_IDS, getEp28Vertical } from "./verticals/verticalHelpers";

const CHAPTER_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep28Ch01ShrinkParadoxHook },
  { id: "ch02", comp: Ep28Ch02PayrollSpreadsheetDream },
  { id: "ch03", comp: Ep28Ch03TheMarginTrap },
  { id: "ch04", comp: Ep28Ch04TheBananaTrickAndErrors },
  { id: "ch05", comp: Ep28Ch05KioskLeakage3D },
  { id: "ch06", comp: Ep28Ch06TheGreatRetailRetreat },
  { id: "ch07", comp: Ep28Ch07ExpressKiosksAndAIVision },
];

const VERTICAL_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep28Short1Vertical },
  { id: "short2", comp: Ep28Short2Vertical },
];

export const Ep28Compositions: React.FC = () =>
  React.createElement(
    Folder,
    { name: "NotBoringEconomics-EP28" },
    ...CHAPTER_COMPS.map(({ id, comp }) => {
      const ch = getEp28Chapter(id);
      const compId = ch.compId || EP28_CHAPTER_COMP_IDS[id];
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
      const v = getEp28Vertical(id);
      const compId = v.compId || EP28_VERTICAL_COMP_IDS[id];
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
      id: "Ep28ThumbA",
      component: Ep28ThumbA,
      width: 1280,
      height: 720,
    }),
  );

registerRoot(Ep28Compositions);
