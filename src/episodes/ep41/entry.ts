import React from "react";
import { Composition, Folder, Still, registerRoot } from "remotion";
import { Ep41ThumbA } from "./Ep41Thumbnails";
import { Ep41Ch01 } from "./chapters/Ep41Ch01";
import { Ep41Ch02 } from "./chapters/Ep41Ch02";
import { Ep41Ch03 } from "./chapters/Ep41Ch03";
import { Ep41Ch04 } from "./chapters/Ep41Ch04";
import { Ep41Ch05 } from "./chapters/Ep41Ch05";
import { Ep41Ch06 } from "./chapters/Ep41Ch06";
import { Ep41Ch07 } from "./chapters/Ep41Ch07";
import { EP41_CHAPTER_COMP_IDS, getEp41Chapter } from "./chapters/chapterHelpers";
import { Ep41Short1Vertical } from "./verticals/Ep41Short1Vertical";
import { Ep41Short2Vertical } from "./verticals/Ep41Short2Vertical";
import { EP41_VERTICAL_COMP_IDS, getEp41Vertical } from "./verticals/verticalHelpers";

const CHAPTER_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep41Ch01 },
  { id: "ch02", comp: Ep41Ch02 },
  { id: "ch03", comp: Ep41Ch03 },
  { id: "ch04", comp: Ep41Ch04 },
  { id: "ch05", comp: Ep41Ch05 },
  { id: "ch06", comp: Ep41Ch06 },
  { id: "ch07", comp: Ep41Ch07 },
];

const VERTICAL_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep41Short1Vertical },
  { id: "short2", comp: Ep41Short2Vertical },
];

export const Ep41Compositions: React.FC = () =>
  React.createElement(
    Folder,
    { name: "NotBoringEconomics-EP41" },
    ...CHAPTER_COMPS.map(({ id, comp }) => {
      const ch = getEp41Chapter(id);
      const compId = ch.compId || EP41_CHAPTER_COMP_IDS[id];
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
      const v = getEp41Vertical(id);
      const compId = v.compId || EP41_VERTICAL_COMP_IDS[id];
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
      id: "Ep41ThumbA",
      component: Ep41ThumbA,
      width: 1280,
      height: 720,
    }),
  );

registerRoot(Ep41Compositions);
