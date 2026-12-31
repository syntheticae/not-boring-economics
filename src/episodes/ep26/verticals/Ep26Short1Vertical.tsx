import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { BrollFloatingStatChartNBE, BrollStickerPopupNBE } from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import {
  CutoutSpecimenStrip,
  SourceBadge,
  VerticalEvidenceStrip,
} from "../../../components/nbe/EpisodeEditorialKit";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { EditorialBarChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import {
  SAFE_9X16,
  VerticalCaptionBand,
  VerticalForensicSlab,
  VerticalFullBleedBroll,
  VerticalProgressBar,
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { FloatYieldLedgerBoard } from "../../../components/nbe/FloatYieldLedgerBoard";
import { buildVerticalBlooms, buildVerticalSfx, getEp26Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp26Vertical("short1");
const B1 = getVBeat(CLIP, "hook"); // 0..296 (296f)
const B2 = getVBeat(CLIP, "balance_sheet_proof"); // 296..764 (468f)
const B3 = getVBeat(CLIP, "fdic_shock"); // 764..1273 (509f)
const B4 = getVBeat(CLIP, "loop_turn"); // 1273..1447 (174f)

const S1 = sliceVSubShots(B1, 100); // [99, 99, 98]
const S2 = sliceVSubShots(B2, 94); // [94, 94, 94, 93, 93]
const S3 = sliceVSubShots(B3, 86); // [85, 85, 85, 85, 85, 84]
const S4 = sliceVSubShots(B4, 88); // [87, 87]

/**
 * 8 unique daylight B-roll shots (exact ep26_tsx_plan short1 allocation, 0 duplicates, <= 3.30s per cut):
 * S1[0](99, broll_03_barista_counter) + S1[2](98, broll_01_latte_pour)
 * + S2[0](94, broll_02_coffee_pour) + S2[2](94, broll_06_phone_hands) + S2[4](93, broll_07_woman_phone_daylight)
 * + S3[0](85, broll_05_espresso_triple) + S3[3](85, broll_04_pourover_brew)
 * + S4[0](87, broll_08_cafe_phone_red)
 * = 735f (50.8% of 1447f).
 */
export const brollDurationFrames = 735;

/** Aligns VerticalEvidenceStrip cleanly inside SAFE_9X16 (x: 72..888) below VerticalProgressBar (top: 300). */
const SafeEvidenceStrip: React.FC<{ badge: string; sourceRight: string }> = ({ badge, sourceRight }) => (
  <div
    style={{
      position: "absolute",
      left: 12,
      top: 0,
      width: SAFE_9X16.width + 120,
      height: 380,
      pointerEvents: "none",
      zIndex: 34,
    }}
  >
    <VerticalEvidenceStrip badge={badge} sourceRight={sourceRight} top={300} />
  </div>
);

export const Ep26Short1Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.18, durationFrames: 26 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: "audio/sfx/sfx_card_slap.wav", volume: 0.2, durationFrames: 16 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
    { frame: B3.startFrame + S3[4].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
    { frame: B3.startFrame + S3[5].startFrame + 8, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 16 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CLIP.voSrc}
        bgmSrc={CLIP.bgmSrc}
        bgmMode="embedded"
        totalFrames={CLIP.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildVerticalBlooms(CLIP.beats)}
        silenceDips={[
          { startFrame: 740, endFrame: 756, fadeFrames: 4 },
          { startFrame: 1251, endFrame: 1266, fadeFrames: 4 },
        ]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: hook (0..296) */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep26/broll/broll_03_barista_counter.mp4"
          kicker="DEPOSIT AUDIT · FY2026 10-K"
          headline="$1.68B AT 0%"
          markerSub="Banks pay dearly — Starbucks gets cash free."
          durationFrames={S1[0].durationFrames}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep26/green_coffee_cup_cutout.png"
            label="0% FLOAT"
            sublabel="$1.68B cash!"
            position="bottom-right"
            stickerSize={152}
            vertical
            startFrame={6}
            durationFrames={82}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-18}
          surface="crimson"
          eyebrow="SBUX FY26 FORM 10-K · NOTE 11"
          title="$1.68B FLOAT"
          sub="Starbucks holds $1.7B of customer cash at 0.00% interest — with zero FDIC!"
          sourceRight="SBUX FY26 10-K"
          rows={[
            { label: "Stored Value & Loyalty Float", value: "$1.68B", accent: true },
            { label: "Interest Paid to You", value: "0.00%" },
            { label: "FDIC Deposit Insurance", value: "NONE ($0)", accent: true },
          ]}
          footer="BALANCE SHEET LINE INCL. NESTLÉ: $1,758.4M"
          bottomCallout={{
            label: "DEPOSIT COST",
            note: "Zero yield · zero bank charter",
            metric: "0.00%",
          }}
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep26/broll/broll_01_latte_pour.mp4"
          kicker="UNINSURED · NONREFUNDABLE"
          headline="ZERO FDIC"
          markerSub="Not a bank account — zero federal protection."
          durationFrames={S1[2].durationFrames}
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep26/vault_wheel_cutout.png"
            label="NO FDIC"
            sublabel="0.00% interest!"
            position="bottom-left"
            stickerSize={148}
            vertical
            startFrame={6}
            durationFrames={82}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      {/* Beat 2: balance_sheet_proof (296..764) */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep26/broll/broll_02_coffee_pour.mp4"
          kicker="SEC FORM 10-K · FILED NOV 2026"
          headline="AUDITED PROOF"
          markerSub="Hidden in Note 11 of the balance sheet."
          durationFrames={S2[0].durationFrames}
          brightness={1.08}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="cream" vertical>
          <SafeEvidenceStrip badge="PREPAID COFFEE ENGINE · NOTE 11" sourceRight="SBUX FY26 10-K" />
          <CutoutStage
            mode="z-depth-sandwich"
            cutoutSrc="media/ep26/green_coffee_cup_cutout.png"
            backgroundWord="$15.1B"
            backgroundWordColor={NBE_COLORS.red}
            x={SAFE_9X16.left}
            y={356}
            width={SAFE_9X16.width}
            height={470}
            cutoutWidth={248}
            rotationDeg={-4}
            startFrame={-12}
          />
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left + 8,
              top: 854,
              width: SAFE_9X16.width - 16,
              backgroundColor: NBE_COLORS.ink,
              borderLeft: `8px solid ${NBE_COLORS.red}`,
              padding: "18px 22px",
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: 14,
                fontWeight: 800,
                letterSpacing: 1.5,
                color: NBE_SURFACES.ink.accentText,
              }}
            >
              EVERYDAY DRINKERS FUND THE VAULT
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                marginTop: 10,
                borderBottom: "1.5px dashed rgba(255,255,255,0.22)",
                paddingBottom: 8,
              }}
            >
              <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: "#FFFFFF" }}>
                FY26 Card & App Reloads
              </span>
              <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, color: "#FFFFFF" }}>
                $15.13B / YR
              </span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 8 }}>
              <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: "#FFFFFF" }}>
                Active U.S. Rewards Base
              </span>
              <span
                style={{
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 34,
                  fontWeight: 700,
                  color: NBE_SURFACES.ink.accentText,
                }}
              >
                36M MEMBERS
              </span>
            </div>
          </div>
          <CutoutSpecimenStrip
            src="media/ep26/vault_wheel_cutout.png"
            tag="42-DAY REVOLVING FLOAT"
            caption="New coffee reloads replace redemptions every day, keeping $1.68B parked year-round."
            left={SAFE_9X16.left + 8}
            bottom={704}
            width={SAFE_9X16.width - 16}
          />
          <SourceBadge
            tag="SBUX FY26 10-K"
            text="Note 11: $15.13B Reloads → $1.68B Float"
            left={SAFE_9X16.left + 8}
            bottom={642}
          />
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep26/broll/broll_06_phone_hands.mp4"
          kicker="REWARDS RELOAD NUDGE · MAR 2026"
          headline="CHASE THE STARS"
          markerSub="Top up $30 or $50 → collect bonus Stars."
          durationFrames={S2[2].durationFrames}
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep26/green_coffee_cup_cutout.png"
            label="BONUS STARS"
            sublabel="+25 Stars on $50!"
            position="bottom-right"
            stickerSize={148}
            vertical
            startFrame={6}
            durationFrames={80}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-18}
          surface="ink"
          eyebrow="NO ESCROW · CORPORATE TREASURY"
          title="NO ESCROW VAULT"
          sub="Your app balance doesn't sit in an escrow account earning yield for you!"
          sourceRight="SBUX FY26 10-K"
          rows={[
            { label: "Ring-Fenced Escrow?", value: "NONE" },
            { label: "Yield Paid to Drinkers", value: "0.00%" },
            { label: "Actual Destination", value: "SBUX TREASURY", accent: true },
          ]}
          footer="45.6% OF STARBUCKS' $3.68B CASH RESERVES"
          bottomCallout={{
            label: "SHARE OF CASH",
            note: "$1.68B float vs. $3.68B cash",
            metric: "45.6%",
          }}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep26/broll/broll_07_woman_phone_daylight.mp4"
          kicker="STRAIGHT INTO CORPORATE CASH"
          headline="TREASURY FUEL"
          markerSub="Nearly half of Starbucks' cash pile is customer float."
          durationFrames={S2[4].durationFrames}
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="SBUX CASH RESERVES"
            unitLabel="FY26 10-K"
            bars={[
              { label: "Total SBUX Cash", value: 3.68, displayValue: "$3.68B" },
              { label: "Prepaid Card Float", value: 1.68, displayValue: "$1.68B", isRed: true },
            ]}
            position="bottom-left"
            tone="ink"
            vertical
            startFrame={6}
            durationFrames={80}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      {/* Beat 3: fdic_shock (764..1273) */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep26/broll/broll_05_espresso_triple.mp4"
          kicker="FDIC Q3 2026 BANKING PROFILE"
          headline="4,190 U.S. BANKS"
          markerSub="Compare every active insured American bank."
          durationFrames={S3[0].durationFrames}
          brightness={1.05}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="ink" vertical>
            <SafeEvidenceStrip badge="FDIC BANKFIND AUDIT · Q3 2026" sourceRight="FDIC Q3 2026" />
            <div style={{ position: "absolute", left: SAFE_9X16.left + 6, top: 366 }}>
              <EditorialBarChart
                title="SMALLER THAN *SBUX*"
                subtitle="3,579 of 4,190 active U.S. banks vs. $1.68B float"
                rows={[
                  { label: "Smaller Than SBUX Float", value: 3579, displayValue: "85.4%", isRed: true, note: "3,579 banks" },
                  { label: "Larger Than SBUX Float", value: 611, displayValue: "14.6%", note: "611 banks" },
                ]}
                surface="ink"
                framed={false}
                width={SAFE_9X16.width - 12}
                height={470}
                startFrame={-18}
                rowStaggerFrames={6}
                barDurationFrames={14}
                seed={261}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/ep26/vault_wheel_cutout.png"
              tag="3,579 OF 4,190 U.S. BANKS"
              caption="85.4% of active FDIC-insured banks hold fewer total deposits than Starbucks' coffee app."
              left={SAFE_9X16.left + 8}
              bottom={706}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="FDIC Q3 2026"
              text="3,579 of 4,190 Active Banks ≤ $1.68B"
              left={SAFE_9X16.left + 8}
              bottom={644}
              dark
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-18}
          surface="crimson"
          eyebrow="COFFEE APP vs. U.S. BANKS"
          title="85.4% SMALLER"
          sub="3,579 FDIC-insured U.S. banks hold smaller deposit books than Starbucks!"
          sourceRight="FDIC Q3 2026"
          rows={[
            { label: "Active U.S. Insured Banks", value: "4,190" },
            { label: "Deposits ≤ $1.68B Float", value: "3,579 (85.4%)", accent: true },
            { label: "Starbucks Deposit Rate", value: "0.00%" },
          ]}
          footer="MORE DEPOSITS THAN 85% OF INSURED U.S. BANKS"
          bottomCallout={{
            label: "FDIC BENCHMARK",
            note: "3,579 of 4,190 active banks",
            metric: "85.4%",
          }}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep26/broll/broll_04_pourover_brew.mp4"
          kicker="REAL BANKS PAY REAL COSTS"
          headline="1.84%–5.4% COST"
          markerSub="CD yields, compliance teams & reserve rules."
          durationFrames={S3[3].durationFrames}
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="COST OF CAPITAL"
            unitLabel="DEC 2026"
            bars={[
              { label: "SBUX Card Float", value: 0.15, displayValue: "0.00%", isRed: true },
              { label: "12-Mo Bank CD", value: 1.84, displayValue: "1.84%" },
              { label: "SBUX Avg Debt", value: 3.83, displayValue: "3.83%" },
            ]}
            position="bottom-right"
            tone="paper"
            vertical
            startFrame={6}
            durationFrames={72}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="cream" vertical>
            <SafeEvidenceStrip badge="ZERO-COST FLOAT vs. DEBT BENCHMARK" sourceRight="SBUX FY26 10-K" />
            <div style={{ position: "absolute", left: SAFE_9X16.left, top: 356, width: SAFE_9X16.width }}>
              <FloatYieldLedgerBoard
                compact
                startFrame={-24}
                stampFrame={10}
                headline="The *0.00% Float* vs. *Bank & Bond* Rates"
              />
            </div>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <GraphPaperDesk surface="ink" vertical>
          <SafeEvidenceStrip badge="CARDHOLDER PAYOUT · SBUX TERMS" sourceRight="SBUX FY26 10-K" />
          <div style={{ position: "absolute", left: SAFE_9X16.left + 8, top: 368, width: SAFE_9X16.width - 16 }}>
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: 15,
                fontWeight: 800,
                color: NBE_SURFACES.ink.accentText,
                letterSpacing: 1.8,
                marginBottom: 12,
              }}
            >
              WHAT STARBUCKS PAYS YOU
            </div>
            <SplitFlapCounterNBE
              label="ANNUAL INTEREST ON YOUR $1.68B"
              fromValue="3.83% BONDS"
              toValue="0.00% ($0 PAID)"
              flipFrame={8}
              flipDuration={12}
              tone="red"
              width={SAFE_9X16.width - 16}
              fontSize={50}
            />
            <div
              style={{
                marginTop: 24,
                backgroundColor: "#181B22",
                border: "2.5px solid rgba(250,250,247,0.22)",
                borderLeft: `8px solid ${NBE_SURFACES.ink.accentText}`,
                padding: "18px 22px",
                boxSizing: "border-box",
              }}
            >
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 13,
                  fontWeight: 800,
                  color: NBE_SURFACES.ink.accentText,
                  letterSpacing: 1.5,
                }}
              >
                COMMERCIAL COST AVOIDED · NOTE 9
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  marginTop: 12,
                  borderBottom: "1.5px dashed rgba(250,250,247,0.20)",
                  paddingBottom: 9,
                }}
              >
                <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: "#FAFAF7" }}>
                  SBUX Avg Debt (3.83%)
                </span>
                <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 32, fontWeight: 700, color: "#FAFAF7" }}>
                  $64.2M / YR
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  marginTop: 10,
                  borderBottom: "1.5px dashed rgba(250,250,247,0.20)",
                  paddingBottom: 9,
                }}
              >
                <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: "#FAFAF7" }}>
                  New Bond Coupons (4.8–5.4%)
                </span>
                <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 32, fontWeight: 700, color: "#FAFAF7" }}>
                  $81M–$91M
                </span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 10 }}>
                <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: "#FAFAF7" }}>
                  Starbucks App Interest
                </span>
                <span
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 34,
                    fontWeight: 700,
                    color: NBE_SURFACES.ink.accentText,
                  }}
                >
                  $0.00 (0%)
                </span>
              </div>
            </div>
          </div>
          <CutoutSpecimenStrip
            src="media/ep26/green_coffee_cup_cutout.png"
            tag="ZERO-INTEREST MOAT"
            caption="Customer reloads save Starbucks $64.2M–$90.6M a year versus issuing corporate bonds."
            left={SAFE_9X16.left + 8}
            bottom={704}
            width={SAFE_9X16.width - 16}
          />
          <SourceBadge
            tag="NOTE 9 & 11"
            text="0.00% Float vs. 3.83% Eff. Corporate Debt"
            left={SAFE_9X16.left + 8}
            bottom={642}
            dark
          />
        </GraphPaperDesk>
      </Sequence>

      {/* Beat 4: loop_turn (1273..1447) — ZERO promo outro; seamless loop into Beat 1 */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep26/broll/broll_08_cafe_phone_red.mp4"
          kicker="NONREFUNDABLE · ONE-WAY FUNNEL"
          headline="NO CASH OUT"
          markerSub="You can't withdraw it — yet 36M still reload."
          durationFrames={S4[0].durationFrames}
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep26/vault_wheel_cutout.png"
            label="LOCKED IN"
            sublabel="No cash refund!"
            position="bottom-right"
            stickerSize={148}
            vertical
            startFrame={6}
            durationFrames={74}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-18}
          surface="crimson"
          eyebrow="ONE-WAY COFFEE FLOAT · LOOP"
          title="EVEN THOUGH..."
          sub="Millions still reload their phones at 0% interest — even though..."
          sourceRight="SBUX & FDIC 2026"
          rows={[
            { label: "Prepaid Coffee Float", value: "$1.68B (0.00%)" },
            { label: "U.S. Banks Smaller", value: "85.4% (3,579)", accent: true },
          ]}
          footer="EVEN THOUGH..."
          bottomCallout={{
            label: "ZERO-COST FLOAT",
            note: "No interest · no FDIC",
            metric: "$1.68B",
          }}
        />
      </Sequence>

      <VerticalCaptionBand words={CLIP.words} />
      <VerticalProgressBar totalFrames={CLIP.durationFrames} />
    </AbsoluteFill>
  );
};
