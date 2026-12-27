import React from "react";
import { Composition, Folder, Still, registerRoot } from "remotion";
import { Ep19ThumbA } from "./Ep19Thumbnails";
import { Ep19Ch01ColdOpen } from "./chapters/Ep19Ch01ColdOpen";
import { Ep19Ch02NetworkInertia } from "./chapters/Ep19Ch02NetworkInertia";
import { Ep19Ch03CommodityFloor } from "./chapters/Ep19Ch03CommodityFloor";
import { Ep19Ch04MobileDollarLeap } from "./chapters/Ep19Ch04MobileDollarLeap";
import { Ep19Ch05StatelessVault3D } from "./chapters/Ep19Ch05StatelessVault3D";
import { Ep19Ch06PaperDecay2026 } from "./chapters/Ep19Ch06PaperDecay2026";
import { Ep19Ch07WhatBacksMoney } from "./chapters/Ep19Ch07WhatBacksMoney";
import { EP19_CHAPTER_COMP_IDS, getEp19Chapter } from "./chapters/chapterHelpers";
import { Ep19Short1Vertical } from "./verticals/Ep19Short1Vertical";
import { Ep19Short2Vertical } from "./verticals/Ep19Short2Vertical";
import { EP19_VERTICAL_COMP_IDS, getEp19Vertical } from "./verticals/verticalHelpers";

const CHAPTER_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep19Ch01ColdOpen },
  { id: "ch02", comp: Ep19Ch02NetworkInertia },
  { id: "ch03", comp: Ep19Ch03CommodityFloor },
  { id: "ch04", comp: Ep19Ch04MobileDollarLeap },
  { id: "ch05", comp: Ep19Ch05StatelessVault3D },
  { id: "ch06", comp: Ep19Ch06PaperDecay2026 },
  { id: "ch07", comp: Ep19Ch07WhatBacksMoney },
];

const VERTICAL_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep19Short1Vertical },
  { id: "short2", comp: Ep19Short2Vertical },
];

export const Ep19Compositions: React.FC = () =>
  React.createElement(
    Folder,
    { name: "NotBoringEconomics-EP19" },
    ...CHAPTER_COMPS.map(({ id, comp }) => {
      const ch = getEp19Chapter(id);
      const compId = ch.compId || EP19_CHAPTER_COMP_IDS[id];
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
      const v = getEp19Vertical(id);
      const compId = v.compId || EP19_VERTICAL_COMP_IDS[id];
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
      id: "Ep19ThumbA",
      component: Ep19ThumbA,
      width: 1280,
      height: 720,
    }),
  );

registerRoot(Ep19Compositions);
