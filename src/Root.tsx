import React from "react";
import { Composition, Folder } from "remotion";
import {
  NBEBannerFacebook,
  NBEBannerYouTube,
  NBELogoV2MoneyForest,
  NBELogoV2Obsidian,
  NBELogoV2SignalRed,
} from "./brand/NBEBrandKit";
import { Ep01ThumbA, Ep01ThumbB } from "./episodes/ep01/Ep01Thumbnails";
import { Ep01PreviewOpen } from "./episodes/ep01/Ep01PreviewOpen";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="NotBoringEconomics-EP01">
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
      </Folder>
      <Folder name="NotBoringEconomics-Brand">
        <Composition
          id="NBELogoV2Obsidian"
          component={NBELogoV2Obsidian}
          durationInFrames={1}
          fps={30}
          width={1024}
          height={1024}
        />
        <Composition
          id="NBELogoV2SignalRed"
          component={NBELogoV2SignalRed}
          durationInFrames={1}
          fps={30}
          width={1024}
          height={1024}
        />
        <Composition
          id="NBELogoV2MoneyForest"
          component={NBELogoV2MoneyForest}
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
