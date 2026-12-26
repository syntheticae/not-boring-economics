import React from "react";
import { Composition, Folder, Still, registerRoot } from "remotion";
import { Ep15ThumbA } from "./Ep15Thumbnails";
import { Ep15Ch01ColdOpen } from "./chapters/Ep15Ch01ColdOpen";
import { Ep15Ch02The1945CigaretteStandard } from "./chapters/Ep15Ch02The1945CigaretteStandard";
import { Ep15Ch03TheTrayCutAndNineXBoard } from "./chapters/Ep15Ch03TheTrayCutAndNineXBoard";
import { Ep15Ch04TheFourHourNoodle } from "./chapters/Ep15Ch04TheFourHourNoodle";
import { Ep15Ch05TheClosedLoopMint3D } from "./chapters/Ep15Ch05TheClosedLoopMint3D";
import { Ep15Ch06The46StateMarkupAudit } from "./chapters/Ep15Ch06The46StateMarkupAudit";
import { Ep15Ch07WhatSoupTeachesAboutMoney } from "./chapters/Ep15Ch07WhatSoupTeachesAboutMoney";
import { EP15_CHAPTER_COMP_IDS, getEp15Chapter } from "./chapters/chapterHelpers";
import { Ep15Short1Vertical } from "./verticals/Ep15Short1Vertical";
import { Ep15Short2Vertical } from "./verticals/Ep15Short2Vertical";
import { EP15_VERTICAL_COMP_IDS, getEp15Vertical } from "./verticals/verticalHelpers";

const CHAPTER_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep15Ch01ColdOpen },
  { id: "ch02", comp: Ep15Ch02The1945CigaretteStandard },
  { id: "ch03", comp: Ep15Ch03TheTrayCutAndNineXBoard },
  { id: "ch04", comp: Ep15Ch04TheFourHourNoodle },
  { id: "ch05", comp: Ep15Ch05TheClosedLoopMint3D },
  { id: "ch06", comp: Ep15Ch06The46StateMarkupAudit },
  { id: "ch07", comp: Ep15Ch07WhatSoupTeachesAboutMoney },
];

const VERTICAL_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep15Short1Vertical },
  { id: "short2", comp: Ep15Short2Vertical },
];

export const Ep15Compositions: React.FC = () =>
  React.createElement(
    Folder,
    { name: "NotBoringEconomics-EP15" },
    ...CHAPTER_COMPS.map(({ id, comp }) => {
      const ch = getEp15Chapter(id);
      const compId = ch.compId || EP15_CHAPTER_COMP_IDS[id];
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
      const v = getEp15Vertical(id);
      const compId = v.compId || EP15_VERTICAL_COMP_IDS[id];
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
      id: "Ep15ThumbA",
      component: Ep15ThumbA,
      width: 1280,
      height: 720,
    }),
  );

registerRoot(Ep15Compositions);
