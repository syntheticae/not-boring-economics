import React from "react";
import { Composition, Folder, Still, registerRoot } from "remotion";
import { Ep26ThumbA } from "./Ep26Thumbnails";
import { Ep26Ch01BalanceSheetHook } from "./chapters/Ep26Ch01BalanceSheetHook";
import { Ep26Ch02FloatOrigins } from "./chapters/Ep26Ch02FloatOrigins";
import { Ep26Ch03ZeroPercentMath } from "./chapters/Ep26Ch03ZeroPercentMath";
import { Ep26Ch04BreakageEngine } from "./chapters/Ep26Ch04BreakageEngine";
import { Ep26Ch05VaultLoop3D } from "./chapters/Ep26Ch05VaultLoop3D";
import { Ep26Ch06PeerComparison } from "./chapters/Ep26Ch06PeerComparison";
import { Ep26Ch07LimitsAndReality } from "./chapters/Ep26Ch07LimitsAndReality";
import { EP26_CHAPTER_COMP_IDS, getEp26Chapter } from "./chapters/chapterHelpers";
import { Ep26Short1Vertical } from "./verticals/Ep26Short1Vertical";
import { Ep26Short2Vertical } from "./verticals/Ep26Short2Vertical";
import { EP26_VERTICAL_COMP_IDS, getEp26Vertical } from "./verticals/verticalHelpers";

const CHAPTER_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep26Ch01BalanceSheetHook },
  { id: "ch02", comp: Ep26Ch02FloatOrigins },
  { id: "ch03", comp: Ep26Ch03ZeroPercentMath },
  { id: "ch04", comp: Ep26Ch04BreakageEngine },
  { id: "ch05", comp: Ep26Ch05VaultLoop3D },
  { id: "ch06", comp: Ep26Ch06PeerComparison },
  { id: "ch07", comp: Ep26Ch07LimitsAndReality },
];

const VERTICAL_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep26Short1Vertical },
  { id: "short2", comp: Ep26Short2Vertical },
];

export const Ep26Compositions: React.FC = () =>
  React.createElement(
    Folder,
    { name: "NotBoringEconomics-EP26" },
    ...CHAPTER_COMPS.map(({ id, comp }) => {
      const ch = getEp26Chapter(id);
      const compId = ch.compId || EP26_CHAPTER_COMP_IDS[id];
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
      const v = getEp26Vertical(id);
      const compId = v.compId || EP26_VERTICAL_COMP_IDS[id];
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
      id: "Ep26ThumbA",
      component: Ep26ThumbA,
      width: 1280,
      height: 720,
    }),
  );

registerRoot(Ep26Compositions);
