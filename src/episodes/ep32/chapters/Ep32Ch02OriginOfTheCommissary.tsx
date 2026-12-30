import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { DeskCameraCanvas } from "../../../components/nbe/DeskCameraCanvas";
import { DoctrineAuditDossier } from "../../../components/nbe/DoctrineAuditDossier";
import {
  CutoutSpecimenStrip,
  HeroMetricCard,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../../../components/nbe/EpisodeEditorialKit";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicMapCanvas } from "../../../components/nbe/ForensicMapCanvas";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { EditorialBarChart, MarkerFlowDiagram } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp32Chapter,
} from "./chapterHelpers";

const CH02 = getEp32Chapter("ch02");
const B1 = getBeat(CH02, "b01_ypsilanti_origin"); // 0..596 (596f)
const B2 = getBeat(CH02, "b02_commissary_fire_pivot"); // 596..1106 (510f)
const B3 = getBeat(CH02, "b03_kitchen_footprint_cut"); // 1106..1571 (465f)
const B4 = getBeat(CH02, "b04_thirty_center_footprint"); // 1571..2047 (476f)

const S1 = [
  { id: "b01_broll_knead", startFrame: 0, durationFrames: 154 },
  { id: "b01_dossier", startFrame: 154, durationFrames: 112 },
  { id: "b01_desk_cam", startFrame: 266, durationFrames: 110 },
  { id: "b01_milestones", startFrame: 376, durationFrames: 110 },
  { id: "b01_timeline_flow", startFrame: 486, durationFrames: B1.durationFrames - 486 }, // 110f
];

const S2 = [
  { id: "b02_broll_conveyor", startFrame: 0, durationFrames: 154 },
  { id: "b02_fire_evidence", startFrame: 154, durationFrames: 120 },
  { id: "b02_scale_board", startFrame: 274, durationFrames: 118 },
  { id: "b02_dough_pin", startFrame: 392, durationFrames: B2.durationFrames - 392 }, // 118f
];

const S3 = [
  { id: "b03_broll_prep", startFrame: 0, durationFrames: 154 },
  { id: "b03_receipt", startFrame: 154, durationFrames: 104 },
  { id: "b03_kitchen_flow", startFrame: 258, durationFrames: 104 },
  { id: "b03_rent_cards", startFrame: 362, durationFrames: B3.durationFrames - 362 }, // 103f
];

const S4 = [
  { id: "b04_broll_truck", startFrame: 0, durationFrames: 154 },
  { id: "b04_na_map", startFrame: 154, durationFrames: 108 },
  { id: "b04_center_bars", startFrame: 262, durationFrames: 107 },
  { id: "b04_grid_close", startFrame: 369, durationFrames: B4.durationFrames - 369 }, // 107f
];

/**
 * 4 unique daylight B-roll shots, 0 within-chapter duplicates, 0 overlap with Ch01 or Ch03:
 * S1[0](154, broll_07_kneading_dough) + S2[0](154, broll_06_dough_conveyor)
 * + S3[0](154, broll_08_pizza_prep_overhead) + S4[0](154, broll_09_highway_truck)
 * = 616f (30.1% of 2047f).
 */
export const brollDurationFrames = 616;

