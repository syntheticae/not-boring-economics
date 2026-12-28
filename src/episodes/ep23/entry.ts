import React from "react";
import { Composition, Folder, Still, registerRoot } from "remotion";
import { Ep23ThumbA } from "./Ep23Thumbnails";
import { Ep23Ch01ColdOpen } from "./chapters/Ep23Ch01ColdOpen";
import { Ep23Ch02MarginChasm } from "./chapters/Ep23Ch02MarginChasm";
import { Ep23Ch03LeaseStack } from "./chapters/Ep23Ch03LeaseStack";
import { Ep23Ch04LandMythBust } from "./chapters/Ep23Ch04LandMythBust";
import { Ep23Ch05CornerVault3D } from "./chapters/Ep23Ch05CornerVault3D";
import { Ep23Ch06DebtAndRisk } from "./chapters/Ep23Ch06DebtAndRisk";
import { Ep23Ch07GlobalTakeaway } from "./chapters/Ep23Ch07GlobalTakeaway";
import { EP23_CHAPTER_COMP_IDS, getEp23Chapter } from "./chapters/chapterHelpers";
import { Ep23Short1Vertical } from "./verticals/Ep23Short1Vertical";
import { Ep23Short2Vertical } from "./verticals/Ep23Short2Vertical";
import { EP23_VERTICAL_COMP_IDS, getEp23Vertical } from "./verticals/verticalHelpers";

const CHAPTER_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep23Ch01ColdOpen },
  { id: "ch02", comp: Ep23Ch02MarginChasm },
  { id: "ch03", comp: Ep23Ch03LeaseStack },
  { id: "ch04", comp: Ep23Ch04LandMythBust },
  { id: "ch05", comp: Ep23Ch05CornerVault3D },
  { id: "ch06", comp: Ep23Ch06DebtAndRisk },
  { id: "ch07", comp: Ep23Ch07GlobalTakeaway },
];

const VERTICAL_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep23Short1Vertical },
  { id: "short2", comp: Ep23Short2Vertical },
];

export const Ep23Compositions: React.FC = () =>
  React.createElement(
    Folder,
    { name: "NotBoringEconomics-EP23" },
    ...CHAPTER_COMPS.map(({ id, comp }) => {
      const ch = getEp23Chapter(id);
      const compId = ch.compId || EP23_CHAPTER_COMP_IDS[id];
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
      const v = getEp23Vertical(id);
      const compId = v.compId || EP23_VERTICAL_COMP_IDS[id];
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
      id: "Ep23ThumbA",
      component: Ep23ThumbA,
      width: 1280,
      height: 720,
    }),
  );

registerRoot(Ep23Compositions);
