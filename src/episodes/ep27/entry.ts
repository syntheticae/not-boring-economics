import React from "react";
import { Composition, Folder, Still, registerRoot } from "remotion";
import { Ep27ThumbA } from "./Ep27Thumbnails";
import { Ep27Ch01PriceParadoxHook } from "./chapters/Ep27Ch01PriceParadoxHook";
import { Ep27Ch02HarborGangMap } from "./chapters/Ep27Ch02HarborGangMap";
import { Ep27Ch03RopeCuttingLadder } from "./chapters/Ep27Ch03RopeCuttingLadder";
import { Ep27Ch04TailNotchRulebook } from "./chapters/Ep27Ch04TailNotchRulebook";
import { Ep27Ch05Commons3DStage } from "./chapters/Ep27Ch05Commons3DStage";
import { Ep27Ch06CodCounterfactual } from "./chapters/Ep27Ch06CodCounterfactual";
import { Ep27Ch07WarmingStressTest } from "./chapters/Ep27Ch07WarmingStressTest";
import { EP27_CHAPTER_COMP_IDS, getEp27Chapter } from "./chapters/chapterHelpers";
import { Ep27Short1Vertical } from "./verticals/Ep27Short1Vertical";
import { Ep27Short2Vertical } from "./verticals/Ep27Short2Vertical";
import { EP27_VERTICAL_COMP_IDS, getEp27Vertical } from "./verticals/verticalHelpers";

const CHAPTER_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep27Ch01PriceParadoxHook },
  { id: "ch02", comp: Ep27Ch02HarborGangMap },
  { id: "ch03", comp: Ep27Ch03RopeCuttingLadder },
  { id: "ch04", comp: Ep27Ch04TailNotchRulebook },
  { id: "ch05", comp: Ep27Ch05Commons3DStage },
  { id: "ch06", comp: Ep27Ch06CodCounterfactual },
  { id: "ch07", comp: Ep27Ch07WarmingStressTest },
];

const VERTICAL_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep27Short1Vertical },
  { id: "short2", comp: Ep27Short2Vertical },
];

export const Ep27Compositions: React.FC = () =>
  React.createElement(
    Folder,
    { name: "NotBoringEconomics-EP27" },
    ...CHAPTER_COMPS.map(({ id, comp }) => {
      const ch = getEp27Chapter(id);
      const compId = ch.compId || EP27_CHAPTER_COMP_IDS[id];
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
      const v = getEp27Vertical(id);
      const compId = v.compId || EP27_VERTICAL_COMP_IDS[id];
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
      id: "Ep27ThumbA",
      component: Ep27ThumbA,
      width: 1280,
      height: 720,
    }),
  );

registerRoot(Ep27Compositions);
