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
import { RedPenNote, RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  buildBeatSfx,
  getBeat,
  getEp04Chapter,
  sliceSubShots,
  wordCueLocal,
} from "./chapterHelpers";

const CH03 = getEp04Chapter("ch03");
const B1 = getBeat(CH03, "search_tax"); // 0 -> 701 (701f)
const B2 = getBeat(CH03, "growth_rocket"); // 701 -> 1471 (770f)
const B3 = getBeat(CH03, "youtube_crush"); // 1471 -> 2706 (1235f)

const S1 = sliceSubShots(B1, 145); // 100, 92, 108, 101, 100, 86, 114
const S2 = sliceSubShots(B2, 145); // 128, 88, 114, 122, 100, 139, 79
const S3 = sliceSubShots(B3, 145); // 77, 129, 94, 90, 116, 112, 99, 106, 103, 97, 109, 103

/**
 * Exact sum of <OffthreadVideo> B-roll <Sequence> durations in ch03:
 * B1: S1[0](100) + S1[3](101) + S1[5](86) + S1[6](114) = 401
 * B2: S2[0](128) + S2[2](114) + S2[4](100) + S2[6](79) = 421
 * B3: S3[1](129) + S3[3](90) + S3[6](99) + S3[8](103) + S3[10](109) = 530
 * Total = 1352 / 2706 = 49.96%
 */
export const brollDurationFrames = 1352;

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
      letterSpacing: 2.4,
      padding: "9px 18px",
      whiteSpace: "nowrap",
    }}
  >
    {text}
  </div>
);

/** Unbranded auction search-results wireframe showing sponsored toll slots above the organic fold. */
const UnbrandedSearchAuctionUI: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const listings = [
    { rank: "SLOT 01", label: "Pro Trail Runner — Waterproof", bid: "TOP AUCTION", sponsored: true, delay: 4 },
    { rank: "SLOT 02", label: "Aero Mesh Running Sneaker", bid: "PAID BID", sponsored: true, delay: 11 },
    { rank: "SLOT 03", label: "Carbon Foam Cushion Shoe", bid: "PAID BID", sponsored: true, delay: 18 },
    { rank: "SLOT 04", label: "Everyday Jogger — Wide Fit", bid: "PAID BID", sponsored: true, delay: 25 },
    { rank: "ORGANIC #1", label: "First Unpaid Search Result", bid: "BELOW FOLD", sponsored: false, delay: 36 },
  ];

  return (
    <div
      style={{
        width: 1180,
        backgroundColor: NBE_COLORS.receipt,
        border: `3.5px solid ${NBE_COLORS.ink}`,
        boxShadow: "0 28px 54px rgba(17,17,17,0.16)",
        padding: "24px 32px 26px 32px",
      }}
    >
      {/* Generic unbranded search input bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          border: `2.5px solid ${NBE_COLORS.ink}`,
          backgroundColor: "#FFFFFF",
          padding: "14px 22px",
          marginBottom: 22,
        }}
      >
        <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 24, fontWeight: 700, color: NBE_COLORS.ink }}>
          <span style={{ color: NBE_COLORS.muted, marginRight: 14 }}>SEARCH //</span>
          running shoes
        </div>
        <div
          style={{
            backgroundColor: NBE_COLORS.ink,
            color: "#FFFFFF",
            fontFamily: NBE_FONTS.mono,
            fontSize: 15,
            fontWeight: 700,
            letterSpacing: 2,
            padding: "8px 18px",
          }}
        >
          ILLUSTRATIVE UI
        </div>
      </div>

      {/* Auction rows */}
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {listings.map((item, idx) => {
          const p = spring({
            frame: Math.max(0, frame - item.delay),
            fps,
            config: { damping: 16, stiffness: 170, mass: 0.78 },
          });
          return (
            <div
              key={idx}
              style={{
                display: "grid",
                gridTemplateColumns: "152px 1fr 220px",
                alignItems: "center",
                gap: 20,
                padding: item.sponsored ? "16px 22px" : "18px 22px",
                backgroundColor: item.sponsored ? "rgba(215, 38, 30, 0.08)" : "#ECEAE2",
                border: item.sponsored
                  ? `2.5px solid ${NBE_COLORS.red}`
                  : `2px dashed ${NBE_COLORS.ruleStrong}`,
                transform: `translateX(${(1 - p) * -28}px)`,
                opacity: Math.min(1, p * 1.4) * (item.sponsored ? 1 : 0.76),
              }}
            >
              <span
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 15,
                  fontWeight: 700,
                  letterSpacing: 1.5,
                  color: item.sponsored ? "#FFFFFF" : NBE_COLORS.ink,
                  backgroundColor: item.sponsored ? NBE_COLORS.red : NBE_COLORS.barGrey,
                  padding: "6px 10px",
                  textAlign: "center",
                }}
              >
                {item.sponsored ? "SPONSORED" : "ORGANIC #1"}
              </span>
              <span
                style={{
                  fontFamily: NBE_FONTS.body,
                  fontSize: 25,
                  fontWeight: item.sponsored ? 700 : 500,
                  color: item.sponsored ? NBE_COLORS.ink : NBE_COLORS.muted,
                }}
              >
                {item.label}
              </span>
              <span
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 16,
                  fontWeight: 700,
                  textAlign: "right",
                  letterSpacing: 1.4,
                  color: item.sponsored ? NBE_COLORS.red : NBE_COLORS.muted,
                }}
              >
                {item.bid}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** Right-side millisecond auction bid ticker for B1 S1[3]. */
const AuctionBidTicker: React.FC = () => {
  const frame = useCurrentFrame();
  const bids = [
    { bidder: "BRAND A", cpc: "$1.15", status: "OUTBID", win: false, at: 6 },
    { bidder: "BRAND B", cpc: "$1.85", status: "OUTBID", win: false, at: 20 },
    { bidder: "BRAND C", cpc: "$2.40", status: "OUTBID", win: false, at: 36 },
    { bidder: "BRAND D", cpc: "$3.10", status: "WINNER · #1", win: true, at: 52 },
  ];

  return (
    <div style={{ padding: "110px 64px 72px 64px", display: "flex", flexDirection: "column", height: "100%", justifyContent: "space-between" }}>
      <div>
        <PillBadge text="REAL-TIME AUCTION  ·  ILLUSTRATIVE" bg={NBE_COLORS.ink} fontSize={16} />
        <div
          style={{
            fontFamily: NBE_FONTS.serif,
            fontSize: 62,
            fontWeight: 800,
            color: NBE_COLORS.ink,
            lineHeight: 1.0,
            marginTop: 22,
          }}
        >
          Sold Every <span style={{ color: NBE_COLORS.red }}>Millisecond</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18, marginTop: 42 }}>
          {bids.map((b, i) => {
            const p = interpolate(frame, [b.at, b.at + 10], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.out(Easing.cubic),
            });
            return (
              <div
                key={i}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  backgroundColor: b.win ? NBE_COLORS.red : NBE_COLORS.receipt,
                  color: b.win ? "#FFFFFF" : NBE_COLORS.ink,
                  border: `3px solid ${b.win ? NBE_COLORS.ink : NBE_COLORS.ruleStrong}`,
                  padding: "20px 28px",
                  opacity: p,
                  transform: `translateY(${(1 - p) * 20}px)`,
                  boxShadow: b.win ? "0 16px 34px rgba(215,38,30,0.28)" : "none",
                }}
              >
                <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 1.8 }}>
                  {b.bidder}
                </span>
                <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 34, fontWeight: 700 }}>
                  {b.cpc} / click
                </span>
                <span
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 15,
                    fontWeight: 700,
                    letterSpacing: 1.8,
                    color: b.win ? "#FFFFFF" : NBE_COLORS.muted,
                  }}
                >
                  {b.status}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, color: NBE_COLORS.muted, letterSpacing: 1.2 }}>
        EXAMPLE CPC MECHANIC ONLY — NOT AN AUDITED AMAZON DISCLOSURE
      </div>
    </div>
  );
};

