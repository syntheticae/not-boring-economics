import React from "react";
import { Composition, Folder, Still, registerRoot } from "remotion";
import { Ep25ThumbA } from "./Ep25Thumbnails";
import { Ep25Ch01ColdOpen } from "./chapters/Ep25Ch01ColdOpen";
import { Ep25Ch02TollMath } from "./chapters/Ep25Ch02TollMath";
import { Ep25Ch03Accident1995 } from "./chapters/Ep25Ch03Accident1995";
import { Ep25Ch04DomainLottery } from "./chapters/Ep25Ch04DomainLottery";
import { Ep25Ch05IslandDiorama } from "./chapters/Ep25Ch05IslandDiorama";
import { Ep25Ch06RenewalCliff } from "./chapters/Ep25Ch06RenewalCliff";
import { Ep25Ch07DigitalNorway } from "./chapters/Ep25Ch07DigitalNorway";
import { EP25_CHAPTER_COMP_IDS, getEp25Chapter } from "./chapters/chapterHelpers";
import { Ep25Short1Vertical } from "./verticals/Ep25Short1Vertical";
import { Ep25Short2Vertical } from "./verticals/Ep25Short2Vertical";
import { EP25_VERTICAL_COMP_IDS, getEp25Vertical } from "./verticals/verticalHelpers";

const CHAPTER_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep25Ch01ColdOpen },
  { id: "ch02", comp: Ep25Ch02TollMath },
  { id: "ch03", comp: Ep25Ch03Accident1995 },
  { id: "ch04", comp: Ep25Ch04DomainLottery },
  { id: "ch05", comp: Ep25Ch05IslandDiorama },
  { id: "ch06", comp: Ep25Ch06RenewalCliff },
  { id: "ch07", comp: Ep25Ch07DigitalNorway },
];

const VERTICAL_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep25Short1Vertical },
  { id: "short2", comp: Ep25Short2Vertical },
];

export const Ep25Compositions: React.FC = () =>
  React.createElement(
    Folder,
    { name: "NotBoringEconomics-EP25" },
    ...CHAPTER_COMPS.map(({ id, comp }) => {
      const ch = getEp25Chapter(id);
      const compId = ch.compId || EP25_CHAPTER_COMP_IDS[id];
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
      const v = getEp25Vertical(id);
      const compId = v.compId || EP25_VERTICAL_COMP_IDS[id];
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
      id: "Ep25ThumbA",
      component: Ep25ThumbA,
      width: 1280,
      height: 720,
    }),
  );

registerRoot(Ep25Compositions);
