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
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MultiAngleShotDirector } from "../../../components/nbe/MultiAngleShotDirector";
import { PhotoCutout } from "../../../components/nbe/PhotoCutout";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { buildBeatSfx, getBeat, getEp04Chapter, wordCueLocal } from "./chapterHelpers";

const CH02 = getEp04Chapter("ch02");
const B1 = getBeat(CH02, "twin_giants");
const B2 = getBeat(CH02, "profit_gap");
const B3 = getBeat(CH02, "service_flip");

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations in ch02:
 * B1 (112 + 80 + 92 + 94) + B2 (79 + 43 + 103) + B3 (129 + 97 + 88 + 130 + 128 + 81 + 147) = 1403f / 2723f (51.5%).
 */
export const brollDurationFrames = 1403;

/** Safe-margined kicker pill placed >= 96px from top edge. */
const SafeKicker: React.FC<{
  label: string;
  tone?: "light" | "red" | "ink";
  left?: number;
  top?: number;
}> = ({ label, tone = "light", left = 88, top = 96 }) => {
  const bg =
    tone === "red"
      ? NBE_COLORS.red
      : tone === "ink"
        ? NBE_COLORS.ink
        : "rgba(255,255,255,0.96)";
  const fg = tone === "light" ? NBE_COLORS.ink : "#FFFFFF";
  const dot = tone === "red" ? "#FFFFFF" : NBE_COLORS.red;
  const border = tone === "light" ? NBE_COLORS.ink : "rgba(255,255,255,0.28)";
  return (
    <div
      style={{
        position: "absolute",
        left,
        top,
        display: "flex",
        alignItems: "center",
        gap: 12,
        backgroundColor: bg,
        border: `2.5px solid ${border}`,
        padding: "9px 20px",
        boxShadow: "0 12px 26px rgba(17,17,17,0.24)",
        zIndex: 30,
      }}
    >
      <span
        style={{
          width: 11,
          height: 11,
          borderRadius: "50%",
          backgroundColor: dot,
          flexShrink: 0,
        }}
      />
      <span
        style={{
          fontFamily: NBE_FONTS.mono,
          fontSize: 16,
          fontWeight: 700,
          letterSpacing: 2.1,
          color: fg,
          whiteSpace: "nowrap",
        }}
      >
        {label}
      </span>
    </div>
  );
};

/** Compact Operating Income basis caveat note for profit comparisons. */
const OpIncCaveatStrip: React.FC<{ dark?: boolean; bottom?: number; left?: number }> = ({
  dark = false,
  bottom = 52,
  left = 88,
}) => (
  <div
    style={{
      position: "absolute",
      left,
      bottom,
      display: "inline-flex",
      alignItems: "center",
      gap: 10,
      padding: "7px 15px",
      backgroundColor: dark ? "rgba(17,17,17,0.9)" : "rgba(253,253,251,0.95)",
      border: `2px solid ${dark ? NBE_COLORS.red : NBE_COLORS.red}`,
      zIndex: 25,
    }}
  >
    <span
      style={{
        fontFamily: NBE_FONTS.mono,
        fontSize: 13,
        fontWeight: 700,
        color: dark ? NBE_COLORS.red : NBE_COLORS.red,
        whiteSpace: "nowrap",
      }}
    >
      NOTE
    </span>
    <span
      style={{
        fontFamily: NBE_FONTS.mono,
        fontSize: 13,
        fontWeight: 600,
        color: dark ? "#FFFFFF" : NBE_COLORS.ink,
        whiteSpace: "nowrap",
      }}
    >
      All profit claims = Operating Income (excl. $68.4B 9M26 non-op gains, incl. Anthropic)
    </span>
  </div>
);

/** Crisp editorial stat card with spring entrance. */
const StatPlate: React.FC<{
  tag: string;
  children: React.ReactNode;
  sub: string;
  accent?: "light" | "red" | "ink";
  width?: number;
  startFrame?: number;
}> = ({ tag, children, sub, accent = "light", width = 620, startFrame = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({
    frame: Math.max(0, frame - startFrame),
    fps,
    config: { damping: 14, stiffness: 210, mass: 0.78 },
  });
  const bg =
    accent === "red"
      ? NBE_COLORS.red
      : accent === "ink"
        ? NBE_COLORS.ink
        : "rgba(253,253,251,0.97)";
  const fg = accent === "light" ? NBE_COLORS.ink : "#FFFFFF";
  const subFg = accent === "light" ? NBE_COLORS.red : "#FFFFFF";
  const tagFg = accent === "light" ? NBE_COLORS.muted : "rgba(255,255,255,0.86)";
  const border = accent === "red" ? "#FFFFFF" : accent === "ink" ? NBE_COLORS.red : NBE_COLORS.ink;

  return (
    <div
      style={{
        width,
        backgroundColor: bg,
        border: `4px solid ${border}`,
        padding: "22px 30px 24px 30px",
        boxShadow: "0 22px 46px rgba(17,17,17,0.34)",
        transform: `translateY(${((1 - p) * 34).toFixed(1)}px) scale(${(0.92 + p * 0.08).toFixed(3)})`,
        opacity: Math.min(1, p * 1.6),
      }}
    >
      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 700, letterSpacing: 2.1, color: tagFg }}>
        {tag}
      </div>
      <div
        style={{
          fontFamily: NBE_FONTS.condensed,
          fontSize: 96,
          fontWeight: 700,
          lineHeight: 0.94,
          color: fg,
          marginTop: 8,
          letterSpacing: -1.5,
        }}
      >
        {children}
      </div>
      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, fontWeight: 700, color: subFg, marginTop: 10 }}>
        {sub}
      </div>
    </div>
  );
};

const CrimsonSlab: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill
    style={{
      backgroundColor: NBE_COLORS.red,
      backgroundImage: "radial-gradient(rgba(17,17,17,0.16) 1.5px, transparent 1.5px)",
      backgroundSize: "18px 18px",
      overflow: "hidden",
    }}
  >
    <AbsoluteFill
      style={{
        backgroundImage: "radial-gradient(ellipse at 50% 45%, transparent 52%, rgba(17,17,17,0.28) 100%)",
        pointerEvents: "none",
      }}
    />
    {children}
  </AbsoluteFill>
);

const InkSlab: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill
    style={{
      backgroundColor: NBE_COLORS.ink,
      backgroundImage: [
        "linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px)",
        "linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)",
      ].join(", "),
      backgroundSize: "64px 64px",
      overflow: "hidden",
    }}
  >
    {children}
  </AbsoluteFill>
);

