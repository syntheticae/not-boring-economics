import React from "react";
import { Composition, Folder, Still, registerRoot } from "remotion";
import { Ep30ThumbA } from "./Ep30Thumbnails";
import { Ep30Ch01HiddenCityHook } from "./chapters/Ep30Ch01HiddenCityHook";
import { Ep30Ch02DeregulationOrigin } from "./chapters/Ep30Ch02DeregulationOrigin";
import { Ep30Ch03FortressHubMath } from "./chapters/Ep30Ch03FortressHubMath";
import { Ep30Ch04YieldManagementEngine } from "./chapters/Ep30Ch04YieldManagementEngine";
import { Ep30Ch05HubSpokeRunway3D } from "./chapters/Ep30Ch05HubSpokeRunway3D";
import { Ep30Ch06SkiplaggedLawsuits } from "./chapters/Ep30Ch06SkiplaggedLawsuits";
import { Ep30Ch07CrossSubsidyTrap } from "./chapters/Ep30Ch07CrossSubsidyTrap";
import { EP30_CHAPTER_COMP_IDS, getEp30Chapter } from "./chapters/chapterHelpers";
import { Ep30Short1Vertical } from "./verticals/Ep30Short1Vertical";
import { Ep30Short2Vertical } from "./verticals/Ep30Short2Vertical";
import { EP30_VERTICAL_COMP_IDS, getEp30Vertical } from "./verticals/verticalHelpers";

const CHAPTER_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep30Ch01HiddenCityHook },
  { id: "ch02", comp: Ep30Ch02DeregulationOrigin },
  { id: "ch03", comp: Ep30Ch03FortressHubMath },
  { id: "ch04", comp: Ep30Ch04YieldManagementEngine },
  { id: "ch05", comp: Ep30Ch05HubSpokeRunway3D },
  { id: "ch06", comp: Ep30Ch06SkiplaggedLawsuits },
  { id: "ch07", comp: Ep30Ch07CrossSubsidyTrap },
];

const VERTICAL_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep30Short1Vertical },
  { id: "short2", comp: Ep30Short2Vertical },
];

export const Ep30Compositions: React.FC = () =>
  React.createElement(
    Folder,
    { name: "NotBoringEconomics-EP30" },
    ...CHAPTER_COMPS.map(({ id, comp }) => {
      const ch = getEp30Chapter(id);
      const compId = ch.compId || EP30_CHAPTER_COMP_IDS[id];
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
      const v = getEp30Vertical(id);
      const compId = v.compId || EP30_VERTICAL_COMP_IDS[id];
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
      id: "Ep30ThumbA",
      component: Ep30ThumbA,
      width: 1280,
      height: 720,
    }),
  );

registerRoot(Ep30Compositions);
