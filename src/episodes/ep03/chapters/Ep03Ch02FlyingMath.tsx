import React from "react";
import { AbsoluteFill, Easing, Sequence, interpolate, useCurrentFrame } from "remotion";
import { AnimatedNumberRoll } from "../../../components/nbe/AnimatedNumberRoll";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ForensicStamp, RiskAuditCard } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MultiAngleShotDirector } from "../../../components/nbe/MultiAngleShotDirector";
import { PhotoCutout } from "../../../components/nbe/PhotoCutout";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  buildBeatSfx,
  getBeat,
  getEp03Chapter,
  sliceSubShots,
} from "./chapterHelpers";

const CH02 = getEp03Chapter("ch02");
const B1 = getBeat(CH02, "fuel_burn");
const B2 = getBeat(CH02, "cabin_divergence");
const B3 = getBeat(CH02, "peer_squeeze");

const S1 = sliceSubShots(B1, 150);
const S2 = sliceSubShots(B2, 150);
const S3 = sliceSubShots(B3, 160);

// Split b03_peer_squeeze_s05 (156f / 5.20s) right at word "American" (abs f=2233, local=77f) so every shot stays <= 147f (< 5.0s).
const S3_5_SPLIT = 77;
const S3_5A = { startFrame: S3[4].startFrame, durationFrames: S3_5_SPLIT };
const S3_5B = {
  startFrame: S3[4].startFrame + S3_5_SPLIT,
  durationFrames: S3[4].durationFrames - S3_5_SPLIT,
};

/** Exact sum of fullbleed & split B-roll <Sequence> durations in ch02 (103+109+80+121+87+93+106+115+84+76+82+77+75+120+109 = 1437f / 2816f = 51.0%). */
export const brollDurationFrames = 1437;

/** Clean honest YoY Cabin Ledger Table (`FY2025 | FY2024 | YoY Δ`) for Delta Form 10-K. */
const CabinLedgerTable: React.FC<{ startFrame?: number }> = ({ startFrame = 0 }) => {
  const frame = useCurrentFrame();
  const rows = [
    { label: "Ticket — Main Cabin", fy25: "$23,391M", fy24: "$24,497M", delta: "-$1,106M  (-5%)", isDrop: true, highlight: true },
    { label: "Ticket — Premium Products", fy25: "$22,097M", fy24: "$20,599M", delta: "+$1,498M  (+7%)", isDrop: false, highlight: false },
    { label: "Travel-Related Services", fy25: "$2,043M", fy24: "$1,957M", delta: "+$86M  (+4%)", isDrop: false, highlight: false },
  ];
  return (
    <div
      style={{
        width: 1580,
        backgroundColor: NBE_COLORS.receipt,
        border: `3.5px solid ${NBE_COLORS.ink}`,
        padding: "46px 56px",
        boxShadow: "0 30px 64px rgba(17,17,17,0.16)",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          borderBottom: `3px solid ${NBE_COLORS.ink}`,
          paddingBottom: 18,
        }}
      >
        <div>
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 700, letterSpacing: 2.4, color: NBE_COLORS.red }}>
            DELTA AIR LINES (DAL)  ·  FY2025 FORM 10-K
          </div>
          <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 52, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 6 }}>
            Passenger Revenue Breakdown
          </div>
        </div>
        <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, fontWeight: 700, color: NBE_COLORS.muted }}>
          (USD IN MILLIONS)
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.4fr 260px 260px 330px",
          padding: "18px 16px 12px 16px",
          borderBottom: `1.5px solid ${NBE_COLORS.ruleStrong}`,
          fontFamily: NBE_FONTS.mono,
          fontSize: 16,
          fontWeight: 700,
          letterSpacing: 1.6,
          color: NBE_COLORS.muted,
        }}
      >
        <span>CABIN LINE ITEM</span>
        <span style={{ textAlign: "right" }}>FY2025</span>
        <span style={{ textAlign: "right" }}>FY2024</span>
        <span style={{ textAlign: "right" }}>YoY CHANGE</span>
      </div>

      {rows.map((r, i) => {
        const rs = startFrame + 8 + i * 14;
        const p = interpolate(frame, [rs, rs + 10], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        });
        return (
          <div
            key={r.label}
            style={{
              display: "grid",
              gridTemplateColumns: "1.4fr 260px 260px 330px",
              alignItems: "center",
              padding: "28px 16px",
              borderBottom: i < rows.length - 1 ? `1.5px solid ${NBE_COLORS.rule}` : `4px double ${NBE_COLORS.ink}`,
              backgroundColor: r.highlight ? `rgba(215, 38, 30, ${0.09 * p})` : "transparent",
              opacity: p,
              transform: `translateX(${(1 - p) * -20}px)`,
            }}
          >
            <span style={{ fontFamily: NBE_FONTS.body, fontSize: 30, fontWeight: r.highlight ? 700 : 600, color: NBE_COLORS.ink }}>
              {r.label}
            </span>
            <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 32, fontWeight: 700, textAlign: "right", color: NBE_COLORS.ink }}>
              {r.fy25}
            </span>
            <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 28, fontWeight: 500, textAlign: "right", color: NBE_COLORS.muted }}>
              {r.fy24}
            </span>
            <span
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: 28,
                fontWeight: 700,
                textAlign: "right",
                color: r.isDrop ? NBE_COLORS.red : NBE_COLORS.ink,
              }}
            >
              {r.highlight ? (
                <RedPenWrap mode="circle" startFrame={62} durationFrames={12} color={NBE_COLORS.red} strokeWidth={5} padX={16} padY={6}>
                  {r.delta}
                </RedPenWrap>
              ) : (
                r.delta
              )}
            </span>
          </div>
        );
      })}
      <div style={{ marginTop: 18, fontFamily: NBE_FONTS.mono, fontSize: 15, color: NBE_COLORS.muted }}>
        Source: Delta Air Lines FY2025 Form 10-K (filed Feb 11, 2026). First Class, Delta One &amp; Comfort+ grouped under Premium products.
      </div>
    </div>
  );
};

