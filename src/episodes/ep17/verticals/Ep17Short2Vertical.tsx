import React from "react";
import { AbsoluteFill, Sequence, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PriceTagFlipCompare } from "../../../components/nbe/PriceTagFlipCompare";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import {
  SAFE_9X16,
  VerticalCaptionBand,
  VerticalFullBleedBroll,
  VerticalProgressBar,
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { ToastCounterDiorama } from "../components/ToastCounterDiorama";
import { antiFreezeMotion, DarkLedgerGrid, VerticalEvidenceStrip } from "../components/ep17Ui";
import { buildVerticalSfx, getEp17Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp17Vertical("short2");
const B1 = getVBeat(CLIP, "hook"); // 0..339 (339f)
const B2 = getVBeat(CLIP, "wage_shift"); // 339..792 (453f)
const B3 = getVBeat(CLIP, "loan_siphon"); // 792..1312 (520f)

const S1 = sliceVSubShots(B1, 90); // 4 shots: [85, 85, 85, 84]
const S2 = sliceVSubShots(B2, 95); // 5 shots: [91, 91, 91, 90, 90]
const S3 = sliceVSubShots(B3, 105); // 5 shots: [104, 104, 104, 104, 104]

/**
 * 6 unique daylight B-roll shots, 0 repeats, <= 3.47s per cut:
 * S1[0](85, broll_02_pourover_drip) + S1[2](85, broll_08_bakery_counter)
 * + S2[0](91, broll_04_dual_espresso) + S2[3](90, broll_15_dollar_macro)
 * + S3[0](104, broll_17_laptop_typing) + S3[3](104, broll_12_cash_twenties)
 * = 559f (42.6% of 1312f).
 */
export const brollDurationFrames = 559;

const VerticalSlab: React.FC<{
  bg: "ink" | "red";
  eyebrow: string;
  title: string;
  sub: string;
  sourceRight: string;
  rows: Array<{ label: string; value: string; accent?: boolean }>;
  footer: string;
  seed: number;
}> = ({ bg, eyebrow, title, sub, sourceRight, rows, footer, seed }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame, fps, config: { damping: 14, stiffness: 205, mass: 0.78 } });
  const isRed = bg === "red";
  return (
    <AbsoluteFill style={{ backgroundColor: isRed ? NBE_COLORS.red : NBE_COLORS.ink, overflow: "hidden" }}>
      <DarkLedgerGrid opacity={isRed ? 0.75 : 1} />
      <div
        style={{
          position: "absolute",
          left: SAFE_9X16.left + 32,
          top: 392,
          width: SAFE_9X16.width - 64,
          transform: `${antiFreezeMotion(frame, seed)} translateY(${((1 - p) * 28).toFixed(1)}px)`,
        }}
      >
        <div
          style={{
            display: "inline-block",
            backgroundColor: isRed ? NBE_COLORS.ink : NBE_COLORS.red,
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
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 90, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.0, marginTop: 22 }}>
          <RedPenWrap mode="underline" startFrame={6} padX={6} padY={12} color={isRed ? "#FFFFFF" : NBE_COLORS.red}>
            <span style={{ display: "inline-block", paddingBottom: 8 }}>{title}</span>
          </RedPenWrap>
        </div>
        <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 42, fontWeight: 700, color: "#FFFFFF", marginTop: 20 }}>
          {sub}
        </div>
        <VerticalEvidenceStrip tag={eyebrow} sourceRight={sourceRight} rows={rows} footer={footer} />
      </div>
    </AbsoluteFill>
  );
};

