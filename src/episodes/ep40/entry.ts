import React from "react";
import { Composition, Folder, Still, registerRoot } from "remotion";
import { Ep40ThumbA } from "./Ep40Thumbnails";
import { Ep40Ch01 } from "./chapters/Ep40Ch01";
import { Ep40Ch02 } from "./chapters/Ep40Ch02";
import { Ep40Ch03 } from "./chapters/Ep40Ch03";
import { Ep40Ch04 } from "./chapters/Ep40Ch04";
import { Ep40Ch05 } from "./chapters/Ep40Ch05";
import { Ep40Ch06 } from "./chapters/Ep40Ch06";
import { Ep40Ch07 } from "./chapters/Ep40Ch07";
import { EP40_CHAPTER_COMP_IDS, getEp40Chapter } from "./chapters/chapterHelpers";
import { Ep40Short1Vertical } from "./verticals/Ep40Short1Vertical";
import { Ep40Short2Vertical } from "./verticals/Ep40Short2Vertical";
import { EP40_VERTICAL_COMP_IDS, getEp40Vertical } from "./verticals/verticalHelpers";

const CHAPTER_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep40Ch01 },
  { id: "ch02", comp: Ep40Ch02 },
  { id: "ch03", comp: Ep40Ch03 },
  { id: "ch04", comp: Ep40Ch04 },
  { id: "ch05", comp: Ep40Ch05 },
  { id: "ch06", comp: Ep40Ch06 },
  { id: "ch07", comp: Ep40Ch07 },
];

const VERTICAL_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep40Short1Vertical },
  { id: "short2", comp: Ep40Short2Vertical },
];

export const Ep40Compositions: React.FC = () =>
  React.createElement(
    Folder,
    { name: "NotBoringEconomics-EP40" },
    ...CHAPTER_COMPS.map(({ id, comp }) => {
      const ch = getEp40Chapter(id);
      const compId = ch.compId || EP40_CHAPTER_COMP_IDS[id];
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
      const v = getEp40Vertical(id);
      const compId = v.compId || EP40_VERTICAL_COMP_IDS[id];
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
      id: "Ep40ThumbA",
      component: Ep40ThumbA,
      width: 1280,
      height: 720,
    }),
  );

registerRoot(Ep40Compositions);
