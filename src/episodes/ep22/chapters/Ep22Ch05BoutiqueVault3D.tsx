import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import type { DioramaEditorialLayerProps } from "../../../components/nbe/DioramaEditorialLayer";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerWaterfallChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PnLStatement } from "../../../components/nbe/PnLStatement";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { BoutiqueVaultDiorama } from "../../../components/nbe/BoutiqueVaultDiorama";
import {
  ContrastPenTag,
  CutoutSpecimenStrip,
  HeroMetricCard,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../components/ep22Ui";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp22Chapter, sliceSubShots } from "./chapterHelpers";

const CH05 = getEp22Chapter("ch05");
const B1 = getBeat(CH05, "online_ban_fine"); // 0..703 (703f)
const B2 = getBeat(CH05, "boutique_vault_diorama_3d"); // 703..1285 (582f)
const B3 = getBeat(CH05, "rcpo_trust_premium"); // 1285..2187 (902f)

const S1 = sliceSubShots(B1, 122); // 6 shots: [118, 118, 117, 117, 117, 116]
const DIORAMA_3D_FRAMES = 452; // Single unbroken kinetic 3D hold (15.07s) with evolving DioramaEditorialLayer
const DIORAMA_TAIL_BROLL_FRAMES = Math.max(60, B2.durationFrames - DIORAMA_3D_FRAMES); // 130f
const S3 = sliceSubShots(B3, 132); // 7 shots: [129, 129, 129, 129, 129, 129, 128]

/**
 * 7 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](118, broll_10_legal_gavel) + S1[2](117, broll_06_phone_browse) + S1[5](116, broll_01_watch_green)
 * + B2 tail(130, broll_08_diamond_rings)
 * + S3[1](129, broll_04_cash_fan) + S3[4](129, broll_05_cash_count) + S3[6](128, broll_11_geneva_bridge)
 * = 867f (39.6% of 2187f).
 */
export const brollDurationFrames = 867;

const VAULT_EDITORIAL: Omit<DioramaEditorialLayerProps, "width" | "height" | "localFrame"> = {
  showLedgerGrid: true,
  notes: [
    {
      badge: "BUCHERER TAKEOVER (2023–24)",
      text: "100+ global stores\n+ Tourneau in the US!",
      x: 74,
      y: 300,
      arrowStartX: 360,
      arrowStartY: 362,
      targetX: 645,
      targetY: 505,
      curveOffset: -24,
      startFrame: 20,
      endFrame: 158,
      fontSize: 38,
      rotationDeg: -2.2,
      maxWidth: 280,
      seed: 511,
    },
    {
      badge: "MAY 2025 RULE CUT",
      text: "Watches just 2 yrs old\nnow earn the seal!",
      x: 74,
      y: 488,
      arrowStartX: 374,
      arrowStartY: 545,
      targetX: 878,
      targetY: 540,
      curveOffset: 38,
      startFrame: 152,
      endFrame: 298,
      fontSize: 38,
      rotationDeg: -1.8,
      maxWidth: 285,
      seed: 512,
    },
    {
      badge: "SKIP THE WAITLIST",
      text: "Official boutique resale\nwith Swiss guarantee!",
      x: 74,
      y: 256,
      arrowStartX: 392,
      arrowStartY: 300,
      targetX: 1185,
      targetY: 445,
      curveOffset: -135,
      startFrame: 292,
      endFrame: 444,
      fontSize: 38,
      rotationDeg: -1.8,
      maxWidth: 305,
      seed: 513,
    },
  ],
  markers: [
    {
      kind: "circle",
      x: 840,
      y: 390,
      width: 220,
      height: 185,
      startFrame: 120,
      endFrame: 285,
      strokeWidth: 5.5,
      seed: 514,
    },
  ],
  stickers: [
    {
      src: "media/ep22/cpo_wax_seal_cutout.png",
      label: "OFFICIAL RCPO SEAL",
      sublabel: "Factory serviced!",
      position: "top-right",
      startFrame: 102,
      durationFrames: 148,
      stickerSize: 162,
      accent: "red",
      seed: 515,
    },
  ],
  miniChart: {
    title: "RCPO GLOBAL SCALE",
    unitLabel: "WATCHCHARTS / MS",
    bars: [
      { label: "2025 Est. Sales", value: 500, displayValue: "$500M" },
      { label: "Q3 '26 Run Rate", value: 916, displayValue: "~$1B PACE", isRed: true },
      { label: "Certified Stock", value: 740, displayValue: "11,300+" },
    ],
    position: "mid-right",
    tone: "ink",
    startFrame: 242,
    durationFrames: 202,
    width: 398,
  },
  stamp: {
    topLabel: "OFFICIAL RESALE CONTROL",
    text: "RCPO VAULT",
    subLabel: "100% DEALER RETAIL PROFIT",
    x: 1466,
    y: 64,
    width: 380,
    rotationDeg: -3.5,
    startFrame: 348,
  },
};

export const Ep22Ch05BoutiqueVault3D: React.FC = () => {
  const sfxCues = buildBeatSfx(CH05.beats, [
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + 20, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + 102, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B2.startFrame + 242, src: "audio/sfx/sfx_paper_slide.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + 348, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[0].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH05.voSrc}
        bgmSrc={CH05.bgmSrc}
        bgmMode="master"
        totalFrames={CH05.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH05.beats)}
        silenceDips={[{ startFrame: B2.startFrame - 16, endFrame: B2.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: online_ban_fine (0..703) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep22/broll/broll_10_legal_gavel.mp4"
          mode="fullbleed"
          kicker="CHAPTER 05 · GUARDING THE BOUTIQUE DOOR"
          badgeText="€91.6 MILLION FINE"
          badgeSub="France's competition authority fined Rolex for banning online sales for over a decade."
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/gavel_cutout.png"
            label="DECISION 23-D-13"
            sublabel="France Antitrust · Dec 2023"
            position="top-right"
            startFrame={10}
            durationFrames={98}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={502}>
            <SafeKicker label="OFFICIAL REGULATORY RULING · FRANCE (DEC 19, 2023)" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="AUTORITÉ DE LA CONCURRENCE · DECISION 23-D-13"
              filingMeta="ROLEX FRANCE SAS / ROLEX HOLDING SA / FONDATION HANS WILSDORF"
              excerptLines={[
                {
                  text: "Sanctioned €91,600,000 (~$100M) for prohibiting authorized retailers",
                  highlightPhrase: "€91,600,000",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "from selling Rolex watches online for more than 10 years under Article IV.3.b.",
                  highlightPhrase: "for more than 10 years",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
                {
                  text: "Authority rejected counterfeit defense — noting Rolex permits online RCPO sales.",
                },
              ]}
              marginNote="Control the showroom at all costs!"
              x={140}
              y={220}
              width={1420}
              startFrame={-8}
            />
            <SourceBadge tag="ANTITRUST" text="autoritedelaconcurrence.fr · Decision 23-D-13" left={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep22/broll/broll_06_phone_browse.mp4"
          mode="fullbleed"
          kicker="ZERO 'ADD TO CART' BUTTONS"
          badgeText="OFFLINE CONTROL"
          badgeSub="Rolex wanted every buyer walking inside controlled marble boutiques."
        >
          <BrollRedMarkerSpotNBE
            x={940}
            y={310}
            width={440}
            height={165}
            label="No online checkout!"
            startFrame={10}
            durationFrames={96}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={504}>
            <SafeKicker label="THE RETAIL CONTROL STRATEGY" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 76, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Never Click{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color="#FFFFFF">
                  <span>Buy</span>
                </RedPenWrap>{" "}
                in a Shopping Cart. Always Step Inside.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 24 }}>
                Controlling the physical doorway preserves every ounce of allocation power!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 226 }}>
              <HeroMetricCard tag="FRENCH ANTITRUST FINE" sub="10+ year online sales ban" accent="ink" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color={NBE_COLORS.red}>
                  <span>€91.6M</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/gavel_cutout.png"
              tag="DECISION 23-D-13"
              caption="Even a €91.6M fine didn't stop Geneva from taking direct retail control."
              left={88}
              bottom={132}
              width={660}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={505}>
            <SafeKicker label="NEXT MOVE · VERTICAL INTEGRATION" tone="ink" />
            <ThermalReceipt
              header="ROLEX RETAIL PLAYBOOK"
              subHeader="TWO BOLD 2023–2026 MOVES"
              items={[
                { label: "1. ACQUIRED BUCHERER", price: "100+ DOORS" },
                { label: "   INCLUDING US TOURNEAU", price: "DIRECT CONTROL" },
                { label: "2. SCALED ROLEX CPO", price: "2-YEAR RULE" },
                { label: "   SKIP THE WAITLIST", price: "OFFICIAL SEAL" },
              ]}
              circleIndex={2}
              circleStartFrame={10}
              printStartFrame={-45}
              x={88}
              y={214}
              width={820}
              rotationDeg={-0.9}
              footer="STEP INSIDE THE 3D BOUTIQUE & RESALE VAULT MODEL"
            />
            <div style={{ position: "absolute", right: 88, top: 242 }}>
              <HeroMetricCard tag="BUCHERER DEAL" sub="Biggest global retail partner bought!" accent="red" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color="#FFFFFF">
                  <span>100+</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep22/broll/broll_01_watch_green.mp4"
          mode="fullbleed"
          kicker="DIRECT RETAIL + OFFICIAL PRE-OWNED"
          badgeText="CAPTURING RESALE"
          badgeSub="Inside the new machine that turns second-hand watches into boutique assets."
        />
      </Sequence>

      {/* ==================== BEAT 2: boutique_vault_diorama_3d (703..1285) ==================== */}
      <Sequence from={B2.startFrame} durationInFrames={DIORAMA_3D_FRAMES}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <BoutiqueVaultDiorama
            width={1920}
            height={1080}
            mode="allocation_wall"
            startFrame={0}
            sweepDurationFrames={DIORAMA_3D_FRAMES}
            showCallouts
            showLedgerGrid
            editorialLayer={VAULT_EDITORIAL}
          />
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + DIORAMA_3D_FRAMES} durationInFrames={DIORAMA_TAIL_BROLL_FRAMES}>
        <SplitFootageDesk
          src="media/ep22/broll/broll_08_diamond_rings.mp4"
          mode="fullbleed"
          kicker="OFFICIAL BOUTIQUE PRE-OWNED · ZERO WAITLIST"
          badgeText="WALK OUT TODAY"
          badgeSub="Authenticated, factory-serviced Rolex watches — sold directly inside official stores."
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep22/cpo_wax_seal_cutout.png"
            label="2-YEAR GUARANTEE"
            sublabel="Official Swiss tag!"
            position="top-right"
            startFrame={10}
            durationFrames={106}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 3: rcpo_trust_premium (1285..2187) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={521}>
              <SafeKicker label="THE CERTIFIED PRE-OWNED TRUST MARKUP (2026)" tone="ink" />
              <MarkerWaterfallChart
                title="Why Buyers Pay +23% to +30% Extra for the Official Wax Seal"
                subtitle="MEDIAN RCPO PREMIUM OVER NON-CERTIFIED GRAY DEALERS (WATCHCHARTS / MORGAN STANLEY Q2 2026)"
                steps={[
                  { label: "Gray Market", delta: 15.0, displayValue: "$15.0K", kind: "start" },
                  { label: "Swiss Service", delta: 1.2, displayValue: "+$1.2K", kind: "positive" },
                  { label: "Trust & Seal", delta: 2.6, displayValue: "+$2.6K", kind: "positive", isRed: true },
                  { label: "RCPO Tag", delta: 18.8, displayValue: "$18.8K+", kind: "total", isRed: true },
                ]}
                x={88}
                y={212}
                width={1720}
                height={640}
                startFrame={-12}
              />
              <SourceBadge tag="WATCHCHARTS" text="Morgan Stanley & WatchCharts Q2 2026 RCPO Audit (+22.6%–30.2%)" left={88} bottom={62} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep22/broll/broll_04_cash_fan.mp4"
          mode="fullbleed"
          kicker="EXPLOSIVE RESALE GROWTH · 2025 → 2026"
          badgeText="$500M → $1B PACE"
          badgeSub="Q3 2026 alone hit a record $229M across 157 participating retailers."
        >
          <BrollFloatingStatChartNBE
            title="RCPO ANNUALIZED TRAJECTORY"
            unitLabel="USD MILLIONS"
            bars={[
              { label: "2025 Full Year", value: 500, displayValue: "$500M" },
              { label: "Q3 '26 Annualized", value: 916, displayValue: "~$1B PACE", isRed: true },
            ]}
            position="top-right"
            tone="paper"
            startFrame={8}
            durationFrames={108}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={523}>
            <SafeKicker label="THE PAPER-AND-SEAL ECONOMICS" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep22/cpo_wax_seal_cutout.png"
              cutoutWidth={490}
              rotationDeg={-3}
              noteColor="#FFFFFF"
              arrowColor={NBE_COLORS.red}
              callouts={[
                { fromX: 430, fromY: 310, toX: 690, toY: 390, label: "Official Swiss authentication!", noteX: 80, noteY: 230, startFrame: 6 },
                { fromX: 1260, fromY: 310, toX: 1030, toY: 420, label: "+23% to +30% markup!", noteX: 1180, noteY: 225, startFrame: 16 },
              ]}
              startFrame={4}
            />
            <SourceBadge tag="TRUST PREMIUM" text="Fresh factory service + 2-year international guarantee card" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={524}>
            <SafeKicker label="THE WILD DEALER-ALIGNMENT TWIST" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 76, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Rolex Lets Dealers Keep{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color="#FFFFFF">
                  <span>100%</span>
                </RedPenWrap>{" "}
                of the Retail Profit!
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 24 }}>
                Why? It pays stores to vault used watches instead of dumping them onto the open market!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 226 }}>
              <HeroMetricCard tag="DEALER RCPO SPLIT" sub="Sets price · keeps retail profit" accent="ink" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color={NBE_COLORS.red}>
                  <span>100%</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep22/watch_box_cutout.png"
              tag="SUPPLY-FLOOR MECHANISM"
              caption="~11,300+ certified watches parked inside official dealer vaults absorb secondary oversupply."
              left={88}
              bottom={132}
              width={680}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep22/broll/broll_05_cash_count.mp4"
          mode="fullbleed"
          kicker="VAULTING USED INVENTORY · SLOW MONTHS"
          badgeText="11,300+ CERTIFIED"
          badgeSub="Instead of fire-selling trade-ins to gray brokers, official dealers hold them."
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep22/watch_box_cutout.png"
            label="VAULTED STOCK"
            sublabel="Protects secondary floor!"
            position="top-right"
            startFrame={10}
            durationFrames={106}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={526}>
            <SafeKicker label="THE RCPO ALIGNMENT LEDGER" tone="ink" />
            <PnLStatement
              filingTag="ROLEX CERTIFIED PRE-OWNED · INCENTIVE AUDIT (2026)"
              title="Why Giving Away Retail Profit Protects the Crown"
              period="157 RETAILERS · ~288 DOORS WORLDWIDE"
              unitNote="DEALER INCENTIVE AUDIT"
              valueColLabel="POLICY"
              pctColLabel="IMPACT"
              rows={[
                { label: "Watch Eligibility (Cut May 2025)", value: "2+ YRS OLD", pct: "EXPANDED" },
                { label: "Retail Margin Kept by Participating Dealer", value: "100% KEPT", pct: "DEALER WIN" },
                { label: "Bucherer / Tourneau Share of RCPO Stock", value: "~21% SHARE", pct: "DIRECT" },
                { label: "Macro Result: Open-Market Dumping", value: "ABSORBED", pct: "FLOOR HELD", highlightRed: true, isTotal: true },
              ]}
              circleRowIndex={3}
              circleStartFrame={12}
              startFrame={-24}
              x={88}
              y={212}
              width={1140}
              footnote="Sources: WatchPro Q3 2026 ($229M Q3), Morgan Stanley / WatchCharts Q2 2026."
            />
            <CutoutSpecimenStrip
              src="media/ep22/cpo_wax_seal_cutout.png"
              tag="SELF-FUNDING FLOOR"
              caption="Dealers gladly hold trade-ins when buyers pay 23–30% more for the official seal."
              right={88}
              bottom={116}
              width={520}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <SplitFootageDesk
          src="media/ep22/broll/broll_11_geneva_bridge.mp4"
          mode="fullbleed"
          kicker="WAIT A SECOND · THE COUNTER-EVIDENCE"
          badgeText="CONCRETE POURING"
          badgeSub="Before calling every waitlist pure theater — look at Bulle, Switzerland."
        >
          <ContrastPenTag
            text="Next: Rolex's billion-franc factory contradiction!"
            left={88}
            bottom={84}
            fontSize={42}
            tone="red"
            startFrame={10}
          />
        </SplitFootageDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
