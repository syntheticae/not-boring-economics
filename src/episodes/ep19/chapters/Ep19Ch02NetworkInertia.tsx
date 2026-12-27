import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { DeskCameraCanvas } from "../../../components/nbe/DeskCameraCanvas";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicMapCanvas } from "../../../components/nbe/ForensicMapCanvas";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PnLStatement } from "../../../components/nbe/PnLStatement";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  ContrastPenTag,
  CutoutSpecimenStrip,
  HeroMetricCard,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../components/ep19Ui";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp19Chapter, sliceSubShots } from "./chapterHelpers";

const CH02 = getEp19Chapter("ch02");
const B1 = getBeat(CH02, "pre_collapse_debt_ledger"); // 0..1238 (1238f)
const B2 = getBeat(CH02, "chartalism_vs_inertia"); // 1238..2445 (1207f)
const B3 = getBeat(CH02, "ottawa_print_corridor"); // 2445..3318 (873f)

const S1 = sliceSubShots(B1, 140); // 9 shots: [138, 138, 138, 138, 138, 137, 137, 137, 137]
const S2 = sliceSubShots(B2, 138); // 9 shots: [135, 134, 134, 134, 134, 134, 134, 134, 134]
const S3 = sliceSubShots(B3, 130); // 7 shots: [125, 125, 125, 125, 125, 124, 124]

/**
 * 8 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](138, 02_fanning_notes) + S1[3](138, 07_audit_notebook) + S1[6](137, 03_counting_stack)
 * + S2[0](135, 10_market_aerial) + S2[3](134, 11_produce_stall) + S2[7](134, 17_pouring_tea)
 * + S3[0](125, 08_printed_sheets) + S3[5](124, 09_printing_rollers) = 1065f (32.1% of 3318f).
 */
export const brollDurationFrames = 1065;

