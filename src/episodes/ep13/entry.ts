import React from "react";
import { Composition, Folder, Still, registerRoot } from "remotion";
import { Ep13ThumbA } from "./Ep13Thumbnails";
import { Ep13Ch01ColdOpen } from "./chapters/Ep13Ch01ColdOpen";
import { Ep13Ch02SixFailedPlans } from "./chapters/Ep13Ch02SixFailedPlans";
import { Ep13Ch03TheFiscalTrap } from "./chapters/Ep13Ch03TheFiscalTrap";
import { Ep13Ch04TheVirtualCurrency } from "./chapters/Ep13Ch04TheVirtualCurrency";
import { Ep13Ch05TheDualClock3D } from "./chapters/Ep13Ch05TheDualClock3D";
import { Ep13Ch06JulyFirstCliff } from "./chapters/Ep13Ch06JulyFirstCliff";
import { Ep13Ch07TheHiddenBill } from "./chapters/Ep13Ch07TheHiddenBill";
import { EP13_CHAPTER_COMP_IDS, getEp13Chapter } from "./chapters/chapterHelpers";
import { Ep13Teaser1Vertical } from "./verticals/Ep13Teaser1Vertical";
import { Ep13Short1Vertical } from "./verticals/Ep13Short1Vertical";
import { Ep13Short2Vertical } from "./verticals/Ep13Short2Vertical";
import { EP13_VERTICAL_COMP_IDS, getEp13Vertical } from "./verticals/verticalHelpers";

const CHAPTER_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep13Ch01ColdOpen },
  { id: "ch02", comp: Ep13Ch02SixFailedPlans },
  { id: "ch03", comp: Ep13Ch03TheFiscalTrap },
  { id: "ch04", comp: Ep13Ch04TheVirtualCurrency },
  { id: "ch05", comp: Ep13Ch05TheDualClock3D },
  { id: "ch06", comp: Ep13Ch06JulyFirstCliff },
  { id: "ch07", comp: Ep13Ch07TheHiddenBill },
];

const VERTICAL_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "teaser1", comp: Ep13Teaser1Vertical },
  { id: "short1", comp: Ep13Short1Vertical },
  { id: "short2", comp: Ep13Short2Vertical },
];

export const Ep13Compositions: React.FC = () =>
  React.createElement(
    Folder,
    { name: "NotBoringEconomics-EP13" },
    ...CHAPTER_COMPS.map(({ id, comp }) => {
      const ch = getEp13Chapter(id);
      const compId = ch.compId || EP13_CHAPTER_COMP_IDS[id];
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
      const v = getEp13Vertical(id);
      const compId = v.compId || EP13_VERTICAL_COMP_IDS[id];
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
      id: "Ep13ThumbA",
      component: Ep13ThumbA,
      width: 1280,
      height: 720,
    }),
  );

registerRoot(Ep13Compositions);
