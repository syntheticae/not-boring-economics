import React from "react";
import { Composition, Folder, Still, registerRoot } from "remotion";
import { Ep11ThumbA } from "./Ep11Thumbnails";
import { Ep11Ch01ColdOpen } from "./chapters/Ep11Ch01ColdOpen";
import { Ep11Ch02The1993Split } from "./chapters/Ep11Ch02The1993Split";
import { Ep11Ch03The19BillionDecoy } from "./chapters/Ep11Ch03The19BillionDecoy";
import { Ep11Ch04Why37Brands } from "./chapters/Ep11Ch04Why37Brands";
import { Ep11Ch05AssetLightMachine3D } from "./chapters/Ep11Ch05AssetLightMachine3D";
import { Ep11Ch06NegativeEquityPeerAudit } from "./chapters/Ep11Ch06NegativeEquityPeerAudit";
import { Ep11Ch07TheFlagVerdict } from "./chapters/Ep11Ch07TheFlagVerdict";
import { EP11_CHAPTER_COMP_IDS, getEp11Chapter } from "./chapters/chapterHelpers";
import { Ep11Teaser1Vertical } from "./verticals/Ep11Teaser1Vertical";
import { Ep11Short1Vertical } from "./verticals/Ep11Short1Vertical";
import { Ep11Short2Vertical } from "./verticals/Ep11Short2Vertical";
import { EP11_VERTICAL_COMP_IDS, getEp11Vertical } from "./verticals/verticalHelpers";

const CHAPTER_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep11Ch01ColdOpen },
  { id: "ch02", comp: Ep11Ch02The1993Split },
  { id: "ch03", comp: Ep11Ch03The19BillionDecoy },
  { id: "ch04", comp: Ep11Ch04Why37Brands },
  { id: "ch05", comp: Ep11Ch05AssetLightMachine3D },
  { id: "ch06", comp: Ep11Ch06NegativeEquityPeerAudit },
  { id: "ch07", comp: Ep11Ch07TheFlagVerdict },
];

const VERTICAL_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "teaser1", comp: Ep11Teaser1Vertical },
  { id: "short1", comp: Ep11Short1Vertical },
  { id: "short2", comp: Ep11Short2Vertical },
];

export const Ep11Compositions: React.FC = () =>
  React.createElement(
    Folder,
    { name: "NotBoringEconomics-EP11" },
    ...CHAPTER_COMPS.map(({ id, comp }) => {
      const ch = getEp11Chapter(id);
      const compId = ch.compId || EP11_CHAPTER_COMP_IDS[id];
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
      const v = getEp11Vertical(id);
      const compId = v.compId || EP11_VERTICAL_COMP_IDS[id];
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
      id: "Ep11ThumbA",
      component: Ep11ThumbA,
      width: 1280,
      height: 720,
    }),
  );

registerRoot(Ep11Compositions);
