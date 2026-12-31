import React, { useMemo } from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import rough from "roughjs";
import { NBE_COLORS, NBE_FONTS } from "../../design/tokens";
import { RedPenWrap } from "./RedPen";

export interface DoctrineAuditRow {
  label: string;
  value: string;
  tone?: "ink" | "muted" | "red" | "strike";
  highlight?: boolean;
}

export interface DoctrineAuditDossierProps {
  dossierTag?: string;
  treatiseRef?: string;
  treatiseBadge?: string;
  treatiseTitle?: string;
  quoteLead?: string;
  quoteEmphasis?: string;
  quoteTail?: string;
  treatiseNote?: string;
  bridgeLabel?: string;
  filingRef?: string;
  filingBadge?: string;
  filingTitle?: string;
  filingRows?: DoctrineAuditRow[];
  bottomMetricLabel?: string;
  bottomMetricValue?: string;
  verdictLabel?: string;
  verdictTone?: "red" | "ink";
  footerCaption?: string;
  startFrame?: number;
  stampFrame?: number;
  compact?: boolean;
}

const DEFAULT_FILING_ROWS: DoctrineAuditRow[] = [
  { label: "3P Seller Services (FY25)", value: "$172.2B", tone: "red", highlight: true },
  { label: "Advertising Services", value: "$68.6B", tone: "red" },
  { label: "1P Competing Store", value: "$269.3B", tone: "ink", highlight: true },
  { label: "3P Share of Paid Units", value: "61%", tone: "muted" },
];

/**
 * EP09 Scoped Innovation Bet: DoctrineAuditDossier.
 * Archival split forensic exhibit pairing an annotated treatise leaf (verbatim quote with
 * animated roughjs Signal Red margin bracket & underline) against a modern empirical or SEC
 * audit sheet bridged by a hand-drawn red-ink transfer line and spring-slammed verdict stamp.
 * Zero 2D gold; DOM-anchored RedPenWrap; supports 16:9 side-by-side and compact 9:16 vertical stack.
 */
