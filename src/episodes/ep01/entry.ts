import React from "react";
import { Composition, Folder, registerRoot } from "remotion";
import { Ep01Ch01ColdOpen } from "./chapters/Ep01Ch01ColdOpen";
import { Ep01Ch02AntiRetailer } from "./chapters/Ep01Ch02AntiRetailer";
import { Ep01Ch03LossLeaders } from "./chapters/Ep01Ch03LossLeaders";
import { Ep01Ch04Form10K } from "./chapters/Ep01Ch04Form10K";
import { Ep01Ch05ExecutiveFlywheel } from "./chapters/Ep01Ch05ExecutiveFlywheel";
import { Ep01Ch06CashFloat } from "./chapters/Ep01Ch06CashFloat";
import { Ep01Ch07Verdict } from "./chapters/Ep01Ch07Verdict";
import { getEp01Chapter } from "./chapters/chapterHelpers";

const CHAPTER_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep01Ch01ColdOpen },
  { id: "ch02", comp: Ep01Ch02AntiRetailer },
  { id: "ch03", comp: Ep01Ch03LossLeaders },
  { id: "ch04", comp: Ep01Ch04Form10K },
  { id: "ch05", comp: Ep01Ch05ExecutiveFlywheel },
  { id: "ch06", comp: Ep01Ch06CashFloat },
  { id: "ch07", comp: Ep01Ch07Verdict },
];

export const Ep01Root: React.FC = () =>
  React.createElement(
    Folder,
    { name: "NotBoringEconomics-EP01-Full" },
    ...CHAPTER_COMPS.map(({ id, comp }) => {
      const ch = getEp01Chapter(id);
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
  );

registerRoot(Ep01Root);
