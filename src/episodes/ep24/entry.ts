import React from "react";
import { Composition, Folder, Still, registerRoot } from "remotion";
import { Ep24ThumbA } from "./Ep24Thumbnails";
import { Ep24Ch01ColdOpen } from "./chapters/Ep24Ch01ColdOpen";
import { Ep24Ch02DeliveryTrap } from "./chapters/Ep24Ch02DeliveryTrap";
import { Ep24Ch03ShortReversal } from "./chapters/Ep24Ch03ShortReversal";
import { Ep24Ch04CongressAndCourt } from "./chapters/Ep24Ch04CongressAndCourt";
import { Ep24Ch05VaultDiorama3D } from "./chapters/Ep24Ch05VaultDiorama3D";
import { Ep24Ch06VolatilityParadox } from "./chapters/Ep24Ch06VolatilityParadox";
import { Ep24Ch07ModernLegacy } from "./chapters/Ep24Ch07ModernLegacy";
import { EP24_CHAPTER_COMP_IDS, getEp24Chapter } from "./chapters/chapterHelpers";
import { Ep24Short1Vertical } from "./verticals/Ep24Short1Vertical";
import { Ep24Short2Vertical } from "./verticals/Ep24Short2Vertical";
import { EP24_VERTICAL_COMP_IDS, getEp24Vertical } from "./verticals/verticalHelpers";

const CHAPTER_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep24Ch01ColdOpen },
  { id: "ch02", comp: Ep24Ch02DeliveryTrap },
  { id: "ch03", comp: Ep24Ch03ShortReversal },
  { id: "ch04", comp: Ep24Ch04CongressAndCourt },
  { id: "ch05", comp: Ep24Ch05VaultDiorama3D },
  { id: "ch06", comp: Ep24Ch06VolatilityParadox },
  { id: "ch07", comp: Ep24Ch07ModernLegacy },
];

const VERTICAL_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep24Short1Vertical },
  { id: "short2", comp: Ep24Short2Vertical },
];

export const Ep24Compositions: React.FC = () =>
  React.createElement(
    Folder,
    { name: "NotBoringEconomics-EP24" },
    ...CHAPTER_COMPS.map(({ id, comp }) => {
      const ch = getEp24Chapter(id);
      const compId = ch.compId || EP24_CHAPTER_COMP_IDS[id];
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
      const v = getEp24Vertical(id);
      const compId = v.compId || EP24_VERTICAL_COMP_IDS[id];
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
      id: "Ep24ThumbA",
      component: Ep24ThumbA,
      width: 1280,
      height: 720,
    }),
  );

registerRoot(Ep24Compositions);
