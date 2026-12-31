import React from "react";
import { Composition, Folder, Still, registerRoot } from "remotion";
import { Ep08ThumbA } from "./Ep08Thumbnails";
import { Ep08Ch01ColdOpen } from "./chapters/Ep08Ch01ColdOpen";
import { Ep08Ch02PaperProfitMirage } from "./chapters/Ep08Ch02PaperProfitMirage";
import { Ep08Ch03The200BillionFurnace } from "./chapters/Ep08Ch03The200BillionFurnace";
import { Ep08Ch04BorrowingInSevenCurrencies } from "./chapters/Ep08Ch04BorrowingInSevenCurrencies";
import { Ep08Ch05WaymoCutLoose3D } from "./chapters/Ep08Ch05WaymoCutLoose3D";
import { Ep08Ch06The561BillionBet } from "./chapters/Ep08Ch06The561BillionBet";
import { Ep08Ch07EndOfAssetLight } from "./chapters/Ep08Ch07EndOfAssetLight";
import { EP08_CHAPTER_COMP_IDS, getEp08Chapter } from "./chapters/chapterHelpers";
import { Ep08Teaser1Vertical } from "./verticals/Ep08Teaser1Vertical";
import { Ep08Short1Vertical } from "./verticals/Ep08Short1Vertical";
import { Ep08Short2Vertical } from "./verticals/Ep08Short2Vertical";
import { EP08_VERTICAL_COMP_IDS, getEp08Vertical } from "./verticals/verticalHelpers";

const CHAPTER_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep08Ch01ColdOpen },
  { id: "ch02", comp: Ep08Ch02PaperProfitMirage },
  { id: "ch03", comp: Ep08Ch03The200BillionFurnace },
  { id: "ch04", comp: Ep08Ch04BorrowingInSevenCurrencies },
  { id: "ch05", comp: Ep08Ch05WaymoCutLoose3D },
  { id: "ch06", comp: Ep08Ch06The561BillionBet },
  { id: "ch07", comp: Ep08Ch07EndOfAssetLight },
];

const VERTICAL_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "teaser1", comp: Ep08Teaser1Vertical },
  { id: "short1", comp: Ep08Short1Vertical },
  { id: "short2", comp: Ep08Short2Vertical },
];

export const Ep08Compositions: React.FC = () =>
  React.createElement(
    Folder,
    { name: "NotBoringEconomics-EP08" },
    ...CHAPTER_COMPS.map(({ id, comp }) => {
      const ch = getEp08Chapter(id);
      const compId = ch.compId || EP08_CHAPTER_COMP_IDS[id];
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
      const v = getEp08Vertical(id);
      const compId = v.compId || EP08_VERTICAL_COMP_IDS[id];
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
      id: "Ep08ThumbA",
      component: Ep08ThumbA,
      width: 1280,
      height: 720,
    }),
  );

registerRoot(Ep08Compositions);
