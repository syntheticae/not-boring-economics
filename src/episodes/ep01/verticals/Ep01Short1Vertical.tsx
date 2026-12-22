import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { PhotoCutout } from "../../../components/nbe/PhotoCutout";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import {
  SAFE_9X16,
  VerticalCaptionBand,
  VerticalFullBleedBroll,
  VerticalProgressBar,
  VerticalSplitStack,
  VerticalStatCard,
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { buildVerticalSfx, getEp01Vertical, getVBeat, splitHalf } from "./verticalHelpers";

const CLIP = getEp01Vertical("short1");
const B = (role: string) => getVBeat(CLIP, role);

const bHotdog = B("hotdog_hook");
const bInflation = B("inflation_450");
const bQuote = B("sinegal_quote");
const bPlant = B("hotdog_plant_2009");
const bChicken = B("chicken_499_intro");
const bFremont = B("fremont_450m");
const bBirds = B("birds_150m");
const bTrust = B("trust_vs_pennies");
const bBackwall = B("backwall_trap");
const bRenew = B("renewal_92pct");
const bVerdict = B("verdict_stamp");

const [hdA, hdB] = splitHalf(bHotdog.durationFrames);
const [infA, infB] = splitHalf(bInflation.durationFrames);
const [qA, qB] = splitHalf(bQuote.durationFrames);
const [plA, plB] = splitHalf(bPlant.durationFrames);
const [frA, frB] = splitHalf(bFremont.durationFrames);
const [biA, biB] = splitHalf(bBirds.durationFrames);
const [trA, trB] = splitHalf(bTrust.durationFrames);
const [bwA, bwB] = splitHalf(bBackwall.durationFrames);
const [veA, veB] = splitHalf(bVerdict.durationFrames);

// Exact B-roll frames (sum = fullbleed + split footage sequences; excludes broll_02_cart.mp4 & broll_12_grill.mp4!)
export const brollDurationFrames = 786;

export const Ep01Short1Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: bInflation.startFrame + 6, src: "audio/ep01/sfx_receipt_print.wav", volume: 0.34, durationFrames: 36 },
    { frame: bQuote.startFrame + qA, src: "audio/ep01/sfx_punch_hit.wav", volume: 0.5, durationFrames: 30 },
    { frame: bTrust.startFrame + trA, src: "audio/ep01/sfx_cha_ching.wav", volume: 0.48, durationFrames: 42 },
    { frame: bVerdict.startFrame + veA + 8, src: "audio/ep01/sfx_card_slap.wav", volume: 0.5, durationFrames: 24 },
  ]);

  const silenceDips = [
    { startFrame: Math.max(0, bTrust.startFrame + trA - 15), endFrame: bTrust.startFrame + trA, fadeFrames: 4 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CLIP.voSrc}
        bgmSrc={CLIP.bgmSrc}
        totalFrames={CLIP.durationFrames}
        sfxCues={sfxCues}
        silenceDips={silenceDips}
        bgmIntroVol={0.22}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.22}
      />

      {/* Beat 1: Hot dog $1.50 hook */}
      <Sequence from={bHotdog.startFrame} durationInFrames={hdA}>
        <VerticalFullBleedBroll
          src="media/ep01/broll/broll_03_food.mp4"
          kicker="ICONIC LOSS LEADER"
          headline="$1.50 COMBO"
          markerSub="unchanged since 1985"
          durationFrames={hdA}
          headlineTop={430}
        />
      </Sequence>
      <Sequence from={bHotdog.startFrame + hdA} durationInFrames={hdB}>
        <GraphPaperDesk drift scale={1.04}>
          <div style={{ position: "absolute", left: SAFE_9X16.left, top: 325, width: SAFE_9X16.width, textAlign: "center" }}>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 21, fontWeight: 700, letterSpacing: 2.2, color: NBE_COLORS.red }}>
              1985 → 2025 · FOUR DECADES
            </div>
            <div style={{ marginTop: 18, fontFamily: NBE_FONTS.serif, fontSize: 112, fontWeight: 900, color: NBE_COLORS.ink, lineHeight: 0.94 }}>
              $1.50
            </div>
          </div>
          <PhotoCutout src="media/nbe/hotdog_cutout.png" x={155} y={615} width={640} rotationDeg={-3.5} startFrame={0} />
        </GraphPaperDesk>
      </Sequence>

      {/* Beat 2: Inflation receipt vs crowd */}
      <Sequence from={bInflation.startFrame} durationInFrames={infA}>
        <GraphPaperDesk drift>
          <ThermalReceipt
            header="INFLATION CHECK"
            subHeader="1985 → TODAY (CPI ADJUSTED)"
            items={[
              { label: "ACTUAL PRICE", price: "$1.50", sublabel: "Locked food-court sticker" },
              { label: "CPI EQUIVALENT", price: "$4.50+", sublabel: "What textbook math says" },
            ]}
            footer="3X BELOW INFLATION"
            highlightIndex={1}
            circleIndex={1}
            circleStartFrame={10}
            printStartFrame={-6}
            framesPerLine={6}
            x={SAFE_9X16.left + 32}
            y={515}
            width={752}
            rotationDeg={-1.5}
          />
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={bInflation.startFrame + infA} durationInFrames={infB}>
        <VerticalFullBleedBroll
          src="media/ep01/broll/broll_07_crowd.mp4"
          kicker="40 YEARS OF INFLATION"
          headline="SHOULD BE $4.50+"
          durationFrames={infB}
          headlineTop={470}
        />
      </Sequence>

      {/* Beat 3: 2018 Jelinek Interview -> "FIGURE IT OUT." */}
      <Sequence from={bQuote.startFrame} durationInFrames={qA}>
        <GraphPaperDesk drift scale={1.03}>
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left,
              top: 390,
              width: SAFE_9X16.width,
              backgroundColor: NBE_COLORS.receipt,
              border: `3.5px solid ${NBE_COLORS.ink}`,
              borderLeft: `14px solid ${NBE_COLORS.red}`,
              padding: "46px 40px",
              boxShadow: "0 24px 46px rgba(17,19,22,0.16)",
            }}
          >
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2, color: NBE_COLORS.red }}>
              2018 CEO INTERVIEW (NOT 10-K)
            </div>
            <div style={{ marginTop: 22, fontFamily: NBE_FONTS.serif, fontSize: 46, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 1.18 }}>
              Craig Jelinek once asked about raising the hot dog price.
            </div>
            <div style={{ marginTop: 24, fontFamily: NBE_FONTS.mono, fontSize: 20, color: NBE_COLORS.muted }}>
              Co-founder Jim Sinegal shut it down instantly.
            </div>
          </div>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={bQuote.startFrame + qA} durationInFrames={qB}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red, justifyContent: "center", alignItems: "center" }}>
          <div style={{ width: SAFE_9X16.width, marginRight: 120, textAlign: "center" }}>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 2.2, color: "#FFD43B" }}>
              THREE WORDS
            </div>
            <div style={{ marginTop: 28, fontFamily: NBE_FONTS.serif, fontSize: 104, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.96 }}>
              “Figure it out.”
            </div>
            <div style={{ marginTop: 26, fontFamily: NBE_FONTS.hand, fontSize: 52, fontWeight: 700, color: "#FFD43B" }}>
              reported in 2018 interview
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* Beat 4: 2009 Kirkland in-house hot dog plants */}
      <Sequence from={bPlant.startFrame} durationInFrames={plA}>
        <VerticalFullBleedBroll
          src="media/ep01/broll/broll_08_factory.mp4"
          kicker="STARTING 2009"
          headline="OWN PLANTS"
          markerSub="cut out middleman profit"
          durationFrames={plA}
          headlineTop={460}
        />
      </Sequence>
      <Sequence from={bPlant.startFrame + plA} durationInFrames={plB}>
        <VerticalStatCard
          kicker="VERTICAL INTEGRATION · 2009"
          bigNumber="IN-HOUSE"
          unitLabel="Kirkland Hot Dog Plants"
          subNote="stripped vendor margin"
          circle={false}
          durationFrames={plB}
        />
      </Sequence>

      {/* Beat 5: $4.99 Rotisserie Chicken */}
      <Sequence from={bChicken.startFrame} durationInFrames={bChicken.durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep01/broll/broll_11_rotisserie.mp4"
          kicker="THEN EVEN BIGGER"
          headline="$4.99 CHICKEN"
          durationFrames={bChicken.durationFrames}
          headlineTop={450}
        />
      </Sequence>

      {/* Beat 6: ~$450M Fremont Nebraska complex */}
      <Sequence from={bFremont.startFrame} durationInFrames={frA}>
        <VerticalFullBleedBroll
          src="media/ep01/broll/broll_09_truck_aerial.mp4"
          kicker="LINCOLN PREMIUM POULTRY"
          headline="FREMONT, NE"
          markerSub="supply-chain fortress"
          durationFrames={frA}
          headlineTop={450}
        />
      </Sequence>
      <Sequence from={bFremont.startFrame + frA} durationInFrames={frB}>
        <VerticalStatCard
          kicker="INITIAL COMPLEX INVESTMENT"
          bigNumber="~$450M"
          unitLabel="Dedicated Poultry Plant"
          subNote="protecting the $4.99 tag"
          circle
          durationFrames={frB}
        />
      </Sequence>

      {/* Beat 7: 2M/wk -> 150M+ chickens sold worldwide */}
      <Sequence from={bBirds.startFrame} durationInFrames={biA}>
        <GraphPaperDesk drift>
          <MarkerChart
            title="Rotisserie Scale"
            subtitle="TRADE & COMPANY REPORTING (ANNUAL)"
            data={[
              { label: "Plant Output", value: 100, displayValue: "~100M/yr" },
              { label: "Global Sold", value: 150, displayValue: "150M+", isRed: true },
            ]}
            maxValue={185}
            x={SAFE_9X16.left}
            y={380}
            width={SAFE_9X16.width}
            height={780}
            startFrame={0}
            seed={53}
          />
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={bBirds.startFrame + biA} durationInFrames={biB}>
        <VerticalFullBleedBroll
          src="media/ep01/broll/broll_10_truck_straight.mp4"
          kicker="~2 MILLION BIRDS / WEEK"
          headline="150M+ SOLD"
          markerSub="every single year"
          durationFrames={biB}
          headlineTop={460}
        />
      </Sequence>

      {/* Beat 8: [SILENCE DIP] -> Trust vs $5.32B recurring fees */}
      <Sequence from={bTrust.startFrame} durationInFrames={trA}>
        <VerticalFullBleedBroll
          src="media/ep01/broll/broll_06_card.mp4"
          kicker="WHY FIGHT FOR PENNIES?"
          headline="PROTECT TRUST"
          durationFrames={trA}
          headlineTop={470}
        />
      </Sequence>
      <Sequence from={bTrust.startFrame + trA} durationInFrames={trB}>
        <VerticalStatCard
          kicker="WHAT IS ACTUALLY AT RISK"
          bigNumber="$5.32B"
          unitLabel="Annual Membership Fees"
          subNote="FY2025 audited 10-K"
          circle
          durationFrames={trB}
        />
      </Sequence>

      {/* Beat 9: Back-wall trap */}
      <Sequence from={bBackwall.startFrame} durationInFrames={bwA}>
        <VerticalSplitStack
          src="media/ep01/broll/broll_01_warehouse.mp4"
          kicker="DEAD CENTER · BACK WALL"
          markerTag="past TVs & pallets"
          durationFrames={bwA}
          topHeight={760}
        >
          <div style={{ position: "absolute", left: SAFE_9X16.left, top: 880, width: SAFE_9X16.width, textAlign: "center" }}>
            <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 66, fontWeight: 900, color: NBE_COLORS.ink, lineHeight: 1.0 }}>
              $4.99 Chicken
            </div>
            <div style={{ marginTop: 18, fontFamily: NBE_FONTS.hand, fontSize: 62, fontWeight: 700, color: NBE_COLORS.red }}>
              → $200 cart at checkout
            </div>
          </div>
        </VerticalSplitStack>
      </Sequence>
      <Sequence from={bBackwall.startFrame + bwA} durationInFrames={bwB}>
        <VerticalFullBleedBroll
          src="media/ep01/broll/broll_04_shelves.mp4"
          kicker="TREASURE HUNT FLOOR"
          headline="LONG WALK."
          markerSub="zero aisle signs"
          durationFrames={bwB}
          headlineTop={460}
        />
      </Sequence>

      {/* Beat 10: 92.3% renewal */}
      <Sequence from={bRenew.startFrame} durationInFrames={bRenew.durationFrames}>
        <VerticalStatCard
          kicker="US & CANADA · FY2025 10-K"
          bigNumber="92.3%"
          unitLabel="Annual Renewal Rate"
          subNote="89.8% worldwide"
          circle
          durationFrames={bRenew.durationFrames}
        />
      </Sequence>

      {/* Beat 11: Chicken cutout -> Verdict Stamp */}
      <Sequence from={bVerdict.startFrame} durationInFrames={veA}>
        <VerticalFullBleedBroll
          src="media/ep01/broll/broll_11_rotisserie.mp4"
          kicker="THE REAL DEAL"
          headline="CHICKEN BUYS TRUST"
          durationFrames={veA}
          headlineTop={385}
        >
          <PhotoCutout src="media/nbe/chicken_cutout.png" x={190} y={670} width={580} rotationDeg={4} startFrame={2} />
        </VerticalFullBleedBroll>
      </Sequence>
      <Sequence from={bVerdict.startFrame + veA} durationInFrames={veB}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red, justifyContent: "center", alignItems: "center", paddingBottom: 390 }}>
          <div style={{ width: SAFE_9X16.width, marginRight: 120, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
            <Img
              src={staticFile("media/brand/NBE_Logo_v5_SignalRed.png")}
              style={{
                width: 170,
                height: 170,
                borderRadius: "50%",
                border: `4px solid ${NBE_COLORS.ink}`,
                boxShadow: "0 16px 34px rgba(17,19,22,0.3)",
              }}
            />
            <div style={{ marginTop: 28, fontFamily: NBE_FONTS.serif, fontSize: 66, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.98 }}>
              The Card Prints
              <br />
              The Profit.
            </div>
          </div>
          <ForensicStamp text="TRUST MOAT" x={155} y={1020} width={650} startFrame={6} rotationDeg={-6} />
        </AbsoluteFill>
      </Sequence>

      <VerticalProgressBar totalFrames={CLIP.durationFrames} label="NBE · LOSS LEADERS" />
      <VerticalCaptionBand words={CLIP.words} />
    </AbsoluteFill>
  );
};
