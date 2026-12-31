import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { BrollFloatingStatChartNBE, BrollStickerPopupNBE } from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import {
  CutoutSpecimenStrip,
  MotionHold,
  SourceBadge,
  VerticalEvidenceStrip,
} from "../../../components/nbe/EpisodeEditorialKit";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { EditorialBarChart, MarkerDonutChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import {
  SAFE_9X16,
  VerticalCaptionBand,
  VerticalForensicSlab,
  VerticalFullBleedBroll,
  VerticalProgressBar,
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { PaymentRailFeeSplitBoard } from "../../../components/nbe/PaymentRailFeeSplitBoard";
import { buildVerticalBlooms, buildVerticalSfx, getEp29Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp29Vertical("short1");
const B1 = getVBeat(CLIP, "hook"); // 0..190 (190f)
const B2 = getVBeat(CLIP, "fee_split"); // 190..715 (525f)
const B3 = getVBeat(CLIP, "toll_scale"); // 715..1071 (356f)
const B4 = getVBeat(CLIP, "loop_turn"); // 1071..1318 (247f)

const S1 = sliceVSubShots(B1, 64); // [64, 63, 63]
const S2 = sliceVSubShots(B2, 88); // [88, 88, 88, 87, 87, 87]
const S3 = sliceVSubShots(B3, 89); // [89, 89, 89, 89]
const S4 = sliceVSubShots(B4, 83); // [83, 82, 82]

/**
 * 8 unique daylight B-roll shots (exact ep29_tsx_plan short1 allocation broll_01..broll_08, 0 duplicates, <= 2.97s per cut):
 * S1[0](64, broll_01_cash_fan) + S1[2](63, broll_02_dollar_count)
 * + S2[0](88, broll_04_barista_counter) + S2[1](88, broll_05_pourover_cafe) + S2[5](87, broll_06_coffee_cup_table)
 * + S3[0](89, broll_03_white_shirt_cash) + S3[2](89, broll_07_highway_aerial) + S3[3](89, broll_08_bridge_crossing)
 * = 657f (49.8% of 1318f).
 */
export const brollDurationFrames = 657;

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

export const Ep29Short1Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/sfx_cha_ching.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 2, src: "audio/sfx/sfx_card_slap.wav", volume: 0.2, durationFrames: 16 },
    { frame: B2.startFrame + S2[3].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
    { frame: B2.startFrame + S2[4].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + S4[0].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
    { frame: B4.startFrame + S4[2].startFrame + 2, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 16 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CLIP.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_a.mp3"
        bgmMode="embedded"
        totalFrames={CLIP.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildVerticalBlooms(CLIP.beats)}
        silenceDips={[
          { startFrame: 691, endFrame: 707, fadeFrames: 4 },
          { startFrame: 1048, endFrame: 1063, fadeFrames: 4 },
        ]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: hook (0..190) */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep29/broll/broll_01_cash_fan.mp4"
          kicker="CARD SWIPE AUDIT · KC FED"
          headline="$2.30 LOST"
          markerSub="Every $100 tap costs shops $2.30."
          durationFrames={S1[0].durationFrames}
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep29/contactless_terminal_cutout.png"
            label="$100 CARD TAP"
            sublabel="~$2.30 swipe fee!"
            position="bottom-right"
            stickerSize={148}
            vertical
            startFrame={4}
            durationFrames={56}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-28}
          surface="crimson"
          eyebrow="THE $100 TAP PARADOX"
          title="ONLY PENNIES"
          sub="Shops lose $2.30 — yet Visa collects just ~14 cents!"
          sourceRight="GAO-25-107298 · FED"
          rows={[
            { label: "Total $100 Swipe Fee", value: "~$2.30 MDR" },
            { label: "Issuing Bank Share", value: "~$1.80 (~80%)", accent: true },
            { label: "Visa Baseline Toll", value: "~$0.14 (~6%)", accent: true },
          ]}
          footer="U.S. CREDIT MDR AVERAGES 2.0%–2.3% (NILSON / GAO)"
          bottomCallout={{
            label: "TINY SLIVER",
            note: "Visa takes pennies per $100 card tap",
            metric: "~14¢ CUT",
          }}
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep29/broll/broll_02_dollar_count.mp4"
          kicker="WHERE THE $2.30 LANDS"
          headline="NOT VISA'S FEE"
          markerSub="Pennies for Visa — dollars for your bank."
          durationFrames={S1[2].durationFrames}
          brightness={1.04}
        />
      </Sequence>

      {/* Beat 2: fee_split (190..715) */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep29/broll/broll_04_barista_counter.mp4"
          kicker="MAIN STREET CHECKOUT"
          headline="2.3% SWIPE HIT"
          markerSub="Cafes & grocers feel every card tap."
          durationFrames={S2[0].durationFrames}
          brightness={1.12}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/red_storefront_cutout.png"
            label="MERCHANT PAIN"
            sublabel="Owners fume over fees!"
            position="bottom-left"
            stickerSize={148}
            vertical
            startFrame={6}
            durationFrames={76}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep29/broll/broll_05_pourover_cafe.mp4"
          kicker="CARD PROCESSING COSTS"
          headline="BLAME THE LOGO?"
          markerSub="Shoppers see Visa stamped on the front."
          durationFrames={S2[1].durationFrames}
          brightness={1.1}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="cream" vertical>
          <SafeEvidenceStrip badge="FRONT-OF-CARD ILLUSION" sourceRight="KC FED · GAO-25-107298" />
          <CutoutStage
            mode="callout-pin"
            cutoutSrc="media/nbe/card_cutout.png"
            x={534}
            y={404}
            cutoutWidth={290}
            rotationDeg={-6}
            startFrame={-24}
            callouts={[
              {
                label: "VISA LOGO:\nJUST THE RAILS",
                noteX: 84,
                noteY: 422,
                fromX: 354,
                fromY: 492,
                toX: 548,
                toY: 488,
                curveOffset: -24,
                startFrame: -14,
              },
              {
                label: "YOUR BANK:\nGRABS ~80% FEE",
                noteX: 84,
                noteY: 632,
                fromX: 368,
                fromY: 696,
                toX: 616,
                toY: 668,
                curveOffset: 22,
                startFrame: -8,
              },
            ]}
          />
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left + 8,
              top: 862,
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
              FEDERAL RESERVE &amp; GAO AUDIT FINDING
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
                Logo Shoppers Blame
              </span>
              <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, color: "#FFFFFF" }}>
                VISA (~6%)
              </span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 8 }}>
              <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: "#FFFFFF" }}>
                Party Keeping Interchange
              </span>
              <span
                style={{
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 34,
                  fontWeight: 700,
                  color: NBE_SURFACES.ink.accentText,
                }}
              >
                YOUR BANK (~80%)
              </span>
            </div>
          </div>
          <CutoutSpecimenStrip
            src="media/nbe/marble_bank_cutout.png"
            tag="INTERCHANGE REALITY"
            caption="Federal Reserve and GAO reviews show issuing banks grab roughly 80% of credit fees."
            left={SAFE_9X16.left + 8}
            bottom={698}
            width={SAFE_9X16.width - 16}
          />
          <SourceBadge
            tag="KC FED · GAO-25-107298"
            text="Issuing Bank Keeps ~80% · Visa Takes Baseline Toll"
            left={SAFE_9X16.left + 8}
            bottom={636}
          />
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="cream" vertical>
            <SafeEvidenceStrip badge="EP29 FORENSIC BOARD · 4-PARTY RAIL" sourceRight="VISA 10-K · GAO · FED" />
            <MotionHold seed={291}>
              <div
                style={{
                  position: "absolute",
                  left: SAFE_9X16.left + 4,
                  top: 374,
                  width: 916,
                  transform: "scale(0.88)",
                  transformOrigin: "top left",
                }}
              >
                <PaymentRailFeeSplitBoard
                  compact
                  width={916}
                  startFrame={-24}
                  stampFrame={10}
                  sourceTag="VISA FY26 10-K · GAO · KC FED"
                  modelBadge="4-PARTY FEE SPLIT"
                  headline="$100 Tap: *$2.30* Fee Split"
                  swipeTicketLabel="$100 CREDIT SALE"
                  swipeTotalFee="-$2.30 MDR (2.3%)"
                  stampLabel="PURE TOLL RAIL"
                  stampSub="$0 CONSUMER LOANS"
                />
              </div>
            </MotionHold>
            <SourceBadge
              tag="VISA FY26 10-K · GAO"
              text="Bank ~$1.80 (78%) · Acquirer ~$0.36 · Visa ~$0.14"
              left={SAFE_9X16.left + 8}
              bottom={636}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="ink" vertical>
            <SafeEvidenceStrip badge="WHO KEEPS THE $2.30 SWIPE FEE" sourceRight="KC FED · GAO-25-107298" />
            <MarkerDonutChart
              title="~80% TO *YOUR BANK*"
              subtitle="Where a typical $2.30 U.S. credit card swipe fee lands"
              slices={[
                { label: "Issuing Bank (Interchange)", value: 78, displayValue: "~$1.80", isRed: true },
                { label: "Store Acquirer", value: 16, displayValue: "~$0.36" },
                { label: "Visa Network Toll", value: 6, displayValue: "~$0.14" },
              ]}
              centerLabel="~80%"
              centerSub="BANK CUT"
              surface="ink"
              x={SAFE_9X16.left + 6}
              y={362}
              width={SAFE_9X16.width - 12}
              height={524}
              startFrame={-24}
              seed={291}
            />
            <div
              style={{
                position: "absolute",
                left: SAFE_9X16.left + 8,
                top: 906,
                width: SAFE_9X16.width - 16,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 14,
                boxSizing: "border-box",
              }}
            >
              <div
                style={{
                  backgroundColor: "#231417",
                  border: `2.5px solid ${NBE_SURFACES.ink.accentText}`,
                  borderTop: `6px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "16px 18px",
                }}
              >
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 12,
                    fontWeight: 800,
                    letterSpacing: 1.4,
                    color: NBE_SURFACES.ink.accentText,
                  }}
                >
                  ISSUING BANK CUT
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 52,
                    fontWeight: 700,
                    lineHeight: 0.98,
                    color: NBE_SURFACES.ink.accentText,
                    marginTop: 6,
                  }}
                >
                  ~$1.80
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.body,
                    fontSize: 16,
                    fontWeight: 600,
                    color: "#FFFFFF",
                    marginTop: 6,
                  }}
                >
                  Rewards + unpaid bills
                </div>
              </div>
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "2.5px solid rgba(250,250,247,0.28)",
                  borderTop: "6px solid rgba(250,250,247,0.72)",
                  padding: "16px 18px",
                }}
              >
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 12,
                    fontWeight: 800,
                    letterSpacing: 1.4,
                    color: "rgba(250,250,247,0.74)",
                  }}
                >
                  VISA BASELINE TOLL
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 52,
                    fontWeight: 700,
                    lineHeight: 0.98,
                    color: "#FFFFFF",
                    marginTop: 6,
                  }}
                >
                  ~$0.14
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.body,
                    fontSize: 16,
                    fontWeight: 600,
                    color: "rgba(250,250,247,0.88)",
                    marginTop: 6,
                  }}
                >
                  Pure network routing
                </div>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/exec_card_cutout.png"
              tag="FUNDING YOUR REWARDS"
              caption="Bank interchange pays for cash-back points and absorbs cardholder credit defaults."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="KC FED · GAO-25-107298"
              text="U.S. Credit Interchange ~80% of Total Swipe Fee"
              left={SAFE_9X16.left + 8}
              bottom={636}
              dark
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep29/broll/broll_06_coffee_cup_table.mp4"
          kicker="REWARDS + DEFAULT BUFFER"
          headline="~80% TO BANK"
          markerSub="Funds your points & unpaid card bills."
          durationFrames={S2[5].durationFrames}
          brightness={1.1}
        >
          <BrollFloatingStatChartNBE
            title="$2.30 SWIPE FEE SPLIT"
            unitLabel="KC FED / GAO"
            bars={[
              { label: "Issuing Bank (Interchange)", value: 1.8, displayValue: "~$1.80", isRed: true },
              { label: "Visa Network Assessment", value: 0.14, displayValue: "~$0.14" },
            ]}
            position="bottom-right"
            tone="ink"
            vertical
            startFrame={-8}
            durationFrames={80}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      {/* Beat 3: toll_scale (715..1071) */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep29/broll/broll_03_white_shirt_cash.mp4"
          kicker="DEPOSIT SETTLEMENT · ACQUIRER"
          headline="PROCESSOR CUT"
          markerSub="The store's processor settles daily cash."
          durationFrames={S3[0].durationFrames}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep29/thermal_receipt_cutout.png"
            label="ACQUIRER SLICE"
            sublabel="~$0.36 to settle!"
            position="bottom-left"
            stickerSize={148}
            vertical
            startFrame={6}
            durationFrames={76}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-28}
          surface="ink"
          eyebrow="VISANET BASELINE TOLL · 10-K"
          title="ONLY ~14 CENTS"
          sub="Baseline network assessment is just 13–14 bps per tap!"
          sourceRight="VISA FY2026 10-K"
          rows={[
            { label: "Service Yield / Volume", value: "13.0 BPS" },
            { label: "Baseline $100 Tap Toll", value: "~$0.14", accent: true },
            { label: "Avg Net Rev / Txn (All)", value: "16.3¢", accent: true },
          ]}
          footer="DATA PROCESSING 8.3¢/TXN · VISANET OPEX JUST 0.38¢/TXN"
          bottomCallout={{
            label: "PENNIES PER TAP",
            note: "Tiny toll — zero bank branches or loans",
            metric: "~14¢ RAIL",
          }}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep29/broll/broll_07_highway_aerial.mp4"
          kicker="PENNIES × GLOBAL VOLUME"
          headline="281.3B TAPS/YR"
          markerSub="~8,921 VisaNet swipes every second."
          durationFrames={S3[2].durationFrames}
          brightness={1.12}
        >
          <BrollFloatingStatChartNBE
            title="VISANET SCALE ENGINE"
            unitLabel="FY2026 10-K"
            bars={[
              { label: "Visa Net Revenue (FY26)", value: 45.9, displayValue: "$45.9B", isRed: true },
              { label: "Network Server OpEx", value: 1.07, displayValue: "$1.07B" },
            ]}
            position="bottom-right"
            tone="paper"
            vertical
            startFrame={4}
            durationFrames={80}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep29/broll/broll_08_bridge_crossing.mp4"
          kicker="$15.34T PAYMENTS VOLUME"
          headline="THE TOLL SCALE"
          markerSub="Pennies multiply into $45.9B revenue."
          durationFrames={S3[3].durationFrames}
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/tollgate_booth_cutout.png"
            label="PURE TOLL BOOTH"
            sublabel="0.38¢ server cost!"
            position="bottom-left"
            stickerSize={148}
            vertical
            startFrame={6}
            durationFrames={76}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      {/* Beat 4: loop_turn (1071..1318) — ZERO promo outro; seamless loop into Beat 1 */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="ink" vertical>
            <SafeEvidenceStrip badge="ZERO LOANS → 61.2% OP MARGIN" sourceRight="SEC 10-K · FY25–26" />
            <div style={{ position: "absolute", left: SAFE_9X16.left + 6, top: 368 }}>
              <EditorialBarChart
                title="61.2% *MARGIN*"
                subtitle="Operating / pretax margin vs. card-lending banks"
                rows={[
                  { label: "Visa (Zero Loans)", value: 61.2, displayValue: "61.2%", isRed: true, note: "65.1% ex-litigation" },
                  { label: "JPMorgan (Lender)", value: 39.8, displayValue: "39.8%", note: "pretax · $14.2B loss" },
                  { label: "AmEx (Closed-Loop)", value: 19.1, displayValue: "19.1%", note: "pretax · $5.3B loss" },
                ]}
                surface="ink"
                framed={false}
                width={SAFE_9X16.width - 12}
                height={540}
                startFrame={-18}
                rowStaggerFrames={6}
                barDurationFrames={14}
                seed={291}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/server_rack_cutout.png"
              tag="ASSET-LIGHT TOLL RAIL"
              caption="VisaNet costs $1.07B to run (2.3% of net revenue) with $0 in consumer loans."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="V FY26 · JPM · AXP 10-K"
              text="Visa 61.2% GAAP Op Margin vs. Lenders (Pretax)"
              left={SAFE_9X16.left + 8}
              bottom={636}
              dark
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-28}
          surface="cream"
          eyebrow="FY2026 AUDITED MARGIN · SEC"
          title="61.2% MARGIN"
          sub="Tiny tolls clear $28.1B operating profit with $0 card loans!"
          sourceRight="VISA FY2026 10-K"
          rows={[
            { label: "Visa FY26 Net Revenue", value: "$45.90B" },
            { label: "GAAP Operating Income", value: "$28.11B (61%)", accent: true },
            { label: "Cardholder Loans Held", value: "$0.00", accent: true },
          ]}
          footer="EX-LITIGATION 65.1% · FREE CASH FLOW $22.06B (48.1%)"
          bottomCallout={{
            label: "BANK VS. RAIL",
            note: "Your bank keeps ~80% fee & risk",
            metric: "$0 LOANS",
          }}
        />
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-28}
          surface="crimson"
          eyebrow="THE SWIPE SPLIT · LOOP"
          title="WHICH IS WHY..."
          sub="Your bank keeps the giant fee while Visa clears 61% on pennies!"
          sourceRight="VISA 10-K · GAO"
          rows={[
            { label: "Issuing Bank Cut", value: "~$1.80 (~80%)" },
            { label: "Visa Baseline Toll", value: "~$0.14 (~6%)", accent: true },
            { label: "Visa GAAP Op Margin", value: "61.2%", accent: true },
          ]}
          footer="SHOPS LOSE $2.30 ON YOUR $100 CARD TAP..."
          bottomCallout={{
            label: "LOOP BACK",
            note: "Pennies × 281.3B taps → 61% margin",
            metric: "14¢ → 61%",
          }}
        />
      </Sequence>

      <VerticalCaptionBand words={CLIP.words} />
      <VerticalProgressBar totalFrames={CLIP.durationFrames} />
    </AbsoluteFill>
  );
};
