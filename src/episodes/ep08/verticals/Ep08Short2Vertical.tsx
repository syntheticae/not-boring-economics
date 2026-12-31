import React from "react";
import { AbsoluteFill, Sequence, spring, useCurrentFrame, useVideoConfig } from "remotion";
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

const CLIP = getEp08Vertical("short2");
const B1 = getVBeat(CLIP, "hook_chart"); // 0..232
const B2 = getVBeat(CLIP, "five_giants"); // 232..721
const B3 = getVBeat(CLIP, "railroad_shift"); // 721..838
const B4 = getVBeat(CLIP, "kicker"); // 838..960

const S1 = sliceVSubShots(B1, 110); // [78, 77, 77]
const S2 = sliceVSubShots(B2, 110); // [98, 98, 98, 98, 97]
const S3 = sliceVSubShots(B3, 110); // [59, 58]
const S4 = sliceVSubShots(B4, 110); // [61, 61]

/** Exact sum of B-roll frames: 78 + 77 + 106 + 59 + 61 = 381f (39.7% of 960f). */
export const brollDurationFrames = 381;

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
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 110, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.04, marginTop: 24 }}>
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

export const Ep08Short2Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.22, durationFrames: 26 },
    { frame: B2.startFrame + S2[0].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[3].startFrame + 8, src: "audio/sfx/seismic_impact.wav", volume: 0.34, durationFrames: 20 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.32, durationFrames: 18 },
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
        silenceDips={[{ startFrame: 700, endFrame: 716, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: hook_chart (0..232) */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep08/broll/broll_10_glass_skyline.mp4"
          kicker="2026 SEC EDGAR RATIO"
          headline="AI BROKE TECH"
          markerSub="One number proves it."
          durationFrames={S1[0].durationFrames}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <InkSlab
          eyebrow="THE KILLER METRIC"
          title="CAPEX ÷ OCF"
          sub="How much cash goes straight to steel?"
          rows={[
            { label: "Apple (Asset-Light)", value: "6.2%" },
            { label: "Amazon (AI Furnace)", value: "127.9%", accent: true },
          ]}
          footer="2026 SEC EDGAR FILINGS (5 GIANTS)"
          seed={31}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep08/broll/broll_02_smartphone_user.mp4"
          kicker="APPLE · FY26 10-K"
          headline="JUST 6.2%"
          markerSub="Still buying back $86.4B in stock."
          durationFrames={S1[2].durationFrames}
        />
      </Sequence>

      {/* Beat 2: five_giants (232..721, 489f = 98 + 106 + 88 + 100 + 97) */}
      <Sequence from={B2.startFrame} durationInFrames={98}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <VerticalStatCard
            kicker="APPLE FY26 · LAST SURVIVOR"
            bigNumber="6.2%"
            unitLabel="$9B CapEx on $145.1B operating cash"
            subNote="+$136.1B FCF · $86.4B buybacks"
            tickerText="APPLE 6.2% · ASSET-LIGHT SURVIVOR · "
            durationFrames={98}
          />
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={B2.startFrame + 98} durationInFrames={106}>
        <VerticalFullBleedBroll
          src="media/ep08/broll/broll_04_silicon_cpu.mp4"
          brightness={1.38}
          kicker="AI HYPERSCALER SURGE"
          headline="INTO THE RED"
          markerSub="CapEx swallowed Silicon Valley's cash."
          durationFrames={106}
        />
      </Sequence>
      <Sequence from={B2.startFrame + 204} durationInFrames={88}>
        <InkSlab
          eyebrow="MSFT & META CLIMBING"
          title="63% → 86%"
          sub="Meta cut stock buybacks straight to $0."
          rows={[
            { label: "Microsoft (FY26)", value: "63.4%" },
            { label: "Meta (9M26 · $0 buybk)", value: "85.7%", accent: true },
          ]}
          footer="MSFT FY26 10-K · META Q3 2026 10-Q"
          seed={34}
        />
      </Sequence>
      <Sequence from={B2.startFrame + 292} durationInFrames={100}>
        <CrimsonSlab
          eyebrow="ALPHABET & AMAZON · 9M 2026"
          title="104% & 128%"
          sub="Both flipped cash-negative in 2026."
          rows={[
            { label: "Alphabet (FCF -$4.8B)", value: "103.8%", accent: true },
            { label: "Amazon (FCF -$46.9B)", value: "127.9%", accent: true },
          ]}
          footer="GOOGL & AMZN Q3 2026 FORM 10-QS"
          seed={36}
        />
      </Sequence>
      <Sequence from={B2.startFrame + 392} durationInFrames={B2.durationFrames - 392}>
        <GraphPaperDesk>
          <div style={{ position: "absolute", left: SAFE_9X16.left + 32, top: 340, width: SAFE_9X16.width - 64 }}>
            <div style={{ backgroundColor: NBE_COLORS.receipt, border: `3px solid ${NBE_COLORS.ink}`, borderTop: `10px solid ${NBE_COLORS.red}`, padding: "26px 28px", boxShadow: "0 20px 38px rgba(17,17,17,0.14)" }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, letterSpacing: 1.8, color: NBE_COLORS.red, marginBottom: 18 }}>
                CAPEX % OF OPERATING CASH FLOW
              </div>
              {[
                { name: "Apple", pct: "6.2%", w: 6, red: false },
                { name: "Microsoft", pct: "63.4%", w: 50, red: false },
                { name: "Meta", pct: "85.7%", w: 67, red: false },
                { name: "Alphabet", pct: "103.8%", w: 81, red: true },
                { name: "Amazon", pct: "127.9%", w: 100, red: true },
              ].map((r) => (
                <div key={r.name} style={{ marginBottom: 16 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 800, color: r.red ? NBE_COLORS.red : NBE_COLORS.ink }}>
                    <span>{r.name}</span>
                    <span>{r.pct}</span>
                  </div>
                  <div style={{ height: 22, backgroundColor: "rgba(17,17,17,0.08)", marginTop: 6 }}>
                    <div style={{ width: `${r.w}%`, height: "100%", backgroundColor: r.red ? NBE_COLORS.red : NBE_COLORS.ink }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <ForensicStamp
            topLabel="2026 REALITY"
            text="OVER 100%"
            subLabel="Cash-negative hyperscalers"
            x={160}
            y={990}
            width={640}
            startFrame={10}
            rotationDeg={-2}
          />
        </GraphPaperDesk>
      </Sequence>

      {/* Beat 3: railroad_shift (721..838) */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep08/broll/broll_12_power_grid.mp4"
          kicker="THE NEW BUSINESS MODEL"
          headline="RAILROAD TECH"
          markerSub="Power grids, steel & century bonds."
          durationFrames={S3[0].durationFrames}
        />
      </Sequence>
      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <InkSlab
            eyebrow="25 YEARS INVERTED"
            title="LIKE UTILITIES"
            sub="Heavy assets replaced light software."
            rows={[
              { label: "Buybacks Halted", value: "3 of 5 Giants", accent: true },
              { label: "New Financing", value: "100-Yr Bonds" },
            ]}
            footer="SEC EDGAR · 2026 FILINGS"
            seed={39}
          />
        </BeatTransitionWrap>
      </Sequence>

      {/* Beat 4: kicker (838..960) */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep08/broll/broll_08_audit_desk.mp4"
          kicker="ACCOUNTING EDUCATION ONLY"
          headline="ZERO ADVICE"
          markerSub="Primary SEC filings only."
          durationFrames={S4[0].durationFrames}
        />
      </Sequence>
      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <CrimsonSlab
          eyebrow="FOLLOW FOR MORE AUDITS"
          title="NOT BORING ECON"
          sub="Accounting education · Never advice"
          rows={[
            { label: "Apple CapEx/OCF", value: "6.2%" },
            { label: "Alphabet / Amazon", value: "104% / 128%", accent: true },
          ]}
          footer="ALL 5 FILINGS ON SEC EDGAR"
          seed={41}
        />
      </Sequence>

      <VerticalProgressBar totalFrames={CLIP.durationFrames} label="NBE EP08 · BIG TECH RATIO" />
      <VerticalCaptionBand words={CLIP.words} />
    </AbsoluteFill>
  );
};
