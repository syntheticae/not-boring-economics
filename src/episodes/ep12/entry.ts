import React from "react";
import { Composition, Folder, Still, registerRoot } from "remotion";
import { Ep12ThumbA } from "./Ep12Thumbnails";
import { Ep12Ch01ColdOpen } from "./chapters/Ep12Ch01ColdOpen";
import { Ep12Ch02TheEscalationTrap } from "./chapters/Ep12Ch02TheEscalationTrap";
import { Ep12Ch03ClassroomToPennyAuctions } from "./chapters/Ep12Ch03ClassroomToPennyAuctions";
import { Ep12Ch04SpectrumBiddingWars } from "./chapters/Ep12Ch04SpectrumBiddingWars";
import { Ep12Ch05DollarTrapMachine3D } from "./chapters/Ep12Ch05DollarTrapMachine3D";
import { Ep12Ch06TheMathExit } from "./chapters/Ep12Ch06TheMathExit";
import { Ep12Ch07TheVerdict } from "./chapters/Ep12Ch07TheVerdict";
import { EP12_CHAPTER_COMP_IDS, getEp12Chapter } from "./chapters/chapterHelpers";
import { Ep12Teaser1Vertical } from "./verticals/Ep12Teaser1Vertical";
import { Ep12Short1Vertical } from "./verticals/Ep12Short1Vertical";
import { Ep12Short2Vertical } from "./verticals/Ep12Short2Vertical";
import { EP12_VERTICAL_COMP_IDS, getEp12Vertical } from "./verticals/verticalHelpers";

const CHAPTER_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep12Ch01ColdOpen },
  { id: "ch02", comp: Ep12Ch02TheEscalationTrap },
  { id: "ch03", comp: Ep12Ch03ClassroomToPennyAuctions },
  { id: "ch04", comp: Ep12Ch04SpectrumBiddingWars },
  { id: "ch05", comp: Ep12Ch05DollarTrapMachine3D },
  { id: "ch06", comp: Ep12Ch06TheMathExit },
  { id: "ch07", comp: Ep12Ch07TheVerdict },
];

const VERTICAL_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "teaser1", comp: Ep12Teaser1Vertical },
  { id: "short1", comp: Ep12Short1Vertical },
  { id: "short2", comp: Ep12Short2Vertical },
];

export const Ep12Compositions: React.FC = () =>
  React.createElement(
    Folder,
    { name: "NotBoringEconomics-EP12" },
    ...CHAPTER_COMPS.map(({ id, comp }) => {
      const ch = getEp12Chapter(id);
      const compId = ch.compId || EP12_CHAPTER_COMP_IDS[id];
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
      const v = getEp12Vertical(id);
      const compId = v.compId || EP12_VERTICAL_COMP_IDS[id];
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
      id: "Ep12ThumbA",
      component: Ep12ThumbA,
      width: 1280,
      height: 720,
    }),
  );

registerRoot(Ep12Compositions);
