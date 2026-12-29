import React from "react";
import { Composition, Folder, Still, registerRoot } from "remotion";
import { Ep29ThumbA } from "./Ep29Thumbnails";
import { Ep29Ch01TollBoothHook } from "./chapters/Ep29Ch01TollBoothHook";
import { Ep29Ch02FresnoChaosOrigin } from "./chapters/Ep29Ch02FresnoChaosOrigin";
import { Ep29Ch03TheTollMath } from "./chapters/Ep29Ch03TheTollMath";
import { Ep29Ch04ZeroRiskMachine } from "./chapters/Ep29Ch04ZeroRiskMachine";
import { Ep29Ch05TollBridge3D } from "./chapters/Ep29Ch05TollBridge3D";
import { Ep29Ch06RegulationThreat } from "./chapters/Ep29Ch06RegulationThreat";
import { Ep29Ch07TollBoothTakeaway } from "./chapters/Ep29Ch07TollBoothTakeaway";
import { EP29_CHAPTER_COMP_IDS, getEp29Chapter } from "./chapters/chapterHelpers";
import { Ep29Short1Vertical } from "./verticals/Ep29Short1Vertical";
import { Ep29Short2Vertical } from "./verticals/Ep29Short2Vertical";
import { EP29_VERTICAL_COMP_IDS, getEp29Vertical } from "./verticals/verticalHelpers";

const CHAPTER_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep29Ch01TollBoothHook },
  { id: "ch02", comp: Ep29Ch02FresnoChaosOrigin },
  { id: "ch03", comp: Ep29Ch03TheTollMath },
  { id: "ch04", comp: Ep29Ch04ZeroRiskMachine },
  { id: "ch05", comp: Ep29Ch05TollBridge3D },
  { id: "ch06", comp: Ep29Ch06RegulationThreat },
  { id: "ch07", comp: Ep29Ch07TollBoothTakeaway },
];

const VERTICAL_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep29Short1Vertical },
  { id: "short2", comp: Ep29Short2Vertical },
];

export const Ep29Compositions: React.FC = () =>
  React.createElement(
    Folder,
    { name: "NotBoringEconomics-EP29" },
    ...CHAPTER_COMPS.map(({ id, comp }) => {
      const ch = getEp29Chapter(id);
      const compId = ch.compId || EP29_CHAPTER_COMP_IDS[id];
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
      const v = getEp29Vertical(id);
      const compId = v.compId || EP29_VERTICAL_COMP_IDS[id];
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
      id: "Ep29ThumbA",
      component: Ep29ThumbA,
      width: 1280,
      height: 720,
    }),
  );

registerRoot(Ep29Compositions);
