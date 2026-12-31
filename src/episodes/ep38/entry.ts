import React from "react";
import { Composition, Folder, Still, registerRoot } from "remotion";
import { Ep38ThumbA } from "./Ep38Thumbnails";
import { Ep38Ch01 } from "./chapters/Ep38Ch01";
import { Ep38Ch02 } from "./chapters/Ep38Ch02";
import { Ep38Ch03 } from "./chapters/Ep38Ch03";
import { Ep38Ch04 } from "./chapters/Ep38Ch04";
import { Ep38Ch05 } from "./chapters/Ep38Ch05";
import { Ep38Ch06 } from "./chapters/Ep38Ch06";
import { Ep38Ch07 } from "./chapters/Ep38Ch07";
import { EP38_CHAPTER_COMP_IDS, getEp38Chapter } from "./chapters/chapterHelpers";
import { Ep38Short1Vertical } from "./verticals/Ep38Short1Vertical";
import { Ep38Short2Vertical } from "./verticals/Ep38Short2Vertical";
import { EP38_VERTICAL_COMP_IDS, getEp38Vertical } from "./verticals/verticalHelpers";

const CHAPTER_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep38Ch01 },
  { id: "ch02", comp: Ep38Ch02 },
  { id: "ch03", comp: Ep38Ch03 },
  { id: "ch04", comp: Ep38Ch04 },
  { id: "ch05", comp: Ep38Ch05 },
  { id: "ch06", comp: Ep38Ch06 },
  { id: "ch07", comp: Ep38Ch07 },
];

const VERTICAL_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep38Short1Vertical },
  { id: "short2", comp: Ep38Short2Vertical },
];

export const Ep38Compositions: React.FC = () =>
  React.createElement(
    Folder,
    { name: "NotBoringEconomics-EP38" },
    ...CHAPTER_COMPS.map(({ id, comp }) => {
      const ch = getEp38Chapter(id);
      const compId = ch.compId || EP38_CHAPTER_COMP_IDS[id];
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
      const v = getEp38Vertical(id);
      const compId = v.compId || EP38_VERTICAL_COMP_IDS[id];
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
      id: "Ep38ThumbA",
      component: Ep38ThumbA,
      width: 1280,
      height: 720,
    }),
  );

registerRoot(Ep38Compositions);