/** Shatter diagonal crack on "watch the tie shatter". */
const ShatterLine: React.FC<{ startFrame: number }> = ({ startFrame }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [startFrame, startFrame + 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
    >
      <path
        d="M 1030 0 L 945 280 L 1015 470 L 905 740 L 965 1080"
        fill="none"
        stroke={NBE_COLORS.red}
        strokeWidth={11}
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1 - p}
      />
    </svg>
  );
};

/** Clean side-by-side Operating Income bar chart (WMT $29.83B vs AMZN $79.98B) with marginTop >= 90px. */
const TwinOpIncChart: React.FC = () => {
  const frame = useCurrentFrame();
  const maxVal = 96;
  const barAreaH = 340;
  const items = [
    { name: "WALMART (WMT)", filing: "FY26 10-K · $713.16B sales", val: 29.83, display: "$29.83B", margin: "4.2% op margin", isRed: false },
    { name: "AMAZON (AMZN)", filing: "FY25 10-K · $716.92B sales", val: 79.98, display: "$79.98B", margin: "11.2% op margin", isRed: true },
  ];

  return (
    <GraphPaperDesk scale={1.01}>
      <SafeKicker label="OPERATING INCOME COMPARISON · FY25 / FY26 10-K" tone="ink" />
      <div
        style={{
          position: "absolute",
          left: 88,
          right: 88,
          top: 162,
          bottom: 92,
          backgroundColor: NBE_COLORS.receipt,
          border: `3px solid ${NBE_COLORS.ink}`,
          padding: "34px 64px 28px 64px",
          boxShadow: "0 24px 50px rgba(17,17,17,0.16)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            borderBottom: `3px solid ${NBE_COLORS.ink}`,
            paddingBottom: 14,
          }}
        >
          <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 46, fontWeight: 800, color: NBE_COLORS.ink }}>
            Same ~$715B Sales. Wildly Different Profit.
          </div>
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 700, color: NBE_COLORS.red }}>
            2.68× OPERATING PROFIT GAP
          </div>
        </div>

        {/* marginTop >= 90px strictly above tall bars */}
        <div
          style={{
            marginTop: 96,
            height: barAreaH + 62,
            display: "flex",
            justifyContent: "space-around",
            alignItems: "flex-end",
            borderBottom: `4px solid ${NBE_COLORS.ink}`,
          }}
        >
          {items.map((it, idx) => {
            const p = interpolate(frame, [4 + idx * 10, 28 + idx * 10], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.out(Easing.cubic),
            });
            const h = Math.max(12, Math.round((it.val / maxVal) * barAreaH * p));
            return (
              <div
                key={it.name}
                style={{
                  width: 440,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "flex-end",
                }}
              >
                <div
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 64,
                    fontWeight: 700,
                    color: it.isRed ? NBE_COLORS.red : NBE_COLORS.ink,
                    lineHeight: 0.96,
                    marginBottom: 8,
                    opacity: Math.min(1, p * 1.4),
                  }}
                >
                  {it.display}
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 18,
                    fontWeight: 700,
                    color: it.isRed ? NBE_COLORS.red : NBE_COLORS.muted,
                    marginBottom: 14,
                    opacity: Math.min(1, p * 1.4),
                  }}
                >
                  {it.margin}
                </div>
                <div
                  style={{
                    width: 260,
                    height: h,
                    backgroundColor: it.isRed ? NBE_COLORS.red : NBE_COLORS.barGrey,
                    border: `4px solid ${NBE_COLORS.ink}`,
                    borderBottom: "none",
                  }}
                />
              </div>
            );
          })}
        </div>

        <div style={{ display: "flex", justifyContent: "space-around", marginTop: 18 }}>
          {items.map((it) => (
            <div key={it.name} style={{ width: 440, textAlign: "center" }}>
              <div
                style={{
                  fontFamily: NBE_FONTS.body,
                  fontSize: 25,
                  fontWeight: 800,
                  color: it.isRed ? NBE_COLORS.red : NBE_COLORS.ink,
                }}
              >
                {it.name}
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, color: NBE_COLORS.muted, marginTop: 4 }}>
                {it.filing}
              </div>
            </div>
          ))}
        </div>
      </div>
      <OpIncCaveatStrip />
    </GraphPaperDesk>
  );
};