/** Dark-surface horizontal fuel bar block for S1[7] so ink contrasts sharply with surrounding paper/B-roll. */
const DarkFuelBar: React.FC<{
  label: string;
  ticker: string;
  valueB: number;
  maxB: number;
  isHero?: boolean;
  startFrame: number;
}> = ({ label, ticker, valueB, maxB, isHero = false, startFrame }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [startFrame, startFrame + 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const pct = (valueB / maxB) * 100 * p;
  return (
    <div style={{ marginBottom: 42 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 12 }}>
        <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 40, fontWeight: 700, color: "#FFFFFF" }}>
          {label} <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, color: NBE_COLORS.barGrey }}>({ticker})</span>
        </div>
        <div
          style={{
            fontFamily: NBE_FONTS.mono,
            fontSize: isHero ? 50 : 42,
            fontWeight: 700,
            color: isHero ? "#FFD43B" : "#FFFFFF",
          }}
        >
          ${valueB.toFixed(3)}B
        </div>
      </div>
      <div style={{ width: "100%", height: 56, backgroundColor: "#26282E", border: "2px solid rgba(255,255,255,0.22)" }}>
        <div
          style={{
            width: `${pct.toFixed(2)}%`,
            height: "100%",
            backgroundColor: isHero ? NBE_COLORS.red : NBE_COLORS.barGrey,
          }}
        />
      </div>
    </div>
  );
};

/**
 * EP03 Chapter 2 — The Brutal Physics of Flying (2816f / 93.87s).
 * Beats: fuel_burn (1099f), cabin_divergence (639f), peer_squeeze (1078f).
 *
 * Every figure strictly audited against `data/ep03_sources.md` (DAL, AAL, UAL, LUV FY25 10-K & AAL Q3 26 10-Q).
 */
