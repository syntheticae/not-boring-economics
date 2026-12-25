import React, { useMemo } from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import rough from "roughjs";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { RedPenWrap } from "../../../components/nbe/RedPen";

export interface SplitLedgerRow {
  label: string;
  value: string;
  accent?: boolean;
}

export interface FranchiseFeeSplitCardProps {
  filingTag?: string;
  folioHeader?: string;
  folioPrice?: string;
  folioSub?: string;
  folioLines?: Array<{ label: string; value: string }>;
  franchisorTitle?: string;
  franchisorBadge?: string;
  franchisorHeadline?: string;
  franchisorRows?: SplitLedgerRow[];
  ownerTitle?: string;
  ownerBadge?: string;
  ownerHeadline?: string;
  ownerRows?: SplitLedgerRow[];
  stampLabel?: string;
  footerCaption?: string;
  startFrame?: number;
  stampFrame?: number;
  width?: number;
  compact?: boolean;
}

const DEFAULT_FOLIO_LINES = [
  { label: "Room Rate (U.S./CAN ADR)", value: "$190.33" },
  { label: "Occupancy Avg (FY25)", value: "69.5%" },
  { label: "System RevPAR", value: "$132.35" },
];

const DEFAULT_FRANCHISOR_ROWS: SplitLedgerRow[] = [
  { label: "Franchise & Mgmt Fees", value: "$5.44B", accent: true },
  { label: "Building Mortgage / CapEx", value: "$0", accent: true },
  { label: "Ex-Reimb. Op Margin", value: "59.3%", accent: true },
];

const DEFAULT_OWNER_ROWS: SplitLedgerRow[] = [
  { label: "Physical Real Estate (HST)", value: "$10.64B" },
  { label: "Annual Renovation CapEx", value: "$644M" },
  { label: "Landlord Op Margin", value: "14.0%" },
];

/**
 * EP11 Scoped Innovation Bet: FranchiseFeeSplitCard.
 * Tactile hotel keycard folio sleeve bridged by an animated roughjs Signal Red split fork
 * to dual asymmetric Brand Franchisor vs. Asset-Heavy Owner ledgers, finishing with a
 * spring-slammed rubber audit stamp. Zero 2D gold; supports 16:9 and compact 9:16 layouts.
 */
