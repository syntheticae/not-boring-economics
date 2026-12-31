import React from "react";
import { Composition, Folder, Still, registerRoot } from "remotion";
import { Ep20ThumbA } from "./Ep20Thumbnails";
import { Ep20Ch01ColdOpen } from "./chapters/Ep20Ch01ColdOpen";
import { Ep20Ch02EightIsGreat } from "./chapters/Ep20Ch02EightIsGreat";
import { Ep20Ch03BalanceSheetCage } from "./chapters/Ep20Ch03BalanceSheetCage";
import { Ep20Ch04ForegoneCompounding } from "./chapters/Ep20Ch04ForegoneCompounding";
import { Ep20Ch05CapVault3D } from "./chapters/Ep20Ch05CapVault3D";
import { Ep20Ch06RegionalSpillover } from "./chapters/Ep20Ch06RegionalSpillover";
import { Ep20Ch07Unshackled2026 } from "./chapters/Ep20Ch07Unshackled2026";
import { EP20_CHAPTER_COMP_IDS, getEp20Chapter } from "./chapters/chapterHelpers";
import { Ep20Short1Vertical } from "./verticals/Ep20Short1Vertical";
import { Ep20Short2Vertical } from "./verticals/Ep20Short2Vertical";
import { EP20_VERTICAL_COMP_IDS, getEp20Vertical } from "./verticals/verticalHelpers";

const CHAPTER_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep20Ch01ColdOpen },
  { id: "ch02", comp: Ep20Ch02EightIsGreat },
  { id: "ch03", comp: Ep20Ch03BalanceSheetCage },
  { id: "ch04", comp: Ep20Ch04ForegoneCompounding },
  { id: "ch05", comp: Ep20Ch05CapVault3D },
  { id: "ch06", comp: Ep20Ch06RegionalSpillover },
  { id: "ch07", comp: Ep20Ch07Unshackled2026 },
];

const VERTICAL_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep20Short1Vertical },
  { id: "short2", comp: Ep20Short2Vertical },
];

export const Ep20Compositions: React.FC = () =>
  React.createElement(
    Folder,
    { name: "NotBoringEconomics-EP20" },
    ...CHAPTER_COMPS.map(({ id, comp }) => {
      const ch = getEp20Chapter(id);
      const compId = ch.compId || EP20_CHAPTER_COMP_IDS[id];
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
      const v = getEp20Vertical(id);
      const compId = v.compId || EP20_VERTICAL_COMP_IDS[id];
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
      id: "Ep20ThumbA",
      component: Ep20ThumbA,
      width: 1280,
      height: 720,
    }),
  );

registerRoot(Ep20Compositions);
