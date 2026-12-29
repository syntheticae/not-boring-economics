import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import { BrollFloatingStatChartNBE, BrollStickerPopupNBE } from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import {
  CutoutSpecimenStrip,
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
import { CommonsTerritoryBoard } from "../../../components/nbe/CommonsTerritoryBoard";
import { buildVerticalBlooms, buildVerticalSfx, getEp27Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp27Vertical("short1");
const B1 = getVBeat(CLIP, "hook"); // 0..194 (194f)
const B2 = getVBeat(CLIP, "island_gang_rules"); // 194..653 (459f)
const B3 = getVBeat(CLIP, "sanction_ladder"); // 653..1213 (560f)
const B4 = getVBeat(CLIP, "loop_turn"); // 1213..1387 (174f)

const S1 = sliceVSubShots(B1, 66); // [65, 65, 64]
const S2 = sliceVSubShots(B2, 92); // [92, 92, 92, 92, 91]
const S3 = sliceVSubShots(B3, 80); // [80, 80, 80, 80, 80, 80, 80]
const S4 = sliceVSubShots(B4, 88); // [87, 87]

/**
 * 8 unique daylight B-roll shots (exact ep27_tsx_plan short1 allocation, 0 duplicates, <= 3.07s per cut):
 * S1[0](65, broll_01_harbor_wharf)
 * + S2[0](92, broll_02_lighthouse_island) + S2[2](92, broll_03_rocky_coast_waves) + S2[4](91, broll_08_granite_shore)
 * + S3[1](80, broll_04_lobster_plate) + S3[3](80, broll_05_fishing_net_aerial) + S3[5](80, broll_07_cash_count) + S3[6](80, broll_06_trawler_ocean)
 * = 660f (47.6% of 1387f).
 */
export const brollDurationFrames = 660;

/** Aligns VerticalEvidenceStrip cleanly inside SAFE_9X16 (x: 72..888) below VerticalProgressBar (top: 300). */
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
    <VerticalEvidenceStrip badge={badge} sourceRight={sourceRight} top={300} />
  </div>
);

export const Ep27Short1Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.18, durationFrames: 24 },
    { frame: B1.startFrame + S1[2].startFrame + 2, src: "audio/sfx/sfx_card_slap.wav", volume: 0.2, durationFrames: 16 },
    { frame: B3.startFrame + S3[0].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
    { frame: B3.startFrame + S3[4].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
    { frame: B4.startFrame + S4[1].startFrame + 2, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 16 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CLIP.voSrc}
        bgmSrc={CLIP.bgmSrc}
        bgmMode="embedded"
        totalFrames={CLIP.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildVerticalBlooms(CLIP.beats)}
        silenceDips={[
          { startFrame: 629, endFrame: 644, fadeFrames: 4 },
          { startFrame: 1192, endFrame: 1207, fadeFrames: 4 },
        ]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: hook (0..194) */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep27/broll/broll_01_harbor_wharf.mp4"
          kicker="MAINE COMMONS · FIELD AUDIT"
          headline="$200 TRAP LOST"
          markerSub="Legal permit — zero police ever show up."
          durationFrames={S1[0].durationFrames}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep27/lobster_buoy_cutout.png"
            label="LEGAL PERMIT"
            sublabel="$200 trap at risk!"
            position="bottom-right"
            stickerSize={148}
            vertical
            startFrame={4}
            durationFrames={56}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-46}
          surface="crimson"
          eyebrow="UNWRITTEN HARBOR LAW · MAINE"
          title="NO POLICE CALLED"
          sub="A valid state license won't protect your trap across an island line!"
          sourceRight="ACHESON · ME DMR"
          rows={[
            { label: "State License Status", value: "LEGAL PERMIT" },
            { label: "Trap Replacement Cost", value: "$150–$200", accent: true },
            { label: "Police Involvement", value: "ZERO (COVERT)", accent: true },
          ]}
          footer="MAINE COAST · INFORMAL HARBOR BORDERS (1900–1995)"
          bottomCallout={{
            label: "GEAR AT RISK",
            note: "Sunk clean below the buoy",
            metric: "$200 TRAP",
          }}
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="cream" vertical>
          <SafeEvidenceStrip badge="DEFENDED HARBOR COVE · FIELD AUDIT" sourceRight="ACHESON (1975/93)" />
          <CutoutStage
            mode="z-depth-sandwich"
            cutoutSrc="media/ep27/lobster_trap_cutout.png"
            backgroundWord="COVE"
            backgroundWordColor={NBE_COLORS.red}
            x={SAFE_9X16.left}
            y={356}
            width={SAFE_9X16.width}
            height={470}
            cutoutWidth={268}
            rotationDeg={-4}
            startFrame={-24}
          />
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left + 8,
              top: 852,
              width: SAFE_9X16.width - 16,
              backgroundColor: NBE_COLORS.ink,
              borderLeft: `8px solid ${NBE_COLORS.red}`,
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
              LICENSED BY STATE · EXCLUDED BY HARBOR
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
              <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: "#FFFFFF" }}>
                Informal Cove Territory
              </span>
              <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, color: "#FFFFFF" }}>
                &lt;100 SQ MI
              </span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 8 }}>
              <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: "#FFFFFF" }}>
                Uninvited Trap Outcome
              </span>
              <span
                style={{
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 34,
                  fontWeight: 700,
                  color: NBE_SURFACES.ink.accentText,
                }}
              >
                CUT ROPE
              </span>
            </div>
          </div>
          <CutoutSpecimenStrip
            src="media/ep27/lobster_buoy_cutout.png"
            tag="ZERO PATROL BOATS NEEDED"
            caption="Maine's harbor gangs defend invisible water lines long before any warden arrives."
            left={SAFE_9X16.left + 8}
            bottom={704}
            width={SAFE_9X16.width - 16}
          />
          <SourceBadge
            tag="ACHESON 1988"
            text="Harbor Gangs · Informal Territorial Defense"
            left={SAFE_9X16.left + 8}
            bottom={642}
          />
        </GraphPaperDesk>
      </Sequence>

      {/* Beat 2: island_gang_rules (194..653) */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep27/broll/broll_02_lighthouse_island.mp4"
          kicker="PERIMETER-DEFENDED ISLANDS"
          headline="UNWRITTEN LINE"
          markerSub="Harbor borders drawn on water, not maps."
          durationFrames={S2[0].durationFrames}
          brightness={1.08}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-46}
          surface="ink"
          eyebrow="HARBOR GANG ENTRY GATE"
          title="8–50 BOATS"
          sub="Island territories demand town residency, family roots & local acceptance!"
          sourceRight="ACHESON (1988)"
          rows={[
            { label: "Harbor Crew Size", value: "8–50 BOATS", accent: true },
            { label: "Defended Territory", value: "<100 SQ MI" },
            { label: "Entry Requirement", value: "TOWN + KINSHIP", accent: true },
          ]}
          footer="MONHEGAN · MATINICUS (~36 BOATS) · GREEN ISLAND"
          bottomCallout={{
            label: "MEMBERSHIP RULE",
            note: "Live in town + earn acceptance",
            metric: "CLOSED COVE",
          }}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep27/broll/broll_03_rocky_coast_waves.mp4"
          kicker="ISLAND RESIDENCY GATE"
          headline="LOCALS ONLY"
          markerSub="Town address & kinship roots required."
          durationFrames={S2[2].durationFrames}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep27/lobster_cutout.png"
            label="SEDENTARY MOAT"
            sublabel="Recaptured < 2 mi!"
            position="bottom-left"
            stickerSize={148}
            vertical
            startFrame={6}
            durationFrames={78}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-46}
          surface="cream"
          eyebrow="PERIMETER vs. NUCLEATED COVES"
          title="SHARP BORDERS"
          sub="Island crews defend sharp lines — mainland harbors blur offshore!"
          sourceRight="ACHESON (1975/93)"
          rows={[
            { label: "Island Perimeter", value: "HARD BORDER", accent: true },
            { label: "Mainland Fringe", value: "BLURRED LINE" },
            { label: "Coast Guard Calls", value: "ZERO", accent: true },
          ]}
          footer="TITLE 12 §6434: GEAR TAMPERING = 3-YR LICENSE LOSS"
          bottomCallout={{
            label: "ENFORCEMENT RULE",
            note: "Self-policed quietly offshore",
            metric: "COVERT",
          }}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep27/broll/broll_08_granite_shore.mp4"
          kicker="NO COURT · NO COAST GUARD"
          headline="CROSS THE LINE"
          markerSub="Harbor crews enforce borders themselves."
          durationFrames={S2[4].durationFrames}
          brightness={1.08}
        />
      </Sequence>

      {/* Beat 3: sanction_ladder (653..1213) */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="cream" vertical>
            <SafeEvidenceStrip badge="EP27 COMMONS BOARD · SANCTION LADDER" sourceRight="ACHESON · OSTROM" />
            <div
              style={{
                position: "absolute",
                left: SAFE_9X16.left,
                top: 356,
                width: 948,
                transform: "scale(0.86)",
                transformOrigin: "top left",
              }}
            >
              <CommonsTerritoryBoard
                compact
                width={948}
                startFrame={-24}
                stampFrame={10}
                modelBadge="COMMONS TERRITORY BOARD"
                sourceTag="ACHESON · ME TITLE 12"
                headline="UNWRITTEN *HARBOR* BORDERS"
                stampLabel="SELF-POLICED"
              />
            </div>
            <CutoutSpecimenStrip
              src="media/ep27/lobster_buoy_cutout.png"
              tag="STEP 1: HALF-HITCH WARNING"
              caption="Locals tie a tight half-hitch around your buoy spindle before cutting any line."
              left={SAFE_9X16.left + 8}
              bottom={692}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="OSTROM #5"
              text="Graduated Sanctions: Warning → Tangle → Cut"
              left={SAFE_9X16.left + 8}
              bottom={636}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep27/broll/broll_04_lobster_plate.mp4"
          kicker="STEP 1 → STEP 3 ESCALATION"
          headline="HALF-HITCH KNOT"
          markerSub="Ignore the buoy knot → rope gets sliced."
          durationFrames={S3[1].durationFrames}
          brightness={1.12}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep27/lobster_trap_cutout.png"
            label="SLICE THE WARP"
            sublabel="-$200 trap sunk!"
            position="bottom-right"
            stickerSize={148}
            vertical
            startFrame={6}
            durationFrames={68}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-46}
          surface="crimson"
          eyebrow="GRADUATED SANCTION LADDER"
          title="3-STEP CODE"
          sub="Clear escalating warnings stop turf wars before gear disappears!"
          sourceRight="BOWLES & BOWLES"
          rows={[
            { label: "Step 1 · Buoy Warning", value: "HALF-HITCH ($0)" },
            { label: "Step 2 · Tangled Warps", value: "MOVED OFF LINE" },
            { label: "Step 3 · Cut Line", value: "-$150–$200 TRAP", accent: true },
          ]}
          footer="OSTROM DESIGN PRINCIPLE #5 · GRADUATED SANCTIONS"
          bottomCallout={{
            label: "FINAL DETERRENT",
            note: "Sliced clean underwater",
            metric: "-$200",
          }}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep27/broll/broll_05_fishing_net_aerial.mp4"
          kicker="JAMES ACHESON · HUMAN ECOLOGY"
          headline="FIELD PROOF"
          markerSub="Strict islands vs. looser mainland harbors."
          durationFrames={S3[3].durationFrames}
          brightness={1.08}
        >
          <BrollFloatingStatChartNBE
            title="ACHESON ISLAND FIELD PROOF"
            unitLabel="VS. MAINLAND"
            bars={[
              { label: "Island Fisher Income", value: 140, displayValue: "+40% PAY", isRed: true },
              { label: "Catch Productivity", value: 200, displayValue: "2.0× HAUL", isRed: true },
              { label: "Mainland Baseline", value: 100, displayValue: "1.0× BASE" },
            ]}
            position="bottom-right"
            tone="ink"
            vertical
            startFrame={-12}
            durationFrames={S3[3].durationFrames}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="ink" vertical>
            <SafeEvidenceStrip badge="PERIMETER PAYOFF · ACHESON DATA" sourceRight="ACHESON (1975/93)" />
            <div style={{ position: "absolute", left: SAFE_9X16.left + 6, top: 366 }}>
              <EditorialBarChart
                title="ISLAND *PAYOFF*"
                subtitle="Perimeter-defended islands vs. mainland baseline"
                rows={[
                  { label: "Trap Productivity", value: 200, displayValue: "2.0x", isRed: true, note: "double catch rate" },
                  { label: "Island Income Gain", value: 140, displayValue: "+40%", isRed: true, note: "vs. mainland base" },
                  { label: "Mainland Baseline", value: 100, displayValue: "1.0x", note: "looser borders" },
                ]}
                surface="ink"
                framed={false}
                width={SAFE_9X16.width - 12}
                height={540}
                startFrame={-18}
                rowStaggerFrames={6}
                barDurationFrames={14}
                seed={271}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/ep27/lobster_cutout.png"
              tag="HEAVIER CATCH PER HAUL"
              caption="Strictly defended island territories earned almost 40% higher income and 2× productivity."
              left={SAFE_9X16.left + 8}
              bottom={706}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="ACHESON 1975/93"
              text="Perimeter Islands: +40% Income · 2.0× Productivity"
              left={SAFE_9X16.left + 8}
              bottom={644}
              dark
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep27/broll/broll_07_cash_count.mp4"
          kicker="PERIMETER-DEFENDED DIVIDEND"
          headline="+40% INCOME"
          markerSub="Defended coves pay double the catch rate."
          durationFrames={S3[5].durationFrames}
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="ISLAND vs. MAINLAND"
            unitLabel="ACHESON DATA"
            bars={[
              { label: "Trap Productivity", value: 200, displayValue: "2.0x", isRed: true },
              { label: "Island Income Gain", value: 140, displayValue: "+40%", isRed: true },
              { label: "Mainland Baseline", value: 100, displayValue: "1.0x" },
            ]}
            position="bottom-left"
            tone="ink"
            vertical
            startFrame={6}
            durationFrames={68}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep27/broll/broll_06_trawler_ocean.mp4"
          kicker="LOOSER MAINLAND FRINGE"
          headline="2× PRODUCTIVITY"
          markerSub="Tighter borders left bigger lobsters below."
          durationFrames={S3[6].durationFrames}
          brightness={1.04}
        />
      </Sequence>

      {/* Beat 4: loop_turn (1213..1387) — ZERO promo outro; seamless loop into Beat 1 */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-46}
          surface="ink"
          eyebrow="LONG-HORIZON COMMONS PAYOFF"
          title="TURF PAYS +40%"
          sub="Keeping strangers out let crews leave growing lobsters on the seabed!"
          sourceRight="ACHESON · OSTROM"
          rows={[
            { label: "Island Income Gain", value: "+40% HIGHER", accent: true },
            { label: "Trap Productivity", value: "2.0× BASELINE", accent: true },
            { label: "State Policing Cost", value: "$0 PATROLS" },
          ]}
          footer="UNWRITTEN TURF BUILT A SELF-POLICING COMMONS"
          bottomCallout={{
            label: "SEABED DIVIDEND",
            note: "Decades of restrained harvest",
            metric: "+40% PAY",
          }}
        >
          <Img
            src={staticFile("media/ep27/lobster_buoy_cutout.png")}
            style={{
              position: "absolute",
              right: SAFE_9X16.right + 44,
              top: 244,
              width: 74,
              height: "auto",
              transform: "rotate(7deg)",
              filter: "drop-shadow(0 12px 20px rgba(0,0,0,0.45))",
              pointerEvents: "none",
              zIndex: 30,
            }}
          />
        </VerticalForensicSlab>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="crimson" vertical>
          <SafeEvidenceStrip badge="SELF-POLICED COMMONS · LOOP" sourceRight="ACHESON · ME DMR" />
          <CutoutStage
            mode="z-depth-sandwich"
            cutoutSrc="media/ep27/lobster_buoy_cutout.png"
            backgroundWord="TURF"
            x={SAFE_9X16.left}
            y={356}
            width={SAFE_9X16.width}
            height={470}
            cutoutWidth={232}
            rotationDeg={5}
            startFrame={-24}
          />
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left + 8,
              top: 852,
              width: SAFE_9X16.width - 16,
              backgroundColor: NBE_COLORS.ink,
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
              UNWRITTEN TURF PAYS +40%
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
              <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: "#FFFFFF" }}>
                Island Commons Advantage
              </span>
              <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, color: "#FFFFFF" }}>
                +40% · 2.0×
              </span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 8 }}>
              <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: "#FFFFFF" }}>
                Seabed Protected For Decades
              </span>
              <span
                style={{
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 34,
                  fontWeight: 700,
                  color: NBE_SURFACES.ink.accentText,
                }}
              >
                WHICH IS WHY...
              </span>
            </div>
          </div>
          <CutoutSpecimenStrip
            src="media/ep27/lobster_trap_cutout.png"
            tag="WHICH IS WHY..."
            caption="Local harbor crews guard the seabed themselves — even when you hold a legal permit."
            left={SAFE_9X16.left + 8}
            bottom={704}
            width={SAFE_9X16.width - 16}
          />
          <SourceBadge
            tag="ACHESON · ME DMR"
            text="Perimeter Harbor Turf · +40% Income · 2× Yield"
            left={SAFE_9X16.left + 8}
            bottom={642}
            dark
          />
        </GraphPaperDesk>
      </Sequence>

      <VerticalCaptionBand words={CLIP.words} />
      <VerticalProgressBar totalFrames={CLIP.durationFrames} />
    </AbsoluteFill>
  );
};