/** Product vs Service 100% stacked mix bar card (marginTop >= 90px). */
const ServiceMixCard: React.FC<{
  mode: "product-only" | "fy25-full";
}> = ({ mode }) => {
  const frame = useCurrentFrame();
  const prodPct = 41.3;
  const servPct = 58.7;
  const prodAnim = interpolate(frame, [2, 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const servAnim =
    mode === "fy25-full"
      ? interpolate(frame, [2, 22], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : 0;
  const prodLabelOp =
    mode === "fy25-full"
      ? 1
      : interpolate(prodAnim, [0.55, 0.85], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

  return (
    <GraphPaperDesk scale={1.01}>
      <SafeKicker label="AMZN FY2025 FORM 10-K · REVENUE MIX" tone="ink" />
      <div
        style={{
          position: "absolute",
          left: 88,
          right: 88,
          top: 156,
          bottom: 118,
          backgroundColor: NBE_COLORS.receipt,
          border: `3px solid ${NBE_COLORS.ink}`,
          padding: "42px 64px",
          boxShadow: "0 24px 50px rgba(17,17,17,0.16)",
        }}
      >
        <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 48, fontWeight: 800, color: NBE_COLORS.ink }}>
          Product Sales vs. Service Revenue (FY2025)
        </div>
        <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, color: NBE_COLORS.muted, marginTop: 8 }}>
          TOTAL NET SALES: $716.924B · PHYSICAL PRODUCTS ARE NOW THE MINORITY
        </div>

        {/* marginTop >= 72px above bar track */}
        <div style={{ marginTop: 72, position: "relative" }}>
          <div
            style={{
              display: "flex",
              width: "100%",
              height: 170,
              border: `4px solid ${NBE_COLORS.ink}`,
              backgroundColor: "#EFECE4",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${(prodPct * (mode === "fy25-full" ? 1 : prodAnim)).toFixed(2)}%`,
                height: "100%",
                backgroundColor: NBE_COLORS.barGrey,
                borderRight: `4px solid ${NBE_COLORS.ink}`,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                overflow: "hidden",
              }}
            >
              <div style={{ opacity: prodLabelOp, textAlign: "center", whiteSpace: "nowrap" }}>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 700, color: NBE_COLORS.ink }}>
                  41.3%
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 700, color: NBE_COLORS.inkSoft }}>
                  PRODUCTS · $296.3B
                </div>
              </div>
            </div>

            {mode === "fy25-full" ? (
              <div
                style={{
                  width: `${(servPct * servAnim).toFixed(2)}%`,
                  height: "100%",
                  backgroundColor: NBE_COLORS.red,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                  overflow: "hidden",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 70, fontWeight: 700, color: "#FFFFFF" }}>
                  58.7%
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, color: "#FFFFFF" }}>
                  SERVICES · $420.7B
                </div>
              </div>
            ) : (
              <div
                style={{
                  flex: 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: NBE_FONTS.hand,
                  fontSize: 56,
                  fontWeight: 700,
                  color: NBE_COLORS.muted,
                }}
              >
                What is the other 58.7%? →
              </div>
            )}
          </div>
        </div>

        <div
          style={{
            marginTop: 42,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: `2px dashed ${NBE_COLORS.ruleStrong}`,
            paddingTop: 26,
          }}
        >
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, color: NBE_COLORS.ink }}>
            <strong>FY25 Physical Products:</strong> $296.266B (41.3%)
          </div>
          <div
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: 18,
              color: mode === "fy25-full" ? NBE_COLORS.red : NBE_COLORS.muted,
              fontWeight: 700,
            }}
          >
            {mode === "fy25-full"
              ? "FY25 Services (3P + Ads + AWS + Sub): $420.658B (58.7%)"
              : "NEXT: SERVICES + Q3-26 MIX SHIFT"}
          </div>
        </div>
      </div>
      <OpIncCaveatStrip />
    </GraphPaperDesk>
  );
};

/** Operating Margin step-up chart closing Ch02 (WMT FY26 4.2% -> AMZN FY25 11.2% -> Q3-26 13.9%). */
const MarginClimbCard: React.FC = () => {
  const frame = useCurrentFrame();
  const cols = [
    { label: "WMT FY26", sub: "$29.83B OpInc", pct: 4.2, color: NBE_COLORS.barGrey, red: false },
    { label: "AMZN FY25", sub: "$79.98B OpInc", pct: 11.2, color: NBE_COLORS.ink, red: false },
    { label: "AMZN Q3-26", sub: "$28.08B / 90 days", pct: 13.9, color: NBE_COLORS.red, red: true },
  ];
  const maxPct = 17.5;
  const maxH = 330;

  return (
    <GraphPaperDesk scale={1.01}>
      <SafeKicker label="OPERATING MARGIN ESCALATION · SEC EDGAR" tone="ink" />
      <div
        style={{
          position: "absolute",
          left: 88,
          right: 88,
          top: 162,
          bottom: 92,
          backgroundColor: NBE_COLORS.receipt,
          border: `3px solid ${NBE_COLORS.ink}`,
          padding: "34px 64px 28px 64px",
          boxShadow: "0 24px 50px rgba(17,17,17,0.16)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: `3px solid ${NBE_COLORS.ink}`,
            paddingBottom: 14,
          }}
        >
          <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 46, fontWeight: 800, color: NBE_COLORS.ink }}>
            Retail Margin vs. Digital-Rent Margin
          </div>
          <div
            style={{
              backgroundColor: NBE_COLORS.red,
              border: `2.5px solid ${NBE_COLORS.ink}`,
              padding: "6px 16px",
              fontFamily: NBE_FONTS.mono,
              fontSize: 15,
              fontWeight: 700,
              color: "#FFFFFF",
            }}
          >
            Q3-26 RECORD: 13.9%
          </div>
        </div>

        {/* marginTop >= 90px above tall bars */}
        <div
          style={{
            marginTop: 96,
            height: maxH + 54,
            display: "flex",
            justifyContent: "space-around",
            alignItems: "flex-end",
            borderBottom: `4px solid ${NBE_COLORS.ink}`,
          }}
        >
          {cols.map((c, idx) => {
            const p = interpolate(frame, [3 + idx * 8, 22 + idx * 8], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.out(Easing.cubic),
            });
            const h = Math.max(12, Math.round((c.pct / maxPct) * maxH * p));
            return (
              <div
                key={c.label}
                style={{
                  width: 310,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "flex-end",
                }}
              >
                <div
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 60,
                    fontWeight: 700,
                    color: c.red ? NBE_COLORS.red : NBE_COLORS.ink,
                    marginBottom: 12,
                    opacity: Math.min(1, p * 1.4),
                  }}
                >
                  {c.red ? (
                    <RedPenWrap mode="circle" startFrame={26} durationFrames={12} strokeWidth={4.5} padX={16} padY={6}>
                      <span style={{ whiteSpace: "nowrap" }}>{c.pct.toFixed(1)}%</span>
                    </RedPenWrap>
                  ) : (
                    `${c.pct.toFixed(1)}%`
                  )}
                </div>
                <div
                  style={{
                    width: 210,
                    height: h,
                    backgroundColor: c.color,
                    border: `4px solid ${NBE_COLORS.ink}`,
                    borderBottom: "none",
                  }}
                />
              </div>
            );
          })}
        </div>

        <div style={{ display: "flex", justifyContent: "space-around", marginTop: 18 }}>
          {cols.map((c) => (
            <div key={c.label} style={{ width: 310, textAlign: "center" }}>
              <div style={{ fontFamily: NBE_FONTS.body, fontSize: 24, fontWeight: 800, color: c.red ? NBE_COLORS.red : NBE_COLORS.ink }}>
                {c.label}
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, color: NBE_COLORS.muted, marginTop: 4 }}>
                {c.sub}
              </div>
            </div>
          ))}
        </div>
      </div>
      <OpIncCaveatStrip />
    </GraphPaperDesk>
  );
};

/**
 * EP04 Chapter 2 — The Walmart Flip (2723f / 90.77s).
 * Beats: twin_giants (669f), profit_gap (641f), service_flip (1413f).
 *
 * All numbers strictly verified against `data/ep04_sources.md` (WMT FY26 10-K, AMZN FY25 10-K, Q3-26 10-Q).
 */
export const Ep04Ch02WalmartFlip: React.FC = () => {
  const cueGap = wordCueLocal(CH02, B2, "shatter", 96);
  const cueRent = wordCueLocal(CH02, B3, "rent", 1041);

  const sfxCues = buildBeatSfx(CH02.beats, [
    { frame: 6, src: "audio/sfx/sfx_card_slap.wav", volume: 0.36, durationFrames: 18 },
    { frame: 114, src: "audio/sfx/paper_snap.wav", volume: 0.34, durationFrames: 18 },
    { frame: 267, src: "audio/sfx/sub_drop.wav", volume: 0.38, durationFrames: 24 },
    { frame: 390, src: "audio/sfx/sfx_cha_ching.wav", volume: 0.28, durationFrames: 24 },
    { frame: 482, src: "audio/sfx/sfx_cha_ching.wav", volume: 0.3, durationFrames: 24 },
    { frame: 575, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.38, durationFrames: 20 },
    { frame: B2.startFrame + Math.min(96, cueGap), src: "audio/sfx/seismic_impact.wav", volume: 0.42, durationFrames: 26 },
    { frame: B2.startFrame + 199, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.36, durationFrames: 20 },
    { frame: B2.startFrame + 418, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.36, durationFrames: 20 },
    { frame: B2.startFrame + 544, src: "audio/sfx/seismic_impact.wav", volume: 0.44, durationFrames: 28 },
    { frame: B3.startFrame + 2, src: "audio/sfx/sfx_card_slap.wav", volume: 0.38, durationFrames: 18 },
    { frame: B3.startFrame + 326, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.34, durationFrames: 36 },
    { frame: B3.startFrame + 472, src: "audio/sfx/sfx_cha_ching.wav", volume: 0.32, durationFrames: 26 },
    { frame: B3.startFrame + 624, src: "audio/sfx/shutter-modern.wav", volume: 0.34, durationFrames: 16 },
    { frame: B3.startFrame + 826, src: "audio/sfx/paper_snap.wav", volume: 0.32, durationFrames: 18 },
    { frame: B3.startFrame + Math.min(1035, cueRent - 6), src: "audio/sfx/sfx_punch_hit.wav", volume: 0.4, durationFrames: 22 },
    { frame: B3.startFrame + 1118, src: "audio/sfx/sfx_cha_ching.wav", volume: 0.34, durationFrames: 26 },
    { frame: B3.startFrame + 1340, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.38, durationFrames: 20 },
  ]);

  const silenceDips = [
    { startFrame: B2.startFrame + 524, endFrame: B2.startFrame + 542, fadeFrames: 5 },
    { startFrame: B3.startFrame + 1013, endFrame: B3.startFrame + 1031, fadeFrames: 5 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH02.voSrc}
        bgmSrc={CH02.bgmSrc}
        totalFrames={CH02.durationFrames}
        sfxCues={sfxCues}
        silenceDips={silenceDips}
        bgmIntroVol={0.2}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.2}
      />

      {/* ==================== BEAT 1: TWIN_GIANTS (0..669f) ==================== */}
      <Sequence from={B1.startFrame} durationInFrames={B1.durationFrames}>
        {/* b1_0 (0..112f): Fullbleed supermarket aisle */}
        <Sequence from={0} durationInFrames={112}>
          <MultiAngleShotDirector durationFrames={112} entry="punch-zoom" fromScale={1.0} toScale={1.05}>
            <SplitFootageDesk
              src="media/ep04/broll/broll_07_retail_aisle.mp4"
              mode="fullbleed"
              startFrom={10}
              brightness={1.08}
              contrast={1.08}
            >
              <SafeKicker label="CH.02 // TWIN GIANTS AUDIT" tone="light" />
              <div style={{ position: "absolute", left: 88, bottom: 92 }}>
                <StatPlate
                  tag="CLEANEST COMPARISON IN MODERN RETAIL"
                  sub="WALMART FY26 10-K  vs.  AMAZON FY25 10-K"
                  accent="red"
                  width={760}
                >
                  $700B+ CLUB
                </StatPlate>
              </div>
            </SplitFootageDesk>
          </MultiAngleShotDirector>
        </Sequence>

        {/* b1_1a (112..185f): Paper desk AMZN 10-K filing card */}
        <Sequence from={112} durationInFrames={73}>
          <MultiAngleShotDirector durationFrames={73} entry="whip-left" fromScale={1.0} toScale={1.03}>
            <GraphPaperDesk>
              <SafeKicker label="SIDE-BY-SIDE FILINGS" tone="ink" />
              <div
                style={{
                  position: "absolute",
                  left: 110,
                  top: 250,
                  width: 780,
                  backgroundColor: NBE_COLORS.receipt,
                  border: `4px solid ${NBE_COLORS.ink}`,
                  padding: "40px 44px",
                  boxShadow: "0 24px 50px rgba(17,17,17,0.16)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 700, color: NBE_COLORS.red, letterSpacing: 2 }}>
                  FILING #1 · AMAZON.COM, INC. (AMZN)
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 54, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 8 }}>
                  FY2025 Form 10-K
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, color: NBE_COLORS.muted, marginTop: 14 }}>
                  Ended Dec 31, 2025 · Filed Feb 6, 2026
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, color: NBE_COLORS.muted, marginTop: 6 }}>
                  Acc 0001018724-26-000004
                </div>
              </div>
              <PhotoCutout
                src="media/ep04/prime_box_cutout.png"
                x={1100}
                y={220}
                width={520}
                startFrame={2}
                rotationDeg={4}
              />
            </GraphPaperDesk>
          </MultiAngleShotDirector>
        </Sequence>

        {/* b1_1b (185..265f): Split warehouse aisle + WMT 10-K card */}
        <Sequence from={185} durationInFrames={80}>
          <SplitFootageDesk
            src="media/ep04/broll/broll_05_warehouse_aisle.mp4"
            mode="split"
            side="left"
            startFrom={20}
            markerNote="next to WMT"
          >
            <GraphPaperDesk>
              <SafeKicker label="FILING #2 · WALMART INC. (WMT)" tone="ink" left={56} top={96} />
              <div
                style={{
                  position: "absolute",
                  left: 56,
                  right: 56,
                  top: 260,
                  backgroundColor: NBE_COLORS.receipt,
                  border: `4px solid ${NBE_COLORS.ink}`,
                  padding: "38px 40px",
                  boxShadow: "0 22px 46px rgba(17,17,17,0.16)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 54, fontWeight: 800, color: NBE_COLORS.ink }}>
                  FY2026 Form 10-K
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, color: NBE_COLORS.muted, marginTop: 14 }}>
                  Ended Jan 31, 2026 · Filed Mar 13, 2026
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, color: NBE_COLORS.muted, marginTop: 6 }}>
                  Acc 0000104169-26-000055
                </div>
                <div
                  style={{
                    marginTop: 28,
                    fontFamily: NBE_FONTS.hand,
                    fontSize: 56,
                    fontWeight: 700,
                    color: NBE_COLORS.red,
                  }}
                >
                  Same calendar window.
                </div>
              </div>
            </GraphPaperDesk>
          </SplitFootageDesk>
        </Sequence>

        {/* b1_2 (265..387f): Obsidian ink "BOTH ≈ $700 BILLION" */}
        <Sequence from={265} durationInFrames={122}>
          <MultiAngleShotDirector durationFrames={122} entry="drop-up" fromScale={1.0} toScale={1.04}>
            <InkSlab>
              <SafeKicker label="ANNUAL NET SALES · AUDITED" tone="red" />
              <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingTop: 28 }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, color: "rgba(255,255,255,0.8)", letterSpacing: 3 }}>
                  BOTH COMPANIES FINISHED AROUND
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 184,
                    fontWeight: 700,
                    color: NBE_COLORS.red,
                    lineHeight: 0.94,
                    marginTop: 12,
                    letterSpacing: -3,
                  }}
                >
                  $700B+
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 66, fontWeight: 700, color: "#FFFFFF", marginTop: 16 }}>
                  practically dead even on the top line
                </div>
              </AbsoluteFill>
            </InkSlab>
          </MultiAngleShotDirector>
        </Sequence>

        {/* b1_3 (387..479f): Fullbleed supermarket aisle · WMT $713.16B */}
        <Sequence from={387} durationInFrames={92}>
          <MultiAngleShotDirector durationFrames={92} entry="desk-settle" fromScale={1.0} toScale={1.045}>
            <SplitFootageDesk
              src="media/ep04/broll/broll_07_retail_aisle.mp4"
              mode="fullbleed"
              startFrom={95}
              brightness={1.08}
              contrast={1.08}
            >
              <SafeKicker label="WALMART · FY2026 FORM 10-K" tone="light" />
              <div style={{ position: "absolute", left: 88, bottom: 92 }}>
                <StatPlate
                  tag="WMT TOTAL REVENUE"
                  sub="AUDITED FY26 FORM 10-K"
                  accent="light"
                  width={620}
                >
                  <AnimatedNumberRoll
                    to={713.16}
                    from={650}
                    startFrame={6}
                    durationFrames={28}
                    prefix="$"
                    suffix="B"
                    decimals={2}
                  />
                </StatPlate>
              </div>
            </SplitFootageDesk>
          </MultiAngleShotDirector>
        </Sequence>

        {/* b1_4 (479..573f): Fullbleed warehouse aisle · AMZN $716.92B */}
        <Sequence from={479} durationInFrames={94}>
          <MultiAngleShotDirector durationFrames={94} entry="whip-right" fromScale={1.0} toScale={1.045}>
            <SplitFootageDesk
              src="media/ep04/broll/broll_05_warehouse_aisle.mp4"
              mode="fullbleed"
              startFrom={95}
              brightness={1.06}
              contrast={1.08}
            >
              <SafeKicker label="AMAZON · FY2025 FORM 10-K" tone="red" />
              <div style={{ position: "absolute", left: 88, bottom: 92 }}>
                <StatPlate
                  tag="AMZN TOTAL NET SALES"
                  sub="AUDITED FY25 FORM 10-K"
                  accent="red"
                  width={620}
                >
                  <AnimatedNumberRoll
                    to={716.92}
                    from={650}
                    startFrame={6}
                    durationFrames={28}
                    prefix="$"
                    suffix="B"
                    decimals={2}
                  />
                </StatPlate>
              </div>
            </SplitFootageDesk>
          </MultiAngleShotDirector>
        </Sequence>

        {/* b1_5 (573..669f): Crimson tie card (< $4B apart) */}
        <Sequence from={573} durationInFrames={96}>
          <MultiAngleShotDirector durationFrames={96} entry="punch-zoom" fromScale={1.0} toScale={1.035}>
            <CrimsonSlab>
              <SafeKicker label="TOP-LINE PHOTO FINISH" tone="ink" />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 250,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: 64,
                }}
              >
                <div
                  style={{
                    width: 600,
                    backgroundColor: NBE_COLORS.receipt,
                    border: `4px solid ${NBE_COLORS.ink}`,
                    padding: "36px 40px",
                    textAlign: "center",
                    boxShadow: "0 20px 44px rgba(17,17,17,0.28)",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, color: NBE_COLORS.muted }}>
                    WMT FY26 SALES
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 108, fontWeight: 700, color: NBE_COLORS.ink }}>
                    $713.16B
                  </div>
                </div>
                <div
                  style={{
                    width: 600,
                    backgroundColor: NBE_COLORS.receipt,
                    border: `4px solid ${NBE_COLORS.ink}`,
                    padding: "36px 40px",
                    textAlign: "center",
                    boxShadow: "0 20px 44px rgba(17,17,17,0.28)",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, color: NBE_COLORS.red }}>
                    AMZN FY25 SALES
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 108, fontWeight: 700, color: NBE_COLORS.ink }}>
                    $716.92B
                  </div>
                </div>
              </div>
              <div style={{ position: "absolute", left: 0, right: 0, bottom: 140, textAlign: "center" }}>
                <RedPenWrap
                  mode="circle"
                  startFrame={24}
                  durationFrames={14}
                  color="#FFFFFF"
                  strokeWidth={6}
                  padX={28}
                  padY={10}
                >
                  <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 82, fontWeight: 700, color: "#FFFFFF" }}>
                    ONLY +$3.76B APART (0.5%)
                  </span>
                </RedPenWrap>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 58, fontWeight: 700, color: "#FFFFFF", marginTop: 18 }}>
                  less than $4 billion separates them!
                </div>
              </div>
            </CrimsonSlab>
          </MultiAngleShotDirector>
        </Sequence>
      </Sequence>

      {/* ==================== BEAT 2: PROFIT_GAP (669..1310f) ==================== */}
      <Sequence from={B2.startFrame} durationInFrames={B2.durationFrames}>
        {/* b2_0 (0..118f): Obsidian ink shatter */}
        <Sequence from={0} durationInFrames={118}>
          <MultiAngleShotDirector durationFrames={118} entry="punch-zoom" fromScale={1.0} toScale={1.045}>
            <InkSlab>
              <ShatterLine startFrame={86} />
              <SafeKicker label="DROP TO OPERATING INCOME" tone="red" />
              <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingTop: 28 }}>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 66, fontWeight: 700, color: "#FFFFFF" }}>
                  Now watch the tie
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 182,
                    fontWeight: 700,
                    color: NBE_COLORS.red,
                    letterSpacing: -2,
                    marginTop: 8,
                  }}
                >
                  SHATTER.
                </div>
              </AbsoluteFill>
              <OpIncCaveatStrip dark />
            </InkSlab>
          </MultiAngleShotDirector>
        </Sequence>

        {/* b2_1a (118..197f): Split supermarket + WMT $29.83B OpInc */}
        <Sequence from={118} durationInFrames={79}>
          <SplitFootageDesk
            src="media/ep04/broll/broll_07_retail_aisle.mp4"
            mode="split"
            side="right"
            startFrom={15}
            markerNote="classic retail"
          >
            <GraphPaperDesk>
              <SafeKicker label="WALMART OPERATING INCOME" tone="ink" left={56} top={96} />
              <div style={{ position: "absolute", left: 56, top: 280 }}>
                <StatPlate
                  tag="WMT FY2026 FORM 10-K"
                  sub="OUT OF $713.16B TOTAL SALES"
                  accent="light"
                  width={760}
                >
                  <AnimatedNumberRoll
                    to={29.83}
                    from={0}
                    startFrame={6}
                    durationFrames={26}
                    prefix="$"
                    suffix="B"
                    decimals={2}
                  />
                </StatPlate>
              </div>
              <OpIncCaveatStrip left={56} bottom={38} />
            </GraphPaperDesk>
          </SplitFootageDesk>
        </Sequence>

        {/* b2_1b (197..270f): Crimson 4.2% razor-thin margin */}
        <Sequence from={197} durationInFrames={73}>
          <MultiAngleShotDirector durationFrames={73} entry="whip-left" fromScale={1.0} toScale={1.045}>
            <CrimsonSlab>
              <SafeKicker label="WALMART OPERATING MARGIN" tone="ink" />
              <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingTop: 28 }}>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 224, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.9 }}>
                  4.2%
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 78, fontWeight: 700, color: "#FFFFFF", marginTop: 12 }}>
                  razor-thin brick & mortar margin
                </div>
              </AbsoluteFill>
            </CrimsonSlab>
          </MultiAngleShotDirector>
        </Sequence>

        {/* b2_2 (270..313f): Fullbleed classic brick & mortar */}
        <Sequence from={270} durationInFrames={43}>
          <SplitFootageDesk
            src="media/ep04/broll/broll_07_retail_aisle.mp4"
            mode="fullbleed"
            startFrom={145}
            brightness={1.08}
            contrast={1.08}
          >
            <SafeKicker label="CLASSIC BRICK & MORTAR" tone="light" />
            <div
              style={{
                position: "absolute",
                left: 88,
                bottom: 92,
                fontFamily: NBE_FONTS.hand,
                fontSize: 88,
                fontWeight: 700,
                color: "#FFFFFF",
                textShadow: "0 6px 24px rgba(17,17,17,0.72)",
              }}
            >
              Stores, shelves, skinny margins.
            </div>
          </SplitFootageDesk>
        </Sequence>

        {/* b2_3a (313..416f): Split conveyor + AMZN $79.98B OpInc */}
        <Sequence from={313} durationInFrames={103}>
          <SplitFootageDesk
            src="media/ep04/broll/broll_03_conveyor.mp4"
            mode="split"
            side="left"
            startFrom={45}
            markerNote="same sales!"
          >
            <GraphPaperDesk>
              <SafeKicker label="AMAZON OPERATING INCOME" tone="red" left={56} top={96} />
              <div style={{ position: "absolute", left: 56, top: 280 }}>
                <StatPlate
                  tag="AMZN FY2025 FORM 10-K"
                  sub="OUT OF $716.92B TOTAL NET SALES"
                  accent="red"
                  width={760}
                >
                  <AnimatedNumberRoll
                    to={79.98}
                    from={29.83}
                    startFrame={8}
                    durationFrames={28}
                    prefix="$"
                    suffix="B"
                    decimals={2}
                  />
                </StatPlate>
              </div>
              <OpIncCaveatStrip left={56} bottom={38} />
            </GraphPaperDesk>
          </SplitFootageDesk>
        </Sequence>

        {/* b2_3b (416..466f): Obsidian 11.2% margin */}
        <Sequence from={416} durationInFrames={50}>
          <MultiAngleShotDirector durationFrames={50} entry="punch-zoom" fromScale={1.0} toScale={1.045}>
            <InkSlab>
              <SafeKicker label="AMAZON OPERATING MARGIN" tone="red" />
              <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingTop: 28 }}>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 224, fontWeight: 700, color: NBE_COLORS.red, lineHeight: 0.9 }}>
                  11.2%
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 24, fontWeight: 700, color: "#FFFFFF", marginTop: 18, letterSpacing: 2 }}>
                  VERSUS WALMART’S 4.2%
                </div>
              </AbsoluteFill>
            </InkSlab>
          </MultiAngleShotDirector>
        </Sequence>

        {/* b2_4a (466..542f): Paper chart WMT vs AMZN OpInc */}
        <Sequence from={466} durationInFrames={76}>
          <MultiAngleShotDirector durationFrames={76} entry="drop-up" fromScale={1.0} toScale={1.025}>
            <TwinOpIncChart />
          </MultiAngleShotDirector>
        </Sequence>

        {/* b2_4b (542..641f): Crimson 2.68x hero slam */}
        <Sequence from={542} durationInFrames={99}>
          <MultiAngleShotDirector durationFrames={99} entry="punch-zoom" fromScale={1.0} toScale={1.045}>
            <CrimsonSlab>
              <SafeKicker label="IDENTICAL ~$715B REVENUE" tone="ink" />
              <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingTop: 24 }}>
                <div
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 256,
                    fontWeight: 700,
                    color: "#FFFFFF",
                    lineHeight: 0.88,
                    letterSpacing: -5,
                    textShadow: "0 18px 42px rgba(17,17,17,0.34)",
                  }}
                >
                  2.68×
                </div>
                <div
                  style={{
                    marginTop: 22,
                    backgroundColor: NBE_COLORS.ink,
                    color: "#FFFFFF",
                    padding: "14px 34px",
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 24,
                    fontWeight: 700,
                    letterSpacing: 1.8,
                  }}
                >
                  $79.98B ÷ $29.83B = 2.68× WALMART’S OPERATING PROFIT
                </div>
              </AbsoluteFill>
              <OpIncCaveatStrip dark />
            </CrimsonSlab>
          </MultiAngleShotDirector>
        </Sequence>
      </Sequence>

      {/* ==================== BEAT 3: SERVICE_FLIP (1310..2723f) ==================== */}
      <Sequence from={B3.startFrame} durationInFrames={B3.durationFrames}>
        {/* b3_0 (0..129f): Fullbleed phone shopping — NOT JUST A STORE */}
        <Sequence from={0} durationInFrames={129}>
          <MultiAngleShotDirector durationFrames={129} entry="desk-settle" fromScale={1.0} toScale={1.05}>
            <SplitFootageDesk
              src="media/ep04/broll/broll_06_phone_shop.mp4"
              mode="fullbleed"
              startFrom={30}
              brightness={1.06}
              contrast={1.08}
            >
              <SafeKicker label="HOW? FLIP THE LENS" tone="red" />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  bottom: 108,
                  backgroundColor: "rgba(17,17,17,0.9)",
                  border: "3px solid #FFFFFF",
                  padding: "22px 32px",
                  boxShadow: "0 18px 40px rgba(17,17,17,0.45)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, color: NBE_COLORS.red, letterSpacing: 2, marginBottom: 10 }}>
                  STOP THINKING OF AMAZON AS:
                </div>
                <RedPenWrap mode="x-strike" startFrame={22} durationFrames={14} strokeWidth={6} padX={12} padY={6}>
                  <span
                    style={{
                      fontFamily: NBE_FONTS.condensed,
                      fontSize: 40,
                      fontWeight: 700,
                      color: "#FFFFFF",
                      letterSpacing: 1.5,
                      whiteSpace: "nowrap",
                    }}
                  >
                    JUST AN ONLINE STORE
                  </span>
                </RedPenWrap>
              </div>
            </SplitFootageDesk>
          </MultiAngleShotDirector>
        </Sequence>

        {/* b3_1 (129..225f): Crimson Product vs Service intro */}
        <Sequence from={129} durationInFrames={96}>
          <MultiAngleShotDirector durationFrames={96} entry="whip-left" fromScale={1.0} toScale={1.04}>
            <CrimsonSlab>
              <SafeKicker label="INCOME STATEMENT SPLIT" tone="ink" />
              <div style={{ position: "absolute", left: 88, top: 300, maxWidth: 960 }}>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 132, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94 }}>
                  PRODUCT vs.
                  <br />
                  SERVICE
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 72, fontWeight: 700, color: "#FFFFFF", marginTop: 18 }}>
                  straight from the Form 10-K
                </div>
              </div>
              <PhotoCutout
                src="media/ep04/prime_box_cutout.png"
                x={1130}
                y={220}
                width={520}
                startFrame={4}
                rotationDeg={-5}
              />
            </CrimsonSlab>
          </MultiAngleShotDirector>
        </Sequence>

        {/* b3_2 (225..322f): Fullbleed taping box transition */}
        <Sequence from={225} durationInFrames={97}>
          <MultiAngleShotDirector durationFrames={97} entry="desk-settle" fromScale={1.0} toScale={1.045}>
            <SplitFootageDesk
              src="media/ep04/broll/broll_04_taping_box.mp4"
              mode="fullbleed"
              startFrom={95}
              brightness={1.06}
              contrast={1.08}
            >
              <SafeKicker label="AMZN FY2025 · REVENUE MIX" tone="light" />
              <div style={{ position: "absolute", left: 88, bottom: 92 }}>
                <StatPlate
                  tag="FIRST, COUNT THE PHYSICAL STUFF"
                  sub="NET PRODUCT SALES · FORM 10-K"
                  accent="ink"
                  width={680}
                >
                  ONLY 41.3%
                </StatPlate>
              </div>
            </SplitFootageDesk>
          </MultiAngleShotDirector>
        </Sequence>

        {/* b3_3 (322..468f): Paper Product-only bar (41.3% / $296.3B) */}
        <Sequence from={322} durationInFrames={146}>
          <MultiAngleShotDirector durationFrames={146} entry="drop-up" fromScale={1.0} toScale={1.025}>
            <ServiceMixCard mode="product-only" />
          </MultiAngleShotDirector>
        </Sequence>

        {/* b3_4a (468..556f): Split ad laptop · Service $420.7B / 58.7% */}
        <Sequence from={468} durationInFrames={88}>
          <SplitFootageDesk
            src="media/ep04/broll/broll_08_ad_laptop.mp4"
            mode="split"
            side="right"
            startFrom={60}
            markerNote="services win"
          >
            <GraphPaperDesk>
              <SafeKicker label="FY2025 SERVICE REVENUE" tone="red" left={56} top={96} />
              <div style={{ position: "absolute", left: 56, top: 270 }}>
                <StatPlate
                  tag="58.7% OF ALL REVENUE"
                  sub="3P + ADS + AWS + PRIME SUBSCRIPTIONS"
                  accent="red"
                  width={760}
                >
                  <AnimatedNumberRoll
                    to={420.7}
                    from={296.3}
                    startFrame={6}
                    durationFrames={26}
                    prefix="$"
                    suffix="B"
                    decimals={1}
                  />
                </StatPlate>
              </div>
            </GraphPaperDesk>
          </SplitFootageDesk>
        </Sequence>

        {/* b3_4b (556..620f): Paper full FY25 stacked mix (41.3% vs 58.7%) */}
        <Sequence from={556} durationInFrames={64}>
          <ServiceMixCard mode="fy25-full" />
        </Sequence>

        {/* b3_5 (620..750f): Fullbleed server rack · Q3-26 62.7% services */}
        <Sequence from={620} durationInFrames={130}>
          <MultiAngleShotDirector durationFrames={130} entry="desk-settle" fromScale={1.0} toScale={1.05}>
            <SplitFootageDesk
              src="media/ep04/broll/broll_10_server_rack.mp4"
              mode="fullbleed"
              startFrom={12}
              brightness={1.22}
              contrast={1.1}
            >
              <SafeKicker label="Q3 2026 FORM 10-Q · SERVICES SHARE" tone="red" />
              <div style={{ position: "absolute", left: 88, bottom: 92 }}>
                <StatPlate
                  tag="Q3-26 SERVICES SHARE OF TOP LINE"
                  sub="$126.6B OF $201.9B  ·  PRODUCTS DOWN TO 37.3%"
                  accent="light"
                  width={780}
                >
                  <AnimatedNumberRoll
                    to={62.7}
                    from={58.7}
                    startFrame={20}
                    durationFrames={28}
                    suffix="%"
                    decimals={1}
                  />
                </StatPlate>
              </div>
            </SplitFootageDesk>
          </MultiAngleShotDirector>
        </Sequence>

        {/* b3_6 (750..822f): Obsidian trend strip FY25 -> Q3-26 */}
        <Sequence from={750} durationInFrames={72}>
          <MultiAngleShotDirector durationFrames={72} entry="whip-right" fromScale={1.0} toScale={1.035}>
            <InkSlab>
              <SafeKicker label="MIX SHIFT ACCELERATING" tone="red" />
              <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingTop: 28 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 58 }}>
                  <div style={{ textAlign: "center" }}>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, color: "rgba(255,255,255,0.72)" }}>FY2025</div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 132, fontWeight: 700, color: "#FFFFFF" }}>
                      58.7%
                    </div>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 112, color: NBE_COLORS.red, fontWeight: 700 }}>→</div>
                  <div style={{ textAlign: "center" }}>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, color: "#FFFFFF" }}>Q3 2026</div>
                    <RedPenWrap mode="circle" startFrame={16} durationFrames={12} color={NBE_COLORS.red} strokeWidth={5.5} padX={20} padY={8}>
                      <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 142, fontWeight: 700, color: "#FFFFFF" }}>
                        62.7%
                      </span>
                    </RedPenWrap>
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 21, color: "rgba(255,255,255,0.86)", marginTop: 28, letterSpacing: 2 }}>
                  +4.0 PERCENTAGE POINTS IN THREE QUARTERS · FORM 10-K / 10-Q
                </div>
              </AbsoluteFill>
            </InkSlab>
          </MultiAngleShotDirector>
        </Sequence>

        {/* b3_7 (822..950f): Fullbleed warehouse aisle · 1,576,000 employees */}
        <Sequence from={822} durationInFrames={128}>
          <MultiAngleShotDirector durationFrames={128} entry="desk-settle" fromScale={1.0} toScale={1.05}>
            <SplitFootageDesk
              src="media/ep04/broll/broll_05_warehouse_aisle.mp4"
              mode="fullbleed"
              startFrom={95}
              brightness={1.06}
              contrast={1.08}
            >
              <SafeKicker label="PHYSICAL FOOTPRINT · 2025-12-31" tone="ink" />
              <div style={{ position: "absolute", left: 88, bottom: 92 }}>
                <StatPlate
                  tag="FULL-TIME & PART-TIME EMPLOYEES"
                  sub="PLUS MILLIONS OF PARCELS · AMZN FY25 10-K"
                  accent="light"
                  width={760}
                >
                  <AnimatedNumberRoll
                    to={1576000}
                    from={900000}
                    startFrame={6}
                    durationFrames={30}
                    decimals={0}
                  />
                </StatPlate>
              </div>
            </SplitFootageDesk>
          </MultiAngleShotDirector>
        </Sequence>

        {/* b3_8 (950..1031f): Split delivery van — boxes alone != 11.2% margin */}
        <Sequence from={950} durationInFrames={81}>
          <SplitFootageDesk
            src="media/ep04/broll/broll_02_delivery_van.mp4"
            mode="split"
            side="left"
            startFrom={105}
            markerNote="not enough"
          >
            <InkSlab>
              <SafeKicker label="ECONOMICS REALITY CHECK" tone="red" left={56} top={96} />
              <div style={{ position: "absolute", left: 56, right: 56, top: 320, display: "flex", flexDirection: "column", gap: 28 }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, color: NBE_COLORS.red, letterSpacing: 2 }}>
                  MOVING PARCELS ALONE:
                </div>
                <div>
                  <RedPenWrap mode="x-strike" startFrame={20} durationFrames={12} strokeWidth={6} padX={12} padY={6}>
                    <span
                      style={{
                        fontFamily: NBE_FONTS.condensed,
                        fontSize: 40,
                        fontWeight: 700,
                        color: "#FFFFFF",
                        whiteSpace: "nowrap",
                      }}
                    >
                      ≠ 11.2% MARGIN
                    </span>
                  </RedPenWrap>
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 64, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.0 }}>
                  So what prints the extra profit?
                </div>
              </div>
            </InkSlab>
          </SplitFootageDesk>
        </Sequence>

        {/* b3_9 (1031..1113f): Crimson DIGITAL RENT punch + megaphone cutout */}
        <Sequence from={1031} durationInFrames={82}>
          <MultiAngleShotDirector durationFrames={82} entry="punch-zoom" fromScale={1.0} toScale={1.045}>
            <CrimsonSlab>
              <SafeKicker label="THE REAL ENGINE" tone="ink" />
              <div style={{ position: "absolute", left: 88, top: 300, maxWidth: 980 }}>
                <div
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 162,
                    fontWeight: 700,
                    color: "#FFFFFF",
                    lineHeight: 0.9,
                    letterSpacing: -2,
                  }}
                >
                  DIGITAL RENT
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 80, fontWeight: 700, color: "#FFFFFF", marginTop: 14 }}>
                  on top of the traffic.
                </div>
              </div>
              <PhotoCutout
                src="media/ep04/ad_megaphone_cutout.png"
                x={1160}
                y={210}
                width={520}
                startFrame={2}
                rotationDeg={-5}
              />
              <OpIncCaveatStrip dark />
            </CrimsonSlab>
          </MultiAngleShotDirector>
        </Sequence>

        {/* b3_10 (1113..1260f): Fullbleed cash bills · Q3-26 record 13.9% operating margin */}
        <Sequence from={1113} durationInFrames={147}>
          <MultiAngleShotDirector durationFrames={147} entry="desk-settle" fromScale={1.0} toScale={1.05}>
            <SplitFootageDesk
              src="media/ep04/broll/broll_11_card_cash.mp4"
              mode="fullbleed"
              startFrom={25}
              brightness={1.02}
              contrast={1.1}
            >
              <SafeKicker label="Q3 2026 FORM 10-Q · RECORD" tone="red" />
              <div style={{ position: "absolute", left: 88, bottom: 96 }}>
                <StatPlate
                  tag="Q3-26 OPERATING MARGIN"
                  sub="UP FROM 11.2% IN FY25  ·  VS. WALMART’S 4.2%"
                  accent="red"
                  width={680}
                >
                  <RedPenWrap mode="circle" startFrame={72} durationFrames={14} color="#FFFFFF" strokeWidth={5.5} padX={18} padY={6}>
                    <AnimatedNumberRoll
                      to={13.9}
                      from={4.2}
                      startFrame={36}
                      durationFrames={34}
                      suffix="%"
                      decimals={1}
                    />
                  </RedPenWrap>
                </StatPlate>
              </div>
              <OpIncCaveatStrip dark bottom={36} />
            </SplitFootageDesk>
          </MultiAngleShotDirector>
        </Sequence>

        {/* b3_11a (1260..1336f): Obsidian $28.08B in 90 days */}
        <Sequence from={1260} durationInFrames={76}>
          <MultiAngleShotDirector durationFrames={76} entry="punch-zoom" fromScale={1.0} toScale={1.04}>
            <InkSlab>
              <SafeKicker label="Q3 2026 OPERATING INCOME" tone="red" />
              <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingTop: 22 }}>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 196, fontWeight: 700, color: NBE_COLORS.red, lineHeight: 0.92 }}>
                  <AnimatedNumberRoll
                    to={28.08}
                    from={17.42}
                    startFrame={6}
                    durationFrames={26}
                    prefix="$"
                    suffix="B"
                    decimals={2}
                  />
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 72, fontWeight: 700, color: "#FFFFFF", marginTop: 12 }}>
                  in just 90 days.
                </div>
              </AbsoluteFill>
              <OpIncCaveatStrip dark />
            </InkSlab>
          </MultiAngleShotDirector>
        </Sequence>

        {/* b3_11b (1336..1413f): Graph paper margin climb summary */}
        <Sequence from={1336} durationInFrames={77}>
          <MultiAngleShotDirector durationFrames={77} entry="drop-up" fromScale={1.0} toScale={1.025}>
            <MarginClimbCard />
          </MultiAngleShotDirector>
        </Sequence>
      </Sequence>
    </AbsoluteFill>
  );
};
