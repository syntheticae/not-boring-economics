import React from "react";
import { AbsoluteFill, Sequence, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PerforatedStubTeardown } from "../../../components/nbe/PerforatedStubTeardown";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  antiFreezeMotion,
  ContrastPenTag,
  DarkLedgerGrid,
  HeroMetricCard,
  SafeKicker,
  SourceBadge,
} from "../components/ep10Ui";
import { buildBeatSfx, getBeat, getEp10Chapter, sliceSubShots } from "./chapterHelpers";

const CH01 = getEp10Chapter("ch01");
const B1 = getBeat(CH01, "wallet_shock"); // 0..709
const B2 = getBeat(CH01, "worgl_tease"); // 709..1382
const B3 = getBeat(CH01, "central_paradox"); // 1382..2050

const S1 = sliceSubShots(B1, 145); // [142, 142, 142, 142, 141]
const S2 = sliceSubShots(B2, 145); // [135, 135, 135, 134, 134]
const S3 = sliceSubShots(B3, 145); // [134, 134, 134, 133, 133]

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations:
 * B1: S1[0](142) + S1[3](142) = 284
 * B2: S2[0](135) + S2[3](134) = 269
 * B3: S3[0](134) + S3[3](133) = 267
 * Total = 820f (40.0% of 2050f).
 */
export const brollDurationFrames = 820;

const MotionHold: React.FC<{ seed: number; children: React.ReactNode }> = ({ seed, children }) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{ transform: antiFreezeMotion(frame, seed) }}>{children}</AbsoluteFill>;
};

/** Opening Archetype: PhysicalObjectTearDown — sunlit bills + stamped countdown slab in 0–5s. */
const ExpirationHookOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardP = spring({ frame, fps, config: { damping: 14, stiffness: 215, mass: 0.78 } });
  const stampP = spring({ frame: Math.max(0, frame - 14), fps, config: { damping: 11, stiffness: 260, mass: 0.7 } });

  return (
    <div
      style={{
        position: "absolute",
        left: 88,
        right: 88,
        top: 250,
        display: "grid",
        gridTemplateColumns: "1.15fr 0.85fr",
        gap: 40,
        zIndex: 32,
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(253,253,251,0.97)",
          border: `4px solid ${NBE_COLORS.ink}`,
          borderTop: `12px solid ${NBE_COLORS.red}`,
          padding: "28px 36px 32px 36px",
          boxShadow: "0 26px 52px rgba(17,17,17,0.34)",
          transform: `translateY(${((1 - cardP) * 32).toFixed(1)}px) rotate(-0.9deg)`,
          opacity: Math.min(1, cardP * 1.6),
        }}
      >
        <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, letterSpacing: 2, color: NBE_COLORS.muted }}>
          ECONOMIC THOUGHT EXPERIMENT · TRACK 3
        </div>
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 116, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 0.94, marginTop: 22 }}>
          EXPIRES IN{" "}
          <RedPenWrap mode="circle" startFrame={16} padX={16} padY={10} color={NBE_COLORS.red}>
            <span style={{ color: NBE_COLORS.red }}>30 DAYS</span>
          </RedPenWrap>
        </div>
        <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 20 }}>
          No renewal stamp? Your bill goes void.
        </div>
      </div>

      <div
        style={{
          backgroundColor: "rgba(17,17,17,0.94)",
          border: `4px solid ${NBE_COLORS.red}`,
          borderTop: `12px solid ${NBE_COLORS.red}`,
          padding: "28px 34px 30px 34px",
          boxShadow: "0 26px 52px rgba(17,17,17,0.44)",
          transform: `translateY(${((1 - stampP) * 34).toFixed(1)}px) rotate(1.1deg)`,
          opacity: Math.min(1, stampP * 1.6),
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, letterSpacing: 2, color: "rgba(255,255,255,0.8)" }}>
          MONTHLY STAMP TAX
        </div>
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 118, fontWeight: 700, color: NBE_COLORS.red, lineHeight: 0.94, marginTop: 12 }}>
          -1% / MO
        </div>
        <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 40, fontWeight: 700, color: "#FFFFFF", marginTop: 14 }}>
          Spend before midnight — or pay to keep it alive.
        </div>
      </div>
    </div>
  );
};

