import React from "react";
import { AbsoluteFill, Sequence, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerDonutChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import {
  SAFE_9X16,
  VerticalCaptionBand,
  VerticalFullBleedBroll,
  VerticalProgressBar,
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { antiFreezeMotion, DarkLedgerGrid, VerticalEvidenceStrip } from "../components/ep07Ui";
import { buildVerticalSfx, getEp07Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp07Vertical("short2");
const B1 = getVBeat(CLIP, "hook_myth"); // 0..188
const B2 = getVBeat(CLIP, "real_bill"); // 188..593
const B3 = getVBeat(CLIP, "banner_twist"); // 593..805
const B4 = getVBeat(CLIP, "kicker"); // 805..963

const S1 = sliceVSubShots(B1, 110); // [94, 94]
const S2 = sliceVSubShots(B2, 110); // [102, 101, 101, 101]
const S3 = sliceVSubShots(B3, 110); // [106, 106]
const S4 = sliceVSubShots(B4, 110); // [79, 79]

/** Exact sum of B-roll frames: 94 + 101 + 101 + 106 = 402f (41.7% of 963f). */
export const brollDurationFrames = 402;

const SolidSlab: React.FC<{
  bg: string;
  eyebrow: string;
  big: string;
  sub: string;
  rows: Array<{ label: string; value: string; accent?: boolean }>;
  footer: string;
  seed?: number;
}> = ({
  bg,
  eyebrow,
  big,
  sub,
  rows,
  footer,
  seed = 31,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame, fps, config: { damping: 14, stiffness: 205, mass: 0.78 } });
  return (
    <AbsoluteFill style={{ backgroundColor: bg, overflow: "hidden" }}>
      <DarkLedgerGrid opacity={0.85} />
      <div
        style={{
          position: "absolute",
          left: SAFE_9X16.left + 38,
          top: 420,
          width: SAFE_9X16.width - 76,
          transform: `${antiFreezeMotion(frame, seed)} translateY(${((1 - p) * 26).toFixed(1)}px)`,
        }}
      >
        <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, color: "#FFFFFF", letterSpacing: 2 }}>
          {eyebrow}
        </div>
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 94, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.95, marginTop: 22 }}>
          {big}
        </div>
        <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 46, fontWeight: 700, color: "#FFFFFF", marginTop: 20 }}>
          {sub}
        </div>
        <VerticalEvidenceStrip tag={eyebrow} rows={rows} footer={footer} />
      </div>
    </AbsoluteFill>
  );
};

const BannerPaperCard: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <GraphPaperDesk>
      <div
        style={{
          position: "absolute",
          left: SAFE_9X16.left + 38,
          top: 400,
          width: SAFE_9X16.width - 76,
          backgroundColor: NBE_COLORS.receipt,
          border: `4px solid ${NBE_COLORS.ink}`,
          borderTop: `12px solid ${NBE_COLORS.red}`,
          padding: "36px 38px",
          boxShadow: "0 24px 48px rgba(17,17,17,0.18)",
          transform: antiFreezeMotion(frame, 37),
        }}
      >
        <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, fontWeight: 700, color: NBE_COLORS.red, letterSpacing: 1.8 }}>
          1976 PUB BANNER · BoE ARCHIVE
        </div>
        <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 58, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.15, marginTop: 24 }}>
          “When the banks start serving booze,{" "}
          <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
            we will start cashing cheques.”
          </RedPenWrap>
        </div>
      </div>
    </GraphPaperDesk>
  );
};

export const Ep07Short2Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: B2.startFrame + S2[0].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.32, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 6, src: "audio/sfx/seismic_impact.wav", volume: 0.34, durationFrames: 20 },
    { frame: B3.startFrame + S3[1].startFrame + 6, src: "audio/sfx/sfx_card_slap.wav", volume: 0.34, durationFrames: 18 },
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
        silenceDips={[{ startFrame: 775, endFrame: 792, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: hook_myth (0..188) */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep07/broll/broll_09_construction_worker.mp4"
          kicker="MYTH CHECK · 1970"
          headline="NOT FREE"
          markerSub="The real Central Bank bill."
          durationFrames={S1[0].durationFrames}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <SolidSlab bg={NBE_COLORS.red} eyebrow="REAL ARCHIVES" big="HIDDEN COST" sub="Pub banking drained real hours." rows={[{ label: "Firms diverting staff", value: "60%", accent: true }, { label: "Builder cash chase", value: "3 days/wk" }]} footer="CENTRAL BANK OF IRELAND (1971)" seed={33} />
      </Sequence>

      {/* Beat 2: real_bill (188..593) */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <MarkerDonutChart
              title="Firms Diverting Staff"
              subtitle="Central Bank of Ireland (1971)"
              slices={[
                { label: "Diverted", value: 60, displayValue: "60%", isRed: true },
                { label: "Unchanged", value: 40, displayValue: "40%" },
              ]}
              centerLabel="60%"
              centerSub="SURVEYED"
              x={108}
              y={370}
              width={864}
              height={680}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep07/broll/broll_10_cargo_port.mp4"
          kicker="STOCK MARKET"
          headline="-1/3 VOLUME"
          markerSub="Equity trading plunged."
          durationFrames={S2[1].durationFrames}
        />
      </Sequence>
      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <SolidSlab bg={NBE_COLORS.ink} eyebrow="POST-STRIKE AUDIT" big="750 FRAUD CASES" sub="Land deeds trapped inside vaults." rows={[{ label: "Police fraud probes", value: "~750 cases", accent: true }, { label: "Stock trading vol.", value: "-33%" }]} footer="BANK OF ENGLAND ARCHIVE · CBI (1971)" seed={35} />
      </Sequence>
      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep07/broll/broll_11_signing_key.mp4"
          kicker="STALLED DEALS"
          headline="LOCKED DEEDS"
          markerSub="Property waited on vaults."
          durationFrames={S2[3].durationFrames}
        />
      </Sequence>

      {/* Beat 3: banner_twist (593..805) */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep07/broll/broll_04_pour_beer.mp4"
          startFrom={30}
          brightness={1.2}
          kicker="1976 STRIKE"
          headline="PUBS SAID NO"
          markerSub="One owner hung a blunt sign."
          durationFrames={S3[0].durationFrames}
        />
      </Sequence>
      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BannerPaperCard />
      </Sequence>

      {/* Beat 4: kicker (805..963) */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <SolidSlab bg={NBE_COLORS.ink} eyebrow="HISTORICAL EDUCATION ONLY" big="TRUST = MONEY" sub="Not financial advice." rows={[{ label: "1970 Ireland", value: "Liquidity pause" }, { label: "2015 Greece", value: "Solvency panic", accent: true }]} footer="TRACK 2 ARCHIVE · EDUCATIONAL ONLY" seed={39} />
      </Sequence>
      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <SolidSlab bg={NBE_COLORS.red} eyebrow="WATCH FULL BREAKDOWN" big="EP07 ON CHANNEL" sub="Ireland 1970 forensic audit." rows={[{ label: "Full documentary", value: "9m 30s", accent: true }, { label: "Primary track", value: "CBI · BoE · OECD" }]} footer="NOT BORING ECONOMICS · EP07" seed={41} />
      </Sequence>

      <VerticalProgressBar totalFrames={CLIP.durationFrames} label="NBE SHORT · HIDDEN BILL" />
      <VerticalCaptionBand words={CLIP.words} />
    </AbsoluteFill>
  );
};
