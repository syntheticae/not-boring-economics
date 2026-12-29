import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicMapCanvas } from "../../../components/nbe/ForensicMapCanvas";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { EditorialBarChart, MarkerFlowDiagram } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  CutoutSpecimenStrip,
  HeroMetricCard,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../components/ep24Ui";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp24Chapter, sliceSubShots } from "./chapterHelpers";

const CH07 = getEp24Chapter("ch07");
const B1 = getBeat(CH07, "cme_survival_pivot"); // 0..914 (914f)
const B2 = getBeat(CH07, "hollywood_twin_ban"); // 914..1723 (809f)
const B3 = getBeat(CH07, "bottleneck_takeaway"); // 1723..2340 (617f)
const B4 = getBeat(CH07, "ep25_tease"); // 2340..2715 (375f)

const S1 = sliceSubShots(B1, 134); // [131, 131, 131, 131, 130, 130, 130]
const S2 = sliceSubShots(B2, 136); // [135, 135, 135, 135, 135, 134]
const S3 = sliceSubShots(B3, 132); // [124, 124, 123, 123, 123]
const S4 = sliceSubShots(B4, 126); // [125, 125, 125]

/**
 * 6 unique daylight B-roll shots, 0 within-chapter repeats, 0 overlap with Ch06:
 * S1[0](131, broll_03_chicago_skyline) + S1[4](130, broll_08_trading_desk)
 * + S2[0](135, broll_15_popcorn_cinema — EXCLUSIVE!) + S2[3](135, broll_10_capitol_dc)
 * + S3[0](124, broll_11_courthouse) + S3[3](123, broll_07_freight_curve)
 * = 778f (28.7% of 2715f).
 */
export const brollDurationFrames = 778;

