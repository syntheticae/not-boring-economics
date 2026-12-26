import React, { useMemo } from "react";
import { Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import rough from "roughjs";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";

export interface BarterExchangeRow {
  item: string;
  canteenPrice: string;
  soupCost: string;
  soupCashCost: string;
  multiplier: string;
  isHero?: boolean;
}

export interface SpecimenAttribute {
  label: string;
  value: string;
  accent?: boolean;
}

export interface CommodityBarterRateBoardProps {
  sourceTag?: string;
  tableBadge?: string;
  headline?: string;
  specimenEyebrow?: string;
  specimenStickerLabel?: string;
  specimenStickerPrice?: string;
  specimenCutoutSrc?: string;
  specimenAttributes?: SpecimenAttribute[];
  conduitTopTag?: string;
  conduitBottomTag?: string;
  boardTitle?: string;
  boardSubtitle?: string;
  rows?: BarterExchangeRow[];
  stampLabel?: string;
  footerLeft?: string;
  footerRight?: string;
  startFrame?: number;
  stampFrame?: number;
  width?: number;
  compact?: boolean;
}

const DEFAULT_ATTRIBUTES: SpecimenAttribute[] = [
  { label: "CALORIC FLOOR", value: "380 KCAL / PACK", accent: true },
  { label: "SHELF STABILITY", value: "12+ MO NO FRIDGE" },
  { label: "LABOR EQUIVALENT", value: "4.2 HRS @ $0.14/HR", accent: true },
];

const DEFAULT_ROWS: BarterExchangeRow[] = [
  {
    item: "Thermal Winter Sweatshirt",
    canteenPrice: "$10.81",
    soupCost: "2 SOUPS",
    soupCashCost: "$1.18 COST",
    multiplier: "9.2×",
    isHero: true,
  },
  {
    item: "5 Tailor-Made Cigarettes",
    canteenPrice: "$2.00",
    soupCost: "1 SOUP",
    soupCashCost: "$0.59 COST",
    multiplier: "3.4×",
  },
  {
    item: "5 Pre-Stamped Envelopes",
    canteenPrice: "$2.95",
    soupCost: "2 SOUPS",
    soupCashCost: "$1.18 COST",
    multiplier: "2.5×",
  },
  {
    item: "1 Wk Bunk & Laundry Work",
    canteenPrice: "7-DAY LABOR",
    soupCost: "1 SOUP",
    soupCashCost: "$0.59 / WK",
    multiplier: "UNIT",
  },
];

/**
 * EP15 Scoped Innovation Bet: CommodityBarterRateBoard.
 * Visualizes dual-price commodity money purchasing power (Gibson-Light 2018, Table 2)
 * by pairing a Base Monetary Specimen card (1 Soup = $0.59 sticker / 380 kcal / 4.2 labor hrs)
 * across an animated roughjs Signal Red purchasing-power conduit to 4 audited informal
 * exchange rates ($10.81 sweatshirt = 2 soups [9.2x], $2.00 5 cigarettes = 1 soup [3.4x],
 * $2.95 5 stamped envelopes = 2 soups [2.5x], 1 week bunk/laundry work = 1 soup).
 * Spring-slammed rubber audit stamp sits cleanly above the top card border.
 * Zero 2D gold; supports full 16:9 side-by-side and compact 9:16 stacked layouts.
 */
export const CommodityBarterRateBoard: React.FC<CommodityBarterRateBoardProps> = ({
  sourceTag = "QUALITATIVE SOCIOLOGY (2018) · GIBSON-LIGHT 18-MONTH SUNBELT PRISON AUDIT",
  tableBadge = "TABLE 2 · DUAL-PRICE LEDGER",
  headline = "HOW A 59¢ NOODLE BLOCK BUYS $10.81 OF GOODS ON THE YARD",
  specimenEyebrow = "BASE UNIT · 1 \"SOUP\" PACK",
  specimenStickerLabel = "COMMISSARY WINDOW STICKER",
  specimenStickerPrice = "$0.59",
  specimenCutoutSrc = "media/ep15/noodle_brick_cutout.png",
  specimenAttributes = DEFAULT_ATTRIBUTES,
  conduitTopTag = "YARD TRADE",
  conduitBottomTag = "UP TO 9.2×",
  boardTitle = "INFORMAL YARD EXCHANGE BOARD",
  boardSubtitle = "CANTEEN RETAIL PRICE vs. SOUP CURRENCY PRICE",
  rows = DEFAULT_ROWS,
  stampLabel = "9.2× SOUP PREMIUM",
  footerLeft = "TOBACCO STAYED 100% LEGAL AT THIS FACILITY — HUNGER FLIPPED THE STANDARD",
  footerRight = "IMPLIED VALUE: ~$5.40 / SOUP",
  startFrame = 0,
  stampFrame = 14,
  width = 1744,
  compact = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = Math.max(0, frame - startFrame);

  const enterP = spring({
    frame: local,
    fps,
    config: { damping: 15, stiffness: 190, mass: 0.8 },
  });

  const conduitRev = interpolate(local, [4, 24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const stampP = spring({
    frame: Math.max(0, frame - stampFrame),
    fps,
    config: { damping: 12, stiffness: 255, mass: 0.72 },
  });

  const conduitPaths = useMemo(() => {
    const gen = rough.generator();
    if (compact) {
      const box = gen.rectangle(8, 6, 224, 38, {
        fill: NBE_COLORS.redWash,
        fillStyle: "hachure",
        hachureAngle: -42,
        hachureGap: 7,
        fillWeight: 2.4,
        stroke: NBE_COLORS.red,
        strokeWidth: 2.8,
        roughness: 1.2,
        seed: 41,
      });
      return gen.toPaths(box);
    }
    const shaft = gen.rectangle(8, 56, 118, 36, {
      fill: NBE_COLORS.redWash,
      fillStyle: "hachure",
      hachureAngle: -42,
      hachureGap: 7,
      fillWeight: 2.6,
      stroke: NBE_COLORS.red,
      strokeWidth: 3,
      roughness: 1.25,
      seed: 41,
    });
    const head = gen.polygon(
      [
        [124, 36],
        [164, 74],
        [124, 112],
      ],
      {
        fill: NBE_COLORS.red,
        fillStyle: "solid",
        stroke: NBE_COLORS.ink,
        strokeWidth: 2.8,
        roughness: 1.1,
        seed: 47,
      },
    );
    return [...gen.toPaths(shaft), ...gen.toPaths(head)];
  }, [compact]);

  return (
    <div
      style={{
        position: "relative",
        width,
        paddingTop: compact ? 26 : 32,
        boxSizing: "border-box",
        transform: `translateY(${((1 - enterP) * 26).toFixed(1)}px)`,
        opacity: Math.min(1, enterP * 1.6),
      }}
    >
      {/* Spring-Slammed Rubber Audit Stamp cleanly perched above top card border */}
      <div
        style={{
          position: "absolute",
          right: compact ? 18 : 34,
          top: 0,
          backgroundColor: NBE_COLORS.red,
          border: `3px solid ${NBE_COLORS.ink}`,
          padding: compact ? "5px 16px" : "7px 22px",
          boxShadow: "0 12px 24px rgba(17,17,17,0.24)",
          transform: `rotate(-2.4deg) scale(${(1.22 - stampP * 0.22).toFixed(3)})`,
          opacity: Math.min(1, stampP * 1.8),
          zIndex: 12,
        }}
      >
        <span
          style={{
            fontFamily: NBE_FONTS.mono,
            fontSize: compact ? 13 : 15,
            fontWeight: 800,
            letterSpacing: 1.8,
            color: "#FFFFFF",
            whiteSpace: "nowrap",
          }}
        >
          {stampLabel}
        </span>
      </div>

      {/* Main Outer Forensic Exhibit Card */}
      <div
        style={{
          width: "100%",
          boxSizing: "border-box",
          backgroundColor: NBE_COLORS.receipt,
          border: `3.5px solid ${NBE_COLORS.ink}`,
          borderTop: `11px solid ${NBE_COLORS.red}`,
          padding: compact ? "18px 22px 18px 22px" : "24px 34px 22px 34px",
          boxShadow: "0 24px 52px rgba(17,17,17,0.20)",
        }}
      >
        {/* Top Citation Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 12,
            borderBottom: `2px dashed ${NBE_COLORS.ruleStrong}`,
            paddingBottom: compact ? 8 : 11,
            marginBottom: compact ? 10 : 14,
          }}
        >
          <span
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: compact ? 11.5 : 14,
              fontWeight: 800,
              letterSpacing: 1.5,
              color: NBE_COLORS.red,
            }}
          >
            {sourceTag}
          </span>
          {!compact && (
            <span
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: 12.5,
                fontWeight: 800,
                letterSpacing: 1.4,
                color: "#FFFFFF",
                backgroundColor: NBE_COLORS.ink,
                padding: "4px 12px",
                whiteSpace: "nowrap",
              }}
            >
              {tableBadge}
            </span>
          )}
        </div>

        {/* Exhibit Title */}
        <div
          style={{
            fontFamily: NBE_FONTS.condensed,
            fontSize: compact ? 31 : 40,
            fontWeight: 700,
            color: NBE_COLORS.ink,
            lineHeight: 1.0,
            letterSpacing: 0.2,
            marginBottom: compact ? 14 : 20,
          }}
        >
          {headline}
        </div>

        {/* Split Layout (16:9 side-by-side / 9:16 stacked) */}
        <div
          style={{
            display: "flex",
            flexDirection: compact ? "column" : "row",
            alignItems: "stretch",
            gap: compact ? 12 : 18,
          }}
        >
          {/* Left Panel: 1-Soup Base Monetary Specimen */}
          <div
            style={{
              width: compact ? "100%" : 472,
              flexShrink: 0,
              boxSizing: "border-box",
              backgroundColor: NBE_COLORS.paper,
              border: `2.5px solid ${NBE_COLORS.ink}`,
              padding: compact ? "14px 18px" : "20px 24px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: compact ? 8 : 12,
              }}
            >
              <span
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: compact ? 12 : 13.5,
                  fontWeight: 800,
                  letterSpacing: 1.5,
                  color: "#FFFFFF",
                  backgroundColor: NBE_COLORS.ink,
                  padding: "4px 10px",
                }}
              >
                {specimenEyebrow}
              </span>
              <span
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 12,
                  fontWeight: 800,
                  color: NBE_COLORS.red,
                }}
              >
                3.0 OZ DRY WHEAT
              </span>
            </div>

            {/* Cutout + Circled $0.59 Sticker Row (marginBottom >= 44px above RedPenWrap circle!) */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 16,
                padding: compact ? "4px 0 8px 0" : "10px 0 14px 0",
              }}
            >
              <Img
                src={staticFile(specimenCutoutSrc)}
                style={{
                  width: compact ? 132 : 168,
                  height: compact ? 112 : 146,
                  objectFit: "contain",
                  filter: "drop-shadow(0 14px 22px rgba(17,17,17,0.22))",
                  flexShrink: 0,
                }}
              />
              <div style={{ flex: 1, paddingLeft: 6 }}>
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: compact ? 11.5 : 12.5,
                    fontWeight: 800,
                    letterSpacing: 1.3,
                    color: NBE_COLORS.muted,
                    marginBottom: 44,
                  }}
                >
                  {specimenStickerLabel}
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: compact ? 72 : 88,
                    fontWeight: 700,
                    lineHeight: 0.94,
                    color: NBE_COLORS.red,
                    marginBottom: 12,
                  }}
                >
                  <RedPenWrap mode="circle" startFrame={startFrame + 6} padX={18} padY={12} color={NBE_COLORS.red}>
                    <span>{specimenStickerPrice}</span>
                  </RedPenWrap>
                </div>
              </div>
            </div>

            {/* 3 Intrinsic Commodity Money Attributes */}
            <div
              style={{
                borderTop: `2px dashed ${NBE_COLORS.ruleStrong}`,
                paddingTop: compact ? 10 : 14,
                display: "flex",
                flexDirection: compact ? "row" : "column",
                flexWrap: compact ? "wrap" : "nowrap",
                gap: compact ? 8 : 9,
              }}
            >
              {specimenAttributes.map((attr) => (
                <div
                  key={attr.label}
                  style={{
                    flex: compact ? "1 1 30%" : undefined,
                    display: "flex",
                    flexDirection: compact ? "column" : "row",
                    justifyContent: "space-between",
                    alignItems: compact ? "flex-start" : "baseline",
                    backgroundColor: attr.accent ? "rgba(215,38,30,0.07)" : "rgba(17,17,17,0.04)",
                    borderLeft: `4px solid ${attr.accent ? NBE_COLORS.red : NBE_COLORS.ink}`,
                    padding: compact ? "6px 8px" : "7px 11px",
                  }}
                >
                  <span
                    style={{
                      fontFamily: NBE_FONTS.mono,
                      fontSize: compact ? 10.5 : 12,
                      fontWeight: 700,
                      color: NBE_COLORS.muted,
                    }}
                  >
                    {attr.label}
                  </span>
                  <span
                    style={{
                      fontFamily: NBE_FONTS.mono,
                      fontSize: compact ? 12.5 : 14,
                      fontWeight: 800,
                      color: attr.accent ? NBE_COLORS.red : NBE_COLORS.ink,
                    }}
                  >
                    {attr.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Center Animated roughjs Purchasing-Power Conduit */}
          <div
            style={{
              width: compact ? "100%" : 172,
              height: compact ? 50 : undefined,
              flexShrink: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
            }}
          >
            {!compact && (
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 12,
                  fontWeight: 800,
                  letterSpacing: 1.5,
                  color: NBE_COLORS.ink,
                  backgroundColor: NBE_COLORS.paper,
                  border: `2px solid ${NBE_COLORS.ink}`,
                  padding: "4px 10px",
                  marginBottom: 8,
                }}
              >
                {conduitTopTag}
              </div>
            )}

            <svg
              width={compact ? 240 : 172}
              height={compact ? 50 : 148}
              viewBox={compact ? "0 0 240 50" : "0 0 172 148"}
              style={{
                overflow: "visible",
                clipPath: `inset(0 ${((1 - conduitRev) * 100).toFixed(1)}% 0 0)`,
              }}
            >
              {conduitPaths.map((pt, idx) => (
                <path
                  key={idx}
                  d={pt.d}
                  fill={pt.fill || "none"}
                  stroke={pt.stroke}
                  strokeWidth={pt.strokeWidth}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ))}
              {compact && (
                <text
                  x={120}
                  y={30}
                  textAnchor="middle"
                  fontFamily={NBE_FONTS.mono}
                  fontSize={14}
                  fontWeight={800}
                  fill={NBE_COLORS.red}
                >
                  {conduitTopTag} · {conduitBottomTag} ↓
                </text>
              )}
            </svg>

            {!compact && (
              <div
                style={{
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 30,
                  fontWeight: 700,
                  color: "#FFFFFF",
                  backgroundColor: NBE_COLORS.red,
                  border: `2.5px solid ${NBE_COLORS.ink}`,
                  padding: "4px 14px",
                  marginTop: 8,
                }}
              >
                {conduitBottomTag}
              </div>
            )}
          </div>

          {/* Right Panel: 4-Row Informal Yard Exchange Rate Ledger */}
          <div
            style={{
              flex: 1,
              boxSizing: "border-box",
              backgroundColor: "#FFFFFF",
              border: `2.5px solid ${NBE_COLORS.ink}`,
              padding: compact ? "14px 16px" : "20px 24px",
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
                paddingBottom: 8,
                marginBottom: compact ? 10 : 14,
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: compact ? 23 : 28,
                    fontWeight: 700,
                    color: NBE_COLORS.ink,
                    lineHeight: 1.0,
                  }}
                >
                  {boardTitle}
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: compact ? 10.5 : 12,
                    fontWeight: 700,
                    color: NBE_COLORS.muted,
                    marginTop: 3,
                  }}
                >
                  {boardSubtitle}
                </div>
              </div>
              <span
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: compact ? 11 : 12.5,
                  fontWeight: 800,
                  color: NBE_COLORS.red,
                  letterSpacing: 1.2,
                }}
              >
                RATIO
              </span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: compact ? 8 : 11 }}>
              {rows.map((row, idx) => {
                const rowP = spring({
                  frame: Math.max(0, local - 4 - idx * 3),
                  fps,
                  config: { damping: 16, stiffness: 210, mass: 0.72 },
                });
                return (
                  <div
                    key={row.item}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: compact ? 10 : 14,
                      backgroundColor: row.isHero ? "rgba(215,38,30,0.08)" : NBE_COLORS.paper,
                      border: `2px solid ${row.isHero ? NBE_COLORS.red : "rgba(17,17,17,0.22)"}`,
                      borderLeft: `7px solid ${row.isHero ? NBE_COLORS.red : NBE_COLORS.ink}`,
                      padding: compact ? "8px 12px" : "11px 16px",
                      transform: `translateX(${((1 - rowP) * 18).toFixed(1)}px)`,
                      opacity: Math.min(1, rowP * 1.7),
                    }}
                  >
                    <div style={{ flex: 1.25, minWidth: 0 }}>
                      <div
                        style={{
                          fontFamily: NBE_FONTS.body,
                          fontSize: compact ? 17 : 21,
                          fontWeight: 700,
                          color: NBE_COLORS.ink,
                          lineHeight: 1.12,
                        }}
                      >
                        {row.item}
                      </div>
                      <div
                        style={{
                          fontFamily: NBE_FONTS.mono,
                          fontSize: compact ? 11.5 : 13,
                          fontWeight: 700,
                          color: NBE_COLORS.muted,
                          marginTop: 2,
                        }}
                      >
                        CANTEEN: {row.canteenPrice}
                      </div>
                    </div>

                    <div style={{ textAlign: "right", flexShrink: 0 }}>
                      <div
                        style={{
                          fontFamily: NBE_FONTS.condensed,
                          fontSize: compact ? 24 : 30,
                          fontWeight: 700,
                          color: row.isHero ? NBE_COLORS.red : NBE_COLORS.ink,
                          lineHeight: 1.0,
                          marginBottom: row.isHero ? 10 : 2,
                        }}
                      >
                        {row.isHero ? (
                          <RedPenWrap mode="underline" startFrame={startFrame + 12} padX={4} padY={8} color={NBE_COLORS.red}>
                            <span>{row.soupCost}</span>
                          </RedPenWrap>
                        ) : (
                          row.soupCost
                        )}
                      </div>
                      <div
                        style={{
                          fontFamily: NBE_FONTS.mono,
                          fontSize: compact ? 10.5 : 12,
                          fontWeight: 700,
                          color: NBE_COLORS.muted,
                        }}
                      >
                        {row.soupCashCost}
                      </div>
                    </div>

                    <div
                      style={{
                        width: compact ? 68 : 82,
                        textAlign: "center",
                        backgroundColor: row.isHero ? NBE_COLORS.red : NBE_COLORS.ink,
                        color: "#FFFFFF",
                        fontFamily: NBE_FONTS.condensed,
                        fontSize: compact ? 23 : 28,
                        fontWeight: 700,
                        padding: compact ? "5px 0" : "7px 0",
                        flexShrink: 0,
                      }}
                    >
                      {row.multiplier}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Forensic Ledger Note */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 12,
            borderTop: "1.5px solid rgba(17,17,17,0.18)",
            marginTop: compact ? 12 : 16,
            paddingTop: compact ? 8 : 11,
          }}
        >
          <span
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: compact ? 10.5 : 12.5,
              fontWeight: 700,
              color: NBE_COLORS.muted,
              letterSpacing: 0.7,
            }}
          >
            {footerLeft}
          </span>
          <span
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: compact ? 11 : 13,
              fontWeight: 800,
              color: NBE_COLORS.red,
              whiteSpace: "nowrap",
            }}
          >
            {footerRight}
          </span>
        </div>
      </div>
    </div>
  );
};