export const FranchiseFeeSplitCard: React.FC<FranchiseFeeSplitCardProps> = ({
  filingTag = "SEC FORM 10-K · MAR vs. HST · FY2025",
  folioHeader = "GUEST FOLIO · ONE NIGHT",
  folioPrice = "$190.33",
  folioSub = "Paid at the front desk",
  folioLines = DEFAULT_FOLIO_LINES,
  franchisorTitle = "BRAND FRANCHISOR (MARRIOTT)",
  franchisorBadge = "FIRST CUT OFF TOP",
  franchisorHeadline = "59.3%",
  franchisorRows = DEFAULT_FRANCHISOR_ROWS,
  ownerTitle = "BUILDING OWNER (HOST HOTELS)",
  ownerBadge = "PAYS ALL WALLS & DEBT",
  ownerHeadline = "14.0%",
  ownerRows = DEFAULT_OWNER_ROWS,
  stampLabel = "ASSET-LIGHT TOLL",
  footerCaption = "Same hotel lobby, two totally different businesses: fee tollbooth vs. concrete real estate.",
  startFrame = 0,
  stampFrame = 34,
  width,
  compact = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const lf = Math.max(0, frame - startFrame);

  const folioP = spring({ frame: lf, fps, config: { damping: 16, stiffness: 200, mass: 0.78 } });
  const topCardP = spring({ frame: Math.max(0, lf - 10), fps, config: { damping: 15, stiffness: 210, mass: 0.78 } });
  const botCardP = spring({ frame: Math.max(0, lf - 16), fps, config: { damping: 15, stiffness: 210, mass: 0.78 } });
  const forkP = interpolate(lf, [10, 30], [0, 1], {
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
  const driftY = Math.sin(lf * 0.04) * 2.0;

  const forkPaths = useMemo(() => {
    const gen = rough.generator();
    if (compact) {
      const stem = gen.line(390, 2, 390, 26, { roughness: 1.4, seed: 71 });
      const leftBranch = gen.line(390, 26, 200, 56, { roughness: 1.5, bowing: 1.1, seed: 72 });
      const rightBranch = gen.line(390, 26, 580, 56, { roughness: 1.5, bowing: 1.1, seed: 73 });
      return [
        ...gen.toPaths(stem).map((p) => ({ d: p.d, isRed: true })),
        ...gen.toPaths(leftBranch).map((p) => ({ d: p.d, isRed: true })),
        ...gen.toPaths(rightBranch).map((p) => ({ d: p.d, isRed: false })),
      ];
    }
    const stem = gen.line(6, 250, 74, 250, { roughness: 1.4, seed: 71 });
    const upper = gen.line(74, 250, 184, 126, { roughness: 1.5, bowing: 1.2, seed: 72 });
    const upperTip1 = gen.line(166, 122, 186, 126, { roughness: 1.2, seed: 74 });
    const upperTip2 = gen.line(174, 144, 186, 126, { roughness: 1.2, seed: 75 });
    const lower = gen.line(74, 250, 184, 378, { roughness: 1.5, bowing: 1.2, seed: 73 });
    const lowerTip1 = gen.line(166, 382, 186, 378, { roughness: 1.2, seed: 76 });
    const lowerTip2 = gen.line(174, 360, 186, 378, { roughness: 1.2, seed: 77 });
    return [
      ...gen.toPaths(stem).map((p) => ({ d: p.d, isRed: true })),
      ...gen.toPaths(upper).map((p) => ({ d: p.d, isRed: true })),
      ...gen.toPaths(upperTip1).map((p) => ({ d: p.d, isRed: true })),
      ...gen.toPaths(upperTip2).map((p) => ({ d: p.d, isRed: true })),
      ...gen.toPaths(lower).map((p) => ({ d: p.d, isRed: false })),
      ...gen.toPaths(lowerTip1).map((p) => ({ d: p.d, isRed: false })),
      ...gen.toPaths(lowerTip2).map((p) => ({ d: p.d, isRed: false })),
    ];
  }, [compact]);

  const totalW = width ?? (compact ? 940 : 1640);

  if (compact) {
    return (
      <div
        style={{
          width: totalW,
          position: "relative",
          transform: `translateY(${driftY.toFixed(1)}px)`,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 14,
          }}
        >
          <span
            style={{
              backgroundColor: NBE_COLORS.ink,
              color: "#FFFFFF",
              fontFamily: NBE_FONTS.mono,
              fontSize: 15,
              fontWeight: 800,
              letterSpacing: 1.6,
              padding: "6px 14px",
            }}
          >
            {filingTag}
          </span>
        </div>

        {/* Top Keycard Folio Sleeve */}
        <div
          style={{
            position: "relative",
            backgroundColor: NBE_COLORS.receipt,
            border: `3px solid ${NBE_COLORS.ink}`,
            borderTop: `10px solid ${NBE_COLORS.ink}`,
            padding: "18px 26px",
            boxShadow: "0 16px 34px rgba(17,17,17,0.14)",
            transform: `translateY(${((1 - folioP) * 20).toFixed(1)}px)`,
            opacity: Math.min(1, folioP * 1.5),
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 20,
          }}
        >
          <div>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, letterSpacing: 1.6, color: NBE_COLORS.muted }}>
              {folioHeader}
            </div>
            <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 74, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 4 }}>
              {folioPrice}
            </div>
            <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 30, fontWeight: 700, color: NBE_COLORS.red, marginTop: 2 }}>
              {folioSub}
            </div>
          </div>
          {/* Mini Keycard Visual Notch */}
          <div
            style={{
              width: 248,
              backgroundColor: NBE_COLORS.ink,
              borderLeft: `10px solid ${NBE_COLORS.red}`,
              padding: "14px 16px",
              color: "#FFFFFF",
              boxShadow: "0 10px 20px rgba(17,17,17,0.22)",
            }}
          >
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 12, fontWeight: 800, letterSpacing: 1.4, color: "rgba(255,255,255,0.78)", whiteSpace: "nowrap" }}>
              RFID KEY · RM 412
            </div>
            <div style={{ height: 12, backgroundColor: "rgba(255,255,255,0.16)", marginTop: 10 }} />
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 700, color: "#FFFFFF", marginTop: 10, whiteSpace: "nowrap" }}>
              SPLIT AT CHECKOUT
            </div>
          </div>
        </div>

        {/* Roughjs Fork Connector */}
        <div style={{ display: "flex", justifyContent: "center", height: 62 }}>
          <svg width={780} height={62} viewBox="0 0 780 62" style={{ overflow: "visible" }}>
            <g opacity={forkP}>
              {forkPaths.map((p, idx) => (
                <path
                  key={idx}
                  d={p.d}
                  fill="none"
                  stroke={p.isRed ? NBE_COLORS.red : NBE_COLORS.ink}
                  strokeWidth={p.isRed ? 5 : 3.5}
                  strokeLinecap="round"
                />
              ))}
            </g>
          </svg>
        </div>

        {/* Dual Asymmetric Cards Side-by-Side inside 9:16 */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          {/* Franchisor Red Card */}
          <div
            style={{
              backgroundColor: NBE_COLORS.receipt,
              border: `3.5px solid ${NBE_COLORS.red}`,
              borderTop: `12px solid ${NBE_COLORS.red}`,
              padding: "18px 22px 20px 26px",
              boxShadow: "0 18px 36px rgba(17,17,17,0.16)",
              transform: `translateY(${((1 - topCardP) * 24).toFixed(1)}px)`,
              opacity: Math.min(1, topCardP * 1.5),
            }}
          >
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, letterSpacing: 1.4, color: NBE_COLORS.red }}>
              {franchisorTitle}
            </div>
            <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 58, fontWeight: 700, color: NBE_COLORS.red, lineHeight: 0.96, marginTop: 18, marginBottom: 18, paddingLeft: 14 }}>
              <RedPenWrap mode="circle" startFrame={startFrame + 8} padX={10} padY={8} color={NBE_COLORS.red}>
                <span>{franchisorHeadline}</span>
              </RedPenWrap>
            </div>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 6, paddingBottom: 8, borderBottom: `2px dashed ${NBE_COLORS.ruleStrong}` }}>
              {franchisorBadge}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 10 }}>
              {franchisorRows.map((r) => (
                <div key={r.label} style={{ display: "flex", justifyContent: "space-between", fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 700, color: r.accent ? NBE_COLORS.red : NBE_COLORS.ink }}>
                  <span>{r.label}</span>
                  <span>{r.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Owner Ink Card */}
          <div
            style={{
              backgroundColor: "#EFECE4",
              border: `3px solid ${NBE_COLORS.ink}`,
              borderTop: `12px solid ${NBE_COLORS.ink}`,
              padding: "18px 22px 20px 26px",
              boxShadow: "0 18px 36px rgba(17,17,17,0.14)",
              transform: `translateY(${((1 - botCardP) * 24).toFixed(1)}px)`,
              opacity: Math.min(1, botCardP * 1.5),
            }}
          >
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, letterSpacing: 1.4, color: NBE_COLORS.muted }}>
              {ownerTitle}
            </div>
            <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 58, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 18, marginBottom: 18 }}>
              {ownerHeadline}
            </div>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_COLORS.muted, marginTop: 6, paddingBottom: 8, borderBottom: `2px dashed ${NBE_COLORS.ruleStrong}` }}>
              {ownerBadge}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 10 }}>
              {ownerRows.map((r) => (
                <div key={r.label} style={{ display: "flex", justifyContent: "space-between", fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 700, color: NBE_COLORS.ink }}>
                  <span>{r.label}</span>
                  <span>{r.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Compact Bottom Verdict Strip */}
        <div
          style={{
            marginTop: 18,
            backgroundColor: NBE_COLORS.ink,
            borderLeft: `8px solid ${NBE_COLORS.red}`,
            padding: "12px 20px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            boxShadow: "0 12px 24px rgba(17,17,17,0.18)",
          }}
        >
          <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, letterSpacing: 1.5, color: "#FFFFFF" }}>
            4.2× WIDER MARGIN · $0 MORTGAGE
          </span>
          <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 700, color: "rgba(255,255,255,0.75)" }}>
            AUDITED 10-Ks
          </span>
        </div>

        {/* Slammed Audit Stamp — anchored cleanly in top-right header margin (zero overlap) */}
        {stampVisible && (
          <div
            style={{
              position: "absolute",
              right: 0,
              top: -8,
              backgroundColor: NBE_COLORS.red,
              color: "#FFFFFF",
              border: "3px solid #FFFFFF",
              outline: `3px solid ${NBE_COLORS.red}`,
              padding: "6px 16px",
              fontFamily: NBE_FONTS.mono,
              fontSize: 16,
              fontWeight: 900,
              letterSpacing: 2.0,
              transform: `rotate(-3deg) scale(${(1.18 - stampP * 0.18).toFixed(3)})`,
              opacity: Math.min(1, stampP * 1.5),
              boxShadow: "0 10px 22px rgba(17,17,17,0.24)",
            }}
          >
            {stampLabel}
          </div>
        )}
      </div>
    );
  }

  // ==================== 16:9 WIDE FORENSIC LEDGER LAYOUT ====================
  return (
    <div
      style={{
        width: totalW,
        position: "relative",
        transform: `translateY(${driftY.toFixed(1)}px)`,
      }}
    >
      {/* Top Archival Filing Bar */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 18,
        }}
      >
        <span
          style={{
            backgroundColor: NBE_COLORS.ink,
            color: "#FFFFFF",
            fontFamily: NBE_FONTS.mono,
            fontSize: 16,
            fontWeight: 800,
            letterSpacing: 1.8,
            padding: "8px 18px",
          }}
        >
          {filingTag}
        </span>
        <span
          style={{
            fontFamily: NBE_FONTS.hand,
            fontSize: 34,
            fontWeight: 700,
            color: NBE_COLORS.red,
          }}
        >
          {footerCaption}
        </span>
      </div>

      {/* Main 3-Column Stage: Keycard Folio (Left) → Roughjs Split Fork (Center) → Dual Ledgers (Right) */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "510px 190px 1fr",
          alignItems: "center",
        }}
      >
        {/* Left: Tactile Keycard Sleeve + Hotel Folio */}
        <div
          style={{
            position: "relative",
            paddingTop: 52,
            transform: `translateY(${((1 - folioP) * 28).toFixed(1)}px) rotate(-1.1deg)`,
            opacity: Math.min(1, folioP * 1.5),
          }}
        >
          {/* Peeking RFID Keycard behind the paper sleeve */}
          <div
            style={{
              position: "absolute",
              left: 44,
              right: 44,
              top: 0,
              height: 92,
              borderRadius: "14px 14px 0 0",
              background: `linear-gradient(125deg, #1E2126 0%, #2C3038 58%, ${NBE_COLORS.red} 58.5%, #A61B15 100%)`,
              border: `3px solid ${NBE_COLORS.ink}`,
              borderBottom: "none",
              padding: "14px 22px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              boxShadow: "0 -6px 18px rgba(17,17,17,0.14)",
            }}
          >
            <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, letterSpacing: 1.8, color: "rgba(255,255,255,0.85)" }}>
              RFID KEYCARD · NO. 10,241
            </span>
            <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, letterSpacing: 1.6, color: "#FFFFFF" }}>
              FLAG LIC.
            </span>
          </div>

          {/* Paper Folio Envelope */}
          <div
            style={{
              position: "relative",
              backgroundColor: NBE_COLORS.receipt,
              border: `3.5px solid ${NBE_COLORS.ink}`,
              borderTop: `10px solid ${NBE_COLORS.ink}`,
              padding: "28px 32px 26px 32px",
              boxShadow: "0 24px 48px rgba(17,17,17,0.18)",
            }}
          >
            {/* Thumb cutout notch at top center */}
            <div
              style={{
                position: "absolute",
                top: -2,
                left: "50%",
                transform: "translateX(-50%)",
                width: 84,
                height: 22,
                backgroundColor: NBE_COLORS.ink,
                borderRadius: "0 0 42px 42px",
              }}
            />
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, letterSpacing: 1.8, color: NBE_COLORS.muted, marginTop: 10 }}>
              {folioHeader}
            </div>
            <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 106, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 0.94, marginTop: 10 }}>
              {folioPrice}
            </div>
            <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 38, fontWeight: 700, color: NBE_COLORS.red, marginTop: 6 }}>
              {folioSub}
            </div>
            <div style={{ borderTop: `2px dashed ${NBE_COLORS.ruleStrong}`, marginTop: 18, paddingTop: 16, display: "flex", flexDirection: "column", gap: 10 }}>
              {folioLines.map((row) => (
                <div key={row.label} style={{ display: "flex", justifyContent: "space-between", fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, color: NBE_COLORS.ink }}>
                  <span style={{ color: NBE_COLORS.muted }}>{row.label}</span>
                  <span>{row.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Center: Animated Roughjs Split Fork */}
        <div style={{ position: "relative", width: 190, height: 500 }}>
          <svg width={190} height={500} viewBox="0 0 190 500" style={{ overflow: "visible" }}>
            <g opacity={forkP}>
              {forkPaths.map((p, i) => (
                <path
                  key={i}
                  d={p.d}
                  fill="none"
                  stroke={p.isRed ? NBE_COLORS.red : NBE_COLORS.ink}
                  strokeWidth={p.isRed ? 5.2 : 3.6}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ))}
            </g>
          </svg>
          <div
            style={{
              position: "absolute",
              left: 6,
              top: 210,
              backgroundColor: NBE_COLORS.paper,
              border: `2px solid ${NBE_COLORS.red}`,
              padding: "4px 10px",
              fontFamily: NBE_FONTS.mono,
              fontSize: 13,
              fontWeight: 800,
              color: NBE_COLORS.red,
              opacity: forkP,
            }}
          >
            FEE SPLIT
          </div>
        </div>

        {/* Right: Dual Asymmetric Franchisor vs. Owner Ledgers */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24, position: "relative" }}>
          {/* Top Card: Brand Franchisor (Signal Red Hero) */}
          <div
            style={{
              backgroundColor: NBE_COLORS.receipt,
              border: `3.5px solid ${NBE_COLORS.red}`,
              borderLeft: `14px solid ${NBE_COLORS.red}`,
              padding: "22px 30px 22px 28px",
              boxShadow: "0 20px 40px rgba(17,17,17,0.15)",
              transform: `translateX(${((1 - topCardP) * 36).toFixed(1)}px)`,
              opacity: Math.min(1, topCardP * 1.5),
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, letterSpacing: 1.7, color: NBE_COLORS.red }}>
                {franchisorTitle}
              </span>
              <span style={{ backgroundColor: NBE_COLORS.red, color: "#FFFFFF", fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, letterSpacing: 1.5, padding: "4px 12px" }}>
                {franchisorBadge}
              </span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "278px 1fr", gap: 32, alignItems: "center", marginTop: 14 }}>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 92, fontWeight: 700, color: NBE_COLORS.red, lineHeight: 0.94 }}>
                <RedPenWrap mode="circle" startFrame={startFrame + 16} padX={14} padY={10} color={NBE_COLORS.red}>
                  <span>{franchisorHeadline}</span>
                </RedPenWrap>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 9, borderLeft: `2px dashed ${NBE_COLORS.ruleStrong}`, paddingLeft: 26 }}>
                {franchisorRows.map((r) => (
                  <div key={r.label} style={{ display: "flex", justifyContent: "space-between", fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, color: r.accent ? NBE_COLORS.red : NBE_COLORS.ink }}>
                    <span>{r.label}</span>
                    <span>{r.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Card: Asset-Heavy Building Owner (Muted Archival Slate) */}
          <div
            style={{
              backgroundColor: "#EFECE4",
              border: `3px solid ${NBE_COLORS.ink}`,
              borderLeft: `14px solid ${NBE_COLORS.ink}`,
              padding: "22px 30px 22px 28px",
              boxShadow: "0 18px 36px rgba(17,17,17,0.12)",
              transform: `translateX(${((1 - botCardP) * 36).toFixed(1)}px)`,
              opacity: Math.min(1, botCardP * 1.5),
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, letterSpacing: 1.7, color: NBE_COLORS.ink }}>
                {ownerTitle}
              </span>
              <span style={{ backgroundColor: NBE_COLORS.ink, color: "#FFFFFF", fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, letterSpacing: 1.5, padding: "4px 12px" }}>
                {ownerBadge}
              </span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "278px 1fr", gap: 32, alignItems: "center", marginTop: 14 }}>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 92, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 0.94 }}>
                {ownerHeadline}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 9, borderLeft: `2px dashed ${NBE_COLORS.ruleStrong}`, paddingLeft: 26 }}>
                {ownerRows.map((r) => (
                  <div key={r.label} style={{ display: "flex", justifyContent: "space-between", fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, color: NBE_COLORS.ink }}>
                    <span>{r.label}</span>
                    <span>{r.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Spring-slammed Signal Red Audit Stamp — anchored cleanly above Marriott Franchisor box (zero overlap) */}
          {stampVisible && (
            <div
              style={{
                position: "absolute",
                right: 16,
                top: -54,
                backgroundColor: NBE_COLORS.red,
                color: "#FFFFFF",
                border: "4px solid #FFFFFF",
                outline: `3.5px solid ${NBE_COLORS.red}`,
                padding: "9px 22px",
                fontFamily: NBE_FONTS.mono,
                fontSize: 21,
                fontWeight: 900,
                letterSpacing: 2.4,
                transform: `rotate(-2.8deg) scale(${(1.24 - stampP * 0.24).toFixed(3)})`,
                opacity: Math.min(1, stampP * 1.5),
                boxShadow: "0 14px 28px rgba(17,17,17,0.26)",
                zIndex: 25,
              }}
            >
              {stampLabel}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
