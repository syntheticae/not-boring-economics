import React from "react";
import { Composition, Folder, Still, registerRoot } from "remotion";
import { Ep39ThumbA } from "./Ep39Thumbnails";
import { Ep39Ch01 } from "./chapters/Ep39Ch01";
import { Ep39Ch02 } from "./chapters/Ep39Ch02";
import { Ep39Ch03 } from "./chapters/Ep39Ch03";
import { Ep39Ch04 } from "./chapters/Ep39Ch04";
import { Ep39Ch05 } from "./chapters/Ep39Ch05";
import { Ep39Ch06 } from "./chapters/Ep39Ch06";
import { Ep39Ch07 } from "./chapters/Ep39Ch07";
import { EP39_CHAPTER_COMP_IDS, getEp39Chapter } from "./chapters/chapterHelpers";
import { Ep39Short1Vertical } from "./verticals/Ep39Short1Vertical";
import { Ep39Short2Vertical } from "./verticals/Ep39Short2Vertical";
import { EP39_VERTICAL_COMP_IDS, getEp39Vertical } from "./verticals/verticalHelpers";

const CHAPTER_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep39Ch01 },
  { id: "ch02", comp: Ep39Ch02 },
  { id: "ch03", comp: Ep39Ch03 },
  { id: "ch04", comp: Ep39Ch04 },
  { id: "ch05", comp: Ep39Ch05 },
  { id: "ch06", comp: Ep39Ch06 },
  { id: "ch07", comp: Ep39Ch07 },
];

const VERTICAL_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep39Short1Vertical },
  { id: "short2", comp: Ep39Short2Vertical },
];

export const Ep39Compositions: React.FC = () =>
  React.createElement(
    Folder,
    { name: "NotBoringEconomics-EP39" },
    ...CHAPTER_COMPS.map(({ id, comp }) => {
      const ch = getEp39Chapter(id);
      const compId = ch.compId || EP39_CHAPTER_COMP_IDS[id];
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
      const v = getEp39Vertical(id);
      const compId = v.compId || EP39_VERTICAL_COMP_IDS[id];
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
      id: "Ep39ThumbA",
      component: Ep39ThumbA,
      width: 1280,
      height: 720,
    }),
  );

registerRoot(Ep39Compositions);
