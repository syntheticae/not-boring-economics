import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import {
  EditorialBarChart,
  MarkerFlowDiagram,
  MarkerWaterfallChart,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { DigitalTollRegistryBoard } from "../../../components/nbe/DigitalTollRegistryBoard";
import {
  ContrastPenTag,
  CutoutSpecimenStrip,
  HeroMetricCard,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../components/ep25Ui";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp25Chapter, sliceSubShots } from "./chapterHelpers";

const CH02 = getEp25Chapter("ch02");
const B1 = getBeat(CH02, "wholesale_price_lock"); // 0..868 (868f)
const B2 = getBeat(CH02, "bet_digital_toll_board"); // 868..1618 (750f)
const B3 = getBeat(CH02, "aftermarket_myth"); // 1618..2118 (500f)
const B4 = getBeat(CH02, "expired_auction_bonus"); // 2118..2740 (622f)

const S1 = sliceSubShots(B1, 126); // [124, 124, 124, 124, 124, 124, 124]
const S2 = sliceSubShots(B2, 126); // [125, 125, 125, 125, 125, 125]
const S3 = sliceSubShots(B3, 126); // [125, 125, 125, 125]
const S4 = sliceSubShots(B4, 126); // [125, 125, 124, 124, 124]

/**
 * 6 unique daylight B-roll shots, 0 within-chapter repeats, 0 overlap with Ch01 or Ch03:
 * S1[0](124, broll_07_macbook_typing) + S1[4](124, broll_14_cash_counting)
 * + S2[1](125, broll_08_ethernet_patch) + S3[0](125, broll_05_beach_waves)
 * + S4[0](125, broll_11_jet_runway) + S4[3](124, broll_15_road_roller)
 * = 747f (27.3% of 2740f).
 */
export const brollDurationFrames = 747;

export const Ep25Ch02TollMath: React.FC = () => {
  const sfxCues = buildBeatSfx(CH02.beats, [
    { frame: B2.startFrame + S2[0].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[0].startFrame + 14, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 16 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[2].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH02.voSrc}
        bgmSrc={CH02.bgmSrc}
        bgmMode="master"
        totalFrames={CH02.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH02.beats)}
        silenceDips={[{ startFrame: B2.startFrame - 14, endFrame: B2.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: wholesale_price_lock (0..868) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep25/broll/broll_07_macbook_typing.mp4"
          mode="fullbleed"
          kicker="CHAPTER 02 · INSIDE THE MANDATORY TWO-YEAR TOLLBOOTH"
          badgeText="FOLLOW YOUR CARD SWIPE"
          badgeSub="Type a startup name into GoDaddy or Namecheap — and Anguilla flips standard domain rules upside down."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/ai_keycap_cutout.png"
            label=".COM vs .AI"
            sublabel="16x wholesale gap!"
            position="top-right"
            stickerSize={196}
            startFrame={8}
            durationFrames={106}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={201}>
            <SafeKicker label="WHOLESALE CHECKOUT COMPARISON · .COM vs .AI" tone="ink" />
            <ComparisonScaleBoard
              leftEyebrow="STANDARD .COM REGISTRATION"
              leftValue={10}
              leftPrefix="~$ "
              leftSuffix=" / 1 YR"
              leftSub="Low single-year wholesale fee near $10 — founders can test an idea cheaply for 12 months"
              unitCount={2}
              unitShape="coin"
              rightEyebrow="ANGUILLA .AI MANDATORY LEASE"
              rightStat="$160 / 2 YRS"
              rightSub="No 12-month option! Mandatory 2-year upfront floor on every registration, renewal, and transfer."
              rightCutoutSrc="media/nbe/tollgate_booth_cutout.png"
              startFrame={0}
              slamFrame={14}
              x={88}
              y={192}
              width={1744}
              height={730}
            />
            <SourceBadge tag="TARIFF RULES" text="Verisign .com Wholesale (~$10.26) vs Anguilla .ai ($160 / 2-Yr)" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={202}>
            <SafeKicker label="THE UPFRONT CASH MULTIPLIER · ZERO 12-MONTH TRIALS" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 204 }}>
              <EditorialBarChart
                title="HOW ANGUILLA LOCKED *2-YEAR* CASH UPFRONT"
                subtitle="Wholesale vs typical retail startup checkout price for one brand-new .ai address (March 2026)"
                rows={[
                  { label: "Standard .com Wholesale (1 Year)", value: 10.26, displayValue: "~$10 / 1 yr" },
                  { label: "Previous .ai Wholesale Minimum (2 Years)", value: 140, displayValue: "$140 / 2 yrs", note: "Pre-Mar 2026" },
                  { label: "New .ai Wholesale Minimum (Mar 5, 2026)", value: 160, displayValue: "$160 / 2 yrs", isRed: true, note: "+14.3% hike" },
                  { label: "Typical Retail Checkout (GoDaddy / Namecheap)", value: 195, displayValue: "~$170–$200", note: "Retail markup" },
                ]}
                surface="ink"
                framed={false}
                width={1744}
                height={660}
                startFrame={2}
                rowStaggerFrames={10}
                barDurationFrames={18}
                seed={202}
              />
            </div>
            <SourceBadge tag="MAR 5, 2026 HIKE" text="Anguilla .ai Wholesale Raised From $140 to $160 / 2 Years" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={203}>
            <SafeKicker label="EVERY TRANSACTION TRIGGERS THE 2-YEAR GATE" tone="red" />
            <ThermalReceipt
              header="REGISTRAR WHOLESALE INVOICE"
              subHeader="ANGUILLA .AI REGISTRY · EFFECTIVE MAR 5, 2026"
              items={[
                { label: "New Registration (2-Yr Min)", price: "$160.00", sublabel: "Cannot buy 1-year test" },
                { label: "2-Year Renewal (2-Yr Min)", price: "$160.00", sublabel: "Upfront renewal gate" },
                { label: "Domain Transfer (2-Yr Min)", price: "$160.00", sublabel: "Extends lease +2 years" },
                { label: "Typical Retail Price Paid", price: "~$200.00", sublabel: "Registrar adds retail margin" },
              ]}
              footer="FRONT-LOADED CASH FLOW ON EVERY STARTUP CHECKOUT"
              circleIndex={0}
              circleStartFrame={20}
              x={110}
              y={192}
              width={650}
              printStartFrame={0}
              framesPerLine={6}
            />
            <div style={{ position: "absolute", left: 826, top: 214, width: 980 }}>
              <HeroMetricCard tag="MARCH 2026 WHOLESALE HIKE" sub="Every new signup, renewal & transfer!" accent="red" width={510}>
                <RedPenWrap mode="underline" padY={10} color="#FFFFFF" startFrame={14}>$160 MIN</RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/ai_keycap_cutout.png"
              tag="WHOLESALE vs RETAIL SPLIT"
              caption="Anguilla collects the $160 wholesale gate; registrars like Namecheap or GoDaddy add their retail margin on top."
              right={88}
              bottom={166}
              width={920}
            />
            <SourceBadge tag="REGISTRY TARIFF" text="Mandatory 2-Year Minimum Wholesale Policy" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep25/broll/broll_14_cash_counting.mp4"
          mode="fullbleed"
          kicker="CASH-FLOW ENGINE · FRONT-LOADED TREASURY FLOAT"
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="UPFRONT CHECKOUT COST"
            unitLabel="MINIMUM COMMITMENT"
            bars={[
              { label: ".com Wholesale (1 Yr)", value: 10, displayValue: "~$10" },
              { label: ".ai Wholesale (2 Yrs)", value: 160, displayValue: "$160", isRed: true },
              { label: ".ai Retail (2 Yrs)", value: 200, displayValue: "~$200" },
            ]}
            position="bottom-right"
            tone="paper"
            startFrame={8}
            durationFrames={106}
          />
          <ContrastPenTag
            text="Retailers charge ~$200 — Anguilla locks $160 wholesale!"
            left={88}
            bottom={84}
            fontSize={38}
            startFrame={12}
            tone="ink"
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={205}>
            <SafeKicker label="THE SCALE TRIGGER · PAST ONE MILLION SITES" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 230, width: 1744, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 40 }}>
              <SplitFlapCounterNBE
                label="ACTIVE .AI DOMAINS WORLDWIDE (JAN 2026)"
                fromValue="48,000 (2018)"
                toValue="1,000,000+"
                flipFrame={12}
                flipDuration={18}
                tone="ink"
                width={860}
                fontSize={86}
              />
              <HeroMetricCard tag="THE 5-YEAR OPERATOR DEAL" sub="Now trace who keeps every dollar!" accent="light" width={510}>
                <RedPenWrap mode="circle" padY={12} startFrame={20}>90% / 10%</RedPenWrap>
              </HeroMetricCard>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/tollgate_booth_cutout.png"
              items={[
                { label: "ACTIVE NAMES (JAN 2026)", value: "1,000,000+ .AI", accent: true },
                { label: "OPERATOR PARTNER", value: "IDENTITY DIGITAL" },
                { label: "NEXT BOARD", value: "FULL FEE SPLIT LEDGER", accent: true },
              ]}
              bottom={84}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[6].startFrame} durationInFrames={S1[6].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={206}>
            <SafeKicker label="NEXT: THE SOVEREIGN DIGITAL TOLLBOARD" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 218, width: 1120 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 74, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Trace One $160 Checkout From Startup Card to Island Budget.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 22 }}>
                Two rules turned a tiny registry into a sovereign fiscal engine...
              </div>
            </div>
            <ForensicStamp
              topLabel="SOVEREIGN REGISTRY MODEL"
              text="90% CAPTURE"
              subLabel="TRADE EST. · GUARANTEED FLOOR"
              x={1248}
              y={322}
              width={560}
              rotationDeg={-3.5}
              startFrame={10}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/coral_island_cutout.png"
              items={[
                { label: "CONTRACT TERM", value: "5-YEAR REV-SHARE" },
                { label: "RISK FLOOR", value: "GUARANTEED MINIMUM", accent: true },
                { label: "POPULATION DIVISOR", value: "~15,000 RESIDENTS" },
              ]}
              bottom={84}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: bet_digital_toll_board (868..1618) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={207}>
              <div style={{ position: "absolute", left: 88, top: 76 }}>
                <DigitalTollRegistryBoard width={1744} startFrame={-18} stampFrame={14} />
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep25/broll/broll_08_ethernet_patch.mp4"
          mode="fullbleed"
          kicker="IDENTITY DIGITAL DEAL · OCT 2024 AGREEMENT"
          badgeText="GLOBAL SERVER BACKBONE"
          badgeSub="Identity Digital runs global DNS uptime & security for roughly ~10% while Anguilla keeps ~90% (trade est.)."
          brightness={1.06}
        >
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={1060}
            y={240}
            width={700}
            height={320}
            label="~10% OPERATOR · ~90% ANGUILLA"
            startFrame={10}
            durationFrames={104}
            seed={208}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={209}>
            <SafeKicker label="THE $160 WHOLESALE WATERFALL · WHO GETS WHAT" tone="red" />
            <MarkerWaterfallChart
              title="SPLITTING ONE *$160* WHOLESALE FEE"
              subtitle="Indicative split of Anguilla's mandatory 2-year wholesale toll (trade reports: ~90% / ~10%)"
              steps={[
                { label: "Wholesale Gate", delta: 160, displayValue: "$160", kind: "start" },
                { label: "DNS Operator (~10%)", delta: -16, displayValue: "-$16", kind: "negative" },
                { label: "Anguilla Treasury", delta: 144, displayValue: "~$144", kind: "total", isRed: true },
              ]}
              x={88}
              y={192}
              width={1180}
              height={660}
              startFrame={4}
              seed={209}
            />
            <div style={{ position: "absolute", right: 88, top: 240, width: 510 }}>
              <HeroMetricCard tag="GUARANTEED FLOOR" sub="Downside protected in the 5-yr contract!" accent="ink" width={500}>
                ~90% KEEP
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/tollgate_booth_cutout.png"
              tag="TRADE REPORT CAVEAT"
              caption="Exact fee-share percentages are confidential; industry disclosures report ~90% sovereign share with a minimum floor."
              right={88}
              bottom={166}
              width={560}
            />
            <SourceBadge tag="CONTRACT STRUCTURE" text="Oct 2024 5-Yr Identity Digital Partnership" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={210}>
            <SafeKicker label="SMALL DENOMINATOR EFFECT · POPULATION ~15,000" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 200 }}>
              <EditorialBarChart
                title="HOW .AI CLIMBED FROM *21%* TO *51.5%*"
                subtitle="Share of Anguilla's government revenue funded by .ai domain fees (ECCB & MoF records)"
                rows={[
                  { label: "2023 Actual (EC$87.0M / $32.2M)", value: 21.1, displayValue: "21.1%" },
                  { label: "2024 Actual (EC$104.25M / $38.6M)", value: 22.4, displayValue: "22.4%" },
                  { label: "2025 Actual (EC$230.5M / $85.4M)", value: 40.0, displayValue: "40.0%" },
                  { label: "2027 Passed Budget (EC$361.9M / $134.0M)", value: 51.5, displayValue: "51.5%", isRed: true, note: "Over half!" },
                ]}
                surface="cream"
                framed={false}
                width={1744}
                height={660}
                startFrame={2}
                rowStaggerFrames={10}
                barDurationFrames={18}
                seed={210}
              />
            </div>
            <SourceBadge tag="ECCB & GOA" text="2023–2025 Actuals & Nov 2026 Passed 2027 Budget" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={211}>
            <SafeKicker label="THE SMALL-ISLAND LEVERAGE MULTIPLIER" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 222, width: 1744, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 36 }}>
              <HeroMetricCard tag="GLOBAL DEMAND POOL" sub="World's AI startups & tech firms" accent="light" width={510}>
                1,000,000+
              </HeroMetricCard>
              <HeroMetricCard tag="ISLAND POPULATION" sub="Divided across 35 sq miles" accent="ink" width={480}>
                ~15,000
              </HeroMetricCard>
              <HeroMetricCard tag="STATE BUDGET SHARE" sub="From one-fifth to over half!" accent="light" width={510}>
                <RedPenWrap mode="underline" padY={10} startFrame={16}>51.5%</RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/coral_island_cutout.png"
              tag="SMALL-DENOMINATOR LEVERAGE"
              caption="1,000,000+ global buyers divided across ~15,000 residents pushed .ai from 21.1% to 51.5% of the state budget!"
              left={88}
              bottom={84}
              width={1160}
            />
            <SourceBadge tag="ECCB & GOA" text="1M+ Active .ai ÷ ~15,000 Residents -> 51.5% Budget" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={212}>
            <SafeKicker label="FACT-CHECK · PRIMARY TOLL vs RESALE HYPE" tone="red" />
            <MarkerFlowDiagram
              title="PRIMARY *REGISTRY* vs PRIVATE *AFTERMARKET*"
              subtitle="Why Anguilla doesn't pocket every million-dollar domain flip you see in tech news"
              layout="horizontal"
              nodes={[
                { id: "p1", label: "NEW SIGNUP", sub: "$160 wholesale", isRed: true },
                { id: "p2", label: "ANGUILLA", sub: "Keeps primary toll", isRed: true },
                { id: "s1", label: "PRIVATE FLIP", sub: "bot.ai $1.2M" },
                { id: "s2", label: "BROKERS", sub: "$0 to island" },
              ]}
              edges={[
                { from: "p1", to: "p2", label: "~90% Gov Share", isRed: true },
                { from: "s1", to: "s2", label: "Private Escrow" },
              ]}
              x={88}
              y={212}
              width={1744}
              height={540}
              startFrame={4}
              seed={212}
            />
            <SourceBadge tag="MARKET STRUCTURE" text="Primary Registry Gate vs Secondary Broker Resale" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: aftermarket_myth (1618..2118) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep25/broll/broll_05_beach_waves.mp4"
          mode="fullbleed"
          kicker="AFTERMARKET FACT CHECK · DON'T CONFUSE TWO MARKETS"
          badgeText="PRIVATE FLIPS = $0 TO ISLAND"
          badgeSub="When bot.ai sells for $1.2M or you.ai for $700K in private resale, Anguilla doesn't touch that check."
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="PRIVATE RESALE HEADLINES"
            unitLabel="TO ANGUILLA: $0"
            bars={[
              { label: "bot.ai Private Sale", value: 1200, displayValue: "$1.2M (Brokers)" },
              { label: "you.ai Private Sale", value: 700, displayValue: "$700K (Brokers)" },
              { label: "Anguilla Cut of Flip", value: 1, displayValue: "$0!", isRed: true },
            ]}
            position="top-right"
            tone="ink"
            startFrame={8}
            durationFrames={106}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={16}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={213}>
              <SafeKicker label="SECONDARY MARKET · BROKERS & SPECULATORS KEEP THE FLIP" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 204 }}>
                <EditorialBarChart
                  title="WHO POCKETS *HEADLINE* .AI SALES?"
                  subtitle="Private aftermarket flips vs Anguilla's actual primary wholesale fee"
                  rows={[
                    { label: "bot.ai (Private Secondary Flip -> Brokers)", value: 1200, displayValue: "$1,200,000", note: "$0 to Anguilla" },
                    { label: "you.ai (Private Secondary Flip -> Brokers)", value: 700, displayValue: "$700,000", note: "$0 to Anguilla" },
                    { label: "Expired-Name Registry Auction Peak (GoA)", value: 405, displayValue: "$405,000", isRed: true, note: "Direct to island!" },
                  ]}
                  surface="ink"
                  framed={false}
                  width={1744}
                  height={620}
                  startFrame={2}
                  rowStaggerFrames={12}
                  barDurationFrames={18}
                  seed={213}
                />
              </div>
              <SourceBadge tag="TRADE & GOA" text="Private Broker Sales vs IT Minister Expired-Auction Record" right={88} bottom={84} dark />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={214}>
            <SafeKicker label="PRIMARY GATE vs SECONDARY BROKERAGE" tone="ink" />
            <ComparisonScaleBoard
              leftEyebrow="PRIVATE AFTERMARKET FLIPS"
              leftValue={0}
              leftPrefix="$ "
              leftSuffix=" TO ISLAND"
              leftSub="Private domain speculators & brokers capture resale spreads on bot.ai ($1.2M) and you.ai ($700K)"
              unitCount={6}
              unitShape="card"
              rightEyebrow="ANGUILLA PRIMARY + EXPIRED AUCTIONS"
              rightStat="100% SOVEREIGN"
              rightSub="Anguilla wins through high-volume $160 2-year renewals PLUS direct auctions of lapsed names!"
              rightCutoutSrc="media/nbe/ai_keycap_cutout.png"
              startFrame={0}
              slamFrame={14}
              x={88}
              y={192}
              width={1744}
              height={730}
            />
            <SourceBadge tag="REGISTRY ECONOMICS" text="Volume Toll + Expired-Name Backstop" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={215}>
            <SafeKicker label="THE SMART BACKSTOP · LAPSED STARTUP NAMES" tone="ink" />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/nbe/ai_keycap_cutout.png"
              backgroundWord="AUCTION"
              backgroundWordColor="#FFFFFF"
              x={88}
              y={132}
              width={1744}
              height={660}
              cutoutWidth={440}
              startFrame={0}
            />
            <LowerLedgerAnchor
              items={[
                { label: "STARTUP SHUTS DOWN", value: "NAME EXPIRES" },
                { label: "STANDARD REGISTRY", value: "RELEASES AT $160" },
                { label: "ANGUILLA BACKSTOP", value: "DIRECT PUBLIC AUCTION", accent: true },
              ]}
              bottom={84}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: expired_auction_bonus (2118..2740) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep25/broll/broll_11_jet_runway.mp4"
          mode="fullbleed"
          kicker="EXPIRED-NAME BACKSTOP · ZERO LEAKAGE AT THE BACK DOOR"
          badgeText="DIRECT REGISTRY AUCTIONS"
          badgeSub="When a startup folds or forgets to renew a prized .ai domain, Anguilla auctions it directly — never at $160."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/tollgate_booth_cutout.png"
            label="$405K PEAK"
            sublabel="Single expired auction!"
            position="top-right"
            stickerSize={196}
            startFrame={8}
            durationFrames={106}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={216}>
            <SafeKicker label="OFFICIAL DISCLOSURE · EXPIRED-NAME RECORD" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="ANGUILLA MINISTRY OF INFRASTRUCTURE & IT · DOMAIN AUCTION REPORT"
              filingMeta="REPORTED BY IT MINISTER JOSÉ VANTERPOOL (2025)"
              excerptLines={[
                {
                  text: "Instead of returning dropped .ai domains to registrars at standard wholesale, the registry auctions expired names directly.",
                  highlightPhrase: "auctions expired names directly",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "One single expired .ai domain fetched $405,000 at official registry auction — paid straight into Anguilla's domain ledger.",
                  highlightPhrase: "$405,000 at official registry auction",
                  highlightColor: "red",
                  highlightFrame: 18,
                },
              ]}
              marginNote="2,531x the standard wholesale fee!"
              x={140}
              y={202}
              width={1460}
              startFrame={-8}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/ai_keycap_cutout.png"
              items={[
                { label: "FRONT GATE", value: "$160 / 2-YR MINIMUM" },
                { label: "BACK GATE (DROPS)", value: "DIRECT REGISTRY AUCTION", accent: true },
                { label: "RECORD SINGLE DROP", value: "$405,000", accent: true },
              ]}
              bottom={84}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={16}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={217}>
              <SafeKicker label="TWO-GATE MONETIZATION · FRONT & BACK" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 196, width: 1744, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 40 }}>
                <SplitFlapCounterNBE
                  label="SINGLE EXPIRED .AI REGISTRY AUCTION PEAK"
                  fromValue="$160 BASE"
                  toValue="$405,000"
                  flipFrame={-4}
                  flipDuration={10}
                  tone="red"
                  width={820}
                  fontSize={92}
                />
                <HeroMetricCard tag="FRONT GATE + BACK GATE" sub="New founders pay in; lapsed drops pay out!" accent="light" width={510}>
                  2 GATES
                </HeroMetricCard>
              </div>
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 526,
                  backgroundColor: "rgba(253,253,251,0.96)",
                  border: `3px solid ${NBE_COLORS.red}`,
                  borderLeft: `10px solid ${NBE_COLORS.red}`,
                  padding: "22px 30px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 32,
                  boxShadow: "0 18px 36px rgba(0,0,0,0.34)",
                }}
              >
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, letterSpacing: 1.6, color: NBE_COLORS.red }}>
                    ANGUILLA REGISTRY BACKSTOP · IT MINISTER DISCLOSURE (2025)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 32, fontWeight: 900, color: NBE_COLORS.ink, marginTop: 6 }}>
                    One Expired Drop Auctioned for 2,531× the Standard $160 Toll.
                  </div>
                  <div style={{ marginTop: 14, display: "flex", alignItems: "center", gap: 18 }}>
                    <div style={{ width: 92, height: 14, backgroundColor: NBE_COLORS.ink }} />
                    <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 700, color: NBE_COLORS.ink }}>Standard Gate: $160</span>
                    <div style={{ flex: 1, height: 18, backgroundColor: NBE_COLORS.red }} />
                    <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 800, color: NBE_COLORS.red }}>Peak Drop Auction: $405,000</span>
                  </div>
                </div>
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/tollgate_booth_cutout.png"
                items={[
                  { label: "GATE 1: NEW + RENEWAL", value: "$160 WHOLESALE (2-YR)" },
                  { label: "GATE 2: EXPIRED DROPS", value: "DIRECT PUBLIC AUCTIONS", accent: true },
                  { label: "NEXT QUESTION", value: "HOW DID ANGUILLA GET .AI?" },
                ]}
                bottom={84}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep25/broll/broll_15_road_roller.mp4"
          startFrom={45}
          mode="fullbleed"
          kicker="TWO-SIDED TOLLBOOTH · BUILT BY ACCIDENT IN 1995"
          badgeText="NEW BUYERS & LAPSED BUYERS"
          badgeSub="New founders pay at the front gate, and lapsed names pay at the back — all traced back to one 1995 email."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B4.startFrame + S4[4].startFrame} durationInFrames={S4[4].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={218}>
            <SafeKicker label="NEXT CHAPTER · REWIND TO FEBRUARY 1995" tone="ink" />
            <ForensicStamp
              topLabel="CHAPTER 03 · ORIGIN FILE"
              text="FEBRUARY 1995"
              subLabel="ONE $470/MO RENT + ONE VOLUNTEER EMAIL"
              x={510}
              y={292}
              width={900}
              rotationDeg={-3.2}
              startFrame={10}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/coral_island_cutout.png"
              items={[
                { label: "RFC 1591 AUTHOR", value: "JON POSTEL (IANA)" },
                { label: "VOLUNTEER MANAGER", value: "VINCE CATE ($470 RENT)", accent: true },
                { label: "UNPAID SERVICE", value: "ALMOST 3 DECADES" },
              ]}
              bottom={84}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
