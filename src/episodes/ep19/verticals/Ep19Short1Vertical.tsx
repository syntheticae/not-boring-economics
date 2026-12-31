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
import { SeigniorageFloorLedger } from "../components/SeigniorageFloorLedger";
import { StatelessMintDiorama } from "../components/StatelessMintDiorama";
import { antiFreezeMotion, VerticalEvidenceStrip } from "../components/ep19Ui";
import { buildVerticalBlooms, buildVerticalSfx, getEp19Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp19Vertical("short1");
const B1 = getVBeat(CLIP, "hook"); // 0..307 (307f)
const B2 = getVBeat(CLIP, "print_floor"); // 307..739 (432f)
const B3 = getVBeat(CLIP, "crowd_cap"); // 739..1210 (471f)

const S1 = sliceVSubShots(B1, 95); // 4 shots: [77, 77, 77, 76]
const S2 = sliceVSubShots(B2, 92); // 5 shots: [87, 87, 86, 86, 86]
const S3 = sliceVSubShots(B3, 96); // 5 shots: [95, 94, 94, 94, 94]

/**
 * 5 unique daylight B-roll shots, 0 repeats, <= 3.17s per cut:
 * S1[0](77, 01_counting_cash) + S1[2](77, 09_printing_rollers)
 * + S2[1](87, 08_printed_sheets) + S2[4](86, 04_flipping_bills)
 * + S3[1](94, 10_market_aerial) = 421f (34.8% of 1210f).
 */
export const brollDurationFrames = 421;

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
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 84, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.0, marginTop: 20 }}>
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

