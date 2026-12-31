import React from "react";
import { Composition, Folder, Still, registerRoot } from "remotion";
import { Ep18ThumbA } from "./Ep18Thumbnails";
import { Ep18Ch01ColdOpen } from "./chapters/Ep18Ch01ColdOpen";
import { Ep18Ch02MaterialVsPositional } from "./chapters/Ep18Ch02MaterialVsPositional";
import { Ep18Ch03RationingByWaiting } from "./chapters/Ep18Ch03RationingByWaiting";
import { Ep18Ch04LotteriesAndShadowMarkets } from "./chapters/Ep18Ch04LotteriesAndShadowMarkets";
import { Ep18Ch05PositionalBottleneck3D } from "./chapters/Ep18Ch05PositionalBottleneck3D";
import { Ep18Ch06GeorgistDividendSolution } from "./chapters/Ep18Ch06GeorgistDividendSolution";
import { Ep18Ch07WhatMoneyActuallyIs } from "./chapters/Ep18Ch07WhatMoneyActuallyIs";
import { EP18_CHAPTER_COMP_IDS, getEp18Chapter } from "./chapters/chapterHelpers";
import { Ep18Short1Vertical } from "./verticals/Ep18Short1Vertical";
import { Ep18Short2Vertical } from "./verticals/Ep18Short2Vertical";
import { EP18_VERTICAL_COMP_IDS, getEp18Vertical } from "./verticals/verticalHelpers";

const CHAPTER_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep18Ch01ColdOpen },
  { id: "ch02", comp: Ep18Ch02MaterialVsPositional },
  { id: "ch03", comp: Ep18Ch03RationingByWaiting },
  { id: "ch04", comp: Ep18Ch04LotteriesAndShadowMarkets },
  { id: "ch05", comp: Ep18Ch05PositionalBottleneck3D },
  { id: "ch06", comp: Ep18Ch06GeorgistDividendSolution },
  { id: "ch07", comp: Ep18Ch07WhatMoneyActuallyIs },
];

const VERTICAL_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep18Short1Vertical },
  { id: "short2", comp: Ep18Short2Vertical },
];

export const Ep18Compositions: React.FC = () =>
  React.createElement(
    Folder,
    { name: "NotBoringEconomics-EP18" },
    ...CHAPTER_COMPS.map(({ id, comp }) => {
      const ch = getEp18Chapter(id);
      const compId = ch.compId || EP18_CHAPTER_COMP_IDS[id];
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
      const v = getEp18Vertical(id);
      const compId = v.compId || EP18_VERTICAL_COMP_IDS[id];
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
      id: "Ep18ThumbA",
      component: Ep18ThumbA,
      width: 1280,
      height: 720,
    }),
  );

registerRoot(Ep18Compositions);
