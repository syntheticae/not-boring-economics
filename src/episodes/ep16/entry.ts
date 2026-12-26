import React from "react";
import { Composition, Folder, Still, registerRoot } from "remotion";
import { Ep16ThumbA } from "./Ep16Thumbnails";
import { Ep16Ch01ColdOpen } from "./chapters/Ep16Ch01ColdOpen";
import { Ep16Ch02The1929BeachTrap } from "./chapters/Ep16Ch02The1929BeachTrap";
import { Ep16Ch03The1979PlotTwist } from "./chapters/Ep16Ch03The1979PlotTwist";
import { Ep16Ch04WhyStoresStillCluster } from "./chapters/Ep16Ch04WhyStoresStillCluster";
import { Ep16Ch05TheCornerTrap3D } from "./chapters/Ep16Ch05TheCornerTrap3D";
import { Ep16Ch06ThePharmacyReckoning } from "./chapters/Ep16Ch06ThePharmacyReckoning";
import { Ep16Ch07BeyondTheStreetCorner } from "./chapters/Ep16Ch07BeyondTheStreetCorner";
import { EP16_CHAPTER_COMP_IDS, getEp16Chapter } from "./chapters/chapterHelpers";
import { Ep16Short1Vertical } from "./verticals/Ep16Short1Vertical";
import { Ep16Short2Vertical } from "./verticals/Ep16Short2Vertical";
import { EP16_VERTICAL_COMP_IDS, getEp16Vertical } from "./verticals/verticalHelpers";

const CHAPTER_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep16Ch01ColdOpen },
  { id: "ch02", comp: Ep16Ch02The1929BeachTrap },
  { id: "ch03", comp: Ep16Ch03The1979PlotTwist },
  { id: "ch04", comp: Ep16Ch04WhyStoresStillCluster },
  { id: "ch05", comp: Ep16Ch05TheCornerTrap3D },
  { id: "ch06", comp: Ep16Ch06ThePharmacyReckoning },
  { id: "ch07", comp: Ep16Ch07BeyondTheStreetCorner },
];

const VERTICAL_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep16Short1Vertical },
  { id: "short2", comp: Ep16Short2Vertical },
];

export const Ep16Compositions: React.FC = () =>
  React.createElement(
    Folder,
    { name: "NotBoringEconomics-EP16" },
    ...CHAPTER_COMPS.map(({ id, comp }) => {
      const ch = getEp16Chapter(id);
      const compId = ch.compId || EP16_CHAPTER_COMP_IDS[id];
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
      const v = getEp16Vertical(id);
      const compId = v.compId || EP16_VERTICAL_COMP_IDS[id];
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
      id: "Ep16ThumbA",
      component: Ep16ThumbA,
      width: 1280,
      height: 720,
    }),
  );

registerRoot(Ep16Compositions);
