import React from "react";
import { Composition, Folder } from "remotion";
import {
  NBEBannerFacebook,
  NBEBannerYouTube,
  NBELogoV3EditorialDirect,
  NBELogoV3SignalRed,
} from "./brand/NBEBrandKit";
import { Ep01ThumbA, Ep01ThumbB, Ep01ThumbC } from "./episodes/ep01/Ep01Thumbnails";
import { Ep01PreviewOpen } from "./episodes/ep01/Ep01PreviewOpen";
import { Ep01Ch01ColdOpen } from "./episodes/ep01/chapters/Ep01Ch01ColdOpen";
import { Ep01Ch02AntiRetailer } from "./episodes/ep01/chapters/Ep01Ch02AntiRetailer";
import { Ep01Ch03LossLeaders } from "./episodes/ep01/chapters/Ep01Ch03LossLeaders";
import { Ep01Ch04Form10K } from "./episodes/ep01/chapters/Ep01Ch04Form10K";
import { Ep01Ch05ExecutiveFlywheel } from "./episodes/ep01/chapters/Ep01Ch05ExecutiveFlywheel";
import { Ep01Ch06CashFloat } from "./episodes/ep01/chapters/Ep01Ch06CashFloat";
import { Ep01Ch07Verdict } from "./episodes/ep01/chapters/Ep01Ch07Verdict";
import { getEp01Chapter } from "./episodes/ep01/chapters/chapterHelpers";
import { Ep01Teaser1Vertical } from "./episodes/ep01/verticals/Ep01Teaser1Vertical";
import { Ep01Short1Vertical } from "./episodes/ep01/verticals/Ep01Short1Vertical";
import { Ep01Short2Vertical } from "./episodes/ep01/verticals/Ep01Short2Vertical";
import { getEp01Vertical } from "./episodes/ep01/verticals/verticalHelpers";
import { Ep02ThumbA } from "./episodes/ep02/Ep02Thumbnails";
import { Ep02Ch01ColdOpen } from "./episodes/ep02/chapters/Ep02Ch01ColdOpen";
import { Ep02Ch02DataCenter } from "./episodes/ep02/chapters/Ep02Ch02DataCenter";
import { Ep02Ch03Fabless } from "./episodes/ep02/chapters/Ep02Ch03Fabless";
import { Ep02Ch04Form10K } from "./episodes/ep02/chapters/Ep02Ch04Form10K";
import { Ep02Ch05BankLoop } from "./episodes/ep02/chapters/Ep02Ch05BankLoop";
import { Ep02Ch06SupplyRisk } from "./episodes/ep02/chapters/Ep02Ch06SupplyRisk";
import { Ep02Ch07Verdict } from "./episodes/ep02/chapters/Ep02Ch07Verdict";
import { getEp02Chapter } from "./episodes/ep02/chapters/chapterHelpers";
import { Ep02Teaser1Vertical } from "./episodes/ep02/verticals/Ep02Teaser1Vertical";
import { Ep02Short1Vertical } from "./episodes/ep02/verticals/Ep02Short1Vertical";
import { Ep02Short2Vertical } from "./episodes/ep02/verticals/Ep02Short2Vertical";
import { getEp02Vertical } from "./episodes/ep02/verticals/verticalHelpers";

const EP01_FULL_CHAPTERS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep01Ch01ColdOpen },
  { id: "ch02", comp: Ep01Ch02AntiRetailer },
  { id: "ch03", comp: Ep01Ch03LossLeaders },
  { id: "ch04", comp: Ep01Ch04Form10K },
  { id: "ch05", comp: Ep01Ch05ExecutiveFlywheel },
  { id: "ch06", comp: Ep01Ch06CashFloat },
  { id: "ch07", comp: Ep01Ch07Verdict },
];

const EP01_VERTICALS: Array<{ id: string; comp: React.FC }> = [
  { id: "teaser1", comp: Ep01Teaser1Vertical },
  { id: "short1", comp: Ep01Short1Vertical },
  { id: "short2", comp: Ep01Short2Vertical },
];

