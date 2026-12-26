import React from "react";
import { Composition, Folder, Still, registerRoot } from "remotion";
import { Ep17ThumbA } from "./Ep17Thumbnails";
import { Ep17Ch01ColdOpen } from "./chapters/Ep17Ch01ColdOpen";
import { Ep17Ch02TheHardwareBait } from "./chapters/Ep17Ch02TheHardwareBait";
import { Ep17Ch03TheFiveBillionTollbooth } from "./chapters/Ep17Ch03TheFiveBillionTollbooth";
import { Ep17Ch04ChoiceArchitectureAndWages } from "./chapters/Ep17Ch04ChoiceArchitectureAndWages";
import { Ep17Ch05TheCountertopSiphon3D } from "./chapters/Ep17Ch05TheCountertopSiphon3D";
import { Ep17Ch06ToastCapitalAndPeers } from "./chapters/Ep17Ch06ToastCapitalAndPeers";
import { Ep17Ch07TheCountertopVerdict } from "./chapters/Ep17Ch07TheCountertopVerdict";
import { EP17_CHAPTER_COMP_IDS, getEp17Chapter } from "./chapters/chapterHelpers";
import { Ep17Short1Vertical } from "./verticals/Ep17Short1Vertical";
import { Ep17Short2Vertical } from "./verticals/Ep17Short2Vertical";
import { EP17_VERTICAL_COMP_IDS, getEp17Vertical } from "./verticals/verticalHelpers";

const CHAPTER_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep17Ch01ColdOpen },
  { id: "ch02", comp: Ep17Ch02TheHardwareBait },
  { id: "ch03", comp: Ep17Ch03TheFiveBillionTollbooth },
  { id: "ch04", comp: Ep17Ch04ChoiceArchitectureAndWages },
  { id: "ch05", comp: Ep17Ch05TheCountertopSiphon3D },
  { id: "ch06", comp: Ep17Ch06ToastCapitalAndPeers },
  { id: "ch07", comp: Ep17Ch07TheCountertopVerdict },
];

const VERTICAL_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep17Short1Vertical },
  { id: "short2", comp: Ep17Short2Vertical },
];

export const Ep17Compositions: React.FC = () =>
  React.createElement(
    Folder,
    { name: "NotBoringEconomics-EP17" },
    ...CHAPTER_COMPS.map(({ id, comp }) => {
      const ch = getEp17Chapter(id);
      const compId = ch.compId || EP17_CHAPTER_COMP_IDS[id];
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
      const v = getEp17Vertical(id);
      const compId = v.compId || EP17_VERTICAL_COMP_IDS[id];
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
      id: "Ep17ThumbA",
      component: Ep17ThumbA,
      width: 1280,
      height: 720,
    }),
  );

registerRoot(Ep17Compositions);
