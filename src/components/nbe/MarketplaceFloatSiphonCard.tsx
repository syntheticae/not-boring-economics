import React, { useMemo } from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import rough from "roughjs";
import { RedPenWrap } from "./RedPen";
import { NBE_COLORS, NBE_FONTS } from "../../design/tokens";

export interface FareSiphonBand {
  label: string;
  shareText: string;
  dollarText: string;
  annualTotalText: string;
  sharePct: number;
  tone: "neutral" | "siphon" | "profit";
  underlineDollar?: boolean;
}

export interface VaultRollforwardRow {
  label: string;
  value: string;
  tone?: "ink" | "red" | "muted";
}

export interface SiphonSummaryStat {
  label: string;
  value: string;
  sub: string;
  accent?: "red" | "ink" | "neutral";
}

export interface MarketplaceFloatSiphonCardProps {
  filingTag?: string;
  pageBadge?: string;
  headline?: string;
  leftTitle?: string;
  leftSubtitle?: string;
  fareHeaderAmount?: string;
  bands?: FareSiphonBand[];
  bridgeTopLabel?: string;
  bridgeBottomLabel?: string;
  rightTitle?: string;
  rightSubtitle?: string;
  rollforwardRows?: VaultRollforwardRow[];
  vaultHeroLabel?: string;
  vaultHeroValue?: string;
  vaultNextTag?: string;
  vaultLiabilityNote?: string;
  stampLabel?: string;
  summaryStats?: SiphonSummaryStat[];
  footerCaption?: string;
  compactFooterLeft?: string;
  compactFooterRight?: string;
  startFrame?: number;
  stampFrame?: number;
  width?: number;
  compact?: boolean;
}

const DEFAULT_BANDS: FareSiphonBand[] = [
  {
    label: "Drivers, Couriers & Merchants Pass-Through",
    shareText: "73.1%",
    dollarText: "$21.93",
    annualTotalText: "$141.44B never counted as Uber GAAP revenue",
    sharePct: 73.1,
    tone: "neutral",
  },
  {
    label: "Cost of Revenue & Commercial Auto Insurance Siphon",
    shareText: "16.2%",
    dollarText: "$4.86",
    annualTotalText: "$31.34B Cost of Rev · +$4.88B/yr pulled into reserves",
    sharePct: 16.2,
    tone: "siphon",
  },
  {
    label: "Ops / R&D ($2.35) + Real GAAP Operating Profit",
    shareText: "2.9% EBIT",
    dollarText: "$0.86",
    annualTotalText: "$5.57B FY25 operating profit (10.7% of $52.02B rev)",
    sharePct: 10.7,
    tone: "profit",
    underlineDollar: true,
  },
];

const DEFAULT_ROLLFORWARD: VaultRollforwardRow[] = [
  { label: "Jan 1, 2025 Reserve Balance", value: "$9.80B", tone: "muted" },
  { label: "2025 Fare Reserve Additions", value: "+$4.88B", tone: "red" },
  { label: "Settled Claims Paid Out (2025)", value: "-$2.42B", tone: "ink" },
];

const DEFAULT_SUMMARY_STATS: SiphonSummaryStat[] = [
  { label: "SHARE OF LIABILITIES", value: "37.0%", sub: "Tops $10.52B long-term debt", accent: "red" },
  { label: "RESTRICTED CASH & BONDS", value: "$11.42B", sub: "Locked collateral backing claims", accent: "ink" },
  { label: "FY25 INTEREST EARNED", value: "+$743M", sub: "Beats $440M debt interest cost", accent: "red" },
];

/**
 * EP14 Scoped Innovation Bet: MarketplaceFloatSiphonCard.
 * Tactile split forensic exhibit pairing a 3-band $30.00 Fare / $193.5B Gross Bookings
 * receipt breakdown (73.1% pass-through, 16.2% Cost of Revenue & Insurance siphon band,
 * $0.86 real operating profit) bridged by an animated roughjs Signal Red siphon conduit
 * to the Captive Insurance Float Vault Ledger (Schedule II rollforward -> DOM-anchored
 * RedPenWrap circle on $12.46B -> $13.71B Q3 26, $11.42B restricted bonds, +$743M interest).
 * Spring-slammed rubber audit stamp sits cleanly above the top card border.
 * Zero 2D gold; supports 16:9 side-by-side and compact 9:16 stacked layouts.
 */
