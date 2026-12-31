import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { BrollFloatingStatChartNBE, BrollStickerPopupNBE } from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import {
  SAFE_9X16,
  VerticalCaptionBand,
  VerticalForensicSlab,
  VerticalFullBleedBroll,
  VerticalProgressBar,
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { DeliveryBottleneckTrapBoard } from "../../../components/nbe/DeliveryBottleneckTrapBoard";
import { CutoutSpecimenStrip, SourceBadge } from "../components/ep24Ui";
import { buildVerticalBlooms, buildVerticalSfx, getEp24Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp24Vertical("short1");
const B1 = getVBeat(CLIP, "hook"); // 0..199 (199f)
const B2 = getVBeat(CLIP, "vault_corner"); // 199..740 (541f)
const B3 = getVBeat(CLIP, "short_flip_crash"); // 740..1187 (447f)
const B4 = getVBeat(CLIP, "loop_payoff"); // 1187..1377 (190f)

const S1 = sliceVSubShots(B1, 80); // [67, 66, 66]
const S2 = sliceVSubShots(B2, 92); // [91, 90, 90, 90, 90, 90]
const S3 = sliceVSubShots(B3, 90); // [90, 90, 89, 89, 89]
const S4 = sliceVSubShots(B4, 96); // [95, 95]

/**
 * 9 unique daylight B-roll shots, 0 repeats, <= 3.17s per cut:
 * S1[0](67, broll_01_onion_slice) + S1[2](66, broll_16_onion_chop)
 * + S2[0](91, broll_13_harvester) + S2[2](90, broll_03_chicago_skyline) + S2[4](90, broll_06_winter_train)
 * + S3[1](90, broll_08_trading_desk) + S3[3](89, broll_07_freight_curve) + S3[4](89, broll_02_farm_crate)
 * + S4[0](95, broll_10_capitol_dc) = 767f (55.7% of 1377f).
 */
export const brollDurationFrames = 767;

export const Ep24Short1Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.18, durationFrames: 26 },
    { frame: B3.startFrame + S3[0].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.22, durationFrames: 16 },
    { frame: B4.startFrame + S4[1].startFrame + 4, src: "audio/sfx/sub_drop.wav", volume: 0.22, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CLIP.voSrc}
        bgmSrc={CLIP.bgmSrc}
        bgmMode="embedded"
        totalFrames={CLIP.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildVerticalBlooms(CLIP.beats)}
        silenceDips={[{ startFrame: B3.startFrame - 14, endFrame: B3.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: hook (0..199) */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep24/broll/broll_01_onion_slice.mp4"
          kicker="CHICAGO · MARCH 15, 1956"
          headline="50 LBS = 10¢"
          markerSub="Half the cost of the empty burlap sack!"
          durationFrames={S1[0].durationFrames}
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/onion_sack_cutout.png"
            label="NEGATIVE CROP"
            sublabel="20¢ empty bag!"
            position="bottom-right"
            stickerSize={150}
            vertical
            startFrame={6}
            durationFrames={56}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-46}
          surface="crimson"
          eyebrow="MARCH 15, 1956 · CME LOW"
          title="-$0.10 NET"
          sub="50 pounds of yellow onions traded at half their empty burlap sack!"
          sourceRight="USDA CEA DOCKET 72"
          rows={[
            { label: "Empty 50-lb Burlap Bag", value: "$0.20" },
            { label: "Full 50-lb Onion Futures Low", value: "$0.10", accent: true },
          ]}
          footer="YOU STILL CAN'T TRADE ONION FUTURES TODAY"
          bottomCallout={{
            label: "ONE-MONTH DROP",
            note: "From $1.16 to $0.10 intraday",
            metric: "-91%",
          }}
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep24/broll/broll_16_onion_chop.mp4"
          kicker="OPEN THE OFFICIAL USDA RECORD"
          headline="MYTH vs MATH"
          markerSub="Two traders didn't buy every onion in America..."
          durationFrames={S1[2].durationFrames}
          brightness={1.06}
        />
      </Sequence>

      {/* Beat 2: vault_corner (199..740) */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep24/broll/broll_13_harvester.mp4"
          kicker="U.S. CROP: ~32,000 CARLOADS"
          headline="NOT THE WHOLE U.S."
          markerSub="Kosuga & Siegel targeted ONE narrow delivery bottleneck."
          durationFrames={S2[0].durationFrames}
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-46}
          surface="ink"
          eyebrow="CHICAGO DELIVERABLE STORAGE · 1955"
          title="98% LOCKED"
          sub="Kosuga & Siegel locked up 98% of Chicago's deliverable cold storage!"
          sourceRight="WORKING (1960)"
          rows={[
            { label: "Chicago Deliverable Stock", value: "~1,000 CARS" },
            { label: "Locked by Kosuga & Siegel", value: "98%", accent: true },
            { label: "Free Deliverable Float", value: "2%" },
          ]}
          footer="SINGLE-CITY PHYSICAL DELIVERY CHOKEPOINT"
          bottomCallout={{
            label: "HOARD WEIGHT",
            note: "Inside Chicago cold sheds",
            metric: "30M LBS",
          }}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep24/broll/broll_03_chicago_skyline.mp4"
          kicker="CME RULE: PHYSICAL CHICAGO DELIVERY"
          headline="TRAPPED SHORTS"
          markerSub="Rival short sellers couldn't find onions in Chicago to settle!"
          durationFrames={S2[2].durationFrames}
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="CHICAGO STORAGE SHARE"
            unitLabel="FALL 1955 USDA RECORD"
            bars={[
              { label: "Free Deliverable Float", value: 2, displayValue: "2%" },
              { label: "Kosuga & Siegel Lock", value: 98, displayValue: "98%", isRed: true },
            ]}
            position="bottom-left"
            tone="paper"
            vertical
            startFrame={6}
            durationFrames={74}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="cream" vertical>
          <div style={{ position: "absolute", left: SAFE_9X16.left + 12, top: 312, width: SAFE_9X16.width - 24 }}>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.8, marginBottom: 12 }}>
              STAGE 1 · PHYSICAL SQUEEZE (FALL 1955)
            </div>
            <SplitFlapCounterNBE
              label="CHICAGO VAULT LOCK → WHOLESALE PEAK"
              fromValue="98% LOCKED"
              toValue="$2.75 / BAG"
              flipFrame={12}
              flipDuration={14}
              tone="red"
              width={SAFE_9X16.width - 40}
              fontSize={60}
            />
            <div
              style={{
                marginTop: 28,
                backgroundColor: NBE_COLORS.ink,
                borderLeft: `8px solid ${NBE_COLORS.red}`,
                padding: "20px 24px",
                width: SAFE_9X16.width - 40,
                boxSizing: "border-box",
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.6 }}>
                USDA CEA DOCKET 72 · DELIVERABLE CHOKEPOINT
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 12, borderBottom: "1.5px dashed rgba(255,255,255,0.22)", paddingBottom: 10 }}>
                <span style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 700, color: "#FFFFFF" }}>Chicago Cold Storage Locked</span>
                <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 36, fontWeight: 700, color: NBE_COLORS.red }}>98%</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 10 }}>
                <span style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 700, color: "#FFFFFF" }}>Free Deliverable Float Left</span>
                <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 36, fontWeight: 700, color: "#FFFFFF" }}>ONLY 2%</span>
              </div>
            </div>
          </div>
          <CutoutSpecimenStrip
            src="media/nbe/onion_sack_cutout.png"
            tag="THE DELIVERY TRAP"
            caption="With 98% of Chicago's deliverable sacks locked, rival shorts had to pay steep winter prices."
            left={SAFE_9X16.left + 12}
            bottom={724}
            width={SAFE_9X16.width - 40}
          />
          <SourceBadge tag="CEA DOCKET 72" text="Fall 1955 Chicago Cold-Storage Squeeze" left={SAFE_9X16.left + 12} bottom={654} />
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep24/broll/broll_06_winter_train.mp4"
          kicker="STEALING LEVERAGE ON BOTH SIDES"
          headline="THE DOUBLE-CROSS"
          markerSub="They defended steep prices — then set up the ultimate reversal."
          durationFrames={S2[4].durationFrames}
          brightness={1.04}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-46}
          surface="crimson"
          eyebrow="NOVEMBER 1955 · GROWER SQUEEZE"
          title="287 CARS SOLD"
          sub="They talked worried Midwest farmers into buying hundreds of carloads..."
          sourceRight="358 U.S. 516"
          rows={[
            { label: "Growers Pressured to Buy", value: "13 GROWERS" },
            { label: "Secret Short Position Flipped", value: "1,161 CARS", accent: true },
          ]}
          footer="THEN THEY SECRETLY FLIPPED MASSIVELY SHORT!"
          bottomCallout={{
            label: "MARCH OPEN INT.",
            note: "Short book held by pair",
            metric: ">44%",
          }}
        />
      </Sequence>

      {/* Beat 3: short_flip_crash (740..1187) */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <GraphPaperDesk surface="cream" vertical>
            <div style={{ position: "absolute", left: SAFE_9X16.left + 8, top: 306 }}>
              <DeliveryBottleneckTrapBoard compact width={SAFE_9X16.width - 24} startFrame={-20} stampFrame={6} />
            </div>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep24/broll/broll_08_trading_desk.mp4"
          kicker="FEBRUARY 1956 · SECRET SHORT BOOK"
          headline="FLIPPED SHORT"
          markerSub="Behind closed brokerage accounts, they stacked 1,161 short carloads."
          durationFrames={S3[1].durationFrames}
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-46}
          surface="ink"
          eyebrow="MARCH 1956 EXPIRATION FLOOD"
          title="-91% PLUNGE"
          sub="They flooded Chicago railyards right before expiration — crashing March futures 91%!"
          sourceRight="CME TAPE 1956"
          rows={[
            { label: "Feb 15, 1956 March Futures", value: "$1.16" },
            { label: "Mar 15, 1956 Intraday Low", value: "$0.10", accent: true },
            { label: "Empty 50-lb Burlap Bag Cost", value: "$0.20" },
          ]}
          footer="FARMERS COULDN'T EVEN COVER THEIR EMPTY SACKS"
          bottomCallout={{
            label: "INTRADAY LOW",
            note: "Lowest quote in CME history",
            metric: "10¢",
          }}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep24/broll/broll_07_freight_curve.mp4"
          kicker="FLOODING CHICAGO RAILYARDS"
          headline="10 CENTS A BAG"
          markerSub="Within a single month, March futures plunged 91%!"
          durationFrames={S3[3].durationFrames}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/silver_dime_cutout.png"
            label="-91% CRASH"
            sublabel="10¢ for 50 lbs!"
            position="bottom-right"
            stickerSize={150}
            vertical
            startFrame={6}
            durationFrames={74}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep24/broll/broll_02_farm_crate.mp4"
          kicker="MIDWEST GROWERS WIPED OUT"
          headline="PACKAGING > CROP"
          markerSub="Farmers couldn't even recover the 20-cent burlap sack."
          durationFrames={S3[4].durationFrames}
          brightness={1.06}
        />
      </Sequence>

      {/* Beat 4: loop_payoff (1187..1377) — ZERO promo end-card, seamless loop! */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep24/broll/broll_10_capitol_dc.mp4"
          kicker="AUGUST 28, 1958 · 7 U.S.C. § 13-1"
          headline="ERASED IN 1958"
          markerSub="Outraged growers pushed Congress to ban onion futures nationwide..."
          durationFrames={S4[0].durationFrames}
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-46}
          surface="crimson"
          eyebrow="ONION FUTURES ACT · 1958"
          title="BANNED FOREVER"
          sub="Congress erased the entire market nationwide in 1958 — and that's why..."
          sourceRight="7 U.S.C. § 13-1"
          rows={[
            { label: "Chicago Deliverable Lock", value: "98%" },
            { label: "March 1956 Crash Low", value: "$0.10 (-91%)", accent: true },
          ]}
          footer="LOCK ONE DOORWAY · BREAK THE ENTIRE PIT"
          bottomCallout={{
            label: "FEDERAL LAW",
            note: "Still illegal on U.S. boards",
            metric: "1958",
          }}
        />
      </Sequence>

      <VerticalProgressBar totalFrames={CLIP.durationFrames} label="THE 1955 ONION CORNER AUDIT" />
      <VerticalCaptionBand words={CLIP.words} />
    </AbsoluteFill>
  );
};
