import React from "react";
import { AbsoluteFill, Sequence, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BrollFloatingStatChartNBE, BrollStickerPopupNBE } from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ForensicMapCanvas } from "../../../components/nbe/ForensicMapCanvas";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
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
import { StatelessMintDiorama } from "../components/StatelessMintDiorama";
import { antiFreezeMotion, VerticalEvidenceStrip } from "../components/ep19Ui";
import { buildVerticalBlooms, buildVerticalSfx, getEp19Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp19Vertical("short2");
const B1 = getVBeat(CLIP, "hook"); // 0..273 (273f)
const B2 = getVBeat(CLIP, "cash_bricks"); // 273..679 (406f)
const B3 = getVBeat(CLIP, "mobile_dollar_ledger"); // 679..1317 (638f)

const S1 = sliceVSubShots(B1, 95); // 3 shots: [91, 91, 91]
const S2 = sliceVSubShots(B2, 85); // 5 shots: [82, 81, 81, 81, 81]
const S3 = sliceVSubShots(B3, 95); // 7 shots: [92, 91, 91, 91, 91, 91, 91]

/**
 * 6 unique daylight B-roll shots, 0 repeats, <= 3.07s per cut:
 * S1[0](91, 12_phone_texting_a) + S1[2](91, 05_sunlit_cash)
 * + S2[1](81, 03_counting_stack) + S2[4](81, 18_london_hub)
 * + S3[0](92, 14_outdoor_mobile) + S3[4](91, 17_pouring_tea) = 527f (40.0% of 1317f).
 */
export const brollDurationFrames = 527;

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

export const Ep19Short2Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.18, durationFrames: 30 },
    { frame: B2.startFrame + S2[2].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 18 },
    { frame: B3.startFrame + S3[2].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.22, durationFrames: 18 },
    { frame: B3.startFrame + S3[6].startFrame + 4, src: "audio/sfx/sub_drop.wav", volume: 0.22, durationFrames: 20 },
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

      {/* Beat 1: hook (0..273) — B-roll -> Ink SplitFlap -> B-roll */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep19/broll/12_phone_texting_a.mp4"
          kicker="CASHLESS ON $20 PHONES"
          headline="15% BANKS"
          markerSub="Yet 73% of Somalia pays digitally on keypad phones!"
          durationFrames={S1[0].durationFrames}
          brightness={1.1}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep19/keypad_phone_cutout.png"
            label="NO BANK NEEDED"
            sublabel="USD on keypad!"
            position="bottom-right"
            vertical
            startFrame={8}
            durationFrames={76}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="ink" vertical>
          <div style={{ position: "absolute", left: SAFE_9X16.left + 20, top: 430, width: SAFE_9X16.width - 40 }}>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.8, marginBottom: 18 }}>
              WORLD BANK LEAPFROG (2018)
            </div>
            <SplitFlapCounterNBE
              label="ADULT FINANCIAL ACCESS"
              fromValue="15% BANK"
              toValue="73% PHONE"
              flipFrame={18}
              flipDuration={14}
              tone="red"
              width={760}
              fontSize={80}
            />
            <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 42, fontWeight: 700, color: "#FFFFFF", marginTop: 28 }}>
              One of the most cashless economies on Earth — without bank branches!
            </div>
          </div>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep19/broll/05_sunlit_cash.mp4"
          kicker="WHY CASH FAILED"
          headline="98% FAKE BILLS"
          markerSub="Each surviving paper shilling was worth just 3 cents."
          durationFrames={S1[2].durationFrames}
        />
      </Sequence>

      {/* Beat 2: cash_bricks (273..679) — Crimson -> B-roll -> Cream Map -> Ink -> B-roll */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <VerticalSlab
          surface="crimson"
          eyebrow="THE $100 RENT HEADACHE"
          title="3,000 NOTES"
          sub="Paying $100 meant hauling a twine-tied brick!"
          sourceRight="LUTHER 2015"
          rows={[
            { label: "Value per 1,000 SOS", value: "~$0.03" },
            { label: "Bills for $100 Invoice", value: "~3,000 BILLS", accent: true },
          ]}
          footer="PAINFUL PAPER SPARKED THE MOBILE LEAPFROG"
          seed={40}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep19/broll/03_counting_stack.mp4"
          kicker="DAILY FRICTION"
          headline="CASH BRICKS"
          markerSub="Hauling thousands of tattered bills across town."
          durationFrames={S2[1].durationFrames}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep19/cash_brick_cutout.png"
            label="3,000 BILLS"
            sublabel="Just to pay $100!"
            position="bottom-right"
            vertical
            startFrame={8}
            durationFrames={68}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <ForensicMapCanvas
            surface="ink"
            vertical
            eyebrow="HAWALA USD CORRIDORS"
            title="$1.7B/Yr Diaspora USD Seeded Phones"
            center={[20, 22]}
            scale={240}
            pins={[
              { name: "LONDON", lon: -0.1, lat: 51.5, revealFrame: 4 },
              { name: "DUBAI", lon: 55.3, lat: 25.2, revealFrame: 10 },
              { name: "MOGADISHU", lon: 45.3, lat: 2.0, tag: "$1.7B/YR", isRed: true, revealFrame: 14 },
            ]}
            arcs={[
              { from: [-0.1, 51.5], to: [45.3, 2.0], label: "LONDON", startFrame: 8, durationFrames: 28 },
              { from: [55.3, 25.2], to: [45.3, 2.0], label: "DUBAI", startFrame: 16, durationFrames: 24 },
            ]}
          />
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <VerticalSlab
          surface="ink"
          eyebrow="PRIVATE TELECOM VAULTS"
          title="ZAAD & EVC+"
          sub="Carriers built USD wallets right on basic cell signals!"
          sourceRight="2009–2011"
          rows={[
            { label: "Telesom Zaad (Somaliland)", value: "2009" },
            { label: "Hormuud EVC Plus", value: "2011", accent: true },
          ]}
          footer="NO SMARTPHONE OR BANK BRANCH REQUIRED"
          seed={43}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep19/broll/18_london_hub.mp4"
          kicker="DIASPORA REMITTANCES"
          headline="$1.7B / YEAR"
          markerSub="Global hawala corridors kept local dollar wallets funded."
          durationFrames={S2[4].durationFrames}
        />
      </Sequence>

      {/* Beat 3: mobile_dollar_ledger (679..1317) — B-roll -> Cream Chart -> 3D Diorama -> Crimson -> B-roll -> Ink -> Cream Stamp */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep19/broll/14_outdoor_mobile.mp4"
          kicker="WORLD BANK (2018) LEDGER"
          headline="155M TX / MO"
          markerSub="$2.7 billion moving across keypad phones every month!"
          durationFrames={S3[0].durationFrames}
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="WORLD BANK SURVEY (2018)"
            unitLabel="% ADULTS"
            bars={[
              { label: "Traditional Bank", value: 15, displayValue: "15%" },
              { label: "Phone Savings", value: 63, displayValue: "63%" },
              { label: "Mobile Money Users", value: 73, displayValue: "73%", isRed: true },
            ]}
            position="bottom-left"
            tone="paper"
            vertical
            startFrame={8}
            durationFrames={76}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="cream" vertical>
          <MarkerChart
            title="Mobile Money Beat Banks 5-to-1"
            subtitle="WORLD BANK SOMALIA ECONOMIC UPDATE (2018)"
            data={[
              { label: "Rural Bank", value: 5, displayValue: "5%" },
              { label: "All Banks", value: 15, displayValue: "15%" },
              { label: "Mobile 2018", value: 73, displayValue: "73%", isRed: true },
              { label: "Urban", value: 83, displayValue: "83%", isRed: true },
            ]}
            startFrame={-24}
            x={SAFE_9X16.left}
            y={360}
            width={SAFE_9X16.width}
            height={780}
          />
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <StatelessMintDiorama
            width={1080}
            height={1920}
            mode="mobile_vault"
            title="KEYPAD MOBILE DOLLAR VAULT"
            subtitle="73% ADULTS · 155M TX/MO · $2.7B/MO"
            startFrame={0}
            sweepDurationFrames={S3[2].durationFrames}
            showCallouts={false}
          />
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <VerticalSlab
          surface="crimson"
          eyebrow="PHONES AS SAVINGS VAULTS"
          title="63% SAVE DIGITAL"
          sub="Instead of cashing out, people store savings on phones!"
          sourceRight="WORLD BANK"
          rows={[
            { label: "Monthly Transfers", value: "155 MILLION" },
            { label: "Monthly USD Volume", value: "$2.7 BILLION", accent: true },
            { label: "Keep Savings on Phone", value: "63% USERS", accent: true },
          ]}
          footer="92% USER SATISFACTION ACROSS CITIES & TOWNS"
          seed={53}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep19/broll/17_pouring_tea.mp4"
          kicker="EVERYDAY MICRO-PAYMENTS"
          headline="25¢ TEA IN USD"
          markerSub="Even morning tea moved digitally on a basic keypad."
          durationFrames={S3[4].durationFrames}
          brightness={1.08}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <VerticalSlab
          surface="ink"
          eyebrow="APRIL – MAY 2026"
          title="PAPER CRUMBLED"
          sub="35-year-old notes shredded — phones had already won!"
          sourceRight="GUARDIAN 2026"
          rows={[
            { label: "Fresh Official Reprints", value: "0 (1991–2026)" },
            { label: "Digital Dollar Rails", value: "REPLACED MINT", accent: true },
          ]}
          footer="FULL 10-MINUTE FORENSIC BREAKDOWN ON CHANNEL"
          seed={55}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <GraphPaperDesk surface="cream" vertical>
          <div style={{ position: "absolute", left: SAFE_9X16.left + 20, top: 380, width: SAFE_9X16.width - 40 }}>
            <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 900, color: NBE_COLORS.ink, lineHeight: 1.04 }}>
              Phone Dollars Replaced the Mint.
            </div>
            <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 42, fontWeight: 700, color: NBE_COLORS.red, marginTop: 22 }}>
              Watch the full 35-year Somalia forensic audit!
            </div>
          </div>
          <ForensicStamp
            topLabel="WORLD BANK (2018) · GUARDIAN (2026)"
            text="73% MOBILE $"
            subLabel="155M TRANSFERS · $2.7B / MONTH"
            startFrame={6}
            x={SAFE_9X16.left + 90}
            y={740}
            width={620}
            rotationDeg={-5}
            color={NBE_COLORS.red}
          />
        </GraphPaperDesk>
      </Sequence>

      <VerticalProgressBar totalFrames={CLIP.durationFrames} label="NBE · MOBILE DOLLAR LEAP" />
      <VerticalCaptionBand words={CLIP.words} />
    </AbsoluteFill>
  );
};