export const Ep10Ch01ColdOpen: React.FC = () => {
  const sfxCues = buildBeatSfx(CH01.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.24, durationFrames: 36 },
    { frame: 18, src: "audio/sfx/sfx_card_slap.wav", volume: 0.34, durationFrames: 18 },
    { frame: B1.startFrame + S1[2].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.32, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 10, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.3, durationFrames: 26 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 20 },
    { frame: B3.startFrame + S3[2].startFrame + 16, src: "audio/sfx/seismic_impact.wav", volume: 0.34, durationFrames: 24 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH01.voSrc}
        bgmSrc={CH01.bgmSrc}
        totalFrames={CH01.durationFrames}
        bgmIntroVol={0.22}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.2}
        silenceDips={[
          { startFrame: 676, endFrame: 694, fadeFrames: 5 },
          { startFrame: 1348, endFrame: 1366, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: wallet_shock (0..709) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep10/broll/broll_01_cash_hands.mp4"
            mode="fullbleed"
            kicker="DAY 30 EXPIRATION · DEMURRAGE TEST"
            markerNote="What do you do in the next 48 hours?"
          />
          <ExpirationHookOverlay />
          <SourceBadge tag="TRACK 3 · THOUGHT EXPERIMENT" text="Wörgl 1932 Ledger × Modern Central Bank Data" right={88} bottom={44} dark />
        </AbsoluteFill>
      </Sequence>

      {/* PhysicalObjectTearDown Hero: Expiring $100 Banknote Perforation Rip */}
      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={101}>
            <SafeKicker label="PHYSICAL OBJECT TEARDOWN · EXPIRING BANKNOTE" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 260, top: 270 }}>
              <PerforatedStubTeardown
                faceLabel="30-DAY EXPIRING NOTE"
                faceValue="$100"
                stubTag="STAMP DUE"
                revealTitle="HOLD PAST DAY 30 -> ROT TAX"
                rows={[
                  { label: "Month 1 Renewal Stamp", amount: "-1.0%", note: "Paid in hard cash" },
                  { label: "Annual Holding Penalty", amount: "-12.0%", note: "If parked in drawer", accent: true },
                  { label: "Skip The Stamp?", amount: "VOID", note: "Note ceases to circulate", accent: true },
                ]}
                footerNote="Pass the bill before midnight -> 0% fee paid by you"
                tearStartFrame={16}
                width={1380}
                playSfx={true}
              />
            </div>
            <SourceBadge tag="MECHANISM" text="Demurrage: carrying cost on idle cash balances" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
            <DarkLedgerGrid />
            <MotionHold seed={103}>
              <SafeKicker label="48-HOUR BEHAVIORAL SHIFT" tone="red" left={88} top={112} />
              <div style={{ position: "absolute", left: 100, top: 255, width: 1120 }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.74)" }}>
                  HOLDING CASH = GUARANTEED LOSS
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 132, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                  DON&apos;T{" "}
                  <RedPenWrap mode="strike" startFrame={12} padX={10} padY={10} color={NBE_COLORS.red}>
                    <span style={{ color: "rgba(255,255,255,0.68)" }}>HOARD</span>
                  </RedPenWrap>{" "}
                  — SPEND
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 26 }}>
                  Groceries, barber, hardware bill, overdue tabs — cleared before midnight.
                </div>
              </div>
              <ForensicStamp
                topLabel="HOT-POTATO VELOCITY"
                text="PASS IT ON"
                subLabel="Baker races to spend it too"
                x={1290}
                y={330}
                width={520}
                startFrame={18}
                rotationDeg={-3}
              />
              <SourceBadge tag="BEHAVIORAL CHAIN" text="Every recipient becomes an urgent spender" right={88} bottom={44} dark />
            </MotionHold>
          </AbsoluteFill>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep10/broll/broll_03_bakery_bread.mp4"
          mode="split"
          side="left"
          kicker="HOT-POTATO CHAIN REACTION"
          markerNote="The baker takes your bill — and spends it before sunset."
        >
          <SafeKicker label="MULTIPLIER IN MOTION" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 260 }}>
            <HeroMetricCard tag="SAME NOTE · ONE WEEK" sub="Changes hands again & again" accent="red" width={490}>
              1 BILL
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Nobody sleeps holding it!" left={88} bottom={128} fontSize={40} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={105}>
            <SafeKicker label="NOT SCI-FI · REAL 1932 EXPERIMENT" tone="ink" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="HISTORICAL PRECEDENT · TYROL, AUSTRIA"
              filingMeta="JULY 31, 1932 — SEPTEMBER 15, 1933 (13.5 MONTHS)"
              excerptLines={[
                {
                  text: "Sounds like a dystopian sci-fi plot — except one desperate Alpine town actually printed expiring money during the Great Depression.",
                  highlightPhrase: "actually printed expiring money",
                  highlightColor: "red",
                  highlightFrame: 10,
                },
                {
                  text: "Every single Labor Certificate lost 1% of its value each month unless the holder bought a relief stamp.",
                  highlightPhrase: "lost 1% of its value each month",
                  highlightColor: "red",
                  highlightFrame: 24,
                },
              ]}
              marginNote="Wörgl, Austria — 4,216 residents tested it live!"
              x={88}
              y={235}
              width={1140}
              rotationDeg={-0.7}
              startFrame={0}
            />
            <div style={{ position: "absolute", left: 1300, top: 290 }}>
              <HeroMetricCard tag="EXPERIMENT LENGTH" sub="July 1932 to Sept 1933" accent="ink" width={490}>
                13.5 MO
              </HeroMetricCard>
            </div>
            <SourceBadge tag="PRIMARY ARCHIVE" text="Unterguggenberger Institute · Wörgl 1932–1933" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: worgl_tease (709..1382) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep10/broll/broll_05_austria_alpine.mp4"
          mode="fullbleed"
          kicker="WÖRGL, AUSTRIA · JULY 1932"
          markerNote="One Alpine railway town ran Gesell's expiring-cash test live."
          badgeText="-1%/MO"
          badgeSub="Monthly stamp fee"
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <GraphPaperDesk>
            <MotionHold seed={107}>
              <SafeKicker label="THE 13.5-MONTH UNEMPLOYMENT SHOCK" tone="red" left={88} top={112} />
              <div style={{ position: "absolute", left: 88, top: 220, width: 830, backgroundColor: NBE_COLORS.receipt, border: `4px solid ${NBE_COLORS.ink}`, borderTop: `12px solid ${NBE_COLORS.red}`, padding: "30px 36px", boxShadow: "0 22px 44px rgba(17,17,17,0.16)" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, letterSpacing: 1.8, color: NBE_COLORS.red }}>
                  WÖRGL, AUSTRIA (WITH STAMP SCRIP)
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 136, fontWeight: 700, color: NBE_COLORS.red, lineHeight: 0.94, marginTop: 18 }}>
                  -16%
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 42, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 14 }}>
                  Joblessness dropped in 13.5 months
                </div>
              </div>
              <div style={{ position: "absolute", left: 970, top: 220, width: 860, backgroundColor: NBE_COLORS.ink, border: `4px solid ${NBE_COLORS.ink}`, borderTop: `12px solid ${NBE_COLORS.muted}`, padding: "30px 36px", boxShadow: "0 22px 44px rgba(17,17,17,0.28)" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, letterSpacing: 1.8, color: "rgba(255,255,255,0.75)" }}>
                  REST OF AUSTRIA (STANDARD SCHILLINGS)
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 136, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                  +19%
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 42, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 14 }}>
                  National unemployment surged higher
                </div>
              </div>
              <div style={{ position: "absolute", left: 88, top: 685, width: 1742, backgroundColor: NBE_COLORS.red, color: "#FFFFFF", padding: "18px 30px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 800, letterSpacing: 1.6 }}>
                  NET DIVERGENCE INSIDE THE SAME DEPRESSION
                </span>
                <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 52, fontWeight: 700 }}>
                  35 PERCENTAGE-POINT SPREAD
                </span>
              </div>
              <SourceBadge tag="ARCHIVE SCOREBOARD" text="Unterguggenberger Institute & Fed. Reserve Bank of Cleveland (2008)" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={108}>
            <SafeKicker label="THE CONTAGION EFFECT · 1933" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="WÖRGL COPYCAT QUEUE"
              subHeader="AUSTRIAN MUNICIPAL ARCHIVES · 1933"
              items={[
                { label: "Wörgl Population", price: "4,216" },
                { label: "Monthly Decay Stamp", price: "1% / MO" },
                { label: "Circulation Speed", price: "9–10×" },
                { label: "Wörgl Jobless Change", price: "-16%" },
                { label: "Towns Ready To Copy", price: "170–200" },
              ]}
              circleIndex={4}
              circleStartFrame={16}
              printStartFrame={-20}
              footer="Mayors flooded Wörgl for the blueprint"
              framesPerLine={1}
              x={110}
              y={195}
              width={740}
              rotationDeg={-1.2}
            />
            <div style={{ position: "absolute", left: 950, top: 265, width: 860 }}>
              <HeroMetricCard tag="MUNICIPALITIES LINED UP" sub="Ready to print identical stamp scrip" accent="red" width={520}>
                170+ TOWNS
              </HeroMetricCard>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 38, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 34, lineHeight: 1.24 }}>
                Word spread across Europe and reached Yale economist Irving Fisher in America.
              </div>
            </div>
            <SourceBadge tag="1933 RECORD" text="170–200 Austrian towns prepared local stamp scrip" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep10/broll/broll_07_road_paving.mp4"
          mode="fullbleed"
          kicker="REAL STREETS · REAL PAYROLLS"
          markerNote="Over 100,000 Schillings in public works from one revolving pool."
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <DarkLedgerGrid opacity={0.75} />
          <MotionHold seed={110}>
            <SafeKicker label="SEPTEMBER 1933 · COURT SHUTDOWN" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 270, width: 1120 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 800, letterSpacing: 2.2, color: "rgba(255,255,255,0.88)" }}>
                AUSTRIAN NATIONAL BANK · NOTE MONOPOLY LAWSUIT
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 138, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                KILLED OVERNIGHT
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: "#FFFFFF", marginTop: 22 }}>
                Dragged into court — and shut down on a winning streak.
              </div>
            </div>
            <ForensicStamp
              topLabel="SEPT 15, 1933"
              text="BANNED"
              subLabel="Central bank note monopoly"
              x={1300}
              y={330}
              width={510}
              startFrame={12}
              rotationDeg={-4}
            />
            <SourceBadge tag="COURT ORDER" text="Oesterreichische Nationalbank v. Wörgl (1933)" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 3: central_paradox (1382..2050) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep10/broll/broll_09_bank_colonnade.mp4"
          mode="fullbleed"
          kicker="THE CENTRAL MONETARY PARADOX"
          markerNote="Why did rotting cash save a frozen town — yet threaten a healthy economy?"
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={112}>
              <SafeKicker label="THE TWO-REGIME QUESTION" tone="red" left={88} top={112} />
              <MarkerSplitBar
                title="Same 30-Day Expiration Rule — Two Opposite Economic Outcomes"
                subtitle="Frozen depression town with idle labor vs. full-employment modern economy"
                segments={[
                  { label: "Frozen Depression: Unlocks Real Output", value: 50, displayValue: "JUMP-START" },
                  { label: "Full Employment: Ignites Asset Flight & Inflation", value: 50, displayValue: "OVERHEAT", isRed: true },
                ]}
                x={88}
                y={245}
                width={1740}
                height={430}
                seed={112}
              />
              <SourceBadge tag="EPISODE THESIS" text="Testing M × V = P × Q across 90 years of evidence" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={113}>
            <SafeKicker label="THREE PRIMARY LEDGERS WE ARE OPENING" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 88, top: 235, right: 88, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 32 }}>
              {[
                { num: "01", tag: "1932–1933 ARCHIVE", head: "Wörgl Ledgers", sub: "1%/mo stamp, 9–10× velocity, -16% vs +19% jobs" },
                { num: "02", tag: "2003–2022 EUROPE", head: "Chiemgauer & NIRP", sub: "Bavaria 6%/yr scrip + ECB -0.50% / SNB -0.75%" },
                { num: "03", tag: "2020 · >1M USERS", head: "Hangzhou Coupons", sub: "¥3.4–¥5.8 spend per ¥1 vs CARES 40% cash spend", red: true },
              ].map((c) => (
                <div
                  key={c.num}
                  style={{
                    backgroundColor: c.red ? NBE_COLORS.ink : NBE_COLORS.receipt,
                    border: `4px solid ${c.red ? NBE_COLORS.red : NBE_COLORS.ink}`,
                    borderTop: `12px solid ${c.red ? NBE_COLORS.red : NBE_COLORS.ink}`,
                    padding: "30px 32px",
                    boxShadow: "0 20px 42px rgba(17,17,17,0.18)",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, letterSpacing: 1.8, color: c.red ? "#F3D3CF" : NBE_COLORS.red }}>
                    EXHIBIT {c.num} · {c.tag}
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 44, fontWeight: 800, color: c.red ? "#FFFFFF" : NBE_COLORS.ink, marginTop: 18, lineHeight: 1.08 }}>
                    {c.head}
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 23, color: c.red ? "rgba(255,255,255,0.88)" : NBE_COLORS.inkSoft, marginTop: 18, lineHeight: 1.42 }}>
                    {c.sub}
                  </div>
                </div>
              ))}
            </div>
            <SourceBadge tag="90-YEAR AUDIT" text="Track 3: Formal Theory + Historical & Modern Empirical Data" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep10/broll/broll_10_mobile_voucher.mp4"
          mode="split"
          side="right"
          kicker="MODERN DIGITAL TEST · 2020"
          markerNote="Over 1 million users tested expiring digital vouchers live."
        >
          <SafeKicker label="U. CHICAGO × PEKING U. STUDY" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 260 }}>
            <HeroMetricCard tag="EXTRA SPENDING PER ¥1" sub="Hangzhou expiring vouchers (2020)" accent="red" width={490}>
              3.4–5.8×
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Wait till you see CARES cash!" left={88} bottom={128} fontSize={38} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={115}>
            <SafeKicker label="FORENSIC MONETARY HISTORY · NOT FINANCIAL ADVICE" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 280, width: 1180 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.74)" }}>
                STEP 01 · OPEN THE 1916 MECHANISM
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 122, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.96, marginTop: 18 }}>
                WHY NORMAL CASH{" "}
                <RedPenWrap mode="underline" startFrame={10} padX={8} padY={12} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>FREEZES</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 46, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 26 }}>
                Monetary history &amp; economic theory only — never financial advice.
              </div>
            </div>
            <SourceBadge tag="NEXT CHAPTER" text="Silvio Gesell (1916) & Irving Fisher's M × V = P × Q" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