export const MarketplaceFloatSiphonCard: React.FC<MarketplaceFloatSiphonCardProps> = ({
  filingTag = "SEC FORM 10-K SCHEDULE II (P. 122) & Q3 2026 FORM 10-Q · UBER TECHNOLOGIES",
  pageBadge = "ITEM 8 · NOTE 1 & SCHED. II",
  headline = "HOW TRIP FARES FEED A $13.7B CAPTIVE AUTO-INSURANCE FLOAT VAULT",
  leftTitle = "PROPORTIONAL $30.00 FARE",
  leftSubtitle = "SCALED FROM $193.45B FY25 BOOKINGS",
  fareHeaderAmount = "$30.00",
  bands = DEFAULT_BANDS,
  bridgeTopLabel = "2–5 YR LAG",
  bridgeBottomLabel = "+$4.88B/YR",
  rightTitle = "CAPTIVE INSURANCE VAULT",
  rightSubtitle = "SHORT + LONG-TERM RESERVES",
  rollforwardRows = DEFAULT_ROLLFORWARD,
  vaultHeroLabel = "FY25 AUDITED RESERVE POOL",
  vaultHeroValue = "$12.46B",
  vaultNextTag = "→ $13.71B IN Q3 '26",
  vaultLiabilityNote = "$3.39B Short-Term + $9.08B Long-Term · 37.0% of All Liabilities",
  stampLabel = "FLOAT > DEBT",
  summaryStats = DEFAULT_SUMMARY_STATS,
  footerCaption = "Riders pay today; contested auto claims settle 2–5 years later — adding +$7.71B to Uber operating cash flow (FY23–FY25).",
  compactFooterLeft = "RESTRICTED CASH & BONDS: $11.42B",
  compactFooterRight = "+$743M INTEREST INCOME",
  startFrame = -24,
  stampFrame = 28,
  width,
  compact = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const lf = Math.max(0, frame - startFrame);

  const cardP = spring({ frame: lf, fps, config: { damping: 16, stiffness: 205, mass: 0.78 } });
  const conduitP = interpolate(lf, [8, 28], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const stampP = spring({
    frame: Math.max(0, lf - stampFrame),
    fps,
    config: { damping: 11, stiffness: 270, mass: 0.7 },
  });
  const stampVisible = lf >= stampFrame - 2;
  const driftY = Math.sin(frame * 0.04) * 2.0;

  const siphonPaths = useMemo(() => {
    const gen = rough.generator();
    const shapes = compact
      ? [
          ...gen.toPaths(gen.line(64, 4, 64, 44, { roughness: 1.4, bowing: 0.85, seed: 411 })),
          ...gen.toPaths(gen.line(51, 31, 64, 46, { roughness: 1.2, seed: 412 })),
          ...gen.toPaths(gen.line(77, 31, 64, 46, { roughness: 1.2, seed: 413 })),
        ]
      : [
          ...gen.toPaths(gen.curve([[6, 36], [48, 16], [86, 44], [122, 30]], { roughness: 1.35, seed: 421 })),
          ...gen.toPaths(gen.line(104, 18, 124, 30, { roughness: 1.2, seed: 422 })),
          ...gen.toPaths(gen.line(106, 44, 124, 30, { roughness: 1.2, seed: 423 })),
        ];
    return shapes.map((p) => p.d);
  }, [compact]);

  const cardWidth = width ?? (compact ? 832 : 1580);

  if (compact) {
    return (
      <div
        style={{
          position: "relative",
          width: cardWidth,
          backgroundColor: NBE_COLORS.receipt,
          border: `3.5px solid ${NBE_COLORS.ink}`,
          borderTop: `10px solid ${NBE_COLORS.red}`,
          padding: "22px 24px 18px 24px",
          boxShadow: "0 22px 44px rgba(17,17,17,0.22)",
          transform: `translateY(${(((1 - cardP) * 22) + driftY).toFixed(1)}px)`,
          opacity: Math.min(1, cardP * 1.5),
          boxSizing: "border-box",
        }}
      >
        {/* Spring-slammed rubber audit stamp cleanly ABOVE top card border */}
        {stampVisible && (
          <div
            style={{
              position: "absolute",
              top: -42,
              right: 22,
              padding: "6px 16px",
              border: `3.5px solid ${NBE_COLORS.red}`,
              backgroundColor: "rgba(253,253,251,0.98)",
              transform: `rotate(-3.0deg) scale(${(1.22 - stampP * 0.22).toFixed(3)})`,
              opacity: Math.min(1, stampP * 1.6),
              boxShadow: "0 8px 18px rgba(215,38,30,0.18)",
              zIndex: 25,
            }}
          >
            <span
              style={{
                fontFamily: NBE_FONTS.condensed,
                fontSize: 22,
                fontWeight: 700,
                letterSpacing: 1.5,
                color: NBE_COLORS.red,
                whiteSpace: "nowrap",
              }}
            >
              {stampLabel}
            </span>
          </div>
        )}

        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: `2px dashed ${NBE_COLORS.ruleStrong}`,
            paddingBottom: 10,
            marginBottom: 14,
            gap: 10,
          }}
        >
          <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 12, fontWeight: 800, letterSpacing: 1.2, color: NBE_COLORS.muted }}>
            SEC 10-K SCHED. II · UBER FLOAT
          </span>
          <span
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: 12,
              fontWeight: 800,
              color: "#FFFFFF",
              backgroundColor: NBE_COLORS.ink,
              padding: "4px 10px",
              whiteSpace: "nowrap",
            }}
          >
            {fareHeaderAmount} FARE
          </span>
        </div>

        {/* Top Panel: 3-Band Fare Receipt */}
        <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
          {bands.map((b) => {
            const isSiphon = b.tone === "siphon";
            const isProfit = b.tone === "profit";
            return (
              <div
                key={b.label}
                style={{
                  backgroundColor: isSiphon ? "rgba(215,38,30,0.08)" : isProfit ? "rgba(17,17,17,0.05)" : "#F4F2EC",
                  border: isSiphon ? `2.5px dashed ${NBE_COLORS.red}` : `2px solid ${NBE_COLORS.ink}`,
                  padding: "10px 14px",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 10 }}>
                  <span
                    style={{
                      fontFamily: NBE_FONTS.body,
                      fontSize: 17,
                      fontWeight: 700,
                      color: isSiphon ? NBE_COLORS.red : NBE_COLORS.ink,
                    }}
                  >
                    {b.label}
                  </span>
                  <span
                    style={{
                      fontFamily: NBE_FONTS.condensed,
                      fontSize: 32,
                      fontWeight: 700,
                      color: isSiphon ? NBE_COLORS.red : NBE_COLORS.ink,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {b.dollarText} ({b.shareText})
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Vertical Siphon Conduit */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 14, margin: "8px 0" }}>
          <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 12, fontWeight: 800, color: NBE_COLORS.red }}>
            {bridgeTopLabel}
          </span>
          <svg width={128} height={50} style={{ opacity: conduitP }}>
            {siphonPaths.map((d, idx) => (
              <path key={idx} d={d} fill="none" stroke={NBE_COLORS.red} strokeWidth={3.2} strokeLinecap="round" />
            ))}
          </svg>
          <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 12, fontWeight: 800, color: NBE_COLORS.ink }}>
            {bridgeBottomLabel}
          </span>
        </div>

        {/* Bottom Panel: Captive Vault Hero */}
        <div
          style={{
            backgroundColor: "#FFFFFF",
            border: `3px solid ${NBE_COLORS.ink}`,
            padding: "16px 20px 18px 20px",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
            <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, letterSpacing: 1.4, color: NBE_COLORS.muted }}>
              {vaultHeroLabel}
            </span>
            <span
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: 13,
                fontWeight: 800,
                color: "#FFFFFF",
                backgroundColor: NBE_COLORS.red,
                padding: "3px 10px",
              }}
            >
              {vaultNextTag}
            </span>
          </div>
          <div
            style={{
              fontFamily: NBE_FONTS.condensed,
              fontSize: 72,
              fontWeight: 700,
              color: NBE_COLORS.red,
              lineHeight: 0.96,
              paddingTop: 10,
              paddingLeft: 16,
              marginBottom: 42,
            }}
          >
            <RedPenWrap mode="circle" startFrame={startFrame + 16} padX={18} padY={11} color={NBE_COLORS.red}>
              <span>{vaultHeroValue}</span>
            </RedPenWrap>
          </div>
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 700, color: NBE_COLORS.ink }}>
            {vaultLiabilityNote}
          </div>
        </div>

        {/* Compact Footer */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: 12,
            paddingTop: 10,
            borderTop: `1.5px solid ${NBE_COLORS.rule}`,
            fontFamily: NBE_FONTS.mono,
            fontSize: 12,
            fontWeight: 800,
          }}
        >
          <span style={{ color: NBE_COLORS.ink }}>{compactFooterLeft}</span>
          <span style={{ color: NBE_COLORS.red }}>{compactFooterRight}</span>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        position: "relative",
        width: cardWidth,
        backgroundColor: NBE_COLORS.receipt,
        border: `3.5px solid ${NBE_COLORS.ink}`,
        borderTop: `12px solid ${NBE_COLORS.red}`,
        padding: "24px 32px 22px 32px",
        boxShadow: "0 26px 54px rgba(17,17,17,0.20)",
        transform: `translateY(${(((1 - cardP) * 24) + driftY).toFixed(1)}px)`,
        opacity: Math.min(1, cardP * 1.5),
        boxSizing: "border-box",
      }}
    >
      {/* Spring-slammed rubber audit stamp cleanly ABOVE top card border (zero collision with pageBadge) */}
      {stampVisible && (
        <div
          style={{
            position: "absolute",
            top: -46,
            right: 28,
            padding: "7px 20px",
            border: `4px solid ${NBE_COLORS.red}`,
            backgroundColor: "rgba(253,253,251,0.98)",
            transform: `rotate(-2.8deg) scale(${(1.24 - stampP * 0.24).toFixed(3)})`,
            opacity: Math.min(1, stampP * 1.65),
            boxShadow: "0 10px 22px rgba(215,38,30,0.20)",
            zIndex: 30,
          }}
        >
          <span
            style={{
              fontFamily: NBE_FONTS.condensed,
              fontSize: 26,
              fontWeight: 700,
              letterSpacing: 1.8,
              color: NBE_COLORS.red,
              whiteSpace: "nowrap",
            }}
          >
            {stampLabel}
          </span>
        </div>
      )}

      {/* Top Filing Strip */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: `2px dashed ${NBE_COLORS.ruleStrong}`,
          paddingBottom: 10,
          marginBottom: 12,
        }}
      >
        <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, letterSpacing: 1.6, color: NBE_COLORS.muted }}>
          {filingTag}
        </span>
        <span
          style={{
            fontFamily: NBE_FONTS.mono,
            fontSize: 13,
            fontWeight: 800,
            letterSpacing: 1.4,
            color: "#FFFFFF",
            backgroundColor: NBE_COLORS.ink,
            padding: "4px 12px",
          }}
        >
          {pageBadge}
        </span>
      </div>

      {/* Exhibit Headline */}
      <div
        style={{
          fontFamily: NBE_FONTS.condensed,
          fontSize: 34,
          fontWeight: 700,
          letterSpacing: 0.4,
          color: NBE_COLORS.ink,
          marginBottom: 18,
        }}
      >
        {headline}
      </div>

      {/* Main Two-Panel Split + Siphon Conduit Bridge */}
      <div style={{ display: "flex", alignItems: "stretch", justifyContent: "space-between", gap: 14 }}>
        {/* Left Panel: 3-Band Fare Receipt Breakdown */}
        <div
          style={{
            flex: 1.05,
            backgroundColor: "#FFFFFF",
            border: `2.5px solid ${NBE_COLORS.ink}`,
            padding: "18px 22px 18px 22px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "baseline",
              borderBottom: `2px solid ${NBE_COLORS.ink}`,
              paddingBottom: 10,
              marginBottom: 14,
            }}
          >
            <div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 26, fontWeight: 700, color: NBE_COLORS.ink }}>
                {leftTitle}
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 12, fontWeight: 700, color: NBE_COLORS.muted, letterSpacing: 1.1 }}>
                {leftSubtitle}
              </div>
            </div>
            <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 44, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 0.95 }}>
              {fareHeaderAmount}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {bands.map((b) => {
              const isSiphon = b.tone === "siphon";
              const isProfit = b.tone === "profit";
              const barFill = isSiphon ? NBE_COLORS.red : isProfit ? NBE_COLORS.ink : "#B8B5AC";
              return (
                <div
                  key={b.label}
                  style={{
                    backgroundColor: isSiphon ? "rgba(215,38,30,0.07)" : isProfit ? "rgba(17,17,17,0.04)" : "#F6F4EE",
                    border: isSiphon ? `2.5px dashed ${NBE_COLORS.red}` : `2px solid ${NBE_COLORS.ruleStrong}`,
                    padding: "11px 15px 12px 15px",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12 }}>
                    <span
                      style={{
                        fontFamily: NBE_FONTS.body,
                        fontSize: 18,
                        fontWeight: 700,
                        color: isSiphon ? NBE_COLORS.red : NBE_COLORS.ink,
                      }}
                    >
                      {b.label}
                    </span>
                    <div style={{ display: "flex", alignItems: "baseline", gap: 10, whiteSpace: "nowrap" }}>
                      <span
                        style={{
                          fontFamily: NBE_FONTS.mono,
                          fontSize: 14,
                          fontWeight: 800,
                          color: isSiphon ? "#FFFFFF" : NBE_COLORS.ink,
                          backgroundColor: isSiphon ? NBE_COLORS.red : "rgba(17,17,17,0.08)",
                          padding: "2px 8px",
                        }}
                      >
                        {b.shareText}
                      </span>
                      <span
                        style={{
                          fontFamily: NBE_FONTS.condensed,
                          fontSize: 34,
                          fontWeight: 700,
                          color: isSiphon ? NBE_COLORS.red : NBE_COLORS.ink,
                          lineHeight: 1.0,
                        }}
                      >
                        {b.underlineDollar ? (
                          <RedPenWrap mode="underline" startFrame={startFrame + 14} padX={6} padY={9} color={NBE_COLORS.red}>
                            <span style={{ display: "inline-block", paddingBottom: 4 }}>{b.dollarText}</span>
                          </RedPenWrap>
                        ) : (
                          b.dollarText
                        )}
                      </span>
                    </div>
                  </div>
                  {/* Proportional Horizontal Meter */}
                  <div style={{ width: "100%", height: 9, backgroundColor: "rgba(17,17,17,0.10)", marginTop: 8, marginBottom: 6 }}>
                    <div
                      style={{
                        width: `${Math.max(5, Math.min(100, b.sharePct * conduitP))}%`,
                        height: "100%",
                        backgroundColor: barFill,
                      }}
                    />
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 12.5, fontWeight: 600, color: NBE_COLORS.muted }}>
                    {b.annualTotalText}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Center Siphon Conduit Bridge */}
        <div
          style={{
            width: 132,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            flexShrink: 0,
          }}
        >
          <div
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: 1.2,
              color: "#FFFFFF",
              backgroundColor: NBE_COLORS.red,
              padding: "4px 10px",
              whiteSpace: "nowrap",
            }}
          >
            {bridgeTopLabel}
          </div>
          <svg width={130} height={64} style={{ opacity: conduitP, overflow: "visible" }}>
            {siphonPaths.map((d, idx) => (
              <path key={idx} d={d} fill="none" stroke={NBE_COLORS.red} strokeWidth={3.6} strokeLinecap="round" />
            ))}
          </svg>
          <div
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: 13,
              fontWeight: 800,
              color: NBE_COLORS.ink,
              border: `2px solid ${NBE_COLORS.ink}`,
              backgroundColor: "#FFFFFF",
              padding: "4px 9px",
              whiteSpace: "nowrap",
            }}
          >
            {bridgeBottomLabel}
          </div>
        </div>

        {/* Right Panel: Captive Insurance Float Vault Ledger */}
        <div
          style={{
            flex: 1.0,
            backgroundColor: "#FFFFFF",
            border: `3px solid ${NBE_COLORS.ink}`,
            padding: "18px 24px 18px 24px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "baseline",
              borderBottom: `2px solid ${NBE_COLORS.ink}`,
              paddingBottom: 10,
              marginBottom: 12,
            }}
          >
            <div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 26, fontWeight: 700, color: NBE_COLORS.red }}>
                {rightTitle}
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 12, fontWeight: 700, color: NBE_COLORS.muted, letterSpacing: 1.1 }}>
                {rightSubtitle}
              </div>
            </div>
            <span
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: 12,
                fontWeight: 800,
                color: "#FFFFFF",
                backgroundColor: NBE_COLORS.red,
                padding: "4px 10px",
              }}
            >
              {vaultNextTag}
            </span>
          </div>

          {/* Schedule II Rollforward Rows */}
          <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 14 }}>
            {rollforwardRows.map((r) => (
              <div
                key={r.label}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  borderBottom: `1.5px dashed ${NBE_COLORS.rule}`,
                  paddingBottom: 6,
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 16,
                  fontWeight: 700,
                  color: r.tone === "red" ? NBE_COLORS.red : r.tone === "muted" ? NBE_COLORS.muted : NBE_COLORS.ink,
                }}
              >
                <span>{r.label}</span>
                <span>{r.value}</span>
              </div>
            ))}
          </div>

          {/* Hero Vault Reserve Balance with Generous RedPenWrap Circle Clearance */}
          <div
            style={{
              backgroundColor: "rgba(215,38,30,0.05)",
              border: `2px solid ${NBE_COLORS.red}`,
              padding: "14px 20px 16px 20px",
            }}
          >
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 12, fontWeight: 800, letterSpacing: 1.4, color: NBE_COLORS.muted, marginBottom: 28 }}>
              {vaultHeroLabel}
            </div>
            <div
              style={{
                fontFamily: NBE_FONTS.condensed,
                fontSize: 78,
                fontWeight: 700,
                color: NBE_COLORS.red,
                lineHeight: 0.94,
                paddingTop: 8,
                paddingLeft: 18,
                marginBottom: 44,
              }}
            >
              <RedPenWrap mode="circle" startFrame={startFrame + 18} padX={18} padY={12} color={NBE_COLORS.red}>
                <span>{vaultHeroValue}</span>
              </RedPenWrap>
            </div>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13.5, fontWeight: 700, color: NBE_COLORS.ink }}>
              {vaultLiabilityNote}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 3-Column Asset & Interest Yield Strip */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 14,
          marginTop: 16,
        }}
      >
        {summaryStats.map((st) => {
          const isRed = st.accent === "red";
          const isInk = st.accent === "ink";
          return (
            <div
              key={st.label}
              style={{
                backgroundColor: isInk ? NBE_COLORS.ink : isRed ? "rgba(215,38,30,0.07)" : "#F4F2EC",
                border: `2px solid ${isRed ? NBE_COLORS.red : NBE_COLORS.ink}`,
                padding: "10px 16px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 12,
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 11.5,
                    fontWeight: 800,
                    letterSpacing: 1.3,
                    color: isInk ? "rgba(255,255,255,0.78)" : NBE_COLORS.muted,
                  }}
                >
                  {st.label}
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.body,
                    fontSize: 13.5,
                    fontWeight: 600,
                    color: isInk ? "#FFFFFF" : NBE_COLORS.inkSoft,
                    marginTop: 2,
                  }}
                >
                  {st.sub}
                </div>
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 36,
                  fontWeight: 700,
                  color: isInk ? "#FFFFFF" : isRed ? NBE_COLORS.red : NBE_COLORS.ink,
                  whiteSpace: "nowrap",
                }}
              >
                {st.value}
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer Note */}
      <div
        style={{
          marginTop: 12,
          paddingTop: 10,
          borderTop: `1.5px solid ${NBE_COLORS.rule}`,
          fontFamily: NBE_FONTS.mono,
          fontSize: 12.5,
          fontWeight: 700,
          color: NBE_COLORS.muted,
        }}
      >
        {footerCaption}
      </div>
    </div>
  );
};
