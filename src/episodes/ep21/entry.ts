import React from "react";
import { Composition, Folder, Still, registerRoot } from "remotion";
import { Ep21ThumbA } from "./Ep21Thumbnails";
import { Ep21Ch01ColdOpen } from "./chapters/Ep21Ch01ColdOpen";
import { Ep21Ch02RepugnantMarket } from "./chapters/Ep21Ch02RepugnantMarket";
import { Ep21Ch03MatchingEngine } from "./chapters/Ep21Ch03MatchingEngine";
import { Ep21Ch04DominoChains } from "./chapters/Ep21Ch04DominoChains";
import { Ep21Ch05SwapChain3D } from "./chapters/Ep21Ch05SwapChain3D";
import { Ep21Ch06HiddenFrictions } from "./chapters/Ep21Ch06HiddenFrictions";
import { Ep21Ch07PriceFreeMarkets } from "./chapters/Ep21Ch07PriceFreeMarkets";
import { EP21_CHAPTER_COMP_IDS, getEp21Chapter } from "./chapters/chapterHelpers";
import { Ep21Short1Vertical } from "./verticals/Ep21Short1Vertical";
import { Ep21Short2Vertical } from "./verticals/Ep21Short2Vertical";
import { EP21_VERTICAL_COMP_IDS, getEp21Vertical } from "./verticals/verticalHelpers";

const CHAPTER_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep21Ch01ColdOpen },
  { id: "ch02", comp: Ep21Ch02RepugnantMarket },
  { id: "ch03", comp: Ep21Ch03MatchingEngine },
  { id: "ch04", comp: Ep21Ch04DominoChains },
  { id: "ch05", comp: Ep21Ch05SwapChain3D },
  { id: "ch06", comp: Ep21Ch06HiddenFrictions },
  { id: "ch07", comp: Ep21Ch07PriceFreeMarkets },
];

const VERTICAL_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep21Short1Vertical },
  { id: "short2", comp: Ep21Short2Vertical },
];

export const Ep21Compositions: React.FC = () =>
  React.createElement(
    Folder,
    { name: "NotBoringEconomics-EP21" },
    ...CHAPTER_COMPS.map(({ id, comp }) => {
      const ch = getEp21Chapter(id);
      const compId = ch.compId || EP21_CHAPTER_COMP_IDS[id];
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
      const v = getEp21Vertical(id);
      const compId = v.compId || EP21_VERTICAL_COMP_IDS[id];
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
      id: "Ep21ThumbA",
      component: Ep21ThumbA,
      width: 1280,
      height: 720,
    }),
  );

registerRoot(Ep21Compositions);
