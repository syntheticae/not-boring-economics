import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import {
  CutoutSpecimenStrip,
  HeroMetricCard,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
} from "../../../components/nbe/EpisodeEditorialKit";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import {
  EditorialBarChart,
  MarkerSplitBar,
  MarkerWaterfallChart,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PnLStatement } from "../../../components/nbe/PnLStatement";
import { PrimeCostSqueezeBoard } from "../../../components/nbe/PrimeCostSqueezeBoard";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp40Chapter,
} from "./chapterHelpers";

const CH04 = getEp40Chapter("ch04"); // 2244f (74.8s)
const B1 = getBeat(CH04, "b01_cinema_field_demo"); // 0..580 (580f)
const B2 = getBeat(CH04, "b02_box_office_split"); // 580..1125 (545f)
const B3 = getBeat(CH04, "b03_concession_profit_engine"); // 1125..1679 (554f)
const B4 = getBeat(CH04, "b04_open_loop_two"); // 1679..2244 (565f)

const makeSlices = (total: number, parts: readonly number[]) => {
  const out: Array<{ startFrame: number; durationFrames: number }> = [];
  let cursor = 0;
  parts.forEach((d, idx) => {
    const dur = idx === parts.length - 1 ? total - cursor : d;
    out.push({ startFrame: cursor, durationFrames: dur });
    cursor += dur;
  });
  return out;
};

const S1 = makeSlices(B1.durationFrames, [145, 145, 145, 145]); // 145*4 = 580f
const S2 = makeSlices(B2.durationFrames, [145, 140, 132, 128]); // 145+140+132+128 = 545f
const S3 = makeSlices(B3.durationFrames, [145, 134, 145, 130]); // 145+134+145+130 = 554f
const S4 = makeSlices(B4.durationFrames, [145, 140, 140, 140]); // 145+140+140+140 = 565f

/**
 * Disjoint single-mount B-roll clips for Ep40Ch04 (5 clips × 145f = 725f, 32.31% of 2244f):
 * S1[0](145f) + S1[3](145f) + S2[0](145f) + S3[0](145f) + S3[2](145f) = 725f.
 */
export const brollDurationFrames = 725;

