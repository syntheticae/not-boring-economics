import React from "react";
import { AbsoluteFill, Img, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { DeskCameraCanvas } from "../../../components/nbe/DeskCameraCanvas";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PnLStatement } from "../../../components/nbe/PnLStatement";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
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

const CH01 = getEp19Chapter("ch01");
const B1 = getBeat(CH01, "tattered_bill_hook"); // 0..653 (653f)
const B2 = getBeat(CH01, "january_1991_vacuum"); // 653..1085 (432f)
const B3 = getBeat(CH01, "ninety_eight_percent_twist"); // 1085..1894 (809f)

const S1 = sliceSubShots(B1, 135); // 5 shots: [131, 131, 131, 130, 130]
const S2 = sliceSubShots(B2, 115); // 4 shots: [108, 108, 108, 108]
const S3 = sliceSubShots(B3, 138); // 6 shots: [135, 135, 135, 135, 135, 134]

/**
 * 5 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](131, 01_counting_cash) + S1[3](130, 17_pouring_tea)
 * + S2[1](108, 06_ledger_desk) + S3[0](135, 04_flipping_bills)
 * + S3[4](135, 11_produce_stall) = 639f (33.7% of 1894f).
 */
export const brollDurationFrames = 639;

/** Opening Archetype: PhysicalObjectTearDown — Physical 1990 1,000-Shilling Bill specimen + live FX SplitFlap over 0-4.4s sunlit banknote counting footage. */
const PhysicalObjectTearDownOpen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardP = spring({ frame, fps, config: { damping: 14, stiffness: 210, mass: 0.78 } });
  const rightP = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14, stiffness: 220, mass: 0.74 } });

  return (
    <div
      style={{
        position: "absolute",
        left: 88,
        right: 88,
        top: 190,
        display: "flex",
        alignItems: "stretch",
        justifyContent: "space-between",
        gap: 36,
        zIndex: 32,
      }}
    >
      {/* Left: Physical Specimen Tear-Down Card */}
      <div
        style={{
          flex: 1.12,
          backgroundColor: "rgba(253,253,251,0.97)",
          border: `4px solid ${NBE_COLORS.ink}`,
          borderTop: `14px solid ${NBE_COLORS.red}`,
          padding: "24px 30px",
          boxShadow: "0 28px 56px rgba(17,17,17,0.44)",
          transform: `translateY(${((1 - cardP) * 28).toFixed(1)}px) rotate(-0.7deg)`,
          opacity: Math.min(1, cardP * 1.6),
          display: "flex",
          alignItems: "center",
          gap: 24,
        }}
      >
        <Img
          src={staticFile("media/ep19/shilling_note_cutout.png")}
          style={{
            width: 248,
            height: 152,
            objectFit: "contain",
            flexShrink: 0,
            filter: "drop-shadow(0 16px 24px rgba(17,17,17,0.34))",
          }}
        />
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, letterSpacing: 1.7, color: NBE_COLORS.red, marginBottom: 14 }}>
            SPECIMEN · 1990 1,000 SHILLING NOTE
          </div>
          <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 82, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 0.94, marginBottom: 14 }}>
            35 YEARS ALIVE
          </div>
          <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 36, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 1.04 }}>
            Zero government, zero central bank — still bought bread &amp; tea!
          </div>
        </div>
      </div>

      {/* Right: Mechanical SplitFlap Paradox Meter */}
      <div
        style={{
          width: 470,
          backgroundColor: "rgba(17,17,17,0.94)",
          border: `4px solid ${NBE_COLORS.red}`,
          padding: "24px 28px",
          boxShadow: "0 28px 56px rgba(17,17,17,0.46)",
          transform: `translateY(${((1 - rightP) * 26).toFixed(1)}px) rotate(0.7deg)`,
          opacity: Math.min(1, rightP * 1.6),
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 16,
        }}
      >
        <SplitFlapCounterNBE
          label="STATE BACKING (JAN 1991)"
          fromValue="1990 LAW"
          toValue="$0 STATE"
          flipFrame={6}
          flipDuration={12}
          tone="red"
          width={408}
          fontSize={64}
        />
        <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 34, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.04 }}>
          Textbook says paper hits $0.00 before lunch.
        </div>
      </div>
    </div>
  );
};

