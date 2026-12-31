import React from "react";
import { Composition, Folder, Still, registerRoot } from "remotion";
import { Ep09ThumbA } from "./Ep09Thumbnails";
import { Ep09Ch01ColdOpen } from "./chapters/Ep09Ch01ColdOpen";
import { Ep09Ch02PinFactoryScale } from "./chapters/Ep09Ch02PinFactoryScale";
import { Ep09Ch03JointStockCanals } from "./chapters/Ep09Ch03JointStockCanals";
import { Ep09Ch04TraderVsSovereign } from "./chapters/Ep09Ch04TraderVsSovereign";
import { Ep09Ch05MarketplaceToll3D } from "./chapters/Ep09Ch05MarketplaceToll3D";
import { Ep09Ch06CounterArgument } from "./chapters/Ep09Ch06CounterArgument";
import { Ep09Ch07SmithCEODecree } from "./chapters/Ep09Ch07SmithCEODecree";
import { EP09_CHAPTER_COMP_IDS, getEp09Chapter } from "./chapters/chapterHelpers";
import { Ep09Teaser1Vertical } from "./verticals/Ep09Teaser1Vertical";
import { Ep09Short1Vertical } from "./verticals/Ep09Short1Vertical";
import { Ep09Short2Vertical } from "./verticals/Ep09Short2Vertical";
import { EP09_VERTICAL_COMP_IDS, getEp09Vertical } from "./verticals/verticalHelpers";

const CHAPTER_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep09Ch01ColdOpen },
  { id: "ch02", comp: Ep09Ch02PinFactoryScale },
  { id: "ch03", comp: Ep09Ch03JointStockCanals },
  { id: "ch04", comp: Ep09Ch04TraderVsSovereign },
  { id: "ch05", comp: Ep09Ch05MarketplaceToll3D },
  { id: "ch06", comp: Ep09Ch06CounterArgument },
  { id: "ch07", comp: Ep09Ch07SmithCEODecree },
];

const VERTICAL_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "teaser1", comp: Ep09Teaser1Vertical },
  { id: "short1", comp: Ep09Short1Vertical },
  { id: "short2", comp: Ep09Short2Vertical },
];

export const Ep09Compositions: React.FC = () =>
  React.createElement(
    Folder,
    { name: "NotBoringEconomics-EP09" },
    ...CHAPTER_COMPS.map(({ id, comp }) => {
      const ch = getEp09Chapter(id);
      const compId = ch.compId || EP09_CHAPTER_COMP_IDS[id];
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
      const v = getEp09Vertical(id);
      const compId = v.compId || EP09_VERTICAL_COMP_IDS[id];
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
      id: "Ep09ThumbA",
      component: Ep09ThumbA,
      width: 1280,
      height: 720,
    }),
  );

registerRoot(Ep09Compositions);
