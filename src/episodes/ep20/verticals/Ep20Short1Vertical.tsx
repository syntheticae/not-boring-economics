import React from "react";
import { AbsoluteFill, Sequence, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BrollFloatingStatChartNBE, BrollStickerPopupNBE } from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import {
  SAFE_9X16,
  VerticalCaptionBand,
  VerticalFullBleedBroll,
  VerticalProgressBar,
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { AssetCapCeilingBoard } from "../components/AssetCapCeilingBoard";
import { BankCapVaultDiorama } from "../components/BankCapVaultDiorama";
import { antiFreezeMotion, VerticalEvidenceStrip } from "../components/ep20Ui";
import { buildVerticalBlooms, buildVerticalSfx, getEp20Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp20Vertical("short1");
const B1 = getVBeat(CLIP, "hook"); // 0..304 (304f)
const B2 = getVBeat(CLIP, "cap_math"); // 304..788 (484f)
const B3 = getVBeat(CLIP, "peer_gap_breakout"); // 788..1311 (523f)

const S1 = sliceVSubShots(B1, 95); // 4 shots: [76, 76, 76, 76]
const S2 = sliceVSubShots(B2, 98); // 5 shots: [97, 97, 97, 97, 96]
const S3 = sliceVSubShots(B3, 96); // 6 shots: [88, 87, 87, 87, 87, 87]

/**
 * 6 unique daylight B-roll shots, 0 repeats, <= 3.23s per cut:
 * S1[0](76, broll_01) + S1[2](76, broll_13)
 * + S2[1](97, broll_03) + S2[4](96, broll_10)
 * + S3[1](87, broll_08) + S3[4](87, broll_18) = 519f (39.6% of 1311f).
 */
export const brollDurationFrames = 519;

const VerticalSlab: React.FC<{
  surface: "ink" | "crimson";
  eyebrow: string;
  title: string;
  sub: string;
  sourceRight: string;
  rows: Array<{ label: string; value: string; accent?: boolean }>;
  footer: string;
  seed: number;
}> = ({ surface, eyebrow, title, sub, sourceRight, rows, footer, seed }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame, fps, config: { damping: 14, stiffness: 205, mass: 0.78 } });
  const isCrimson = surface === "crimson";
  return (
    <GraphPaperDesk surface={surface} vertical>
      <div
        style={{
          position: "absolute",
          left: SAFE_9X16.left + 20,
          top: 380,
          width: SAFE_9X16.width - 40,
          transform: `${antiFreezeMotion(frame, seed)} translateY(${((1 - p) * 26).toFixed(1)}px)`,
        }}
      >
        <div
          style={{
            display: "inline-block",
            backgroundColor: isCrimson ? NBE_COLORS.ink : NBE_COLORS.red,
            color: "#FFFFFF",
            fontFamily: NBE_FONTS.mono,
            fontSize: 17,
            fontWeight: 700,
            letterSpacing: 1.9,
            padding: "8px 18px",
          }}
        >
          {eyebrow}
        </div>
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 82, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.0, marginTop: 20 }}>
          <RedPenWrap mode="underline" startFrame={6} padX={6} padY={12} color={isCrimson ? "#FFFFFF" : NBE_COLORS.red}>
            <span style={{ display: "inline-block", paddingBottom: 8 }}>{title}</span>
          </RedPenWrap>
        </div>
        <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 40, fontWeight: 700, color: "#FFFFFF", marginTop: 18 }}>
          {sub}
        </div>
        <VerticalEvidenceStrip tag={eyebrow} sourceRight={sourceRight} rows={rows} footer={footer} />
      </div>
    </GraphPaperDesk>
  );
};