export const Ep03Ch02FlyingMath: React.FC = () => {
  const sfxCues = buildBeatSfx(CH02.beats, [
    { frame: 10, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.36, durationFrames: 20 },
    { frame: B1.startFrame + S1[1].startFrame + 16, src: "audio/sfx/paper_snap.wav", volume: 0.34, durationFrames: 18 },
    { frame: B1.startFrame + S1[2].startFrame + 10, src: "audio/sfx/sfx_card_slap.wav", volume: 0.34, durationFrames: 18 },
    { frame: B1.startFrame + S1[2].startFrame + 40, src: "audio/sfx/sfx_card_slap.wav", volume: 0.32, durationFrames: 18 },
    { frame: B1.startFrame + S1[4].startFrame + 4, src: "audio/sfx/seismic_impact.wav", volume: 0.42, durationFrames: 26 },
    { frame: B1.startFrame + S1[5].startFrame + 24, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.4, durationFrames: 20 },
    { frame: B1.startFrame + S1[6].startFrame + 72, src: "audio/sfx/paper_snap.wav", volume: 0.36, durationFrames: 18 },
    { frame: B1.startFrame + S1[7].startFrame + 18, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.38, durationFrames: 22 },
    { frame: B1.startFrame + S1[8].startFrame + 12, src: "audio/sfx/shutter-modern.wav", volume: 0.32, durationFrames: 16 },
    { frame: B1.startFrame + S1[9].startFrame + 24, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.44, durationFrames: 20 },
    { frame: B2.startFrame + S2[1].startFrame + 14, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.34, durationFrames: 36 },
    { frame: B2.startFrame + S2[2].startFrame + 28, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.42, durationFrames: 20 },
    { frame: B2.startFrame + S2[4].startFrame + 6, src: "audio/sfx/seismic_impact.wav", volume: 0.38, durationFrames: 24 },
    { frame: B2.startFrame + S2[4].startFrame + 26, src: "audio/sfx/sfx_cha_ching.wav", volume: 0.3, durationFrames: 24 },
    { frame: B2.startFrame + S2[5].startFrame + 12, src: "audio/sfx/paper_snap.wav", volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 10, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.4, durationFrames: 42 },
    { frame: B3.startFrame + S3[2].startFrame + 10, src: "audio/sfx/sub_drop.wav", volume: 0.42, durationFrames: 26 },
    { frame: B3.startFrame + S3[3].startFrame + 14, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.44, durationFrames: 20 },
    { frame: B3.startFrame + S3_5B.startFrame + 4, src: "audio/sfx/seismic_impact.wav", volume: 0.42, durationFrames: 26 },
    { frame: B3.startFrame + S3[5].startFrame + 14, src: "audio/sfx/paper_snap.wav", volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[8].startFrame + 26, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.4, durationFrames: 22 },
    { frame: B3.startFrame + S3[9].startFrame + 4, src: "audio/sfx/sub_drop.wav", volume: 0.44, durationFrames: 28 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH02.voSrc}
        bgmSrc={CH02.bgmSrc}
        totalFrames={CH02.durationFrames}
        bgmIntroVol={0.2}
        bgmUnderVoVol={0.125}
        bgmOutroVol={0.2}
        silenceDips={[
          { startFrame: 452, endFrame: 469, fadeFrames: 5 }, // Before "$9.82B" fuel
          { startFrame: 1943, endFrame: 1960, fadeFrames: 5 }, // Before "$111M" AAL net
          { startFrame: 2690, endFrame: 2706, fadeFrames: 5 }, // Before closing question
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: fuel_burn (1099f) ==================== */}
      {/* S1[0]: 0..103f — Full-bleed jet engine */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_07_jet_engine.mp4"
          mode="fullbleed"
          kicker="PART 02  ·  THE FLYING MATH"
          badgeText="Brutal Physics"
          badgeSub="Moving metal through the sky costs a fortune."
          brightness={1.08}
          contrast={1.08}
        />
      </Sequence>

      {/* S1[1]: 103..212f — Split fuel truck left + 3 cash incinerators intro */}
      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_08_fuel_truck.mp4"
          mode="split"
          side="left"
          kicker="COST #01 · JET FUEL"
          markerNote="Cash incinerator #1."
          brightness={1.08}
          contrast={1.07}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 72, right: 64, top: 184 }}>
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 19,
                  fontWeight: 700,
                  letterSpacing: 2.5,
                  color: NBE_COLORS.red,
                }}
              >
                THREE RELENTLESS COST ENGINES
              </div>
              {[
                { num: "01", title: "Jet Fuel", active: true },
                { num: "02", title: "Unionized Labor", active: false },
                { num: "03", title: "Aircraft Leases & MX", active: false },
              ].map((item) => (
                <div
                  key={item.num}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 24,
                    marginTop: 28,
                    padding: "24px 28px",
                    backgroundColor: item.active ? "#FFF6F5" : NBE_COLORS.receipt,
                    border: `3px solid ${item.active ? NBE_COLORS.red : NBE_COLORS.ruleStrong}`,
                    opacity: item.active ? 1 : 0.45,
                  }}
                >
                  <span
                    style={{
                      fontFamily: NBE_FONTS.mono,
                      fontSize: 22,
                      fontWeight: 700,
                      color: "#FFFFFF",
                      backgroundColor: item.active ? NBE_COLORS.red : NBE_COLORS.ink,
                      padding: "6px 12px",
                    }}
                  >
                    {item.num}
                  </span>
                  <span style={{ fontFamily: NBE_FONTS.serif, fontSize: 44, fontWeight: 800, color: NBE_COLORS.ink }}>
                    {item.title}
                  </span>
                </div>
              ))}
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      {/* S1[2]: 212..352f — Graph paper: 3 RiskAuditCards */}
      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S1[2].durationFrames} entry="drop-up" fromScale={1.0} toScale={1.04}>
            <div style={{ position: "absolute", left: 88, top: 108 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.6, color: NBE_COLORS.red }}>
                EVERY SINGLE DAY · STRUCTURAL OVERHEAD
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 8 }}>
                Three relentless cash incinerators.
              </div>
            </div>
            <RiskAuditCard
              index="01"
              tag="ENERGY EXPOSURE"
              title="Jet Fuel"
              metric="$9.8B–$11.4B"
              explanation="Per Big Three airline in FY2025 alone (10-K filings). Volatile crude prices hit immediately."
              startFrame={0}
              x={88}
              y={292}
              width={544}
              accent
            />
            <RiskAuditCard
              index="02"
              tag="FIXED PAYROLL"
              title="Unionized Labor"
              metric="103,000 FTEs"
              explanation="Delta's year-end 2025 workforce alone: pilots, flight attendants, mechanics & ground ops."
              startFrame={14}
              x={688}
              y={292}
              width={544}
            />
            <RiskAuditCard
              index="03"
              tag="FLEET CAPITAL"
              title="Airplanes & MX"
              metric="$10Ms / Jet"
              explanation="Heavy leases, scheduled engine overhauls, and decades-long depreciation on aging metal."
              startFrame={42}
              x={1288}
              y={292}
              width={544}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* S1[3]: 352..432f — Full-bleed ledger footage */}
      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_10_ledger.mp4"
          startFrom={45}
          mode="fullbleed"
          kicker="DELTA AIR LINES  ·  FY2025 FORM 10-K"
          badgeText="Fuel Expense Line"
          badgeSub="Aircraft fuel & related taxes — audited."
          brightness={1.08}
          contrast={1.07}
        />
      </Sequence>

      {/* S1[4]: 432..538f — Crimson slam: $9.819B DAL fuel */}
      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <MultiAngleShotDirector durationFrames={S1[4].durationFrames} entry="punch-zoom" fromScale={1.0} toScale={1.06}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 170 }}>
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 22,
                  fontWeight: 700,
                  letterSpacing: 3.4,
                  color: "rgba(255,255,255,0.9)",
                }}
              >
                DELTA AIR LINES  ·  AIRCRAFT FUEL &amp; RELATED TAXES (FY2025)
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 248,
                  fontWeight: 700,
                  color: "#FFFFFF",
                  lineHeight: 0.9,
                  marginTop: 26,
                  letterSpacing: -2,
                }}
              >
                <AnimatedNumberRoll
                  from={0}
                  to={9.819}
                  startFrame={18}
                  durationFrames={26}
                  decimals={3}
                  prefix="$"
                  suffix="B"
                />
              </div>
              <div style={{ width: "100%", height: 5, backgroundColor: "rgba(255,255,255,0.45)", marginTop: 48 }} />
              <div
                style={{
                  fontFamily: NBE_FONTS.hand,
                  fontSize: 68,
                  fontWeight: 700,
                  color: "#FFD43B",
                  marginTop: 36,
                  transform: "rotate(-1.5deg)",
                }}
              >
                Burned straight out the tailpipe in one year.
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 24, color: "rgba(255,255,255,0.88)", marginTop: 24 }}>
                Compare FY2024: $10.566B ($2.57/gal) &nbsp;·&nbsp; 9M 2026: $11.202B
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      {/* S1[5]: 538..659f — Split fuel truck right + ~17% of opex */}
      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_08_fuel_truck.mp4"
          startFrom={75}
          mode="split"
          side="right"
          kicker="SHARE OF OPERATING COSTS"
          markerNote="Even in a soft oil year."
          brightness={1.08}
          contrast={1.06}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 78, right: 64, top: 188 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.4, color: NBE_COLORS.muted }}>
                DELTA FY2025 OPERATING EXPENSES
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.serif,
                  fontSize: 176,
                  fontWeight: 800,
                  color: NBE_COLORS.ink,
                  lineHeight: 0.94,
                  marginTop: 20,
                }}
              >
                <RedPenWrap mode="circle" startFrame={14} durationFrames={12} color={NBE_COLORS.red} strokeWidth={8} padX={26} padY={10}>
                  ~17%
                </RedPenWrap>
              </div>
              <div style={{ display: "flex", width: "100%", height: 76, marginTop: 48, border: `3px solid ${NBE_COLORS.ink}` }}>
                <div
                  style={{
                    width: "17%",
                    minWidth: 118,
                    backgroundColor: NBE_COLORS.red,
                    color: "#FFFFFF",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 22,
                    fontWeight: 700,
                  }}
                >
                  FUEL
                </div>
                <div
                  style={{
                    flex: 1,
                    backgroundColor: NBE_COLORS.barGrey,
                    color: NBE_COLORS.ink,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 21,
                    fontWeight: 700,
                  }}
                >
                  ALL OTHER OPEX (~83%)
                </div>
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.hand,
                  fontSize: 56,
                  fontWeight: 700,
                  color: NBE_COLORS.red,
                  marginTop: 34,
                  transform: "rotate(-2deg)",
                }}
              >
                One line item eats nearly a fifth of costs.
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      {/* S1[6]: 659..806f — Graph paper: $2.30/gal DAL + AAL $10.718B fuel */}
      <Sequence from={B1.startFrame + S1[6].startFrame} durationInFrames={S1[6].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S1[6].durationFrames} entry="whip-left" fromScale={1.0} toScale={1.04}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 152, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48 }}>
              <div
                style={{
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3.5px solid ${NBE_COLORS.ink}`,
                  padding: "48px 50px",
                  boxShadow: "0 24px 48px rgba(17,17,17,0.14)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, letterSpacing: 2.2, color: NBE_COLORS.muted }}>
                  DELTA AVG FUEL PRICE · FY2025
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 142, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 22 }}>
                  <RedPenWrap mode="underline" startFrame={16} durationFrames={12} color={NBE_COLORS.red} strokeWidth={8} padX={6} padY={4}>
                    $2.30
                  </RedPenWrap>
                  <span style={{ fontSize: 52, color: NBE_COLORS.muted }}>/gal</span>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, color: NBE_COLORS.inkSoft, marginTop: 26 }}>
                  Down from $2.57/gal in FY2024
                  <br />
                  Total bill still hit $9.819B
                </div>
              </div>
              <div
                style={{
                  backgroundColor: "#FFF8F7",
                  border: `3.5px solid ${NBE_COLORS.red}`,
                  padding: "48px 50px",
                  boxShadow: "0 24px 48px rgba(215,38,30,0.16)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, letterSpacing: 2.2, color: NBE_COLORS.red }}>
                  AMERICAN AIRLINES (AAL) · FY2025
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 132, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 22 }}>
                  <AnimatedNumberRoll from={0} to={10.718} startFrame={72} durationFrames={22} decimals={3} prefix="$" suffix="B" />
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, color: NBE_COLORS.red, marginTop: 26 }}>
                  Aircraft fuel expense · FY2025 Form 10-K
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 50, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 22, transform: "rotate(-1.5deg)" }}>
                  Even bigger fuel burn.
                </div>
              </div>
            </div>
            <div style={{ position: "absolute", left: 88, top: 736, fontFamily: NBE_FONTS.mono, fontSize: 19, color: NBE_COLORS.muted }}>
              Sources: DAL FY2025 Form 10-K · AAL FY2025 Form 10-K (SEC EDGAR)
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* S1[7]: 806..919f — Ink canvas: Big Three FY25 Fuel Bill ($31.933B) */}
      <Sequence from={B1.startFrame + S1[7].startFrame} durationInFrames={S1[7].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S1[7].durationFrames} entry="whip-right" fromScale={1.0} toScale={1.045}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 136 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 3, color: NBE_COLORS.red }}>
                BIG THREE FY2025 AIRCRAFT FUEL BILL  ·  FORM 10-K
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 72, fontWeight: 800, color: "#FFFFFF", marginTop: 12 }}>
                $31.93B burned just to stay airborne.
              </div>
              <div style={{ marginTop: 48 }}>
                <DarkFuelBar label="United Airlines" ticker="UAL" valueB={11.396} maxB={12.5} isHero startFrame={16} />
                <DarkFuelBar label="American Airlines" ticker="AAL" valueB={10.718} maxB={12.5} startFrame={6} />
                <DarkFuelBar label="Delta Air Lines" ticker="DAL" valueB={9.819} maxB={12.5} startFrame={2} />
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, color: NBE_COLORS.barGrey, marginTop: 18 }}>
                Combined derived sum: $9.819B + $10.718B + $11.396B = $31.933B
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      {/* S1[8]: 919..1006f — Full-bleed takeoff (startFrom 120): 3 shocks */}
      <Sequence from={B1.startFrame + S1[8].startFrame} durationInFrames={S1[8].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_01_takeoff.mp4"
          startFrom={120}
          mode="fullbleed"
          kicker="SHOCK SENSITIVITY"
          brightness={1.08}
          contrast={1.08}
        >
          <div style={{ position: "absolute", left: 88, top: 240, display: "flex", flexDirection: "column", gap: 26 }}>
            {["01 · CRUDE OIL SPIKE", "02 · CHICAGO SNOWSTORM", "03 · DELAYED ENGINE DELIVERY"].map((txt, idx) => (
              <div
                key={txt}
                style={{
                  backgroundColor: idx === 0 ? NBE_COLORS.red : "rgba(253,253,251,0.96)",
                  color: idx === 0 ? "#FFFFFF" : NBE_COLORS.ink,
                  border: `4px solid ${NBE_COLORS.ink}`,
                  padding: "22px 42px",
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 66,
                  fontWeight: 700,
                  letterSpacing: 1,
                  boxShadow: "0 20px 44px rgba(17,17,17,0.34)",
                  width: 820,
                }}
              >
                {txt}
              </div>
            ))}
          </div>
        </SplitFootageDesk>
      </Sequence>

      {/* S1[9]: 1006..1099f — Split jet engine left (startFrom 90) + margins evaporate */}
      <Sequence from={B1.startFrame + S1[9].startFrame} durationInFrames={S1[9].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_07_jet_engine.mp4"
          startFrom={90}
          mode="split"
          side="left"
          kicker="QUARTERLY RISK"
          markerNote="Gone overnight."
          brightness={1.08}
          contrast={1.07}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 76, right: 64, top: 238 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.4, color: NBE_COLORS.muted }}>
                ONE BAD QUARTER
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 96, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 18 }}>
                Margins{" "}
                <RedPenWrap mode="x-strike" startFrame={22} durationFrames={12} color={NBE_COLORS.red} strokeWidth={8} padX={12} padY={6}>
                  vanish
                </RedPenWrap>
                .
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.hand,
                  fontSize: 60,
                  fontWeight: 700,
                  color: NBE_COLORS.red,
                  marginTop: 38,
                  transform: "rotate(-2deg)",
                }}
              >
                Zero room for error at 35,000 feet.
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 2: cabin_divergence (639f) ==================== */}
      {/* S2[0]: 1099..1205f — Full-bleed cabin B-roll */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_02_cabin.mp4"
          startFrom={60}
          mode="fullbleed"
          kicker="PASSENGER REVENUE  ·  DAL FY2025 FORM 10-K"
          badgeText="The Scariest Table"
          badgeSub="Inside Delta's FY2025 cabin breakdown."
          brightness={1.12}
          contrast={1.08}
        />
      </Sequence>

      {/* S2[1]: 1205..1327f — Graph paper: Honest Cabin Ledger Table */}
      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S2[1].durationFrames} entry="drop-up" fromScale={1.0} toScale={1.038}>
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", paddingTop: 32 }}>
              <CabinLedgerTable startFrame={0} />
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* S2[2]: 1327..1442f — Split boarding right + Main Cabin -$1.106B */}
      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_11_boarding.mp4"
          startFrom={70}
          mode="split"
          side="right"
          kicker="MAIN CABIN (ECONOMY)"
          markerNote="Shrinking fast."
          brightness={1.08}
          contrast={1.06}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 76, right: 64, top: 184 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.4, color: NBE_COLORS.red }}>
                MAIN CABIN ECONOMY · FY2025
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 126, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 18 }}>
                $23.39B
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, color: NBE_COLORS.muted, marginTop: 8 }}>
                Exact filing line: $23,391M (down from $24,497M)
              </div>
              <div
                style={{
                  marginTop: 42,
                  display: "inline-block",
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 96,
                  fontWeight: 700,
                  color: NBE_COLORS.red,
                }}
              >
                <RedPenWrap mode="circle" startFrame={24} durationFrames={12} color={NBE_COLORS.red} strokeWidth={6} padX={22} padY={8}>
                  -$1,106M  (-5%)
                </RedPenWrap>
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.hand,
                  fontSize: 54,
                  fontWeight: 700,
                  color: NBE_COLORS.ink,
                  marginTop: 32,
                  transform: "rotate(-2deg)",
                }}
              >
                Over $1.1B wiped off economy.
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      {/* S2[3]: 1442..1526f — Full-bleed airport (startFrom 80): Premium tiers */}
      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_03_airport.mp4"
          startFrom={80}
          mode="fullbleed"
          kicker="PREMIUM PRODUCTS  ·  FY2025"
          brightness={1.08}
          contrast={1.07}
        >
          <div style={{ position: "absolute", left: 88, top: 340, display: "flex", gap: 28 }}>
            {["FIRST CLASS", "DELTA ONE", "COMFORT+"].map((tier, idx) => (
              <div
                key={tier}
                style={{
                  backgroundColor: idx === 1 ? NBE_COLORS.red : "rgba(253,253,251,0.96)",
                  color: idx === 1 ? "#FFFFFF" : NBE_COLORS.ink,
                  border: `4px solid ${NBE_COLORS.ink}`,
                  padding: "26px 40px",
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 64,
                  fontWeight: 700,
                  boxShadow: "0 20px 44px rgba(17,17,17,0.32)",
                }}
              >
                {tier}
              </div>
            ))}
          </div>
          <div
            style={{
              position: "absolute",
              left: 88,
              top: 520,
              fontFamily: NBE_FONTS.hand,
              fontSize: 74,
              fontWeight: 700,
              color: "#FFD43B",
              transform: "rotate(-2deg)",
              textShadow: "0 6px 22px rgba(17,17,17,0.75)",
            }}
          >
            Meanwhile, up front...
          </div>
        </SplitFootageDesk>
      </Sequence>

      {/* S2[4]: 1526..1652f — Crimson slam: Premium $22,097M (+7% / +$1,498M) */}
      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <MultiAngleShotDirector durationFrames={S2[4].durationFrames} entry="punch-zoom" fromScale={1.0} toScale={1.06}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 158 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3.2, color: "rgba(255,255,255,0.9)" }}>
                DELTA PREMIUM PRODUCTS  ·  FY2025 FORM 10-K
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 248,
                  fontWeight: 700,
                  color: "#FFFFFF",
                  lineHeight: 0.9,
                  marginTop: 22,
                  letterSpacing: -2,
                }}
              >
                <RedPenWrap mode="underline" startFrame={24} durationFrames={12} color="#FFFFFF" strokeWidth={10} padX={6} padY={4}>
                  $22.10B
                </RedPenWrap>
              </div>
              <div style={{ display: "flex", gap: 60, marginTop: 48 }}>
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, color: "rgba(255,255,255,0.82)" }}>YoY GROWTH</div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 54, fontWeight: 700, color: "#FFD43B", marginTop: 6 }}>+7%</div>
                </div>
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, color: "rgba(255,255,255,0.82)" }}>DOLLAR GAIN</div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 54, fontWeight: 700, color: "#FFFFFF", marginTop: 6 }}>+$1,498M</div>
                </div>
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, color: "rgba(255,255,255,0.82)" }}>EXACT LINE (FY25 / FY24)</div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 40, fontWeight: 700, color: "#FFFFFF", marginTop: 14 }}>$22,097M / $20,599M</div>
                </div>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 64, fontWeight: 700, color: "#FFFFFF", marginTop: 42, transform: "rotate(-1.5deg)" }}>
                Up $1.5B while economy shrank.
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      {/* S2[5]: 1652..1738f — Graph paper: MarkerChart Main vs Premium almost tied */}
      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S2[5].durationFrames} entry="whip-left" fromScale={1.0} toScale={1.04}>
            <div style={{ position: "absolute", left: 88, top: 158, width: 690 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.6, color: NBE_COLORS.red }}>
                THE GAP IS NEARLY GONE
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 88, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 18 }}>
                Almost tied.
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 24, color: NBE_COLORS.inkSoft, marginTop: 28, lineHeight: 1.55 }}>
                Main Cabin: $23.391B (-5%)
                <br />
                Premium: $22.097B (+7%)
                <br />
                Remaining gap: just $1.294B
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 58, fontWeight: 700, color: NBE_COLORS.red, marginTop: 32, transform: "rotate(-2deg)" }}>
                Economy isn&apos;t the growth engine anymore.
              </div>
            </div>
            <MarkerChart
              title="Delta Ticket Revenue ($B)"
              subtitle="FY2025 Form 10-K — Main Cabin vs. Premium"
              x={868}
              y={144}
              width={960}
              height={760}
              startFrame={4}
              maxValue={28}
              seed={41}
              data={[
                { label: "Main Cabin (-5%)", value: 23.391, displayValue: "$23.39B" },
                { label: "Premium (+7%)", value: 22.097, displayValue: "$22.10B", isRed: true },
              ]}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: peer_squeeze (1078f) ==================== */}
      {/* S3[0]: 1738..1814f — Full-bleed sky cruise (startFrom 30) */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_12_sky_cruise.mp4"
          startFrom={30}
          mode="fullbleed"
          kicker="PEER BENCHMARK  ·  AAL &amp; LUV (FY2025)"
          badgeText="Across the Aisle"
          badgeSub="The squeeze looks even sharper at peers."
          brightness={1.08}
          contrast={1.06}
        />
      </Sequence>

      {/* S3[1]: 1814..1954f — Graph paper: AAL FY25 ThermalReceipt */}
      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S3[1].durationFrames} entry="drop-up" fromScale={1.0} toScale={1.04}>
            <ThermalReceipt
              header="AMERICAN AIRLINES (AAL)"
              subHeader="FY2025 FORM 10-K  ·  INCOME STATEMENT"
              items={[
                { label: "Total Revenue", price: "$54.633B", sublabel: "FY2025 SEC filing" },
                { label: "Aircraft Fuel", price: "$10.718B", sublabel: "Major operating expense" },
                { label: "Operating Income", price: "$1.467B", sublabel: "2.7% operating margin" },
                { label: "Net Income", price: "???", sublabel: "What actually remained" },
              ]}
              highlightIndex={3}
              highlightStartFrame={64}
              printStartFrame={0}
              framesPerLine={14}
              x={160}
              y={128}
              width={760}
              rotationDeg={-1.6}
              footer="FILED FEB 18, 2026  ·  CIK 0000006201"
            />
            <div style={{ position: "absolute", left: 1030, top: 248, width: 790 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.6, color: NBE_COLORS.red }}>
                $54.63 BILLION IN SALES
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 102, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 18 }}>
                And they kept...
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 66, fontWeight: 700, color: NBE_COLORS.red, marginTop: 32, transform: "rotate(-2deg)" }}>
                Brace yourself for the bottom line.
              </div>
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* S3[2]: 1954..2036f — Split cash left (startFrom 80) + AAL $111M net */}
      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_06_cash.mp4"
          startFrom={80}
          mode="split"
          side="left"
          kicker="AAL FY2025 BOTTOM LINE"
          markerNote="Razor thin."
          brightness={1.08}
          contrast={1.06}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 74, right: 64, top: 200 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.4, color: NBE_COLORS.red }}>
                AMERICAN AIRLINES · NET INCOME
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 174, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.94, marginTop: 18 }}>
                <RedPenWrap mode="circle" startFrame={16} durationFrames={12} color={NBE_COLORS.red} strokeWidth={8} padX={24} padY={10}>
                  $111M
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 24, fontWeight: 700, color: NBE_COLORS.muted, marginTop: 28 }}>
                Out of $54,633M in revenue.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 56, fontWeight: 700, color: NBE_COLORS.red, marginTop: 26, transform: "rotate(-2deg)" }}>
                A rounding error at airline scale.
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      {/* S3[3]: 2036..2156f — Ink canvas: 0.2% margin / 20¢ on $100 */}
      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S3[3].durationFrames} entry="punch-zoom" fromScale={1.0} toScale={1.055}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 158, textAlign: "center" }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3.4, color: NBE_COLORS.red }}>
                AAL FY2025 NET PROFIT MARGIN
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 274, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.88, marginTop: 18 }}>
                <RedPenWrap mode="underline" startFrame={16} durationFrames={12} color={NBE_COLORS.red} strokeWidth={12} padX={8} padY={4}>
                  0.2%
                </RedPenWrap>
              </div>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 28,
                  marginTop: 58,
                  backgroundColor: NBE_COLORS.receipt,
                  border: `4px solid ${NBE_COLORS.red}`,
                  padding: "24px 48px",
                }}
              >
                <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 38, fontWeight: 700, color: NBE_COLORS.ink }}>
                  $100 TICKET
                </span>
                <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 40, fontWeight: 800, color: NBE_COLORS.red }}>
                  &rarr;
                </span>
                <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 72, fontWeight: 700, color: NBE_COLORS.red }}>
                  20¢ KEPT
                </span>
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, color: NBE_COLORS.barGrey, marginTop: 28 }}>
                $111M net income ÷ $54,633M revenue = 0.203% (FY2025 10-K)
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      {/* S3[4a]: 2156..2233f — Full-bleed airport (split from 156f subBeat) */}
      <Sequence from={B3.startFrame + S3_5A.startFrame} durationInFrames={S3_5A.durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_03_airport.mp4"
          startFrom={10}
          mode="fullbleed"
          kicker="AMERICAN AIRLINES  ·  Q3 2026 FORM 10-Q"
          badgeText="First 9 Months of 2026"
          badgeSub="Filed Oct 22, 2026 — it got worse."
          brightness={1.08}
          contrast={1.07}
        />
      </Sequence>

      {/* S3[4b]: 2233..2312f — Crimson slam: AAL 9M26 -$580M net loss */}
      <Sequence from={B3.startFrame + S3_5B.startFrame} durationInFrames={S3_5B.durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <MultiAngleShotDirector durationFrames={S3_5B.durationFrames} entry="punch-zoom" fromScale={1.0} toScale={1.06}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 186 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3.2, color: "rgba(255,255,255,0.9)" }}>
                AAL 9M 2026 NET LOSS  ·  Q3 2026 FORM 10-Q
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 266,
                  fontWeight: 700,
                  color: "#FFFFFF",
                  lineHeight: 0.9,
                  marginTop: 22,
                  letterSpacing: -2,
                }}
              >
                <RedPenWrap mode="underline" startFrame={10} durationFrames={12} color="#FFFFFF" strokeWidth={11} padX={6} padY={4}>
                  -$580M
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 30, fontWeight: 700, color: "#FFD43B", marginTop: 42 }}>
                On $46.982B revenue &nbsp;·&nbsp; Operating income: $521M
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      {/* S3[5]: 2312..2387f — Split takeoff right + LUV $428M op inc */}
      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_01_takeoff.mp4"
          startFrom={30}
          mode="split"
          side="right"
          kicker="SOUTHWEST (LUV) · FY2025"
          markerNote="Barely breaking even."
          brightness={1.08}
          contrast={1.06}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 74, right: 64, top: 204 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.4, color: NBE_COLORS.red }}>
                SOUTHWEST AIRLINES · OPERATING INCOME
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 162, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.94, marginTop: 18 }}>
                <RedPenWrap mode="circle" startFrame={16} durationFrames={12} color={NBE_COLORS.red} strokeWidth={7} padX={22} padY={10}>
                  $428M
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 23, color: NBE_COLORS.muted, marginTop: 28 }}>
                FY2025 Revenue: $28.063B (10-K)
                <br />
                Fuel: $5.240B · Net Income: $441M
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      {/* S3[6]: 2387..2504f — Graph paper: Operating Margin comparison chart */}
      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S3[6].durationFrames} entry="whip-left" fromScale={1.0} toScale={1.04}>
            <div style={{ position: "absolute", left: 88, top: 158, width: 620 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.6, color: NBE_COLORS.red }}>
                U.S. AIRLINE OPERATING MARGINS
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 18 }}>
                $28.06B in sales.
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 23, color: NBE_COLORS.inkSoft, marginTop: 26, lineHeight: 1.5 }}>
                Even the strongest U.S. airline earns single digits — peers sit near 1–3%.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 56, fontWeight: 700, color: NBE_COLORS.red, marginTop: 28, transform: "rotate(-2deg)" }}>
                Brutal industry math.
              </div>
            </div>
            <MarkerChart
              title="FY2025 Operating Margin (%)"
              subtitle="Audited Form 10-K filings (DAL, UAL, AAL, LUV)"
              x={780}
              y={144}
              width={1052}
              height={760}
              startFrame={4}
              maxValue={11}
              seed={59}
              data={[
                { label: "DAL", value: 9.2, displayValue: "9.2%" },
                { label: "UAL", value: 8.0, displayValue: "8.0%" },
                { label: "AAL", value: 2.7, displayValue: "2.7%" },
                { label: "LUV", value: 1.5, displayValue: "1.5%", isRed: true },
              ]}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* S3[7]: 2504..2624f — Split sky cruise left + LUV 1.5% */}
      <Sequence from={B3.startFrame + S3[7].startFrame} durationInFrames={S3[7].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_12_sky_cruise.mp4"
          startFrom={110}
          mode="split"
          side="left"
          kicker="SOUTHWEST MARGIN"
          markerNote="1.5¢ on the dollar."
          brightness={1.08}
          contrast={1.06}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 78, right: 64, top: 204 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.4, color: NBE_COLORS.muted }}>
                LUV FY2025 OPERATING MARGIN
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 196, fontWeight: 800, color: NBE_COLORS.red, lineHeight: 0.94, marginTop: 18 }}>
                <RedPenWrap mode="circle" startFrame={16} durationFrames={12} color={NBE_COLORS.red} strokeWidth={8} padX={28} padY={10}>
                  1.5%
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 23, color: NBE_COLORS.inkSoft, marginTop: 28 }}>
                $428M ÷ $28,063M = 1.525%
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 56, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 28, transform: "rotate(-2deg)" }}>
                Flying metal is a brutal slog.
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      {/* S3[8]: 2624..2707f — Graph paper: Scoreboard + ForensicStamp */}
      <Sequence from={B3.startFrame + S3[8].startFrame} durationInFrames={S3[8].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S3[8].durationFrames} entry="drop-up" fromScale={1.0} toScale={1.04}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 148 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.8, color: NBE_COLORS.muted }}>
                FY2025 FORM 10-K OPERATING PROFIT REALITY
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 36, marginTop: 32 }}>
                {[
                  { co: "DELTA (DAL)", rev: "$63.364B rev", op: "$5.822B", m: "9.2% margin" },
                  { co: "AMERICAN (AAL)", rev: "$54.633B rev", op: "$1.467B", m: "2.7% margin" },
                  { co: "SOUTHWEST (LUV)", rev: "$28.063B rev", op: "$428M", m: "1.5% margin" },
                ].map((c) => (
                  <div
                    key={c.co}
                    style={{
                      backgroundColor: NBE_COLORS.receipt,
                      border: `3px solid ${NBE_COLORS.ink}`,
                      padding: "36px 38px",
                      boxShadow: "0 20px 44px rgba(17,17,17,0.12)",
                    }}
                  >
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, color: NBE_COLORS.red }}>{c.co}</div>
                    <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 12 }}>{c.op}</div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 21, color: NBE_COLORS.inkSoft, marginTop: 12 }}>{c.rev}</div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 21, fontWeight: 700, color: NBE_COLORS.muted, marginTop: 6 }}>{c.m}</div>
                  </div>
                ))}
              </div>
            </div>
            <ForensicStamp
              topLabel="REALITY CHECK"
              text="CAPITAL-HEAVY SLOG"
              subLabel="NOT WHERE THE REAL MONEY LIVES"
              startFrame={18}
              x={550}
              y={584}
              width={820}
              rotationDeg={-4.5}
              color={NBE_COLORS.red}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* S3[9]: 2707..2816f — Full-bleed Bank HQ bridge to Ch03 */}
      <Sequence from={B3.startFrame + S3[9].startFrame} durationInFrames={S3[9].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_09_bank_hq.mp4"
          startFrom={20}
          mode="fullbleed"
          kicker="NEXT  ·  PART 03: THE CREDIT CARD MACHINE"
          badgeText="Where’s the Real Money?"
          badgeSub="Follow the plastic, not the jet fuel."
          brightness={1.08}
          contrast={1.07}
        >
          <PhotoCutout
            src="media/ep03/gold_card_cutout.png"
            x={1260}
            y={236}
            width={490}
            startFrame={12}
            rotationDeg={5.5}
            stickerBorderPx={11}
          />
        </SplitFootageDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
