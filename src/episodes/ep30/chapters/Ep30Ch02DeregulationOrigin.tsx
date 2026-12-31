import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { DeskCameraCanvas } from "../../../components/nbe/DeskCameraCanvas";
import {
  CutoutSpecimenStrip,
  HeroMetricCard,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../../../components/nbe/EpisodeEditorialKit";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerFlowDiagram } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import {
  type BeatSpec,
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp30Chapter,
  sliceSubShots,
} from "./chapterHelpers";

const CH02 = getEp30Chapter("ch02");
const B1 = getBeat(CH02, "b01_cab_regulated_era"); // 0..435 (435f)
const B2 = getBeat(CH02, "b02_deregulation_act"); // 435..903 (468f)
const B3 = getBeat(CH02, "b03_hub_spoke_funnel"); // 903..1523 (620f)
const B4 = getBeat(CH02, "b04_fortress_consolidation"); // 1523..1963 (440f)

function sliceWithBroll(beat: BeatSpec, brollFrames: number, brollFirst = true, maxGraphicLen = 135) {
  const graphics = sliceSubShots(
    { ...beat, durationFrames: beat.durationFrames - brollFrames },
    maxGraphicLen,
  );
  if (brollFirst) {
    return [
      { id: `${beat.id}_broll`, startFrame: 0, durationFrames: brollFrames },
      ...graphics.map((s) => ({ ...s, startFrame: s.startFrame + brollFrames })),
    ];
  }
  const offset = beat.durationFrames - brollFrames;
  return [
    ...graphics,
    { id: `${beat.id}_broll`, startFrame: offset, durationFrames: brollFrames },
  ];
}

const S1 = sliceWithBroll(B1, 150, true, 100); // [150 (broll_05), 95, 95, 95]
const S2 = sliceWithBroll(B2, 154, false, 110); // [105, 105, 104, 154 (broll_06)]
const S3 = sliceWithBroll(B3, 152, false, 120); // [117, 117, 117, 117, 152 (broll_08)]
const S4 = sliceWithBroll(B4, 142, false, 105); // [100, 99, 99, 142 (broll_10)]

/**
 * 4 unique daylight B-roll shots, 0 within-chapter repeats, 0 overlap with Ch01 or Ch03:
 * S1[0](150, broll_05_wing_aerial) + S2[3](154, broll_06_tarmac_hub_lineup)
 * + S3[4](152, broll_08_runway_drone) + S4[3](142, broll_10_control_tower)
 * = 598f (30.5% of 1963f).
 */
export const brollDurationFrames = 598;

interface DeregulationDossierCard {
  step: string;
  tag: string;
  title: string;
  metric: string;
  detail: string;
  marginNote: string;
  isRed?: boolean;
}

const DEREG_DOSSIERS: DeregulationDossierCard[] = [
  {
    step: "EXHIBIT 01",
    tag: "PRE-1978 CAB ERA",
    title: "Distance-Locked Fares",
    metric: "MILES = PRICE",
    detail: "The federal Civil Aeronautics Board approved every route and set ticket formulas strictly by mileage.",
    marginNote: "Fly more miles, pay more cash!",
  },
  {
    step: "EXHIBIT 02",
    tag: "OCT 24, 1978 LAW",
    title: "Pub. L. 95-504 Signed",
    metric: "ZERO CAB CAPS",
    detail: "President Jimmy Carter signed the Airline Deregulation Act (92 Stat. 1705), stripping federal route and fare control.",
    marginNote: "Congress flipped the switch!",
    isRed: true,
  },
  {
    step: "EXHIBIT 03",
    tag: "POST-1978 NETWORK",
    title: "Hub-and-Spoke Pivot",
    metric: "MARKET PRICING",
    detail: "Carriers abandoned half-empty direct routes and rebuilt America around high-density hub funnels.",
    marginNote: "Old direct map shattered fast!",
  },
];

