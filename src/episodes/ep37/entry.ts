import React from "react";
import { Composition, Folder, Still, registerRoot } from "remotion";
import { Ep37ThumbA } from "./Ep37Thumbnails";
import { Ep37Ch01 } from "./chapters/Ep37Ch01";
import { Ep37Ch02 } from "./chapters/Ep37Ch02";
import { Ep37Ch03 } from "./chapters/Ep37Ch03";
import { Ep37Ch04 } from "./chapters/Ep37Ch04";
import { Ep37Ch05 } from "./chapters/Ep37Ch05";
import { Ep37Ch06 } from "./chapters/Ep37Ch06";
import { Ep37Ch07 } from "./chapters/Ep37Ch07";
import { EP37_CHAPTER_COMP_IDS, getEp37Chapter } from "./chapters/chapterHelpers";
import { Ep37Short1Vertical } from "./verticals/Ep37Short1Vertical";
import { Ep37Short2Vertical } from "./verticals/Ep37Short2Vertical";
import { EP37_VERTICAL_COMP_IDS, getEp37Vertical } from "./verticals/verticalHelpers";

const CHAPTER_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep37Ch01 },
  { id: "ch02", comp: Ep37Ch02 },
  { id: "ch03", comp: Ep37Ch03 },
  { id: "ch04", comp: Ep37Ch04 },
  { id: "ch05", comp: Ep37Ch05 },
  { id: "ch06", comp: Ep37Ch06 },
  { id: "ch07", comp: Ep37Ch07 },
];

const VERTICAL_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep37Short1Vertical },
  { id: "short2", comp: Ep37Short2Vertical },
];

export const Ep37Compositions: React.FC = () =>
  React.createElement(
    Folder,
    { name: "NotBoringEconomics-EP37" },
    ...CHAPTER_COMPS.map(({ id, comp }) => {
      const ch = getEp37Chapter(id);
      const compId = ch.compId || EP37_CHAPTER_COMP_IDS[id];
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
      const v = getEp37Vertical(id);
      const compId = v.compId || EP37_VERTICAL_COMP_IDS[id];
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
      id: "Ep37ThumbA",
      component: Ep37ThumbA,
      width: 1280,
      height: 720,
    }),
  );

registerRoot(Ep37Compositions);
