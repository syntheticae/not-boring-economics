import React from "react";
import { ShoppingCart } from "lucide-react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { NBE_COLORS, NBE_FONTS } from "../../design/tokens";
import { AnimatedNumberRoll } from "./AnimatedNumberRoll";
import { PhotoCutout } from "./PhotoCutout";
import { RedPenWrap } from "./RedPen";

export interface VisualScaleGridProps {
  startFrame?: number;
  /** Frame when the single membership card slams down to beat all 100 carts */
  cardSlamFrame?: number;
  retailValue?: number;
  feesValue?: number;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
}

/**
 * High-impact scale comparison:
 * 100 crisp lucide-react shopping carts ticking in rapidly ($270B goods -> $5.06B profit)
 * vs. 1 slamming Costco Membership Card ($5.32B pure fee profit).
 */
export const VisualScaleGrid: React.FC<VisualScaleGridProps> = ({
  startFrame = 0,
  cardSlamFrame = 42,
  retailValue = 5.06,
  feesValue = 5.32,
  x = 88,
  y = 148,
  width = 1744,
  height = 820,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = Math.max(0, frame - startFrame);

  const visibleCarts = Math.min(
    100,
    Math.floor(
      interpolate(local, [2, 34], [0, 100], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.quad),
      }),
    ),
  );

  const cardEnter = spring({
    frame: Math.max(0, frame - (startFrame + cardSlamFrame)),
    fps,
    config: { damping: 12, stiffness: 210, mass: 0.78 },
  });

  const vsOpacity = interpolate(frame, [startFrame + 10, startFrame + 22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width,
        height,
        display: "grid",
        gridTemplateColumns: "1fr 120px 1fr",
        alignItems: "center",
        gap: 16,
      }}
    >
      {/* LEFT CARD: 100 Shopping Carts = $270B sold -> $5.06B op inc */}
      <div
        style={{
          backgroundColor: NBE_COLORS.receipt,
          border: `2.5px solid ${NBE_COLORS.ink}`,
          padding: "30px 34px 28px 34px",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          boxShadow: "0 24px 48px rgba(17,19,22,0.12)",
        }}
      >
        <div>
          <div
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: 2.2,
              color: NBE_COLORS.muted,
            }}
          >
            SELLING $269.9B OF BULK GOODS
          </div>
          <div
            style={{
              fontFamily: NBE_FONTS.serif,
              fontSize: 78,
              fontWeight: 800,
              color: NBE_COLORS.ink,
              lineHeight: 1.0,
              marginTop: 8,
            }}
          >
            <AnimatedNumberRoll
              from={0}
              to={retailValue}
              startFrame={startFrame + 4}
              durationFrames={28}
              decimals={2}
              prefix="$"
              suffix="B"
            />
          </div>
          <div
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: 18,
              fontWeight: 600,
              color: NBE_COLORS.muted,
              marginTop: 4,
            }}
          >
            1.87% Operating Margin  ·  8,000+ truckloads daily
          </div>
        </div>

        {/* 10x10 Grid of crisp shopping carts */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(10, 1fr)",
            gap: 10,
            padding: "16px 6px",
          }}
        >
          {Array.from({ length: 100 }, (_, i) => {
            const on = i < visibleCarts;
            return (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  opacity: on ? 1 : 0.1,
                  transform: `scale(${on ? 1 : 0.72})`,
                }}
              >
                <ShoppingCart
                  size={28}
                  strokeWidth={2.3}
                  color={i % 11 === 0 ? NBE_COLORS.red : NBE_COLORS.ink}
                />
              </div>
            );
          })}
        </div>

        <div
          style={{
            fontFamily: NBE_FONTS.hand,
            fontSize: 46,
            fontWeight: 700,
            color: NBE_COLORS.ink,
            textAlign: "right",
            lineHeight: 0.96,
          }}
        >
          All this work for less than 2¢ on the dollar.
        </div>
      </div>

      {/* CENTER VS BADGE */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: vsOpacity,
        }}
      >
        <div
          style={{
            width: 84,
            height: 84,
            borderRadius: "50%",
            backgroundColor: NBE_COLORS.ink,
            color: "#FFFFFF",
            fontFamily: NBE_FONTS.mono,
            fontSize: 28,
            fontWeight: 800,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 14px 28px rgba(17,19,22,0.22)",
          }}
        >
          VS
        </div>
      </div>

      {/* RIGHT CARD: 1 Plastic Membership Card = $5.32B pure profit */}
      <div
        style={{
          backgroundColor: "#FFF9F8",
          border: `3.5px solid ${NBE_COLORS.red}`,
          padding: "30px 34px 28px 34px",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          position: "relative",
          boxShadow: "0 26px 56px rgba(215,38,30,0.16)",
          transform: `scale(${0.96 + cardEnter * 0.04})`,
        }}
      >
        <div>
          <div
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: 2.2,
              color: NBE_COLORS.red,
            }}
          >
            ONE PLASTIC CARD  ·  BEFORE YOU SHOP
          </div>
          <div
            style={{
              fontFamily: NBE_FONTS.serif,
              fontSize: 82,
              fontWeight: 800,
              color: NBE_COLORS.red,
              lineHeight: 1.0,
              marginTop: 8,
            }}
          >
            <RedPenWrap
              mode="circle"
              startFrame={startFrame + cardSlamFrame + 12}
              durationFrames={12}
              color={NBE_COLORS.red}
              strokeWidth={5}
              padX={18}
              padY={6}
            >
              <AnimatedNumberRoll
                from={0}
                to={feesValue}
                startFrame={startFrame + cardSlamFrame + 2}
                durationFrames={20}
                decimals={2}
                prefix="$"
                suffix="B"
              />
            </RedPenWrap>
          </div>
          <div
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: 18,
              fontWeight: 700,
              color: NBE_COLORS.ink,
              marginTop: 8,
            }}
          >
            51.3% of Total Operating Income  ·  92.3% Renewal
          </div>
        </div>

        <div
          style={{
            position: "relative",
            height: 410,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <PhotoCutout
            src="media/nbe/card_cutout.png"
            x={95}
            y={18}
            width={520}
            startFrame={startFrame + cardSlamFrame}
            rotationDeg={-4.2}
            stickerBorderPx={12}
          />
        </div>

        <div
          style={{
            fontFamily: NBE_FONTS.hand,
            fontSize: 50,
            fontWeight: 700,
            color: NBE_COLORS.red,
            textAlign: "center",
            lineHeight: 0.96,
            transform: "rotate(-1.5deg)",
          }}
        >
          Almost zero extra cost. Pure margin.
        </div>
      </div>
    </div>
  );
};
