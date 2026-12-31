import React from "react";
import { AbsoluteFill, Sequence, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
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
import { antiFreezeMotion, DarkLedgerGrid, VerticalEvidenceStrip } from "../components/ep10Ui";
import { buildVerticalSfx, getEp10Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp10Vertical("short2");
const B1 = getVBeat(CLIP, "hook_coupon"); // 0..162
const B2 = getVBeat(CLIP, "cash_baseline"); // 162..428
const B3 = getVBeat(CLIP, "hangzhou_data"); // 428..766
const B4 = getVBeat(CLIP, "kicker"); // 766..989

const S1 = sliceVSubShots(B1, 110); // [81, 81]
const S2 = sliceVSubShots(B2, 110); // [89, 89, 88]
const S3 = sliceVSubShots(B3, 110); // [85, 85, 84, 84]
const S4 = sliceVSubShots(B4, 110); // [75, 74, 74]

/** Exact sum of B-roll frames: 81 + 89 + 85 + 84 + 74 = 413f (41.8% of 989f). */
export const brollDurationFrames = 413;

const InkSlab: React.FC<{
  eyebrow: string;
  title: string;
  sub: string;
  rows: Array<{ label: string; value: string; accent?: boolean }>;
  footer: string;
  sourceRight?: string;
  seed?: number;
}> = ({ eyebrow, title, sub, rows, footer, sourceRight = "2020 DATA", seed = 21 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame, fps, config: { damping: 14, stiffness: 200, mass: 0.78 } });
  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink, overflow: "hidden" }}>
      <DarkLedgerGrid />
      <div
        style={{
          position: "absolute",
          left: SAFE_9X16.left + 36,
          top: 400,
          width: SAFE_9X16.width - 72,
          transform: `${antiFreezeMotion(frame, seed)} translateY(${((1 - p) * 30).toFixed(1)}px)`,
        }}
      >
        <div style={{ display: "inline-block", backgroundColor: NBE_COLORS.red, color: "#FFFFFF", fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, letterSpacing: 2, padding: "8px 18px" }}>
          {eyebrow}
        </div>
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 102, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.04, marginTop: 22 }}>
          <RedPenWrap mode="underline" startFrame={8} padX={6} padY={14} color={NBE_COLORS.red}>
            <span style={{ display: "inline-block", paddingBottom: 10 }}>{title}</span>
          </RedPenWrap>
        </div>
        <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 46, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 20 }}>
          {sub}
        </div>
        <VerticalEvidenceStrip tag={eyebrow} sourceRight={sourceRight} rows={rows} footer={footer} />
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
  sourceRight?: string;
  seed?: number;
}> = ({ eyebrow, title, sub, rows, footer, sourceRight = "2020 DATA", seed = 22 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame, fps, config: { damping: 14, stiffness: 205, mass: 0.78 } });
  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red, overflow: "hidden" }}>
      <DarkLedgerGrid opacity={0.75} />
      <div
        style={{
          position: "absolute",
          left: SAFE_9X16.left + 36,
          top: 408,
          width: SAFE_9X16.width - 72,
          transform: `${antiFreezeMotion(frame, seed)} translateY(${((1 - p) * 28).toFixed(1)}px)`,
        }}
      >
        <div style={{ display: "inline-block", backgroundColor: NBE_COLORS.ink, color: "#FFFFFF", fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, letterSpacing: 2, padding: "8px 18px" }}>
          {eyebrow}
        </div>
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 106, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.96, marginTop: 22 }}>
          {title}
        </div>
        <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 46, fontWeight: 700, color: "#FFFFFF", marginTop: 20 }}>
          {sub}
        </div>
        <VerticalEvidenceStrip tag={eyebrow} sourceRight={sourceRight} rows={rows} footer={footer} />
      </div>
    </AbsoluteFill>
  );
};