export const Ep32Ch02OriginOfTheCommissary: React.FC = () => {
  const sfxCues = buildBeatSfx(CH02.beats, [
    { frame: 6, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B1.startFrame + S1[1].startFrame + 6, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 6, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 6, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.18, durationFrames: 20 },
    { frame: B4.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[2].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH02.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_forensic_a.mp3"
        bgmMode="master"
        totalFrames={CH02.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH02.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 12, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_ypsilanti_origin (0..596) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep32/broll/broll_07_kneading_dough.mp4"
          playbackRate={0.9}
          mode="fullbleed"
          kicker="ORIGIN AUDIT · ONE TINY MICHIGAN PIZZERIA IN 1960"
          badgeText="1960 YPSILANTI"
          badgeSub="Before 30 dough hubs and 1,100 trucks, Domino's started as a single shop called DomiNick's."
          brightness={1.05}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/red_storefront_cutout.png"
            label="1960 → 1965 → 1967"
            sublabel="One shop to first franchise!"
            position="top-right"
            stickerSize={188}
            startFrame={-6}
            durationFrames={S1[0].durationFrames + 24}
            seed={3210}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3211}>
            <SafeKicker label="FILING VS. ARCHIVE · WHAT THE 10-K VERIFIES & WHAT HISTORY ADDS" tone="red" />
            <div style={{ position: "absolute", left: 148, top: 184 }}>
              <DoctrineAuditDossier
                dossierTag="SOURCE SPLIT · DPZ FY25 FORM 10-K ITEM 1 × HISTORICAL RECORD"
                treatiseRef="DPZ FY2025 FORM 10-K · ITEM 1"
                treatiseBadge="10-K"
                treatiseTitle="AUDITED FILING TIMELINE"
                quoteLead="Founded in 1960, adopted the "
                quoteEmphasis="Domino's Pizza name in 1965,"
                quoteTail=" and opened its first franchised store in 1967."
                treatiseNote="SEC Form 10-K Item 1 verifies the 1960 start, 1965 rename, and 1967 franchising launch."
                bridgeLabel="HISTORY"
                filingRef="CORPORATE ARCHIVE · NON-10-K"
                filingBadge="1968"
                filingTitle="YPSILANTI & FIRE PIVOT"
                filingRows={[
                  { label: "DomiNick's Purchase", value: "Dec 1960", tone: "ink" },
                  { label: "James Monaghan Trade", value: "VW Beetle", tone: "muted" },
                  { label: "HQ & 1st Commissary", value: "1968 Fire", tone: "red", highlight: true },
                  { label: "New Logistics Model", value: "Dough Hubs", tone: "red", highlight: true },
                ]}
                bottomMetricLabel="SCALED FOOTPRINT"
                bottomMetricValue="30 CENTERS"
                verdictLabel="HUB BLUEPRINT"
                verdictTone="red"
                footerCaption="From a single Ypsilanti storefront to a centralized regional dough network across North America."
                startFrame={-12}
                stampFrame={8}
              />
            </div>
            <SourceBadge
              tag="TRACK 1 + ARCHIVE"
              text="DPZ FY25 Form 10-K Item 1 · Domino's Corporate History (biz.dominos.com)"
              left={148}
              bottom={44}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <DeskCameraCanvas
          worldWidth={2040}
          worldHeight={1160}
          keyframes={[
            { frame: 0, fx: 1012, fy: 576, zoom: 1.0 },
            { frame: 55, fx: 1020, fy: 580, zoom: 1.02 },
            { frame: 110, fx: 1028, fy: 584, zoom: 1.01 },
          ]}
        >
          <GraphPaperDesk surface="cream">
            <div style={{ position: "absolute", left: 60, top: 40, width: 1920, height: 1080 }}>
              <SafeKicker label="THE MICHIGAN ARCHIVE · TWO MOMENTS THAT SHAPED THE MACHINE" tone="ink" />

              <div
                style={{
                  position: "absolute",
                  left: 96,
                  top: 204,
                  width: 836,
                  height: 590,
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3px solid ${NBE_COLORS.ink}`,
                  borderTop: `8px solid ${NBE_COLORS.ink}`,
                  padding: "28px 34px",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 22px 44px rgba(17,17,17,0.14)",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, letterSpacing: 1.6, color: NBE_COLORS.red }}>
                      1. 1960–1967 · DOMINICK&apos;S TO FRANCHISE
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 84, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 8 }}>
                      1960
                    </div>
                  </div>
                  <Img
                    src={staticFile("media/nbe/red_storefront_cutout.png")}
                    style={{ width: 210, height: 165, objectFit: "contain", filter: "drop-shadow(0 12px 20px rgba(17,17,17,0.22))" }}
                  />
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 23, fontWeight: 800, color: NBE_COLORS.red }}>
                  YPSILANTI, MI → 1965 RENAME → 1967 FRANCHISE
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 500, color: NBE_COLORS.inkSoft, lineHeight: 1.32 }}>
                  Brothers Tom &amp; James Monaghan bought DomiNick&apos;s before James traded his half for their used Volkswagen Beetle.
                </div>
              </div>

              <div
                style={{
                  position: "absolute",
                  left: 988,
                  top: 204,
                  width: 836,
                  height: 590,
                  backgroundColor: NBE_COLORS.ink,
                  border: `3px solid ${NBE_COLORS.red}`,
                  borderTop: `8px solid ${NBE_COLORS.red}`,
                  padding: "28px 34px",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 24px 48px rgba(17,17,17,0.26)",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, letterSpacing: 1.6, color: NBE_SURFACES.ink.accentText }}>
                      2. 1968 · FIRST COMMISSARY PIVOT
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 84, fontWeight: 700, color: "#FAFAF7", lineHeight: 0.96, marginTop: 8 }}>
                      1968
                    </div>
                  </div>
                  <Img
                    src={staticFile("media/nbe/warehouse_cutout.png")}
                    style={{ width: 210, height: 165, objectFit: "contain", filter: "drop-shadow(0 14px 24px rgba(0,0,0,0.45))" }}
                  />
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 23, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
                  FIRE WIPES OUT HQ → REGIONAL DOUGH HUBS
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 500, color: "#E5E2DA", lineHeight: 1.32 }}>
                  Instead of putting heavy dough mixers in every cramped back room, Domino&apos;s doubled down on centralized hubs.
                </div>
              </div>

              <LowerLedgerAnchor
                cutoutSrc="media/ep32/dough_ball_cutout.png"
                items={[
                  { label: "10-K VERIFIED START", value: "1960 / 1965 / 1967" },
                  { label: "HISTORICAL CATALYST", value: "FEB 1968 FIRE", accent: true },
                  { label: "MODERN GRID", value: "30 SUPPLY CENTERS", accent: true },
                ]}
                bottom={64}
              />
            </div>
          </GraphPaperDesk>
        </DeskCameraCanvas>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3212}>
            <SafeKicker label="ITEM 1 VERIFIED MILESTONES · SEVEN YEARS FROM SHOP TO FRANCHISE" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 204,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "stretch",
                gap: 40,
              }}
            >
              <HeroMetricCard tag="FOUNDED (10-K)" sub="DomiNick's in Ypsilanti, MI!" accent="light" width={510}>
                1960
              </HeroMetricCard>
              <HeroMetricCard tag="REBRANDED (10-K)" sub="Became Domino's Pizza!" accent="ink" width={510}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  1965
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="1ST FRANCHISE (10-K)" sub="Independent store growth!" accent="red" width={510}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={12}>
                  1967
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/red_storefront_cutout.png"
              tag="HISTORICAL FOOTNOTE"
              caption="Before franchising took off, James Monaghan traded his 50% stake in the tiny shop for their used VW Beetle."
              left={88}
              bottom={80}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/ep32/pizza_box_cutout.png"
              tag="SCALING PROBLEM ARRIVES"
              caption="Rapid franchising created an immediate headache: how to keep dough uniform across dozens of cramped shops."
              right={88}
              bottom={80}
              width={844}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3213}>
            <SafeKicker label="THE EARLY CHAIN REACTION · SHOP TO CENTRALIZED SUPPLY" tone="red" />
            <MarkerFlowDiagram
              title="FROM *ONE SHOP* TO A REGIONAL COMMISSARY MODEL"
              subtitle="Audited DPZ 10-K Item 1 milestones paired with historical 1968 commissary fire turning point"
              layout="horizontal"
              surface="ink"
              nodes={[
                { id: "o1", label: "1960 SHOP", sub: "DomiNick's MI" },
                { id: "o2", label: "1965 NAME", sub: "Domino's Pizza" },
                { id: "o3", label: "1967 FRANCHISE", sub: "1st outside owner" },
                { id: "o4", label: "1968 PIVOT", sub: "Regional hubs", isRed: true },
              ]}
              edges={[
                { from: "o1", to: "o2", label: "VW Trade" },
                { from: "o2", to: "o3", label: "Expansion" },
                { from: "o3", to: "o4", label: "Fire Pivot", isRed: true },
              ]}
              x={88}
              y={176}
              width={1744}
              height={470}
              startFrame={-20}
              seed={3213}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/thermal_receipt_cutout.png"
              items={[
                { label: "10-K ITEM 1 FACTS", value: "1960 · 1965 · 1967" },
                { label: "HISTORICAL RECORD", value: "1968 COMMISSARY FIRE", accent: true },
                { label: "LASTING RESULT", value: "CENTRAL DOUGH HUBS", accent: true },
              ]}
              bottom={64}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_commissary_fire_pivot (596..1106) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <SplitFootageDesk
            src="media/ep32/broll/broll_06_dough_conveyor.mp4"
            playbackRate={0.9}
            mode="fullbleed"
            kicker="1968 TURNING POINT · DISASTER FORCED A SMARTER BLUEPRINT"
            badgeText="CENTRAL DOUGH HUBS"
            badgeSub="After a 1968 fire wiped out HQ and its first commissary, Domino's scaled regional hubs."
            brightness={1.08}
          >
            <BrollRedMarkerSpotNBE
              kind="bracket"
              x={420}
              y={220}
              width={1080}
              height={320}
              label="REGIONAL DOUGH HUBS REPLACE BACK-ROOM MIXERS"
              startFrame={-6}
              durationFrames={S2[0].durationFrames + 24}
              seed={3214}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3215}>
            <SafeKicker label="THE 1968 BLUEPRINT · CENTRALIZING THE HARDEST WORK IN PIZZA" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="HISTORICAL RECORD (1968) × DPZ FY2025 FORM 10-K"
              filingMeta="SUPPLY CHAIN ORIGIN · CENTRALIZED REGIONAL DOUGH MANUFACTURING"
              excerptLines={[
                {
                  text: "In February 1968, historical accounts record a fire destroying Domino's Ypsilanti headquarters and its first supply commissary.",
                  highlightPhrase: "fire destroying Domino's Ypsilanti headquarters and its first supply commissary",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Rather than letting stores mix flour in cramped back rooms, Domino's rebuilt around centralized regional dough hubs.",
                  highlightPhrase: "centralized regional dough hubs",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
              ]}
              marginNote="That single logistics bet rewrote pizza unit economics!"
              x={140}
              y={192}
              width={1540}
              startFrame={-8}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/warehouse_cutout.png"
              items={[
                { label: "HISTORICAL EVENT", value: "FEB 1968 FIRE" },
                { label: "REJECTED MODEL", value: "IN-STORE FLOUR MIXING" },
                { label: "BUILT INSTEAD", value: "REGIONAL DOUGH HUBS", accent: true },
              ]}
              bottom={64}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3216}>
            <SafeKicker label="ARCHITECTURAL CHOICE · IN-STORE MIXING vs. CENTRAL DOUGH HUBS" tone="ink" />
            <ComparisonScaleBoard
              leftEyebrow="IN-STORE MIXING · EVERY SHOP"
              leftValue={7836}
              leftDecimals={0}
              leftSub="7,836 U.S. & Canada shops each needing spiral mixers, flour silos & prep labor"
              unitCount={30}
              unitShape="box"
              rightEyebrow="CENTRALIZED DOUGH HUBS"
              rightStat="30 HUBS"
              rightSub="Pre-mixed fresh dough trays arrive ready to stretch!"
              rightCutoutSrc="media/nbe/warehouse_cutout.png"
              startFrame={-8}
              slamFrame={10}
              x={88}
              y={182}
              width={1744}
              height={610}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep32/dough_ball_cutout.png"
              items={[
                { label: "U.S. + CA STORES", value: "7,836 LOCATIONS" },
                { label: "DOUGH & SUPPLY GRID", value: "30 CENTERS", accent: true },
                { label: "STORE ADVANTAGE", value: "NO MIXERS · FAST PREP", accent: true },
              ]}
              bottom={64}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3217}>
            <SafeKicker label="THE PRODUCT SPEC · FRESH DOUGH BALLS DELIVERED READY IN TRAYS" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep32/dough_ball_cutout.png"
              x={690}
              y={236}
              cutoutWidth={460}
              rotationDeg={-2}
              startFrame={-10}
              callouts={[
                {
                  fromX: 520,
                  fromY: 360,
                  toX: 730,
                  toY: 400,
                  label: "PRE-MIXED TRAYS",
                  noteX: 112,
                  noteY: 268,
                  curveOffset: -26,
                  startFrame: -6,
                },
                {
                  fromX: 1310,
                  fromY: 310,
                  toX: 1120,
                  toY: 375,
                  label: "ZERO STORE MIXERS",
                  noteX: 1330,
                  noteY: 236,
                  curveOffset: 26,
                  startFrame: -2,
                },
                {
                  fromX: 1310,
                  fromY: 555,
                  toX: 1110,
                  toY: 515,
                  label: "UNIFORM CRUST QC",
                  noteX: 1330,
                  noteY: 514,
                  curveOffset: -24,
                  startFrame: 2,
                },
              ]}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/warehouse_cutout.png"
              items={[
                { label: "DOUGH PRODUCTION", value: "22 U.S. + 5 CA HUBS" },
                { label: "DELIVERY STATE", value: "FRESH IN TRAYS" },
                { label: "KITCHEN IMPACT", value: "STRETCH & BAKE ONLY", accent: true },
              ]}
              bottom={64}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_kitchen_footprint_cut (1106..1571) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <SplitFootageDesk
            src="media/ep32/broll/broll_08_pizza_prep_overhead.mp4"
            playbackRate={0.9}
            mode="fullbleed"
            kicker="STORE UNIT ECONOMICS · WHY NEIGHBORHOOD DOMINO'S ARE SO TIGHT"
            badgeText="COMPACT FOOTPRINT"
            badgeSub="Pre-mixed dough balls arrive in trays — cutting out industrial mixers, flour silos & prep shifts."
            brightness={0.92}
          >
            <BrollStickerPopupNBE
              stickerSrc="media/ep32/dough_ball_cutout.png"
              label="ARRIVES IN TRAYS"
              sublabel="Lower rent, faster pies!"
              position="top-right"
              stickerSize={188}
              startFrame={-6}
              durationFrames={S3[0].durationFrames + 24}
              seed={3218}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3219}>
            <SafeKicker label="THE KITCHEN AUDIT · WHAT CENTRAL DOUGH HUBS STRIP OUT OF RENT" tone="red" />
            <ThermalReceipt
              header="STOREFRONT SAVINGS"
              subHeader="CENTRAL DOUGH COMMISSARY · UNIT BLUEPRINT"
              items={[
                { label: "Industrial Spiral Mixers", price: "REMOVED", sublabel: "Mixed centrally at 30 hubs" },
                { label: "Bulk Flour Dry Storage", price: "SLASHED", sublabel: "Compact tray cold-racks only" },
                { label: "Early-Morning Prep Shift", price: "SAVED", sublabel: "Crew stretches ready trays" },
                { label: "Commercial Lease Sq.Ft.", price: "TIGHTER", sublabel: "Lower rent + carryout speed" },
              ]}
              footer="SMALLER BOX · LOWER LEASE · FASTER CARRYOUT"
              circleIndex={3}
              circleStartFrame={10}
              x={88}
              y={176}
              width={660}
              printStartFrame={-18}
              framesPerLine={4}
            />
            <div style={{ position: "absolute", left: 820, top: 204 }}>
              <HeroMetricCard tag="IN-STORE MIXERS" sub="Zero heavy dough equipment!" accent="ink" width={500}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  ZERO
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <div style={{ position: "absolute", left: 1352, top: 204 }}>
              <HeroMetricCard tag="ORDER SPEED" sub="Carryout & delivery focus!" accent="red" width={480}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={12}>
                  LEAN
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/red_storefront_cutout.png"
              tag="COMMERCIAL REAL ESTATE ADVANTAGE"
              caption="Without giant back-room bakery space, franchisees sign tighter strip-center leases and push more pies per square foot."
              right={88}
              bottom={84}
              width={1012}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3220}>
            <SafeKicker label="THE STORE PAYOFF · LESS FLOOR SPACE, FASTER THROUGHPUT" tone="ink" />
            <MarkerFlowDiagram
              title="HOW *PRE-MIXED TRAYS* SHRINK STOREFRONT OVERHEAD"
              subtitle="Central dough hubs shift industrial prep out of expensive retail real estate into regional plants"
              layout="horizontal"
              surface="cream"
              nodes={[
                { id: "k1", label: "DOUGH TRAYS", sub: "Delivered chilled" },
                { id: "k2", label: "NO MIXERS", sub: "Cut heavy gear" },
                { id: "k3", label: "TIGHT LEASE", sub: "Lower rent sq.ft." },
                { id: "k4", label: "FAST CARRYOUT", sub: "Higher store ROI", isRed: true },
              ]}
              edges={[
                { from: "k1", to: "k2", label: "Zero Prep" },
                { from: "k2", to: "k3", label: "Compact Box" },
                { from: "k3", to: "k4", label: "Speed + Margin", isRed: true },
              ]}
              x={88}
              y={176}
              width={1744}
              height={460}
              startFrame={-20}
              seed={3220}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep32/pizza_box_cutout.png"
              items={[
                { label: "PREP COMPLEXITY", value: "OFFLOADED TO HQ" },
                { label: "STORE DESIGN", value: "SMALL-BOX CARRYOUT" },
                { label: "OWNER PAYOFF", value: "LOWER RENT + LABOR", accent: true },
              ]}
              bottom={64}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3221}>
            <SafeKicker label="STOREFRONT DISCIPLINE · ENGINEERED FOR SPEED OVER DINING ROOMS" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 204,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "stretch",
                gap: 40,
              }}
            >
              <HeroMetricCard tag="BAKERY MIXERS" sub="Eliminated from store floors!" accent="light" width={510}>
                0 UNITS
              </HeroMetricCard>
              <HeroMetricCard tag="DRY FLOUR STORAGE" sub="Replaced by chilled trays!" accent="ink" width={510}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  MINIMAL
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="RETAIL RENT BILL" sub="Compact carryout footprint!" accent="red" width={510}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={12}>
                  LOWER
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep32/dough_ball_cutout.png"
              tag="CONSISTENT PRODUCT EVERY SHIFT"
              caption="Centralized fermentation and weighing keep crust quality identical across thousands of independent kitchens."
              left={88}
              bottom={80}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/red_storefront_cutout.png"
              tag="BUILT FOR HIGH-VOLUME CARRYOUT"
              caption="Tighter kitchens reduce build-out cost and rent, making new single-unit openings easier to finance."
              right={88}
              bottom={80}
              width={844}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_thirty_center_footprint (1571..2047) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <SplitFootageDesk
            src="media/ep32/broll/broll_09_highway_truck.mp4"
            playbackRate={0.9}
            mode="fullbleed"
            kicker="INDUSTRIAL SCALE · 30 NORTH AMERICAN SUPPLY CENTERS"
            badgeText="1,100+ LEASED TRUCKS"
            badgeSub="That local bakery workaround grew into 30 U.S. & Canada centers backed by >1,100 leased trucks."
            brightness={1.08}
          >
            <BrollFloatingStatChartNBE
              title="30 NORTH AMERICAN CENTERS"
              unitLabel="DPZ FY25 10-K"
              bars={[
                { label: "U.S. Dough Hubs", value: 22, displayValue: "22 HUBS", isRed: true },
                { label: "Canada Centers", value: 5, displayValue: "5 HUBS" },
                { label: "Thin-Crust + Veg", value: 3, displayValue: "3 PLANTS" },
              ]}
              position="top-right"
              tone="ink"
              startFrame={-6}
              durationFrames={S4[0].durationFrames + 24}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <ForensicMapCanvas
          surface="cream"
          center={[-96, 40]}
          scale={680}
          eyebrow="DPZ FY2025 FORM 10-K · ITEM 1 SUPPLY INFRASTRUCTURE"
          title="30 North American Supply Centers"
          pins={[
            { name: "Midwest · Ann Arbor HQ", lon: -83.7, lat: 42.3, tag: "22 U.S. DOUGH HUBS", isRed: true, labelSide: "right", revealFrame: -6 },
            { name: "Canada Network", lon: -79.4, lat: 45.2, tag: "5 CANADA CENTERS", isRed: false, labelSide: "top", revealFrame: -2 },
            { name: "West Processing", lon: -119.5, lat: 37.0, tag: "1 VEG PROCESSING", isRed: false, labelSide: "left", revealFrame: 2 },
            { name: "South Thin-Crust", lon: -96.8, lat: 33.2, tag: "2 THIN-CRUST PLANTS", isRed: true, labelSide: "bottom", revealFrame: 6 },
          ]}
          arcs={[
            { from: [-83.7, 42.3], to: [-119.5, 37.0], label: "1,100+ LEASED TRUCKS", labelDx: -96, labelDy: -34, startFrame: -4, durationFrames: 20 },
            { from: [-83.7, 42.3], to: [-96.8, 33.2], label: "30 CENTERS TOTAL", labelDx: -118, labelDy: 24, startFrame: 0, durationFrames: 20 },
          ]}
        >
          <LowerLedgerAnchor
            cutoutSrc="media/nbe/warehouse_cutout.png"
            items={[
              { label: "SUPPLY CENTERS", value: "30 HUBS (NA)", accent: true },
              { label: "LEASED FLEET", value: "1,100+ TRUCKS" },
              { label: "SUPPLY STAFF", value: "~3,200 STAFF" },
            ]}
            bottom={96}
          />
        </ForensicMapCanvas>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3222}>
            <SafeKicker label="ITEM 1 FACILITY BREAKDOWN · EVERY NODE IN THE NORTH AMERICAN GRID" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 180 }}>
              <EditorialBarChart
                title="DOMINO'S *30-FACILITY* SUPPLY NETWORK"
                subtitle="Audited DPZ FY2025 Form 10-K Item 1: 22 U.S. dough hubs, 5 Canada centers, 2 thin-crust & 1 veg plant"
                rows={[
                  { label: "U.S. Dough Hubs", value: 22, displayValue: "22 hubs", isRed: true, note: "73.3% of grid" },
                  { label: "Canada Centers", value: 5, displayValue: "5 hubs", note: "650 CA shops" },
                  { label: "Thin-Crust Plants", value: 2, displayValue: "2 plants", note: "Dedicated crust" },
                  { label: "Veg Processing", value: 1, displayValue: "1 plant", note: "Fresh produce" },
                ]}
                maxValue={26}
                surface="cream"
                framed={false}
                width={1744}
                height={590}
                startFrame={-10}
                rowStaggerFrames={4}
                barDurationFrames={14}
                seed={3222}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/warehouse_cutout.png"
              items={[
                { label: "TOTAL FACILITIES", value: "30 CENTERS" },
                { label: "LEASED FLEET", value: ">1,100 TRUCKS" },
                { label: "STORES SUPPLIED", value: ">7,800 NA SHOPS", accent: true },
              ]}
              bottom={64}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={3223}>
            <SafeKicker label="THE DISGUISE · A CORNER PIZZA SHOP BACKED BY A FREIGHT DISTRIBUTOR" tone="ink" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 200,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "stretch",
                gap: 40,
              }}
            >
              <HeroMetricCard tag="NORTH AMERICA GRID" sub="22 U.S. · 5 CA · 3 Specialty!" accent="ink" width={510}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={8}>
                  30 HUBS
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="FREIGHT FLEET" sub="Leased trucks & trailers!" accent="light" width={510}>
                1,100+
              </HeroMetricCard>
              <HeroMetricCard tag="SUPPLY STAFF" sub="Nearly a third of headcount!" accent="ink" width={510}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={12}>
                  ~3,200
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/warehouse_cutout.png"
              tag="WHOLESALE FOOD DISTRIBUTOR"
              caption="You see a neighborhood carryout counter — yet behind it runs a 30-center cold-chain logistics machine."
              left={88}
              bottom={228}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/ep32/pizza_box_cutout.png"
              tag="NEXT: THE PROFIT INVERSION"
              caption="Now flip to the segment profit footnote — where 60.5% of revenue shrinks to 27% of segment earnings."
              right={88}
              bottom={228}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep32/dough_ball_cutout.png"
              items={[
                { label: "SUPPLY REVENUE", value: "$2,989.5M (60.5%)" },
                { label: "FLEET & HUBS", value: "30 HUBS · 1,100+ TRUCKS" },
                { label: "NEXT AUDIT", value: "PROFIT INVERSION", accent: true },
              ]}
              bottom={64}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
