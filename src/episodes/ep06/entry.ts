import React from "react";
import { Composition, Folder, Still, registerRoot } from "remotion";
import { Ep06ThumbA } from "./Ep06Thumbnails";
import { Ep06Ch01ColdOpen } from "./chapters/Ep06Ch01ColdOpen";
import { Ep06Ch02MozartTrap } from "./chapters/Ep06Ch02MozartTrap";
import { Ep06Ch03WageLink } from "./chapters/Ep06Ch03WageLink";
import { Ep06Ch04ChartOfCentury } from "./chapters/Ep06Ch04ChartOfCentury";
import { Ep06Ch05FactoryVsChair3D } from "./chapters/Ep06Ch05FactoryVsChair3D";
import { Ep06Ch06ThePlotTwist } from "./chapters/Ep06Ch06ThePlotTwist";
import { Ep06Ch07VerdictAndAI } from "./chapters/Ep06Ch07VerdictAndAI";
import { EP06_CHAPTER_COMP_IDS, getEp06Chapter } from "./chapters/chapterHelpers";
import { Ep06Teaser1Vertical } from "./verticals/Ep06Teaser1Vertical";
import { Ep06Short1Vertical } from "./verticals/Ep06Short1Vertical";
import { Ep06Short2Vertical } from "./verticals/Ep06Short2Vertical";
import { EP06_VERTICAL_COMP_IDS, getEp06Vertical } from "./verticals/verticalHelpers";

const CHAPTER_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep06Ch01ColdOpen },
  { id: "ch02", comp: Ep06Ch02MozartTrap },
  { id: "ch03", comp: Ep06Ch03WageLink },
  { id: "ch04", comp: Ep06Ch04ChartOfCentury },
  { id: "ch05", comp: Ep06Ch05FactoryVsChair3D },
  { id: "ch06", comp: Ep06Ch06ThePlotTwist },
  { id: "ch07", comp: Ep06Ch07VerdictAndAI },
];

const VERTICAL_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "teaser1", comp: Ep06Teaser1Vertical },
  { id: "short1", comp: Ep06Short1Vertical },
  { id: "short2", comp: Ep06Short2Vertical },
];

export const Ep06Compositions: React.FC = () =>
  React.createElement(
    Folder,
    { name: "NotBoringEconomics-EP06" },
    ...CHAPTER_COMPS.map(({ id, comp }) => {
      const ch = getEp06Chapter(id);
      const compId = ch.compId || EP06_CHAPTER_COMP_IDS[id];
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
      const v = getEp06Vertical(id);
      const compId = v.compId || EP06_VERTICAL_COMP_IDS[id];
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
      id: "Ep06ThumbA",
      component: Ep06ThumbA,
      width: 1280,
      height: 720,
    }),
  );

registerRoot(Ep06Compositions);
