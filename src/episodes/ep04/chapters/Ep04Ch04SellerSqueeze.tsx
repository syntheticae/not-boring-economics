import React from "react";
import {
  AbsoluteFill,
  Easing,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AnimatedNumberRoll } from "../../../components/nbe/AnimatedNumberRoll";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MultiAngleShotDirector } from "../../../components/nbe/MultiAngleShotDirector";
import { PhotoCutout } from "../../../components/nbe/PhotoCutout";
import { PnLStatement } from "../../../components/nbe/PnLStatement";
import { PrimeTollDiorama } from "../../../components/nbe/PrimeTollDiorama";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  buildBeatSfx,
  getBeat,
  getEp04Chapter,
  sliceSubShots,
  wordCueLocal,
} from "./chapterHelpers";

const CH04 = getEp04Chapter("ch04");
const B1 = getBeat(CH04, "tollbooth_receipt"); // 0 -> 934 (934f)
const B2 = getBeat(CH04, "q3_crossover"); // 934 -> 1706 (772f)
const B3 = getBeat(CH04, "fee_2027"); // 1706 -> 2889 (1183f)

const S1 = sliceSubShots(B1, 145); // 104, 127, 85, 99, 124, 84, 81, 131, 99
const S2 = sliceSubShots(B2, 145); // 144, 106, 81, 102, 118, 106, 115
const S3 = sliceSubShots(B3, 145); // 76, 145, 102, 107, 89, 105, 132, 110, 102, 107, 108

/**
 * Exact sum of <OffthreadVideo> B-roll <Sequence> durations in ch04:
 * B1: S1[0](104) + S1[2](85) + S1[4](124) + S1[7](131) = 444
 * B2: S2[1](106) + S2[3](102) + S2[5](106) = 314
 * B3: S3[0](76) + S3[3](107) + S3[5](105) + S3[7](110) + S3[9](107) = 505
 * Total = 1263 / 2889 = 43.72%
 */
export const brollDurationFrames = 1263;

const ContrastPenTag: React.FC<{
  text: string;
  x?: number;
  y: number;
  startFrame: number;
  fontSize?: number;
  rotationDeg?: number;
  maxWidth?: number;
}> = ({ text, x = 94, y, startFrame, fontSize = 58, rotationDeg = -2.5, maxWidth = 680 }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [startFrame, startFrame + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        maxWidth,
        backgroundColor: "rgba(17,17,17,0.86)",
        borderLeft: "6px solid #D7261E",
        padding: "14px 26px",
        transform: `rotate(${rotationDeg}deg)`,
        fontFamily: NBE_FONTS.hand,
        fontSize,
        fontWeight: 700,
        color: "#FFFFFF",
        lineHeight: 1.04,
        whiteSpace: "pre-line",
        opacity,
        boxShadow: "0 14px 32px rgba(17,17,17,0.34)",
      }}
    >
      {text}
    </div>
  );
};

const PillBadge: React.FC<{
  text: string;
  bg?: string;
  color?: string;
  border?: string;
  fontSize?: number;
}> = ({
  text,
  bg = NBE_COLORS.red,
  color = "#FFFFFF",
  border,
  fontSize = 18,
}) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 10,
      backgroundColor: bg,
      color,
      border,
      fontFamily: NBE_FONTS.mono,
      fontSize,
      fontWeight: 700,
      letterSpacing: 2.3,
      padding: "9px 18px",
      whiteSpace: "nowrap",
    }}
  >
    {text}
  </div>
);

/** Persistent high-contrast source disclaimer badge pinned throughout the entire fee_2027 beat. */
const Non10KSourceBadge: React.FC = () => (
  <div
    style={{
      position: "absolute",
      top: 96,
      right: 72,
      zIndex: 90,
      display: "flex",
      alignItems: "center",
      gap: 12,
      backgroundColor: NBE_COLORS.ink,
      border: `3px solid ${NBE_COLORS.red}`,
      padding: "10px 20px",
      boxShadow: "0 12px 30px rgba(17,17,17,0.38)",
    }}
  >
    <span
      style={{
        width: 11,
        height: 11,
        backgroundColor: NBE_COLORS.red,
        flexShrink: 0,
      }}
    />
    <span
      style={{
        fontFamily: NBE_FONTS.mono,
        fontSize: 15.5,
        fontWeight: 700,
        letterSpacing: 1.8,
        color: "#FFFFFF",
        whiteSpace: "nowrap",
      }}
    >
      SOURCE: SELLER CENTRAL / PRESS — NOT 10-K
    </span>
  </div>
);

