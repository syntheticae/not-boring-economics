import React from "react";
import { Composition, Folder, Still, registerRoot } from "remotion";
import { Ep04ThumbA } from "./Ep04Thumbnails";
import { Ep04Ch01ColdOpen } from "./chapters/Ep04Ch01ColdOpen";
import { Ep04Ch02WalmartFlip } from "./chapters/Ep04Ch02WalmartFlip";
import { Ep04Ch03AdTollbooth } from "./chapters/Ep04Ch03AdTollbooth";
import { Ep04Ch04SellerSqueeze } from "./chapters/Ep04Ch04SellerSqueeze";
import { Ep04Ch05CashFloat } from "./chapters/Ep04Ch05CashFloat";
import { Ep04Ch06AwsCapexBet } from "./chapters/Ep04Ch06AwsCapexBet";
import { Ep04Ch07Verdict } from "./chapters/Ep04Ch07Verdict";
import { EP04_CHAPTER_COMP_IDS, getEp04Chapter } from "./chapters/chapterHelpers";
import { Ep04Teaser1Vertical } from "./verticals/Ep04Teaser1Vertical";
import { Ep04Short1Vertical } from "./verticals/Ep04Short1Vertical";
import { Ep04Short2Vertical } from "./verticals/Ep04Short2Vertical";
import { EP04_VERTICAL_COMP_IDS, getEp04Vertical } from "./verticals/verticalHelpers";

const CHAPTER_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep04Ch01ColdOpen },
  { id: "ch02", comp: Ep04Ch02WalmartFlip },
  { id: "ch03", comp: Ep04Ch03AdTollbooth },
  { id: "ch04", comp: Ep04Ch04SellerSqueeze },
  { id: "ch05", comp: Ep04Ch05CashFloat },
  { id: "ch06", comp: Ep04Ch06AwsCapexBet },
  { id: "ch07", comp: Ep04Ch07Verdict },
];

const VERTICAL_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "teaser1", comp: Ep04Teaser1Vertical },
  { id: "short1", comp: Ep04Short1Vertical },
  { id: "short2", comp: Ep04Short2Vertical },
];

export const Ep04Compositions: React.FC = () =>
  React.createElement(
    Folder,
    { name: "NotBoringEconomics-EP04" },
    ...CHAPTER_COMPS.map(({ id, comp }) => {
      const ch = getEp04Chapter(id);
      const compId = ch.compId || EP04_CHAPTER_COMP_IDS[id];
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
      const v = getEp04Vertical(id);
      const compId = v.compId || EP04_VERTICAL_COMP_IDS[id];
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
      id: "Ep04ThumbA",
      component: Ep04ThumbA,
      width: 1280,
      height: 720,
    }),
  );

registerRoot(Ep04Compositions);