export const Ep30Ch02DeregulationOrigin: React.FC = () => {
  const sfxCues = buildBeatSfx(CH02.beats, [
    { frame: 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 6, src: "audio/sfx/paper_snap.wav", volume: 0.19, durationFrames: 16 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 6, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH02.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_b.mp3"
        bgmMode="master"
        totalFrames={CH02.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH02.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 12, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_cab_regulated_era (0..435) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep30/broll/broll_05_wing_aerial.mp4"
          playbackRate={0.94}
          mode="fullbleed"
          kicker="CHAPTER 02 · BEFORE LATE 1978, AIRFARES OBEYED GEOMETRY"
          badgeText="CAB DISTANCE PRICING"
          badgeSub="Before October 1978, the federal Civil Aeronautics Board approved every route and priced strictly by miles."
          brightness={1.1}
        >
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={480}
            y={220}
            width={960}
            height={320}
            label="PRE-1978 RULE: FLY MORE MILES → PAY MORE CASH"
            startFrame={10}
            durationFrames={130}
            seed={3020}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3021}>
            <SafeKicker label="THE REGULATED ERA (1938–1978) · CIVIL AERONAUTICS BOARD" tone="ink" />
            <ThermalReceipt
              header="C.A.B. FEDERAL TARIFF"
              subHeader="PRE-1978 REGULATED DISTANCE FORMULA"
              items={[
                { label: "Route Entry Approval", price: "FEDERAL", sublabel: "CAB assigned every city pair" },
                { label: "Fare Pricing Basis", price: "BY MILES", sublabel: "Strict mileage-tiered rates" },
                { label: "Hidden-City Discount", price: "ZERO", sublabel: "Longer hops always cost more" },
                { label: "Competition Lever", price: "LOCKED", sublabel: "Airlines competed on meals" },
              ]}
              footer="SIMPLE MATH: MORE MILES = HIGHER TICKET"
              circleIndex={1}
              circleStartFrame={10}
              x={104}
              y={180}
              width={660}
              printStartFrame={-18}
              framesPerLine={4}
            />
            <div style={{ position: "absolute", left: 836, top: 204 }}>
              <HeroMetricCard
                tag="PRE-1978 PRICING LAW"
                sub="Every route & fare federally approved!"
                accent="red"
                width={510}
              >
                <RedPenWrap mode="underline" padY={10} color="#FFFFFF" startFrame={8}>
                  BY MILES
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/rubber_stamp_cutout.png"
              tag="FEDERAL RATE REGULATOR"
              caption="For four decades, airlines couldn't launch a single new route or discount a fare without Civil Aeronautics Board approval."
              right={88}
              bottom={156}
              width={996}
            />
            <SourceBadge
              tag="U.S. STATUTES"
              text="Civil Aeronautics Board (pre-Pub. L. 95-504, Oct 1978)"
              right={88}
              bottom={76}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3022}>
            <SafeKicker label="DISTANCE = PRICE · WHY NO ONE FOUND CHEAPER CONNECTIONS" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                top: 236,
                width: 1744,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 40,
              }}
            >
              <SplitFlapCounterNBE
                label="PRE-1978 FEDERAL AIRFARE FORMULA"
                fromValue="FLY MORE MILES"
                toValue="PAY MORE CASH"
                flipFrame={10}
                flipDuration={14}
                tone="ink"
                width={860}
                fontSize={72}
              />
              <HeroMetricCard
                tag="HIDDEN-CITY GAPS"
                sub="Impossible under federal mileage rules!"
                accent="light"
                width={500}
              >
                <RedPenWrap mode="circle" padY={10} startFrame={14}>
                  NONE
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/airplane_card_cutout.png"
              items={[
                { label: "REGULATOR", value: "CIVIL AERONAUTICS BOARD" },
                { label: "FARE RULE", value: "STRICTLY BY DISTANCE" },
                { label: "STATUS BEFORE 1978", value: "POINT-TO-POINT ROUTES", accent: true },
              ]}
              bottom={72}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3023}>
            <SafeKicker label="THE OLD POINT-TO-POINT MAP · RIGID & EXPENSIVE TO FLY" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="PRE-1978 REGULATED ERA"
              leftValue={1978}
              leftDecimals={0}
              leftSub="CAB fixed fares strictly by miles and forced rigid point-to-point route assignments"
              unitCount={25}
              unitShape="ticket"
              rightEyebrow="CONGRESS FLIPS THE SWITCH"
              rightStat="OCT 24"
              rightSub="Airline Deregulation Act dismantled federal route controls overnight!"
              rightCutoutSrc="media/nbe/rubber_stamp_cutout.png"
              startFrame={-8}
              slamFrame={12}
              x={88}
              y={184}
              width={1744}
              height={620}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep30/cutouts/boarding_pass_cutout.png"
              items={[
                { label: "BEFORE OCT 1978", value: "MILEAGE-LOCKED TICKETS" },
                { label: "NEW LEGISLATION", value: "PUB. L. 95-504 (S. 2493)", accent: true },
                { label: "IMMEDIATE SHOCK", value: "DIRECT MAP SHATTERED", accent: true },
              ]}
              bottom={64}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_deregulation_act (435..903) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={16}>
          <DeskCameraCanvas
            worldWidth={1920}
            worldHeight={1080}
            keyframes={[
              { frame: 0, fx: 960, fy: 540, zoom: 1.0 },
              { frame: 52, fx: 960, fy: 538, zoom: 1.01 },
              { frame: 100, fx: 960, fy: 536, zoom: 1.02 },
            ]}
          >
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 76,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 20,
              }}
            >
              <div
                style={{
                  backgroundColor: NBE_COLORS.red,
                  color: "#FFFFFF",
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 15,
                  fontWeight: 800,
                  letterSpacing: 1.6,
                  padding: "8px 16px",
                  flexShrink: 0,
                }}
              >
                ● ARCHIVAL DOSSIER · AIRLINE DEREGULATION ACT OF 1978
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 34, fontWeight: 800, color: NBE_COLORS.ink }}>
                Pub. L. 95-504 (Oct 24, 1978) · End of CAB Distance Fares
              </div>
            </div>

            {DEREG_DOSSIERS.map((d, idx) => (
              <div
                key={d.step}
                style={{
                  position: "absolute",
                  left: 88 + idx * 594,
                  top: 176,
                  width: 556,
                  height: 620,
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3.5px solid ${d.isRed ? NBE_COLORS.red : NBE_COLORS.ink}`,
                  borderTop: `12px solid ${d.isRed ? NBE_COLORS.red : NBE_COLORS.ink}`,
                  padding: "26px 28px",
                  boxSizing: "border-box",
                  boxShadow: "0 18px 36px rgba(17,17,17,0.14)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                    <span
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontSize: 16,
                        fontWeight: 800,
                        letterSpacing: 1.5,
                        color: d.isRed ? NBE_COLORS.red : NBE_COLORS.ink,
                      }}
                    >
                      {d.step}
                    </span>
                    <span
                      style={{
                        backgroundColor: d.isRed ? NBE_COLORS.red : NBE_COLORS.ink,
                        color: "#FFFFFF",
                        fontFamily: NBE_FONTS.mono,
                        fontSize: 13,
                        fontWeight: 800,
                        padding: "5px 12px",
                        letterSpacing: 1.2,
                      }}
                    >
                      {d.tag}
                    </span>
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.serif,
                      fontSize: 40,
                      fontWeight: 800,
                      color: NBE_COLORS.ink,
                      lineHeight: 1.06,
                      marginBottom: 16,
                    }}
                  >
                    {d.title}
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.condensed,
                      fontSize: 50,
                      fontWeight: 700,
                      color: d.isRed ? NBE_COLORS.red : NBE_COLORS.ink,
                      lineHeight: 1.0,
                      paddingBottom: 14,
                      marginBottom: 16,
                      borderBottom: "2px dashed rgba(17,17,17,0.22)",
                    }}
                  >
                    {d.metric}
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.body,
                      fontSize: 22,
                      fontWeight: 500,
                      color: NBE_COLORS.inkSoft,
                      lineHeight: 1.38,
                    }}
                  >
                    {d.detail}
                  </div>
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.hand,
                    fontSize: 30,
                    fontWeight: 700,
                    color: NBE_COLORS.red,
                    marginTop: 14,
                  }}
                >
                  {d.marginNote}
                </div>
              </div>
            ))}

            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                bottom: 78,
                backgroundColor: NBE_COLORS.ink,
                borderTop: `6px solid ${NBE_COLORS.red}`,
                padding: "16px 26px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                boxShadow: "0 16px 32px rgba(17,17,17,0.22)",
              }}
            >
              <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 700, letterSpacing: 1.4, color: "#FAFAF7" }}>
                SIGNED BY PRESIDENT JIMMY CARTER · PUB. L. 95-504 · 92 STAT. 1705
              </span>
              <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 28, fontWeight: 700, color: NBE_SURFACES.ink.accentText }}>
                ROUTES & FARES UNLOCKED TO MARKET PRICING
              </span>
            </div>
          </DeskCameraCanvas>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3025}>
            <SafeKicker label="OCTOBER 24, 1978 · FEDERAL ROUTE & FARE CONTROL STRIPPED" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="95TH U.S. CONGRESS · AIRLINE DEREGULATION ACT OF 1978"
              filingMeta="PUBLIC LAW 95-504 (92 STAT. 1705 · S. 2493) · SIGNED OCT 24, 1978"
              excerptLines={[
                {
                  text: "An Act to amend the Federal Aviation Act of 1958, to encourage, develop, and attain an air transportation system which relies on competitive market forces.",
                  highlightPhrase: "relies on competitive market forces",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Phased out Civil Aeronautics Board authority over domestic airline route assignments and ticket fare regulation.",
                  highlightPhrase: "route assignments and ticket fare regulation",
                  highlightColor: "red",
                  highlightFrame: 14,
                },
              ]}
              marginNote="Airlines could now fly anywhere & price by demand!"
              x={140}
              y={192}
              width={1540}
              startFrame={-8}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/rubber_stamp_cutout.png"
              items={[
                { label: "SIGNED INTO LAW", value: "OCTOBER 24, 1978" },
                { label: "STATUTE CITATION", value: "PUB. L. 95-504" },
                { label: "OLD DIRECT MAP", value: "SHATTERED FAST", accent: true },
              ]}
              bottom={68}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={3026}>
            <SafeKicker label="FREEDOM TO ROUTE · FREEDOM TO PRICE ANY CITY PAIR" tone="ink" />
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
              <HeroMetricCard
                tag="ROUTE CONTROL"
                sub="Launch or drop any city pair!"
                accent="light"
                width={510}
              >
                OPEN MAP
              </HeroMetricCard>
              <HeroMetricCard
                tag="FARE CONTROL"
                sub="Charge what each market bears!"
                accent="ink"
                width={510}
              >
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  UNLIMITED
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard
                tag="LEGACY MAP"
                sub="Point-to-point vanished fast!"
                accent="light"
                width={510}
              >
                <RedPenWrap mode="x-strike" padY={10} startFrame={12}>
                  DIRECT
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/airplane_card_cutout.png"
              tag="NEW COMMERCIAL FREEDOM"
              caption="Once federal mileage rules fell away, airlines raced to redesign their route networks for lower per-seat costs."
              left={88}
              bottom={80}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/cash_brick_cutout.png"
              tag="POINT-TO-POINT BURNED CASH"
              caption="Running half-empty aircraft directly between dozens of mid-sized towns couldn't survive open fare competition."
              right={88}
              bottom={80}
              width={844}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep30/broll/broll_06_tarmac_hub_lineup.mp4"
          playbackRate={0.94}
          mode="fullbleed"
          kicker="POST-1978 REBUILD · AIRLINES CONCENTRATE FLEETS AT CENTRAL HUBS"
          badgeText="OCTOBER 24, 1978"
          badgeSub="Stripped of federal route rules, carriers rebuilt American aviation around giant connecting hubs."
          brightness={1.1}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/airplane_card_cutout.png"
            label="PUB. L. 95-504"
            sublabel="Hub era begins!"
            position="top-right"
            stickerSize={188}
            startFrame={10}
            durationFrames={132}
            seed={3027}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_hub_spoke_funnel (903..1523) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3028}>
              <SafeKicker label="THE HUB-AND-SPOKE ENGINE · BRUECKNER & SPILLER (1994)" tone="red" />
              <MarkerFlowDiagram
                title="HOW *HUB FUNNELS* SLASH PER-SEAT OPERATING COST"
                subtitle="Economies of traffic density (Brueckner & Spiller 1994, Journal of Law & Economics): aggregating spoke demand fills larger jets"
                layout="horizontal"
                surface="cream"
                nodes={[
                  { id: "n1", label: "SPOKE TOWNS", sub: "Thin local demand" },
                  { id: "n2", label: "CENTRAL HUB", sub: "Aggregated funnel", isRed: true },
                  { id: "n3", label: "FULLER JETS", sub: "Bigger aircraft" },
                  { id: "n4", label: "LOWER COST", sub: "Cheaper per seat", isRed: true },
                ]}
                edges={[
                  { from: "n1", to: "n2", label: "Collect", isRed: true },
                  { from: "n2", to: "n3", label: "Pool Traffic" },
                  { from: "n3", to: "n4", label: "Density Scale", isRed: true },
                ]}
                x={88}
                y={180}
                width={1744}
                height={470}
                startFrame={-24}
                seed={3028}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/airplane_card_cutout.png"
                items={[
                  { label: "DIRECT SPOKES", value: "HALF-EMPTY PLANES" },
                  { label: "HUB FUNNEL", value: "POOLS NEARBY TOWNS", accent: true },
                  { label: "ECONOMIC GAIN", value: "ECONOMIES OF DENSITY", accent: true },
                ]}
                bottom={68}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3029}>
            <SafeKicker label="THE NETWORK MATH · WHY DIRECT FLIGHTS BURNED CASH" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="POINT-TO-POINT · DIRECT SPOKES"
              leftValue={50}
              leftSuffix="%"
              leftDecimals={0}
              leftSub="Half-empty planes flying directly between small towns burned jet fuel and crew wages"
              unitCount={25}
              unitShape="dot"
              rightEyebrow="HUB-AND-SPOKE FUNNEL"
              rightStat="1 HUB"
              rightSub="Collects passengers from dozens of small towns, pours them into one hub, and fans them nationwide!"
              rightCutoutSrc="media/nbe/airplane_card_cutout.png"
              startFrame={-8}
              slamFrame={12}
              x={88}
              y={184}
              width={1744}
              height={620}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep30/cutouts/luggage_tag_cutout.png"
              items={[
                { label: "OLD NETWORK", value: "SCATTERED DIRECT HOPS" },
                { label: "NEW ARCHITECTURE", value: "CENTRAL HUB WHEEL", accent: true },
                { label: "AIRCRAFT RESULT", value: "LARGER, FULLER CABINS", accent: true },
              ]}
              bottom={64}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3030}>
            <SafeKicker label="ACADEMIC PROOF · JOURNAL OF LAW & ECONOMICS (1994)" tone="ink" />
            <EvidenceHighlightCard
              sourceHeader="JAN BRUECKNER & PABLO SPILLER (1994) · J. LAW & ECON. 37(2)"
              filingMeta="ECONOMIES OF TRAFFIC DENSITY IN THE DEREGULATED AIRLINE INDUSTRY"
              excerptLines={[
                {
                  text: "Routing spoke passengers through a central hub aggregates traffic density across connecting itineraries onto fewer, larger flights.",
                  highlightPhrase: "aggregates traffic density",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Higher route density enables larger aircraft and higher departure frequencies, cutting marginal per-seat operating costs.",
                  highlightPhrase: "cutting marginal per-seat operating costs",
                  highlightColor: "red",
                  highlightFrame: 14,
                },
              ]}
              marginNote="Hubs weren't an accident — the cost math was unbeatable!"
              x={140}
              y={192}
              width={1540}
              startFrame={-8}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/cash_brick_cutout.png"
              items={[
                { label: "AUTHORS", value: "BRUECKNER & SPILLER" },
                { label: "PUBLISHED", value: "1994 · J. LAW & ECON." },
                { label: "CORE FINDING", value: "LOWER PER-SEAT COST", accent: true },
              ]}
              bottom={68}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3031}>
            <SafeKicker label="THREE OPERATIONAL DIVIDENDS OF THE HUB WHEEL" tone="red" />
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
              <HeroMetricCard
                tag="DIVIDEND 01"
                sub="Bigger aircraft on hub legs!"
                accent="light"
                width={510}
              >
                FULLER JETS
              </HeroMetricCard>
              <HeroMetricCard
                tag="DIVIDEND 02"
                sub="More daily departure banks!"
                accent="ink"
                width={510}
              >
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  MORE FLIGHTS
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard
                tag="DIVIDEND 03"
                sub="Small towns reach coast-to-coast!"
                accent="red"
                width={510}
              >
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={12}>
                  LOWER COST
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep30/cutouts/boarding_pass_cutout.png"
              tag="SPOKE-CITY GAIN"
              caption="Passengers in small towns like Gainesville gained faster one-stop links to hundreds of cities nationwide."
              left={88}
              bottom={80}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/airplane_card_cutout.png"
              tag="THE HIDDEN CATCH"
              caption="Every spoke funnel poured into one central airport — quietly handing a single legacy airline dominant local share."
              right={88}
              bottom={80}
              width={844}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep30/broll/broll_08_runway_drone.mp4"
          playbackRate={0.94}
          mode="fullbleed"
          kicker="ECONOMIES OF DENSITY · POURING DOZENS OF SPOKES INTO ONE HUB"
          badgeText="FULLER CABINS"
          badgeSub="Funneling small-town travelers through central hubs slashed per-seat operating costs across America."
          brightness={1.06}
        >
          <BrollRedMarkerSpotNBE
            kind="circle"
            x={580}
            y={220}
            width={760}
            height={320}
            label="BRUECKNER & SPILLER (1994): DENSITY CUTS SEAT COST"
            startFrame={10}
            durationFrames={132}
            seed={3032}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_fortress_consolidation (1523..1963) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3033}>
              <SafeKicker label="THE CENTER OF THE WHEEL · BIRTH OF THE FORTRESS HUB" tone="red" />
              <CutoutStage
                mode="callout-pin"
                cutoutSrc="media/nbe/airplane_card_cutout.png"
                x={650}
                y={210}
                cutoutWidth={560}
                rotationDeg={-3}
                callouts={[
                  {
                    fromX: 430,
                    fromY: 710,
                    toX: 710,
                    toY: 472,
                    label: "SPOKE EFFICIENCY",
                    noteX: 112,
                    noteY: 718,
                    curveOffset: -42,
                    startFrame: 4,
                  },
                  {
                    fromX: 1388,
                    fromY: 710,
                    toX: 1168,
                    toY: 478,
                    label: "FORTRESS HUB!",
                    noteX: 1378,
                    noteY: 718,
                    curveOffset: 42,
                    startFrame: 12,
                  },
                ]}
                startFrame={-10}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep30/cutouts/boarding_pass_cutout.png"
                items={[
                  { label: "TINY SPOKE CITIES", value: "FASTER CONNECTIONS" },
                  { label: "AIRLINE COST CURVE", value: "SLASHED PER SEAT" },
                  { label: "CENTER OF WHEEL", value: "FORTRESS MONOPOLY", accent: true },
                ]}
                bottom={64}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={3034}>
            <SafeKicker label="THE LUCRATIVE SIDE EFFECT · FORTRESS HUB DOMINANCE" tone="ink" />
            <div
              style={{
                position: "absolute",
                left: 88,
                top: 232,
                width: 1744,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 40,
              }}
            >
              <SplitFlapCounterNBE
                label="WHAT THE HUB FUNNEL HANDED LEGACY CARRIERS"
                fromValue="COST EFFICIENCY"
                toValue="FORTRESS HUBS"
                flipFrame={10}
                flipDuration={14}
                tone="ink"
                width={860}
                fontSize={72}
              />
              <HeroMetricCard
                tag="AT THE CENTER"
                sub="One carrier owns the gates!"
                accent="light"
                width={500}
              >
                <RedPenWrap mode="circle" padY={10} startFrame={14}>
                  LEVERAGE
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/cash_brick_cutout.png"
              items={[
                { label: "GATE CONCENTRATION", value: "1 DOMINANT LEGACY CARRIER" },
                { label: "LOCAL NONSTOP FLYERS", value: "FEW RIVAL ALTERNATIVES", accent: true },
                { label: "NEXT CHAPTER", value: "FEDERAL DOT SHARE DATA", accent: true },
              ]}
              bottom={72}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3035}>
            <SafeKicker label="ONE FUNNEL · TWO COMPLETELY DIFFERENT MARKETS" tone="red" />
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
              <HeroMetricCard
                tag="THROUGH-SPOKE FLYERS"
                sub="Can pick rival airline hubs!"
                accent="light"
                width={510}
              >
                CHOICE
              </HeroMetricCard>
              <HeroMetricCard
                tag="HUB-BOUND FLYERS"
                sub="Captive to one fortress carrier!"
                accent="red"
                width={510}
              >
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={8}>
                  CAPTIVE
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard
                tag="PRICING POWER"
                sub="Shows up straight on receipts!"
                accent="ink"
                width={510}
              >
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={12}>
                  HUB TOLL
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep30/cutouts/boarding_pass_cutout.png"
              tag="CONTESTED THROUGH-PASSENGERS"
              caption="Spoke travelers heading past the hub can route through competing hubs — forcing airlines to discount."
              left={88}
              bottom={80}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/airplane_card_cutout.png"
              tag="CAPTIVE FORTRESS HUB FLYERS"
              caption="Travelers terminating at the center of the wheel face one dominant carrier — next, the federal DOT share proof."
              right={88}
              bottom={80}
              width={844}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep30/broll/broll_10_control_tower.mp4"
          playbackRate={0.92}
          mode="fullbleed"
          kicker="CONTROL TOWER · DOMINATING THE CENTER OF THE WHEEL"
          badgeText="FORTRESS HUBS"
          badgeSub="The exact funnel that lowered per-seat costs also handed legacy carriers massive pricing power at the center."
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/airplane_card_cutout.png"
            label="CENTER OF WHEEL"
            sublabel="Fortress hub power!"
            position="top-right"
            stickerSize={188}
            startFrame={10}
            durationFrames={122}
            seed={3036}
          />
        </SplitFootageDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
