import React from "react";
import { Composition, Folder, Still, registerRoot } from "remotion";
import { Ep35ThumbA } from "./Ep35Thumbnails";
import { Ep35Ch01EmptyTreadmillHook } from "./chapters/Ep35Ch01EmptyTreadmillHook";
import { Ep35Ch02OversoldFloorMath } from "./chapters/Ep35Ch02OversoldFloorMath";
import { Ep35Ch03PayingNotToGo } from "./chapters/Ep35Ch03PayingNotToGo";
import { Ep35Ch04AchAndFranchiseToll } from "./chapters/Ep35Ch04AchAndFranchiseToll";
import { Ep35Ch05EquipmentRefreshMachine } from "./chapters/Ep35Ch05EquipmentRefreshMachine";
import { Ep35Ch06LuxuryVsSecuritizedDebt } from "./chapters/Ep35Ch06LuxuryVsSecuritizedDebt";
import { Ep35Ch07ClickToCancelAndHorizon } from "./chapters/Ep35Ch07ClickToCancelAndHorizon";
import { EP35_CHAPTER_COMP_IDS, getEp35Chapter } from "./chapters/chapterHelpers";
import { Ep35Short1Vertical } from "./verticals/Ep35Short1Vertical";
import { Ep35Short2Vertical } from "./verticals/Ep35Short2Vertical";
import { EP35_VERTICAL_COMP_IDS, getEp35Vertical } from "./verticals/verticalHelpers";

const CHAPTER_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep35Ch01EmptyTreadmillHook },
  { id: "ch02", comp: Ep35Ch02OversoldFloorMath },
  { id: "ch03", comp: Ep35Ch03PayingNotToGo },
  { id: "ch04", comp: Ep35Ch04AchAndFranchiseToll },
  { id: "ch05", comp: Ep35Ch05EquipmentRefreshMachine },
  { id: "ch06", comp: Ep35Ch06LuxuryVsSecuritizedDebt },
  { id: "ch07", comp: Ep35Ch07ClickToCancelAndHorizon },
];

const VERTICAL_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep35Short1Vertical },
  { id: "short2", comp: Ep35Short2Vertical },
];

export const Ep35Compositions: React.FC = () =>
  React.createElement(
    Folder,
    { name: "NotBoringEconomics-EP35" },
    ...CHAPTER_COMPS.map(({ id, comp }) => {
      const ch = getEp35Chapter(id);
      const compId = ch.compId || EP35_CHAPTER_COMP_IDS[id];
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
      const v = getEp35Vertical(id);
      const compId = v.compId || EP35_VERTICAL_COMP_IDS[id];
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
      id: "Ep35ThumbA",
      component: Ep35ThumbA,
      width: 1280,
      height: 720,
    }),
  );

registerRoot(Ep35Compositions);
