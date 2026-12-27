import React from "react";
import { AbsoluteFill, Sequence, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BrollFloatingStatChartNBE, BrollStickerPopupNBE } from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ForensicMapCanvas } from "../../../components/nbe/ForensicMapCanvas";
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
import { antiFreezeMotion, VerticalEvidenceStrip } from "../components/ep20Ui";
import { buildVerticalBlooms, buildVerticalSfx, getEp20Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp20Vertical("short2");
const B1 = getVBeat(CLIP, "hook"); // 0..232 (232f)
const B2 = getVBeat(CLIP, "spillover_gap"); // 232..784 (552f)
const B3 = getVBeat(CLIP, "regional_crisis"); // 784..1292 (508f)

const S1 = sliceVSubShots(B1, 90); // 3 shots: [78, 77, 77]
const S2 = sliceVSubShots(B2, 95); // 6 shots: [92, 92, 92, 92, 92, 92]
const S3 = sliceVSubShots(B3, 96); // 6 shots: [85, 85, 85, 85, 84, 84]

/**
 * 6 unique daylight B-roll shots, 0 repeats, <= 3.07s per cut:
 * S1[0](78, broll_12) + S1[2](77, broll_02)
 * + S2[1](92, broll_10) + S2[4](92, broll_05)
 * + S3[0](85, broll_09) + S3[3](85, broll_14) = 509f (39.4% of 1292f).
 */
export const brollDurationFrames = 509;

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

export const Ep20Short2Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.18, durationFrames: 30 },
    { frame: B2.startFrame + S2[2].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 18 },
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

      {/* Beat 1: hook (0..232) — B-roll → Crimson → B-roll */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep20/broll/broll_12.mp4"
          kicker="SYSTEMIC SPILLOVER · 2018–2023"
          headline="RISK NEXT DOOR"
          markerSub="How punishing Wells Fargo shook smaller regional banks!"
          durationFrames={S1[0].durationFrames}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep20/deposit_stack_cutout.png"
            label="FOLLOW THE CASH"
            sublabel="2.2% U.S. gap!"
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
          eyebrow="RUAN & VIJ (OCT 2024)"
          title="CASH MIGRATES"
          sub="Rejected deposits didn't vanish — they moved next door!"
          sourceRight="FDIC DATA"
          rows={[
            { label: "WFC Asset Cap (2018)", value: "$1.95 TRILLION" },
            { label: "U.S. Deposit Gap (2021)", value: "2.2% OF U.S.", accent: true },
          ]}
          footer="WHERE DID ALL THAT EXTRA CASH LAND?"
          seed={11}
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep20/broll/broll_02.mp4"
          kicker="2020–2021 STIMULUS FLOOD"
          headline="NO ROOM AT WFC"
          markerSub="Stimulus cash flooded the economy — WFC couldn't hold it."
          durationFrames={S1[2].durationFrames}
        />
      </Sequence>

      {/* Beat 2: spillover_gap (232..784) — Ink Flap → B-roll → Cream Map → Crimson → B-roll → Ink */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <GraphPaperDesk surface="ink" vertical>
          <div style={{ position: "absolute", left: SAFE_9X16.left + 20, top: 374, width: SAFE_9X16.width - 40 }}>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.8, marginBottom: 16 }}>
              EMPIRICAL AUDIT · RUAN &amp; VIJ (2024)
            </div>
            <SplitFlapCounterNBE
              label="WELLS FARGO DEPOSIT DEFICIT BY 2021"
              fromValue="CAP LOCKED"
              toValue="2.2% U.S. GAP"
              flipFrame={12}
              flipDuration={14}
              tone="red"
              width={760}
              fontSize={74}
            />
            <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 40, fontWeight: 700, color: "#FFFFFF", marginTop: 22 }}>
              Equal to 2.2% of every bank deposit in the entire United States!
            </div>
            <VerticalEvidenceStrip
              tag="FDIC BRANCH AUDIT"
              sourceRight="2018–2021"
              rows={[
                { label: "WFC Fed Asset Ceiling", value: "$1.95 TRILLION" },
                { label: "Aggregate U.S. Deposit Gap", value: "2.2% OF U.S.", accent: true },
                { label: "Shed to Nearby Regionals", value: ">$250K UNINSURED", accent: true },
              ]}
              footer="SOURCE: RUAN & VIJ (OCT 2024) · FDIC CALL REPORTS"
            />
          </div>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep20/broll/broll_10.mp4"
          kicker="WEST COAST & CALIFORNIA"
          headline="LOCAL SPILLOVER"
          markerSub="Nearby regional banks absorbed the corporate cash wave."
          durationFrames={S2[1].durationFrames}
        >
          <BrollFloatingStatChartNBE
            title="DEPOSIT TRIAGE AT WFC"
            unitLabel="FDIC LIMIT"
            bars={[
              { label: "Insured Retail (<$250K)", value: 100, displayValue: "KEPT" },
              { label: "Uninsured Corp (>$250K)", value: 78, displayValue: "SHED NEXT DOOR", isRed: true },
            ]}
            position="bottom-left"
            tone="paper"
            vertical
            startFrame={8}
            durationFrames={76}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <ForensicMapCanvas
            surface="cream"
            vertical
            eyebrow="FDIC BRANCH MAP · RUAN & VIJ (2024)"
            title="Uninsured Cash Spilled Across WFC's Backyard"
            center={[-106, 35]}
            scale={690}
            pins={[
              { name: "San Francisco (WFC)", lon: -122.42, lat: 37.77, tag: "$1.95T WALL", isRed: true, revealFrame: 0 },
              { name: "Regional Neighbors", lon: -99.5, lat: 31.8, tag: ">$250K CASH", isRed: true, revealFrame: 0 },
            ]}
            arcs={[
              { from: [-122.42, 37.77], to: [-99.5, 31.8], label: "2.2% UNINSURED FLOW", startFrame: 0, durationFrames: 14 },
            ]}
          />
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <VerticalSlab
          surface="crimson"
          eyebrow="WHO GOT TURNED AWAY"
          title=">$250K CASH"
          sub="WFC protected retail checking — and shed flighty corporate cash!"
          sourceRight="FDIC CAP"
          rows={[
            { label: "Everyday Checking", value: "PROTECTED" },
            { label: "Uninsured Corporate Cash", value: "PUSHED OUT", accent: true },
          ]}
          footer="SMALLER REGIONALS SOAKED UP HOT MONEY"
          seed={23}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep20/broll/broll_05.mp4"
          kicker="NEAR-ZERO RATES (2020–21)"
          headline="FLIGHTY DEPOSITS"
          markerSub="Regional banks took the flood — without heavy mega-bank hedges."
          durationFrames={S2[4].durationFrames}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <VerticalSlab
          surface="ink"
          eyebrow="THEN CAME 2022–2023"
          title="5.5% FED RATES"
          sub="Rapid rate hikes turned free cash into instant flight risk!"
          sourceRight="MARCH 2023"
          rows={[
            { label: "2021 Fed Funds Rate", value: "0.08%" },
            { label: "2023 Peak Fed Rate", value: "5.33%", accent: true },
          ]}
          footer="PROXIMITY TO WFC PREDICTED CRISIS STRESS"
          seed={25}
        />
      </Sequence>

      {/* Beat 3: regional_crisis (784..1292) — B-roll → Ink Map → Crimson Flap → B-roll → Ink → Cream Stamp */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep20/broll/broll_09.mp4"
          kicker="MARCH 2023 REGIONAL STRESS"
          headline="STEEPER RUNS"
          markerSub="Banks closer to WFC suffered sharper deposit outflows."
          durationFrames={S3[0].durationFrames}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <ForensicMapCanvas
            surface="ink"
            vertical
            eyebrow="2023 REGIONAL STRESS · PROXIMITY TEST"
            title="Closer to WFC = Higher Uninsured Flight Risk"
            center={[-108, 35]}
            scale={690}
            pins={[
              { name: "WFC West Coast", lon: -122.42, lat: 37.77, tag: "$1.95T CAP WALL", isRed: false, revealFrame: 0 },
              { name: "Nearby Regionals", lon: -99.5, lat: 31.8, tag: "SHARPER DROPS", isRed: true, revealFrame: 0 },
            ]}
            arcs={[
              { from: [-122.42, 37.77], to: [-99.5, 31.8], label: "2.2% SPILLOVER", startFrame: 0, durationFrames: 12 },
            ]}
          />
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="crimson" vertical>
          <div style={{ position: "absolute", left: SAFE_9X16.left + 20, top: 374, width: SAFE_9X16.width - 40 }}>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 800, color: "#FFFFFF", letterSpacing: 1.8, marginBottom: 16 }}>
              THE REGULATORY WATERBED EFFECT
            </div>
            <SplitFlapCounterNBE
              label="REGIONAL BALANCE-SHEET SHOCK"
              fromValue="2020: FREE CASH"
              toValue="2023: FLIGHT RISK"
              flipFrame={12}
              flipDuration={14}
              tone="paper"
              width={760}
              fontSize={70}
            />
            <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 40, fontWeight: 700, color: "#FFFFFF", marginTop: 22 }}>
              Capping one stress-tested giant shifted hot cash onto smaller books!
            </div>
            <VerticalEvidenceStrip
              tag="MARCH 2023 CRISIS"
              sourceRight="RUAN & VIJ"
              rows={[
                { label: "WFC Proximity Effect", value: "HIGHER UNINSURED", accent: true },
                { label: "Rate-Hike Result", value: "STEEPER OUTFLOWS", accent: true },
              ]}
              footer="REGULATION REROUTED RISK TO NEIGHBORS"
            />
          </div>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep20/broll/broll_14.mp4"
          kicker="UNINTENDED CONSEQUENCE"
          headline="WATERBED EFFECT"
          markerSub="Regulation didn't erase deposits — it rerouted risk next door."
          durationFrames={S3[3].durationFrames}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <VerticalSlab
          surface="ink"
          eyebrow="THE BIG TAKEAWAY"
          title="SYSTEMIC RISK"
          sub="Punishing one giant pushed hot cash straight next door!"
          sourceRight="RUAN & VIJ"
          rows={[
            { label: "WFC Asset Cap", value: "2018–2025" },
            { label: "Regional Exposure", value: "UNINSURED >$250K", accent: true },
          ]}
          footer="WATCH THE FULL 10-MINUTE AUDIT ON NBE"
          seed={34}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <GraphPaperDesk surface="cream" vertical>
          <div style={{ position: "absolute", left: SAFE_9X16.left + 20, top: 380, width: SAFE_9X16.width - 40 }}>
            <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 900, color: NBE_COLORS.ink, lineHeight: 1.04 }}>
              Risk Didn&apos;t Vanish — It Moved Next Door.
            </div>
            <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 42, fontWeight: 700, color: NBE_COLORS.red, marginTop: 22 }}>
              Full Wells Fargo SEC 10-K forensic audit on Not Boring Economics!
            </div>
          </div>
          <ForensicStamp
            topLabel="RUAN & VIJ (2024) · FDIC DATA"
            text="SPILLOVER SHOCK"
            subLabel="2.2% OF U.S. DEPOSITS REROUTED"
            startFrame={6}
            x={SAFE_9X16.left + 90}
            y={740}
            width={620}
            rotationDeg={-5}
            color={NBE_COLORS.red}
          />
        </GraphPaperDesk>
      </Sequence>

      <VerticalProgressBar totalFrames={CLIP.durationFrames} label="NBE · REGIONAL BANK SPILLOVER" />
      <VerticalCaptionBand words={CLIP.words} />
    </AbsoluteFill>
  );
};
