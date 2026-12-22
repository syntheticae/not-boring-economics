import React from "react";
import { Composition, Folder, registerRoot } from "remotion";
import { Ep02ThumbA } from "./Ep02Thumbnails";
import { Ep02Ch01ColdOpen } from "./chapters/Ep02Ch01ColdOpen";
import { Ep02Ch02DataCenter } from "./chapters/Ep02Ch02DataCenter";
import { Ep02Ch03Fabless } from "./chapters/Ep02Ch03Fabless";
import { Ep02Ch04Form10K } from "./chapters/Ep02Ch04Form10K";
import { Ep02Ch05BankLoop } from "./chapters/Ep02Ch05BankLoop";
import { Ep02Ch06SupplyRisk } from "./chapters/Ep02Ch06SupplyRisk";
import { Ep02Ch07Verdict } from "./chapters/Ep02Ch07Verdict";
import { getEp02Chapter } from "./chapters/chapterHelpers";
import { Ep02Teaser1Vertical } from "./verticals/Ep02Teaser1Vertical";
import { Ep02Short1Vertical } from "./verticals/Ep02Short1Vertical";
import { Ep02Short2Vertical } from "./verticals/Ep02Short2Vertical";
import { getEp02Vertical } from "./verticals/verticalHelpers";

const CHAPTER_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep02Ch01ColdOpen },
  { id: "ch02", comp: Ep02Ch02DataCenter },
  { id: "ch03", comp: Ep02Ch03Fabless },
  { id: "ch04", comp: Ep02Ch04Form10K },
  { id: "ch05", comp: Ep02Ch05BankLoop },
  { id: "ch06", comp: Ep02Ch06SupplyRisk },
  { id: "ch07", comp: Ep02Ch07Verdict },
];

const VERTICAL_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "teaser1", comp: Ep02Teaser1Vertical },
  { id: "short1", comp: Ep02Short1Vertical },
  { id: "short2", comp: Ep02Short2Vertical },
];

export const Ep02Root: React.FC = () =>
  React.createElement(
    React.Fragment,
    null,
    React.createElement(
      Folder,
      { name: "NotBoringEconomics-EP02-Full" },
      ...CHAPTER_COMPS.map(({ id, comp }) => {
        const ch = getEp02Chapter(id);
        return React.createElement(Composition, {
          key: ch.compId,
          id: ch.compId,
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
      { name: "NotBoringEconomics-EP02-Verticals" },
      ...VERTICAL_COMPS.map(({ id, comp }) => {
        const v = getEp02Vertical(id);
        return React.createElement(Composition, {
          key: v.compId,
          id: v.compId,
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
      { name: "NotBoringEconomics-EP02-Thumbnails" },
      React.createElement(Composition, {
        id: "Ep02ThumbA",
        component: Ep02ThumbA,
        durationInFrames: 1,
        fps: 30,
        width: 1280,
        height: 720,
      }),
    ),
  );

registerRoot(Ep02Root);
