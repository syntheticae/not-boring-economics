import React from "react";
import { Composition, Folder, Still, registerRoot } from "remotion";
import { Ep10ThumbA } from "./Ep10Thumbnails";
import { Ep10Ch01ColdOpen } from "./chapters/Ep10Ch01ColdOpen";
import { Ep10Ch02WhyMoneyFreezes } from "./chapters/Ep10Ch02WhyMoneyFreezes";
import { Ep10Ch03MiracleOfWorgl } from "./chapters/Ep10Ch03MiracleOfWorgl";
import { Ep10Ch04NineTimesFaster } from "./chapters/Ep10Ch04NineTimesFaster";
import { Ep10Ch05VelocityMachine3D } from "./chapters/Ep10Ch05VelocityMachine3D";
import { Ep10Ch06ModernGhosts } from "./chapters/Ep10Ch06ModernGhosts";
import { Ep10Ch07TwoJobsVerdict } from "./chapters/Ep10Ch07TwoJobsVerdict";
import { EP10_CHAPTER_COMP_IDS, getEp10Chapter } from "./chapters/chapterHelpers";
import { Ep10Teaser1Vertical } from "./verticals/Ep10Teaser1Vertical";
import { Ep10Short1Vertical } from "./verticals/Ep10Short1Vertical";
import { Ep10Short2Vertical } from "./verticals/Ep10Short2Vertical";
import { EP10_VERTICAL_COMP_IDS, getEp10Vertical } from "./verticals/verticalHelpers";

const CHAPTER_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep10Ch01ColdOpen },
  { id: "ch02", comp: Ep10Ch02WhyMoneyFreezes },
  { id: "ch03", comp: Ep10Ch03MiracleOfWorgl },
  { id: "ch04", comp: Ep10Ch04NineTimesFaster },
  { id: "ch05", comp: Ep10Ch05VelocityMachine3D },
  { id: "ch06", comp: Ep10Ch06ModernGhosts },
  { id: "ch07", comp: Ep10Ch07TwoJobsVerdict },
];

const VERTICAL_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "teaser1", comp: Ep10Teaser1Vertical },
  { id: "short1", comp: Ep10Short1Vertical },
  { id: "short2", comp: Ep10Short2Vertical },
];

export const Ep10Compositions: React.FC = () =>
  React.createElement(
    Folder,
    { name: "NotBoringEconomics-EP10" },
    ...CHAPTER_COMPS.map(({ id, comp }) => {
      const ch = getEp10Chapter(id);
      const compId = ch.compId || EP10_CHAPTER_COMP_IDS[id];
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
      const v = getEp10Vertical(id);
      const compId = v.compId || EP10_VERTICAL_COMP_IDS[id];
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
      id: "Ep10ThumbA",
      component: Ep10ThumbA,
      width: 1280,
      height: 720,
    }),
  );

registerRoot(Ep10Compositions);
