import React from "react";
import { Composition, Folder, Still, registerRoot } from "remotion";
import { Ep22ThumbA } from "./Ep22Thumbnails";
import { Ep22Ch01ColdOpen } from "./chapters/Ep22Ch01ColdOpen";
import { Ep22Ch02BeckerParadox } from "./chapters/Ep22Ch02BeckerParadox";
import { Ep22Ch03AllocationLedger } from "./chapters/Ep22Ch03AllocationLedger";
import { Ep22Ch04FoundationMoat } from "./chapters/Ep22Ch04FoundationMoat";
import { Ep22Ch05BoutiqueVault3D } from "./chapters/Ep22Ch05BoutiqueVault3D";
import { Ep22Ch06BulleContradiction } from "./chapters/Ep22Ch06BulleContradiction";
import { Ep22Ch07GlobalBlueprint } from "./chapters/Ep22Ch07GlobalBlueprint";
import { EP22_CHAPTER_COMP_IDS, getEp22Chapter } from "./chapters/chapterHelpers";
import { Ep22Short1Vertical } from "./verticals/Ep22Short1Vertical";
import { Ep22Short2Vertical } from "./verticals/Ep22Short2Vertical";
import { EP22_VERTICAL_COMP_IDS, getEp22Vertical } from "./verticals/verticalHelpers";

const CHAPTER_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep22Ch01ColdOpen },
  { id: "ch02", comp: Ep22Ch02BeckerParadox },
  { id: "ch03", comp: Ep22Ch03AllocationLedger },
  { id: "ch04", comp: Ep22Ch04FoundationMoat },
  { id: "ch05", comp: Ep22Ch05BoutiqueVault3D },
  { id: "ch06", comp: Ep22Ch06BulleContradiction },
  { id: "ch07", comp: Ep22Ch07GlobalBlueprint },
];

const VERTICAL_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep22Short1Vertical },
  { id: "short2", comp: Ep22Short2Vertical },
];

export const Ep22Compositions: React.FC = () =>
  React.createElement(
    Folder,
    { name: "NotBoringEconomics-EP22" },
    ...CHAPTER_COMPS.map(({ id, comp }) => {
      const ch = getEp22Chapter(id);
      const compId = ch.compId || EP22_CHAPTER_COMP_IDS[id];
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
      const v = getEp22Vertical(id);
      const compId = v.compId || EP22_VERTICAL_COMP_IDS[id];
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
      id: "Ep22ThumbA",
      component: Ep22ThumbA,
      width: 1280,
      height: 720,
    }),
  );

registerRoot(Ep22Compositions);
