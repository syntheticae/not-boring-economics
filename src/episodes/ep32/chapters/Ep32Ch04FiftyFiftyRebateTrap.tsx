import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import {
  CutoutSpecimenStrip,
  HeroMetricCard,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
} from "../../../components/nbe/EpisodeEditorialKit";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { FranchiseFeeSplitCard } from "../../../components/nbe/FranchiseFeeSplitCard";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerFlowDiagram } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { StagedMarkerLineChart } from "../../../components/nbe/StagedMarkerLineChart";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp32Chapter,
} from "./chapterHelpers";

const CH04 = getEp32Chapter("ch04");
const B1 = getBeat(CH04, "b01_voluntary_buying_shock"); // 0..533 (533f)
const B2 = getBeat(CH04, "b02_fifty_fifty_rebate"); // 533..1049 (516f)
const B3 = getBeat(CH04, "b03_store_dividend_math"); // 1049..1493 (444f)
const B4 = getBeat(CH04, "b04_cheese_formula_shield"); // 1493..1933 (440f)

const S1 = [
  { id: "b01_broll_bakery", startFrame: 0, durationFrames: 148 },
  { id: "b01_voluntary_flap", startFrame: 148, durationFrames: 129 },
  { id: "b01_voluntary_filing", startFrame: 277, durationFrames: 128 },
  { id: "b01_store_metrics", startFrame: 405, durationFrames: B1.durationFrames - 405 }, // 128f
];

const S2 = [
  { id: "b02_broll_pizza", startFrame: 0, durationFrames: 148 },
  { id: "b02_split_card", startFrame: 148, durationFrames: 124 },
  { id: "b02_rebate_line", startFrame: 272, durationFrames: 122 },
  { id: "b02_rebate_cards", startFrame: 394, durationFrames: B2.durationFrames - 394 }, // 122f
];

const S3 = [
  { id: "b03_broll_dough", startFrame: 0, durationFrames: 144 },
  { id: "b03_rebate_receipt", startFrame: 144, durationFrames: 100 },
  { id: "b03_coop_flow", startFrame: 244, durationFrames: 100 },
  { id: "b03_owner_cards", startFrame: 344, durationFrames: B3.durationFrames - 344 }, // 100f
];

const S4 = [
  { id: "b04_broll_trays", startFrame: 0, durationFrames: 145 },
  { id: "b04_cheese_scale", startFrame: 145, durationFrames: 100 },
  { id: "b04_shield_flow", startFrame: 245, durationFrames: 98 },
  { id: "b04_shield_close", startFrame: 343, durationFrames: B4.durationFrames - 343 }, // 97f
];

/**
 * 4 unique daylight B-roll shots, 0 within-chapter duplicates, 0 overlap with adjacent Ch03 or Ch05:
 * S1[0](148, broll_16_bakery_conveyor) + S2[0](148, broll_01_pepperoni_pizza)
 * + S3[0](144, broll_02_dough_pressing) + S4[0](145, broll_03_dough_balls_tray @startFrom=90)
 * = 585f (30.3% of 1933f).
 */
export const brollDurationFrames = 585;

