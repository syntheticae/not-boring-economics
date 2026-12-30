import React from "react";
import { Composition, Folder, Still, registerRoot } from "remotion";
import { Ep32ThumbA } from "./Ep32Thumbnails";
import { Ep32Ch01DoughParadoxHook } from "./chapters/Ep32Ch01DoughParadoxHook";
import { Ep32Ch02OriginOfTheCommissary } from "./chapters/Ep32Ch02OriginOfTheCommissary";
import { Ep32Ch03RevenueMixVsProfit } from "./chapters/Ep32Ch03RevenueMixVsProfit";
import { Ep32Ch04FiftyFiftyRebateTrap } from "./chapters/Ep32Ch04FiftyFiftyRebateTrap";
import { Ep32Ch05DoughCommissaryDiorama } from "./chapters/Ep32Ch05DoughCommissaryDiorama";
import { Ep32Ch06PizzaWarsPeerAudit } from "./chapters/Ep32Ch06PizzaWarsPeerAudit";
import { Ep32Ch07LogisticsEmpireTakeaway } from "./chapters/Ep32Ch07LogisticsEmpireTakeaway";
import { EP32_CHAPTER_COMP_IDS, getEp32Chapter } from "./chapters/chapterHelpers";
import { Ep32Short1Vertical } from "./verticals/Ep32Short1Vertical";
import { Ep32Short2Vertical } from "./verticals/Ep32Short2Vertical";
import { EP32_VERTICAL_COMP_IDS, getEp32Vertical } from "./verticals/verticalHelpers";

const CHAPTER_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep32Ch01DoughParadoxHook },
  { id: "ch02", comp: Ep32Ch02OriginOfTheCommissary },
  { id: "ch03", comp: Ep32Ch03RevenueMixVsProfit },
  { id: "ch04", comp: Ep32Ch04FiftyFiftyRebateTrap },
  { id: "ch05", comp: Ep32Ch05DoughCommissaryDiorama },
  { id: "ch06", comp: Ep32Ch06PizzaWarsPeerAudit },
  { id: "ch07", comp: Ep32Ch07LogisticsEmpireTakeaway },
];

const VERTICAL_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep32Short1Vertical },
  { id: "short2", comp: Ep32Short2Vertical },
];

export const Ep32Compositions: React.FC = () =>
  React.createElement(
    Folder,
    { name: "NotBoringEconomics-EP32" },
    ...CHAPTER_COMPS.map(({ id, comp }) => {
      const ch = getEp32Chapter(id);
      const compId = ch.compId || EP32_CHAPTER_COMP_IDS[id];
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
      const v = getEp32Vertical(id);
      const compId = v.compId || EP32_VERTICAL_COMP_IDS[id];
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
      id: "Ep32ThumbA",
      component: Ep32ThumbA,
      width: 1280,
      height: 720,
    }),
  );

registerRoot(Ep32Compositions);
