import React from "react";
import { Composition, Folder, registerRoot } from "remotion";
import { Ep03ThumbA } from "./Ep03Thumbnails";
import { Ep03Ch01ColdOpen } from "./chapters/Ep03Ch01ColdOpen";
import { Ep03Ch02FlyingMath } from "./chapters/Ep03Ch02FlyingMath";
import { Ep03Ch03AmexMachine } from "./chapters/Ep03Ch03AmexMachine";
import { Ep03Ch04FloatVault } from "./chapters/Ep03Ch04FloatVault";
import { Ep03Ch05Collateralized } from "./chapters/Ep03Ch05Collateralized";
import { Ep03Ch06Crackdown2026 } from "./chapters/Ep03Ch06Crackdown2026";
import { Ep03Ch07Verdict } from "./chapters/Ep03Ch07Verdict";
import { EP03_CHAPTER_COMP_IDS, getEp03Chapter } from "./chapters/chapterHelpers";
import { Ep03Teaser1Vertical } from "./verticals/Ep03Teaser1Vertical";
import { Ep03Short1Vertical } from "./verticals/Ep03Short1Vertical";
import { Ep03Short2Vertical } from "./verticals/Ep03Short2Vertical";
import { EP03_VERTICAL_COMP_IDS, getEp03Vertical } from "./verticals/verticalHelpers";

const CHAPTER_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep03Ch01ColdOpen },
  { id: "ch02", comp: Ep03Ch02FlyingMath },
  { id: "ch03", comp: Ep03Ch03AmexMachine },
  { id: "ch04", comp: Ep03Ch04FloatVault },
  { id: "ch05", comp: Ep03Ch05Collateralized },
  { id: "ch06", comp: Ep03Ch06Crackdown2026 },
  { id: "ch07", comp: Ep03Ch07Verdict },
];

const VERTICAL_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "teaser1", comp: Ep03Teaser1Vertical },
  { id: "short1", comp: Ep03Short1Vertical },
  { id: "short2", comp: Ep03Short2Vertical },
];

export const Ep03Root: React.FC = () =>
  React.createElement(
    React.Fragment,
    null,
    React.createElement(
      Folder,
      { name: "NotBoringEconomics-EP03-Full" },
      ...CHAPTER_COMPS.map(({ id, comp }) => {
        const ch = getEp03Chapter(id);
        const compId = ch.compId || EP03_CHAPTER_COMP_IDS[id];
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
    ),
    React.createElement(
      Folder,
      { name: "NotBoringEconomics-EP03-Verticals" },
      ...VERTICAL_COMPS.map(({ id, comp }) => {
        const v = getEp03Vertical(id);
        const compId = v.compId || EP03_VERTICAL_COMP_IDS[id];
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
    ),
    React.createElement(
      Folder,
      { name: "NotBoringEconomics-EP03-Thumbnails" },
      React.createElement(Composition, {
        id: "Ep03ThumbA",
        component: Ep03ThumbA,
        durationInFrames: 1,
        fps: 30,
        width: 1280,
        height: 720,
      }),
    ),
  );

registerRoot(Ep03Root);