export const Ep40Ch04: React.FC = () => {
  const sfxCues = buildBeatSfx(CH04.beats, [
    { frame: 4, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + S1[1].startFrame + 10, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 10, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 8, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B3.startFrame + S3[3].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 8, src: "audio/sfx/metal_clank.wav", volume: 0.17, durationFrames: 18 },
    { frame: B4.startFrame + S4[3].startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + S4[3].startFrame + 10, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH04.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_a.mp3"
        bgmMode="master"
        totalFrames={CH04.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH04.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 12, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_cinema_field_demo (0..580) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep40/broll/broll_16.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="NATIONAL GEOGRAPHIC BRAIN GAMES · LIVE THEATER EXPERIMENT"
          badgeText="$3 / $6.50 / $7 DEMO"
          badgeSub="Adding a $6.50 medium decoy swung real moviegoers into the $7 large tub."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep40/popcorn_tub_cutout.png"
            label="NATGEO FIELD DEMO"
            sublabel="$6.50 decoy flipped real buyers to $7!"
            position="top-right"
            stickerSize={192}
            startFrame={6}
            durationFrames={130}
            seed={4061}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4062}>
              <SafeKicker label="NATGEO BRAIN GAMES CINEMA FIELD TEST · 2-SIZE VS. 3-SIZE BOARD" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 174 }}>
                <EditorialBarChart
                  title="NATGEO *BRAIN GAMES* DEMO: *$6.50 DECOY* FLIPPED BUYERS TO *$7*"
                  subtitle="Live movie-theater lobby experiment comparing $3 Small vs. $7 Large before & after adding $6.50 Medium"
                  rows={[
                    {
                      label: "Small Popcorn (2-Option Winner)",
                      value: 3.0,
                      displayValue: "$3.00 SMALL",
                      note: "Most moviegoers stuck with Small when Large sat $4 higher",
                    },
                    {
                      label: "Medium Decoy (Added to 3-Size Sign)",
                      value: 6.5,
                      displayValue: "$6.50 DECOY",
                      note: "Wedged $0.50 below Large tub to bridge the gap",
                    },
                    {
                      label: "Large Popcorn Tub (3-Option Winner)",
                      value: 7.0,
                      displayValue: "$7.00 LARGE",
                      isRed: true,
                      note: "+$0.50 step swung lobby orders straight into Large",
                    },
                  ]}
                  maxValue={8.0}
                  surface="cream"
                  framed={false}
                  width={1744}
                  height={576}
                  startFrame={-12}
                  rowStaggerFrames={5}
                  barDurationFrames={14}
                  seed={4062}
                />
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/ep40/popcorn_tub_cutout.png"
                items={[
                  { label: "2-SIZE BOARD ($3 / $7)", value: "MOST PICKED $3 SMALL" },
                  { label: "ADDED MIDDLE DECOY", value: "$6.50 MEDIUM CUP" },
                  { label: "3-SIZE OUTCOME", value: "SWUNG TO $7.00 LARGE", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4063}>
            <SafeKicker label="TWO LOBBY MENU SIGNS · IDENTICAL POPCORN, OPPOSITE OUTCOMES" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 194,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 28,
              }}
            >
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "3.5px solid rgba(250,250,247,0.34)",
                  borderTop: "10px solid rgba(250,250,247,0.72)",
                  padding: "28px 32px",
                  color: "#FAFAF7",
                  minHeight: 368,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: "rgba(250,250,247,0.76)", letterSpacing: 1.5 }}>
                    SIGN A · TWO OPTIONS ($3 SMALL VS. $7 LARGE)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 78, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.94, marginTop: 12 }}>
                    +$4.00 WALL
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.32, marginTop: 14 }}>
                    When audiences saw only $3 against $7 on National Geographic&apos;s Brain Games, the jump looked steep and most held at $3.
                  </div>
                </div>
                <div style={{ borderTop: "2px dashed rgba(250,250,247,0.22)", paddingTop: 12, fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: "rgba(250,250,247,0.78)" }}>
                  2-SIZE RESULT: AUDIENCES STAYED FRUGAL ON SMALL
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `3.5px solid ${NBE_SURFACES.ink.accentText}`,
                  borderTop: `10px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "28px 32px",
                  color: "#FAFAF7",
                  minHeight: 368,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                    SIGN B · THREE OPTIONS ($3 / $6.50 / $7)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 78, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.94, marginTop: 12 }}>
                    <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={6}>
                      +$0.50 BRIDGE
                    </RedPenWrap>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.90)", lineHeight: 1.32, marginTop: 14 }}>
                    Sliding a $6.50 medium onto the sign turned the $7 tub into a fifty-cent no-brainer — launching buyers straight to Large.
                  </div>
                </div>
                <div style={{ borderTop: "2px dashed rgba(255,122,115,0.36)", paddingTop: 12, fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
                  3-SIZE RESULT: BUYERS SWUNG INTO $7 LARGE TUB
                </div>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/cinema_ticket_cutout.png"
              tag="LIVE LOBBY FIELD DEMONSTRATION"
              caption="Real moviegoers buying real weekend snacks reacted identically to Ariely's MIT Sloan classroom cohort."
              left={88}
              bottom={240}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/ep40/popcorn_tub_cutout.png"
              tag="WHY MULTIPLEXES NEED THAT UPGRADE"
              caption="To see why theaters engineer every snack sign so aggressively, open their audited FY2025 SEC Form 10-K filings."
              right={88}
              bottom={240}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep40/menu_stamp_cutout.png"
              items={[
                { label: "FIELD DEMO", value: "NATGEO BRAIN GAMES" },
                { label: "TESTED MENU", value: "$3.00 / $6.50 / $7.00", accent: true },
                { label: "NEXT EXHIBIT", value: "CNK & AMC FY25 10-K", accent: true },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep40/broll/broll_01.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="split"
          side="right"
          kicker="INDUSTRIAL SCALE EVERY WEEKEND · MULTIPLEX SURVIVAL MATH"
          markerNote="Tickets fill seats — snacks pay the rent!"
          brightness={1.06}
        >
          <div
            style={{
              position: "absolute",
              left: 52,
              right: 52,
              top: 112,
              bottom: 98,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div
              style={{
                backgroundColor: NBE_COLORS.ink,
                color: "#FFFFFF",
                borderLeft: `8px solid ${NBE_COLORS.red}`,
                padding: "16px 22px",
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                SEC EDGAR FORM 10-K FORENSICS · FY2025
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 50, fontWeight: 800, lineHeight: 0.98, marginTop: 6 }}>
                WHY THEATERS FIGHT FOR EVERY TUB
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  border: `3px solid ${NBE_COLORS.ink}`,
                  padding: "18px 24px",
                  boxShadow: "8px 8px 0px rgba(17,17,17,0.12)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>
                  FRONT DOOR · BOX-OFFICE TICKETS
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 42, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 4 }}>
                  HOLLYWOOD TAKES OVER HALF
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 2 }}>
                  Blockbuster premieres pack auditoriums, yet film rentals drain ticket cash first.
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  border: `3px solid ${NBE_COLORS.red}`,
                  borderTop: `8px solid ${NBE_COLORS.red}`,
                  padding: "18px 24px",
                  boxShadow: "8px 8px 0px rgba(215,38,30,0.14)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                  LOBBY COUNTER · POPCORN &amp; DRINKS
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 42, fontWeight: 800, color: NBE_COLORS.red, marginTop: 4 }}>
                  80.4% CONCESSION GROSS MARGIN
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 2 }}>
                  Every decoy upgrade drops ~80 cents per dollar straight toward rent, power, and crew.
                </div>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                backgroundColor: NBE_COLORS.receipt,
                border: `2.5px solid ${NBE_COLORS.ink}`,
                padding: "14px 20px",
              }}
            >
              <Img
                src={staticFile("media/nbe/share_cert_cutout.png")}
                style={{ width: 88, height: 70, objectFit: "contain", flexShrink: 0 }}
              />
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                  AUDITED PUBLIC FILINGS
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: NBE_COLORS.ink }}>
                  Cinemark (Feb 18, 2026) &amp; AMC (Feb 23, 2026) Form 10-Ks.
                </div>
              </div>
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_box_office_split (580..1125) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep40/broll/broll_03.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="fullbleed"
            kicker="CINEMARK HOLDINGS (CNK) FY2025 FORM 10-K · BOX-OFFICE SPLIT"
            badgeText="56.8% TO FILM RENT & ADS"
            badgeSub="More than half of Cinemark's ticket revenue left before theater rent or crew."
            brightness={1.05}
          >
            <BrollFloatingStatChartNBE
              title="CNK FY25 TICKET REVENUE"
              unitLabel="$1,544.7M"
              bars={[
                { label: "Film Rentals & Ads", value: 56.8, displayValue: "56.8%", isRed: true },
                { label: "Kept Ticket Gross Profit", value: 43.2, displayValue: "43.2%" },
              ]}
              position="top-right"
              tone="ink"
              startFrame={-6}
              durationFrames={138}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4064}>
            <SafeKicker label="CINEMARK (CNK) FY2025 SEC 10-K · TICKET DRAIN VS. CONCESSION ENGINE" tone="red" />
            <div style={{ position: "absolute", left: 120, top: 172 }}>
              <PrimeCostSqueezeBoard
                sourceTag="CINEMARK HOLDINGS (CNK) FY2025 SEC FORM 10-K · FILED FEB 18, 2026"
                modelBadge="BOX-OFFICE SPLIT VS. SNACK MARGIN"
                headline="Studios Take 56.8% of Tickets. *Snacks Keep 80.4% Gross Margin.*"
                ticketHeader="1. CNK TICKET REVENUE"
                ticketBadge="STUDIO SPLIT"
                menuPriceLabel="$1,544.7M"
                menuPriceSub="FY2025 admissions revenue (100%)"
                directCostLabel="-$877.0M"
                directCostSub="56.8% film rentals & advertising"
                grossMarginValue="$667.7M"
                grossMarginPctLabel="43.2% TICKET GM"
                chuteTopLabel="56.8% GONE"
                chuteBottomLabel="BEFORE RENT"
                drainRows={[
                  {
                    label: "FILM RENTALS & ADVERTISING",
                    amountLabel: "-$877.0M (56.8%)",
                    pct: 86,
                    sub: "Leaves building to studios before theater rent, power or staff",
                    isRed: true,
                  },
                  {
                    label: "TICKET GROSS PROFIT RETAINED",
                    amountLabel: "$667.7M (43.2%)",
                    pct: 48,
                    sub: "Admissions gross profit before multiplex occupancy & payroll",
                  },
                  {
                    label: "CONCESSION SUPPLIES COGS",
                    amountLabel: "-$240.5M (19.6%)",
                    pct: 22,
                    sub: "Raw corn, oil & tubs on $1,227.2M snack counter sales",
                  },
                  {
                    label: "CONCESSION GROSS PROFIT",
                    amountLabel: "+$986.7M (80.4%)",
                    pct: 94,
                    sub: "+$319.0M (+47.8%) more gross profit than movie tickets!",
                    isRed: true,
                  },
                ]}
                netProfitLabel="CNK CONSOLIDATED OP. INC."
                netProfitValue="$333.2M"
                netProfitPct="10.7% OP MARGIN"
                metrics={[
                  { label: "FILM RENT & ADS", value: "56.8%", sub: "$877.0M of $1,544.7M tickets", isRed: true },
                  { label: "CONCESSION GROSS MARGIN", value: "80.40%", sub: "$986.7M GP on $1,227.2M sales", isRed: true },
                  { label: "CNK TOTAL REVENUE", value: "$3,115.0M", sub: "OpInc $333.2M (10.7%) · Net $138.2M" },
                ]}
                stampLabel="80.4% SNACK GM"
                footerLeft="Audited CNK FY2025 Form 10-K (LegalEntityAxis=CNK): Snacks beat tickets by +$319.0M in gross profit."
                footerRight="SEC EDGAR FORM 10-K"
                cutoutSrc="media/ep40/popcorn_tub_cutout.png"
                width={1680}
                startFrame={-16}
                stampFrame={8}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/cinema_ticket_cutout.png"
              items={[
                { label: "CNK TICKETS", value: "$1,544.7M (56.8% RENT)" },
                { label: "CNK CONCESSIONS", value: "$1,227.2M (80.4% GM)", accent: true },
                { label: "CNK OPERATING INC.", value: "$333.2M (10.7% OP)" },
              ]}
              bottom={80}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4065}>
            <SafeKicker label="AUDITED SEC EDGAR RECORD · CINEMARK & AMC FY2025 FORM 10-K" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="U.S. SEC EDGAR · CINEMARK HOLDINGS (CNK) FY2025 FORM 10-K (FEB 18, 2026)"
              filingMeta="CONSOLIDATED STATEMENTS OF OPERATIONS · ADMISSIONS VS. FILM RENTALS & ADVERTISING"
              excerptLines={[
                {
                  text: "Out of $1,544.7 million in fiscal 2025 admissions revenue, film rentals and advertising consumed $877.0 million — sending 56.8% of ticket sales out the door before theater rent, utilities, or crew.",
                  highlightPhrase: "film rentals and advertising consumed $877.0 million — sending 56.8% of ticket sales",
                  highlightColor: "red",
                  highlightFrame: 4,
                },
                {
                  text: "At AMC Entertainment (FY2025 Form 10-K, Feb 23, 2026), film exhibition costs absorbed $1,275.2 million (48.1%) of $2,652.8 million in admissions revenue before operating overhead.",
                  highlightPhrase: "film exhibition costs absorbed $1,275.2 million (48.1%)",
                  highlightColor: "red",
                  highlightFrame: 12,
                },
              ]}
              marginNote="Over half of CNK ticket money leaves first!"
              x={140}
              y={174}
              width={1640}
              startFrame={-12}
            />
            <CutoutSpecimenStrip
              src="media/nbe/cinema_ticket_cutout.png"
              tag="BOX OFFICE PACKS THE BUILDING"
              caption="Hollywood blockbusters pull millions of patrons into the lobby, yet studios claim the lion's share of admissions."
              left={88}
              bottom={236}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/share_cert_cutout.png"
              tag="FIXED MULTIPLEX OVERHEAD REMAINS"
              caption="Stadium seating leases, projection power, and weekend staff still have to be paid from whatever stays inside."
              right={88}
              bottom={236}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/marble_bank_cutout.png"
              items={[
                { label: "CNK FILM RENT & ADS", value: "56.8% ($877.0M)", accent: true },
                { label: "AMC EXHIBITION COST", value: "48.1% ($1,275.2M)" },
                { label: "LEFT FOR OVERHEAD", value: "CONCESSION COUNTER" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={4066}>
            <SafeKicker label="THE ADMISSIONS SQUEEZE · WHY TICKETS ALONE CANNOT CARRY THE LEASE" tone="ink" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 202,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "stretch",
                gap: 38,
              }}
            >
              <HeroMetricCard tag="CNK TICKET SALES" sub="FY2025 admissions line" accent="light" width={510} startFrame={-12}>
                $1.54B
              </HeroMetricCard>
              <HeroMetricCard tag="STUDIO RENT & ADS" sub="Leaves building first!" accent="ink" width={510} startFrame={-12}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  56.8%
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="TICKET GROSS MARGIN" sub="$667.7M left before rent" accent="light" width={510} startFrame={-12}>
                <RedPenWrap mode="circle" padY={10} color={NBE_COLORS.red} startFrame={12}>
                  43.2%
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/cinema_ticket_cutout.png"
              tag="$877.0M PAID TO STUDIOS & ADS"
              caption="More than half of every Cinemark ticket dollar left before covering a single kilowatt of projector electricity."
              left={88}
              bottom={244}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/ep40/popcorn_tub_cutout.png"
              tag="STEP OVER TO THE POPCORN KETTLE"
              caption="Ten feet away at the concession counter, those unit economics flip completely upside down."
              right={88}
              bottom={244}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/share_cert_cutout.png"
              items={[
                { label: "CNK ADMISSIONS", value: "$1,544.7M" },
                { label: "FILM RENT & ADS", value: "-$877.0M (56.8%)", accent: true },
                { label: "TICKET GROSS PROFIT", value: "$667.7M (43.2% GM)" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_concession_profit_engine (1125..1679) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep40/broll/broll_02.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="split"
            side="left"
            kicker="AT THE POPCORN KETTLE · THE INCOME STATEMENT FLIPS"
            markerNote="~19.6¢ supplies per $1 — 80.4% gross margin!"
            brightness={1.06}
          >
            <div
              style={{
                position: "absolute",
                left: 52,
                right: 52,
                top: 112,
                bottom: 98,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div
                style={{
                  backgroundColor: NBE_COLORS.ink,
                  color: "#FFFFFF",
                  borderLeft: `8px solid ${NBE_COLORS.red}`,
                  padding: "16px 22px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                  CINEMARK (CNK) FY2025 CONCESSION LEDGER
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 50, fontWeight: 800, lineHeight: 0.98, marginTop: 6 }}>
                  $1.23B SALES · 80.4% GROSS MARGIN
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <div
                  style={{
                    backgroundColor: "#FFFFFF",
                    border: `3px solid ${NBE_COLORS.ink}`,
                    padding: "18px 24px",
                    boxShadow: "8px 8px 0px rgba(17,17,17,0.12)",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>
                    RAW CORN, COOKING OIL &amp; STRIPED TUBS
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 42, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 4 }}>
                    $240.5M SUPPLIES (19.6% COGS)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 2 }}>
                    Physical ingredients and paper buckets cost under twenty cents per dollar sold.
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: "#FFFFFF",
                    border: `3px solid ${NBE_COLORS.red}`,
                    borderTop: `8px solid ${NBE_COLORS.red}`,
                    padding: "18px 24px",
                    boxShadow: "8px 8px 0px rgba(215,38,30,0.14)",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                    SNACK COUNTER GROSS PROFIT KEPT
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 42, fontWeight: 800, color: NBE_COLORS.red, marginTop: 4 }}>
                    $986.7M KEPT (80.40% GROSS MARGIN)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 2 }}>
                    Out-earned movie tickets ($667.7M GP) by +$319.0M (+47.8%) across FY2025.
                  </div>
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  backgroundColor: NBE_COLORS.receipt,
                  border: `2.5px solid ${NBE_COLORS.ink}`,
                  padding: "14px 20px",
                }}
              >
                <Img
                  src={staticFile("media/ep40/popcorn_tub_cutout.png")}
                  style={{ width: 88, height: 70, objectFit: "contain", flexShrink: 0 }}
                />
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                    SNACKS CARRY THE BUILDING
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: NBE_COLORS.ink }}>
                    Kept CNK solidly profitable: $333.2M OpInc (10.7%).
                  </div>
                </div>
              </div>
            </div>
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4067}>
            <SafeKicker label="AUDITED INCOME STATEMENT · CINEMARK HOLDINGS (CNK) FY2025 FORM 10-K" tone="red" />
            <PnLStatement
              filingTag="SEC FORM 10-K · CINEMARK HOLDINGS (CNK)"
              title="Concessions vs. Tickets"
              period="FY2025 (Audited)"
              unitNote="(USD in millions · CNK)"
              valueColLabel="FY2025"
              pctColLabel="MARGIN / %"
              x={88}
              y={174}
              width={1084}
              rotationDeg={0.3}
              startFrame={-18}
              framesPerRow={2}
              animateValues={false}
              circleRowIndex={4}
              circleStartFrame={6}
              rows={[
                { label: "Total Consolidated Revenue", value: "$3,115.0M", pct: "100.0% REV", isSubtotal: true },
                { label: "Ticket Gross Profit (After 56.8% Rent)", value: "$667.7M", pct: "43.2% GM" },
                { label: "Concession Revenue ($1.23B)", value: "$1,227.2M", pct: "39.4% REV", highlightRed: true },
                { label: "Less: Concession Supplies", value: "($240.5M)", pct: "19.6% COGS", indent: true },
                { label: "Concession Gross Profit", value: "$986.7M", pct: "80.4% GM", isSubtotal: true, highlightRed: true },
                { label: "Consolidated Operating Income", value: "$333.2M", pct: "10.7% OP", isTotal: true },
              ]}
            />

            <div
              style={{
                position: "absolute",
                left: 1204,
                right: 88,
                top: 174,
                backgroundColor: NBE_COLORS.ink,
                border: `3.5px solid ${NBE_COLORS.red}`,
                borderTop: `10px solid ${NBE_COLORS.red}`,
                padding: "28px 30px",
                color: "#FAFAF7",
                boxShadow: "10px 10px 0px rgba(17,17,17,0.16)",
                minHeight: 560,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                boxSizing: "border-box",
              }}
            >
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                  10-K FORENSIC VERDICT · LEGALENTITY=CNK
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 72, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 12 }}>
                  +$319.0M
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 800, color: NBE_SURFACES.ink.accentText, marginTop: 6 }}>
                  +47.8% MORE GROSS PROFIT FROM SNACKS
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: "rgba(250,250,247,0.90)", lineHeight: 1.34, marginTop: 16 }}>
                  Even though ticket revenue ($1,544.7M) exceeded snack sales ($1,227.2M), popcorn and drinks generated $986.7M in gross profit versus $667.7M from tickets.
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  borderTop: "2px dashed rgba(250,250,247,0.24)",
                  paddingTop: 16,
                  gap: 14,
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
                    CONSOLIDATED BOTTOM LINE
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 18, fontWeight: 700, color: "#FFFFFF", marginTop: 2 }}>
                    OpInc $333.2M (10.7%) · Net $138.2M
                  </div>
                </div>
                <Img
                  src={staticFile("media/ep40/popcorn_tub_cutout.png")}
                  style={{ width: 92, height: 92, objectFit: "contain", flexShrink: 0 }}
                />
              </div>
            </div>

            <LowerLedgerAnchor
              cutoutSrc="media/ep40/popcorn_tub_cutout.png"
              items={[
                { label: "CNK CONCESSIONS", value: "$1,227.2M ($240.5M COGS)" },
                { label: "SNACK VS TICKET GP", value: "$986.7M VS $667.7M", accent: true },
                { label: "CNK U.S. / PATRON", value: "$8.30 ALL PATRONS" },
              ]}
              bottom={80}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep40/broll/broll_14.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="PENNIES ON THE DOLLAR · RAW KERNELS TO 80.4% GROSS MARGIN"
          badgeText="$986.7M SNACK GROSS PROFIT"
          badgeSub="Concessions generated +47.8% more gross profit dollars than movie tickets."
          brightness={1.06}
        >
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={1090}
            y={170}
            width={720}
            height={226}
            label="CNK FY25 10-K: $986.7M SNACK GP VS. $667.7M TICKET GP"
            color={NBE_COLORS.red}
            startFrame={8}
            durationFrames={130}
            seed={4068}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4069}>
            <SafeKicker label="THE GROSS PROFIT INVERSION · WHY SNACKS CARRY CINEMARK" tone="red" />
            <MarkerWaterfallChart
              title="SNACKS BEAT MOVIE TICKETS BY *+$319.0M* IN GROSS PROFIT (*+47.8%*)"
              subtitle="Cinemark Holdings (CNK) FY2025 Form 10-K gross profit comparison: Admissions vs. Concessions (USD in millions)"
              surface="ink"
              x={88}
              y={172}
              width={1744}
              height={578}
              startFrame={-14}
              seed={4069}
              steps={[
                {
                  label: "Ticket Gross Profit (43.2% GM)",
                  delta: 667.7,
                  displayValue: "$667.7M",
                  kind: "start",
                },
                {
                  label: "Snack Margin Advantage (+47.8%)",
                  delta: 319.0,
                  displayValue: "+$319.0M",
                  kind: "positive",
                  isRed: true,
                },
                {
                  label: "Concession Gross Profit (80.4% GM)",
                  delta: 986.7,
                  displayValue: "$986.7M",
                  kind: "total",
                  isRed: true,
                },
              ]}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/cash_brick_cutout.png"
              items={[
                { label: "TICKET GROSS PROFIT", value: "$667.7M (43.23% GM)" },
                { label: "SNACK GROSS PROFIT", value: "$986.7M (80.40% GM)", accent: true },
                { label: "CNK OPERATING INC.", value: "$333.2M (10.7% OF REV)" },
              ]}
              bottom={90}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_open_loop_two (1679..2244) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4070}>
              <SafeKicker label="AMC ENTERTAINMENT (AMC) FY2025 FORM 10-K · IDENTICAL 80.4% SNACK MARGIN" tone="red" />
              <MarkerSplitBar
                title="AMC FY2025 FOOD &amp; BEVERAGE: *80.4%* GROSS MARGIN (*$1,344.3M* GP)"
                subtitle="AMC FY2025 Form 10-K (filed Feb 23, 2026): $1,671.3M F&B revenue minus $327.0M F&B cost across 219.4M global patrons"
                x={88}
                y={170}
                width={1744}
                height={320}
                surface="cream"
                startFrame={-12}
                seed={4070}
                segments={[
                  { label: "AMC F&B Gross Profit ($1,344.3M · 80.43%)", value: 80.43, displayValue: "80.4% F&B GM", isRed: true },
                  { label: "AMC F&B Supplies Cost ($327.0M · 19.57%)", value: 19.57, displayValue: "19.6% COGS" },
                ]}
              />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  bottom: 244,
                  backgroundColor: NBE_COLORS.ink,
                  border: `3.5px solid ${NBE_COLORS.red}`,
                  borderTop: `8px solid ${NBE_COLORS.red}`,
                  padding: "20px 28px",
                  color: "#FAFAF7",
                  boxShadow: "0 16px 34px rgba(17,17,17,0.22)",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 10 }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                    AMC FY2025 SPEND ACROSS ALL PATRONS · U.S. MARKETS (155.8M PATRONS)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 900, color: "#FFFFFF" }}>
                    $8.57 U.S. F&amp;B / PATRON ($7.62 GLOBAL)
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.92)", lineHeight: 1.32 }}>
                  AMC averaged $8.57 in food and beverage revenue across every U.S. moviegoer (including patrons who bought nothing) — cushioning razor-thin theater margins (-$17.4M operating loss).
                </div>
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/ep40/popcorn_tub_cutout.png"
                items={[
                  { label: "AMC F&B GROSS MARGIN", value: "80.43% ($1,344.3M GP)", accent: true },
                  { label: "AMC U.S. F&B / PATRON", value: "$8.57 (ALL 155.8M)", accent: true },
                  { label: "AMC OPERATING INCOME", value: "-$17.4M (RAZOR-THIN)" },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4071}>
            <SafeKicker label="INDUSTRY-WIDE CONCESSION LEVERAGE · EVERY +$0.50 STEP IS ~80% GROSS PROFIT" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 214,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                gap: 36,
              }}
            >
              <SplitFlapCounterNBE
                label="AMC F&B GROSS MARGIN"
                fromValue="51.9%"
                toValue="80.4%"
                flipFrame={6}
                flipDuration={10}
                tone="red"
                width={548}
                fontSize={86}
              />
              <SplitFlapCounterNBE
                label="AMC U.S. F&B / PATRON"
                fromValue="$7.62"
                toValue="$8.57"
                flipFrame={14}
                flipDuration={10}
                tone="ink"
                width={548}
                fontSize={86}
              />
              <SplitFlapCounterNBE
                label="CNK U.S. CONC. / PATRON"
                fromValue="$7.89"
                toValue="$8.30"
                flipFrame={22}
                flipDuration={10}
                tone="paper"
                width={548}
                fontSize={86}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/cash_brick_cutout.png"
              tag="PURE MARGIN FLOW-THROUGH"
              caption="Because extra popped corn and a slightly wider tub cost pennies, a decoy upgrade drops almost pure cash onto fixed rent."
              left={88}
              bottom={244}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/share_cert_cutout.png"
              tag="ALL-PATRONS DENOMINATOR VERIFIED"
              caption="Both CNK ($8.30 U.S.) and AMC ($8.57 U.S. / $7.62 global) divide snack revenue across every ticketed patron."
              right={88}
              bottom={244}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep40/popcorn_tub_cutout.png"
              items={[
                { label: "CNK CONCESSION GM", value: "80.40% (FY25 10-K)", accent: true },
                { label: "AMC F&B GROSS MARGIN", value: "80.43% (FY25 10-K)", accent: true },
                { label: "UPGRADE ECONOMICS", value: "NEAR-PURE CASH LIFT" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4072}>
            <SafeKicker label="TWO MULTIPLEX GIANTS · ONE IDENTICAL 80.4% SNACK ENGINE" tone="ink" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep40/popcorn_tub_cutout.png"
              x={720}
              y={204}
              cutoutWidth={436}
              rotationDeg={-3}
              startFrame={-10}
              callouts={[
                {
                  fromX: 550,
                  fromY: 360,
                  toX: 740,
                  toY: 382,
                  label: "CNK FY25: 80.40% GM ($986.7M GP)",
                  noteX: 96,
                  noteY: 226,
                  curveOffset: -26,
                  startFrame: -16,
                },
                {
                  fromX: 1270,
                  fromY: 310,
                  toX: 1125,
                  toY: 360,
                  label: "AMC FY25: 80.43% GM ($1,344.3M GP)",
                  noteX: 1292,
                  noteY: 224,
                  curveOffset: 24,
                  startFrame: -12,
                },
                {
                  fromX: 1260,
                  fromY: 530,
                  toX: 1110,
                  toY: 492,
                  label: "AMC U.S. PATRONS: $8.57 F&B / HEAD",
                  noteX: 1292,
                  noteY: 496,
                  curveOffset: -24,
                  startFrame: -8,
                },
              ]}
            />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                bottom: 240,
                backgroundColor: NBE_COLORS.ink,
                borderLeft: `9px solid ${NBE_COLORS.red}`,
                padding: "16px 26px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 20,
                boxShadow: "0 14px 30px rgba(17,17,17,0.22)",
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 27, fontStyle: "italic", fontWeight: 700, color: "#FAFAF7" }}>
                If decoy pricing prints 80% gross-margin upgrades so reliably — why did 27 modern lab replications fail?
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, whiteSpace: "nowrap" }}>
                2014 JMR SHOCK
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/thermal_receipt_cutout.png"
              items={[
                { label: "MULTIPLEX PROOF", value: "80.4% GROSS MARGIN" },
                { label: "MODERN LAB TWIST", value: "27 TRIALS FAILED", accent: true },
                { label: "UP NEXT", value: "DECOYS VS. COMPROMISE" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={12}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={4073}>
              <SafeKicker label="OPEN LOOP · WHY 27 MODERN EXPERIMENTS WATCHED DECOYS FAIL" tone="ink" />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 202,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "stretch",
                  gap: 38,
                }}
              >
                <HeroMetricCard tag="MULTIPLEX SNACK GM" sub="CNK & AMC FY25 10-K!" accent="light" width={510} startFrame={-12}>
                  80.4%
                </HeroMetricCard>
                <HeroMetricCard tag="MODERN LAB REPLICATIONS" sub="Zero decoy wins recorded!" accent="ink" width={510} startFrame={-12}>
                  <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                    0 OF 27
                  </RedPenWrap>
                </HeroMetricCard>
                <HeroMetricCard tag="THE BOUNDARY PUZZLE" sub="When do decoys backfire?" accent="light" width={510} startFrame={-12}>
                  <RedPenWrap mode="circle" padY={10} color={NBE_COLORS.red} startFrame={12}>
                    WHY?
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/ep40/popcorn_tub_cutout.png"
                tag="WORKS AT THE CONCESSION BOARD"
                caption="On overhead theater signs and MIT subscription ladders, dominated decoys unlock massive top-tier upgrades."
                left={88}
                bottom={244}
                width={844}
              />
              <CutoutSpecimenStrip
                src="media/ep40/menu_stamp_cutout.png"
                tag="CHAPTERS 05 & 06 · THE HIDDEN BOUNDARY"
                caption="First we separate pure decoys from compromise ladders — then expose why 27 perceptual lab tests scored zero wins."
                right={88}
                bottom={244}
                width={844}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/gavel_cutout.png"
                items={[
                  { label: "THEATER SNACK GM", value: "80.4% (CNK & AMC)" },
                  { label: "AMC U.S. / PATRON", value: "$8.57 F&B REVENUE" },
                  { label: "LAB MYSTERY NEXT", value: "0 / 27 WINS EXPLAINED", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
    </AbsoluteFill>
  );
};