export const Ep10Short2Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.22, durationFrames: 30 },
    { frame: B2.startFrame + S2[0].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[2].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.32, durationFrames: 18 },
    { frame: B4.startFrame + 6, src: "audio/sfx/seismic_impact.wav", volume: 0.32, durationFrames: 20 },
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
        silenceDips={[{ startFrame: 736, endFrame: 754, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: hook_coupon (0..162) — B-roll -> Ink */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep10/broll/broll_10_mobile_voucher.mp4"
          kicker="2020 STIMULUS SHOWDOWN"
          headline=">7-TO-1 UPSET"
          markerSub="Tiny expiring coupons crushed cash checks."
          durationFrames={S1[0].durationFrames}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <InkSlab
          eyebrow="EMPIRICAL POLICY DATA"
          title="EXPIRY WINS"
          sub="Same goal — radically different spending."
          sourceRight="2020 × 2023"
          rows={[
            { label: "U.S. CARES Cash", value: "~0.4× SPEND" },
            { label: "Hangzhou Vouchers", value: "3.4–5.8×", accent: true },
          ]}
          footer="U. CHICAGO BFI (2023) × COIBION ET AL. (2020)"
          seed={23}
        />
      </Sequence>

      {/* Beat 2: cash_baseline (162..428) — Crimson -> B-roll -> Stat */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <CrimsonSlab
            eyebrow="U.S. CARES ACT · 2020"
            title="CASH CHECKS"
            sub="Non-expiring transfers mostly sat still."
            sourceRight="2020 SURVEY"
            rows={[
              { label: "Immediate Spending", value: "~40%" },
              { label: "Saved / Paid Debt", value: "~60%", accent: true },
            ]}
            footer="COIBION, GORODNICHENKO & WEBER (2020)"
            seed={24}
          />
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep10/broll/broll_02_hundred_bills.mp4"
          kicker="ZERO EXPIRATION CLOCK"
          headline="60% SAVED"
          markerSub="Most cash went straight to savings or debt."
          durationFrames={S2[1].durationFrames}
        />
      </Sequence>
      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <VerticalStatCard
          kicker="U.S. CARES ACT BASELINE"
          bigNumber="~40%"
          unitLabel="Went to immediate consumer spending"
          subNote="60% saved or used to pay down household debt"
          tickerText="CARES ACT 2020 · ~40% SPENT · ~60% SAVED/DEBT · "
          durationFrames={S2[2].durationFrames}
        />
      </Sequence>

      {/* Beat 3: hangzhou_data (428..766) — B-roll -> Ink -> Paper Stat -> B-roll */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep10/broll/broll_10_mobile_voucher.mp4"
          startFrom={26}
          kicker="HANGZHOU DIGITAL VOUCHERS · 2020"
          headline="USE OR LOSE IT"
          markerSub="Short-window digital coupons on phones."
          durationFrames={S3[0].durationFrames}
        />
      </Sequence>
      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <InkSlab
          eyebrow="U. CHICAGO × PEKING U."
          title=">1M USERS"
          sub="Large-scale real-world empirical study."
          sourceRight="2020 · AEJ"
          rows={[
            { label: "Subsidy Unit", value: "¥1 VOUCHER" },
            { label: "Extra Spending", value: "¥3.4–¥5.8", accent: true },
          ]}
          footer="AEJ: MACROECONOMICS (2023) · NBER w32376"
          seed={26}
        />
      </Sequence>
      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <VerticalStatCard
            kicker="HANGZHOU EXPIRING COUPONS"
            bigNumber="3.4–5.8×"
            unitLabel="Extra yuan spent per ¥1 of expiring subsidy"
            subNote="Multi-city NBER w32376 replication: 3.1–3.3×"
            tickerText="HANGZHOU >1M USERS · ¥3.4–¥5.8 PER ¥1 · NBER w32376 · "
            durationFrames={S3[2].durationFrames}
          />
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep10/broll/broll_12_small_bills_wallet.mp4"
          kicker="SUPERCHARGED VELOCITY"
          headline="7×+ PUNCH"
          markerSub="Without putting a rot tax on paychecks."
          durationFrames={S3[3].durationFrames}
        />
      </Sequence>

      {/* Beat 4: kicker (766..989) — Crimson -> B-roll -> Ink */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <CrimsonSlab
          eyebrow="THE MODERN RULE"
          title="SPLIT THE TOOLS"
          sub="Durable wages. Expiring crisis stimulus."
          sourceRight="POLICY RULE"
          rows={[
            { label: "Expiring All Money", value: "WRECKS SAVINGS" },
            { label: "Expiring Stimulus", value: "BOOSTS VELOCITY", accent: true },
          ]}
          footer="ECONOMIC HISTORY ONLY · NEVER FINANCIAL ADVICE"
          seed={28}
        />
      </Sequence>
      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep10/broll/broll_11_euro_cash.mp4"
          kicker="KEEP PAYCHECKS DURABLE"
          headline="TARGET CRISIS"
          markerSub="Expiring vouchers work without hurting savers."
          durationFrames={S4[1].durationFrames}
        />
      </Sequence>
      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <InkSlab
          eyebrow="NOT BORING ECONOMICS"
          title="WITH RECEIPTS"
          sub="Economic history only — never financial advice."
          sourceRight="TRACK 3"
          rows={[
            { label: "Data Track", value: "EMPIRICAL" },
            { label: "Full Breakdown", value: "EPISODE 10", accent: true },
          ]}
          footer="FOLLOW FOR REAL MACROECONOMICS"
          seed={29}
        />
      </Sequence>

      <VerticalProgressBar totalFrames={CLIP.durationFrames} />
      <VerticalCaptionBand words={CLIP.words} />
    </AbsoluteFill>
  );
};
