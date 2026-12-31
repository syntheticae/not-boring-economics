import React from "react";
import { Composition, Folder, Still, registerRoot } from "remotion";
import { Ep05ThumbA } from "./Ep05Thumbnails";
import { Ep05Ch01ColdOpen } from "./chapters/Ep05Ch01ColdOpen";
import { Ep05Ch02ConcertTrap } from "./chapters/Ep05Ch02ConcertTrap";
import { Ep05Ch03FeeSplit } from "./chapters/Ep05Ch03FeeSplit";
import { Ep05Ch04SponsorshipGold } from "./chapters/Ep05Ch04SponsorshipGold";
import { Ep05Ch05FloatBank } from "./chapters/Ep05Ch05FloatBank";
import { Ep05Ch06Antitrust2026 } from "./chapters/Ep05Ch06Antitrust2026";
import { Ep05Ch07Verdict } from "./chapters/Ep05Ch07Verdict";
import { EP05_CHAPTER_COMP_IDS, getEp05Chapter } from "./chapters/chapterHelpers";
import { Ep05Teaser1Vertical } from "./verticals/Ep05Teaser1Vertical";
import { Ep05Short1Vertical } from "./verticals/Ep05Short1Vertical";
import { Ep05Short2Vertical } from "./verticals/Ep05Short2Vertical";
import { EP05_VERTICAL_COMP_IDS, getEp05Vertical } from "./verticals/verticalHelpers";

const CHAPTER_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep05Ch01ColdOpen },
  { id: "ch02", comp: Ep05Ch02ConcertTrap },
  { id: "ch03", comp: Ep05Ch03FeeSplit },
  { id: "ch04", comp: Ep05Ch04SponsorshipGold },
  { id: "ch05", comp: Ep05Ch05FloatBank },
  { id: "ch06", comp: Ep05Ch06Antitrust2026 },
  { id: "ch07", comp: Ep05Ch07Verdict },
];

const VERTICAL_COMPS: Array<{ id: string; comp: React.FC }> = [
  { id: "teaser1", comp: Ep05Teaser1Vertical },
  { id: "short1", comp: Ep05Short1Vertical },
  { id: "short2", comp: Ep05Short2Vertical },
];

export const Ep05Compositions: React.FC = () =>
  React.createElement(
    Folder,
    { name: "NotBoringEconomics-EP05" },
    ...CHAPTER_COMPS.map(({ id, comp }) => {
      const ch = getEp05Chapter(id);
      const compId = ch.compId || EP05_CHAPTER_COMP_IDS[id];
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
      const v = getEp05Vertical(id);
      const compId = v.compId || EP05_VERTICAL_COMP_IDS[id];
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
      id: "Ep05ThumbA",
      component: Ep05ThumbA,
      width: 1280,
      height: 720,
    }),
  );

registerRoot(Ep05Compositions);