export const Ep17Short2Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.22, durationFrames: 30 },
    { frame: B2.startFrame + S2[2].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[4].startFrame + 6, src: "audio/sfx/sub_drop.wav", volume: 0.3, durationFrames: 20 },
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
        silenceDips={[{ startFrame: 776, endFrame: 792, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: hook (0..339) — B-roll -> Crimson -> B-roll -> Ink */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep17/broll/broll_02_pourover_drip.mp4"
          kicker="ADMIN SETTINGS PUZZLE"
          headline="WHY KEEP 25%?"
          markerSub="Owners control the tablet — why never turn tips off?"
          durationFrames={S1[0].durationFrames}
          brightness={1.08}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <VerticalSlab
          bg="red"
          eyebrow="CARD FEES CLIP TIPS TOO"
          title="2.58% RAIL CUT"
          sub="Cafes pay card processing fees on every digital tip!"
          sourceRight="FY25 10-K"
          rows={[
            { label: "Can Owner Disable Prompt?", value: "YES (1 CLICK)", accent: true },
            { label: "Why Keep It Locked On?", value: "2 INCENTIVES", accent: true },
          ]}
          footer="PAYROLL PSYCHOLOGY + DAILY-SWIPE WORKING CAPITAL"
          seed={21}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep17/broll/broll_08_bakery_counter.mp4"
          kicker="TWO HIDDEN HOOKS"
          headline="MENU + LOANS"
          markerSub="Wall-sign sticker shock meets Note 4 daily-swipe credit."
          durationFrames={S1[2].durationFrames}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <VerticalSlab
          bg="ink"
          eyebrow="INCENTIVE #1 · STICKER SHOCK"
          title="$5 vs. $6.25"
          sub="Printing $6.25 on the wall menu scares commuters away!"
          sourceRight="DRIP PRICING"
          rows={[
            { label: "Wall Menu Board", value: "$5.00 COFFEE" },
            { label: "Swivel Screen (+25%)", value: "+$1.25 TIP", accent: true },
          ]}
          footer="SHIFTS WAGE INFLATION OFF THE WALL SIGN"
          seed={22}
        />
      </Sequence>

      {/* Beat 2: wage_shift (339..792) — B-roll -> Crimson -> Paper Flip -> B-roll -> Ink */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep17/broll/broll_04_dual_espresso.mp4"
          kicker="BARISTA HIRING ADS"
          headline="$24/HR PAY"
          markerSub="Cafes advertise $24/hr with tips — keeping menu prices low!"
          durationFrames={S2[0].durationFrames}
        />
      </Sequence>
      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <VerticalSlab
          bg="red"
          eyebrow="OFF-MENU PAYROLL RAISE"
          title="BUYER PAYS IT"
          sub="Staff gets paid without reprinting the wall menu!"
          sourceRight="U.S. DOL"
          rows={[
            { label: "Federal Tipped Floor", value: "$2.13 / HR" },
            { label: "With 25% Screen Prompts", value: "~$24 / HR", accent: true },
          ]}
          footer="AEJ (2014): HIGHER PRESETS BOOST TIPS >10%"
          seed={23}
        />
      </Sequence>
      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <div style={{ position: "absolute", left: SAFE_9X16.left, top: 344 }}>
              <PriceTagFlipCompare
                compact
                width={SAFE_9X16.width}
                leftTagLabel="WALL MENU SIGN"
                leftItemTitle="ICED COLD BREW"
                leftBaseYear="$5.00"
                leftEndYear="+$0.00"
                leftDelta="$5.00 SIGN"
                leftEquivLine="Keeps foot traffic walking in"
                leftNote="Zero tip prompt on wall board"
                gapRatio="+25%"
                gapLabel="SWIVEL"
                rightTagLabel="CHECKOUT TABLET"
                rightItemTitle="WITH 25% PRESET"
                rightBaseYear="$5.00"
                rightEndYear="+$1.25"
                rightDelta="$6.25 PAID"
                rightEquivLine="Funds $24/hr staff + higher GPV"
                rightNote="25% default tile at register"
                rightFooterNote="Shifts wage hikes off the menu!"
                sourceLabel="ILLUSTRATIVE $5 ORDER · AEJ (2014)"
                startFrame={-14}
                playSfx={false}
              />
            </div>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep17/broll/broll_15_dollar_macro.mp4"
          kicker="INCENTIVE #2 · NOTE 4"
          headline="TOAST CAPITAL"
          markerSub="Inside Note 4 of Toast's Form 10-K sits a lending loop."
          durationFrames={S2[3].durationFrames}
        />
      </Sequence>
      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <VerticalSlab
          bg="ink"
          eyebrow="SEC FORM 10-K NOTE 4"
          title="UP TO $300K"
          sub="Next-day restaurant loans via Toast's Utah bank partner!"
          sourceRight="LIVE GPV"
          rows={[
            { label: "Underwriting Signal", value: "LIVE SWIPES" },
            { label: "Loan Principal Cap", value: "$300,000", accent: true },
          ]}
          footer="NO WAITING WEEKS ON PAPER BANK TAX RETURNS"
          seed={24}
        />
      </Sequence>

      {/* Beat 3: loan_siphon (792..1312) — B-roll -> 3D Diorama -> Crimson -> B-roll -> Ink Stamp */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep17/broll/broll_17_laptop_typing.mp4"
          kicker="REAL-TIME TELEMETRY"
          headline="EVERY LATTE"
          markerSub="The terminal watches dinner rush sales in real time."
          durationFrames={S3[0].durationFrames}
        />
      </Sequence>
      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <ToastCounterDiorama
            mode="daily_loan_skim"
            width={1080}
            height={1920}
            startFrame={0}
            sweepDurationFrames={S3[1].durationFrames}
            showCallouts={false}
          />
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <VerticalSlab
          bg="red"
          eyebrow="AUTOMATIC HOLDBACK"
          title="SKIMS SWIPES"
          sub="Repayment deducts straight off daily card volume!"
          sourceRight="$608M FCF"
          rows={[
            { label: "Slow Tuesday Repayment", value: "SHRINKS AUTO", accent: true },
            { label: "Toast Cash Fortress", value: "$1.99B CASH", accent: true },
          ]}
          footer="COLLECTED BEFORE THE OWNER'S PAYOUT EVER LANDS"
          seed={25}
        />
      </Sequence>
      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep17/broll/broll_12_cash_twenties.mp4"
          kicker="FIRST CUT OF THE TILL"
          headline="$0 BANK DEBT"
          markerSub="+$449M GAAP net profit in just the first 9M of 2026!"
          durationFrames={S3[3].durationFrames}
        />
      </Sequence>
      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <ForensicStamp
            topLabel="NOTE 4 TOAST CAPITAL"
            text="$300K SWIPE LOAN"
            subLabel="Menu math + daily loan skim · Not financial advice"
            x={SAFE_9X16.left + 98}
            y={590}
            width={620}
            startFrame={4}
            rotationDeg={-3}
          />
        </AbsoluteFill>
      </Sequence>

      <VerticalProgressBar totalFrames={CLIP.durationFrames} />
      <VerticalCaptionBand words={CLIP.words} />
    </AbsoluteFill>
  );
};