export const DoctrineAuditDossier: React.FC<DoctrineAuditDossierProps> = ({
  dossierTag = "DOCTRINE VS. FILING · 1776 WEALTH OF NATIONS × AMZN FY2025 FORM 10-K",
  treatiseRef = "BOOK V · CHAPTER II · 1776",
  treatiseBadge = "1776",
  treatiseTitle = "THE WEALTH OF NATIONS",
  quoteLead = "No two characters seem more inconsistent than those of ",
  quoteEmphasis = "trader and sovereign.",
  quoteTail = " As sovereign, your duty is open trade; as merchant, your incentive is the direct opposite.",
  treatiseNote = "Adam Smith's East India Company test: never let the rule-maker compete inside the market.",
  bridgeLabel = "AUDIT TEST",
  filingRef = "SEC FORM 10-K · FY2025",
  filingBadge = "10-K",
  filingTitle = "AMAZON MARKETPLACE",
  filingRows = DEFAULT_FILING_ROWS,
  bottomMetricLabel = "SELLER FEES + ADS",
  bottomMetricValue = "$240.8B",
  verdictLabel = "SPLIT THE TOLL",
  verdictTone = "red",
  footerCaption = "Umpire and player share one roof: $240.8B in merchant tolls alongside a $269.3B house store.",
  startFrame = 0,
  stampFrame = 36,
  compact = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const lf = Math.max(0, frame - startFrame);

  const leftP = spring({ frame: lf, fps, config: { damping: 16, stiffness: 200, mass: 0.8 } });
  const rightP = spring({ frame: Math.max(0, lf - 10), fps, config: { damping: 16, stiffness: 200, mass: 0.8 } });
  const linkP = interpolate(lf, [14, 32], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const stampP = spring({
    frame: Math.max(0, frame - stampFrame),
    fps,
    config: { damping: 11, stiffness: 270, mass: 0.72 },
  });
  const stampVisible = frame >= stampFrame - 2;
  const driftY = Math.sin(lf * 0.036) * 2.0;

  const { bracketPaths, arrowPaths } = useMemo(() => {
    const gen = rough.generator();
    const bTop = gen.line(18, 6, 4, 6, { roughness: 1.4, seed: 11 });
    const bMid = gen.line(5, 6, 5, compact ? 112 : 162, { roughness: 1.5, bowing: 1.1, seed: 12 });
    const bBot = gen.line(4, compact ? 112 : 162, 18, compact ? 112 : 162, { roughness: 1.4, seed: 13 });
    const shaft = compact
      ? gen.line(44, 4, 44, 52, { roughness: 1.6, bowing: 1.1, seed: 21 })
      : gen.line(8, 36, 122, 36, { roughness: 1.6, bowing: 1.1, seed: 21 });
    const h1 = compact
      ? gen.line(29, 36, 44, 52, { roughness: 1.4, seed: 22 })
      : gen.line(102, 20, 124, 36, { roughness: 1.4, seed: 22 });
    const h2 = compact
      ? gen.line(59, 36, 44, 52, { roughness: 1.4, seed: 23 })
      : gen.line(102, 52, 124, 36, { roughness: 1.4, seed: 23 });
    return {
      bracketPaths: [
        ...gen.toPaths(bTop).map((p) => p.d),
        ...gen.toPaths(bMid).map((p) => p.d),
        ...gen.toPaths(bBot).map((p) => p.d),
      ],
      arrowPaths: [
        ...gen.toPaths(shaft).map((p) => p.d),
        ...gen.toPaths(h1).map((p) => p.d),
        ...gen.toPaths(h2).map((p) => p.d),
      ],
    };
  }, [compact]);

  const cardW = compact ? 748 : 704;
  const stampColor = verdictTone === "red" ? NBE_COLORS.red : NBE_COLORS.ink;

  return (
    <div
      style={{
        position: "relative",
        width: compact ? 780 : 1624,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        transform: `translateY(${driftY.toFixed(1)}px)`,
      }}
    >
      {/* Top Archival Exhibit Ribbon */}
      <div
        style={{
          alignSelf: "flex-start",
          marginLeft: compact ? 16 : 36,
          marginBottom: compact ? 14 : 22,
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          backgroundColor: NBE_COLORS.ink,
          color: "#FFFFFF",
          padding: compact ? "7px 14px" : "8px 18px",
          borderLeft: `6px solid ${NBE_COLORS.red}`,
          fontFamily: NBE_FONTS.mono,
          fontSize: compact ? 12 : 14,
          fontWeight: 700,
          letterSpacing: 1.25,
        }}
      >
        <span>{dossierTag}</span>
      </div>

      {/* Main Split Dossier: 1776 Book Leaf -> Bridge -> Modern 10-K Ledger */}
      <div
        style={{
          position: "relative",
          width: "100%",
          display: "flex",
          flexDirection: compact ? "column" : "row",
          alignItems: "center",
          justifyContent: "center",
          gap: compact ? 8 : 14,
        }}
      >
        {/* LEFT LEAF: 1776 ARCHIVAL TREATISE */}
        <div
          style={{
            position: "relative",
            width: cardW,
            backgroundColor: "#F5F1E6",
            border: `3px solid ${NBE_COLORS.ink}`,
            borderLeft: `12px solid ${NBE_COLORS.ink}`,
            boxShadow: "0 20px 40px rgba(17,17,17,0.14), inset 0 0 0 1px rgba(17,17,17,0.08)",
            padding: compact ? "16px 22px 16px 24px" : "24px 30px 26px 32px",
            transform: `translateY(${((1 - leftP) * 28).toFixed(1)}px) scale(${(0.95 + leftP * 0.05).toFixed(3)})`,
            opacity: Math.min(1, leftP * 1.45),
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
              borderBottom: "2px solid rgba(17,17,17,0.22)",
              paddingBottom: compact ? 8 : 12,
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: compact ? 12 : 13,
                  fontWeight: 800,
                  letterSpacing: 1.6,
                  color: NBE_COLORS.red,
                }}
              >
                01 · {treatiseRef}
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.serif,
                  fontSize: compact ? 27 : 33,
                  fontWeight: 800,
                  color: NBE_COLORS.ink,
                  marginTop: 2,
                }}
              >
                {treatiseTitle}
              </div>
            </div>
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: 13,
                fontWeight: 800,
                color: NBE_COLORS.ink,
                border: `1.5px solid ${NBE_COLORS.ink}`,
                padding: "3px 10px",
              }}
            >
              {treatiseBadge}
            </div>
          </div>

          {/* Annotated Quote Block w/ Roughjs Red Margin Bracket */}
          <div
            style={{
              position: "relative",
              display: "flex",
              alignItems: "flex-start",
              gap: 14,
              margin: compact ? "12px 0" : "20px 0",
            }}
          >
            <svg
              width={24}
              height={compact ? 118 : 170}
              viewBox={`0 0 24 ${compact ? 118 : 170}`}
              style={{
                flexShrink: 0,
                overflow: "visible",
                clipPath: linkP < 0.999 ? `inset(0 0 ${((1 - linkP) * 100).toFixed(1)}% 0)` : undefined,
              }}
            >
              {bracketPaths.map((d, i) => (
                <path
                  key={i}
                  d={d}
                  fill="none"
                  stroke={NBE_COLORS.red}
                  strokeWidth={4.2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ))}
            </svg>
            <div
              style={{
                fontFamily: NBE_FONTS.serif,
                fontSize: compact ? 27 : 26,
                fontStyle: "italic",
                fontWeight: 600,
                lineHeight: 1.5,
                color: NBE_COLORS.ink,
              }}
            >
              “{quoteLead}
              <RedPenWrap mode="underline" startFrame={startFrame + 16} durationFrames={14} padX={4} padY={8} strokeWidth={4.2}>
                <span style={{ fontStyle: "normal", fontWeight: 800, color: NBE_COLORS.red }}>{quoteEmphasis}</span>
              </RedPenWrap>
              {quoteTail}”
            </div>
          </div>

          <div
            style={{
              borderTop: "1.5px dashed rgba(17,17,17,0.28)",
              paddingTop: compact ? 8 : 12,
              fontFamily: NBE_FONTS.mono,
              fontSize: compact ? 15 : 15,
              fontWeight: 700,
              color: NBE_COLORS.muted,
              lineHeight: 1.32,
            }}
          >
            RULE: {treatiseNote}
          </div>
        </div>

        {/* CENTER ROUGHJS RED-INK BRIDGE */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            width: compact ? 220 : 140,
            height: compact ? 84 : 126,
            marginBottom: compact ? 12 : 0,
            flexShrink: 0,
          }}
        >
          <div
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: compact ? 15 : 13,
              fontWeight: 800,
              letterSpacing: 1.5,
              color: NBE_COLORS.red,
              marginBottom: compact ? 3 : 4,
              opacity: linkP,
            }}
          >
            {bridgeLabel}
          </div>
          <svg
            width={compact ? 88 : 132}
            height={compact ? 58 : 72}
            viewBox={compact ? "0 0 88 58" : "0 0 132 72"}
            style={{
              overflow: "visible",
              clipPath:
                linkP < 0.999
                  ? compact
                    ? `inset(0 0 ${((1 - linkP) * 100).toFixed(1)}% 0)`
                    : `inset(0 ${((1 - linkP) * 100).toFixed(1)}% 0 0)`
                  : undefined,
            }}
          >
            {arrowPaths.map((d, i) => (
              <path
                key={i}
                d={d}
                fill="none"
                stroke={NBE_COLORS.red}
                strokeWidth={5}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ))}
          </svg>
        </div>

        {/* RIGHT SHEET: MODERN AUDIT LEDGER */}
        <div
          style={{
            position: "relative",
            width: cardW,
            backgroundColor: NBE_COLORS.receipt,
            border: `3px solid ${stampColor}`,
            borderTop: `10px solid ${stampColor}`,
            boxShadow: "0 20px 40px rgba(17,17,17,0.14), 0 4px 10px rgba(17,17,17,0.06)",
            padding: compact ? "18px 24px 18px 24px" : "24px 30px 26px 30px",
            transform: `translateY(${((1 - rightP) * 28).toFixed(1)}px) scale(${(0.95 + rightP * 0.05).toFixed(3)})`,
            opacity: Math.min(1, rightP * 1.45),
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
              borderBottom: `2px solid ${verdictTone === "red" ? "rgba(215,38,30,0.22)" : "rgba(17,17,17,0.18)"}`,
              paddingBottom: compact ? 8 : 12,
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: compact ? 13 : 13,
                  fontWeight: 800,
                  letterSpacing: 1.6,
                  color: stampColor,
                }}
              >
                02 · {filingRef}
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.serif,
                  fontSize: compact ? 30 : 33,
                  fontWeight: 800,
                  color: NBE_COLORS.ink,
                  marginTop: 2,
                }}
              >
                {filingTitle}
              </div>
            </div>
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: 13,
                fontWeight: 800,
                color: stampColor,
                border: `1.5px solid ${stampColor}`,
                padding: "3px 10px",
              }}
            >
              {filingBadge}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: compact ? 8 : 11, margin: compact ? "10px 0" : "18px 0" }}>
            {filingRows.map((row, idx) => (
              <div
                key={idx}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: compact ? "5px 8px" : "7px 10px",
                  backgroundColor: row.highlight ? "rgba(17,17,17,0.045)" : "transparent",
                  borderBottom: "1px dashed rgba(17,17,17,0.16)",
                }}
              >
                <span
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: compact ? 21 : 19,
                    fontWeight: row.highlight ? 800 : 700,
                    color: row.tone === "muted" ? NBE_COLORS.muted : NBE_COLORS.ink,
                  }}
                >
                  {row.label}
                </span>
                <span
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: compact ? 23 : 22,
                    fontWeight: 800,
                    color: row.tone === "red" ? NBE_COLORS.red : row.tone === "muted" ? NBE_COLORS.muted : NBE_COLORS.ink,
                  }}
                >
                  {row.tone === "strike" ? (
                    <RedPenWrap mode="strike" startFrame={startFrame + 18} durationFrames={12} padX={8} padY={10} color={NBE_COLORS.ink} strokeWidth={4.2}>
                      {row.value}
                    </RedPenWrap>
                  ) : (
                    row.value
                  )}
                </span>
              </div>
            ))}
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderTop: `3.5px solid ${stampColor}`,
              paddingTop: compact ? 10 : 14,
              paddingRight: compact ? 14 : 20,
            }}
          >
            <span
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: compact ? 17 : 16,
                fontWeight: 800,
                letterSpacing: 1.2,
                color: stampColor,
              }}
            >
              {bottomMetricLabel}
            </span>
            <span
              style={{
                fontFamily: NBE_FONTS.serif,
                fontSize: compact ? 48 : 52,
                fontWeight: 800,
                color: stampColor,
                lineHeight: 1,
              }}
            >
              <RedPenWrap mode="circle" startFrame={startFrame + 28} durationFrames={14} padX={18} padY={12} strokeWidth={5}>
                {bottomMetricValue}
              </RedPenWrap>
            </span>
          </div>

          {/* Slammed Verdict Stamp positioned cleanly above eyebrow with zero overlap */}
          {stampVisible && (
            <div
              style={{
                position: "absolute",
                top: compact ? -38 : -46,
                right: compact ? 84 : 108,
                border: `4.5px solid ${stampColor}`,
                backgroundColor: NBE_COLORS.receipt,
                color: stampColor,
                padding: compact ? "5px 14px" : "7px 18px",
                fontFamily: NBE_FONTS.condensed,
                fontSize: compact ? 24 : 28,
                fontWeight: 700,
                letterSpacing: 2.2,
                transform: `rotate(-3.2deg) scale(${(1.55 - stampP * 0.55).toFixed(3)})`,
                opacity: Math.min(1, stampP * 1.4),
                boxShadow:
                  verdictTone === "red"
                    ? "0 10px 22px rgba(215,38,30,0.22)"
                    : "0 10px 22px rgba(17,17,17,0.18)",
                zIndex: 8,
              }}
            >
              {verdictLabel}
            </div>
          )}
        </div>
      </div>

      {/* Bottom Forensic Caption */}
      <div
        style={{
          marginTop: compact ? 14 : 22,
          fontFamily: NBE_FONTS.hand,
          fontSize: compact ? 30 : 38,
          fontWeight: 700,
          color: NBE_COLORS.ink,
          textAlign: "center",
          maxWidth: compact ? 740 : 1460,
          lineHeight: 1.18,
        }}
      >
        {footerCaption}
      </div>
    </div>
  );
};
