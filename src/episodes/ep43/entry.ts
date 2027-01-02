import React from "react";
import { Composition, Folder, Still, registerRoot } from "remotion";
import { Ep43ThumbA } from "./Ep43Thumbnails";
import { Ep43Ch01 } from "./chapters/Ep43Ch01";
import { Ep43Ch02 } from "./chapters/Ep43Ch02";
import { Ep43Ch03 } from "./chapters/Ep43Ch03";
import { Ep43Ch04 } from "./chapters/Ep43Ch04";
import { Ep43Ch05 } from "./chapters/Ep43Ch05";
import { Ep43Ch06 } from "./chapters/Ep43Ch06";
import { Ep43Ch07 } from "./chapters/Ep43Ch07";
import { EP43_CHAPTER_COMP_IDS, getEp43Chapter } from "./chapters/chapterHelpers";
import { Ep43Short1Vertical } from "./verticals/Ep43Short1Vertical";
import { Ep43Short2Vertical } from "./verticals/Ep43Short2Vertical";
import { EP43_VERTICAL_COMP_IDS, getEp43Vertical } from "./verticals/verticalHelpers";

const CHAPTER_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep43Ch01 },
  { id: "ch02", comp: Ep43Ch02 },
  { id: "ch03", comp: Ep43Ch03 },
  { id: "ch04", comp: Ep43Ch04 },
  { id: "ch05", comp: Ep43Ch05 },
  { id: "ch06", comp: Ep43Ch06 },
  { id: "ch07", comp: Ep43Ch07 },
];

const VERTICAL_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep43Short1Vertical },
  { id: "short2", comp: Ep43Short2Vertical },
];

export const Ep43Compositions: React.FC = () =>
  React.createElement(
    Folder,
    { name: "NotBoringEconomics-EP43" },
    ...CHAPTER_COMPS.map(({ id, comp }) => {
      const ch = getEp43Chapter(id);
      const compId = ch.compId || EP43_CHAPTER_COMP_IDS[id];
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
      const v = getEp43Vertical(id);
      const compId = v.compId || EP43_VERTICAL_COMP_IDS[id];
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
      id: "Ep43ThumbA",
      component: Ep43ThumbA,
      width: 1280,
      height: 720,
    }),
  );

registerRoot(Ep43Compositions);