/** Horizontal parity meter for B2 S2[4]: Online Stores vs 3P + Ads (96.6%). */
const Q3ParityMeter: React.FC = () => {
  const frame = useCurrentFrame();
  const p1 = interpolate(frame, [4, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const p2 = interpolate(frame, [18, 42], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 40, marginTop: 48, width: 1520 }}>
      <div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 12 }}>
          <span style={{ fontFamily: NBE_FONTS.serif, fontSize: 38, fontWeight: 700, color: NBE_COLORS.barGrey }}>
            Online Stores (Amazon buys & resells)
          </span>
          <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 42, fontWeight: 700, color: "#FFFFFF" }}>
            $68.47B (100%)
          </span>
        </div>
        <div style={{ width: "100%", height: 64, backgroundColor: "rgba(255,255,255,0.12)", border: "2px solid rgba(255,255,255,0.35)" }}>
          <div style={{ width: `${100 * p1}%`, height: "100%", backgroundColor: NBE_COLORS.barGreyDark }} />
        </div>
      </div>

      <div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 12 }}>
          <span style={{ fontFamily: NBE_FONTS.serif, fontSize: 38, fontWeight: 800, color: "#FFFFFF" }}>
            3P Seller ($46.49B) + Ads ($19.64B)
          </span>
          <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 48, fontWeight: 700, color: NBE_COLORS.red }}>
            <RedPenWrap mode="circle" startFrame={38} durationFrames={12} color={NBE_COLORS.red} strokeWidth={5.5} padX={16} padY={4}>
              $66.13B (96.6%)
            </RedPenWrap>
          </span>
        </div>
        <div style={{ width: "100%", height: 64, backgroundColor: "rgba(255,255,255,0.12)", border: `3px solid ${NBE_COLORS.red}` }}>
          <div style={{ width: `${96.6 * p2}%`, height: "100%", backgroundColor: NBE_COLORS.red }} />
        </div>
      </div>

      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, color: "#FFFFFF", letterSpacing: 1.5 }}>
        GAP LEFT: ONLY <span style={{ color: NBE_COLORS.red }}>$2.34B</span> BEFORE PRIME SUBSCRIPTIONS
      </div>
    </div>
  );
};