export const Ep19Short1Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.18, durationFrames: 30 },
    { frame: B2.startFrame + S2[2].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.22, durationFrames: 18 },
    { frame: B3.startFrame + S3[2].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 18 },
    { frame: B3.startFrame + S3[4].startFrame + 4, src: "audio/sfx/sub_drop.wav", volume: 0.22, durationFrames: 20 },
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

      {/* Beat 1: hook (0..307) — B-roll -> Crimson -> B-roll -> Ink */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep19/broll/01_counting_cash.mp4"
          kicker="SOMALIA · 1991 PARADOX"
          headline="98% FAKE CASH"
          markerSub="Counterfeiters accidentally saved a currency for 35 years!"
          durationFrames={S1[0].durationFrames}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep19/shilling_note_cutout.png"
            label="NO STATE"
            sublabel="Still bought bread!"
            position="bottom-right"
            vertical
            startFrame={8}
            durationFrames={64}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <VerticalSlab
          surface="crimson"
          eyebrow="TEXTBOOK VS. REALITY"
          title="ZERO STATE"
          sub="Central Bank shut 18 years — bill never hit $0!"
          sourceRight="LUTHER 2015"
          rows={[
            { label: "Government Collapse", value: "JAN 1991" },
            { label: "Years Bill Survived", value: "35 YEARS", accent: true },
          ]}
          footer="HOW DID PRIVATE FORGERS STABILIZE MONEY?"
          seed={11}
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep19/broll/09_printing_rollers.mp4"
          kicker="OVERSEAS PRESSES"
          headline="3¢ PRINT COST"
          markerSub="Commercial factories charged just $0.03 per clone."
          durationFrames={S1[2].durationFrames}
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="ink" vertical>
          <div style={{ position: "absolute", left: SAFE_9X16.left + 20, top: 430, width: SAFE_9X16.width - 40 }}>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.8, marginBottom: 18 }}>
              1991 ARBITRAGE SPREAD
            </div>
            <SplitFlapCounterNBE
              label="1,000 SOS VALUE -> PRINT FLOOR"
              fromValue="$0.30 / NOTE"
              toValue="$0.03 FLOOR"
              flipFrame={16}
              flipDuration={14}
              tone="red"
              width={760}
              fontSize={80}
            />
            <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 42, fontWeight: 700, color: "#FFFFFF", marginTop: 28 }}>
              Early importers pocketed 27¢ profit per bill — a 90% margin!
            </div>
          </div>
        </GraphPaperDesk>
      </Sequence>

      {/* Beat 2: print_floor (307..739) — Cream 3D -> B-roll -> Ink -> Cream Bet -> B-roll */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <StatelessMintDiorama
          width={1080}
          height={1920}
          mode="print_floor"
          title="OVERSEAS PRESSES VS. $0.03 FLOOR"
          subtitle="481B CLONES · $0.30 -> $0.03 LOCK"
          startFrame={0}
          sweepDurationFrames={S2[0].durationFrames}
          showCallouts={false}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep19/broll/08_printed_sheets.mp4"
          kicker="SYMES (2006) ARCHIVE"
          headline="481B CLONES"
          markerSub="Private importers flooded markets until value hit 3¢."
          durationFrames={S2[1].durationFrames}
        >
          <BrollFloatingStatChartNBE
            title="VALUE SLIDE (1991–2008)"
            unitLabel="USD / BILL"
            bars={[
              { label: "1991 Value", value: 30, displayValue: "$0.30" },
              { label: "2001 Value", value: 4, displayValue: "$0.04" },
              { label: "2008 Floor", value: 3, displayValue: "$0.03", isRed: true },
            ]}
            position="bottom-left"
            tone="paper"
            vertical
            startFrame={8}
            durationFrames={72}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <GraphPaperDesk surface="cream" vertical>
            <div style={{ position: "absolute", left: SAFE_9X16.left, top: 316 }}>
              <SeigniorageFloorLedger compact width={SAFE_9X16.width} startFrame={-24} stampFrame={6} />
            </div>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <VerticalSlab
          surface="ink"
          eyebrow="PUBLIC CHOICE (2015)"
          title="30¢ TO 3¢"
          sub="Rival printers crushed their own profit to zero!"
          sourceRight="LUTHER 2015"
          rows={[
            { label: "1996 Ottawa Press Order", value: "165B SOS" },
            { label: "1991–2006 Total Clones", value: "481B SOS", accent: true },
            { label: "2008 Market Value", value: "$0.03", accent: true },
          ]}
          footer="WHY DIDN'T SOMALIA TURN INTO ZIMBABWE?"
          seed={22}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep19/broll/04_flipping_bills.mp4"
          kicker="ZERO HYPERINFLATION"
          headline="NO EXTRA ZEROS"
          markerSub="Why couldn't printers just add zeros like Zimbabwe?"
          durationFrames={S2[4].durationFrames}
        />
      </Sequence>

      {/* Beat 3: crowd_cap (739..1210) — Crimson -> B-roll -> Cream Bet -> Ink -> Cream Stamp */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <VerticalSlab
          surface="crimson"
          eyebrow="MUBARAK (2002)"
          title="1,000 SOS CAP"
          sub="Shoppers rejected every bill larger than 1,000!"
          sourceRight="CROWD VETO"
          rows={[
            { label: "5,000+ SOS New Bills", value: "HANDED BACK", accent: true },
            { label: "Forger Denomination Cap", value: "1,000 MAX", accent: true },
          ]}
          footer="CROWD HABIT BLOCKED HYPERINFLATION"
          seed={30}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep19/broll/10_market_aerial.mp4"
          kicker="BAKAARA MARKET VETO"
          headline="CROWD BRAKE"
          markerSub="Stalls refused any unfamiliar note not dated 1990."
          durationFrames={S3[1].durationFrames}
          brightness={1.1}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="ink" vertical>
            <div style={{ position: "absolute", left: SAFE_9X16.left + 20, top: 430, width: SAFE_9X16.width - 40 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.8, marginBottom: 18 }}>
                THE $0.03 COMMODITY FLOOR
              </div>
              <SplitFlapCounterNBE
                label="COUNTERFEIT PROFIT AT $0.03"
                fromValue="+$0.27 PROFIT"
                toValue="$0.00 STOP"
                flipFrame={16}
                flipDuration={14}
                tone="paper"
                width={760}
                fontSize={78}
              />
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 42, fontWeight: 700, color: "#FFFFFF", marginTop: 28 }}>
                Spending 3¢ to forge a 3¢ note stops printing cold!
              </div>
            </div>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <VerticalSlab
          surface="crimson"
          eyebrow="ACCIDENTAL COMMODITY MONEY"
          title="COTTON & INK"
          sub="Fiat paper behaved like mined gold — no state needed!"
          sourceRight="P = MC LOCK"
          rows={[
            { label: "Paper + Print + Freight", value: "$0.03" },
            { label: "Market Value Floor", value: "$0.03", accent: true },
          ]}
          footer="UNBACKED FIAT TURNED INTO COMMODITY MONEY"
          seed={33}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk surface="cream" vertical>
          <div style={{ position: "absolute", left: SAFE_9X16.left + 20, top: 380, width: SAFE_9X16.width - 40 }}>
            <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 900, color: NBE_COLORS.ink, lineHeight: 1.04 }}>
              Backed by Cotton Paper &amp; Ink.
            </div>
            <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 42, fontWeight: 700, color: NBE_COLORS.red, marginTop: 22 }}>
              Full 10-minute forensic audit on Not Boring Economics!
            </div>
          </div>
          <ForensicStamp
            topLabel="LUTHER (2015) · MUBARAK (2002)"
            text="PRINT HALTED"
            subLabel="$0.03 COMMODITY FLOOR LOCK"
            startFrame={6}
            x={SAFE_9X16.left + 90}
            y={740}
            width={620}
            rotationDeg={-5}
            color={NBE_COLORS.red}
          />
        </GraphPaperDesk>
      </Sequence>

      <VerticalProgressBar totalFrames={CLIP.durationFrames} label="NBE · STATELESS SHILLING" />
      <VerticalCaptionBand words={CLIP.words} />
    </AbsoluteFill>
  );
};
