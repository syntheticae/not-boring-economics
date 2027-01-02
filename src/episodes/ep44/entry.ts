import React from "react";
import { Composition, Folder, Still, registerRoot } from "remotion";
import { Ep44ThumbA } from "./Ep44Thumbnails";
import { Ep44Ch01 } from "./chapters/Ep44Ch01";
import { Ep44Ch02 } from "./chapters/Ep44Ch02";
import { Ep44Ch03 } from "./chapters/Ep44Ch03";
import { Ep44Ch04 } from "./chapters/Ep44Ch04";
import { Ep44Ch05 } from "./chapters/Ep44Ch05";
import { Ep44Ch06 } from "./chapters/Ep44Ch06";
import { Ep44Ch07 } from "./chapters/Ep44Ch07";
import { EP44_CHAPTER_COMP_IDS, getEp44Chapter } from "./chapters/chapterHelpers";
import { Ep44Short1Vertical } from "./verticals/Ep44Short1Vertical";
import { Ep44Short2Vertical } from "./verticals/Ep44Short2Vertical";
import { EP44_VERTICAL_COMP_IDS, getEp44Vertical } from "./verticals/verticalHelpers";

const CHAPTER_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep44Ch01 },
  { id: "ch02", comp: Ep44Ch02 },
  { id: "ch03", comp: Ep44Ch03 },
  { id: "ch04", comp: Ep44Ch04 },
  { id: "ch05", comp: Ep44Ch05 },
  { id: "ch06", comp: Ep44Ch06 },
  { id: "ch07", comp: Ep44Ch07 },
];

const VERTICAL_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep44Short1Vertical },
  { id: "short2", comp: Ep44Short2Vertical },
];

export const Ep44Compositions: React.FC = () =>
  React.createElement(
    Folder,
    { name: "NotBoringEconomics-EP44" },
    ...CHAPTER_COMPS.map(({ id, comp }) => {
      const ch = getEp44Chapter(id);
      const compId = ch.compId || EP44_CHAPTER_COMP_IDS[id];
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
      const v = getEp44Vertical(id);
      const compId = v.compId || EP44_VERTICAL_COMP_IDS[id];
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
      id: "Ep44ThumbA",
      component: Ep44ThumbA,
      width: 1280,
      height: 720,
    }),
  );

registerRoot(Ep44Compositions);
