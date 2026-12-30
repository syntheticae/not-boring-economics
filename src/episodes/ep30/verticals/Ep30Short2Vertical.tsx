import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { BrollFloatingStatChartNBE, BrollStickerPopupNBE } from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import {
  CutoutSpecimenStrip,
  SourceBadge,
  VerticalEvidenceStrip,
} from "../../../components/nbe/EpisodeEditorialKit";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { EditorialBarChart, MarkerWaterfallChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import {
  SAFE_9X16,
  VerticalCaptionBand,
  VerticalForensicSlab,
  VerticalFullBleedBroll,
  VerticalProgressBar,
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { buildVerticalBlooms, buildVerticalSfx, getEp30Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp30Vertical("short2");
const B1 = getVBeat(CLIP, "hook"); // 0..181 (181f)
const B2 = getVBeat(CLIP, "hidden_city_crackdown"); // 181..664 (483f)
const B3 = getVBeat(CLIP, "texas_copyright_verdict"); // 664..1128 (464f)
const B4 = getVBeat(CLIP, "loop_turn"); // 1128..1366 (238f)

const S1 = sliceVSubShots(B1, 91); // [91, 90]
const S2 = sliceVSubShots(B2, 97); // [97, 97, 97, 96, 96]
const S3 = sliceVSubShots(B3, 93); // [93, 93, 93, 93, 92]
const S4 = sliceVSubShots(B4, 80); // [80, 79, 79]

/**
 * 6 unique daylight B-roll shots (exact ep30 short2 allocation, 0 duplicates, <= 3.23s per cut):
 * S1[0](91, broll_13_courtroom_gavel) + S2[0](97, broll_11_seatbelt_cabin) + S2[2](97, broll_12_luggage_belt)
 * + S3[0](93, broll_09_jet_climb) + S3[2](93, broll_10_control_tower) + S4[0](80, broll_15_spoke_city_river)
 * = 551f (40.3% of 1366f).
 */
export const brollDurationFrames = 551;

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

export const Ep30Short2Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.2, durationFrames: 16 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
    { frame: B2.startFrame + S2[3].startFrame + 2, src: "audio/sfx/sfx_paper_slide.wav", volume: 0.18, durationFrames: 16 },
    { frame: B2.startFrame + S2[4].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
    { frame: B3.startFrame + S3[4].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
    { frame: B4.startFrame + S4[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CLIP.voSrc}
        bgmSrc={CLIP.bgmSrc}
        bgmMode="embedded"
        totalFrames={CLIP.durationFrames}
        bgmIntroVol={0.32}
        bgmUnderVoVol={0.22}
        bgmOutroVol={0.3}
        pauseBloomWindows={buildVerticalBlooms(CLIP.beats)}
        silenceDips={[
          { startFrame: 641, endFrame: 656, fadeFrames: 4 },
          { startFrame: 1107, endFrame: 1122, fadeFrames: 4 },
        ]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: hook (0..181) */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep30/broll/broll_13_courtroom_gavel.mp4"
          kicker="N.D. TEX. · 4:23-CV-00860-P"
          headline="$9.4M VERDICT"
          markerSub="Banning flyers & suing Skiplagged."
          durationFrames={S1[0].durationFrames}
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/gavel_cutout.png"
            label="$9.4M VERDICT"
            sublabel="AA vs. Skiplagged!"
            position="bottom-right"
            stickerSize={148}
            vertical
            startFrame={4}
            durationFrames={82}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-46}
          surface="crimson"
          eyebrow="FEDERAL COURT VERDICT · 2024–25"
          title="PAID SEAT, BANNED"
          sub="You paid for the ticket — yet skipping leg #2 triggers bans!"
          sourceRight="N.D. TEX. · CBS 2023"
          rows={[
            { label: "AA v. Skiplagged Award", value: "$9.4M", accent: true },
            { label: "Gate Enforcement Ban", value: "3-YEAR BAN", accent: true },
            { label: "Federal Criminal Penalty", value: "NONE ($0)" },
          ]}
          footer="DOCKET 4:23-CV-00860-P (N.D. TEX.) · UPHELD MAY 2025 · UNDER APPEAL"
          bottomCallout={{
            label: "LEGAL TWIST",
            note: "Not a federal crime — contract & copyright",
            metric: "$9.4M AWARD",
          }}
        />
      </Sequence>

      {/* Beat 2: hidden_city_crackdown (181..664) */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep30/broll/broll_11_seatbelt_cabin.mp4"
          kicker="STATUTE VS. AIRLINE CONTRACT"
          headline="NOT A CRIME"
          markerSub="Walking off during a layover isn't illegal."
          durationFrames={S2[0].durationFrames}
          brightness={1.14}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep30/cutouts/boarding_pass_cutout.png"
            label="FEDERAL LAW"
            sublabel="Zero criminal statute!"
            position="bottom-left"
            stickerSize={148}
            vertical
            startFrame={6}
            durationFrames={85}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="ink" vertical>
            <SafeEvidenceStrip badge="HIDDEN-CITY PREVALENCE · 473K FARES" sourceRight="GAGGERO & LUTTMANN 2023" />
            <div style={{ position: "absolute", left: SAFE_9X16.left + 6, top: 368 }}>
              <EditorialBarChart
                title="23.8% *LEGACY*"
                subtitle="Routes with cheaper hidden-city fares (N=473,562)"
                rows={[
                  { label: "Legacy Hub Carriers", value: 23.8, displayValue: "23.8%", isRed: true, note: "nearly 1 in 4" },
                  { label: "All U.S. Itineraries", value: 15.4, displayValue: "15.4%", note: "Q4 2019 panel" },
                  { label: "Budget Carriers (LCC)", value: 3.8, displayValue: "3.8%", note: "point-to-point" },
                ]}
                maxValue={28}
                surface="ink"
                framed={false}
                width={SAFE_9X16.width - 12}
                height={540}
                startFrame={-10}
                rowStaggerFrames={6}
                barDurationFrames={14}
                seed={303}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/airplane_card_cutout.png"
              tag="HUB-AND-SPOKE EFFECT"
              caption="Legacy hub airlines show 6× more hidden-city fare inversions than budget carriers."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="TRANSP. RES. PART E"
              text="Gaggero & Luttmann (2023) · 473,562 Fares"
              left={SAFE_9X16.left + 8}
              bottom={636}
              dark
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep30/broll/broll_12_luggage_belt.mp4"
          kicker="HIDDEN-CITY SAVINGS · LATE WEEK"
          headline="$100–$134+"
          markerSub="Mean final-week gap — checked bags go to final city."
          durationFrames={S2[2].durationFrames}
          brightness={1.22}
        >
          <BrollFloatingStatChartNBE
            title="MEAN HCT SAVINGS"
            unitLabel="2023 PANEL"
            bars={[
              { label: "Final-Week Booking", value: 134, displayValue: "$100–$134+", isRed: true },
              { label: "Early Advance Booking", value: 24, displayValue: "~$24" },
            ]}
            position="bottom-right"
            tone="paper"
            vertical
            startFrame={-6}
            durationFrames={88}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-46}
          surface="cream"
          eyebrow="CONTRACT OF CARRIAGE · NOT CRIME"
          title="PRIVATE RULES"
          sub="Not a federal crime — banned inside fine-print ticket contracts!"
          sourceRight="U.S. GAO-01-831 · CBS"
          rows={[
            { label: "Federal Criminal Law", value: "NOT ILLEGAL" },
            { label: "Contract of Carriage", value: "BANNED", accent: true },
            { label: "Carrier Enforcement", value: "CANCEL / BAN", accent: true },
          ]}
          footer="CARRIERS CAN VOID RETURN LEGS, REVOKE MILES & ISSUE TRAVEL BANS"
          bottomCallout={{
            label: "CONTRACT RULE",
            note: "Private ticket terms guard hub fences",
            metric: "NOT A CRIME",
          }}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream" vertical>
            <SafeEvidenceStrip badge="WHY AIRLINES GUARD PRICE FENCES" sourceRight="WANG & YE 2016 · GAO" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep30/cutouts/luggage_tag_cutout.png"
              x={586}
              y={324}
              cutoutWidth={224}
              rotationDeg={-5}
              startFrame={-24}
              callouts={[
                {
                  label: "BOOK $150\nTHROUGH-FARE",
                  noteX: 84,
                  noteY: 372,
                  fromX: 354,
                  fromY: 438,
                  toX: 590,
                  toY: 446,
                  curveOffset: -20,
                  startFrame: -18,
                },
                {
                  label: "SKIP LEG #2\nEXIT AT HUB",
                  noteX: 84,
                  noteY: 582,
                  fromX: 356,
                  fromY: 644,
                  toX: 600,
                  toY: 626,
                  curveOffset: 20,
                  startFrame: -14,
                },
              ]}
            />
            <div
              style={{
                position: "absolute",
                left: SAFE_9X16.left + 8,
                top: 862,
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
                PRICING FENCE BREACH · REVENUE RISK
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
                  Hub Nonstop Target
                </span>
                <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, color: "#FFFFFF" }}>
                  $400+ CLT
                </span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 8 }}>
                <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: "#FFFFFF" }}>
                  Theoretical Rev Loss Cap
                </span>
                <span
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 34,
                    fontWeight: 700,
                    color: NBE_SURFACES.ink.accentText,
                  }}
                >
                  UP TO 50%
                </span>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/ep30/cutouts/boarding_pass_cutout.png"
              tag="CONTRACT ENFORCEMENT"
              caption="Without pricing fences, hub travelers capture discounted connecting fares."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="WANG & YE 2016"
              text="Transp. Sci. 50(1) · Up to 50% Rev Loss Bound"
              left={SAFE_9X16.left + 8}
              bottom={636}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* Beat 3: texas_copyright_verdict (664..1128) */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep30/broll/broll_09_jet_climb.mp4"
          kicker="N.D. TEX. · AUG 2023 FILING"
          headline="TEXAS DOCKET"
          markerSub="American Airlines sued Skiplagged in 2023."
          durationFrames={S3[0].durationFrames}
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/gavel_cutout.png"
            label="JUDGE PITTMAN"
            sublabel="Contract claims tossed!"
            position="bottom-right"
            stickerSize={148}
            vertical
            startFrame={6}
            durationFrames={82}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="ink" vertical>
            <SafeEvidenceStrip badge="AA v. SKIPLAGGED · JURY VERDICT" sourceRight="N.D. TEX. 4:23-CV-00860-P" />
            <div style={{ position: "absolute", left: SAFE_9X16.left + 6, top: 368 }}>
              <EditorialBarChart
                title="VERDICT *SPLIT*"
                subtitle="Oct 2024 jury award: Copyright vs. Trademark & Contract"
                rows={[
                  { label: "Copyright Total Award", value: 9.4, displayValue: "$9.4M", isRed: true, note: "$4.7M + $4.7M" },
                  { label: "Trademark Claims", value: 0, displayValue: "$0", note: "nominative fair use" },
                  { label: "Contract / Interference", value: 0, displayValue: "DISMISSED", note: "Jul 2024 summary j." },
                ]}
                maxValue={11}
                surface="ink"
                framed={false}
                width={SAFE_9X16.width - 12}
                height={540}
                startFrame={-10}
                rowStaggerFrames={6}
                barDurationFrames={14}
                seed={304}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/gavel_cutout.png"
              tag="COPYRIGHT — NOT TICKET CONTRACT"
              caption="$4.7M net actual damages ($19M minus $14.3M mitigation) + $4.7M disgorgement."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="N.D. TEX. 4:23-CV-00860-P"
              text="Oct 2024 Jury · Upheld May 6, 2025"
              left={SAFE_9X16.left + 8}
              bottom={636}
              dark
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep30/broll/broll_10_control_tower.mp4"
          kicker="JUL 31, 2024 SUMMARY JUDGMENT"
          headline="COPYRIGHT WIN"
          markerSub="Liability turned on AA's website materials."
          durationFrames={S3[2].durationFrames}
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="$9.4M COPYRIGHT MATH"
            unitLabel="OCT 2024 JURY"
            bars={[
              { label: "Net Actual Damages", value: 4.7, displayValue: "$4.7M", isRed: true },
              { label: "Profit Disgorgement", value: 4.7, displayValue: "$4.7M", isRed: true },
              { label: "Trademark Damages", value: 0.15, displayValue: "$0" },
            ]}
            position="bottom-left"
            tone="ink"
            vertical
            startFrame={-6}
            durationFrames={120}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-46}
          surface="cream"
          eyebrow="COURT TIMELINE · N.D. TEX."
          title="$9.4M UPHELD"
          sub="Judge Pittman found copyright liability & upheld the $9.4M award!"
          sourceRight="4:23-CV-00860-P · 5TH CIR."
          rows={[
            { label: "Jul 2024 Summary Judg.", value: "COPYRIGHT", accent: true },
            { label: "May 2025 Final Order", value: "$9.4M + INJ.", accent: true },
            { label: "5th Cir. Cross-Appeal", value: "NO. 25-10703" },
          ]}
          footer="STAYED ON $10.5M BOND (OCT 2025) · ORAL ARGUMENT JAN 5, 2027"
          bottomCallout={{
            label: "APPEAL PENDING",
            note: "Upheld May 2025 · 5th Cir. stay bond",
            metric: "$10.5M BOND",
          }}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="ink" vertical>
            <SafeEvidenceStrip badge="HOW $19.0M BECAME $9.4M" sourceRight="N.D. TEX. OCT 2024" />
            <MarkerWaterfallChart
              title="$9.4M *DAMAGES*"
              subtitle="Oct 2024 jury copyright math ($M)"
              steps={[
                { label: "Gross Loss", delta: 19.0, displayValue: "$19.0M", kind: "start" },
                { label: "Mitigation", delta: -14.3, displayValue: "-$14.3M", kind: "negative" },
                { label: "Disgorged", delta: 4.7, displayValue: "+$4.7M", kind: "positive" },
                { label: "Total", delta: 9.4, displayValue: "$9.4M", kind: "total", isRed: true },
              ]}
              surface="ink"
              x={SAFE_9X16.left + 6}
              y={370}
              width={SAFE_9X16.width - 12}
              height={540}
              startFrame={-14}
              seed={305}
            />
            <CutoutSpecimenStrip
              src="media/nbe/gavel_cutout.png"
              tag="MITIGATION CUT"
              caption="Jurors cut $14.3M for failure to mitigate, then added $4.7M profit disgorgement."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="N.D. TEX. · 5TH CIR."
              text="$4.7M Net + $4.7M Profits = $9.4M · Under Appeal"
              left={SAFE_9X16.left + 8}
              bottom={636}
              dark
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* Beat 4: loop_turn (1128..1366) — ZERO promo outro; seamless loop into Beat 1 */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep30/broll/broll_15_spoke_city_river.mp4"
          headline="HIGHER FARES?"
          markerSub="GAO-01-831: banning rules hikes spoke tickets."
          headlineTop={428}
          durationFrames={S4[0].durationFrames}
          brightness={1.12}
        >
          <SafeEvidenceStrip badge="GAO-01-831 TRADEOFF WARNING" sourceRight="N.D. TEX. · U.S. GAO" />
          <BrollStickerPopupNBE
            stickerSrc="media/ep30/cutouts/luggage_tag_cutout.png"
            label="GAO AUDIT"
            sublabel="Spoke fares rise if banned!"
            position="bottom-right"
            stickerSize={148}
            vertical
            startFrame={-6}
            durationFrames={110}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <VerticalForensicSlab
            revealStartFrame={-46}
            surface="ink"
            eyebrow="THE CROSS-SUBSIDY TRAP · GAO"
            title="HIGHER SPOKES"
            sub="Scrapping ticket rules hikes connecting fares & cuts routes!"
            sourceRight="N.D. TEX. · U.S. GAO"
            rows={[
              { label: "GAO HCT Market Share", value: "~17% ROUTES" },
              { label: "No-Rules Outcome", value: "HIKED FARES", accent: true },
              { label: "Thin Spoke Service", value: "ROUTE CUTS", accent: true },
            ]}
            footer="U.S. GAO-01-831 (2001) · WANG & YE (2016) EQUILIBRIUM PROOF"
            bottomCallout={{
              label: "GAO WARNING",
              note: "Hub density cross-subsidizes spoke routes",
              metric: "GAO-01-831",
            }}
          />
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-46}
          surface="crimson"
          eyebrow="AT THE BOARDING GATE · LOOP"
          title="BACKWARD BECAUSE..."
          sub="Not a federal crime — yet airlines enforce bans & won $9.4M!"
          sourceRight="N.D. TEX. · U.S. GAO"
          rows={[
            { label: "Legacy HCT Frequency", value: "23.8% ROUTES" },
            { label: "AA v. Skiplagged Award", value: "$9.4M (IP)", accent: true },
            { label: "GAO Ban Warning", value: "HIGHER FARES", accent: true },
          ]}
          footer="YOU ALREADY PAID FOR YOUR SEAT, SO WHY CAN AIRLINES BAN YOU..."
          bottomCallout={{
            label: "LOOP BACK",
            note: "Contract bans + copyright win guard hubs",
            metric: "$9.4M → ?",
          }}
        />
      </Sequence>

      <VerticalCaptionBand words={CLIP.words} />
      <VerticalProgressBar totalFrames={CLIP.durationFrames} />
    </AbsoluteFill>
  );
};
