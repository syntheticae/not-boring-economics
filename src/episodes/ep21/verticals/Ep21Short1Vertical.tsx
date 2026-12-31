import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { BrollFloatingStatChartNBE, BrollStickerPopupNBE } from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ForensicMapCanvas } from "../../../components/nbe/ForensicMapCanvas";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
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
import { MatchingChainBoard } from "../../../components/nbe/MatchingChainBoard";
import { SwapChainDiorama } from "../../../components/nbe/SwapChainDiorama";
import { buildVerticalBlooms, buildVerticalSfx, getEp21Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp21Vertical("short1");
const B1 = getVBeat(CLIP, "hook"); // 0..218 (218f)
const B2 = getVBeat(CLIP, "barter_trap"); // 218..578 (360f)
const B3 = getVBeat(CLIP, "domino_chain_reveal"); // 578..1181 (603f)
const B4 = getVBeat(CLIP, "loop_payoff"); // 1181..1362 (181f)

const S1 = sliceVSubShots(B1, 80); // 3 shots: [73, 73, 72]
const S2 = sliceVSubShots(B2, 92); // 4 shots: [90, 90, 90, 90]
const S3 = sliceVSubShots(B3, 92); // 7 shots: [87, 86, 86, 86, 86, 86, 86]
const S4 = sliceVSubShots(B4, 92); // 2 shots: [91, 90]

/**
 * 7 unique daylight B-roll shots, 0 repeats, <= 3.03s per cut:
 * S1[0](73, broll_01_crosswalk) + S1[2](72, broll_02_capitol)
 * + S2[1](90, broll_04_lab_clean) + S2[3](90, broll_08_dominoes)
 * + S3[1](86, broll_09_courier_van) + S3[4](86, broll_11_wing_clouds)
 * + S4[0](91, broll_13_city_skyline) = 588f (43.2% of 1362f).
 */
export const brollDurationFrames = 588;

const US_CHAIN_PINS = [
  { name: "San Francisco", lon: -122.42, lat: 37.77, tag: "WEST HUB", isRed: true, revealFrame: 2, labelSide: "bottom" as const },
  { name: "Toledo, OH", lon: -83.55, lat: 41.65, tag: "NEAD SPARK", isRed: true, revealFrame: 12, labelSide: "top" as const },
  { name: "New York", lon: -74.01, lat: 40.71, tag: "30 LIVES", isRed: true, revealFrame: 20, labelSide: "bottom" as const },
];

const US_CHAIN_ARCS = [
  { from: [-122.42, 37.77] as [number, number], to: [-83.55, 41.65] as [number, number], label: "COURIER AIR", startFrame: 6, durationFrames: 22 },
  { from: [-83.55, 41.65] as [number, number], to: [-74.01, 40.71] as [number, number], label: "CHAIN 124", startFrame: 18, durationFrames: 22 },
];

export const Ep21Short1Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.18, durationFrames: 28 },
    { frame: B3.startFrame + S3[0].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.22, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 4, src: "audio/sfx/sub_drop.wav", volume: 0.22, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CLIP.voSrc}
        bgmSrc={CLIP.bgmSrc}
        totalFrames={CLIP.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildVerticalBlooms(CLIP.beats)}
        silenceDips={[{ startFrame: B3.startFrame - 16, endFrame: B3.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: hook (0..218) — B-roll → Crimson Slab → B-roll */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep21/broll/broll_03_dollars.mp4"
          kicker="42 U.S.C. § 274e · NOTA 1984"
          headline="5 YRS PRISON"
          markerSub="Buying a kidney is a felony — yet 1 stranger unlocked 30!"
          durationFrames={S1[0].durationFrames}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep21/office_stamp_cutout.png"
            label="CASH ILLEGAL"
            sublabel="$0 price cap!"
            position="bottom-right"
            stickerSize={154}
            vertical
            startFrame={6}
            durationFrames={62}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <VerticalForensicSlab
          surface="crimson"
          eyebrow="ZERO-DOLLAR PARADOX"
          title="1 STRANGER → 30"
          sub="One anonymous gift legally triggered 30 kidney transplants!"
          sourceRight="NKR CHAIN 124"
          rows={[
            { label: "Cash Paid for Any Kidney", value: "$0.00" },
            { label: "Transplants Triggered", value: "30 LIVES", accent: true },
          ]}
          footer="HOW DID ZERO-CASH MATH BREAK THE WALL?"
          bottomCallout={{
            label: "NKR CHAIN 124 (2012)",
            note: "17 hospitals · 11 U.S. states",
            metric: "30×",
          }}
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep21/broll/broll_02_capitol.mp4"
          kicker="FEDERAL BAN SINCE 1984"
          headline="PRICE = $0.00"
          markerSub="Paying a compatible stranger is strictly off the table."
          durationFrames={S1[2].durationFrames}
        />
      </Sequence>

      {/* Beat 2: barter_trap (218..578) — Ink Slab → B-roll → 3D Deadlock → B-roll */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <VerticalForensicSlab
          surface="ink"
          eyebrow="THE BARTER DEADLOCK"
          title="BLOOD MISMATCH"
          sub="You want to save your sister for free — biology blocks it!"
          sourceRight="NOTA 1984"
          rows={[
            { label: "Direct Donation to Sister", value: "BLOCKED", accent: true },
            { label: "Paying a Matched Stranger", value: "ILLEGAL", accent: true },
            { label: "Closed 3-Way Swap Rule", value: "6 ORs AT ONCE" },
          ]}
          footer="EVERY SURGERY HAD TO RUN AT THE EXACT SAME MINUTE"
          bottomCallout={{
            label: "SIMULTANEOUS CEILING",
            note: "So nobody backs out mid-swap",
            metric: "6 ORs",
          }}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep21/broll/broll_04_lab_clean.mp4"
          kicker="CLOSED-LOOP SCHEDULING WALL"
          headline="SAME MINUTE"
          markerSub="Standard swaps required 4 to 6 simultaneous operating rooms."
          durationFrames={S2[1].durationFrames}
        >
          <BrollFloatingStatChartNBE
            title="SIMULTANEOUS OR LIMIT"
            unitLabel="CLOSED LOOP"
            bars={[
              { label: "2-Way Swap", value: 4, displayValue: "4 ORs" },
              { label: "3-Way Swap", value: 6, displayValue: "6 ORs", isRed: true },
            ]}
            position="bottom-left"
            tone="paper"
            vertical
            startFrame={8}
            durationFrames={74}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <SwapChainDiorama
          width={1080}
          height={1920}
          mode="deadlock"
          title="THE $0 BARTER DEADLOCK"
          subtitle="MISMATCHED PAIRS LOCKED SHUT"
          startFrame={0}
          sweepDurationFrames={S2[2].durationFrames}
          zoomScale={1.24}
          showCallouts={false}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep21/broll/broll_08_dominoes.mp4"
          kicker="ROTH & REES · NEJM 2009"
          headline="OPEN THE LOOP"
          markerSub="Break the circle wide open with one altruistic stranger!"
          durationFrames={S2[3].durationFrames}
        />
      </Sequence>

      {/* Beat 3: domino_chain_reveal (578..1181) — Cream Bet → B-roll → Crimson Slab → 3D Chain → B-roll → Map → Ink Slab */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <GraphPaperDesk surface="cream" vertical>
            <div style={{ position: "absolute", left: SAFE_9X16.left + 8, top: 298 }}>
              <MatchingChainBoard compact width={SAFE_9X16.width - 24} startFrame={-24} stampFrame={6} />
            </div>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep21/broll/broll_09_courier_van.mp4"
          kicker="ALTRUISTIC SPARK MECHANISM"
          headline="RECEIVE FIRST"
          markerSub="Each family receives a kidney BEFORE passing one forward!"
          durationFrames={S3[1].durationFrames}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <VerticalForensicSlab
          surface="crimson"
          eyebrow="GAME-THEORY FLIP"
          title="ZERO RISK FIRST"
          sub="One stranger gives with no partner attached — tipping every link!"
          sourceRight="REES ET AL. '09"
          rows={[
            { label: "Step 1: Altruistic Stranger", value: "GIVES FIRST" },
            { label: "Step 2: Family Receives", value: "PROTECTED", accent: true },
            { label: "Step 3: Passes One Forward", value: "NEXT STATE", accent: true },
          ]}
          footer="DEADLOCK TURNS INTO A ROLLING DOMINO CHAIN"
          bottomCallout={{
            label: "BRIDGE DONOR RULE",
            note: "No simultaneous 6-OR bottleneck",
            metric: "ASYNC",
          }}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SwapChainDiorama
          width={1080}
          height={1920}
          mode="domino_chain"
          title="1 SPARK → DOMINO CHAIN"
          subtitle="WHITE COOLERS CROSS STATE LINES"
          startFrame={0}
          sweepDurationFrames={S3[3].durationFrames}
          zoomScale={1.24}
          showCallouts={false}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep21/broll/broll_11_wing_clouds.mp4"
          kicker="COMMERCIAL AIR COURIERS"
          headline="COAST TO COAST"
          markerSub="One famous domino chain stretched across 11 U.S. states!"
          durationFrames={S3[4].durationFrames}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <ForensicMapCanvas
          surface="cream"
          vertical
          eyebrow="NKR CHAIN 124 · 2012"
          title="30 Transplants Coast to Coast"
          center={[-96, 39]}
          scale={720}
          pins={US_CHAIN_PINS}
          arcs={US_CHAIN_ARCS}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <VerticalForensicSlab
          surface="ink"
          eyebrow="CHAIN 124 AUDIT"
          title="60 LIVES LINKED"
          sub="17 hospitals across 11 states — all from 1 stranger!"
          sourceRight="NKR (2012)"
          rows={[
            { label: "Altruistic Spark Donors", value: "1 STRANGER" },
            { label: "Completed Transplants", value: "30 LIVES", accent: true },
            { label: "Cash Exchanged", value: "$0.00" },
          ]}
          footer="ZERO-CASH MATCHING SOFTWARE AT NATIONAL SCALE"
          bottomCallout={{
            label: "NKR RECORD NETWORK",
            note: "300+ member U.S. hospitals",
            metric: "10,000+",
          }}
        />
      </Sequence>

      {/* Beat 4: loop_payoff (1181..1362) — B-roll → Pure Payoff Loop Seam (ZERO PROMO OUTRO) */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep21/broll/broll_13_city_skyline.mp4"
          kicker="NATIONAL KIDNEY REGISTRY (2024)"
          headline="10,000+ LIVES"
          markerSub="Zero-cash matching software powers 27% of U.S. living donors!"
          durationFrames={S4[0].durationFrames}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep21/swap_chain_links_cutout.png"
            label="NKR SOFTWARE"
            sublabel="10,000+ unlocked!"
            position="bottom-right"
            stickerSize={148}
            vertical
            startFrame={6}
            durationFrames={78}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="ink" vertical>
          <div style={{ position: "absolute", left: SAFE_9X16.left + 16, top: 370, width: SAFE_9X16.width - 32 }}>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.8, marginBottom: 16 }}>
              ZERO-CASH MARKET DESIGN · NKR
            </div>
            <SplitFlapCounterNBE
              label="PRICE PAID → LIVES UNLOCKED"
              fromValue="$0.00 CASH"
              toValue="10,000+ LIVES"
              flipFrame={12}
              flipDuration={14}
              tone="red"
              width={760}
              fontSize={74}
            />
            <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 42, fontWeight: 700, color: "#FFFFFF", marginTop: 22 }}>
              All inside a country where buying a kidney is a felony...
            </div>
          </div>
          <ForensicStamp
            topLabel="ROTH & REES · NKR AUDIT"
            text="10,000+ MATCHED"
            subLabel="100% LEGAL · $0 CASH EXCHANGED"
            startFrame={6}
            x={SAFE_9X16.left + 90}
            y={870}
            width={600}
            rotationDeg={-4.5}
            color={NBE_COLORS.red}
          />
        </GraphPaperDesk>
      </Sequence>

      <VerticalProgressBar totalFrames={CLIP.durationFrames} label="NBE · ZERO-CASH KIDNEY CHAINS" />
      <VerticalCaptionBand words={CLIP.words} />
    </AbsoluteFill>
  );
};
