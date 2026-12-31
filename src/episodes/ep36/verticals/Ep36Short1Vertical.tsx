import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import { BrollFloatingStatChartNBE, BrollStickerPopupNBE } from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import {
  CutoutSpecimenStrip,
  MotionHold,
  SourceBadge,
  VerticalEvidenceStrip,
} from "../../../components/nbe/EpisodeEditorialKit";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { EditorialBarChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import {
  SAFE_9X16,
  VerticalCaptionBand,
  VerticalForensicSlab,
  VerticalFullBleedBroll,
  VerticalProgressBar,
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { BubbleReEntryTrapBoard } from "../../../components/nbe/BubbleReEntryTrapBoard";
import { buildVerticalBlooms, buildVerticalSfx, getEp36Vertical, getVBeat } from "./verticalHelpers";

const CLIP = getEp36Vertical("short1");
const B1 = getVBeat(CLIP, "b01_hook"); // 0..258 (258f)
const B2 = getVBeat(CLIP, "b02_mint_exit"); // 258..646 (388f)
const B3 = getVBeat(CLIP, "b03_june_fomo"); // 646..1208 (562f)
const B4 = getVBeat(CLIP, "b04_loop_turn"); // 1208..1467 (259f)

// Beat 1 (258f): 3 crisp sub-shots aligned to spoken clauses (all <= 88f / 2.93s)
const B1_S0_DUR = 86; // 0..86 (broll_01)
const B1_S1_DUR = 84; // 86..170 (+£20K FIRST VerticalForensicSlab)
const B1_S2_DUR = B1.durationFrames - B1_S0_DUR - B1_S1_DUR; // 88f: 170..258 (broll_08)

// Beat 2 (388f): 4 tightly paced sub-shots (all <= 102f / 3.40s)
const B2_S0_DUR = 96; // 258..354 (Royal Mint credentials EditorialBarChart)
const B2_S1_DUR = 90; // 354..444 (broll_03)
const B2_S2_DUR = 100; // 444..544 (>£20K BANKED VerticalForensicSlab)
const B2_S3_DUR = B2.durationFrames - B2_S0_DUR - B2_S1_DUR - B2_S2_DUR; // 102f: 544..646 (broll_10)

// Beat 3 (562f): 6 alternating sub-shots showcasing HERO BubbleReEntryTrapBoard (all <= 104f / 3.47s)
const B3_S0_DUR = 98; // 646..744 (crimson CutoutStage callout-pin £350 -> £700 envy trap)
const B3_S1_DUR = 92; // 744..836 (broll_08 second pass, startFrom=68)
const B3_S2_DUR = 94; // 836..930 (ink EditorialBarChart: £350 exit vs £700 re-buy vs £1,050 peak)
const B3_S3_DUR = 88; // 930..1018 (broll_03 second pass, startFrom=70)
const B3_S4_DUR = 104; // 1018..1122 (HERO 9:16 BubbleReEntryTrapBoard compact="vertical")
const B3_S5_DUR = B3.durationFrames - B3_S0_DUR - B3_S1_DUR - B3_S2_DUR - B3_S3_DUR - B3_S4_DUR; // 86f: 1122..1208 (broll_01 second pass, startFrom=70)

// Beat 4 (259f): 3 crisp loop-turn shots (all <= 87f / 2.90s; ZERO promo end-card)
const B4_S0_DUR = 86; // 1208..1294 (cream Sitting-Still Paradox split card)
const B4_S1_DUR = 86; // 1294..1380 (broll_10 second pass, startFrom=72)
const B4_S2_DUR = B4.durationFrames - B4_S0_DUR - B4_S1_DUR; // 87f: 1380..1467 (settled final loop slab)

/**
 * Strictly disjoint Short 1 B-roll pool (ONLY broll_01, broll_03, broll_08, broll_10; zero overlap with Short 2):
 * B1_S0(86, broll_01) + B1_S2(88, broll_08)
 * + B2_S1(90, broll_03) + B2_S3(102, broll_10)
 * + B3_S1(92, broll_08@68) + B3_S3(88, broll_03@70) + B3_S5(86, broll_01@70)
 * + B4_S1(86, broll_10@72)
 * = 718f (48.9% of 1467f).
 */
export const brollDurationFrames = 718;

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

export const Ep36Short1Vertical: React.FC = () => {
  const b1S1Start = B1.startFrame + B1_S0_DUR;
  const b1S2Start = b1S1Start + B1_S1_DUR;

  const b2S1Start = B2.startFrame + B2_S0_DUR;
  const b2S2Start = b2S1Start + B2_S1_DUR;
  const b2S3Start = b2S2Start + B2_S2_DUR;

  const b3S1Start = B3.startFrame + B3_S0_DUR;
  const b3S2Start = b3S1Start + B3_S1_DUR;
  const b3S3Start = b3S2Start + B3_S2_DUR;
  const b3S4Start = b3S3Start + B3_S3_DUR;
  const b3S5Start = b3S4Start + B3_S4_DUR;

  const b4S1Start = B4.startFrame + B4_S0_DUR;
  const b4S2Start = b4S1Start + B4_S1_DUR;

  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/sfx_cha_ching.wav", volume: 0.18, durationFrames: 18 },
    { frame: b1S1Start + 2, src: "audio/sfx/sfx_card_slap.wav", volume: 0.2, durationFrames: 16 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
    { frame: b2S2Start + 2, src: "audio/sfx/sfx_card_slap.wav", volume: 0.2, durationFrames: 16 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
    { frame: b3S2Start + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
    { frame: b3S4Start + 2, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
    { frame: b4S2Start + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CLIP.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_b.mp3"
        bgmMode="embedded"
        totalFrames={CLIP.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.26}
        bgmOutroVol={0.32}
        pauseBloomWindows={buildVerticalBlooms(CLIP.beats)}
        silenceDips={[
          { startFrame: 622, endFrame: 642, fadeFrames: 4 },
          { startFrame: 1182, endFrame: 1204, fadeFrames: 4 },
        ]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: b01_hook (0..258) */}
      <Sequence from={B1.startFrame} durationInFrames={B1_S0_DUR}>
        <VerticalFullBleedBroll
          src="media/ep36/broll/broll_01.mp4"
          kicker="LONDON · SPRING 1720"
          headline="ISAAC NEWTON"
          markerSub="Not a clueless academic — a veteran trader."
          startFrom={0}
          objectPosition="38% center"
          durationFrames={B1_S0_DUR}
          brightness={1.08}
        >
          <BrollFloatingStatChartNBE
            title="1720 SOUTH SEA SWING"
            unitLabel="PER £100"
            bars={[
              { label: "Spring Exit (~Apr)", value: 350, displayValue: "£350" },
              { label: "June 25 Peak", value: 1050, displayValue: "£1,050", isRed: true },
              { label: "Dec 1720 Floor", value: 124, displayValue: "£124", isRed: true },
            ]}
            position="bottom-left"
            tone="ink"
            vertical
            startFrame={-6}
            durationFrames={B1_S0_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={b1S1Start} durationInFrames={B1_S1_DUR}>
        <VerticalForensicSlab
          revealStartFrame={-12}
          surface="ink"
          eyebrow="THE SPRING WINDFALL PARADOX"
          title="+£20K FIRST"
          sub="Banked a fortune in spring — then got trapped in -88%!"
          sourceRight="ODLYZKO 2019 · BOE"
          rows={[
            { label: "Start-1720 Portfolio", value: "~£32,000" },
            { label: "Spring Profit Booked", value: ">£20,000 GAIN", accent: true },
            { label: "Peak-to-Trough Crash", value: "-88% (£124)", accent: true },
          ]}
          footer="BANK OF ENGLAND TRANSFER LEDGERS · ODLYZKO (2019, ROYAL SOCIETY)"
          bottomCallout={{
            label: "THE REAL MYSTERY",
            note: "He beat the bubble once — before buying the top",
            metric: "-88%",
          }}
        >
          <SafeEvidenceStrip badge="THE SPRING WINDFALL PARADOX" sourceRight="ODLYZKO 2019 · BOE" />
        </VerticalForensicSlab>
      </Sequence>

      <Sequence from={b1S2Start} durationInFrames={B1_S2_DUR}>
        <VerticalFullBleedBroll
          src="media/ep36/broll/broll_08.mp4"
          kicker="EXCHANGE ALLEY · DEC 1720"
          headline="-88% CRASH"
          markerSub="How a smart early winner bought back at the peak."
          startFrom={0}
          objectPosition="35% center"
          durationFrames={B1_S2_DUR}
          brightness={1.1}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep36/newton_bust_cutout.png"
            label="TRAPPED AT THE PEAK"
            sublabel="£1,050 down to £124!"
            position="bottom-left"
            stickerSize={114}
            vertical
            startFrame={-6}
            durationFrames={B1_S2_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      {/* Beat 2: b02_mint_exit (258..646) */}
      <Sequence from={B2.startFrame} durationInFrames={B2_S0_DUR}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="cream" vertical>
            <SafeEvidenceStrip badge="ROYAL MINT CREDENTIALS · 1699–1727" sourceRight="ROYAL MINT · OXFORD" />
            <div style={{ position: "absolute", left: SAFE_9X16.left + 6, top: 368 }}>
              <EditorialBarChart
                title="NOT A *CLUELESS* ACADEMIC"
                subtitle="Newton's 1720 Royal Mint pay & dividends vs. Cambridge salary"
                rows={[
                  { label: "MINT MASTER", value: 2000, displayValue: "~£2,000/YR", isRed: true, note: "Ran Mint 28 yrs" },
                  { label: "DIVIDENDS", value: 1500, displayValue: "~£1,500/YR", note: "Shares & debt" },
                  { label: "CAMBRIDGE", value: 100, displayValue: "~£100/YR", note: "Academic pay" },
                ]}
                maxValue={2300}
                surface="cream"
                framed={false}
                width={SAFE_9X16.width - 12}
                height={506}
                startFrame={-10}
                rowStaggerFrames={6}
                barDurationFrames={14}
                seed={361}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/ep36/mint_scale_cutout.png"
              tag="LONDON TRADER SINCE 1712"
              caption="Fixed the gold guinea at 21s (1717) and held South Sea voting shares from 1712 onward."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="ROYAL MINT"
              text="Master 1699–1727 · South Sea Voter 1712 · ~£32K Start-1720"
              left={SAFE_9X16.left + 8}
              bottom={636}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={b2S1Start} durationInFrames={B2_S1_DUR}>
        <VerticalFullBleedBroll
          src="media/ep36/broll/broll_03.mp4"
          kicker="APRIL–MAY 1720 · SURGE TO £350"
          headline="SOLD AT £350"
          markerSub="South Sea nearly tripled from £128 in January."
          startFrom={0}
          objectPosition="35% center"
          durationFrames={B2_S1_DUR}
          brightness={1.08}
        >
          <BrollFloatingStatChartNBE
            title="SPRING PRICE SURGE"
            unitLabel="PER £100"
            bars={[
              { label: "Jan 1720 Baseline", value: 128, displayValue: "£128" },
              { label: "Apr–May Exit Price", value: 350, displayValue: "~£350", isRed: true },
            ]}
            position="bottom-left"
            tone="ink"
            vertical
            startFrame={-6}
            durationFrames={B2_S1_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={b2S2Start} durationInFrames={B2_S2_DUR}>
        <VerticalForensicSlab
          revealStartFrame={-12}
          surface="ink"
          eyebrow="AUDITED BANK OF ENGLAND LEDGERS"
          title=">£20K BANKED"
          sub="Exited early in Apr–May and parked £26K in safe annuities!"
          sourceRight="BOE ARCHIVE · ODLYZKO"
          rows={[
            { label: "Apr 19 Power of Attorney", value: "3,000 STOCK (PART)" },
            { label: "Spring Windfall Booked", value: ">£20,000 PROFIT", accent: true },
            { label: "Safe Bank Annuities", value: "£26,000 PARKED", accent: true },
          ]}
          footer="APRIL 19 – MAY 23, 1720 · BROKER DR. JOHN FRANCIS FAUQUIER"
          bottomCallout={{
            label: "DISCIPLINED EXIT",
            note: "Beat the bubble cleanly — if he had stayed out",
            metric: ">£20K",
          }}
        >
          <SafeEvidenceStrip badge="APR–MAY SMART EXIT · £350" sourceRight="BOE LEDGERS" />
        </VerticalForensicSlab>
      </Sequence>

      <Sequence from={b2S3Start} durationInFrames={B2_S3_DUR}>
        <VerticalFullBleedBroll
          src="media/ep36/broll/broll_10.mp4"
          kicker="BANK OF ENGLAND TRANSFER BOOKS"
          headline="MASSIVE GAIN"
          markerSub="Newton locked >£20K profit into safe Bank debt."
          startFrom={0}
          objectPosition="35% center"
          durationFrames={B2_S3_DUR}
          brightness={1.12}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/marble_bank_cutout.png"
            label="£26K IN SAFE BONDS"
            sublabel="Banked >£20K windfall early!"
            position="bottom-left"
            stickerSize={114}
            vertical
            startFrame={-6}
            durationFrames={B2_S3_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      {/* Beat 3: b03_june_fomo (646..1208) */}
      <Sequence from={B3.startFrame} durationInFrames={B3_S0_DUR}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="crimson" vertical>
            <SafeEvidenceStrip badge="THE CRUELEST TRAP IN FINANCE" sourceRight="ODLYZKO 2019" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep36/share_cert_cutout.png"
              x={108}
              y={408}
              cutoutWidth={232}
              rotationDeg={-4}
              startFrame={-10}
              arrowColor="#FFFFFF"
              noteColor="#FFFFFF"
              callouts={[
                {
                  label: "2× HIGHER\n£700 BUY",
                  noteX: 472,
                  noteY: 422,
                  fromX: 456,
                  fromY: 470,
                  toX: 342,
                  toY: 496,
                  curveOffset: -18,
                  startFrame: -10,
                },
                {
                  label: "SAFE BONDS\nSOLD 1 DAY",
                  noteX: 472,
                  noteY: 604,
                  fromX: 456,
                  fromY: 650,
                  toX: 342,
                  toY: 626,
                  curveOffset: 20,
                  startFrame: -8,
                },
              ]}
            />
            <div
              style={{
                position: "absolute",
                left: SAFE_9X16.left + 8,
                top: 850,
                width: SAFE_9X16.width - 16,
                backgroundColor: "#14161C",
                border: "2.5px solid rgba(255,255,255,0.34)",
                borderLeft: "8px solid #FFFFFF",
                padding: "18px 22px",
                boxSizing: "border-box",
              }}
            >
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 14,
                  fontWeight: 800,
                  letterSpacing: 1.5,
                  color: NBE_SURFACES.ink.accentText,
                }}
              >
                EXIT-REGRET FOMO TRAP · MAY → JUNE 1720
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
                  Newton&apos;s Spring Exit Price
                </span>
                <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, color: "#FAFAF7" }}>
                  ~£350 / SHARE
                </span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 8 }}>
                <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: "#FAFAF7" }}>
                  June 14 Re-Entry Price
                </span>
                <span
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 34,
                    fontWeight: 700,
                    color: NBE_SURFACES.ink.accentText,
                  }}
                >
                  ~£700 (2.0× EXIT)
                </span>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/ep36/newton_bust_cutout.png"
              tag="SOCIAL PROOF ENVY"
              caption="Shares doubled from £350 to £700 in weeks while friends celebrated effortless paper fortunes."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="BOE LEDGERS"
              text="Apr–May Exit (~£350) → June 1–14 Surge (~£700–£800)"
              left={SAFE_9X16.left + 8}
              bottom={636}
              dark
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={b3S1Start} durationInFrames={B3_S1_DUR}>
        <VerticalFullBleedBroll
          src="media/ep36/broll/broll_08.mp4"
          kicker="EARLY JUNE 1720 · LONDON MANIA"
          headline="DOUBLED TO £700"
          markerSub="Watching friends get rich broke his discipline."
          startFrom={68}
          zoomFrom={1.1}
          zoomTo={1.04}
          objectPosition="68% center"
          durationFrames={B3_S1_DUR}
          brightness={1.1}
        >
          <BrollFloatingStatChartNBE
            title="POST-EXIT MANIA"
            unitLabel="PER £100"
            bars={[
              { label: "Apr–May Exit", value: 350, displayValue: "£350" },
              { label: "Jun 14 Re-Buy", value: 700, displayValue: "£700", isRed: true },
              { label: "Jun 25 Peak", value: 1050, displayValue: "£1,050", isRed: true },
            ]}
            position="bottom-left"
            tone="ink"
            vertical
            startFrame={-6}
            durationFrames={B3_S1_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={b3S2Start} durationInFrames={B3_S2_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="ink" vertical>
            <SafeEvidenceStrip badge="DISCIPLINE BROKE · JUNE 14 RE-ENTRY" sourceRight="ODLYZKO 2019 · BOE" />
            <div style={{ position: "absolute", left: SAFE_9X16.left + 6, top: 370 }}>
              <EditorialBarChart
                title="RE-BUYING AT *2× HIS EXIT*"
                subtitle="South Sea price per £100 stock across Newton's 1720 trades"
                rows={[
                  { label: "APR–MAY EXIT", value: 350, displayValue: "~£350", note: "Banked >£20K" },
                  { label: "JUN 14 BUY", value: 700, displayValue: "~£700", isRed: true, note: "2× exit price" },
                  { label: "JUL 27 SWAP", value: 975, displayValue: "~£950+", isRed: true, note: "Long Annuities" },
                ]}
                maxValue={1100}
                surface="ink"
                framed={false}
                width={SAFE_9X16.width - 12}
                height={504}
                startFrame={-10}
                rowStaggerFrames={6}
                barDurationFrames={14}
                seed={362}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/marble_bank_cutout.png"
              tag="JUNE 14 SINGLE-DAY DUMP"
              caption="Newton sold his safe Bank annuities in one day and went back in at double his spring exit."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="ROYAL SOCIETY"
              text="Odlyzko (2019): Jun 14 Re-Entry · Jul 27 Swap · Aug 24 4th Sub"
              left={SAFE_9X16.left + 8}
              bottom={636}
              dark
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={b3S3Start} durationInFrames={B3_S3_DUR}>
        <VerticalFullBleedBroll
          src="media/ep36/broll/broll_04.mp4"
          kicker="JUNE 14, 1720 · ALL AT ONCE"
          headline="DUMPED BONDS"
          markerSub="Swapped safe Bank annuities for peak-priced stock."
          startFrom={12}
          zoomFrom={1.1}
          zoomTo={1.04}
          objectPosition="55% center"
          durationFrames={B3_S3_DUR}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep36/share_cert_cutout.png"
            label="2× HIGHER RE-BUY"
            sublabel="Paid ~£700–£1,000 per share!"
            position="bottom-left"
            stickerSize={96}
            vertical
            startFrame={-6}
            durationFrames={B3_S3_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      {/* HERO 9:16 Showcase: BubbleReEntryTrapBoard compact="vertical" */}
      <Sequence from={b3S4Start} durationInFrames={B3_S4_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream" vertical>
            <SafeEvidenceStrip badge="EP36 HERO BOARD · RE-ENTRY TRAP" sourceRight="ODLYZKO 2019 · BOE" />
            <MotionHold seed={363}>
              <div
                style={{
                  position: "absolute",
                  left: SAFE_9X16.left + 8,
                  top: 356,
                  width: 976,
                  transform: "scale(0.82)",
                  transformOrigin: "top left",
                }}
              >
                <BubbleReEntryTrapBoard
                  width={976}
                  compact="vertical"
                  startFrame={-12}
                  stampFrame={4}
                  sourceTag="BANK OF ENGLAND LEDGERS · ODLYZKO (2019)"
                  modelBadge="2× RE-ENTRY TRAP"
                  headline="He Beat It Once. *FOMO Sold the Top.*"
                  leftHeader="1. NEWTON'S 1720 TRADE LEDGER"
                  leftBadge="£128 → £1,050 → £124"
                  curveFormulaLabel="JUNE 14 PENALTY"
                  curveFormulaValue="2.0× EXIT · ZERO SALES"
                  rightHeader="2. STRATEGY OUTCOME AUDIT"
                  rightBadge="BOE PROOF"
                  outcomeRows={[
                    {
                      label: "SIT STILL (1719–1723)",
                      tag: "0 TRADES",
                      detail: "Untouched stock gained +36%–50% + divs",
                      barPct: 68,
                      valuePill: "+36%–50%",
                    },
                    {
                      label: "SPRING EXIT (~£350)",
                      tag: "DISCIPLINED",
                      detail: "Banked >£20K profit into safe Bank debt",
                      barPct: 86,
                      valuePill: "+£20K GAIN",
                    },
                    {
                      label: "JUNE FOMO RE-ENTRY",
                      tag: "PEAK BUYER",
                      detail: "Bought at ~£700–£1,000; 0 sales in crash",
                      barPct: 95,
                      valuePill: "-£20K TRAP",
                      isHeroRed: true,
                    },
                  ]}
                  metrics={[
                    { label: "DIRECT DROP", value: "~£11,000", sub: "£32K → £21K ledger" },
                    { label: "FULL DAMAGE", value: "£20K–£30K", sub: "Lost gain + lock-in", isRed: true },
                    { label: "2020 RPI SCALE", value: "£3.06M+", sub: "153× retail prices" },
                  ]}
                  stampLabel="BOUGHT THE TOP"
                  stampSub="ZERO SALES AFTER JUN 14"
                  footerLeft="Chasing peers after a smart exit turned a windfall into a crash"
                  footerRight="FOMO RE-ENTRY"
                />
              </div>
            </MotionHold>
            <SourceBadge
              tag="BOE · ODLYZKO"
              text="Zero Sales After Mid-June · Held Through -88% Crash to £124"
              left={SAFE_9X16.left + 8}
              bottom={636}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={b3S5Start} durationInFrames={B3_S5_DUR}>
        <VerticalFullBleedBroll
          src="media/ep36/broll/broll_01.mp4"
          kicker="JUNE 25 → DECEMBER 1720"
          headline="ZERO SALES"
          markerSub="Held every share from £1,050 straight down to £124."
          startFrom={70}
          zoomFrom={1.09}
          zoomTo={1.03}
          objectPosition="68% center"
          durationFrames={B3_S5_DUR}
          brightness={1.08}
        >
          <BrollFloatingStatChartNBE
            title="NEWTON'S 1720 DROP"
            unitLabel="ODLYZKO 2019"
            bars={[
              { label: "Direct Net Drop", value: 11, displayValue: "~£11K" },
              { label: "Family Lore / Round-Trip", value: 20, displayValue: "£20K+", isRed: true },
            ]}
            position="bottom-left"
            tone="ink"
            vertical
            startFrame={-6}
            durationFrames={B3_S5_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      {/* Beat 4: b04_loop_turn (1208..1467) — ZERO promo outro; seamless loop into Beat 1 */}
      <Sequence from={B4.startFrame} durationInFrames={B4_S0_DUR}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="cream" vertical>
            <SafeEvidenceStrip badge="THE SITTING-STILL PARADOX" sourceRight="ODLYZKO 2019" />
            <div
              style={{
                position: "absolute",
                left: SAFE_9X16.left + 8,
                top: 382,
                width: SAFE_9X16.width - 16,
                height: 412,
                backgroundColor: "#FFFFFF",
                border: `3px solid ${NBE_COLORS.ink}`,
                borderTop: `8px solid ${NBE_COLORS.red}`,
                padding: "20px 24px",
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                boxShadow: "0 14px 32px rgba(17,17,17,0.12)",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12 }}>
                <div
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 82,
                    fontWeight: 700,
                    lineHeight: 0.9,
                    letterSpacing: 1,
                    color: NBE_COLORS.red,
                  }}
                >
                  +36%–50%
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 15,
                    fontWeight: 800,
                    letterSpacing: 1.3,
                    color: NBE_COLORS.ink,
                    backgroundColor: "#F3F1E8",
                    border: `2px solid ${NBE_COLORS.ink}`,
                    padding: "5px 10px",
                  }}
                >
                  DOING NOTHING (1719–23)
                </div>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 20,
                  borderTop: "2px dashed rgba(17,17,17,0.22)",
                  paddingTop: 14,
                }}
              >
                <Img
                  src={staticFile("media/ep36/newton_bust_cutout.png")}
                  style={{
                    width: 232,
                    height: 232,
                    objectFit: "contain",
                    flexShrink: 0,
                    filter: "drop-shadow(0 12px 18px rgba(17,17,17,0.22))",
                  }}
                />
                <div style={{ display: "flex", flexDirection: "column", gap: 12, flex: 1 }}>
                  <div
                    style={{
                      backgroundColor: "#14161C",
                      color: "#FAFAF7",
                      padding: "10px 14px",
                      borderLeft: `6px solid ${NBE_COLORS.red}`,
                    }}
                  >
                    <div
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontSize: 13,
                        fontWeight: 800,
                        color: NBE_SURFACES.ink.accentText,
                      }}
                    >
                      UNTOUCHED STOCK (1719 → 1723)
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 32, fontWeight: 700, lineHeight: 1.05, marginTop: 2 }}>
                      +36% TO +50% + DIVS
                    </div>
                  </div>
                  <div
                    style={{
                      backgroundColor: "#F6F4EC",
                      color: NBE_COLORS.ink,
                      padding: "10px 14px",
                      border: `2px solid ${NBE_COLORS.ink}`,
                    }}
                  >
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_COLORS.muted }}>
                      JUNE 14 FOMO RE-ENTRY
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 32, fontWeight: 700, lineHeight: 1.05, marginTop: 2 }}>
                      -£11K NET / -£20K LORE
                    </div>
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.mono,
                      fontSize: 16,
                      fontWeight: 800,
                      color: NBE_COLORS.ink,
                      letterSpacing: 0.6,
                    }}
                  >
                    NOT RUINED: DIED WITH £30,333 ESTATE
                  </div>
                </div>
              </div>
            </div>
            <div
              style={{
                position: "absolute",
                left: SAFE_9X16.left + 8,
                top: 816,
                width: SAFE_9X16.width - 16,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 14,
                boxSizing: "border-box",
              }}
            >
              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  border: `2.5px solid ${NBE_COLORS.ink}`,
                  borderTop: `6px solid ${NBE_COLORS.ink}`,
                  padding: "16px 18px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, letterSpacing: 1.4, color: NBE_COLORS.muted }}>
                  SPRING EXIT
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 700, lineHeight: 0.98, color: NBE_COLORS.ink, marginTop: 6 }}>
                  &gt;£20K GAIN
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 16, fontWeight: 600, color: NBE_COLORS.muted, marginTop: 6 }}>
                  Sold near £350/share
                </div>
              </div>
              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  border: `2.5px solid ${NBE_COLORS.red}`,
                  borderTop: `6px solid ${NBE_COLORS.red}`,
                  padding: "16px 18px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, letterSpacing: 1.4, color: NBE_COLORS.red }}>
                  JUNE RE-ENTRY
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 700, lineHeight: 0.98, color: NBE_COLORS.red, marginTop: 6 }}>
                  0 SALES
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 16, fontWeight: 600, color: NBE_COLORS.muted, marginTop: 6 }}>
                  Rode -88% down to £124
                </div>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/ep36/mint_scale_cutout.png"
              tag="TEMPERAMENT > IQ"
              caption="Doing literally nothing beat the peak re-entry by tens of thousands of 1720 pounds."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="ROYAL SOCIETY"
              text="Odlyzko (2019): 1719–23 Hold +36%–50% · Estate £30,333"
              left={SAFE_9X16.left + 8}
              bottom={636}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={b4S1Start} durationInFrames={B4_S1_DUR}>
        <VerticalFullBleedBroll
          src="media/ep36/broll/broll_10.mp4"
          kicker="1720 LEDGER PUNCHLINE"
          headline="SMART → TRAPPED"
          markerSub="Peak re-entry erased a disciplined spring windfall."
          startFrom={72}
          zoomFrom={1.09}
          zoomTo={1.03}
          objectPosition="66% center"
          durationFrames={B4_S1_DUR}
          brightness={1.1}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep36/share_cert_cutout.png"
            label="CAUTIONARY PUNCHLINE"
            sublabel="Beat the bubble — then chased it!"
            position="bottom-left"
            stickerSize={114}
            vertical
            startFrame={-6}
            durationFrames={B4_S1_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={b4S2Start} durationInFrames={B4_S2_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <VerticalForensicSlab
            revealStartFrame={-20}
            surface="ink"
            eyebrow="THE RE-ENTRY LESSON"
            title="FOMO BEAT IQ"
            sub="His peak re-entry turned a smart exit into a punchline — which is why..."
            sourceRight="ODLYZKO 2019 · BOE"
            rows={[
              { label: "April–May Exit (~£350)", value: ">£20K PROFIT" },
              { label: "June 14 Re-Entry (~£700)", value: "2× EXIT · 0 SALES", accent: true },
              { label: "Doing Nothing (1719–23)", value: "+36% TO +50%", accent: true },
            ]}
            footer="BANK OF ENGLAND TRANSFER LEDGERS · ODLYZKO (2019, ROYAL SOCIETY)"
            bottomCallout={{
              label: "RE-ENTRY TRAP",
              note: "Smart early exit undone by chasing peers at the top",
              metric: "£700",
            }}
          >
            <SafeEvidenceStrip badge="FOMO BEAT IQ" sourceRight="ODLYZKO 2019 · BOE" />
          </VerticalForensicSlab>
        </BeatTransitionWrap>
      </Sequence>

      <VerticalCaptionBand words={CLIP.words} />
      <VerticalProgressBar totalFrames={CLIP.durationFrames} />
    </AbsoluteFill>
  );
};
