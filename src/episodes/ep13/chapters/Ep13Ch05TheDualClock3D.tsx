import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PlanoRealDiorama } from "../../../components/nbe/PlanoRealDiorama";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  ContrastPenTag,
  DarkLedgerGrid,
  HeroMetricCard,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../components/ep13Ui";
import { buildBeatSfx, getBeat, getEp13Chapter, sliceSubShots } from "./chapterHelpers";

const CH05 = getEp13Chapter("ch05");
const B1 = getBeat(CH05, "dual_clock_diorama");
const B2 = getBeat(CH05, "vault_swap_diorama");

const S1 = sliceSubShots(B1, 145); // [144, 143, 143, 143, 143]
const S2 = sliceSubShots(B2, 145); // [142, 142, 141, 141, 141]

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations:
 * B1: S1[0](144) + S1[4](143) = 287
 * B2: S2[0](142) = 142
 * Total = 429f (30.1% of 1423f).
 */
export const brollDurationFrames = 429;

export const Ep13Ch05TheDualClock3D: React.FC = () => {
  const sfxCues = buildBeatSfx(CH05.beats, [
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.34, durationFrames: 18 },
    { frame: B1.startFrame + S1[2].startFrame + 8, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.3, durationFrames: 24 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 20 },
    { frame: B2.startFrame + S2[4].startFrame + 8, src: "audio/sfx/seismic_impact.wav", volume: 0.34, durationFrames: 24 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH05.voSrc}
        bgmSrc={CH05.bgmSrc}
        totalFrames={CH05.durationFrames}
        bgmIntroVol={0.2}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.19}
        silenceDips={[{ startFrame: 694, endFrame: 712, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: dual_clock_diorama (0..716) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep13/broll/broll_10_red_clock.mp4"
            mode="fullbleed"
            kicker="STEP INSIDE THE 3D VIRTUAL CURRENCY ENGINE"
            markerNote="Watch inertial inflation starve across two separated clocks."
          />
          <ContrastPenTag text="One fast red clock for dying cash — one calm ruler!" left={88} bottom={124} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <PlanoRealDiorama
            mode="dual_clock"
            title="Inside Brazil's Two-Track Currency Engine"
            subtitle="DYING CRUZEIROS JUMP 648 → 2,750 LEFT · VIRTUAL 1.00 URV BEAM HOLDS STEADY RIGHT"
            startFrame={0}
            sweepDurationFrames={143}
          />
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={513}>
            <SafeKicker label="THE TWO-TRACK ENGINE SUMMARY" tone="red" left={88} top={112} />
            <ThermalReceipt
              header="3D ENGINE TELEMETRY"
              subHeader="MARCH 1 – JUNE 30, 1994 (122 DAYS)"
              items={[
                { label: "Left Track · Paper CR$", price: "648 → 2,750 (+325%)" },
                { label: "Right Track · Virtual URV", price: "1.00 FIXED (~$1)" },
                { label: "Wages / Rent / Groceries", price: "1 SHARED CLOCK" },
                { label: "Price Controls Needed", price: "ZERO!" },
              ]}
              circleIndex={1}
              circleStartFrame={16}
              footer="DYING PAPER ABSORBED 100% OF INERTIAL PANIC"
              x={480}
              y={178}
              width={960}
              rotationDeg={-0.9}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <PlanoRealDiorama
          mode="dual_clock"
          title="Wages, Rent & Groceries Locked Onto One Shared Clock"
          subtitle="CENTRAL BANK 1:1 USD ANCHOR KEEPS THE RIGHT-HAND BEAM LEVEL WITHOUT FREEZES"
          startFrame={-80}
          sweepDurationFrames={220}
          zoomScale={1.06}
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep13/broll/broll_10_red_clock.mp4"
          mode="split"
          side="left"
          kicker="NOW SLIDE INSIDE THE CENTRAL BANK VAULT"
          markerNote="Before swapping cash, Brazil amassed a massive reserve war chest."
        >
          <SafeKicker label="RESERVE BUILDUP · 1992→1994" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="JUNE 1994 FX RESERVES" sub="Up from $23.7B in Dec 1992" accent="ink" width={500}>
              $42.9B
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="+940M fresh banknotes secretly moving nationwide!" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 2: vault_swap_diorama (716..1423) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep13/broll/broll_02_rio_bay.mp4"
            mode="fullbleed"
            kicker="JULY 1, 1994 · THE 2,750 : 1 VAULT SWAP"
            markerNote="940 million banknotes and 688 million coins staged in vaults."
          />
          <ContrastPenTag text="2,750 dying Cruzeiros compressed into 1 brand-new Real!" left={88} bottom={124} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <PlanoRealDiorama
            mode="vault_swap"
            title="Inside the July 1, 1994 Conversion Vault"
            subtitle="$42.9B FX WAR CHEST + 940M FRESH BANKNOTES BACK THE 2,750 : 1 SWAP INTO R$ 1.00"
            startFrame={0}
            sweepDurationFrames={142}
          />
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={523}>
            <SafeKicker label="CENTRAL BANK FOREIGN RESERVES WAR CHEST ($B)" tone="red" left={88} top={112} />
            <MarkerChart
              title="Brazil's International FX Reserves Nearly Doubled Before Launch ($B)"
              subtitle="BANCO CENTRAL DO BRASIL · DEC 1992 vs JUN 1994 (PRE-REAL WAR CHEST)"
              data={[
                { label: "Dec 1992", value: 23.7, displayValue: "$23.7B" },
                { label: "Dec 1993", value: 32.2, displayValue: "$32.2B" },
                { label: "Jun 1994", value: 42.9, displayValue: "$42.9B (+81%)", isRed: true },
              ]}
              x={160}
              y={192}
              width={1600}
              height={700}
              startFrame={-24}
            />
            <SourceBadge tag="BCB ARCHIVE" text="Nearly $43B in foreign currency backed the Day-1 swap" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <PlanoRealDiorama
          mode="vault_swap"
          title="2,750 Dying Cruzeiros → 1 Solid Brazilian Real"
          subtitle="GOLD FX RESERVES STREAM INTO R$ 1.00 AS OLD PAPER COMPRESSES OUT OF CIRCULATION"
          startFrame={-80}
          sweepDurationFrames={220}
          zoomScale={1.06}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <DarkLedgerGrid opacity={0.75} />
          <MotionHold seed={525}>
            <SafeKicker label="CHAPTER 06 · THE 60-DAY INFLATION CLIFF" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 248, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.86)" }}>
                4 MONTHS TO PRINT 940 MILLION BANKNOTES ACROSS 4 COUNTRIES
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 124, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                JULY 1, 1994
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                Watch what happened to monthly inflation the very next morning!
              </div>
            </div>
            <ForensicStamp
              topLabel="NEXT CHAPTER"
              text="THE 60-DAY CLIFF"
              subLabel="47.4% → 1.86%"
              x={1280}
              y={316}
              width={540}
              startFrame={8}
              rotationDeg={-3}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