export const Ep19Ch02NetworkInertia: React.FC = () => {
  const sfxCues = buildBeatSfx(CH02.beats, [
    { frame: B1.startFrame + S1[4].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[4].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[3].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH02.voSrc}
        bgmSrc={CH02.bgmSrc}
        totalFrames={CH02.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH02.beats)}
        silenceDips={[{ startFrame: B3.startFrame - 18, endFrame: B3.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: pre_collapse_debt_ledger (0..1238) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep19/broll/02_fanning_notes.mp4"
          mode="fullbleed"
          kicker="CHAPTER 02 · THE FINAL PRE-COLLAPSE LEDGER (1962–1990)"
          badgeText="41× MONEY SURGE"
          badgeSub="3.8B shillings (1985) exploded to 155.7B by 1990."
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep19/shilling_note_cutout.png"
            label="UNIFIED 1962"
            sublabel="1,000 SOS issued 1990"
            position="top-right"
            startFrame={10}
            durationFrames={112}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={101}>
            <SafeKicker label="PRE-COLLAPSE MACRO BALANCE SHEET (1985–1990)" tone="ink" />
            <PnLStatement
              filingTag="TRACK 2 · IMF & LUTHER (2015) FISCAL LEDGER"
              title="Siad Barre Regime Final Accounts"
              period="FY1985 – FY1990"
              rows={[
                { label: "Currency in Circulation (1985)", value: "3.8B SOS", pct: "BASELINE" },
                { label: "Currency in Circulation (1990)", value: "155.7B SOS", pct: "41.0×", highlightRed: true },
                { label: "Annual Fiscal Deficit (1989)", value: "37% GDP", pct: "UNFUNDED" },
                { label: "Public Debt Burden (1990)", value: "277% GDP", pct: "BANK BUST", isTotal: true, highlightRed: true },
              ]}
              startFrame={-28}
              framesPerRow={6}
              circleRowIndex={3}
              circleStartFrame={10}
              x={88}
              y={210}
              width={1160}
              footnote="Source: Luther (2015, Public Choice) · Mubarak (2002) · CBS Archive"
            />
            <CutoutSpecimenStrip
              src="media/ep19/cash_brick_cutout.png"
              tag="STATE COMMERCIAL BANK"
              caption="Somalia's lone state commercial bank went bust in 1990."
              right={88}
              bottom={150}
              width={520}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={102}>
            <SafeKicker label="DENOMINATION LADDER BEFORE COLLAPSE" tone="red" />
            <ThermalReceipt
              header="CENTRAL BANK NOTE ISSUES"
              subHeader="MOGADISHU · 1983–1990"
              items={[
                { label: "50-SHILLING NOTE", price: "1983" },
                { label: "500-SHILLING NOTE", price: "1989" },
                { label: "1,000-SHILLING NOTE (FINAL)", price: "1990" },
                { label: "YEAR-END FX RATE", price: "3,470 / $1" },
              ]}
              circleIndex={2}
              circleStartFrame={10}
              printStartFrame={-45}
              x={88}
              y={204}
              width={720}
              rotationDeg={-1.5}
              footer="LAST OFFICIAL BILL EVER ISSUED"
            />
            <div style={{ position: "absolute", right: 88, top: 240 }}>
              <HeroMetricCard tag="LATE-1990 FACE VALUE" sub="1,000 SOS @ 3,470 / USD" accent="red" width={500}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color="#FFFFFF">
                  <span>$0.30</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <SourceBadge tag="FX BENCHMARK" text="3,470 SOS per USD (~$0.29–$0.30 / note)" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep19/broll/07_audit_notebook.mp4"
          mode="fullbleed"
          kicker="FISCAL COLLAPSE · 1989–1990"
          badgeText="277% DEBT / GDP"
          badgeSub="Deficit hit 37% of GDP before the Central Bank locked."
          brightness={1.12}
        >
          <BrollFloatingStatChartNBE
            title="PRE-COLLAPSE STRESS (1989–90)"
            unitLabel="% GDP"
            bars={[
              { label: "1989 Annual Deficit", value: 37, displayValue: "37% GDP" },
              { label: "1990 Public Debt", value: 277, displayValue: "277% GDP", isRed: true },
            ]}
            position="bottom-right"
            tone="ink"
            startFrame={10}
            durationFrames={114}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* S1[4]: EvidenceHighlightCard — Chartalism Theory Test */}
      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={107}>
              <SafeKicker label="CHARTALISM VS. STATELESS REALITY" tone="red" />
              <EvidenceHighlightCard
                sourceHeader="GEORG FRIEDRICH KNAPP (1905) · STATE THEORY OF MONEY"
                filingMeta="CLASSICAL CHARTALIST PREDICTION"
                excerptLines={[
                  {
                    text: "Unbacked paper money retains positive value solely because a sovereign state accepts it for taxes and legal obligations.",
                    highlightPhrase: "accepts it for taxes",
                    highlightColor: "red",
                    highlightFrame: 6,
                  },
                  {
                    text: "Prediction: Once the sovereign issuer dies, unbacked paper instantly falls to zero.",
                    highlightPhrase: "instantly falls to zero",
                    highlightColor: "red",
                    highlightFrame: 16,
                  },
                ]}
                marginNote="January 1991 put Chartalism on trial!"
                startFrame={-24}
                x={88}
                y={220}
                width={1260}
              />
              <CutoutSpecimenStrip
                src="media/nbe/gavel_cutout.png"
                tag="THEORY TEST"
                caption="Somaliland launched its own central bank — south & central kept the 1990 note."
                right={88}
                bottom={150}
                width={470}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={105}>
            <SafeKicker label="THE FINAL OFFICIAL NOTE · 1990" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep19/shilling_note_cutout.png"
              callouts={[
                { fromX: 430, fromY: 420, toX: 600, toY: 470, label: "Issued 1990", noteX: 110, noteY: 350, startFrame: 6 },
                { fromX: 1460, fromY: 430, toX: 1300, toY: 470, label: "Worth ~$0.30", noteX: 1410, noteY: 350, startFrame: 12 },
              ]}
              x={580}
              y={290}
              cutoutWidth={760}
              startFrame={-10}
              stickerBorderPx={0}
            />
            <SourceBadge tag="SPECIMEN" text="Last Authorized Denomination: 1,000 Shillings" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[6].startFrame} durationInFrames={S1[6].durationFrames}>
        <SplitFootageDesk
          src="media/ep19/broll/03_counting_stack.mp4"
          mode="fullbleed"
          kicker="LATE 1990 · $1 = 3,470 SHILLINGS"
          badgeText="$0.30 PER NOTE"
          badgeSub="High enough to tempt private printers once the state vanished."
        >
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={800}
            y={300}
            width={420}
            height={280}
            label="30 CENTS FACE VALUE"
            startFrame={10}
            durationFrames={112}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* S1[7]: Sampled f995 — MarkerChart (Money Supply Explosion 3.8B -> 155.7B -> 481B) */}
      <Sequence from={B1.startFrame + S1[7].startFrame} durationInFrames={S1[7].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={104}>
            <SafeKicker label="SOMALI SHILLING SUPPLY SURGE (BILLIONS SOS)" tone="ink" />
            <MarkerChart
              title="From Official Printing to Private Clones"
              subtitle="CIRCULATING & IMPORTED SHILLINGS (BILLIONS SOS · SYMES 2006 / LUTHER 2015)"
              data={[
                { label: "1985 Official", value: 3.8, displayValue: "3.8B" },
                { label: "1990 Official", value: 155.7, displayValue: "155.7B" },
                { label: "1996 Ottawa", value: 165.0, displayValue: "165B" },
                { label: "1991–06 Clones", value: 481.0, displayValue: "481B", isRed: true },
              ]}
              startFrame={-28}
              x={88}
              y={204}
              width={1744}
              height={660}
            />
            <SourceBadge tag="ARCHIVAL DATA" text="Symes (2006) · Luther (2015, Public Choice)" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[8].startFrame} durationInFrames={S1[8].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={108}>
            <SafeKicker label="JANUARY 1991 · THE NATURAL EXPERIMENT" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 230, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.04 }}>
                The State Died.{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>The Note Didn&apos;t.</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 26 }}>
                Why did Mogadishu&apos;s biggest bazaar keep pricing food in orphan paper?
              </div>
            </div>
            <ForensicStamp
              topLabel="BAKAARA MARKET · 1991–1998"
              text="STILL TRADING"
              subLabel="ZERO TAX DEMAND · POSITIVE VALUE"
              startFrame={8}
              x={1080}
              y={290}
              width={720}
              rotationDeg={-5}
              color={NBE_COLORS.red}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: chartalism_vs_inertia (1238..2445) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep19/broll/10_market_aerial.mp4"
          mode="fullbleed"
          kicker="BAKAARA MARKET · MOGADISHU PRICE AUDIT"
          badgeText="POSITIVE VALUE DAILY"
          badgeSub="Luther & White (2016) audited 1991 & 1995–98 market sheets."
          brightness={1.1}
        >
          <BrollFloatingStatChartNBE
            title="BAKAARA MARKET AUDIT"
            unitLabel="STATUS"
            bars={[
              { label: "Legal Tender Force", value: 0, displayValue: "0%" },
              { label: "Daily Merchant Acceptance", value: 100, displayValue: "ACTIVE", isRed: true },
            ]}
            position="bottom-right"
            tone="paper"
            startFrame={10}
            durationFrames={110}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={201}>
            <SafeKicker label="TWO DIFFERENT PATHS · SOMALILAND VS. SOUTH" tone="ink" />
            <PnLStatement
              filingTag="TRACK 2 · REGIONAL MONETARY SPLIT (1991–1998)"
              title="Northwestern Split vs. Southern Inertia"
              period="POST-COLLAPSE COMPARISON"
              rows={[
                { label: "Breakaway Somaliland (Northwest)", value: "NEW BANK", pct: "OWN SHILLING" },
                { label: "Southern & Central Somalia", value: "NO BANK", pct: "1990 NOTE", highlightRed: true },
                { label: "Bakaara Market Audit (1991)", value: "POSITIVE", pct: "ZERO TAX" },
                { label: "Bakaara Market Audit (1995–98)", value: "ACTIVE DAILY", pct: "INERTIA", isTotal: true, highlightRed: true },
              ]}
              startFrame={-28}
              framesPerRow={6}
              circleRowIndex={3}
              circleStartFrame={10}
              x={88}
              y={212}
              width={1180}
              footnote="Source: William Luther & Lawrence White (2016), Economic Inquiry"
            />
            <CutoutSpecimenStrip
              src="media/ep19/shilling_note_cutout.png"
              tag="NETWORK COORDINATION"
              caption="Millions of buyers already knew the 1,000-shilling note by sight."
              right={88}
              bottom={150}
              width={500}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={202}>
            <SafeKicker label="KIYOTAKI & WRIGHT (1989) · SEARCH MODEL OF MONEY" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Money Is a{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>Coordination Loop</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 26, lineHeight: 1.08 }}>
                You take a bill on Tuesday because you expect the bus driver to take it Wednesday!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 230 }}>
              <HeroMetricCard tag="COORDINATION EQUILIBRIUM" sub="Self-fulfilling network habit" accent="red" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color="#FFFFFF">
                  <span>HABIT</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep19/shilling_note_cutout.png"
              tag="SELF-FULFILLING LOOP"
              caption="Tuesday vendors accept bills because Wednesday drivers expect them."
              right={88}
              bottom={112}
              width={480}
            />
            <SourceBadge tag="THEORY" text="Kiyotaki & Wright (1989, JPE) · Luther & White (2016)" left={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep19/broll/11_produce_stall.mp4"
          mode="fullbleed"
          kicker="TUESDAY MARKET STALL -> WEDNESDAY BUS FARE"
          badgeText="NETWORK INERTIA"
          badgeSub="Switching everyone to barter overnight costs more than keeping the old note."
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep19/shilling_note_cutout.png"
            label="TUESDAY VENDOR"
            sublabel="Knows Wednesday accepts it!"
            position="bottom-right"
            startFrame={10}
            durationFrames={110}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* S2[4]: BEAT 2 MIDPOINT — DeskCameraCanvas connecting Kiyotaki-Wright + Luther-White Evidence */}
      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <DeskCameraCanvas
            worldWidth={2400}
            worldHeight={1280}
            keyframes={[
              { frame: 0, fx: 980, fy: 610, zoom: 1.0 },
              { frame: 67, fx: 1240, fy: 620, zoom: 1.05 },
              { frame: 134, fx: 1400, fy: 610, zoom: 1.02 },
            ]}
          >
            <div style={{ position: "absolute", left: 160, top: 140 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, letterSpacing: 2, color: NBE_COLORS.red }}>
                PEER-REVIEWED MONETARY EVIDENCE
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 900, color: NBE_COLORS.ink, marginTop: 8 }}>
                Why Unbacked Paper Refused Zero
              </div>
            </div>
            <EvidenceHighlightCard
              sourceHeader="LUTHER & WHITE (2016) · ECONOMIC INQUIRY"
              filingMeta="BAKAARA MARKET PRICE SHEETS · 1991 & 1995–1998"
              excerptLines={[
                {
                  text: "With zero legal tender enforcement and zero tax collection, the pre-1991 Somali shilling retained positive purchasing power every day.",
                  highlightPhrase: "retained positive purchasing power",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Pure network inertia explains persistence even when the issuing sovereign disappears.",
                  highlightPhrase: "Pure network inertia",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
              ]}
              marginNote="Chartalism debunked in the real world!"
              startFrame={-24}
              x={180}
              y={330}
              width={1160}
            />
            <ThermalReceipt
              header="NETWORK INERTIA LOOP"
              subHeader="KIYOTAKI & WRIGHT MODEL"
              items={[
                { label: "STEP 1: BUYER PAYS", price: "1,000 SOS" },
                { label: "STEP 2: VENDOR ACCEPTS", price: "TRUSTS NEXT" },
                { label: "STEP 3: BUS DRIVER TAKES", price: "BUYS FUEL" },
                { label: "STATE ENFORCEMENT NEEDED", price: "ZERO" },
              ]}
              circleIndex={3}
              circleStartFrame={12}
              printStartFrame={-45}
              x={1440}
              y={320}
              width={640}
              rotationDeg={1.4}
              footer="COORDINATION > DECREE"
            />
          </DeskCameraCanvas>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={205}>
            <SafeKicker label="THE HIDDEN PROFIT TEMPTATION" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 80, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.02 }}>
                $0.30 Paper. Zero Guard at the Plates.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                Stubborn public trust created the juiciest arbitrage in Africa!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 230 }}>
              <HeroMetricCard tag="1991 ARBITRAGE WINDOW" sub="Market price vs. $0.03 print cost" accent="ink" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color={NBE_COLORS.red}>
                  <span>10× GAP</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep19/shilling_note_cutout.png"
              tag="UNPROTECTED PLATES"
              caption="Zero sovereign police guarding 1990 banknote design."
              right={88}
              bottom={112}
              width={480}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={206}>
            <SafeKicker label="THE PRIVATE ARBITRAGE FORMULA" tone="red" />
            <CutoutStage
              mode="peel-reveal"
              cutoutSrc="media/ep19/shilling_note_cutout.png"
              hiddenCutoutSrc="media/ep19/cash_brick_cutout.png"
              revealFrame={26}
              x={88}
              y={170}
              width={1744}
              height={740}
              cutoutWidth={720}
              startFrame={-8}
              stickerBorderPx={0}
            />
            <ContrastPenTag
              text="If a stateless note still buys $0.30 of food — hire a press abroad!"
              left={88}
              bottom={84}
              fontSize={44}
              tone="ink"
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[7].startFrame} durationInFrames={S2[7].durationFrames}>
        <SplitFootageDesk
          src="media/ep19/broll/17_pouring_tea.mp4"
          mode="fullbleed"
          kicker="STUBBORN PUBLIC TRUST"
          badgeText="OPEN PROFIT GAP"
          badgeSub="Every vendor trusting 1990 paper became a customer for private presses."
          brightness={1.08}
        >
          <BrollRedMarkerSpotNBE
            kind="underline"
            x={88}
            y={770}
            width={620}
            height={60}
            startFrame={10}
            durationFrames={110}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[8].startFrame} durationInFrames={S2[8].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={208}>
            <SafeKicker label="NEXT · ENTER THE OVERSEAS PRESSES" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 240, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.04 }}>
                Private Importers Hired{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>Commercial Mints</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.9)", marginTop: 24 }}>
                Not basement photocopiers — real security banknote factories in Canada &amp; Asia!
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/ep19/cash_brick_cutout.png"
              tag="ARCHIVAL ORDER · 1996"
              caption="165 billion shillings ordered from Ottawa, Canada."
              right={88}
              bottom={112}
              width={540}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: ottawa_print_corridor (2445..3318) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep19/broll/08_printed_sheets.mp4"
          mode="fullbleed"
          kicker="OVERSEAS BANKNOTE ORDERS · SYMES (2006)"
          badgeText="165B FROM OTTAWA"
          badgeSub="British American Banknote Company printed Somalia's clones in 1996."
          brightness={1.08}
        >
          <BrollFloatingStatChartNBE
            title="PRIVATE PRINT WAVES (SOS)"
            unitLabel="BILLIONS"
            bars={[
              { label: "1996 Ottawa Order", value: 165, displayValue: "165B" },
              { label: "2001 Mogadishu Import", value: 60, displayValue: "60B" },
              { label: "1991–2006 Total Clones", value: 481, displayValue: "481B", isRed: true },
            ]}
            position="bottom-right"
            tone="paper"
            startFrame={10}
            durationFrames={104}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={301}>
            <SafeKicker label="COMMERCIAL SECURITY PRINT INVOICE · 1996" tone="ink" />
            <ThermalReceipt
              header="BRITISH AMERICAN BANKNOTE CO."
              subHeader="OTTAWA, CANADA · 1996 SHIPMENT"
              items={[
                { label: "DENOMINATION", price: "1,000 SOS" },
                { label: "STAMPED ISSUE DATE", price: "1990" },
                { label: "ORDER VOLUME (1996)", price: "165B SOS" },
                { label: "2001 MOGADISHU IMPORT", price: "+60B SOS" },
                { label: "1991–2006 TOTAL CLONES", price: "~481B SOS" },
              ]}
              circleIndex={4}
              circleStartFrame={10}
              printStartFrame={-45}
              x={88}
              y={198}
              width={740}
              rotationDeg={-1.4}
              footer="SOURCE: PETER SYMES (2006) · LUTHER (2015)"
            />
            <div style={{ position: "absolute", right: 88, top: 240 }}>
              <HeroMetricCard tag="UNOFFICIAL CLONES IMPORTED" sub="1991–2006 overseas air freight" accent="red" width={500}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color="#FFFFFF">
                  <span>481B</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={302}>
            <SafeKicker label="12,500 KM AIR-FREIGHT CASH PIPELINE" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Cargo Planes Full of{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>Private Cash</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 26 }}>
                Multiple rival syndicates flew fresh 1,000-shilling bundles straight into Mogadishu!
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/ep19/cash_brick_cutout.png"
              tag="AIR-FREIGHTED BUNDLES"
              caption="481B unofficial shillings shipped between 1991 and 2006."
              right={88}
              bottom={112}
              width={540}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* S3[3]: BEAT 3 MIDPOINT — v5.0 ForensicMapCanvas (Ottawa -> Mogadishu 165B SOS Print Corridor) */}
      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <ForensicMapCanvas
            surface="cream"
            eyebrow="TRANSATLANTIC PRINT CORRIDOR · 1996–2006"
            title="Ottawa Presses -> Mogadishu Markets (165B+ SOS)"
            center={[-15, 24]}
            scale={360}
            pins={[
              { name: "OTTAWA", lon: -75.7, lat: 45.4, tag: "165B SOS PRINTED", isRed: false, revealFrame: 4 },
              { name: "MOGADISHU", lon: 45.3, lat: 2.0, tag: "481B TOTAL CLONES", isRed: true, revealFrame: 12 },
            ]}
            arcs={[
              { from: [-75.7, 45.4], to: [45.3, 2.0], label: "165B SOS (1996 AIR FREIGHT)", startFrame: 8, durationFrames: 32 },
            ]}
          >
            <SourceBadge tag="ARCHIVE" text="Symes (2006) · British American Banknote Co. Ottawa" right={88} bottom={84} />
          </ForensicMapCanvas>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={304}>
            <SafeKicker label="THE MILLION-DOLLAR QUESTION" tone="ink" />
            <CutoutStage
              mode="stack-multiply"
              cutoutSrc="media/ep19/cash_brick_cutout.png"
              stackCount={4}
              multiplierBadge="481B CLONES"
              x={88}
              y={170}
              width={1744}
              height={740}
              cutoutWidth={560}
              startFrame={-8}
              stickerBorderPx={0}
            />
            <ContrastPenTag
              text="481 billion fake notes — why didn't prices explode to infinity?!"
              left={88}
              bottom={84}
              fontSize={44}
              tone="ink"
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep19/broll/09_printing_rollers.mp4"
          mode="fullbleed"
          kicker="INDUSTRIAL SECURITY PRESSES"
          badgeText="481B UNOFFICIAL NOTES"
          badgeSub="Commercial factories printed real cotton-paper clones at scale."
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep19/shilling_note_cutout.png"
            label="COMMERCIAL GRADE"
            sublabel="Not cheap photocopies!"
            position="bottom-right"
            startFrame={10}
            durationFrames={100}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={306}>
            <SafeKicker label="CHAPTER 03 TEASE · THE THREE-CENT BRAKE" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 230, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Milton Friedman Said This Ends in{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>Hyperinflation.</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 26 }}>
                Here&apos;s the unexpected market brake that froze counterfeiters cold!
              </div>
            </div>
            <ForensicStamp
              topLabel="NEXT · COMMODITY FLOOR"
              text="$0.03 BRAKE"
              subLabel="CROWD CAP + PRINT COST EQUILIBRIUM"
              startFrame={6}
              x={1080}
              y={290}
              width={720}
              rotationDeg={-4}
              color={NBE_COLORS.red}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
