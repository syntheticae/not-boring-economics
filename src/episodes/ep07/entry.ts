import React from "react";
import { Composition, Folder, Still, registerRoot } from "remotion";
import { Ep07ThumbA } from "./Ep07Thumbnails";
import { Ep07Ch01ColdOpen } from "./chapters/Ep07Ch01ColdOpen";
import { Ep07Ch02TheBankLockout } from "./chapters/Ep07Ch02TheBankLockout";
import { Ep07Ch03PubsAsClearinghouses } from "./chapters/Ep07Ch03PubsAsClearinghouses";
import { Ep07Ch04EndorsedChequeMoney } from "./chapters/Ep07Ch04EndorsedChequeMoney";
import { Ep07Ch05VaultVsPub3D } from "./chapters/Ep07Ch05VaultVsPub3D";
import { Ep07Ch06HiddenCracks } from "./chapters/Ep07Ch06HiddenCracks";
import { Ep07Ch07WhatMoneyReallyIs } from "./chapters/Ep07Ch07WhatMoneyReallyIs";
import { EP07_CHAPTER_COMP_IDS, getEp07Chapter } from "./chapters/chapterHelpers";
import { Ep07Teaser1Vertical } from "./verticals/Ep07Teaser1Vertical";
import { Ep07Short1Vertical } from "./verticals/Ep07Short1Vertical";
import { Ep07Short2Vertical } from "./verticals/Ep07Short2Vertical";
import { EP07_VERTICAL_COMP_IDS, getEp07Vertical } from "./verticals/verticalHelpers";

const CHAPTER_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep07Ch01ColdOpen },
  { id: "ch02", comp: Ep07Ch02TheBankLockout },
  { id: "ch03", comp: Ep07Ch03PubsAsClearinghouses },
  { id: "ch04", comp: Ep07Ch04EndorsedChequeMoney },
  { id: "ch05", comp: Ep07Ch05VaultVsPub3D },
  { id: "ch06", comp: Ep07Ch06HiddenCracks },
  { id: "ch07", comp: Ep07Ch07WhatMoneyReallyIs },
];

const VERTICAL_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "teaser1", comp: Ep07Teaser1Vertical },
  { id: "short1", comp: Ep07Short1Vertical },
  { id: "short2", comp: Ep07Short2Vertical },
];

export const Ep07Compositions: React.FC = () =>
  React.createElement(
    Folder,
    { name: "NotBoringEconomics-EP07" },
    ...CHAPTER_COMPS.map(({ id, comp }) => {
      const ch = getEp07Chapter(id);
      const compId = ch.compId || EP07_CHAPTER_COMP_IDS[id];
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
      const v = getEp07Vertical(id);
      const compId = v.compId || EP07_VERTICAL_COMP_IDS[id];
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
      id: "Ep07ThumbA",
      component: Ep07ThumbA,
      width: 1280,
      height: 720,
    }),
  );

registerRoot(Ep07Compositions);
