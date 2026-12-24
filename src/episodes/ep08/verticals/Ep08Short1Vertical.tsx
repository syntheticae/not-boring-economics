import React from "react";
import { AbsoluteFill, Sequence, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { AlphabetCashDiorama } from "../../../components/nbe/AlphabetCashDiorama";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import {
  SAFE_9X16,
  VerticalCaptionBand,
  VerticalFullBleedBroll,
  VerticalProgressBar,
  VerticalStatCard,
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { antiFreezeMotion, DarkLedgerGrid, VerticalEvidenceStrip } from "../components/ep08Ui";
import { buildVerticalSfx, getEp08Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp08Vertical("short1");
const B1 = getVBeat(CLIP, "hook_waymo"); // 0..144
const B2 = getVBeat(CLIP, "clause_reveal"); // 144..461
const B3 = getVBeat(CLIP, "cash_crunch"); // 461..957
const B4 = getVBeat(CLIP, "close_note"); // 957..1046

const S1 = sliceVSubShots(B1, 110); // [72, 72]
const S2 = sliceVSubShots(B2, 110); // [106, 106, 105]
const S3 = sliceVSubShots(B3, 110); // [100, 99, 99, 99, 99]
const S4 = sliceVSubShots(B4, 110); // [89]

/** Exact sum of B-roll frames: 72 + 106 + 99 + 99 = 376f (35.9% of 1046f). */
export const brollDurationFrames = 376;

const InkSlab: React.FC<{
  eyebrow: string;
  title: string;
  sub: string;
  rows: Array<{ label: string; value: string; accent?: boolean }>;
  footer: string;
  seed?: number;
}> = ({ eyebrow, title, sub, rows, footer, seed = 1 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame, fps, config: { damping: 14, stiffness: 200, mass: 0.78 } });
  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink, overflow: "hidden" }}>
      <DarkLedgerGrid />
      <div style={{ position: "absolute", left: SAFE_9X16.left + 38, top: 410, width: SAFE_9X16.width - 76, transform: `${antiFreezeMotion(frame, seed)} translateY(${((1 - p) * 32).toFixed(1)}px)` }}>
        <div style={{ display: "inline-block", backgroundColor: NBE_COLORS.red, color: "#FFFFFF", fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, letterSpacing: 2, padding: "8px 18px" }}>
          {eyebrow}
        </div>
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 108, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.04, marginTop: 24 }}>
          <RedPenWrap mode="underline" startFrame={8} padX={6} padY={16} color={NBE_COLORS.red}>
            <span style={{ display: "inline-block", paddingBottom: 12 }}>{title}</span>
          </RedPenWrap>
        </div>
        <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 22 }}>
          {sub}
        </div>
        <VerticalEvidenceStrip tag={eyebrow} rows={rows} footer={footer} />
      </div>
    </AbsoluteFill>
  );
};

const CrimsonSlab: React.FC<{
  eyebrow: string;
  title: string;
  sub: string;
  rows: Array<{ label: string; value: string; accent?: boolean }>;
  footer: string;
  seed?: number;
}> = ({ eyebrow, title, sub, rows, footer, seed = 2 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame, fps, config: { damping: 14, stiffness: 205, mass: 0.78 } });
  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red, overflow: "hidden" }}>
      <DarkLedgerGrid opacity={0.75} />
      <div style={{ position: "absolute", left: SAFE_9X16.left + 38, top: 420, width: SAFE_9X16.width - 76, transform: `${antiFreezeMotion(frame, seed)} translateY(${((1 - p) * 28).toFixed(1)}px)` }}>
        <div style={{ display: "inline-block", backgroundColor: NBE_COLORS.ink, color: "#FFFFFF", fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, letterSpacing: 2, padding: "8px 18px" }}>
          {eyebrow}
        </div>
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 110, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 24 }}>
          {title}
        </div>
        <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: "#FFFFFF", marginTop: 22 }}>
          {sub}
        </div>
        <VerticalEvidenceStrip tag={eyebrow} rows={rows} footer={footer} />
      </div>
    </AbsoluteFill>
  );
};