export const Ep32Ch04FiftyFiftyRebateTrap: React.FC = () => {
  const sfxCues = buildBeatSfx(CH04.beats, [
    { frame: 6, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B1.startFrame + S1[1].startFrame + 6, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 6, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.18, durationFrames: 20 },
    { frame: B4.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 6, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH04.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_forensic_a.mp3"
        bgmMode="master"
        totalFrames={CH04.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH04.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 12, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_voluntary_buying_shock (0..533) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep32/broll/broll_04_pizza_baking.mp4"
          playbackRate={0.9}
          mode="fullbleed"
          kicker="ZERO LEGAL MANDATE · YET NEARLY EVERY STORE CHOOSES CORPORATE"
          badgeText=">99.5% VOLUNTARY"
          badgeSub="U.S. franchisees are legally free to source elsewhere — yet >7,800 of 7,836 NA stores buy from HQ."
          brightness={1.15}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep32/dough_ball_cutout.png"
            label="NO BUY MANDATE"
            sublabel=">99.5% still choose HQ!"
            position="top-right"
            stickerSize={188}
            startFrame={-6}
            durationFrames={S1[0].durationFrames + 24}
            seed={3240}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3241}>
            <SafeKicker label="THE VOLUNTARY SHOCK · HOW HQ CAPTURES >99.5% WITHOUT FORCING ANYONE" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                top: 196,
                width: 1744,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 40,
              }}
            >
              <SplitFlapCounterNBE
                label="NORTH AMERICA SUPPLY CHAIN ADOPTION (VOLUNTARY)"
                fromValue="FREE TO LEAVE"
                toValue="99.5% VOLUNTARY"
                flipFrame={8}
                flipDuration={10}
                tone="ink"
                width={1060}
                fontSize={76}
              />
              <HeroMetricCard tag="STORES SUPPLIED" sub="Out of 7,836 U.S. + CA!" accent="red" width={510}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={12}>
                  &gt;7,800
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 564,
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 24,
              }}
            >
              {[
                { label: "U.S. STORE BASE", val: "7,186 SHOPS", sub: "6,924 franchised + 262 Co-owned" },
                { label: "CANADA STORE BASE", val: "650 SHOPS", sub: "Served by 5 Canadian supply centers" },
                { label: "VOLUNTARY BUY-IN", val: ">99.5% RATE", sub: "Zero legal requirement to buy food", accent: true },
              ].map((tile) => (
                <div
                  key={tile.label}
                  style={{
                    backgroundColor: "#181B22",
                    border: `2px solid ${tile.accent ? NBE_SURFACES.ink.accentText : "rgba(250,250,247,0.24)"}`,
                    borderTop: `6px solid ${tile.accent ? NBE_SURFACES.ink.accentText : "rgba(250,250,247,0.4)"}`,
                    padding: "16px 22px",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13.5, fontWeight: 800, color: tile.accent ? NBE_SURFACES.ink.accentText : "#D5D2CA" }}>
                    {tile.label}
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 42, fontWeight: 700, color: "#FFFFFF", marginTop: 4 }}>
                    {tile.val}
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 16, fontWeight: 600, color: "#D5D2CA", marginTop: 4 }}>
                    {tile.sub}
                  </div>
                </div>
              ))}
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/warehouse_cutout.png"
              tag="DPZ FY25 FORM 10-K · ITEM 1"
              caption="Corporate confirms it supplies 'substantially all' U.S. locations plus Canadian stores on a purely voluntary basis."
              left={88}
              bottom={64}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/cash_brick_cutout.png"
              tag="INCENTIVE OVER COERCION"
              caption="Instead of lawsuits or mandates, Domino's aligns store owners with an irresistible 50% pre-tax profit share."
              right={88}
              bottom={64}
              width={844}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3242}>
            <SafeKicker label="THE CONTRACT CLAUSE · DPZ FY2025 FORM 10-K ITEM 1" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="DOMINO'S PIZZA, INC. (DPZ) · FY2025 FORM 10-K ITEM 1"
              filingMeta="SEC EDGAR · SUPPLY CHAIN PURCHASING & PROFIT-SHARING ARRANGEMENTS"
              excerptLines={[
                {
                  text: "U.S. franchisees are not contractually required to purchase food from Domino's supply chain centers and may source approved goods elsewhere.",
                  highlightPhrase: "not contractually required to purchase food",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Even without a mandate, corporate centers supply substantially all U.S. stores and over 7,800 of 7,836 U.S. and Canada stores (>99.5%).",
                  highlightPhrase: "over 7,800 of 7,836 U.S. and Canada stores (>99.5%)",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
              ]}
              marginNote="No legal hammer — just unbeatable alignment!"
              x={140}
              y={192}
              width={1540}
              startFrame={-8}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/red_storefront_cutout.png"
              items={[
                { label: "U.S. CONTRACT RULE", value: "VOLUNTARY SOURCING" },
                { label: "NA PARTICIPANTS", value: ">7,800 OF 7,836" },
                { label: "ACTUAL BUY-IN", value: ">99.5% ADOPTION", accent: true },
              ]}
              bottom={64}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3243}>
            <SafeKicker label="THE NORTH AMERICAN FOOTPRINT · NEARLY UNIVERSAL CO-OP SCALE" tone="ink" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 204,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "stretch",
                gap: 40,
              }}
            >
              <HeroMetricCard tag="U.S. STORES" sub="6,924 franchised + 262 Co!" accent="light" width={510}>
                7,186
              </HeroMetricCard>
              <HeroMetricCard tag="CANADA STORES" sub="5 regional supply centers!" accent="ink" width={510}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  650
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="BUY-IN SHARE" sub="Voluntary participation!" accent="red" width={510}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={12}>
                  &gt;99.5%
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/warehouse_cutout.png"
              tag="SCALE BEATS THIRD-PARTY DISTRIBUTORS"
              caption="Concentrating >7,800 kitchens onto one 30-center network gives Domino's purchasing leverage no single owner can match."
              left={88}
              bottom={80}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/red_storefront_cutout.png"
              tag="NEXT: THE 50/50 PROFIT HOOK"
              caption="How does Domino's turn voluntary purchasing into a 99.5% lock? By splitting half the pre-tax profit right back."
              right={88}
              bottom={80}
              width={844}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_fifty_fifty_rebate (533..1049) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <SplitFootageDesk
            src="media/ep32/broll/broll_01_pepperoni_pizza.mp4"
            playbackRate={0.9}
            mode="fullbleed"
            kicker="THE 50/50 REBATE ENGINE · BUY 100%, SPLIT HALF THE PROFIT"
            badgeText="$193.0M REBATES"
            badgeSub="Buy 100% of food from Domino's, and corporate rebates 50% of pre-tax supply center profits."
            brightness={1.14}
          >
            <BrollFloatingStatChartNBE
              title="50% PROFIT-SHARING POOL"
              unitLabel="DPZ 10-K"
              bars={[
                { label: "FY2025 Rebates", value: 193.0, displayValue: "$193.0M", isRed: true },
                { label: "FY2024 Rebates", value: 164.0, displayValue: "$164.0M" },
                { label: "FY2023 Rebates", value: 138.7, displayValue: "$138.7M" },
              ]}
              position="top-right"
              tone="ink"
              startFrame={-6}
              durationFrames={S2[0].durationFrames + 24}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3244}>
            <SafeKicker label="THE 50/50 CONTRACT SPLIT · TURNING A VENDOR INTO A PARTNER" tone="red" />
            <div style={{ position: "absolute", left: 140, top: 184 }}>
              <FranchiseFeeSplitCard
                filingTag="DPZ FY2025 FORM 10-K · ITEM 1 & NOTE 1 PROFIT-SHARING"
                folioHeader="PRE-TAX SUPPLY SURPLUS"
                folioPrice="50 / 50"
                folioSub="Buy 100% food → unlock rebate"
                folioLines={[
                  { label: "Participating NA Stores", value: ">7,800 (99.5%+)" },
                  { label: "FY25 Rebates Paid", value: "$193.0M" },
                  { label: "GAAP Treatment", value: "Contra-Revenue" },
                ]}
                cardTopLeft="100% FOOD PLEDGE"
                cardTopRight="VOLUNTARY"
                cardBottomLabel="50/50 SURPLUS SPLIT"
                franchisorTitle="PARTICIPATING FRANCHISEES"
                franchisorBadge="50% PRE-TAX REBATE"
                franchisorHeadline="$193.0M"
                franchisorRows={[
                  { label: "FY2025 Rebate Pool", value: "$193.0M", accent: true },
                  { label: "Avg Check / Fr. Store", value: "~$25,500", accent: true },
                  { label: "2-Yr Growth (FY23–25)", value: "+39.1%", accent: true },
                ]}
                ownerTitle="DOMINO'S CORPORATE HQ"
                ownerBadge="50% KEPT + LOCKED SYSTEM"
                ownerHeadline="10.7%"
                ownerRows={[
                  { label: "Supply Segment Income", value: "$320.1M" },
                  { label: "Voluntary Participation", value: ">99.5%" },
                  { label: "Royalties Protected", value: "$1,015.8M" },
                ]}
                stampLabel="50/50 LOCKED"
                footerCaption="Corporate hands back half its pre-tax center surplus — locking in >99.5% buying voluntarily."
                startFrame={-12}
                stampFrame={8}
                width={1640}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/cash_brick_cutout.png"
              items={[
                { label: "QUALIFYING RULE", value: "100% FOOD PURCHASE" },
                { label: "FRANCHISEE CUT", value: "50% ($193.0M FY25)", accent: true },
                { label: "ACCOUNTING ENTRY", value: "CONTRA-REVENUE" },
              ]}
              bottom={56}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3245}>
            <SafeKicker label="REBATE SURGE · +39.1% HIGHER PROFIT-SHARING CHECKS IN TWO YEARS" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 180 }}>
              <StagedMarkerLineChart
                title="50% PROFIT-SHARING REBATES (FY2023–FY2025)"
                subtitle="Audited DPZ Form 10-K Note 1 (contra-revenue rebates paid back to participating U.S. & Canada franchisees)"
                surface="cream"
                framed={false}
                width={1744}
                height={550}
                maxValue={245}
                series={[
                  {
                    name: "Annual Franchisee Rebates ($M)",
                    isRed: true,
                    revealStartFrame: -18,
                    revealDurationFrames: 24,
                    points: [
                      { label: "FY2023", value: 138.7, displayValue: "$138.7M" },
                      { label: "FY2024", value: 164.0, displayValue: "$164.0M" },
                      { label: "FY2025", value: 193.0, displayValue: "$193.0M" },
                    ],
                  },
                ]}
                calloutText="+$54.3M (+39.1%) REBATE GROWTH IN 2 YEARS"
                calloutFrame={6}
                seed={3245}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/cash_brick_cutout.png"
              items={[
                { label: "FY2023 REBATE POOL", value: "$138.7M" },
                { label: "FY2024 REBATE POOL", value: "$164.0M (+18.2%)" },
                { label: "FY2025 REBATE POOL", value: "$193.0M (+39.1%)", accent: true },
              ]}
              bottom={64}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3246}>
            <SafeKicker label="THE CLIMBING DIVIDEND · THREE YEARS OF AUDITED PROFIT-SHARING" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 204,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "stretch",
                gap: 40,
              }}
            >
              <HeroMetricCard tag="FY2023 REBATES" sub="50% pre-tax split baseline!" accent="light" width={510}>
                $138.7M
              </HeroMetricCard>
              <HeroMetricCard tag="FY2024 REBATES" sub="+18.2% year-over-year!" accent="ink" width={510}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  $164.0M
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="FY2025 REBATES" sub="+39.1% vs. FY2023!" accent="red" width={510}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={12}>
                  $193.0M
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/cash_brick_cutout.png"
              tag="CONTRA-REVENUE DEDUCTION"
              caption="Domino's records the $193.0M rebate as contra-revenue — meaning reported $2.99B supply sales are already net of rebates."
              left={88}
              bottom={80}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/thermal_receipt_cutout.png"
              tag="ALL-IN OR NOTHING"
              caption="Only franchisees committing 100% of their food orders qualify for the 50% pre-tax center profit check."
              right={88}
              bottom={80}
              width={844}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_store_dividend_math (1049..1493) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <SplitFootageDesk
            src="media/ep32/broll/broll_02_dough_pressing.mp4"
            playbackRate={0.9}
            mode="fullbleed"
            kicker="STORE DIVIDEND MATH · WHEN THE DOUGH TRUCK PAYS YOU BACK"
            badgeText="~$25,500 / STORE"
            badgeSub="Spread $193M across franchised NA stores — corporate stops feeling like a middleman tax."
            brightness={1.1}
          >
            <BrollStickerPopupNBE
              stickerSrc="media/nbe/cash_brick_cutout.png"
              label="~$25,500 CHECK / YR"
              sublabel="Bulk co-op alignment!"
              position="top-right"
              stickerSize={188}
              startFrame={-6}
              durationFrames={S3[0].durationFrames + 24}
              seed={3247}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3248}>
            <SafeKicker label="THE STORE CHECK · ROUGHLY $25,500 BACK PER FRANCHISED LOCATION" tone="red" />
            <ThermalReceipt
              header="FRANCHISEE REBATE"
              subHeader="DPZ FY2025 · 50% SUPPLY PROFIT-SHARE CHECK"
              items={[
                { label: "FY25 Total Rebate Pool", price: "$193.0M", sublabel: "50% of pre-tax supply profits" },
                { label: "Franchised NA Stores", price: "7,574", sublabel: "6,924 U.S. + 650 Canada" },
                { label: "Avg Rebate / Store / Yr", price: "~$25,500", sublabel: "Paid directly back to owners" },
                { label: "Owner Alignment Shift", price: "CO-OP", sublabel: "Shared surplus, not middleman" },
              ]}
              footer="HQ SUPPLY TRUCK WORKS LIKE YOUR OWN CO-OP"
              circleIndex={2}
              circleStartFrame={10}
              x={88}
              y={176}
              width={660}
              printStartFrame={-18}
              framesPerLine={4}
            />
            <div style={{ position: "absolute", left: 820, top: 204 }}>
              <HeroMetricCard tag="AVG REBATE / STORE" sub="Per franchised NA unit!" accent="red" width={500}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={8}>
                  ~$25.5K
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <div style={{ position: "absolute", left: 1352, top: 204 }}>
              <HeroMetricCard tag="9-STORE OPERATOR" sub="Avg U.S. multi-unit check!" accent="ink" width={480}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={12}>
                  ~$229K
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/cash_brick_cutout.png"
              tag="PSYCHOLOGY FLIPPED OVERNIGHT"
              caption="When the average 9-store U.S. franchisee pockets over $200,000 in annual supply rebates, HQ stops feeling like a rival."
              right={88}
              bottom={84}
              width={1012}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3249}>
            <SafeKicker label="THE CO-OP LOOP · ALIGNING CORPORATE SCALE WITH LOCAL OWNERS" tone="ink" />
            <MarkerFlowDiagram
              title="HOW *50/50 REBATES* TURN A SUPPLIER INTO A CO-OP"
              subtitle="Audited DPZ FY2025 profit-sharing flow: full-basket purchasing funds scale savings & annual rebate checks"
              layout="horizontal"
              surface="cream"
              nodes={[
                { id: "r1", label: "100% FOOD", sub: "Voluntary pledge" },
                { id: "r2", label: "30 HUB SCALE", sub: "Bulk cheese & flour" },
                { id: "r3", label: "50% SURPLUS", sub: "$193.0M FY25 pool", isRed: true },
                { id: "r4", label: "~$25.5K CHECK", sub: "Per NA store / yr", isRed: true },
              ]}
              edges={[
                { from: "r1", to: "r2", label: ">99.5% Volume" },
                { from: "r2", to: "r3", label: "50/50 Split", isRed: true },
                { from: "r3", to: "r4", label: "Owner Cash", isRed: true },
              ]}
              x={88}
              y={176}
              width={1744}
              height={460}
              startFrame={-20}
              seed={3249}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep32/dough_ball_cutout.png"
              items={[
                { label: "MIDDLEMAN FRICTION", value: "ELIMINATED" },
                { label: "AVG STORE CHECK", value: "~$25,500 / YEAR", accent: true },
                { label: "SYSTEM RENEWAL RATE", value: "~99% RENEWALS", accent: true },
              ]}
              bottom={64}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3250}>
            <SafeKicker label="THE ALIGNED OPERATOR · WHY OWNERS STOP SHOPPING AROUND" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 204,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "stretch",
                gap: 40,
              }}
            >
              <HeroMetricCard tag="FY25 REBATE POOL" sub="50% pre-tax supply profit!" accent="light" width={510}>
                $193.0M
              </HeroMetricCard>
              <HeroMetricCard tag="AVG PER FR. STORE" sub="Annual supply check!" accent="red" width={510}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={8}>
                  ~$25.5K
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="AVG U.S. OPERATOR" sub="754 owners · ~9 stores each!" accent="ink" width={510}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={12}>
                  ~9 STORES
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/red_storefront_cutout.png"
              tag="CO-OP BUYING POWER"
              caption="An independent owner leaving for a third-party wholesaler forfeits their share of a $193.0M annual profit pool."
              left={88}
              bottom={80}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/cash_brick_cutout.png"
              tag="WIN-WIN INCENTIVE DESIGN"
              caption="Higher store volume boosts center efficiency, which grows both franchisee rebates and corporate royalties."
              right={88}
              bottom={80}
              width={844}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_cheese_formula_shield (1493..1933) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <SplitFootageDesk
            src="media/ep32/broll/broll_03_dough_balls_tray.mp4"
            startFrom={90}
            playbackRate={0.48}
            mode="fullbleed"
            kicker="DAIRY RISK SHIELD · HOW DOMINO'S NEUTRALIZES CHEESE SWINGS"
            badgeText="CME + FIXED MARKUP"
            badgeSub="Mozzarella is the #1 food cost — priced off the CME cheddar block plus a fixed dollar markup."
            brightness={1.06}
          >
            <BrollRedMarkerSpotNBE
              kind="bracket"
              x={420}
              y={220}
              width={1080}
              height={320}
              label="CME CHEDDAR BLOCK + FIXED $ MARKUP"
              startFrame={-6}
              durationFrames={S4[0].durationFrames + 24}
              seed={3251}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3252}>
            <SafeKicker label="THE CHEESE FORMULA · FIXED DOLLAR MARKUP OVER CME CHEDDAR BLOCK" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="SUPPLY CHAIN FOOD COST · #1 MOZZARELLA"
              leftValue={70.9}
              leftSuffix="%"
              leftDecimals={1}
              leftSub="Food = 70.9% of SC revenue (cheese #1 · single supplier thru Dec 2029)"
              unitCount={30}
              unitShape="box"
              rightEyebrow="DOMINO'S LEDGER SHIELD"
              rightStat="+$ FIXED"
              rightSub="Dollar profit per pound holds even when dairy spikes!"
              rightCutoutSrc="media/ep32/pizza_box_cutout.png"
              startFrame={-8}
              slamFrame={10}
              x={88}
              y={152}
              width={1744}
              height={555}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/thermal_receipt_cutout.png"
              items={[
                { label: "CHEESE INDEX", value: "CME CHEDDAR" },
                { label: "SC FOOD SHARE", value: "70.9% FOOD" },
                { label: "HQ SHIELD", value: "FIXED $ / LB", accent: true },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3253}>
            <SafeKicker label="COMMODITY PASS-THROUGH · PROTECTING HEADQUARTERS' DOLLAR MARGIN" tone="red" />
            <MarkerFlowDiagram
              title="HOW *CME + FIXED MARKUP* SHIELDS CORPORATE CASH"
              subtitle="DPZ FY2025 Form 10-K Item 1 — percentage margins flex with dairy prices while HQ dollar spread stays locked"
              layout="horizontal"
              surface="ink"
              nodes={[
                { id: "m1", label: "CME BLOCK", sub: "Market cheese rate" },
                { id: "m2", label: "+$ FIXED FEE", sub: "Per-pound markup", isRed: true },
                { id: "m3", label: "STORE BILL", sub: "Pass-through rate" },
                { id: "m4", label: "HQ $ SAFE", sub: "Protected spread", isRed: true },
              ]}
              edges={[
                { from: "m1", to: "m2", label: "Volatility" },
                { from: "m2", to: "m3", label: "Indexed Price", isRed: true },
                { from: "m3", to: "m4", label: "Stable $ / lb", isRed: true },
              ]}
              x={88}
              y={176}
              width={1744}
              height={460}
              startFrame={-20}
              seed={3253}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep32/pizza_box_cutout.png"
              items={[
                { label: "CHEESE SUPPLIER", value: "LOCKED THRU DEC 2029" },
                { label: "SUPPLY FOOD / LABOR", value: "70.9% / 8.9% OF SC" },
                { label: "DOLLAR SPREAD", value: "INSULATED PER LB", accent: true },
              ]}
              bottom={64}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={3254}>
            <SafeKicker label="THE DOUBLE LOCK · VOLUNTARY REBATES + COMMODITY SHIELD" tone="ink" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 200,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "stretch",
                gap: 40,
              }}
            >
              <HeroMetricCard tag="VOLUNTARY BUY-IN" sub="Zero legal mandate!" accent="ink" width={510}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={8}>
                  &gt;99.5%
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="50% REBATE POOL" sub="~$25.5K avg per NA store!" accent="light" width={510}>
                $193.0M
              </HeroMetricCard>
              <HeroMetricCard tag="CHEESE PRICING" sub="CME block + fixed dollar!" accent="ink" width={510}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={12}>
                  SHIELDED
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep32/pizza_box_cutout.png"
              tag="SELF-ENFORCING ECOSYSTEM"
              caption="Franchisees buy voluntarily for the $193M rebate pool, while CME + fixed markup shields corporate's dollar spread."
              left={88}
              bottom={228}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/cash_brick_cutout.png"
              tag="NEXT: INSIDE THE 3D DOUGH LOOP"
              caption="Now step onto the factory floor to trace how $57.4M in CapEx feeds rebates, $166K store EBITDA, and 5.5% royalties."
              right={88}
              bottom={228}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep32/dough_ball_cutout.png"
              items={[
                { label: "BUY-IN PARTICIPATION", value: ">99.5% VOLUNTARY" },
                { label: "REBATE CHECK POOL", value: "$193.0M (FY25)" },
                { label: "DAIRY PROTECTION", value: "CME + FIXED $", accent: true },
              ]}
              bottom={64}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