export const Ep19Ch01ColdOpen: React.FC = () => {
  const sfxCues = buildBeatSfx(CH01.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.18, durationFrames: 34 },
    { frame: B1.startFrame + S1[4].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[2].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH01.voSrc}
        bgmSrc={CH01.bgmSrc}
        totalFrames={CH01.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH01.beats)}
        silenceDips={[{ startFrame: B3.startFrame - 18, endFrame: B3.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: tattered_bill_hook (0..653) ==================== */}
      {/* S1[0]: 0-4.4s Real Daylight B-Roll + PhysicalObjectTearDown */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep19/broll/01_counting_cash.mp4"
          mode="fullbleed"
          kicker="SOMALIA · MONETARY AUTOPSY (1991–2026)"
          brightness={1.04}
        >
          <PhysicalObjectTearDownOpen />
          <ContrastPenTag
            text="Government vanished — the paper note kept trading!"
            left={88}
            bottom={84}
            fontSize={44}
            startFrame={14}
            tone="ink"
          />
          <SourceBadge tag="TRACK 2" text="Luther & White (2016) · World Bank (2018)" right={88} bottom={84} dark />
        </SplitFootageDesk>
      </Sequence>

      {/* S1[1]: Ink Ledger Surface — SplitFlapCounter + HeroMetricCard + CutoutSpecimenStrip */}
      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={11}>
            <SafeKicker label="THE TEXTBOOK PREDICTION VS. REALITY" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.02 }}>
                Empires Fall. Unbacked Bills Turn to{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>Wallpaper.</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 28, lineHeight: 1.06 }}>
                Confederate dollars died overnight in 1865. Somalia broke that rule for 35 years!
              </div>
              <div style={{ marginTop: 38 }}>
                <SplitFlapCounterNBE
                  label="CONFEDERATE PAPER (1865) VS. SOMALI SHILLING"
                  fromValue="$0.00 COLLAPSE"
                  toValue="35 YRS ALIVE"
                  flipFrame={18}
                  flipDuration={14}
                  tone="paper"
                  width={560}
                  fontSize={62}
                />
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 230 }}>
              <HeroMetricCard tag="CONTINUOUS STATELESS CIRCULATION" sub="Mogadishu markets (1991–2026)" accent="red" width={470}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color="#FFFFFF">
                  <span>35 YRS</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep19/shilling_note_cutout.png"
              tag="ORPHAN BANKNOTE · 1990 ISSUE"
              caption="1,000 Somali shillings traded daily with zero state backing."
              right={88}
              bottom={112}
            />
            <SourceBadge tag="HISTORY" text="Confederacy 1865 vs. Bakaara Market 1991–2026" left={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* S1[2]: Cream Surface — Centered CutoutStage Callout-Pin (zero overlap) */}
      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={14}>
            <SafeKicker label="THE MONETARY PARADOX" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep19/shilling_note_cutout.png"
              callouts={[
                { fromX: 430, fromY: 420, toX: 600, toY: 470, label: "Zero Treasury", noteX: 110, noteY: 350, startFrame: 6 },
                { fromX: 1460, fromY: 430, toX: 1300, toY: 470, label: "35 Yrs Alive!", noteX: 1410, noteY: 350, startFrame: 12 },
              ]}
              x={580}
              y={290}
              cutoutWidth={760}
              rotationDeg={-2}
              startFrame={-8}
              stickerBorderPx={0}
            />
            <ContrastPenTag
              text="No treasury. No parliament. Still spending every morning!"
              left={88}
              bottom={84}
              fontSize={44}
              tone="ink"
            />
            <SourceBadge tag="PARADOX" text="Stateless Fiat Currency · 1991–2026" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* S1[3]: Real Daylight B-Roll — Pouring Hot Tea + BrollRedMarkerSpotNBE */}
      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep19/broll/17_pouring_tea.mp4"
          mode="fullbleed"
          kicker="DAILY TRANSACTIONS · MOGADISHU MARKETS"
          badgeText="BREAD, TEA & BUSES"
          badgeSub="Everyday merchants still priced daily goods in orphan notes."
          brightness={1.08}
        >
          <BrollRedMarkerSpotNBE
            kind="circle"
            x={720}
            y={420}
            width={340}
            height={340}
            label="STILL BOUGHT TEA FOR 35 YRS"
            startFrame={12}
            durationFrames={102}
          />
          <BrollStickerPopupNBE
            stickerSrc="media/ep19/shilling_note_cutout.png"
            label="1990 ISSUE"
            sublabel="Accepted daily!"
            position="top-right"
            startFrame={10}
            durationFrames={105}
            stickerSize={210}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* S1[4]: Sampled f568 — PaperTear Wipe onto Cream Ledger + MarkerSplitBar (98% Fake vs 2% Original) */}
      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={12}>
              <SafeKicker label="IMF (2017) & U.S. STATE DEPT. · CIRCULATING SUPPLY" tone="ink" />
              <MarkerSplitBar
                title="Who Actually Printed Somalia's Cash?"
                subtitle="ESTIMATED SHARE OF CIRCULATING 1,000-SHILLING NOTES BY 2017"
                segments={[
                  { label: "Private Counterfeit Clones", value: 98, displayValue: "> 98% FAKE", isRed: true },
                  { label: "1990 Original", value: 2, displayValue: "< 2%", isRed: false },
                ]}
                startFrame={-24}
                x={88}
                y={236}
                width={1744}
                height={380}
              />
              <ContrastPenTag
                text="Over 98% of bills in circulation were unauthorized clones!"
                left={88}
                bottom={152}
                fontSize={44}
                startFrame={10}
                tone="red"
              />
              <SourceBadge tag="PRIMARY SOURCE" text="IMF Article IV (2017) · U.S. State Dept. Investment Statement" right={88} bottom={84} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 2: january_1991_vacuum (653..1085) ==================== */}
      {/* S2[0]: Ink Surface — 1991 Sovereign Shutdown Ledger (PnLStatement) */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={20}>
            <SafeKicker label="JANUARY 1991 · COMPLETE INSTITUTIONAL VACUUM" tone="red" />
            <PnLStatement
              filingTag="TRACK 2 · INSTITUTIONAL AUDIT (1991)"
              title="Central Bank & Sovereign Pillars"
              period="POST-JANUARY 1991 STATUS"
              rows={[
                { label: "National Government", value: "COLLAPSED", pct: "JAN 1991" },
                { label: "Central Bank of Somalia", value: "SHUT 18 YRS", pct: "1991–2009", highlightRed: true },
                { label: "Legal Tender Courts", value: "0 ACTIVE", pct: "SUSPENDED" },
                { label: "National Tax in Local Cash", value: "$0.00", pct: "0% GDP", isTotal: true, highlightRed: true },
              ]}
              startFrame={-28}
              framesPerRow={6}
              circleRowIndex={1}
              circleStartFrame={8}
              x={88}
              y={212}
              width={1160}
              footnote="Source: Luther & White (2016) · Central Bank of Somalia Historical Archive"
            />
            <CutoutSpecimenStrip
              src="media/nbe/gavel_cutout.png"
              tag="LEGAL TENDER ENFORCEMENT"
              caption="Zero courts forcing merchants to take paper cash."
              right={88}
              bottom={160}
              width={520}
            />
            <SourceBadge tag="JAN 1991" text="Central Bank Locked for 18 Years" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* S2[1]: Real Daylight B-Roll — Ledger Desk + BrollFloatingStatChartNBE */}
      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep19/broll/06_ledger_desk.mp4"
          mode="fullbleed"
          kicker="ZERO CENTRAL BANK · ZERO NATIONAL TAX"
          badgeText="18 YEARS SHUT"
          badgeSub="No official mint stood behind the Somali shilling."
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="SOVEREIGN BACKING (1991)"
            unitLabel="STATUS"
            bars={[
              { label: "CBS Closure Span", value: 18, displayValue: "18 YRS", isRed: true },
              { label: "Official Notes Printed", value: 0, displayValue: "0 BILLS" },
              { label: "Tax Demand in Cash", value: 0, displayValue: "0%" },
            ]}
            position="bottom-right"
            tone="ink"
            startFrame={8}
            durationFrames={92}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* S2[2]: BEAT 2 MIDPOINT — DeskCameraCanvas Continuous Archival Sweep */}
      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <DeskCameraCanvas
            worldWidth={2400}
            worldHeight={1280}
            keyframes={[
              { frame: 0, fx: 960, fy: 600, zoom: 1.0 },
              { frame: 54, fx: 1220, fy: 620, zoom: 1.06 },
              { frame: 108, fx: 1380, fy: 600, zoom: 1.02 },
            ]}
          >
            <div style={{ position: "absolute", left: 160, top: 140 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, letterSpacing: 2, color: NBE_COLORS.red }}>
                MONETARY TIMELINE · ARCHIVAL EVIDENCE DESK
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 900, color: NBE_COLORS.ink, marginTop: 8 }}>
                1991: The State Disappeared
              </div>
            </div>
            <ThermalReceipt
              header="CENTRAL BANK OF SOMALIA"
              subHeader="MOGADISHU · JAN 1991"
              items={[
                { label: "TREASURY BACKSTOP", price: "GONE" },
                { label: "PARLIAMENT / MINT", price: "CLOSED" },
                { label: "OFFICIAL NEW NOTES", price: "0 ISSUED" },
                { label: "CIRCULATING 1,000 SOS", price: "STILL TRADING" },
              ]}
              circleIndex={3}
              circleStartFrame={10}
              printStartFrame={-40}
              x={190}
              y={330}
              width={620}
              rotationDeg={-1.8}
              footer="NO ISSUER LEFT STANDING"
            />
            <EvidenceHighlightCard
              sourceHeader="CENTRAL BANK ARCHIVE · TRACK 2"
              filingMeta="LUTHER & WHITE (2016) · ECONOMIC INQUIRY"
              excerptLines={[
                {
                  text: "After January 1991, the Central Bank of Somalia shut its doors for eighteen years with zero tax collection in local paper.",
                  highlightPhrase: "shut its doors for eighteen years",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Yet the orphaned 1,000-shilling bill continued to trade every single day in Mogadishu.",
                  highlightPhrase: "continued to trade every single day",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
              ]}
              marginNote="Zero legal tender — still accepted!"
              startFrame={-20}
              x={940}
              y={330}
              width={1160}
              rotationDeg={0.8}
            />
          </DeskCameraCanvas>
        </BeatTransitionWrap>
      </Sequence>

      {/* S2[3]: Crimson Surface — ForensicStamp + CutoutSpecimenStrip */}
      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={23}>
            <SafeKicker label="THE SOVEREIGN VACUUM" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 220, width: 920 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 82, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.0 }}>
                No Treasury. No Mint. No Tax Law.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 24 }}>
                Who on earth would still trade paper backed by nobody?
              </div>
            </div>
            <ForensicStamp
              topLabel="SOMALIA · JANUARY 1991"
              text="ZERO ISSUER"
              subLabel="CENTRAL BANK CLOSED 18 YEARS"
              startFrame={6}
              x={980}
              y={250}
              width={780}
              rotationDeg={-5}
              color={NBE_COLORS.ink}
            />
            <CutoutSpecimenStrip
              src="media/nbe/rubber_stamp_cutout.png"
              tag="NO LEGAL TENDER"
              caption="Zero sovereign stamp enforcing currency acceptance."
              right={88}
              bottom={112}
              width={540}
            />
            <SourceBadge tag="AUDIT" text="1991–2009 Institutional Shutdown" left={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: ninety_eight_percent_twist (1085..1894) ==================== */}
      {/* S3[0]: Real Daylight B-Roll — Flipping Cash Bills + BrollStickerPopupNBE */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep19/broll/04_flipping_bills.mp4"
          mode="fullbleed"
          kicker="THE TWIST THAT BROKE MONETARY ECONOMICS"
          badgeText="> 98% COUNTERFEIT"
          badgeSub="Fake notes didn't cause hyperinflation — they stabilized!"
          brightness={1.03}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep19/cash_brick_cutout.png"
            label="PRIVATELY PRINTED"
            sublabel="Self-stabilizing fakes!"
            position="bottom-right"
            startFrame={10}
            durationFrames={112}
            stickerSize={230}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* S3[1]: Ink Surface — HeroMetricCard + SplitFlapCounterNBE */}
      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={31}>
            <SafeKicker label="THE SELF-STABILIZING COUNTERFEIT PARADOX" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.02 }}>
                Fake Cash Without{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>Hyperinflation</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 26 }}>
                Instead of Zimbabwe&apos;s 100-trillion bills, counterfeiters hit a hard physical floor!
              </div>
              <div style={{ marginTop: 40 }}>
                <SplitFlapCounterNBE
                  label="COUNTERFEIT MARKET EQUILIBRIUM"
                  fromValue="$0.30 / NOTE"
                  toValue="$0.03 FLOOR"
                  flipFrame={20}
                  flipDuration={14}
                  tone="red"
                  width={540}
                  fontSize={64}
                />
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 230 }}>
              <HeroMetricCard tag="IMF & U.S. STATE DEPT. (2017)" sub="Share of circulating notes fake" accent="light" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color={NBE_COLORS.red}>
                  <span>98%+</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <SourceBadge tag="PRIMARY DATA" text="IMF (2017) · Luther (2015, Public Choice)" left={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* S3[2]: BEAT 3 MIDPOINT — RedMarker Wipe onto Cream Ledger + EvidenceHighlightCard */}
      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={32}>
              <SafeKicker label="OFFICIAL FORENSIC CITATION · IMF & U.S. STATE DEPT." tone="ink" />
              <EvidenceHighlightCard
                sourceHeader="IMF ARTICLE IV (2017) · U.S. STATE DEPT."
                filingMeta="SOMALIA CURRENCY & MONETARY AUDIT"
                excerptLines={[
                  {
                    text: "An estimated 98 percent of Somali shilling banknotes currently in circulation are counterfeit copies printed privately abroad.",
                    highlightPhrase: "98 percent of Somali shilling banknotes",
                    highlightColor: "red",
                    highlightFrame: 6,
                  },
                  {
                    text: "Despite zero sovereign backing since 1991, the exchange rate converged near the ~$0.03 marginal cost of printing and shipping a single note.",
                    highlightPhrase: "$0.03 marginal cost of printing",
                    highlightColor: "red",
                    highlightFrame: 16,
                  },
                ]}
                marginNote="Counterfeit profit hit $0 — so presses stopped!"
                startFrame={-24}
                x={88}
                y={216}
                width={1260}
                rotationDeg={-0.6}
              />
              <CutoutSpecimenStrip
                src="media/ep19/cash_brick_cutout.png"
                tag="THREE-STAGE AUDIT"
                caption="1. Network Inertia · 2. $0.03 Print Floor · 3. Mobile Dollars"
                right={88}
                bottom={152}
                width={470}
              />
              <SourceBadge tag="TRACK 2" text="Peer-Reviewed Studies · World Bank · May 2026 Mogadishu Reports" left={88} bottom={84} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* S3[3]: Cream Surface — ThermalReceipt 3-Stage Audit Roadmap */}
      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={33}>
            <SafeKicker label="THE 35-YEAR MONETARY EXPERIMENT · 3 STAGES" tone="red" />
            <ThermalReceipt
              header="FORENSIC AUDIT ROADMAP"
              subHeader="SOMALIA · 1991 TO 2026"
              items={[
                { label: "STAGE 1: NETWORK INERTIA", price: "1991–1998", sublabel: "Bakaara Market keeps 1990 note alive" },
                { label: "STAGE 2: $0.03 PRINT FLOOR", price: "1996–2008", sublabel: "481B clones squeeze seigniorage to $0" },
                { label: "STAGE 3: MOBILE $ LEAP", price: "2009–2026", sublabel: "73% adults on keypad phones · 2026 paper revolt" },
              ]}
              circleIndex={1}
              circleStartFrame={12}
              printStartFrame={-45}
              x={88}
              y={204}
              width={760}
              rotationDeg={-1.2}
              footer="VERIFIED TRACK 2 SOURCES ONLY"
            />
            <div style={{ position: "absolute", right: 88, top: 244, width: 880 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 66, fontWeight: 900, color: NBE_COLORS.ink, lineHeight: 1.04 }}>
                Three Chapters of a Real-World Monetary Lab
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 42, fontWeight: 700, color: NBE_COLORS.red, marginTop: 22 }}>
                Peer-reviewed journals, World Bank surveys, and May 2026 ground reports.
              </div>
            </div>
            <SourceBadge tag="METHODOLOGY" text="Historical & Economic Forensics — Never Financial Advice" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* S3[4]: Real Daylight B-Roll — Produce Market Stall + BrollFloatingStatChartNBE */}
      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep19/broll/11_produce_stall.mp4"
          mode="fullbleed"
          kicker="STREET-LEVEL EVIDENCE · BAKAARA MARKET"
          badgeText="35-YEAR AUDIT"
          badgeSub="Every figure verified against primary academic & World Bank records."
          brightness={1.04}
        >
          <BrollFloatingStatChartNBE
            title="THREE EVIDENCE PILLARS"
            unitLabel="YEAR"
            bars={[
              { label: "Luther & White Market Audit", value: 95, displayValue: "1991–2016" },
              { label: "World Bank Mobile Survey", value: 90, displayValue: "2018 (73%)" },
              { label: "Mogadishu Cash Revolt", value: 100, displayValue: "MAY 2026", isRed: true },
            ]}
            position="bottom-right"
            tone="paper"
            startFrame={10}
            durationFrames={112}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* S3[5]: Ink Surface — ForensicStamp YPP Disclaimer + Cutout */}
      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={35}>
            <SafeKicker label="EDITORIAL STANDARD · ZERO FINANCIAL ADVICE" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 230, width: 920 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 74, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.04 }}>
                Pure Monetary Forensics. With Receipts.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 42, fontWeight: 700, color: "rgba(255,255,255,0.9)", marginTop: 22 }}>
                Open Somalia&apos;s final pre-collapse balance sheet first!
              </div>
            </div>
            <ForensicStamp
              topLabel="NOT BORING ECONOMICS · TRACK 2"
              text="FORENSICS ONLY"
              subLabel="HISTORICAL AUDIT · NOT FINANCIAL ADVICE"
              startFrame={6}
              x={980}
              y={260}
              width={780}
              rotationDeg={-4}
              color={NBE_COLORS.red}
            />
            <CutoutSpecimenStrip
              src="media/ep19/keypad_phone_cutout.png"
              tag="NEXT CHAPTER"
              caption="1985–1990 Balance Sheet -> Bakaara Market Network Inertia"
              right={88}
              bottom={112}
              width={520}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
