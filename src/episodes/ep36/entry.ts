import React from "react";
import { Composition, Folder, Still, registerRoot } from "remotion";
import { Ep36ThumbA } from "./Ep36Thumbnails";
import { Ep36Ch01 } from "./chapters/Ep36Ch01";
import { Ep36Ch02 } from "./chapters/Ep36Ch02";
import { Ep36Ch03 } from "./chapters/Ep36Ch03";
import { Ep36Ch04 } from "./chapters/Ep36Ch04";
import { Ep36Ch05 } from "./chapters/Ep36Ch05";
import { Ep36Ch06 } from "./chapters/Ep36Ch06";
import { Ep36Ch07 } from "./chapters/Ep36Ch07";
import { EP36_CHAPTER_COMP_IDS, getEp36Chapter } from "./chapters/chapterHelpers";
import { Ep36Short1Vertical } from "./verticals/Ep36Short1Vertical";
import { Ep36Short2Vertical } from "./verticals/Ep36Short2Vertical";
import { EP36_VERTICAL_COMP_IDS, getEp36Vertical } from "./verticals/verticalHelpers";

const CHAPTER_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep36Ch01 },
  { id: "ch02", comp: Ep36Ch02 },
  { id: "ch03", comp: Ep36Ch03 },
  { id: "ch04", comp: Ep36Ch04 },
  { id: "ch05", comp: Ep36Ch05 },
  { id: "ch06", comp: Ep36Ch06 },
  { id: "ch07", comp: Ep36Ch07 },
];

const VERTICAL_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep36Short1Vertical },
  { id: "short2", comp: Ep36Short2Vertical },
];

export const Ep36Compositions: React.FC = () =>
  React.createElement(
    Folder,
    { name: "NotBoringEconomics-EP36" },
    ...CHAPTER_COMPS.map(({ id, comp }) => {
      const ch = getEp36Chapter(id);
      const compId = ch.compId || EP36_CHAPTER_COMP_IDS[id];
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
      const v = getEp36Vertical(id);
      const compId = v.compId || EP36_VERTICAL_COMP_IDS[id];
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
      id: "Ep36ThumbA",
      component: Ep36ThumbA,
      width: 1280,
      height: 720,
    }),
  );

registerRoot(Ep36Compositions);