export const Ep24Ch07ModernLegacy: React.FC = () => {
  const sfxCues = buildBeatSfx(CH07.beats, [
    { frame: B1.startFrame + S1[2].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[0].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 10, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 16 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH07.voSrc}
        bgmSrc={CH07.bgmSrc}
        bgmMode="master"
        totalFrames={CH07.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH07.beats)}
        silenceDips={[{ startFrame: B2.startFrame - 16, endFrame: B2.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: cme_survival_pivot (0..914) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep24/broll/broll_03_chicago_skyline.mp4"
          mode="fullbleed"
          kicker="CHAPTER 07 · THE WILDEST UNINTENDED CHAIN REACTION"
          badgeText="CME ON THE BRINK"
          badgeSub="Butter trading had already shrunk — and losing 20% of volume pushed Chicago toward insolvency."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={712}>
            <SafeKicker label="THE 1959 CRISIS · CHICAGO MERCANTILE EXCHANGE" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.02 }}>
                Butter Shrunk. Onions Outlawed. Invent or Die.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.95)", marginTop: 22 }}>
                Everette Harris &amp; future chairman Leo Melamed gambled on radical new contracts!
              </div>
            </div>
            <ForensicStamp
              topLabel="1961–1972 PIVOT"
              text="INVENT OR DIE"
              subLabel="HARRIS · MELAMED · FRIEDMAN"
              x={1245}
              y={354}
              width={560}
              rotationDeg={-3.5}
              startFrame={10}
            />
            <SourceBadge tag="CME ARCHIVE" text="Post-Ban Survival Pivot · 1961–1972" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={713}>
              <SafeKicker label="FROM PRODUCE CLUB TO GLOBAL DERIVATIVES GIANT" tone="red" />
              <MarkerFlowDiagram
                title="HOW AN ONION BAN *BUILT* MODERN WALL STREET"
                subtitle="CME survival launches triggered by losing 20% of exchange volume after 7 U.S.C. § 13-1"
                nodes={[
                  { id: "ban", label: "1958–59 BAN", sub: "-20% CME volume" },
                  { id: "pork", label: "1961–64 MEAT", sub: "Pork bellies & cattle" },
                  { id: "imm", label: "1972 IMM FX", sub: "Milton Friedman paper", isRed: true },
                  { id: "cme", label: "CME GROUP", sub: "3B+ contracts/yr", isRed: true },
                ]}
                edges={[
                  { from: "ban", to: "pork", label: "Pivot 1" },
                  { from: "pork", to: "imm", label: "Financials!", isRed: true },
                  { from: "imm", to: "cme", label: "Global Scale", isRed: true },
                ]}
                layout="horizontal"
                x={88}
                y={212}
                width={1744}
                height={620}
                startFrame={2}
              />
              <SourceBadge tag="CME GROUP" text="Pork Bellies (1961) -> Live Cattle (1964) -> IMM Currencies (1972)" right={88} bottom={84} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={714}>
            <SafeKicker label="THE 1972 BREAKTHROUGH · LEO MELAMED & MILTON FRIEDMAN" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="INTERNATIONAL MONETARY MARKET (IMM) · MAY 16, 1972"
              filingMeta="COMMISSIONED PAPER BY NOBEL ECONOMIST MILTON FRIEDMAN"
              excerptLines={[
                {
                  text: "CME launched frozen pork bellies (1961) and live cattle (1964) — proving non-storable & live commodities could trade.",
                  highlightPhrase: "frozen pork bellies (1961) and live cattle (1964)",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "In 1972, backed by Milton Friedman's landmark currency paper, Leo Melamed launched financial futures on foreign currencies.",
                  highlightPhrase: "financial futures on foreign currencies",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
              ]}
              marginNote="Today CME Group clears over 3 BILLION contracts a year!"
              x={150}
              y={216}
              width={1420}
              startFrame={-8}
            />
            <SourceBadge tag="MAY 1972" text="IMM Launch · Birth of Modern Financial Futures" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep24/broll/broll_08_trading_desk.mp4"
          mode="fullbleed"
          kicker="TODAY'S CME GROUP · GLOBAL FINANCE BACKBONE"
          badgeText="3 BILLION+ CONTRACTS/YR"
          badgeSub="That survival pivot turned a fading produce club into the world's largest derivatives marketplace."
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="CME SURVIVAL ARC"
            unitLabel="MILESTONES"
            bars={[
              { label: "1955 Produce Club", value: 12, displayValue: "Eggs/Onions" },
              { label: "1972 IMM FX Launch", value: 48, displayValue: "1st Financials" },
              { label: "Modern CME Group", value: 100, displayValue: "3B+ / Year!", isRed: true },
            ]}
            position="top-right"
            tone="paper"
            startFrame={10}
            durationFrames={110}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={716}>
            <SafeKicker label="THE SCALE OF THE UNINTENDED CONSEQUENCE" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 214, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 74, fontWeight: 900, color: NBE_COLORS.ink, lineHeight: 1.03 }}>
                A Fading Produce Club Became{" "}
                <RedPenWrap mode="underline" startFrame={6} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>CME Group</span>
                </RedPenWrap>
                .
              </div>
              <div style={{ marginTop: 32 }}>
                <SplitFlapCounterNBE
                  label="ANNUAL CONTRACTS CLEARED GLOBALLY"
                  fromValue="1958 CRISIS"
                  toValue="3B+ / YEAR"
                  flipFrame={12}
                  flipDuration={14}
                  tone="red"
                  width={760}
                  fontSize={64}
                />
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 244 }}>
              <HeroMetricCard tag="WAIT — ONE MORE TWIST" sub="Onions aren't alone inside that ban!" accent="ink" width={490}>
                <RedPenWrap mode="circle" startFrame={10} padX={12} padY={10} color={NBE_COLORS.red}>
                  <span>2010</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <SourceBadge tag="CME GROUP" text="Annual Clearing Volume & Global Finance Reach" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[6].startFrame} durationInFrames={S1[6].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={717}>
            <SafeKicker label="JUNE 2010 · EVEN STRANGER COMPANY INSIDE 7 U.S.C. § 13-1" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 236, width: 1120 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 76, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Onions Aren&apos;t Alone Inside That Federal Ban Anymore.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 22 }}>
                Meet the ONLY other asset Congress ever added beside yellow onions...
              </div>
            </div>
            <ForensicStamp
              topLabel="DODD-FRANK · 2010"
              text="2ND BAN ADDED"
              subLabel="BOX OFFICE RECEIPTS · 48 HRS"
              x={1245}
              y={354}
              width={560}
              rotationDeg={-3.5}
              startFrame={10}
            />
            <CutoutSpecimenStrip
              src="media/nbe/cinema_ticket_cutout.png"
              tag="DODD-FRANK § 721(e)(10)"
              caption="Motion picture box office receipts — banned right inside the Onion Futures Act in 2010!"
              left={88}
              bottom={124}
              width={840}
            />
            <SourceBadge tag="JUNE 2010" text="Pub. L. 111-203 § 721(e)(10)" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: hollywood_twin_ban (914..1723) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <SplitFootageDesk
            src="media/ep24/broll/broll_15_popcorn_cinema.mp4"
            mode="fullbleed"
            kicker="JUNE 2010 · HOLLYWOOD MEETS WALL STREET"
            badgeText="BOX OFFICE FUTURES"
            badgeSub="Federal regulators approved two exchanges to trade real-money futures on opening-weekend movie receipts."
            brightness={1.06}
          >
            <BrollStickerPopupNBE
              stickerSrc="media/nbe/cinema_ticket_cutout.png"
              label="48 HOURS!"
              sublabel="Banned beside onions!"
              position="top-right"
              startFrame={8}
              durationFrames={114}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={722}>
            <SafeKicker label="THE 48-HOUR LOBBYING BLITZ · JUNE 28–30, 2010" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/nbe/cinema_ticket_cutout.png"
              x={124}
              y={214}
              width={650}
              height={720}
              cutoutWidth={430}
              startFrame={0}
              callouts={[
                {
                  fromX: 290,
                  fromY: 748,
                  toX: 350,
                  toY: 605,
                  label: "Studios feared pricing a flop!",
                  noteX: 112,
                  noteY: 760,
                  curveOffset: -24,
                  startFrame: 10,
                },
              ]}
            />
            <div style={{ position: "absolute", left: 770, top: 232, width: 1040 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 72, fontWeight: 900, color: NBE_COLORS.ink, lineHeight: 1.04 }}>
                Major Studios Hated{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>Public</span>
                </RedPenWrap>{" "}
                Flop Pricing.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 22, lineHeight: 1.06 }}>
                Imagine Wall Street pricing your $200M summer blockbuster as a dud BEFORE Friday night!
              </div>
            </div>
            <SourceBadge tag="CFTC · JUNE 28, 2010" text="Cantor Exchange Approved 3–2 -> House Banned June 30" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={723}>
            <SafeKicker label="DODD-FRANK ACT · PUBLIC LAW 111-203 · § 721(e)(10)" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="7 U.S.C. § 13-1 (AS AMENDED JULY 21, 2010)"
              filingMeta="DODD-FRANK WALL STREET REFORM ACT · SECTION 721(e)(10)"
              excerptLines={[
                {
                  text: "June 28, 2010: CFTC voted 3–2 to approve Cantor Exchange's real-money movie box office futures contracts.",
                  highlightPhrase: "CFTC voted 3–2 to approve",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "June 30, 2010 (48 hours later): House passed Dodd-Frank amending 7 U.S.C. § 13-1 to ban 'onions or motion picture box office receipts.'",
                  highlightPhrase: "onions or motion picture box office receipts",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
              ]}
              marginNote="Signed into law July 21, 2010 — exact same statute!"
              x={150}
              y={214}
              width={1420}
              startFrame={-8}
            />
            <SourceBadge tag="PUB. L. 111-203" text="Dodd-Frank § 721(e)(10) · Amended 7 U.S.C. § 13-1" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep24/broll/broll_10_capitol_dc.mp4"
          mode="fullbleed"
          kicker="48 HOURS AFTER CFTC APPROVAL · JUNE 30, 2010"
          badgeText="DODD-FRANK AMENDMENT"
          badgeSub="Hollywood lobbying tucked movie receipts straight into the 1958 Onion Futures Act in 48 hours."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={725}>
            <SafeKicker label="THE ONLY TWO FUTURES MARKETS BANNED BY U.S. LAW" tone="ink" />
            <ComparisonScaleBoard
              leftEyebrow="BANNED MARKET #1 (AUG 28, 1958)"
              leftValue={1958}
              leftSub="Yellow Onions — 7 U.S.C. § 13-1 (Pub. L. 85-839) after Chicago's 10-cent corner"
              unitCount={10}
              unitShape="card"
              rightEyebrow="BANNED MARKET #2 (JULY 21, 2010)"
              rightStat="BOX OFFICE"
              rightSub="Motion picture box office receipts — added via Dodd-Frank § 721(e)(10) 48 hours after CFTC approval"
              rightCutoutSrc="media/nbe/cinema_ticket_cutout.png"
              startFrame={0}
              slamFrame={14}
              x={88}
              y={192}
              width={1744}
              height={730}
            />
            <SourceBadge tag="7 U.S.C. § 13-1" text="Only Two Federal Futures Prohibitions in U.S. Code" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={726}>
            <SafeKicker label="SIDE BY SIDE IN TITLE 7 · 1958 & 2010" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 186 }}>
              <EditorialBarChart
                title="*ONIONS* & *MOVIE TICKETS* — ALONE IN FEDERAL LAW"
                subtitle="Every other commodity, index, currency, and weather contract remains legal to list on U.S. boards"
                rows={[
                  { label: "Yellow Onions (1958 Onion Futures Act)", value: 96, displayValue: "BANNED", isRed: true, note: "Up to $5,000 fine" },
                  { label: "Movie Box Office Receipts (2010 Dodd-Frank)", value: 96, displayValue: "BANNED", isRed: true, note: "Same statute!" },
                  { label: "Crude Oil, Wheat, Gold, Cattle, Rates & Weather", value: 25, displayValue: "LEGAL" },
                ]}
                surface="cream"
                framed={false}
                width={1744}
                height={470}
                startFrame={2}
                rowStaggerFrames={12}
                barDurationFrames={20}
                seed={271}
              />
            </div>
            {/* Lower statutory punchline banner pairing both banned specimens */}
            <CutoutSpecimenStrip
              src="media/nbe/onion_sack_cutout.png"
              tag="7 U.S.C. § 13-1 · BANNED 1958"
              caption="Yellow onions outlawed by Public Law 85-839 after Chicago's 10-cent corner."
              left={88}
              bottom={132}
              width={840}
            />
            <CutoutSpecimenStrip
              src="media/nbe/cinema_ticket_cutout.png"
              tag="DODD-FRANK § 721(e)(10) · BANNED 2010"
              caption="Motion picture box office receipts tucked into the exact same statute 48 hours after CFTC approval."
              right={88}
              bottom={132}
              width={840}
            />
            <SourceBadge tag="FEDERAL LAW" text="Title 7 U.S. Code § 13-1 · Only 2 Federal Futures Bans in America" right={88} bottom={60} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: bottleneck_takeaway (1723..2340) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep24/broll/broll_11_courthouse.mp4"
          mode="fullbleed"
          kicker="BALANCED ECONOMICS · NO RISK-FREE SHORTCUT"
          badgeText="LEVERAGE CUTS BOTH WAYS"
          badgeSub="Futures aren't magic — thin physical markets can still snap whenever inventory concentrates."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={732}>
              <SafeKicker label="THE REAL ECONOMIC LESSON FROM CHICAGO" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 220, width: 1120 }}>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 76, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                  Outlawing a Market Never Removes{" "}
                  <RedPenWrap mode="underline" startFrame={6} padX={6} padY={10} color={NBE_COLORS.red}>
                    <span>Price Risk</span>
                  </RedPenWrap>
                  .
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 22, lineHeight: 1.06 }}>
                  It just hides who absorbs the shock when supply swings!
                </div>
              </div>
              <CutoutSpecimenStrip
                src="media/nbe/onion_sack_cutout.png"
                tag="NEXT GROCERY TRIP"
                caption="Next time you toss onions into your cart, remember: banning futures didn't remove volatility."
                left={88}
                bottom={124}
                width={820}
              />
              <SourceBadge tag="TAKEAWAY 01" text="Price Risk Moves — It Never Vanishes" right={88} bottom={84} dark />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={733}>
            <SafeKicker label="THE BOTTLENECK PRINCIPLE · CHICAGO 1955" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 214, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 74, fontWeight: 900, color: NBE_COLORS.ink, lineHeight: 1.03 }}>
                Whenever One Narrow Warehouse Controls Delivery...
              </div>
              <div style={{ marginTop: 32 }}>
                <SplitFlapCounterNBE
                  label="THE IRON RULE OF PHYSICAL CHOKEPOINTS"
                  fromValue="1 WAREHOUSE"
                  toValue="SOMEBODY TESTS IT"
                  flipFrame={12}
                  flipDuration={14}
                  tone="red"
                  width={780}
                  fontSize={60}
                />
              </div>
            </div>
            <ForensicStamp
              topLabel="FORENSIC RULE"
              text="TEST THE LOCK"
              subLabel="SINGLE CHOKEPOINT = SQUEEZE RISK"
              x={1245}
              y={354}
              width={560}
              rotationDeg={-3.5}
              startFrame={10}
            />
            <SourceBadge tag="TAKEAWAY 02" text="Broaden Delivery Hubs · Enforce Caps" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep24/broll/broll_07_freight_curve.mp4"
          mode="fullbleed"
          kicker="ONE NARROW CHOKEPOINT -> MASSIVE LEVERAGE"
          badgeText="SOMEBODY TESTS THE LOCK"
          badgeSub="Whether cold-storage rail yards in 1955 or internet namespaces today, chokepoints draw windfalls."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={735}>
            <SafeKicker label="SPEAKING OF NARROW CHOKEPOINTS TURNING INTO WINDFALLS..." tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 236, width: 1120 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 80, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.02 }}>
                Two Internet Letters. Half a National Budget.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.95)", marginTop: 22 }}>
                Next episode on Not Boring Economics: the wild .ai windfall!
              </div>
            </div>
            <ForensicStamp
              topLabel="NEXT EPISODE · EP25"
              text=".AI WINDFALL"
              subLabel="ANGUILLA'S ACCIDENTAL TREASURY"
              x={1245}
              y={354}
              width={560}
              rotationDeg={-3.5}
              startFrame={8}
            />
            <SourceBadge tag="EP25 NEXT" text="How .ai Funded Half a Caribbean Island's Budget" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: ep25_tease (2340..2715) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <ForensicMapCanvas
          eyebrow="NEXT AUDIT · EPISODE 25 PREVIEW"
          title="HOW .AI PAID NEARLY HALF OF ANGUILLA'S NATIONAL BUDGET"
          surface="ink"
          center={[-86.0, 29.0]}
          scale={1120}
          pins={[
            { name: "ANGUILLA (.AI)", lon: -63.06, lat: 18.22, tag: "POP ~16,000 · .AI CC-TLD", isRed: true, labelSide: "left", revealFrame: 4 },
            { name: "SILICON VALLEY AI", lon: -122.1, lat: 37.4, tag: "GLOBAL .AI DOMAIN RUSH", labelSide: "bottom", revealFrame: 12 },
          ]}
          arcs={[
            { from: [-122.1, 37.4], to: [-63.06, 18.22], label: "Domain Registration Fees", labelDy: -16, startFrame: 10, durationFrames: 26 },
          ]}
        >
          <SourceBadge tag="NEXT EPISODE" text="Episode 25 · The .ai Island Windfall" right={88} bottom={84} dark />
        </ForensicMapCanvas>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={742}>
            <SafeKicker label="COMING NEXT · EPISODE 25" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1120 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: NBE_COLORS.ink, lineHeight: 1.03 }}>
                Two Letters:{" "}
                <RedPenWrap mode="circle" startFrame={8} padX={14} padY={10} color={NBE_COLORS.red}>
                  <span>.ai</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 26, lineHeight: 1.06 }}>
                How a 1995 internet assignment ended up funding nearly half a tiny Caribbean island&apos;s entire budget!
              </div>
            </div>
            <SourceBadge tag="NOT BORING ECONOMICS" text="Next Audit: Anguilla's .ai Treasury Boom" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={743}>
            <SafeKicker label="NOT BORING ECONOMICS · EPISODE 24 COMPLETE" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 236, width: 1120 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                The 1955 Onion Corner Congress Banned.
              </div>
              <div style={{ marginTop: 32 }}>
                <SplitFlapCounterNBE
                  label="UP NEXT ON NOT BORING ECONOMICS"
                  fromValue="EP24: ONIONS"
                  toValue="EP25: .AI ISLAND"
                  flipFrame={12}
                  flipDuration={14}
                  tone="red"
                  width={760}
                  fontSize={62}
                />
              </div>
            </div>
            <SourceBadge tag="PRIMARY SOURCES" text="All USDA, SCOTUS & U.S. Code Citations in Description" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