/** Margin comparison horizontal bars for B3 S3[7]. */
const MarginComparePanel: React.FC = () => {
  const frame = useCurrentFrame();
  const rows = [
    { label: "AMZN North America", sub: "FY25 Form 10-K ($29.62B / $426.31B)", pct: 6.9, color: NBE_COLORS.barGreyDark },
    { label: "META Platforms Empire", sub: "FY25 Form 10-K ($83.28B / $200.97B)", pct: 41.4, color: NBE_COLORS.red },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 46, marginTop: 92, width: 1560 }}>
      {rows.map((r, idx) => {
        const p = interpolate(frame, [8 + idx * 14, 34 + idx * 14], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        });
        const barWidthPct = (r.pct / 50) * 100 * p;
        return (
          <div key={idx}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 14 }}>
              <div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 42, fontWeight: 800, color: NBE_COLORS.ink }}>
                  {r.label}
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, color: NBE_COLORS.muted, marginTop: 4 }}>
                  {r.sub}
                </div>
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 82,
                  fontWeight: 700,
                  color: idx === 1 ? NBE_COLORS.red : NBE_COLORS.ink,
                  lineHeight: 0.9,
                }}
              >
                {idx === 1 ? (
                  <RedPenWrap mode="circle" startFrame={34} durationFrames={12} color={NBE_COLORS.red} strokeWidth={6} padX={18} padY={6}>
                    {r.pct.toFixed(1)}%
                  </RedPenWrap>
                ) : (
                  `${r.pct.toFixed(1)}%`
                )}
              </div>
            </div>
            <div
              style={{
                width: "100%",
                height: 68,
                backgroundColor: "#E8E5DC",
                border: `3px solid ${NBE_COLORS.ink}`,
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  height: "100%",
                  width: `${barWidthPct}%`,
                  backgroundColor: r.color,
                  borderRight: `4px solid ${NBE_COLORS.ink}`,
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};

export const Ep04Ch03AdTollbooth: React.FC = () => {
  const realEstateCue = wordCueLocal(CH03, B1, "estate", 40);
  const up22Cue = wordCueLocal(CH03, B2, "twenty", 451);
  const ratioCue = wordCueLocal(CH03, B3, "seven", 590);

  const sfxCues = buildBeatSfx(CH03.beats, [
    { frame: B1.startFrame + S1[1].startFrame + 10, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.28, durationFrames: 24 },
    { frame: B1.startFrame + S1[2].startFrame + 8, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.34, durationFrames: 24 },
    { frame: B1.startFrame + realEstateCue, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.22, durationFrames: 22 },
    { frame: B2.startFrame + S2[1].startFrame + 12, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.24, durationFrames: 36 },
    { frame: B2.startFrame + up22Cue, src: "audio/sfx/seismic_impact.wav", volume: 0.34, durationFrames: 36 },
    { frame: B2.startFrame + S2[5].startFrame + 14, src: "audio/sfx/sfx_cha_ching.wav", volume: 0.32, durationFrames: 36 },
    { frame: B3.startFrame + S3[0].startFrame + 12, src: "audio/sfx/micro_pop.wav", volume: 0.28, durationFrames: 18 },
    { frame: B3.startFrame + S3[4].startFrame + 16, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.3, durationFrames: 24 },
    { frame: B3.startFrame + ratioCue, src: "audio/sfx/sub_drop.wav", volume: 0.36, durationFrames: 34 },
    { frame: B3.startFrame + S3[9].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.28, durationFrames: 22 },
    { frame: B3.startFrame + S3[11].startFrame + 10, src: "audio/sfx/sfx_card_slap.wav", volume: 0.34, durationFrames: 22 },
  ]);

  const silenceDips = [
    // Pre-punchline dips (0.55-0.67s)
    { startFrame: B1.startFrame + S1[2].startFrame - 12, endFrame: B1.startFrame + S1[2].startFrame + 6, fadeFrames: 5 },
    { startFrame: B2.startFrame + 432, endFrame: B2.startFrame + 452, fadeFrames: 5 },
    { startFrame: B3.startFrame + 572, endFrame: B3.startFrame + 590, fadeFrames: 5 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH03.voSrc}
        bgmSrc={CH03.bgmSrc}
        totalFrames={CH03.durationFrames}
        sfxCues={sfxCues}
        silenceDips={silenceDips}
        bgmIntroVol={0.22}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.2}
      />

      {/* ==================== BEAT 1: search_tax (0 -> 701) ==================== */}
      {/* S1[0]: B-ROLL fullbleed (100f) */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep04/broll/broll_06_phone_shop.mp4"
          mode="fullbleed"
          startFrom={0}
          kicker="CHAPTER 03  ·  THE HIDDEN AD ENGINE"
          badgeText="COUNT THE ADS."
        >
          <div
            style={{
              position: "absolute",
              right: 88,
              top: 132,
              backgroundColor: NBE_COLORS.receipt,
              border: `3.5px solid ${NBE_COLORS.ink}`,
              padding: "20px 28px",
              boxShadow: "0 20px 42px rgba(17,17,17,0.28)",
              transform: "rotate(1.4deg)",
            }}
          >
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 700, letterSpacing: 2, color: NBE_COLORS.red }}>
              SEARCH QUERY
            </div>
            <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 40, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 6 }}>
              “running shoes”
            </div>
          </div>
          <ContrastPenTag
            text={"before you hit\norganic #1 →"}
            x={94}
            y={560}
            startFrame={18}
            fontSize={62}
            rotationDeg={-3}
            maxWidth={680}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* S1[1]: PAPER (92f) — Unbranded auction UI */}
      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S1[1].durationFrames} entry="whip-left" fromScale={1.0} toScale={1.04}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 102 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 54, fontWeight: 800, color: NBE_COLORS.ink }}>
                  How Many <RedPenWrap mode="underline" startFrame={12} durationFrames={12} color={NBE_COLORS.red} strokeWidth={6} padX={6} padY={4}>Paid Slots</RedPenWrap> Before Organic?
                </div>
                <PillBadge text="NO BRAND LOGO  ·  CONCEPT" bg={NBE_COLORS.ink} fontSize={15} />
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 48 }}>
                <UnbrandedSearchAuctionUI />
                <div style={{ width: 420 }}>
                  <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 64, fontWeight: 700, color: NBE_COLORS.red, lineHeight: 0.96, transform: "rotate(-3deg)" }}>
                    4 toll gates<br />before the<br />real list!
                  </div>
                </div>
              </div>
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* S1[2]: INK (108f) — Prime Digital Real Estate */}
      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S1[2].durationFrames} entry="punch-zoom" fromScale={1.0} toScale={1.05}>
            <div style={{ position: "absolute", left: 96, right: 96, top: 138 }}>
              <PillBadge text="TOP-OF-SEARCH ECONOMICS" bg={NBE_COLORS.red} fontSize={17} />
              <div style={{ marginTop: 36 }}>
                <RedPenWrap mode="x-strike" startFrame={10} durationFrames={12} color={NBE_COLORS.red} strokeWidth={6} padX={12} padY={4}>
                  <span
                    style={{
                      fontFamily: NBE_FONTS.condensed,
                      fontSize: 40,
                      fontWeight: 700,
                      letterSpacing: 2,
                      color: NBE_COLORS.barGrey,
                      whiteSpace: "nowrap",
                    }}
                  >
                    NOT A FRIENDLY RECOMMENDATION
                  </span>
                </RedPenWrap>
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.serif,
                  fontSize: 108,
                  fontWeight: 800,
                  color: "#FFFFFF",
                  lineHeight: 0.98,
                  marginTop: 40,
                  maxWidth: 1040,
                }}
              >
                Prime <span style={{ color: NBE_COLORS.red }}>Digital Real Estate.</span>
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, color: NBE_COLORS.barGrey, marginTop: 32 }}>
                Every top shelf slot is auctioned off to sellers competing for eyeballs.
              </div>
            </div>
            <PhotoCutout
              src="media/ep04/ad_megaphone_cutout.png"
              x={1180}
              y={170}
              width={540}
              startFrame={14}
              rotationDeg={-5}
              stickerBorderPx={9}
            />
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      {/* S1[3]: B-ROLL split (101f) */}
      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep04/broll/broll_03_conveyor.mp4"
          mode="split"
          side="left"
          startFrom={24}
          kicker="MILLISECOND AUCTIONS"
          markerNote="bid to be seen"
        >
          <AuctionBidTicker />
        </SplitFootageDesk>
      </Sequence>

      {/* S1[4]: RED (100f) — Social vs Marketplace Intent */}
      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <MultiAngleShotDirector durationFrames={S1[4].durationFrames} entry="whip-right" fromScale={1.0} toScale={1.045}>
            <div style={{ position: "absolute", left: 96, right: 96, top: 120 }}>
              <PillBadge text="WHY AMAZON ADS PRINT MONEY" bg={NBE_COLORS.ink} fontSize={17} />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, marginTop: 48 }}>
                <div
                  style={{
                    backgroundColor: "rgba(17,17,17,0.22)",
                    border: "3px solid rgba(255,255,255,0.45)",
                    padding: "46px 48px",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, letterSpacing: 2.4, color: "rgba(255,255,255,0.85)" }}>
                    SOCIAL APP FEED
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.0, marginTop: 18 }}>
                    Passive Scrolling
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 28, color: "rgba(255,255,255,0.92)", marginTop: 22, lineHeight: 1.38 }}>
                    Looking for friends, memes, or news — interrupting the scroll costs conversion.
                  </div>
                </div>
                <div
                  style={{
                    backgroundColor: NBE_COLORS.receipt,
                    border: `4px solid ${NBE_COLORS.ink}`,
                    padding: "46px 48px",
                    boxShadow: "0 26px 52px rgba(17,17,17,0.3)",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, letterSpacing: 2.4, color: NBE_COLORS.red }}>
                    SHOPPING SEARCH
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.0, marginTop: 18 }}>
                    Card Already Saved
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 28, color: NBE_COLORS.inkSoft, marginTop: 22, lineHeight: 1.38 }}>
                    One thumb on Buy Now. Sellers bid aggressively for buyers ready to check out.
                  </div>
                </div>
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      {/* S1[5]: B-ROLL fullbleed (86f) */}
      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep04/broll/broll_06_phone_shop.mp4"
          mode="fullbleed"
          startFrom={96}
          kicker="CHECKOUT INTENT  ·  HIGH CONVERSION"
        >
          <div
            style={{
              position: "absolute",
              left: 88,
              bottom: 108,
              backgroundColor: NBE_COLORS.receipt,
              border: `4px solid ${NBE_COLORS.ink}`,
              padding: "30px 44px",
              boxShadow: "0 24px 54px rgba(17,17,17,0.35)",
              display: "flex",
              alignItems: "center",
              gap: 32,
            }}
          >
            <div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 700, letterSpacing: 2, color: NBE_COLORS.muted }}>
                FRICTIONLESS CHECKOUT
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 66, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 8 }}>
                1 Finger on{" "}
                <RedPenWrap mode="circle" startFrame={12} durationFrames={12} color={NBE_COLORS.red} strokeWidth={6} padX={16} padY={4}>
                  Buy Now
                </RedPenWrap>
              </div>
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      {/* S1[6]: B-ROLL split (114f) */}
      <Sequence from={B1.startFrame + S1[6].startFrame} durationInFrames={S1[6].durationFrames}>
        <SplitFootageDesk
          src="media/ep04/broll/broll_08_ad_laptop.mp4"
          mode="split"
          side="right"
          startFrom={0}
          kicker="SPONSORED PLACEMENT"
          markerNote="pure intent"
        >
          <div style={{ padding: "116px 64px 72px 64px" }}>
            <PillBadge text="THE ADVERTISING EFFECT" bg={NBE_COLORS.red} fontSize={16} />
            <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 68, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.0, marginTop: 28 }}>
              Ridiculously Lucrative Real Estate.
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 18, marginTop: 40 }}>
              {["01  ·  SAVED PAYMENT CARD", "02  ·  ACTIVE SEARCH INTENT", "03  ·  HIGH-MARGIN AD AUCTION"].map((tag, idx) => (
                <div
                  key={idx}
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 22,
                    fontWeight: 700,
                    color: idx === 2 ? "#FFFFFF" : NBE_COLORS.ink,
                    backgroundColor: idx === 2 ? NBE_COLORS.red : NBE_COLORS.receipt,
                    border: `3px solid ${NBE_COLORS.ink}`,
                    padding: "16px 24px",
                  }}
                >
                  {tag}
                </div>
              ))}
            </div>
            <PhotoCutout
              src="media/ep04/ad_megaphone_cutout.png"
              x={560}
              y={590}
              width={250}
              startFrame={20}
              rotationDeg={8}
              stickerBorderPx={7}
            />
          </div>
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 2: growth_rocket (701 -> 1471) ==================== */}
      {/* S2[0]: B-ROLL fullbleed (128f) */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep04/broll/broll_08_ad_laptop.mp4"
          mode="fullbleed"
          startFrom={18}
          kicker="FORM 10-K  ·  REVENUE DISAGGREGATION"
          badgeText="ADVERTISING SERVICES"
        >
          <ContrastPenTag
            text="watch this line explode →"
            x={94}
            y={540}
            startFrame={24}
            fontSize={62}
            rotationDeg={-2.2}
            maxWidth={680}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* S2[1]: PAPER (88f) — Audited Form 10-K table FY23-FY25 */}
      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S2[1].durationFrames} entry="drop-up" fromScale={1.0} toScale={1.035}>
            <PnLStatement
              filingTag="AMZN  ·  FY2025 FORM 10-K  (ACC 0001018724-26-000004)"
              title="Advertising Services Climb"
              period="FY23 – FY25"
              x={210}
              y={132}
              width={1500}
              framesPerRow={14}
              rotationDeg={-0.4}
              activeRowIndex={2}
              circleRowIndex={2}
              circleStartFrame={42}
              rows={[
                { label: "FY2023 Advertising Services", value: "$46.91B", numericValue: 46.91, prefix: "$", suffix: "B", decimals: 2, pct: "BASELINE" },
                { label: "FY2024 Advertising Services", value: "$56.21B", numericValue: 56.21, prefix: "$", suffix: "B", decimals: 2, pct: "+19.8%" },
                { label: "FY2025 Advertising Services", value: "$68.64B", numericValue: 68.64, prefix: "$", suffix: "B", decimals: 2, pct: "+22.1%", isTotal: true, highlightRed: true },
              ]}
              footnote="Source: Amazon.com, Inc. FY2025 Form 10-K (filed 2026-02-06). Disaggregated net sales."
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* S2[2]: B-ROLL split (114f) */}
      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep04/broll/broll_05_warehouse_aisle.mp4"
          mode="split"
          side="right"
          startFrom={12}
          kicker="FY25 AUDITED REALITY"
          markerNote="no cardboard required"
        >
          <div style={{ padding: "120px 64px 72px 64px" }}>
            <PillBadge text="FY2025 FORM 10-K" bg={NBE_COLORS.red} fontSize={16} />
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, color: NBE_COLORS.muted, marginTop: 34, letterSpacing: 1.6 }}>
              ADVERTISING SERVICES REVENUE
            </div>
            <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 132, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.92, marginTop: 12 }}>
              <AnimatedNumberRoll from={56.21} to={68.64} startFrame={6} durationFrames={28} prefix="$" suffix="B" decimals={2} />
            </div>
            <div
              style={{
                marginTop: 36,
                borderTop: `3px solid ${NBE_COLORS.ink}`,
                paddingTop: 24,
                fontFamily: NBE_FONTS.body,
                fontSize: 28,
                color: NBE_COLORS.inkSoft,
                lineHeight: 1.38,
              }}
            >
              Inside a warehouse giant, digital ad auctions alone now generate nearly <strong>$69 billion</strong> a year.
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      {/* S2[3]: RED (122f) — +22.1% YoY / +46.3% 2-Year Jump */}
      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <MultiAngleShotDirector durationFrames={S2[3].durationFrames} entry="punch-zoom" fromScale={1.0} toScale={1.05}>
            <div style={{ position: "absolute", left: 96, right: 96, top: 124 }}>
              <PillBadge text="COMPOUNDING VELOCITY  ·  FY23 → FY25" bg={NBE_COLORS.ink} fontSize={17} />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, marginTop: 56 }}>
                <div style={{ backgroundColor: NBE_COLORS.receipt, border: `4px solid ${NBE_COLORS.ink}`, padding: "48px 50px", boxShadow: "0 28px 58px rgba(17,17,17,0.28)" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, letterSpacing: 2, color: NBE_COLORS.muted }}>
                    1-YEAR GROWTH (FY24 → FY25)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 152, fontWeight: 700, color: NBE_COLORS.red, lineHeight: 0.92, marginTop: 18 }}>
                    <RedPenWrap mode="underline" startFrame={16} durationFrames={12} color={NBE_COLORS.ink} strokeWidth={7} padX={6} padY={6}>
                      +22.1%
                    </RedPenWrap>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 21, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 22 }}>
                    +$12.42B added in 12 months
                  </div>
                </div>
                <div style={{ backgroundColor: NBE_COLORS.ink, border: "4px solid #FFFFFF", padding: "48px 50px", boxShadow: "0 28px 58px rgba(17,17,17,0.34)" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, letterSpacing: 2, color: NBE_COLORS.barGrey }}>
                    2-YEAR JUMP (FY23 → FY25)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 152, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.92, marginTop: 18 }}>
                    +46.3%
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 21, fontWeight: 700, color: NBE_COLORS.red, marginTop: 22 }}>
                    +$21.73B vs FY23 ($46.91B)
                  </div>
                </div>
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      {/* S2[4]: B-ROLL fullbleed (100f) */}
      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep04/broll/broll_03_conveyor.mp4"
          mode="fullbleed"
          startFrom={84}
          kicker="9M 2026 MOMENTUM  ·  Q3 2026 FORM 10-Q"
        >
          <div
            style={{
              position: "absolute",
              left: 88,
              bottom: 100,
              backgroundColor: NBE_COLORS.receipt,
              border: `4px solid ${NBE_COLORS.ink}`,
              padding: "28px 46px",
              boxShadow: "0 24px 56px rgba(17,17,17,0.34)",
            }}
          >
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, fontWeight: 700, letterSpacing: 2, color: NBE_COLORS.muted }}>
              FIRST 9 MONTHS OF 2026 (REPORTED 10-Q)
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 36, marginTop: 12 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 104, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.94 }}>
                $56.69B
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 74, fontWeight: 700, color: NBE_COLORS.red }}>
                +19.8% YoY
              </div>
            </div>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, color: NBE_COLORS.inkSoft, marginTop: 10 }}>
              vs 9M 2025: $47.32B  ·  Nearly matched all of FY24 in just 9 months
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      {/* S2[5]: PAPER (139f) — HERO 5-BAR CHRONOLOGICAL MarkerChart */}
      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S2[5].durationFrames} entry="desk-settle" fromScale={1.0} toScale={1.03}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 96, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <PillBadge text="CHRONOLOGICAL AD TRAJECTORY  ·  LEFT → RIGHT" bg={NBE_COLORS.ink} fontSize={16} />
              <div style={{ display: "flex", gap: 14 }}>
                <PillBadge text="BARS 1–4: 10-K / 10-Q REPORTED" bg={NBE_COLORS.receipt} color={NBE_COLORS.ink} border={`2.5px solid ${NBE_COLORS.ink}`} fontSize={14} />
                <PillBadge text="BAR 5: ANNUALIZED Q3-26 × 4" bg={NBE_COLORS.red} color="#FFFFFF" fontSize={14} />
              </div>
            </div>
            <MarkerChart
              title="Amazon Advertising Services ($B)"
              subtitle="Audited FY23–FY25 (10-K) · 9M26 Reported (10-Q) · Q3-26 Ann. = $19.637B × 4"
              x={110}
              y={176}
              width={1700}
              height={700}
              maxValue={94}
              seed={43}
              startFrame={0}
              data={[
                { label: "FY23 (10-K)", value: 46.91, displayValue: "$46.91B" },
                { label: "FY24 (10-K)", value: 56.21, displayValue: "$56.21B" },
                { label: "FY25 (10-K)", value: 68.64, displayValue: "$68.64B" },
                { label: "9M26 (10-Q)", value: 56.69, displayValue: "$56.69B*" },
                { label: "Q3-26 Ann.", value: 78.55, displayValue: "$78.5B**", isRed: true },
              ]}
            />
            <div style={{ position: "absolute", left: 110, right: 110, bottom: 54, display: "flex", justifyContent: "space-between", fontFamily: NBE_FONTS.mono, fontSize: 16, color: NBE_COLORS.muted }}>
              <span>*9M26 is 3 quarters only (+19.8% YoY vs 9M25 $47.32B)</span>
              <span>**Annualized run-rate: Q3-26 $19.637B × 4 = $78.548B (derived, not full-year guidance)</span>
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* S2[6]: B-ROLL split (79f) */}
      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <SplitFootageDesk
          src="media/ep04/broll/broll_09_small_biz.mp4"
          mode="split"
          side="left"
          startFrom={0}
          kicker="9M 2026 REPORTED"
          markerNote="still climbing"
        >
          <div style={{ padding: "126px 64px 72px 64px" }}>
            <PillBadge text="Q3 2026 FORM 10-Q" bg={NBE_COLORS.red} fontSize={16} />
            <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 148, fontWeight: 700, color: NBE_COLORS.red, lineHeight: 0.9, marginTop: 28 }}>
              +19.8%
            </div>
            <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 48, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.06, marginTop: 20 }}>
              Year-over-Year in First 9 Months of 2026
            </div>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, color: NBE_COLORS.muted, marginTop: 28 }}>
              9M25: $47.32B → 9M26: $56.69B
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 3: youtube_crush (1471 -> 2706) ==================== */}
      {/* S3[0]: INK (77f) — Q3-26 × 4 math slate */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S3[0].durationFrames} entry="whip-left" fromScale={1.0} toScale={1.04}>
            <div style={{ position: "absolute", left: 96, right: 96, top: 150, textAlign: "center" }}>
              <PillBadge text="DERIVED RUN-RATE  ·  Q3 2026 FORM 10-Q" bg={NBE_COLORS.red} fontSize={17} />
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 64,
                  fontWeight: 700,
                  color: NBE_COLORS.barGrey,
                  marginTop: 72,
                  letterSpacing: 1,
                }}
              >
                $19.637B <span style={{ color: NBE_COLORS.red }}>× 4 quarters</span> =
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.serif,
                  fontSize: 168,
                  fontWeight: 800,
                  color: "#FFFFFF",
                  lineHeight: 0.96,
                  marginTop: 26,
                }}
              >
                <AnimatedNumberRoll from={19.64} to={78.55} startFrame={6} durationFrames={32} prefix="$" suffix="B" decimals={2} />
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, color: NBE_COLORS.barGrey, marginTop: 28 }}>
                ANNUALIZED ADVERTISING RUN-RATE (NOT FULL-YEAR 10-K)
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      {/* S3[1]: B-ROLL fullbleed (129f) */}
      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep04/broll/broll_08_ad_laptop.mp4"
          mode="fullbleed"
          startFrom={72}
          kicker="Q3-26 ANNUALIZED RUN-RATE"
        >
          <div
            style={{
              position: "absolute",
              left: 88,
              bottom: 108,
              backgroundColor: NBE_COLORS.red,
              border: `4px solid ${NBE_COLORS.ink}`,
              padding: "28px 50px",
              boxShadow: "0 28px 58px rgba(17,17,17,0.38)",
            }}
          >
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, fontWeight: 700, letterSpacing: 2.4, color: "rgba(255,255,255,0.9)" }}>
              DERIVED FROM Q3-26 10-Q ($19.64B × 4)
            </div>
            <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 112, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.94, marginTop: 10 }}>
              $78.5B Ad Machine
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      {/* S3[2]: PAPER (94f) — Alphabet FY25 10-K YouTube Ads */}
      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S3[2].durationFrames} entry="drop-up" fromScale={1.0} toScale={1.035}>
            <PnLStatement
              filingTag="ALPHABET INC. (GOOGL)  ·  FY2025 FORM 10-K  (ACC 0001652044-26-000018)"
              title="YouTube Ads Benchmark"
              period="FY24 – FY25"
              x={210}
              y={132}
              width={1500}
              framesPerRow={14}
              rotationDeg={0.5}
              activeRowIndex={2}
              circleRowIndex={2}
              circleStartFrame={34}
              rows={[
                { label: "Alphabet Total Revenue (FY25)", value: "$402.84B", pct: "100.0%" },
                { label: "YouTube Ads (FY24)", value: "$36.15B", pct: "—" },
                { label: "YouTube Ads (FY25)", value: "$40.37B", numericValue: 40.37, prefix: "$", suffix: "B", decimals: 2, pct: "+11.7%", isTotal: true, highlightRed: true },
              ]}
              footnote="Source: Alphabet Inc. FY2025 Form 10-K (filed 2026-02-05). Peer benchmark."
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* S3[3]: B-ROLL split (90f) */}
      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep04/broll/broll_06_phone_shop.mp4"
          mode="split"
          side="left"
          startFrom={48}
          kicker="ALL OF YOUTUBE ADS"
          markerNote="FY25 10-K"
        >
          <div style={{ padding: "126px 64px 72px 64px" }}>
            <PillBadge text="GOOGL FY2025 FORM 10-K" bg={NBE_COLORS.ink} fontSize={16} />
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, color: NBE_COLORS.muted, marginTop: 34 }}>
              GLOBAL YOUTUBE ADVERTISING
            </div>
            <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 132, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.94, marginTop: 14 }}>
              $40.37B
            </div>
            <div style={{ fontFamily: NBE_FONTS.body, fontSize: 27, color: NBE_COLORS.inkSoft, marginTop: 28, lineHeight: 1.4 }}>
              Every pre-roll, mid-roll, and Shorts ad across YouTube worldwide in fiscal 2025.
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      {/* S3[4]: PAPER (116f) — FY25 Apples-to-Apples Head-to-Head MarkerChart */}
      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S3[4].durationFrames} entry="desk-settle" fromScale={1.0} toScale={1.04}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 96, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <PillBadge text="APPLES-TO-APPLES  ·  FY2025 FORM 10-K vs 10-K" bg={NBE_COLORS.ink} fontSize={16} />
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 700, color: NBE_COLORS.red }}>
                <RedPenWrap mode="circle" startFrame={22} durationFrames={12} color={NBE_COLORS.red} strokeWidth={5.5} padX={16} padY={4}>
                  1.70× BIGGER
                </RedPenWrap>
              </div>
            </div>
            <MarkerChart
              title="FY25 Ad Revenue: Amazon vs YouTube ($B)"
              subtitle="AMZN FY25 10-K ($68.635B) vs GOOGL FY25 10-K YouTube Ads ($40.367B)"
              x={110}
              y={184}
              width={1140}
              height={680}
              maxValue={84}
              seed={77}
              startFrame={0}
              data={[
                { label: "YouTube Ads (FY25)", value: 40.37, displayValue: "$40.37B" },
                { label: "Amazon Ads (FY25)", value: 68.64, displayValue: "$68.64B", isRed: true },
              ]}
            />
            <ForensicStamp
              topLabel="FY25 FORM 10-K RATIO"
              text="1.70× YOUTUBE"
              subLabel="$68.635B ÷ $40.367B"
              x={1330}
              y={340}
              width={460}
              rotationDeg={-6}
              startFrame={26}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* S3[5]: RED (112f) — "Side Hustle" punch */}
      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <MultiAngleShotDirector durationFrames={S3[5].durationFrames} entry="punch-zoom" fromScale={1.0} toScale={1.05}>
            <div style={{ position: "absolute", left: 96, right: 96, top: 148 }}>
              <PillBadge text="FY25 AUDITED FILINGS" bg={NBE_COLORS.ink} fontSize={17} />
              <div
                style={{
                  fontFamily: NBE_FONTS.serif,
                  fontSize: 98,
                  fontWeight: 800,
                  color: "#FFFFFF",
                  lineHeight: 0.98,
                  marginTop: 34,
                  maxWidth: 1080,
                }}
              >
                A “Side Hustle” Inside a Shopping App
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 136, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 0.92, marginTop: 26 }}>
                1.70× ALL OF YOUTUBE ADS
              </div>
            </div>
            <PhotoCutout
              src="media/ep04/prime_box_cutout.png"
              x={1240}
              y={170}
              width={440}
              startFrame={8}
              rotationDeg={5}
              stickerBorderPx={9}
            />
            <PhotoCutout
              src="media/ep04/ad_megaphone_cutout.png"
              x={1420}
              y={510}
              width={360}
              startFrame={18}
              rotationDeg={-9}
              stickerBorderPx={8}
              zIndex={12}
            />
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      {/* S3[6]: B-ROLL split (99f) — META FY25 context */}
      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <SplitFootageDesk
          src="media/ep04/broll/broll_08_ad_laptop.mp4"
          mode="split"
          side="right"
          startFrom={96}
          kicker="THE GOLD STANDARD  ·  META"
          markerNote="41.4% margin"
        >
          <div style={{ padding: "118px 64px 72px 64px" }}>
            <PillBadge text="META FY2025 FORM 10-K" bg={NBE_COLORS.ink} fontSize={16} />
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, color: NBE_COLORS.muted, marginTop: 26 }}>
              Acc 0001628280-26-003942
            </div>
            <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 112, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.94, marginTop: 18 }}>
              $201.0B
            </div>
            <div style={{ fontFamily: NBE_FONTS.body, fontSize: 27, color: NBE_COLORS.inkSoft, marginTop: 8 }}>
              Total FY25 Revenue
            </div>
            <div
              style={{
                marginTop: 34,
                backgroundColor: NBE_COLORS.red,
                color: "#FFFFFF",
                padding: "22px 28px",
                border: `3.5px solid ${NBE_COLORS.ink}`,
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 700, letterSpacing: 2 }}>
                OPERATING MARGIN
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 82, fontWeight: 700, lineHeight: 0.95, marginTop: 6 }}>
                41.4% ($83.28B)
              </div>
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      {/* S3[7]: PAPER (106f) — Margin Comparison */}
      <Sequence from={B3.startFrame + S3[7].startFrame} durationInFrames={S3[7].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S3[7].durationFrames} entry="whip-left" fromScale={1.0} toScale={1.035}>
            <div style={{ position: "absolute", left: 110, right: 110, top: 108 }}>
              <PillBadge text="WHY ADS TRANSFORM A RETAILER'S P&L" bg={NBE_COLORS.ink} fontSize={16} />
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 22 }}>
                Operating Margin: Physical Retail vs Ad Empire
              </div>
              <MarginComparePanel />
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, color: NBE_COLORS.muted, marginTop: 48 }}>
                Sources: AMZN FY25 Form 10-K (North America segment) & META FY25 Form 10-K. Operating income margins (not net income).
              </div>
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* S3[8]: B-ROLL fullbleed (103f) */}
      <Sequence from={B3.startFrame + S3[8].startFrame} durationInFrames={S3[8].durationFrames}>
        <SplitFootageDesk
          src="media/ep04/broll/broll_04_taping_box.mp4"
          mode="fullbleed"
          startFrom={0}
          kicker="UNIT ECONOMICS OF AD DOLLARS"
        >
          <div
            style={{
              position: "absolute",
              left: 88,
              bottom: 112,
              backgroundColor: NBE_COLORS.receipt,
              border: `4px solid ${NBE_COLORS.ink}`,
              padding: "28px 46px",
              boxShadow: "0 24px 52px rgba(17,17,17,0.34)",
            }}
          >
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, fontWeight: 700, letterSpacing: 2, color: NBE_COLORS.red }}>
              PHYSICAL FRICTION
            </div>
            <div style={{ marginTop: 12 }}>
              <RedPenWrap mode="x-strike" startFrame={12} durationFrames={11} color={NBE_COLORS.red} strokeWidth={6} padX={12} padY={4}>
                <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 42, fontWeight: 700, color: NBE_COLORS.ink, whiteSpace: "nowrap" }}>
                  ZERO WAREHOUSE SHELF SPACE
                </span>
              </RedPenWrap>
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      {/* S3[9]: INK (97f) — Three physical costs struck out single-line */}
      <Sequence from={B3.startFrame + S3[9].startFrame} durationInFrames={S3[9].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S3[9].durationFrames} entry="drop-up" fromScale={1.0} toScale={1.045}>
            <div style={{ position: "absolute", left: 108, right: 108, top: 122 }}>
              <PillBadge text="WHAT AN AD IMPRESSION DOESN'T NEED" bg={NBE_COLORS.red} fontSize={17} />
              <div style={{ display: "flex", flexDirection: "column", gap: 38, marginTop: 58 }}>
                {[
                  { txt: "WAREHOUSE SHELF SPACE", at: 4 },
                  { txt: "CORRUGATED CARDBOARD BOXES", at: 18 },
                  { txt: "LAST-MILE DELIVERY VANS", at: 32 },
                ].map((item, i) => (
                  <div key={i}>
                    <RedPenWrap mode="x-strike" startFrame={item.at} durationFrames={11} color={NBE_COLORS.red} strokeWidth={6} padX={14} padY={4}>
                      <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 42, fontWeight: 700, letterSpacing: 2, color: "#FFFFFF", whiteSpace: "nowrap" }}>
                        {item.txt}
                      </span>
                    </RedPenWrap>
                  </div>
                ))}
              </div>
              <div
                style={{
                  marginTop: 72,
                  borderTop: `3px solid ${NBE_COLORS.red}`,
                  paddingTop: 30,
                  fontFamily: NBE_FONTS.serif,
                  fontSize: 72,
                  fontWeight: 800,
                  color: "#FFFFFF",
                }}
              >
                Almost pure <span style={{ color: NBE_COLORS.red }}>contribution margin.</span>
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      {/* S3[10]: B-ROLL fullbleed (109f) */}
      <Sequence from={B3.startFrame + S3[10].startFrame} durationInFrames={S3[10].durationFrames}>
        <SplitFootageDesk
          src="media/ep04/broll/broll_01_porch_box.mp4"
          mode="fullbleed"
          startFrom={24}
          kicker="THE CROSS-SUBSIDY LOOP"
          badgeText="SUBSIDIZING THE BOX"
        >
          <RedPenNote
            text="on your doorstep!"
            x={94}
            y={540}
            startFrame={18}
            fontSize={64}
            color="#FFFFFF"
            rotationDeg={-2.8}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* S3[11]: PAPER (103f) — Bridge to Ch04 */}
      <Sequence from={B3.startFrame + S3[11].startFrame} durationInFrames={S3[11].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S3[11].durationFrames} entry="punch-zoom" fromScale={1.0} toScale={1.04}>
            <div style={{ position: "absolute", left: 108, top: 146, maxWidth: 980 }}>
              <PillBadge text="WAIT — THAT'S ONLY HALF THE RENT CHECK" bg={NBE_COLORS.red} fontSize={17} />
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 88, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 32 }}>
                Next: Stack <span style={{ color: NBE_COLORS.red }}>3P Seller Fees</span> Right on Top.
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, color: NBE_COLORS.muted, marginTop: 28 }}>
                $172.16B (3P Seller) + $68.64B (Ads) = $240.80B FY25 Tollbooth
              </div>
            </div>
            <PhotoCutout
              src="media/ep04/ep04_thumb_zine_cutout.png"
              x={1160}
              y={170}
              width={560}
              startFrame={8}
              rotationDeg={-3}
              stickerBorderPx={9}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
