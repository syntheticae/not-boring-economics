import React from "react";
import { Composition, Folder, Still, registerRoot } from "remotion";
import { Ep33ThumbA } from "./Ep33Thumbnails";
import { Ep33Ch01CurbDropParadoxHook } from "./chapters/Ep33Ch01CurbDropParadoxHook";
import { Ep33Ch02RejectedNobelPaper } from "./chapters/Ep33Ch02RejectedNobelPaper";
import { Ep33Ch03AkerlofUnravelingMath } from "./chapters/Ep33Ch03AkerlofUnravelingMath";
import { Ep33Ch04EmpiricalDepreciationCurve } from "./chapters/Ep33Ch04EmpiricalDepreciationCurve";
import { Ep33Ch05RealWorldAutoTests } from "./chapters/Ep33Ch05RealWorldAutoTests";
import { Ep33Ch06CounteractingInstitutions } from "./chapters/Ep33Ch06CounteractingInstitutions";
import { Ep33Ch07BeyondTheCarLot } from "./chapters/Ep33Ch07BeyondTheCarLot";
import { EP33_CHAPTER_COMP_IDS, getEp33Chapter } from "./chapters/chapterHelpers";
import { Ep33Short1Vertical } from "./verticals/Ep33Short1Vertical";
import { Ep33Short2Vertical } from "./verticals/Ep33Short2Vertical";
import { EP33_VERTICAL_COMP_IDS, getEp33Vertical } from "./verticals/verticalHelpers";

const CHAPTER_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep33Ch01CurbDropParadoxHook },
  { id: "ch02", comp: Ep33Ch02RejectedNobelPaper },
  { id: "ch03", comp: Ep33Ch03AkerlofUnravelingMath },
  { id: "ch04", comp: Ep33Ch04EmpiricalDepreciationCurve },
  { id: "ch05", comp: Ep33Ch05RealWorldAutoTests },
  { id: "ch06", comp: Ep33Ch06CounteractingInstitutions },
  { id: "ch07", comp: Ep33Ch07BeyondTheCarLot },
];

const VERTICAL_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep33Short1Vertical },
  { id: "short2", comp: Ep33Short2Vertical },
];

export const Ep33Compositions: React.FC = () =>
  React.createElement(
    Folder,
    { name: "NotBoringEconomics-EP33" },
    ...CHAPTER_COMPS.map(({ id, comp }) => {
      const ch = getEp33Chapter(id);
      const compId = ch.compId || EP33_CHAPTER_COMP_IDS[id];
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
      const v = getEp33Vertical(id);
      const compId = v.compId || EP33_VERTICAL_COMP_IDS[id];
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
      id: "Ep33ThumbA",
      component: Ep33ThumbA,
      width: 1280,
      height: 720,
    }),
  );

registerRoot(Ep33Compositions);