export const Ep20Short1Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.18, durationFrames: 30 },
    { frame: B2.startFrame + S2[2].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.22, durationFrames: 18 },
    { frame: B3.startFrame + S3[2].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 18 },
    { frame: B3.startFrame + S3[5].startFrame + 4, src: "audio/sfx/sub_drop.wav", volume: 0.22, durationFrames: 20 },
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

      {/* Beat 1: hook (0..304) — B-roll → Crimson → B-roll → Ink */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep20/broll/broll_01.mp4"
          kicker="WELLS FARGO · 2018 PARADOX"
          headline="CASH REJECTED"
          markerSub="Why did a $1.95T U.S. bank turn away corporate cash?"
          durationFrames={S1[0].durationFrames}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep20/vault_clamp_cutout.png"
            label="FED ORDER"
            sublabel="7.3 yrs locked!"
            position="bottom-right"
            vertical
            startFrame={8}
            durationFrames={62}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <VerticalSlab
          surface="crimson"
          eyebrow="BANKING UPSIDE DOWN"
          title="SAID NO TO CASH"
          sub="Deposits are a bank's fuel — yet WFC refused billions!"
          sourceRight="SEC 10-K"
          rows={[
            { label: "Fake Fees Chased", value: "$2.6 MILLION" },
            { label: "Fed Asset Cap Slapped", value: "$1.95 TRILLION", accent: true },
          ]}
          footer="HOW DID AN ASSET CAP BLOCK DEPOSITS?"
          seed={11}
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep20/broll/broll_13.mp4"
          kicker="'EIGHT IS GREAT' QUOTA"
          headline="3.5M FAKE ACCTS"
          markerSub="Tellers chased $2.6M in fees — and triggered a Fed ceiling."
          durationFrames={S1[2].durationFrames}
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="ink" vertical>
          <div style={{ position: "absolute", left: SAFE_9X16.left + 20, top: 374, width: SAFE_9X16.width - 40 }}>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.8, marginBottom: 16 }}>
              FEDERAL RESERVE · FEB 2, 2018
            </div>
            <SplitFlapCounterNBE
              label="TRIGGER → FEDERAL RESERVE CEILING"
              fromValue="$2.6M FEES"
              toValue="$1.95T CAP"
              flipFrame={12}
              flipDuration={14}
              tone="red"
              width={760}
              fontSize={76}
            />
            <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 40, fontWeight: 700, color: "#FFFFFF", marginTop: 22 }}>
              750,000× larger than the fake fees that started the fire!
            </div>
            <VerticalEvidenceStrip
              tag="FED ORDER 18-007-B-HC"
              sourceRight="2018–2025"
              rows={[
                { label: "Initial Fake Fees", value: "$2.6 MILLION" },
                { label: "Hard Asset Ceiling", value: "$1.95 TRILLION", accent: true },
              ]}
              footer="SOURCE: FEDERAL RESERVE · CFPB (2016)"
            />
          </div>
        </GraphPaperDesk>
      </Sequence>

      {/* Beat 2: cap_math (304..788) — Cream 3D → B-roll → Cream Bet → Ink → B-roll */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BankCapVaultDiorama
          width={1080}
          height={1920}
          mode="cap_ceiling"
          title="THE $1.95T HYDRAULIC CAP CAGE"
          subtitle="EVERY $1 DEPOSIT ADDS +$1 ASSET"
          startFrame={0}
          sweepDurationFrames={S2[0].durationFrames}
          zoomScale={1.24}
          showCallouts={false}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep20/broll/broll_03.mp4"
          kicker="AUDITED SEC 10-K (2017–24)"
          headline="-1.1% IN 7 YRS"
          markerSub="Wells Fargo shrank while JPMorgan exploded +58%."
          durationFrames={S2[1].durationFrames}
        >
          <BrollFloatingStatChartNBE
            title="ASSET GROWTH (2017–24)"
            unitLabel="SEC 10-K"
            bars={[
              { label: "JPMorgan", value: 58, displayValue: "+58.0%" },
              { label: "Bank of America", value: 43, displayValue: "+43.0%" },
              { label: "Wells Fargo", value: 3, displayValue: "-1.1%", isRed: true },
            ]}
            position="bottom-left"
            tone="paper"
            vertical
            startFrame={8}
            durationFrames={82}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <GraphPaperDesk surface="cream" vertical>
            <div style={{ position: "absolute", left: SAFE_9X16.left, top: 316 }}>
              <AssetCapCeilingBoard compact width={SAFE_9X16.width} startFrame={-24} stampFrame={6} />
            </div>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <VerticalSlab
          surface="ink"
          eyebrow="ACCOUNTING IDENTITY"
          title="DEPOSIT = ASSET"
          sub="Take $1 of cash → assets rise $1 right into the roof!"
          sourceRight="T-ACCOUNT"
          rows={[
            { label: "Liability: Customer Cash", value: "+$100M" },
            { label: "Asset: Cash / Reserves", value: "+$100M", accent: true },
            { label: "Cap Headroom Left", value: "$0.00", accent: true },
          ]}
          footer="AN ASSET CAP IS SECRETLY A DEPOSIT CAP"
          seed={22}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep20/broll/broll_10.mp4"
          kicker="SAN FRANCISCO · 7.3 YEARS"
          headline="~$600B MISSED"
          markerSub="CEO Charlie Scharf estimated ~$600B left on the table."
          durationFrames={S2[4].durationFrames}
        />
      </Sequence>

      {/* Beat 3: peer_gap_breakout (788..1311) — Crimson → B-roll → Ink Flap → 3D Release → B-roll → Cream Stamp */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <VerticalSlab
          surface="crimson"
          eyebrow="UNCAPPED RIVALS (10-K)"
          title="JPM HIT $4.00T"
          sub="JPMorgan added +$962B in deposits while WFC froze!"
          sourceRight="2017–2024"
          rows={[
            { label: "JPMorgan Chase Growth", value: "+58.0%" },
            { label: "Wells Fargo (Capped)", value: "-1.1%", accent: true },
          ]}
          footer="THEN JUNE 3, 2025 CHANGED EVERYTHING"
          seed={30}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep20/broll/broll_08.mp4"
          kicker="WALL STREET PEER GAP"
          headline="-$172B PROFIT"
          markerSub="7-year cumulative profit gap vs uncapped JPMorgan."
          durationFrames={S3[1].durationFrames}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="ink" vertical>
            <div style={{ position: "absolute", left: SAFE_9X16.left + 20, top: 374, width: SAFE_9X16.width - 40 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.8, marginBottom: 16 }}>
                JUNE 3, 2025 → Q3 2026 (10-Q)
              </div>
              <SplitFlapCounterNBE
                label="15-MONTH POST-CAP BREAKOUT"
                fromValue="$1.93T ('24)"
                toValue="+$323B SURGE"
                flipFrame={12}
                flipDuration={14}
                tone="paper"
                width={760}
                fontSize={74}
              />
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 40, fontWeight: 700, color: "#FFFFFF", marginTop: 22 }}>
                The second the Fed lifted the cap, the spring snapped open!
              </div>
              <VerticalEvidenceStrip
                tag="Q3 2026 FORM 10-Q"
                sourceRight="AUDITED"
                rows={[
                  { label: "Total Loans", value: "$1.03 TRILLION" },
                  { label: "Total Assets (Sep '26)", value: "$2.25 TRILLION", accent: true },
                ]}
                footer="+$323B EXPANSION IN JUST 15 MONTHS"
              />
            </div>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <BankCapVaultDiorama
          width={1080}
          height={1920}
          mode="uncapped_release"
          title="CAP LIFTED: +$323B IN 15 MONTHS"
          subtitle="LOANS $1.03T · TRADING $200B"
          startFrame={0}
          sweepDurationFrames={S3[3].durationFrames}
          zoomScale={1.24}
          showCallouts={false}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep20/broll/broll_18.mp4"
          kicker="Q3 2026 FORM 10-Q"
          headline="$2.25 TRILLION"
          markerSub="Biggest 15-month balance-sheet sprint in modern WFC history."
          durationFrames={S3[4].durationFrames}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <GraphPaperDesk surface="cream" vertical>
          <div style={{ position: "absolute", left: SAFE_9X16.left + 20, top: 380, width: SAFE_9X16.width - 40 }}>
            <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 900, color: NBE_COLORS.ink, lineHeight: 1.04 }}>
              $2.6M in Fake Fees Froze a $1.95T Bank.
            </div>
            <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 42, fontWeight: 700, color: NBE_COLORS.red, marginTop: 22 }}>
              Full 10-minute SEC 10-K audit on Not Boring Economics!
            </div>
          </div>
          <ForensicStamp
            topLabel="WFC 10-K · Q3 2026 10-Q"
            text="+$323B SURGE"
            subLabel="CAP LIFTED JUNE 3, 2025"
            startFrame={6}
            x={SAFE_9X16.left + 90}
            y={740}
            width={620}
            rotationDeg={-5}
            color={NBE_COLORS.red}
          />
        </GraphPaperDesk>
      </Sequence>

      <VerticalProgressBar totalFrames={CLIP.durationFrames} label="NBE · WELLS FARGO ASSET CAP" />
      <VerticalCaptionBand words={CLIP.words} />
    </AbsoluteFill>
  );
};
