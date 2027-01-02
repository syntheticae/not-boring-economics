import React from "react";
import { Composition, Folder, Still, registerRoot } from "remotion";
import { Ep42ThumbA } from "./Ep42Thumbnails";
import { Ep42Ch01 } from "./chapters/Ep42Ch01";
import { Ep42Ch02 } from "./chapters/Ep42Ch02";
import { Ep42Ch03 } from "./chapters/Ep42Ch03";
import { Ep42Ch04 } from "./chapters/Ep42Ch04";
import { Ep42Ch05 } from "./chapters/Ep42Ch05";
import { Ep42Ch06 } from "./chapters/Ep42Ch06";
import { Ep42Ch07 } from "./chapters/Ep42Ch07";
import { EP42_CHAPTER_COMP_IDS, getEp42Chapter } from "./chapters/chapterHelpers";
import { Ep42Short1Vertical } from "./verticals/Ep42Short1Vertical";
import { Ep42Short2Vertical } from "./verticals/Ep42Short2Vertical";
import { EP42_VERTICAL_COMP_IDS, getEp42Vertical } from "./verticals/verticalHelpers";

const CHAPTER_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep42Ch01 },
  { id: "ch02", comp: Ep42Ch02 },
  { id: "ch03", comp: Ep42Ch03 },
  { id: "ch04", comp: Ep42Ch04 },
  { id: "ch05", comp: Ep42Ch05 },
  { id: "ch06", comp: Ep42Ch06 },
  { id: "ch07", comp: Ep42Ch07 },
];

const VERTICAL_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep42Short1Vertical },
  { id: "short2", comp: Ep42Short2Vertical },
];

export const Ep42Compositions: React.FC = () =>
  React.createElement(
    Folder,
    { name: "NotBoringEconomics-EP42" },
    ...CHAPTER_COMPS.map(({ id, comp }) => {
      const ch = getEp42Chapter(id);
      const compId = ch.compId || EP42_CHAPTER_COMP_IDS[id];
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
      const v = getEp42Vertical(id);
      const compId = v.compId || EP42_VERTICAL_COMP_IDS[id];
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
      id: "Ep42ThumbA",
      component: Ep42ThumbA,
      width: 1280,
      height: 720,
    }),
  );

registerRoot(Ep42Compositions);