const EP02_FULL_CHAPTERS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep02Ch01ColdOpen },
  { id: "ch02", comp: Ep02Ch02DataCenter },
  { id: "ch03", comp: Ep02Ch03Fabless },
  { id: "ch04", comp: Ep02Ch04Form10K },
  { id: "ch05", comp: Ep02Ch05BankLoop },
  { id: "ch06", comp: Ep02Ch06SupplyRisk },
  { id: "ch07", comp: Ep02Ch07Verdict },
];

const EP02_VERTICALS: Array<{ id: string; comp: React.FC }> = [
  { id: "teaser1", comp: Ep02Teaser1Vertical },
  { id: "short1", comp: Ep02Short1Vertical },
  { id: "short2", comp: Ep02Short2Vertical },
];

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="NotBoringEconomics-EP01">
        {EP01_VERTICALS.map(({ id, comp }) => {
          const v = getEp01Vertical(id);
          return (
            <Composition
              key={v.compId}
              id={v.compId}
              component={comp}
              durationInFrames={v.durationFrames}
              fps={30}
              width={1080}
              height={1920}
            />
          );
        })}
        {EP01_FULL_CHAPTERS.map(({ id, comp }) => {
          const ch = getEp01Chapter(id);
          return (
            <Composition
              key={ch.compId}
              id={ch.compId}
              component={comp}
              durationInFrames={ch.durationFrames}
              fps={30}
              width={1920}
              height={1080}
            />
          );
        })}
        <Composition
          id="Ep01PreviewOpen"
          component={Ep01PreviewOpen}
          durationInFrames={1740}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="Ep01ThumbA"
          component={Ep01ThumbA}
          durationInFrames={1}
          fps={30}
          width={1280}
          height={720}
        />
        <Composition
          id="Ep01ThumbB"
          component={Ep01ThumbB}
          durationInFrames={1}
          fps={30}
          width={1280}
          height={720}
        />
        <Composition
          id="Ep01ThumbC"
          component={Ep01ThumbC}
          durationInFrames={1}
          fps={30}
          width={1280}
          height={720}
        />
      </Folder>
      <Folder name="NotBoringEconomics-EP02">
        {EP02_VERTICALS.map(({ id, comp }) => {
          const v = getEp02Vertical(id);
          return (
            <Composition
              key={v.compId}
              id={v.compId}
              component={comp}
              durationInFrames={v.durationFrames}
              fps={30}
              width={1080}
              height={1920}
            />
          );
        })}
        {EP02_FULL_CHAPTERS.map(({ id, comp }) => {
          const ch = getEp02Chapter(id);
          return (
            <Composition
              key={ch.compId}
              id={ch.compId}
              component={comp}
              durationInFrames={ch.durationFrames}
              fps={30}
              width={1920}
              height={1080}
            />
          );
        })}
        <Composition
          id="Ep02ThumbA"
          component={Ep02ThumbA}
          durationInFrames={1}
          fps={30}
          width={1280}
          height={720}
        />
      </Folder>
      <Folder name="NotBoringEconomics-Brand">
        <Composition
          id="NBELogoV3SignalRed"
          component={NBELogoV3SignalRed}
          durationInFrames={1}
          fps={30}
          width={1024}
          height={1024}
        />
        <Composition
          id="NBELogoV3EditorialDirect"
          component={NBELogoV3EditorialDirect}
          durationInFrames={1}
          fps={30}
          width={1024}
          height={1024}
        />
        <Composition
          id="NBEBannerYouTube"
          component={NBEBannerYouTube}
          durationInFrames={1}
          fps={30}
          width={2560}
          height={1440}
        />
        <Composition
          id="NBEBannerFacebook"
          component={NBEBannerFacebook}
          durationInFrames={1}
          fps={30}
          width={1640}
          height={624}
        />
      </Folder>
    </>
  );
};