/** 4-stack fee tile cards for B1 S1[3]. */
const SellerFeeTiles: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const tiles = [
    { idx: "01", title: "REFERRAL FEES", note: "Cut of every merchant sale" },
    { idx: "02", title: "STORAGE FEES", note: "Monthly warehouse shelf rent" },
    { idx: "03", title: "FULFILLMENT (FBA)", note: "Pick, pack, and box handling" },
    { idx: "04", title: "SHIPPING SERVICES", note: "Carrier & delivery pass-through" },
  ];

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 26, marginTop: 46, maxWidth: 1080 }}>
      {tiles.map((t, i) => {
        const p = spring({
          frame: Math.max(0, frame - i * 8),
          fps,
          config: { damping: 15, stiffness: 165, mass: 0.78 },
        });
        return (
          <div
            key={i}
            style={{
              backgroundColor: i === 2 ? NBE_COLORS.red : "rgba(255,255,255,0.08)",
              border: `3px solid ${i === 2 ? "#FFFFFF" : "rgba(255,255,255,0.35)"}`,
              padding: "28px 30px",
              transform: `translateY(${(1 - p) * 28}px)`,
              opacity: Math.min(1, p * 1.4),
            }}
          >
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 700, letterSpacing: 2, color: i === 2 ? "#FFFFFF" : NBE_COLORS.red }}>
              {t.idx}
            </div>
            <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 42, fontWeight: 700, color: "#FFFFFF", marginTop: 8 }}>
              {t.title}
            </div>
            <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, color: "rgba(255,255,255,0.88)", marginTop: 8 }}>
              {t.note}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export const Ep04Ch04SellerSqueeze: React.FC = () => {
  const sum240Cue = wordCueLocal(CH04, B1, "two", 621);
  const crossoverCue = wordCueLocal(CH04, B2, "eighty", 587);
  const nineteenCue = wordCueLocal(CH04, B3, "nineteen", 710);

  const sfxCues = buildBeatSfx(CH04.beats, [
    { frame: B1.startFrame + S1[1].startFrame + 16, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.24, durationFrames: 34 },
    { frame: B1.startFrame + S1[3].startFrame + 10, src: "audio/sfx/sfx_card_slap.wav", volume: 0.3, durationFrames: 20 },
    { frame: B1.startFrame + sum240Cue, src: "audio/sfx/seismic_impact.wav", volume: 0.34, durationFrames: 34 },
    { frame: B1.startFrame + S1[8].startFrame + 18, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.28, durationFrames: 22 },
    { frame: B2.startFrame + S2[0].startFrame + 12, src: "audio/sfx/hud_tick.wav", volume: 0.24, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 18, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.26, durationFrames: 22 },
    { frame: B2.startFrame + crossoverCue, src: "audio/sfx/sub_drop.wav", volume: 0.36, durationFrames: 34 },
    { frame: B2.startFrame + S2[6].startFrame + 14, src: "audio/sfx/sfx_cha_ching.wav", volume: 0.34, durationFrames: 36 },
    { frame: B3.startFrame + S3[1].startFrame + 10, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.26, durationFrames: 22 },
    { frame: B3.startFrame + S3[4].startFrame + 8, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.34, durationFrames: 22 },
    { frame: B3.startFrame + nineteenCue, src: "audio/sfx/micro_pop.wav", volume: 0.32, durationFrames: 18 },
    { frame: B3.startFrame + S3[10].startFrame + 10, src: "audio/sfx/sfx_card_slap.wav", volume: 0.32, durationFrames: 22 },
  ]);

  const silenceDips = [
    // Pre-punchline dips (0.67s)
    { startFrame: B1.startFrame + 603, endFrame: B1.startFrame + 623, fadeFrames: 5 },
    { startFrame: B2.startFrame + 569, endFrame: B2.startFrame + 589, fadeFrames: 5 },
    { startFrame: B3.startFrame + 692, endFrame: B3.startFrame + 712, fadeFrames: 5 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH04.voSrc}
        bgmSrc={CH04.bgmSrc}
        totalFrames={CH04.durationFrames}
        sfxCues={sfxCues}
        silenceDips={silenceDips}
        bgmIntroVol={0.22}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.2}
      />

      {/* ==================== BEAT 1: tollbooth_receipt (0 -> 934) ==================== */}
      {/* S1[0]: B-ROLL fullbleed (104f) */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep04/broll/broll_09_small_biz.mp4"
          mode="fullbleed"
          startFrom={12}
          kicker="CHAPTER 04  ·  THE SELLER TOLLBOOTH"
          badgeText="ONLY HALF THE CHECK."
        >
          <ContrastPenTag
            text="now stack 3P fees →"
            x={94}
            y={540}
            startFrame={18}
            fontSize={62}
            rotationDeg={-2.5}
            maxWidth={680}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* S1[1]: PAPER (127f) — Revenue disaggregation table */}
      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S1[1].durationFrames} entry="drop-up" fromScale={1.0} toScale={1.035}>
            <PnLStatement
              filingTag="AMZN  ·  FY2025 FORM 10-K  (ACC 0001018724-26-000004)"
              title="Revenue Disaggregation"
              period="FY2025"
              x={190}
              y={104}
              width={1540}
              framesPerRow={11}
              rotationDeg={-0.3}
              circleRowIndex={1}
              circleStartFrame={46}
              rows={[
                { label: "Online Stores (1P retail)", value: "$269.29B", pct: "37.6%" },
                { label: "Third-Party Seller Services", value: "$172.16B", pct: "24.0%", highlightRed: true },
                { label: "Advertising Services", value: "$68.64B", pct: "9.6%", highlightRed: true },
                { label: "AWS Cloud Services", value: "$128.73B", pct: "18.0%" },
                { label: "Subscription Services (Prime)", value: "$49.62B", pct: "6.9%" },
                { label: "Physical Stores & Other", value: "$28.50B", pct: "4.0%" },
              ]}
              footnote="Source: Amazon.com, Inc. FY2025 Form 10-K. Total net sales: $716.924B."
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* S1[2]: B-ROLL split (85f) */}
      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep04/broll/broll_04_taping_box.mp4"
          mode="split"
          side="left"
          startFrom={10}
          kicker="3P SELLER SERVICES"
          markerNote="every box taxed"
        >
          <ThermalReceipt
            header="3P FEE STACK"
            subHeader="FY2025 10-K CATEGORIES"
            x={160}
            y={128}
            width={620}
            rotationDeg={-1.4}
            framesPerLine={10}
            highlightIndex={3}
            highlightStartFrame={36}
            items={[
              { label: "REFERRAL FEES", price: "COMMISSION", sublabel: "Share of merchant gross sale" },
              { label: "STORAGE FEES", price: "PER CUBIC FT", sublabel: "Warehouse shelf rent" },
              { label: "FBA PICK & PACK", price: "PER UNIT", sublabel: "Fulfillment by Amazon" },
              { label: "SHIPPING SERVICES", price: "INCLUDED", sublabel: "Total category: $172.16B" },
            ]}
            footer="AUDITED CATEGORY · FY25 10-K"
          />
        </SplitFootageDesk>
      </Sequence>

      {/* S1[3]: INK (99f) — 4 stacked fee tiles */}
      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S1[3].durationFrames} entry="whip-right" fromScale={1.0} toScale={1.04}>
            <div style={{ position: "absolute", left: 96, right: 96, top: 122 }}>
              <PillBadge text="INSIDE THE $172.16B LINE ITEM" bg={NBE_COLORS.red} fontSize={17} />
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 68, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.0, marginTop: 22 }}>
                What Merchants Pay Amazon
              </div>
              <SellerFeeTiles />
            </div>
            <PhotoCutout
              src="media/ep04/prime_box_cutout.png"
              x={1240}
              y={230}
              width={480}
              startFrame={10}
              rotationDeg={4}
              stickerBorderPx={9}
            />
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      {/* S1[4]: B-ROLL fullbleed (124f) */}
      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep04/broll/broll_03_conveyor.mp4"
          mode="fullbleed"
          startFrom={36}
          kicker="FY2025 FORM 10-K  ·  AUDITED"
        >
          <div
            style={{
              position: "absolute",
              left: 88,
              bottom: 106,
              backgroundColor: NBE_COLORS.receipt,
              border: `4px solid ${NBE_COLORS.ink}`,
              padding: "30px 48px",
              boxShadow: "0 24px 56px rgba(17,17,17,0.34)",
            }}
          >
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, fontWeight: 700, letterSpacing: 2, color: NBE_COLORS.muted }}>
              THIRD-PARTY SELLER SERVICES (FY25)
            </div>
            <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 120, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.94, marginTop: 10 }}>
              <AnimatedNumberRoll from={140.05} to={172.16} startFrame={6} durationFrames={28} prefix="$" suffix="B" decimals={2} />
            </div>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, color: NBE_COLORS.red, fontWeight: 700, marginTop: 10 }}>
              FY23 $140.05B → FY24 $156.15B → FY25 $172.16B
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      {/* S1[5]: PAPER (84f) — ThermalReceipt stacking 3P + Ads */}
      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S1[5].durationFrames} entry="desk-settle" fromScale={1.0} toScale={1.035}>
            <ThermalReceipt
              header="SELLER TOLLBOOTH"
              subHeader="FY2025 FORM 10-K  ·  COMBINED"
              x={220}
              y={128}
              width={680}
              rotationDeg={-1.8}
              framesPerLine={12}
              circleIndex={2}
              circleStartFrame={42}
              items={[
                { label: "3P SELLER SERVICES", price: "$172.16B", sublabel: "Referral, storage, FBA, shipping" },
                { label: "+ ADVERTISING SERVICES", price: "$68.64B", sublabel: "Sponsored search & display ads" },
                { label: "COMBINED TOLL", price: "$240.80B", sublabel: "Derived sum (FY25 10-K)" },
              ]}
              footer="SOURCE: AMZN FY2025 FORM 10-K"
            />
            <div style={{ position: "absolute", left: 1020, top: 270, maxWidth: 740 }}>
              <PillBadge text="TWO LINES, ONE ENGINE" bg={NBE_COLORS.red} fontSize={17} />
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.0, marginTop: 26 }}>
                Rent + Ads = <span style={{ color: NBE_COLORS.red }}>$240.80B</span>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 58, fontWeight: 700, color: NBE_COLORS.red, marginTop: 24, transform: "rotate(-2deg)" }}>
                nearly as big as the store itself!
              </div>
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* S1[6]: RED (81f) — $240.80B Slam */}
      <Sequence from={B1.startFrame + S1[6].startFrame} durationInFrames={S1[6].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <MultiAngleShotDirector durationFrames={S1[6].durationFrames} entry="punch-zoom" fromScale={1.0} toScale={1.055}>
            <div style={{ position: "absolute", left: 96, right: 96, top: 180, textAlign: "center" }}>
              <PillBadge text="FY2025 COMBINED TOLLBOOTH  ·  3P + ADS" bg={NBE_COLORS.ink} fontSize={18} />
              <div
                style={{
                  fontFamily: NBE_FONTS.serif,
                  fontSize: 196,
                  fontWeight: 800,
                  color: "#FFFFFF",
                  lineHeight: 0.92,
                  marginTop: 40,
                }}
              >
                <RedPenWrap mode="underline" startFrame={14} durationFrames={12} color={NBE_COLORS.ink} strokeWidth={9} padX={14} padY={6}>
                  $240.80B
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 28, fontWeight: 700, color: "rgba(255,255,255,0.95)", marginTop: 34, letterSpacing: 1.4 }}>
                $172.162B (3P SELLER)  +  $68.635B (ADS)  =  $240.797B
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      {/* S1[7]: B-ROLL split (131f) */}
      <Sequence from={B1.startFrame + S1[7].startFrame} durationInFrames={S1[7].durationFrames}>
        <SplitFootageDesk
          src="media/ep04/broll/broll_05_warehouse_aisle.mp4"
          mode="split"
          side="right"
          startFrom={60}
          kicker="ONLINE STORES  ·  1P RETAIL"
          markerNote="inventory risk"
        >
          <div style={{ padding: "120px 64px 72px 64px" }}>
            <PillBadge text="AMAZON'S OWN RETAIL" bg={NBE_COLORS.ink} fontSize={16} />
            <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.0, marginTop: 26 }}>
              Where Amazon Buys & Resells Inventory
            </div>
            <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 120, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.94, marginTop: 42 }}>
              $269.29B
            </div>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, color: NBE_COLORS.muted, marginTop: 14 }}>
              FY25 Online Stores Net Sales (Form 10-K)
            </div>
            <div
              style={{
                marginTop: 36,
                backgroundColor: "#ECEAE2",
                borderLeft: `6px solid ${NBE_COLORS.red}`,
                padding: "18px 24px",
                fontFamily: NBE_FONTS.body,
                fontSize: 24,
                color: NBE_COLORS.inkSoft,
              }}
            >
              Requires buying stock upfront, carrying warehouse risk, and eating markdowns.
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      {/* S1[8]: PAPER (99f) — FY25 MarkerChart 89.4% */}
      <Sequence from={B1.startFrame + S1[8].startFrame} durationInFrames={S1[8].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S1[8].durationFrames} entry="whip-left" fromScale={1.0} toScale={1.035}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 96, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <PillBadge text="FY2025 FORM 10-K  ·  RETAIL vs TOLLBOOTH" bg={NBE_COLORS.ink} fontSize={16} />
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 52, fontWeight: 700, color: NBE_COLORS.red }}>
                89.4% AS BIG
              </div>
            </div>
            <MarkerChart
              title="FY25: Online Stores vs (3P + Ads) ($B)"
              subtitle="Derived ratio: $240.797B ÷ $269.287B = 89.4%"
              x={110}
              y={184}
              width={1140}
              height={680}
              maxValue={320}
              seed={52}
              startFrame={0}
              data={[
                { label: "Online Stores (1P)", value: 269.29, displayValue: "$269.29B" },
                { label: "3P Seller + Ads", value: 240.80, displayValue: "$240.80B", isRed: true },
              ]}
            />
            <ForensicStamp
              topLabel="FY25 SHARE OF 1P"
              text="89.4%"
              subLabel="ALMOST EQUAL IN FY25"
              x={1330}
              y={340}
              width={460}
              rotationDeg={-5}
              startFrame={22}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: q3_crossover (934 -> 1706) ==================== */}
      {/* S2[0]: 3D DIORAMA (144f) — PrimeTollDiorama mode="box_toll" */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <PrimeTollDiorama
          mode="box_toll"
          title="The Q3 2026 Tollbooth Crossover"
          subtitle="Q3 2026 Form 10-Q  ·  Acc 0001018724-26-000040"
          startFrame={0}
          sweepDurationFrames={S2[0].durationFrames}
          showCallouts
        />
      </Sequence>

      {/* S2[1]: B-ROLL fullbleed (106f) */}
      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep04/broll/broll_04_taping_box.mp4"
          mode="fullbleed"
          startFrom={60}
          kicker="Q3 2026 FORM 10-Q  ·  90 DAYS"
        >
          <div
            style={{
              position: "absolute",
              left: 88,
              bottom: 108,
              backgroundColor: NBE_COLORS.receipt,
              border: `4px solid ${NBE_COLORS.ink}`,
              padding: "28px 46px",
              boxShadow: "0 24px 52px rgba(17,17,17,0.34)",
            }}
          >
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, fontWeight: 700, letterSpacing: 2, color: NBE_COLORS.muted }}>
              Q3 2026 ONLINE STORES (1P RETAIL)
            </div>
            <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 118, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.94, marginTop: 10 }}>
              $68.47B
            </div>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, color: NBE_COLORS.inkSoft, marginTop: 8 }}>
              vs Q3 2025: $67.41B (+1.6% YoY)
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      {/* S2[2]: PAPER (81f) — CHRONOLOGICAL Convergence MarkerChart */}
      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S2[2].durationFrames} entry="drop-up" fromScale={1.0} toScale={1.035}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 96, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <PillBadge text="CHRONOLOGICAL CONVERGENCE  ·  LEFT → RIGHT" bg={NBE_COLORS.ink} fontSize={16} />
              <PillBadge text="(3P + ADS) AS % OF ONLINE STORES" bg={NBE_COLORS.red} fontSize={15} />
            </div>
            <MarkerChart
              title="Closing the Gap: Tollbooth vs 1P Store (%)"
              subtitle="Derived from FY25 10-K & Q3-26 10-Q disaggregated revenues"
              x={160}
              y={180}
              width={1600}
              height={680}
              maxValue={115}
              seed={88}
              startFrame={0}
              data={[
                { label: "FY25 (10-K)", value: 89.4, displayValue: "89.4%" },
                { label: "9M26 (10-Q)", value: 94.3, displayValue: "94.3%" },
                { label: "Q3-26 (10-Q)", value: 96.6, displayValue: "96.6%", isRed: true },
              ]}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* S2[3]: B-ROLL split (102f) */}
      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep04/broll/broll_09_small_biz.mp4"
          mode="split"
          side="left"
          startFrom={64}
          kicker="Q3 2026 BREAKDOWN"
          markerNote="almost tied!"
        >
          <ThermalReceipt
            header="Q3 2026 TOLLBOOTH"
            subHeader="3 MONTHS ENDED SEP 30, 2026"
            x={160}
            y={128}
            width={620}
            rotationDeg={1.3}
            framesPerLine={12}
            circleIndex={2}
            circleStartFrame={36}
            items={[
              { label: "3P SELLER SERVICES", price: "$46.49B", sublabel: "Q3-25: $42.49B (+9.4%)" },
              { label: "+ ADVERTISING SERVICES", price: "$19.64B", sublabel: "Q3-25: $17.70B (+10.9%)" },
              { label: "3P + ADS SUBTOTAL", price: "$66.13B", sublabel: "96.6% of Online Stores ($68.47B)" },
            ]}
            footer="SOURCE: Q3 2026 FORM 10-Q"
          />
        </SplitFootageDesk>
      </Sequence>

      {/* S2[4]: INK (118f) — 96.6% parity meter */}
      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S2[4].durationFrames} entry="whip-left" fromScale={1.0} toScale={1.035}>
            <div style={{ position: "absolute", left: 108, right: 108, top: 132 }}>
              <PillBadge text="Q3 2026 FORM 10-Q  ·  THREE MONTHS" bg={NBE_COLORS.red} fontSize={17} />
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 70, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.0, marginTop: 24 }}>
                96.6% as Big as Amazon’s Own Store
              </div>
              <Q3ParityMeter />
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      {/* S2[5]: B-ROLL fullbleed (106f) */}
      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep04/broll/broll_02_delivery_van.mp4"
          mode="fullbleed"
          startFrom={18}
          kicker="NOW ADD PRIME SUBSCRIPTIONS"
        >
          <div
            style={{
              position: "absolute",
              left: 88,
              bottom: 108,
              backgroundColor: NBE_COLORS.receipt,
              border: `4px solid ${NBE_COLORS.ink}`,
              padding: "28px 46px",
              boxShadow: "0 24px 54px rgba(17,17,17,0.34)",
            }}
          >
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, fontWeight: 700, letterSpacing: 2, color: NBE_COLORS.red }}>
              + Q3 2026 SUBSCRIPTION SERVICES (10-Q)
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 30, marginTop: 10 }}>
              <span style={{ fontFamily: NBE_FONTS.serif, fontSize: 112, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.94 }}>
                +$14.01B
              </span>
              <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 28, fontWeight: 700, color: NBE_COLORS.red }}>
                → $80.14B TOTAL
              </span>
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      {/* S2[6]: RED (115f) — $80.14B vs $68.47B CROSSOVER! */}
      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <MultiAngleShotDirector durationFrames={S2[6].durationFrames} entry="punch-zoom" fromScale={1.0} toScale={1.05}>
            <div style={{ position: "absolute", left: 96, right: 96, top: 116 }}>
              <PillBadge text="THE CROSSOVER  ·  Q3 2026 FORM 10-Q" bg={NBE_COLORS.ink} fontSize={17} />
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 72, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.0, marginTop: 22 }}>
                The Tollbooth Beats the Store.
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 46, marginTop: 48 }}>
                <div style={{ backgroundColor: "rgba(17,17,17,0.22)", border: "3px solid rgba(255,255,255,0.5)", padding: "44px 48px" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, letterSpacing: 2, color: "rgba(255,255,255,0.9)" }}>
                    ONLINE STORES (1P RETAIL)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 118, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                    $68.47B
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, color: "rgba(255,255,255,0.86)", marginTop: 18 }}>
                    Q3 2026 reported net sales
                  </div>
                </div>
                <div style={{ backgroundColor: NBE_COLORS.receipt, border: `5px solid ${NBE_COLORS.ink}`, padding: "44px 48px", boxShadow: "0 28px 60px rgba(17,17,17,0.34)" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, letterSpacing: 2, color: NBE_COLORS.red }}>
                    3P + ADS + PRIME SUBS
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 118, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.94, marginTop: 18 }}>
                    <RedPenWrap mode="circle" startFrame={18} durationFrames={12} color={NBE_COLORS.red} strokeWidth={7} padX={16} padY={4}>
                      $80.14B
                    </RedPenWrap>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 44, fontWeight: 700, color: NBE_COLORS.red, marginTop: 34 }}>
                    +$11.67B LARGER (+17.0%)
                  </div>
                </div>
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 3: fee_2027 (1706 -> 2889) ==================== */}
      {/* S3[0]: B-ROLL fullbleed (76f) */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep04/broll/broll_09_small_biz.mp4"
          mode="fullbleed"
          startFrom={24}
          kicker="INDUSTRY COMMENTARY"
          badgeText="THE “AMAZON TAX”"
        >
          <ContrastPenTag
            text="press phrase — NOT GAAP"
            x={94}
            y={540}
            startFrame={10}
            fontSize={58}
            rotationDeg={-2.5}
            maxWidth={680}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* S3[1]: INK (145f) — Single-line x-strike clarifying press commentary */}
      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S3[1].durationFrames} entry="whip-right" fromScale={1.0} toScale={1.04}>
            <div style={{ position: "absolute", left: 96, right: 96, top: 182 }}>
              <PillBadge text="CRITICAL SOURCE DISTINCTION" bg={NBE_COLORS.red} fontSize={17} />
              <div
                style={{
                  fontFamily: NBE_FONTS.serif,
                  fontSize: 82,
                  fontWeight: 800,
                  color: "#FFFFFF",
                  lineHeight: 1.0,
                  marginTop: 28,
                  maxWidth: 1280,
                }}
              >
                “Amazon Tax” / “Digital Mall Tollbooth”
              </div>
              <div style={{ marginTop: 46 }}>
                <RedPenWrap mode="x-strike" startFrame={16} durationFrames={12} color={NBE_COLORS.red} strokeWidth={6} padX={14} padY={4}>
                  <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 40, fontWeight: 700, letterSpacing: 2, color: NBE_COLORS.barGrey, whiteSpace: "nowrap" }}>
                    NOT A LINE ITEM INSIDE FORM 10-K
                  </span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.body, fontSize: 30, color: "rgba(255,255,255,0.88)", marginTop: 42, maxWidth: 1080, lineHeight: 1.4 }}>
                That phrase is <strong>merchant & press commentary</strong> describing the combined fee + advertising burden — never an official SEC filing label.
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      {/* S3[2]: PAPER (102f) — Form 10-K vs External Notices split */}
      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S3[2].durationFrames} entry="drop-up" fromScale={1.0} toScale={1.035}>
            <div style={{ position: "absolute", left: 96, right: 96, top: 184 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 60, fontWeight: 800, color: NBE_COLORS.ink }}>
                Two Distinct Evidence Buckets
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 42, marginTop: 42, maxWidth: 1460 }}>
                <div style={{ backgroundColor: NBE_COLORS.receipt, border: `3.5px solid ${NBE_COLORS.ink}`, padding: "36px 40px" }}>
                  <PillBadge text="AUDITED SEC FILINGS" bg={NBE_COLORS.ink} fontSize={15} />
                  <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 40, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 18 }}>
                    Form 10-K / Form 10-Q
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, color: NBE_COLORS.inkSoft, marginTop: 18, lineHeight: 1.6 }}>
                    • $172.16B FY25 3P Seller<br />
                    • $68.64B FY25 Advertising<br />
                    • $80.14B Q3-26 Tollbooth
                  </div>
                </div>
                <div style={{ backgroundColor: "#FFF5F4", border: `3.5px solid ${NBE_COLORS.red}`, padding: "36px 40px" }}>
                  <PillBadge text="NOT FORM 10-K" bg={NBE_COLORS.red} fontSize={15} />
                  <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 40, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 18 }}>
                    Seller Central / Press
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, color: NBE_COLORS.inkSoft, marginTop: 18, lineHeight: 1.6 }}>
                    • “Amazon tax” commentary<br />
                    • G201411300 2027 FBA notice<br />
                    • Digiday Q4 ad outlook
                  </div>
                </div>
              </div>
              <ForensicStamp
                topLabel="PRESS COMMENTARY"
                text="NOT 10-K"
                subLabel="CLEARLY SEPARATED"
                x={1020}
                y={465}
                width={440}
                rotationDeg={-5}
                startFrame={18}
              />
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* S3[3]: B-ROLL split (107f) — Seller Central Notice G201411300 */}
      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep04/broll/broll_04_taping_box.mp4"
          mode="split"
          side="right"
          startFrom={20}
          kicker="2027 FEE SCHEDULE"
          markerNote="outside 10-K"
        >
          <div style={{ padding: "184px 64px 72px 64px" }}>
            <PillBadge text="AMAZON SELLER CENTRAL NOTICE" bg={NBE_COLORS.ink} fontSize={16} />
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 52, fontWeight: 700, color: NBE_COLORS.red, marginTop: 28, letterSpacing: 1 }}>
              G201411300
            </div>
            <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 52, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.04, marginTop: 18 }}>
              2027 U.S. FBA Fulfillment Fee Update
            </div>
            <div style={{ fontFamily: NBE_FONTS.body, fontSize: 26, color: NBE_COLORS.inkSoft, marginTop: 26, lineHeight: 1.4 }}>
              Published operationally as a merchant fee schedule update — not an audited Form 10-K footnote.
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      {/* S3[4]: RED (89f) — Notice ID slam */}
      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <MultiAngleShotDirector durationFrames={S3[4].durationFrames} entry="punch-zoom" fromScale={1.0} toScale={1.045}>
            <div style={{ position: "absolute", left: 96, right: 96, top: 228, textAlign: "center" }}>
              <PillBadge text="FEE SCHEDULE UPDATE  ·  NOT AUDITED 10-K" bg={NBE_COLORS.ink} fontSize={17} />
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 138,
                  fontWeight: 700,
                  color: "#FFFFFF",
                  lineHeight: 0.96,
                  marginTop: 34,
                  letterSpacing: 3,
                }}
              >
                G201411300
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 52, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 28 }}>
                2027 U.S. FBA Fee Schedule Notice
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      {/* S3[5]: B-ROLL fullbleed (105f) */}
      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep04/broll/broll_03_conveyor.mp4"
          mode="fullbleed"
          startFrom={96}
          kicker="SELLER CENTRAL  ·  NOT 10-K"
        >
          <div
            style={{
              position: "absolute",
              left: 88,
              bottom: 108,
              backgroundColor: NBE_COLORS.receipt,
              border: `4px solid ${NBE_COLORS.ink}`,
              padding: "28px 46px",
              boxShadow: "0 24px 54px rgba(17,17,17,0.34)",
            }}
          >
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, fontWeight: 700, letterSpacing: 2, color: NBE_COLORS.red }}>
              2027 U.S. FBA FEE CHANGE (NOTICE G201411300)
            </div>
            <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 82, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 10 }}>
              The Squeeze Keeps Tightening
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      {/* S3[6]: PAPER (132f) — +$0.19/unit & ~0.8% ASP ThermalReceipt */}
      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S3[6].durationFrames} entry="desk-settle" fromScale={1.0} toScale={1.035}>
            <ThermalReceipt
              header="2027 FBA FEE NOTICE"
              subHeader="SELLER CENTRAL G201411300 · NOT 10-K"
              x={160}
              y={178}
              width={680}
              rotationDeg={-1.6}
              framesPerLine={14}
              circleIndex={0}
              circleStartFrame={34}
              items={[
                { label: "AVG FEE INCREASE", price: "+$0.19/unit", sublabel: "2027 U.S. FBA average per unit sold" },
                { label: "SHARE OF AVG PRICE", price: "~0.8% ASP", sublabel: "Estimated % of average selling price" },
                { label: "SOURCE CLASS", price: "NON-GAAP", sublabel: "Seller Central operational notice" },
              ]}
              footer="NOT AN AUDITED FORM 10-K FOOTNOTE"
            />
            <div style={{ position: "absolute", left: 960, top: 244, maxWidth: 820 }}>
              <PillBadge text="AVERAGE UNIT IMPACT" bg={NBE_COLORS.red} fontSize={16} />
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 136, fontWeight: 700, color: NBE_COLORS.red, lineHeight: 0.92, marginTop: 24 }}>
                +$0.19 / UNIT
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 54, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 18 }}>
                Roughly ~0.8% of ASP
              </div>
              <PhotoCutout
                src="media/ep04/prime_box_cutout.png"
                x={430}
                y={260}
                width={310}
                startFrame={18}
                rotationDeg={7}
                stickerBorderPx={8}
              />
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* S3[7]: B-ROLL split (110f) */}
      <Sequence from={B3.startFrame + S3[7].startFrame} durationInFrames={S3[7].durationFrames}>
        <SplitFootageDesk
          src="media/ep04/broll/broll_01_porch_box.mp4"
          mode="split"
          side="left"
          startFrom={36}
          kicker="SCALE MULTIPLIER"
          markerNote="billions of boxes"
        >
          <div style={{ padding: "194px 64px 72px 64px" }}>
            <PillBadge text="VOLUME × SMALL FEE" bg={NBE_COLORS.ink} fontSize={16} />
            <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 66, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.0, marginTop: 26 }}>
              Small Per Box. Massive at Scale.
            </div>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 34, fontWeight: 700, color: NBE_COLORS.red, marginTop: 34 }}>
              +$0.19/unit × billions of parcels
            </div>
            <div style={{ fontFamily: NBE_FONTS.body, fontSize: 25, color: NBE_COLORS.inkSoft, marginTop: 24, lineHeight: 1.4 }}>
              Notice G201411300 reflects Seller Central guidance (~0.8% ASP) rather than a guaranteed 10-K revenue line.
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      {/* S3[8]: PAPER (102f) — Digiday Press Clipping */}
      <Sequence from={B3.startFrame + S3[8].startFrame} durationInFrames={S3[8].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S3[8].durationFrames} entry="whip-left" fromScale={1.0} toScale={1.035}>
            <div
              style={{
                position: "absolute",
                left: 190,
                top: 204,
                width: 1540,
                backgroundColor: NBE_COLORS.receipt,
                border: `4px solid ${NBE_COLORS.ink}`,
                borderTop: `16px solid ${NBE_COLORS.red}`,
                padding: "48px 62px",
                boxShadow: "0 30px 64px rgba(17,17,17,0.16)",
                transform: "rotate(-0.6deg)",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: `2px solid ${NBE_COLORS.rule}`, paddingBottom: 18 }}>
                <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.6, color: NBE_COLORS.red }}>
                  DIGIDAY  ·  OCT 29, 2026 RELEASE / PRESS
                </span>
                <PillBadge text="OUTLOOK · NOT 10-K" bg={NBE_COLORS.ink} fontSize={14} />
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 68, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.06, marginTop: 30 }}>
                “Management’s Q4 outlook calls for{" "}
                <RedPenWrap mode="highlighter" startFrame={16} durationFrames={14} color="rgba(215, 38, 30, 0.22)" padX={10} padY={4}>
                  high-teens YoY ad growth
                </RedPenWrap>{" "}
                powered by agentic AI shopping ads.”
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, color: NBE_COLORS.muted, marginTop: 30 }}>
                Forward-looking earnings commentary / trade press coverage — separate from audited Form 10-K results.
              </div>
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* S3[9]: B-ROLL fullbleed (107f) */}
      <Sequence from={B3.startFrame + S3[9].startFrame} durationInFrames={S3[9].durationFrames}>
        <SplitFootageDesk
          src="media/ep04/broll/broll_08_ad_laptop.mp4"
          mode="fullbleed"
          startFrom={48}
          kicker="DIGIDAY  ·  Q4 2026 OUTLOOK (PRESS)"
        >
          <div
            style={{
              position: "absolute",
              left: 88,
              bottom: 108,
              backgroundColor: NBE_COLORS.red,
              border: `4px solid ${NBE_COLORS.ink}`,
              padding: "28px 48px",
              boxShadow: "0 24px 56px rgba(17,17,17,0.36)",
            }}
          >
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.92)" }}>
              Q4 2026 AD GROWTH OUTLOOK (NON-10-K COMMENTARY)
            </div>
            <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 98, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.96, marginTop: 10 }}>
              HIGH-TEENS YoY AD GROWTH
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      {/* S3[10]: INK (108f) — Agentic AI Shopping Ads closer */}
      <Sequence from={B3.startFrame + S3[10].startFrame} durationInFrames={S3[10].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S3[10].durationFrames} entry="punch-zoom" fromScale={1.0} toScale={1.05}>
            <div style={{ position: "absolute", left: 96, right: 96, top: 196, maxWidth: 1080 }}>
              <PillBadge text="THE NEXT TOLLBOOTH LAYER  ·  PRESS OUTLOOK" bg={NBE_COLORS.red} fontSize={16} />
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 96, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.98, marginTop: 28 }}>
                Agentic <span style={{ color: NBE_COLORS.red }}>AI Shopping Ads</span>
              </div>
              <div style={{ fontFamily: NBE_FONTS.body, fontSize: 30, color: NBE_COLORS.barGrey, marginTop: 28, lineHeight: 1.4 }}>
                Even when AI agents browse and assemble the cart for you, the auction for top placement keeps running.
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, color: NBE_COLORS.muted, marginTop: 32 }}>
                Sources: Amazon Seller Central G201411300 · Oct 29, 2026 Earnings Release · Digiday
              </div>
            </div>
            <PhotoCutout
              src="media/ep04/ad_megaphone_cutout.png"
              x={1220}
              y={230}
              width={510}
              startFrame={10}
              rotationDeg={-6}
              stickerBorderPx={9}
            />
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      {/* PERSISTENT MANDATORY BADGE THROUGHOUT ALL OF fee_2027 (1706 -> 2889) */}
      <Sequence from={B3.startFrame} durationInFrames={B3.durationFrames}>
        <Non10KSourceBadge />
      </Sequence>
    </AbsoluteFill>
  );
};
