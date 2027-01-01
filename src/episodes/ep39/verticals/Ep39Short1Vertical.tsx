import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { BrollFloatingStatChartNBE, BrollStickerPopupNBE } from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import {
  CutoutSpecimenStrip,
  MotionHold,
  SourceBadge,
  VerticalEvidenceStrip,
} from "../../../components/nbe/EpisodeEditorialKit";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import {
  SAFE_9X16,
  VerticalCaptionBand,
  VerticalForensicSlab,
  VerticalFullBleedBroll,
  VerticalProgressBar,
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { CampusTuitionScaleDiorama } from "../components/CampusTuitionScaleDiorama";
import { CreditPassThroughBoard } from "../../../components/nbe/CreditPassThroughBoard";
import { buildVerticalBlooms, buildVerticalSfx, getEp39Vertical, getVBeat } from "./verticalHelpers";

const CLIP = getEp39Vertical("short1");
const B1 = getVBeat(CLIP, "b01_hook"); // 0..116 (116f)
const B2 = getVBeat(CLIP, "b02_loan_paradox"); // 116..276 (160f)
const B3 = getVBeat(CLIP, "b03_ny_fed_engine"); // 276..858 (582f)
const B4 = getVBeat(CLIP, "b04_loop_turn"); // 858..1078 (220f)

// Beat 1 (116f): Hook — "How can your extra loan dollar / still cost 60 cents more?"
const B1_S0_DUR = 70; // 0..70 (broll_01 classical campus hall + desk_calculator_cutout)
const B1_S1_DUR = B1.durationFrames - B1_S0_DUR; // 46f: 70..116 (ink +60¢ PER $1 LOAN slab)

// Beat 2 (160f): Loan Paradox — "Federal student loans were built to make college affordable / Yet real tuition tripled since 1980."
const B2_S0_DUR = 84; // 116..200 (broll_02 modern limestone campus + graduation_cap_cutout)
const B2_S1_DUR = B2.durationFrames - B2_S0_DUR; // 76f: 200..276 (cream $5,999 → $17,996 / 3.00× REAL slab)

// Beat 3 (582f): NY Fed Pass-Through Engine — 6 rapid shots showcasing 5,560 schools, native unscaled CreditPassThroughBoard, 60¢ vs 20¢ bar chart, MarkerSplitBar & debt flip
const B3_S0_DUR = 100; // 276..376 (broll_04 aerial university quad + diploma_scroll_cutout)
const B3_S1_DUR = 110; // 376..486 (cream HERO native unscaled CreditPassThroughBoard width={760} compact="vertical")
const B3_S2_DUR = 106; // 486..592 (broll_06 lecture students + BrollFloatingStatChartNBE tone="ink")
const B3_S3_DUR = 88; // 592..680 (ink MarkerSplitBar ~60¢ Sub / ~40¢ Relief + ~20¢ Unsub / Pell insig.)
const B3_S4_DUR = 100; // 680..780 (broll_08 university library + cash_brick_cutout)
const B3_S5_DUR = B3.durationFrames - B3_S0_DUR - B3_S1_DUR - B3_S2_DUR - B3_S3_DUR - B3_S4_DUR; // 78f: 780..858 (ink SplitFlapCounterNBE HERA cap hike & $1.7T debt)

// Beat 4 (220f): Loop Turn — Bright Studio 3D CampusTuitionScaleDiorama + settled crimson summary slab
const B4_S0_DUR = 114; // 858..972 (Bright Studio 3D CampusTuitionScaleDiorama mode="loan_loop" 9:16)
const B4_S1_DUR = B4.durationFrames - B4_S0_DUR; // 106f: 972..1078 (crimson settled LOAN LOOP slab)

/**
 * Strictly disjoint Short 1 B-roll pool (ONLY broll_01, broll_02, broll_04, broll_06, broll_08; 1 mount each, zero overlap with Short 2):
 * B1_S0(70, broll_01) + B2_S0(84, broll_02) + B3_S0(100, broll_04) + B3_S2(106, broll_06) + B3_S4(100, broll_08)
 * = 460f (42.7% of 1078f).
 */
export const brollDurationFrames = 460;

/** Aligns VerticalEvidenceStrip cleanly inside SAFE_9X16 (x: 72..888) below VerticalProgressBar (top: 298). */
const SafeEvidenceStrip: React.FC<{ badge: string; sourceRight: string }> = ({ badge, sourceRight }) => (
  <div
    style={{
      position: "absolute",
      left: 12,
      top: 0,
      width: SAFE_9X16.width + 120,
      height: 380,
      pointerEvents: "none",
      zIndex: 34,
    }}
  >
    <VerticalEvidenceStrip badge={badge} sourceRight={sourceRight} top={298} />
  </div>
);

export const Ep39Short1Vertical: React.FC = () => {
  const b1S1Start = B1.startFrame + B1_S0_DUR;
  const b2S1Start = B2.startFrame + B2_S0_DUR;

  const b3S1Start = B3.startFrame + B3_S0_DUR;
  const b3S2Start = b3S1Start + B3_S1_DUR;
  const b3S3Start = b3S2Start + B3_S2_DUR;
  const b3S4Start = b3S3Start + B3_S3_DUR;
  const b3S5Start = b3S4Start + B3_S4_DUR;

  const b4S1Start = B4.startFrame + B4_S0_DUR;

  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.2, durationFrames: 16 },
    { frame: b1S1Start + 2, src: "audio/sfx/sfx_card_slap.wav", volume: 0.2, durationFrames: 16 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
    { frame: b2S1Start + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
    { frame: b3S1Start + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
    { frame: b3S2Start + 2, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 16 },
    { frame: b3S3Start + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
    { frame: b3S5Start + 8, src: "audio/sfx/metal_clank.wav", volume: 0.18, durationFrames: 16 },
    { frame: B4.startFrame + 2, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 16 },
    { frame: b4S1Start + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CLIP.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_b.mp3"
        bgmMode="embedded"
        totalFrames={CLIP.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.32}
        pauseBloomWindows={buildVerticalBlooms(CLIP.beats)}
        silenceDips={[
          { startFrame: 252, endFrame: 268, fadeFrames: 4 },
          { startFrame: 832, endFrame: 847, fadeFrames: 4 },
        ]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: b01_hook (0..116) */}
      <Sequence from={B1.startFrame} durationInFrames={B1_S0_DUR}>
        <VerticalFullBleedBroll
          src="media/ep39/broll/broll_01.mp4"
          kicker="NY FED SR 733 · RFS 2019"
          headline="+60¢ PER $1"
          markerSub="Why extra loans hike tuition."
          startFrom={0}
          objectPosition="50% center"
          durationFrames={B1_S0_DUR}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep39/desk_calculator_cutout.png"
            label="+60¢ PER $1 CAP HIKE"
            sublabel="Subsidized loan capture!"
            position="bottom-left"
            stickerSize={114}
            vertical
            startFrame={-6}
            durationFrames={B1_S0_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={b1S1Start} durationInFrames={B1_S1_DUR}>
        <VerticalForensicSlab
          revealStartFrame={-14}
          surface="ink"
          eyebrow="FEDERAL CREDIT PASS-THROUGH"
          title="+60¢ PER $1 LOAN"
          sub="Every extra loan dollar hikes sticker tuition!"
          sourceRight="NY FED SR 733 · RFS 2019"
          rows={[
            { label: "Subsidized Loan Pass-Through", value: "~60¢ / $1", accent: true },
            { label: "Unsubsidized Loan Pass-Through", value: "~20¢ / $1" },
            { label: "Offsetting Campus Grant Rise", value: "$0 (NO OFFSET)", accent: true },
          ]}
          footer="LUCCA, NADAULD & SHEN (NY FED SR 733 / RFS 2019 · 5,560 SCHOOLS)"
          bottomCallout={{
            label: "THE CREDIT PARADOX",
            note: "Higher borrowing ceilings lift sticker prices faster than aid",
            metric: "+60¢",
          }}
        >
          <SafeEvidenceStrip badge="LOAN CAPS ADD +60¢ PER $1" sourceRight="NY FED SR 733 · RFS 2019" />
        </VerticalForensicSlab>
      </Sequence>

      {/* Beat 2: b02_loan_paradox (116..276) */}
      <Sequence from={B2.startFrame} durationInFrames={B2_S0_DUR}>
        <VerticalFullBleedBroll
          src="media/ep39/broll/broll_02.mp4"
          kicker="NCES TABLE 330.10 · 2023-24 USD"
          headline="3.00× REAL"
          markerSub="Built for access — yet bills tripled."
          startFrom={0}
          objectPosition="50% center"
          durationFrames={B2_S0_DUR}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep39/graduation_cap_cutout.png"
            label="REAL TUITION TRIPLED"
            sublabel="$5,999 → $17,996 since 1980!"
            position="bottom-left"
            stickerSize={114}
            vertical
            startFrame={-6}
            durationFrames={B2_S0_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={b2S1Start} durationInFrames={B2_S1_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <VerticalForensicSlab
            revealStartFrame={-14}
            surface="cream"
            eyebrow="NCES DIGEST · 1980-81 → 2023-24"
            title="$5,999 → $17,996"
            sub="Real 4-year tuition tripled after inflation!"
            sourceRight="NCES TABLE 330.10"
            rows={[
              { label: "All 4-Yr Tuition (2023-24 USD)", value: "$5,999 → $17,996", accent: true },
              { label: "Public 4-Yr Tuition (Real)", value: "$2,872 → $9,872", accent: true },
              { label: "Private Nonprofit 4-Yr", value: "$12,925 → $39,408" },
            ]}
            footer="NCES TABLE 330.10 (CONSTANT 2023-24 CPI-U DOLLARS · 3.00× REAL)"
            bottomCallout={{
              label: "44-YEAR REAL SURGE",
              note: "All 4-yr T&F rose 3.00× real (public 3.44×; private NP 3.05×)",
              metric: "3.00×",
            }}
          >
            <SafeEvidenceStrip badge="$5,999 → $17,996 · 3.00× REAL" sourceRight="NCES TABLE 330.10" />
          </VerticalForensicSlab>
        </BeatTransitionWrap>
      </Sequence>

      {/* Beat 3: b03_ny_fed_engine (276..858) */}
      {/* Sub 0: broll_04 (5,560 colleges tracked) */}
      <Sequence from={B3.startFrame} durationInFrames={B3_S0_DUR}>
        <VerticalFullBleedBroll
          src="media/ep39/broll/broll_04.mp4"
          kicker="NY FED PANEL · 5,560 COLLEGES"
          headline="5,560 SCHOOLS"
          markerSub="Tracked after Congress lifted loan caps."
          startFrom={0}
          objectPosition="50% center"
          durationFrames={B3_S0_DUR}
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep39/diploma_scroll_cutout.png"
            label="HERA 2007-08 · ECASLA 08-09"
            sublabel="First federal cap hike since 1992!"
            position="bottom-left"
            stickerSize={114}
            vertical
            startFrame={-6}
            durationFrames={B3_S0_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      {/* Sub 1: HERO Native Unscaled CreditPassThroughBoard compact="vertical" width={760} */}
      <Sequence from={b3S1Start} durationInFrames={B3_S1_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream" vertical>
            <SafeEvidenceStrip badge="EP39 CREDIT PASS-THROUGH BOARD" sourceRight="NY FED SR 733 · RFS 2019" />
            <MotionHold seed={391}>
              <div
                style={{
                  position: "absolute",
                  left: SAFE_9X16.left + 28,
                  top: 364,
                  width: 760,
                }}
              >
                <CreditPassThroughBoard
                  width={760}
                  compact="vertical"
                  startFrame={-20}
                  stampFrame={8}
                  modelBadge="CREDIT AUDIT"
                  sourceTag="NY FED SR 733 · RFS 2019"
                  headline="Every +$1 Cap Adds *~60¢* to Tuition"
                  leftHeader="SUPPLY-CONSTRAINED FUNNEL"
                  leftBadge="5,560 SCHOOLS"
                  injectionLabel="SUBSIDIZED LOAN CAP HIKE"
                  injectionValue="+$1.00 CAP"
                  bottleneckLabel="FIXED SEATS · INELASTIC SUPPLY"
                  capturedPct={60}
                  capturedLabel="STICKER CAPTURE"
                  capturedValue="~60¢"
                  remainderLabel="NET BORROWER RELIEF"
                  remainderValue="~40¢"
                  nuanceNote="RFS 2019: Pell pass-through positive but statistically insignificant."
                  rightHeader="PASS-THROUGH LEDGER"
                  rightBadge="ZERO GRANT OFFSET"
                  stampLabel="LOAN LOOP"
                  stampSub="+60¢ / $1"
                  footerLeft="Lucca, Nadauld & Shen (NY Fed SR 733 / RFS 2019) · NCES 330.10"
                />
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* Sub 2: broll_06 + BrollFloatingStatChartNBE tone="ink" */}
      <Sequence from={b3S2Start} durationInFrames={B3_S2_DUR}>
        <VerticalFullBleedBroll
          src="media/ep39/broll/broll_06.mp4"
          kicker="RFS 2019 · LOAN PASS-THROUGH"
          headline="60¢ VS 20¢"
          markerSub="Subsidized caps pass through 3× harder."
          startFrom={0}
          objectPosition="54% center"
          durationFrames={B3_S2_DUR}
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="TUITION HIKE PER +$1 AID"
            unitLabel="RFS 2019"
            bars={[
              { label: "Subsidized Loans", value: 60, displayValue: "~60¢", isRed: true },
              { label: "Unsubsidized Loans", value: 20, displayValue: "~20¢" },
              { label: "Pell Grants (Published)", value: 8, displayValue: "Insig." },
            ]}
            position="bottom-left"
            tone="ink"
            vertical
            startFrame={-6}
            durationFrames={B3_S2_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      {/* Sub 3: MarkerSplitBar on ink (~60¢ Sub / ~20¢ Unsub / Pell insig.) */}
      <Sequence from={b3S3Start} durationInFrames={B3_S3_DUR}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="ink" vertical>
            <SafeEvidenceStrip badge="~60¢ SUB · ~20¢ UNSUB · PELL INSIG." sourceRight="NY FED SR 733 · RFS 2019" />
            <MarkerSplitBar
              title="WHERE EACH *+$1.00* GOES"
              subtitle="Subsidized federal loan cap split across 5,560 colleges"
              segments={[
                { label: "STICKER CAPTURE", value: 60, displayValue: "~60¢", isRed: true },
                { label: "NET RELIEF", value: 40, displayValue: "~40¢" },
              ]}
              surface="ink"
              x={SAFE_9X16.left + 8}
              y={376}
              width={SAFE_9X16.width - 16}
              height={356}
              startFrame={-10}
              seed={392}
            />
            <div
              style={{
                position: "absolute",
                left: SAFE_9X16.left + 8,
                top: 762,
                width: SAFE_9X16.width - 16,
                backgroundColor: "#14161C",
                border: "2.5px solid rgba(250,250,247,0.3)",
                borderLeft: `8px solid ${NBE_SURFACES.ink.accentText}`,
                padding: "18px 22px",
                boxSizing: "border-box",
              }}
            >
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 15,
                  fontWeight: 800,
                  letterSpacing: 1.5,
                  color: NBE_SURFACES.ink.accentText,
                }}
              >
                EMPIRICAL PASS-THROUGH BENCHMARKS · RFS 2019
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  marginTop: 10,
                  borderBottom: "1.5px dashed rgba(255,255,255,0.22)",
                  paddingBottom: 8,
                }}
              >
                <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: "#FAFAF7" }}>
                  Unsubsidized Loan Hike (+$2,000)
                </span>
                <span
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 34,
                    fontWeight: 700,
                    color: NBE_SURFACES.ink.accentText,
                  }}
                >
                  ~20¢ / $1
                </span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 8 }}>
                <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: "#FAFAF7" }}>
                  Pell Grants (Published RFS 2019)
                </span>
                <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, color: "#FAFAF7" }}>
                  INSIGNIFICANT
                </span>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/ep39/desk_calculator_cutout.png"
              tag="ZERO GRANT OFFSET"
              caption="Schools absorbed larger borrowing limits into list tuition without raising campus grants."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="RFS 2019"
              text="Lucca, Nadauld & Shen · 5,560 Title IV Colleges"
              left={SAFE_9X16.left + 8}
              bottom={636}
              dark
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* Sub 4: broll_08 (Campuses absorbed borrowing ceilings without raising grants) */}
      <Sequence from={b3S4Start} durationInFrames={B3_S4_DUR}>
        <VerticalFullBleedBroll
          src="media/ep39/broll/broll_08.mp4"
          kicker="ZERO GRANT OFFSET · RFS 2019"
          headline="HIGHER LIST"
          markerSub="Bigger loan ceilings lift list prices."
          startFrom={0}
          objectPosition="50% center"
          durationFrames={B3_S4_DUR}
          brightness={1.12}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/cash_brick_cutout.png"
            label="NO GRANT OFFSET FOUND"
            sublabel="Steepest at private & pricey schools!"
            position="bottom-left"
            stickerSize={114}
            vertical
            startFrame={-6}
            durationFrames={B3_S4_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      {/* Sub 5: SplitFlapCounterNBE on ink — HERA Cap Hike & Federal Student Debt */}
      <Sequence from={b3S5Start} durationInFrames={B3_S5_DUR}>
        <GraphPaperDesk surface="ink" vertical>
          <SafeEvidenceStrip badge="CEILINGS UP → DEBT BALANCE UP" sourceRight="HERA 2007 · FSA SEP 2026" />
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left + 38,
              top: 394,
              display: "flex",
              flexDirection: "column",
              gap: 34,
            }}
          >
            <SplitFlapCounterNBE
              label="FRESHMAN SUBSIDIZED CAP (HERA 2007-08)"
              fromValue="$2,625 CAP"
              toValue="$3,500 CAP"
              flipFrame={8}
              flipDuration={10}
              tone="ink"
              width={740}
              fontSize={74}
            />
            <SplitFlapCounterNBE
              label="FEDERAL STUDENT DEBT (2004 → SEP 2026)"
              fromValue="$364B DEBT"
              toValue="$1.7T DEBT"
              flipFrame={16}
              flipDuration={10}
              tone="red"
              width={740}
              fontSize={74}
            />
          </div>
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left + 8,
              top: 856,
              width: SAFE_9X16.width - 16,
              backgroundColor: "#14161C",
              border: "2.5px solid rgba(250,250,247,0.3)",
              borderLeft: `8px solid ${NBE_SURFACES.ink.accentText}`,
              padding: "16px 22px",
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: 15,
                fontWeight: 800,
                letterSpacing: 1.4,
                color: NBE_SURFACES.ink.accentText,
              }}
            >
              FEDERAL DEBT ESCALATOR · FSA DATA CENTER
            </div>
            <div
              style={{
                fontFamily: NBE_FONTS.body,
                fontSize: 20,
                fontWeight: 600,
                color: "#FAFAF7",
                marginTop: 8,
                lineHeight: 1.3,
              }}
            >
              42.8M federal recipients owe &gt;$1.7T as of Sep 2026 (4.56× nominal vs 2004 NY Fed baseline).
            </div>
          </div>
          <CutoutSpecimenStrip
            src="media/ep39/graduation_cap_cutout.png"
            tag="KC FED MACRO CHECK"
            caption="Gordon & Hedlund attribute ~40% of 1987–2010 tuition growth to higher borrowing limits."
            left={SAFE_9X16.left + 8}
            bottom={698}
            width={SAFE_9X16.width - 16}
          />
          <SourceBadge
            tag="FSA · KC FED"
            text=">$1.7T Federal Debt (42.8M) · KC Fed Q1 2019"
            left={SAFE_9X16.left + 8}
            bottom={636}
            dark
          />
        </GraphPaperDesk>
      </Sequence>

      {/* Beat 4: b04_loop_turn (858..1078) — Bright Studio 3D CampusTuitionScaleDiorama + settled crimson summary */}
      <Sequence from={B4.startFrame} durationInFrames={B4_S0_DUR}>
        <AbsoluteFill style={{ backgroundColor: "#F6F3EC" }}>
          <CampusTuitionScaleDiorama
            width={1080}
            height={1920}
            mode="loan_loop"
            zoomScale={0.72}
            showCallouts={false}
            showLedgerGrid={false}
            sweepDurationFrames={B4_S0_DUR}
            editorialLayer={{
              showLedgerGrid: true,
              avoidRects: [{ x: 180, y: 740, w: 720, h: 350 }],
              notes: [
                {
                  badge: "CREDIT CAP UP",
                  text: "+$1.00 loan limit\nHERA & ECASLA",
                  x: SAFE_9X16.left + 12,
                  y: 454,
                  arrowStartX: 222,
                  arrowStartY: 572,
                  targetX: 390,
                  targetY: 838,
                  curveOffset: 24,
                  startFrame: -12,
                  fontSize: 32,
                  maxWidth: 336,
                  seed: 393,
                },
                {
                  badge: "STICKER CAPTURE",
                  text: "~60¢ absorbed\nZero grant offset",
                  x: SAFE_9X16.left + 444,
                  y: 454,
                  arrowStartX: 684,
                  arrowStartY: 572,
                  targetX: 708,
                  targetY: 838,
                  curveOffset: -26,
                  startFrame: -6,
                  fontSize: 32,
                  maxWidth: 348,
                  seed: 394,
                },
              ],
              miniChart: {
                title: "PASS-THROUGH / $1",
                unitLabel: "RFS 2019",
                bars: [
                  { label: "Subsidized Loans", value: 60, displayValue: "~60¢", isRed: true },
                  { label: "Unsubsidized", value: 20, displayValue: "~20¢" },
                  { label: "Pell Grants", value: 8, displayValue: "Insig." },
                ],
                position: "bottom-left",
                tone: "ink",
                startFrame: -12,
                durationFrames: B4_S0_DUR + 30,
                width: 396,
              },
              stamp: {
                topLabel: "U.S. FSA · SEP 2026",
                text: ">$1.7T DEBT",
                subLabel: "42.8M RECIPIENTS",
                x: 500,
                y: 1124,
                width: 376,
                rotationDeg: -2.0,
                startFrame: -12,
              },
            }}
          />
          <SafeEvidenceStrip badge="THE CREDIT-CAPTURE LOOP" sourceRight="NY FED SR 733 · FSA 2026" />
          <SourceBadge
            tag="NY FED / FSA"
            text="~60¢ Sub Pass-Through · >$1.7T Federal Debt (42.8M)"
            left={SAFE_9X16.left + 8}
            bottom={636}
          />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={b4S1Start} durationInFrames={B4_S1_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <VerticalForensicSlab
            revealStartFrame={-20}
            surface="crimson"
            eyebrow="THE LOAN LOOP · FORENSIC AUDIT"
            title="CAP → STICKER → DEBT"
            sub="Credit grows, sticker takes 60¢, debt climbs!"
            sourceRight="NY FED · NCES · FSA"
            rows={[
              { label: "Subsidized Cap Pass-Through", value: "~60¢ PER $1", accent: true },
              { label: "Real 4-Yr Tuition (1980–24)", value: "3.00× ($17,996)" },
              { label: "Federal Student Loan Debt", value: ">$1.7T (42.8M)", accent: true },
            ]}
            footer="LUCCA-NADAULD-SHEN RFS 2019 · NCES 330.10 · U.S. FSA SEP 2026"
            bottomCallout={{
              label: "THE LOAN LOOP",
              note: "Cap up → Sticker up → Debt climbs faster",
              metric: "+60¢",
            }}
          >
            <SafeEvidenceStrip badge="THE LOAN LOOP: CAP → STICKER → DEBT" sourceRight="NY FED · NCES · FSA" />
          </VerticalForensicSlab>
        </BeatTransitionWrap>
      </Sequence>

      <VerticalCaptionBand words={CLIP.words} />
      <VerticalProgressBar totalFrames={CLIP.durationFrames} />
    </AbsoluteFill>
  );
};