export const Ep08Short1Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.22, durationFrames: 28 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[0].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.32, durationFrames: 18 },
    { frame: B3.startFrame + S3[3].startFrame + 6, src: "audio/sfx/seismic_impact.wav", volume: 0.32, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CLIP.voSrc}
        bgmSrc={CLIP.bgmSrc}
        totalFrames={CLIP.durationFrames}
        bgmIntroVol={0.22}
        bgmUnderVoVol={0.12}
        bgmOutroVol={0.22}
        silenceDips={[{ startFrame: 924, endFrame: 942, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: hook_waymo (0..144) */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep08/broll/broll_08_audit_desk.mp4"
          kicker="OCT 2026 · FORM 10-Q"
          headline="WAYMO'S CLAUSE"
          markerSub="One brutal sentence buried inside."
          durationFrames={S1[0].durationFrames}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <InkSlab
          eyebrow="OCTOBER 2026 CREDIT DEAL"
          title="$5.0B LOAN"
          sub="Floating Term SOFR + 5.25%."
          rows={[
            { label: "Maturity", value: "Oct 2032" },
            { label: "Spread", value: "SOFR + 5.25%", accent: true },
          ]}
          footer="ALPHABET Q3 2026 FORM 10-Q"
          seed={11}
        />
      </Sequence>

      {/* Beat 2: clause_reveal (144..461) */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep08/broll/broll_09_boardroom_audit.mp4"
          kicker="SECURED BY WAYMO ASSETS"
          headline="SOFR + 5.25%"
          markerSub="Private-credit junk spreads."
          durationFrames={S2[0].durationFrames}
        />
      </Sequence>
      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <CrimsonSlab
            eyebrow="VERBATIM 10-Q DISCLOSURE"
            title="NO GUARANTEE"
            sub="Not backed by Alphabet Inc."
            rows={[
              { label: "Parent Co-Sign", value: "REFUSED", accent: true },
              { label: "Other Subsidiaries", value: "ZERO BACKING" },
            ]}
            footer="MD&A LIQUIDITY · OCT 29, 2026"
            seed={14}
          />
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk>
          <div style={{ position: "absolute", left: SAFE_9X16.left + 32, top: 380, width: SAFE_9X16.width - 64 }}>
            <div style={{ backgroundColor: NBE_COLORS.receipt, border: `3px solid ${NBE_COLORS.ink}`, borderTop: `10px solid ${NBE_COLORS.red}`, padding: "28px 30px", boxShadow: "0 20px 38px rgba(17,17,17,0.16)" }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, letterSpacing: 1.8, color: NBE_COLORS.red }}>
                VERBATIM · ALPHABET Q3 2026 10-Q
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 36, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 1.28, marginTop: 18 }}>
                “The obligations under the term loan are{" "}
                <RedPenWrap mode="underline" startFrame={12} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>not guaranteed by Alphabet</span>
                </RedPenWrap>{" "}
                or any of its other subsidiaries.”
              </div>
            </div>
          </div>
          <ForensicStamp
            topLabel="PARENT SUPPORT"
            text="CUT LOOSE"
            subLabel="Even for Google's crown-jewel robotaxi"
            x={160}
            y={940}
            width={640}
            startFrame={18}
            rotationDeg={-2}
          />
        </GraphPaperDesk>
      </Sequence>

      {/* Beat 3: cash_crunch (461..957) */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <VerticalStatCard
            kicker="OTHER BETS · 9M 2026"
            bigNumber="-$5.95B"
            unitLabel="Operating loss on just $1.17B in sales"
            subNote="Losing $5.10 for every $1 of revenue"
            tickerText="OTHER BETS BURN · -$5.95B LOSS · "
            durationFrames={S3[0].durationFrames}
          />
        </BeatTransitionWrap>
      </Sequence>
      {/* 3D Still F3 in 9:16: frame 461 + 100 + 49 = 610 */}
      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk>
          <div style={{ position: "absolute", left: SAFE_9X16.left, top: 345 }}>
            <AlphabetCashDiorama
              mode="furnace_vs_waymo"
              width={816}
              height={620}
              title="AI FURNACE VS. WAYMO (3D)"
              subtitle="Why the parent checkbook closed"
              startFrame={0}
              sweepDurationFrames={S3[1].durationFrames}
              zoomScale={0.62}
              showCallouts={false}
            />
          </div>
          <ForensicStamp
            topLabel="9M 2026 AI CAPEX"
            text="$132 BILLION"
            subLabel="Devoured every dollar of parent cash"
            x={160}
            y={1010}
            width={640}
            startFrame={10}
            rotationDeg={-2}
          />
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep08/broll/broll_01_server_rack.mp4"
          brightness={1.38}
          kicker="PARENT CASH CRUNCH"
          headline="$132B SERVERS"
          markerSub="Zero spare cash for moonshots."
          durationFrames={S3[2].durationFrames}
        />
      </Sequence>
      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <InkSlab
          eyebrow="EVEN GOOGLE HAD TO BORROW"
          title="$85B IN BONDS"
          sub="And froze buybacks straight at $0."
          rows={[
            { label: "9M Net Debt Raised", value: "$85.2B", accent: true },
            { label: "9M Stock Buybacks", value: "$0" },
          ]}
          footer="ALPHABET Q3 2026 FORM 10-Q"
          seed={19}
        />
      </Sequence>
      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep08/broll/broll_11_crane_buildout.mp4"
          kicker="EVERY DOLLAR LOCKED"
          headline="AI COMES FIRST"
          markerSub="Moonshots pay their own rent."
          durationFrames={S3[4].durationFrames}
        />
      </Sequence>

      {/* Beat 4: close_note (957..1046) */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <CrimsonSlab
          eyebrow="REAL SEC FILING FORENSICS"
          title="FOLLOW NBE"
          sub="Accounting education · Not advice"
          rows={[
            { label: "Waymo Term Loan", value: "$5.0B" },
            { label: "Parent Guarantee", value: "NONE", accent: true },
          ]}
          footer="SEC EDGAR · GOOGL Q3 2026 10-Q"
          seed={21}
        />
      </Sequence>

      <VerticalProgressBar totalFrames={CLIP.durationFrames} label="NBE EP08 · WAYMO CLAUSE" />
      <VerticalCaptionBand words={CLIP.words} />
    </AbsoluteFill>
  );
};
