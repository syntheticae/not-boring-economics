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
import { EditorialBarChart, MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import {
  SAFE_9X16,
  VerticalCaptionBand,
  VerticalForensicSlab,
  VerticalFullBleedBroll,
  VerticalProgressBar,
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { buildVerticalBlooms, buildVerticalSfx, getEp31Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp31Vertical("short2");
const B1 = getVBeat(CLIP, "b01_hook"); // 0..214 (214f)
const B2 = getVBeat(CLIP, "b02_quota_scarcity"); // 214..768 (554f)
const B3 = getVBeat(CLIP, "b03_hidden_debt_toll"); // 768..1365 (597f)
const B4 = getVBeat(CLIP, "b04_loop_turn"); // 1365..1571 (206f)

const S1 = sliceVSubShots(B1, 105); // [72, 71, 71] (<= 2.40s)
const S2 = sliceVSubShots(B2, 93); // [93, 93, 92, 92, 92, 92] (<= 3.10s)
const S3 = sliceVSubShots(B3, 100); // [100, 100, 100, 99, 99, 99] (<= 3.33s)
const S4 = sliceVSubShots(B4, 103); // [103, 103] (<= 3.43s)

/**
 * 8 unique daylight B-roll shots (0 duplicates, strictly <= 3.43s per cut, disjoint from Short1):
 * S1[0](72, broll_13_lease_keys) + S1[2](71, broll_07_empty_cafe_seats)
 * + S2[1](93, broll_06_empty_dining_room) + S2[3](92, broll_12_kitchen_labor)
 * + S3[0](100, broll_15_ledger_review) + S3[2](100, broll_09_counting_bills) + S3[4](99, broll_10_cash_register_count)
 * + S4[0](103, broll_14_lease_meeting)
 * = 730f (46.5% of 1571f).
 */
export const brollDurationFrames = 730;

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

export const Ep31Short2Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.2, durationFrames: 16 },
    { frame: B2.startFrame + S2[0].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
    { frame: B2.startFrame + S2[2].startFrame + 2, src: "audio/sfx/sfx_card_slap.wav", volume: 0.2, durationFrames: 16 },
    { frame: B2.startFrame + S2[4].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
    { frame: B3.startFrame + S3[3].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
    { frame: B4.startFrame + S4[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CLIP.voSrc}
        bgmSrc={CLIP.bgmSrc}
        bgmMode="embedded"
        totalFrames={CLIP.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.26}
        bgmOutroVol={0.32}
        pauseBloomWindows={buildVerticalBlooms(CLIP.beats)}
        silenceDips={[
          { startFrame: 749, endFrame: 764, fadeFrames: 4 },
          { startFrame: 1344, endFrame: 1359, fadeFrames: 4 },
        ]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: b01_hook (0..214) */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep31/broll/broll_13_lease_keys.mp4"
          kicker="BOSTON VS. CAMBRIDGE PERMIT"
          headline="$600K VS. $2.5K"
          markerSub="One bridge apart — 240× permit jump."
          durationFrames={S1[0].durationFrames}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/house_key_cutout.png"
            label="BOSTON $600K vs CAMBRIDGE $2.5K"
            sublabel="One bridge · 240× gap!"
            position="bottom-right"
            stickerSize={148}
            vertical
            startFrame={-6}
            durationFrames={S1[0].durationFrames + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-46}
          surface="cream"
          eyebrow="CHARLES RIVER PERMIT GAP"
          title="240× RIVER GAP"
          sub="Same metro area — two opposite state quota rules!"
          sourceRight="MA STATE AUDITOR OCT 2026"
          rows={[
            { label: "Boston Private Resale", value: "$600,000", accent: true },
            { label: "Cambridge Direct Fee", value: "$2,500" },
            { label: "Cross-River Spread", value: "$597,500 (240×)", accent: true },
          ]}
          footer="MASSACHUSETTS AUDITOR 'LICENSE TO POUR' REPORT (OCT 13, 2026)"
          bottomCallout={{
            label: "ONE BRIDGE · $597.5K JUMP",
            note: "State quota vs. local permit control",
            metric: "240× GAP",
          }}
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep31/broll/broll_07_empty_cafe_seats.mp4"
          kicker="TWO SIDES OF ONE RIVER"
          headline="JUST $2,500"
          markerSub="Cambridge issues permits directly to bars."
          durationFrames={S1[2].durationFrames}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/property_deed_cutout.png"
            label="CAMBRIDGE: $2,500"
            sublabel="Zero resale broker!"
            position="bottom-left"
            stickerSize={148}
            vertical
            startFrame={-6}
            durationFrames={S1[2].durationFrames + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      {/* Beat 2: b02_quota_scarcity (214..768) */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <VerticalForensicSlab
            revealStartFrame={-46}
            surface="ink"
            eyebrow="POST-PROHIBITION STATUTE"
            title="1933 MA QUOTA CAP"
            sub="302 towns locked under 1933 state population caps!"
            sourceRight="MA STATE AUDITOR OCT 2026"
            rows={[
              { label: "Quota-Capped MA Towns", value: "302 TOWNS", accent: true },
              { label: "Boston Resale Peak", value: "$600,000", accent: true },
              { label: "Somerville Resale", value: "$175,000" },
            ]}
            footer="BOSTON STAYED STATE-CAPPED · CAMBRIDGE WON LOCAL CONTROL"
            bottomCallout={{
              label: "CAMBRIDGE: LOCAL CONTROL",
              note: "Municipal permits issued directly (~$2.5K)",
              metric: "302 TOWNS",
            }}
          />
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep31/broll/broll_06_empty_dining_room.mp4"
          kicker="FROZEN LICENSE SUPPLY"
          headline="TRADED LIKE LAND"
          markerSub="State caps turned bar permits into scarce assets."
          durationFrames={S2[1].durationFrames}
          brightness={1.1}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/property_deed_cutout.png"
            label="TRADED LIKE REAL ESTATE"
            sublabel="Private resale brokers!"
            position="bottom-right"
            stickerSize={148}
            vertical
            startFrame={-6}
            durationFrames={S2[1].durationFrames + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="cream" vertical>
          <SafeEvidenceStrip badge="LOCAL CONTROL VS. STATE CAP" sourceRight="MA AUDITOR OCT 2026" />
          <CutoutStage
            mode="callout-pin"
            cutoutSrc="media/nbe/house_key_cutout.png"
            x={96}
            y={416}
            cutoutWidth={256}
            rotationDeg={-6}
            startFrame={-10}
            callouts={[
              {
                label: "1933 QUOTA CAP\n302 MA TOWNS",
                noteX: 468,
                noteY: 422,
                fromX: 452,
                fromY: 470,
                toX: 342,
                toY: 488,
                curveOffset: -18,
                startFrame: -10,
              },
              {
                label: "BOSTON RESALE\nUP TO $600K",
                noteX: 468,
                noteY: 604,
                fromX: 452,
                fromY: 650,
                toX: 346,
                toY: 622,
                curveOffset: 20,
                startFrame: -8,
              },
            ]}
          />
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left + 8,
              top: 856,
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
              SAME METRO · OPPOSITE SUPPLY RULES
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
                Cambridge Local Control
              </span>
              <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, color: "#FFFFFF" }}>
                $2,500 FEE
              </span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 8 }}>
              <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: "#FFFFFF" }}>
                Boston Private Resale
              </span>
              <span
                style={{
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 34,
                  fontWeight: 700,
                  color: NBE_SURFACES.ink.accentText,
                }}
              >
                UP TO $600K
              </span>
            </div>
          </div>
          <CutoutSpecimenStrip
            src="media/nbe/gavel_cutout.png"
            tag="PROHIBITION-ERA BOTTLENECK"
            caption="Fixed caps force new bars to buy out retiring license holders on private markets."
            left={SAFE_9X16.left + 8}
            bottom={698}
            width={SAFE_9X16.width - 16}
          />
          <SourceBadge
            tag="MA STATE AUDITOR"
            text="'License to Pour' Audit · Oct 13, 2026"
            left={SAFE_9X16.left + 8}
            bottom={636}
          />
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep31/broll/broll_12_kitchen_labor.mp4"
          kicker="SUPPLY FREEZE · BOSTON"
          headline="LOCKED SUPPLY"
          markerSub="Permits trade like scarce commercial property."
          durationFrames={S2[3].durationFrames}
          brightness={1.1}
        >
          <BrollFloatingStatChartNBE
            title="MA PERMIT RESALE GAP"
            unitLabel="OCT 2026 AUDIT"
            bars={[
              { label: "Boston All-Alcohol", value: 600, displayValue: "$600K", isRed: true },
              { label: "Somerville Resale", value: 175, displayValue: "$175K" },
              { label: "Cambridge Direct", value: 2.5, displayValue: "$2.5K" },
            ]}
            position="bottom-left"
            tone="ink"
            vertical
            startFrame={-6}
            durationFrames={S2[3].durationFrames + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="ink" vertical>
            <SafeEvidenceStrip badge="SCARCITY RENT ECONOMICS" sourceRight="MA AUDITOR · CH. 202" />
            <MarkerSplitBar
              title="$597.5K *SCARCITY RENT*"
              subtitle="Direct permit cost ($2.5K) vs. quota resale premium ($597.5K)"
              segments={[
                { label: "Base Fee", value: 8, displayValue: "$2.5K" },
                { label: "Quota Scarcity Premium", value: 92, displayValue: "99.6% RENT", isRed: true },
              ]}
              surface="ink"
              x={SAFE_9X16.left + 6}
              y={376}
              width={SAFE_9X16.width - 12}
              height={356}
              startFrame={-16}
              seed={314}
            />
            <div
              style={{
                position: "absolute",
                left: SAFE_9X16.left + 8,
                top: 786,
                width: SAFE_9X16.width - 16,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 14,
                boxSizing: "border-box",
              }}
            >
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "2.5px solid rgba(250,250,247,0.28)",
                  borderTop: `6px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "16px 18px",
                }}
              >
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 13,
                    fontWeight: 800,
                    letterSpacing: 1.4,
                    color: NBE_SURFACES.ink.accentText,
                  }}
                >
                  LOST MA VENUES
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 54,
                    fontWeight: 700,
                    lineHeight: 0.98,
                    color: "#FAFAF7",
                    marginTop: 6,
                  }}
                >
                  ~490
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 16, fontWeight: 600, color: "#D5D2CA", marginTop: 6 }}>
                  Blocked by 1933 caps
                </div>
              </div>
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "2.5px solid rgba(250,250,247,0.28)",
                  borderTop: "6px solid #FAFAF7",
                  padding: "16px 18px",
                }}
              >
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 13,
                    fontWeight: 800,
                    letterSpacing: 1.4,
                    color: "#D5D2CA",
                  }}
                >
                  FORGONE MA JOBS
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 54,
                    fontWeight: 700,
                    lineHeight: 0.98,
                    color: "#FAFAF7",
                    marginTop: 6,
                  }}
                >
                  9,500
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 16, fontWeight: 600, color: "#D5D2CA", marginTop: 6 }}>
                  MA Auditor estimate
                </div>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/property_deed_cutout.png"
              tag="REAL-ESTATE ASSET"
              caption="Private license resales price out independent bars before day one."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="MA AUDITOR OCT 2026"
              text="2024 Ch. 202 Added 225 Mostly Non-Transferable Permits"
              left={SAFE_9X16.left + 8}
              bottom={636}
              dark
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-46}
          surface="crimson"
          eyebrow="MA STATE AUDITOR IMPACT"
          title="490 BARS LOST"
          sub="Quota caps cost Massachusetts ~490 venues & 9,500 jobs!"
          sourceRight="MA AUDITOR · CH. 202"
          rows={[
            { label: "Estimated Lost Venues", value: "~490 VENUES", accent: true },
            { label: "Estimated Lost Jobs", value: "9,500 JOBS", accent: true },
            { label: "2024 Ch. 202 Boston Relief", value: "225 PERMITS" },
          ]}
          footer="MOST NEW 2024 BOSTON PERMITS ARE NON-TRANSFERABLE TO BLOCK FLIPPING"
          bottomCallout={{
            label: "STATE AUDIT",
            note: "Artificial scarcity blocks independent bars",
            metric: "9,500 JOBS",
          }}
        />
      </Sequence>

      {/* Beat 3: b03_hidden_debt_toll (768..1365) */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep31/broll/broll_15_ledger_review.mp4"
          kicker="MA STATE AUDITOR · OCT 2026"
          headline="~490 LOST"
          markerSub="Caps cost Massachusetts ~490 restaurants."
          durationFrames={S3[0].durationFrames}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/gavel_cutout.png"
            label="~490 RESTAURANTS LOST"
            sublabel="9,500 jobs forgone!"
            position="bottom-right"
            stickerSize={148}
            vertical
            startFrame={-6}
            durationFrames={S3[0].durationFrames + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <VerticalForensicSlab
            revealStartFrame={-46}
            surface="cream"
            eyebrow="2024 REFORM · CHAPTER 202"
            title="225 NEW PERMITS"
            sub="Boston's 2024 relief made most new permits non-transferable!"
            sourceRight="MA CH. 202 · AUDITOR"
            rows={[
              { label: "New Boston Permits (3 Yrs)", value: "225 LICENSES" },
              { label: "Resale Speculation Rule", value: "NON-TRANSFER", accent: true },
              { label: "Quota-Capped MA Towns", value: "302 TOWNS", accent: true },
            ]}
            footer="NON-TRANSFERABLE PERMITS RETURN TO THE CITY INSTEAD OF PRIVATE BROKERS"
            bottomCallout={{
              label: "RESALE CURB",
              note: "New permits cannot be flipped for $600K",
              metric: "225 ADDED",
            }}
          />
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep31/broll/broll_09_counting_bills.mp4"
          kicker="NEW JERSEY · N.J.S.A. 33:1-12.14"
          headline="UP TO $1.6M"
          markerSub="1947 cap: 1 license per 3,000 residents."
          durationFrames={S3[2].durationFrames}
          brightness={1.02}
        >
          <BrollFloatingStatChartNBE
            title="CHERRY HILL NJ: $1.6M"
            unitLabel="WHYY · NJ STATUTE"
            bars={[
              { label: "Cherry Hill NJ Peak", value: 1600, displayValue: "$1.6M", isRed: true },
              { label: "Boston MA Resale", value: 600, displayValue: "$600K", isRed: true },
              { label: "NJ Statewide Avg", value: 350, displayValue: "$350K" },
              { label: "Cambridge Direct", value: 2.5, displayValue: "$2.5K" },
            ]}
            position="bottom-left"
            tone="ink"
            vertical
            startFrame={-6}
            durationFrames={S3[2].durationFrames + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream" vertical>
            <SafeEvidenceStrip badge="LIQUOR LICENSE RESALE LADDER" sourceRight="MA AUDITOR · WHYY NJ" />
            <div style={{ position: "absolute", left: SAFE_9X16.left + 18, top: 368 }}>
              <EditorialBarChart
                title="QUOTA *PRICE WALL*"
                subtitle="Direct municipal fee vs. quota-capped resale market"
                rows={[
                  { label: "Cherry Hill NJ", value: 1600, displayValue: "$1.6M", isRed: true, note: "1947 NJ cap" },
                  { label: "Boston MA", value: 600, displayValue: "$600K", isRed: true, note: "1933 MA cap" },
                  { label: "NJ Avg Resale", value: 350, displayValue: "$350K", note: "1 per 3,000" },
                  { label: "Cambridge MA", value: 2.5, displayValue: "$2.5K", note: "local control" },
                ]}
                maxValue={1750}
                surface="cream"
                framed={false}
                width={780}
                height={552}
                startFrame={-10}
                rowStaggerFrames={6}
                barDurationFrames={14}
                seed={315}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/property_deed_cutout.png"
              tag="POSTWAR QUOTA BUBBLE"
              caption="New Jersey's 1947 cap (1 per 3,000 residents) pushed suburban permits to $1.6M."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="MA AUDITOR · WHYY NJ"
              text="N.J.S.A. 33:1-12.14 (1947) · MA 1933 Quota Cap"
              left={SAFE_9X16.left + 8}
              bottom={636}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep31/broll/broll_10_cash_register_count.mp4"
          kicker="PRE-OPENING CAPITAL DRAIN"
          headline="DEBT ON DAY 1"
          markerSub="Financing a quota permit eats margin early."
          durationFrames={S3[4].durationFrames}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/thermal_receipt_cutout.png"
            label="7% DRINK DEBT TOLL"
            sublabel="$1.12/drink before profit!"
            position="bottom-right"
            stickerSize={148}
            vertical
            startFrame={-6}
            durationFrames={S3[4].durationFrames + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-46}
          surface="ink"
          eyebrow="OPENING-NIGHT DEBT BURDEN"
          title="7% DEBT TOLL"
          sub="Build-out & license notes take $1.12 off every $16 drink!"
          sourceRight="TOAST · NRA · WHYY"
          rows={[
            { label: "Build-Out + License Note", value: "7.0% ($1.12)", accent: true },
            { label: "Surviving Bar Pre-Tax Net", value: "6.0% ($0.96)", accent: true },
            { label: "NJ Peak Permit Capital", value: "UP TO $1.6M" },
          ]}
          footer="DEBT SERVICE ALONE CAN EXCEED A SURVIVING BAR'S ENTIRE 6% NET MARGIN"
          bottomCallout={{
            label: "DAY-1 BURDEN",
            note: "Fixed permit loans crush thin margins",
            metric: "7% > 6%",
          }}
        />
      </Sequence>

      {/* Beat 4: b04_loop_turn (1365..1571) — ZERO promo outro; seamless loop into Beat 1 */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep31/broll/broll_14_lease_meeting.mp4"
          headline="FROZEN SUPPLY"
          markerSub="Debt hits every drink before opening night."
          headlineTop={428}
          durationFrames={S4[0].durationFrames}
          brightness={1.12}
        >
          <SafeEvidenceStrip badge="QUOTA SCARCITY = DAY-1 DEBT" sourceRight="MA AUDITOR · WHYY NJ" />
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/house_key_cutout.png"
            label="DEBT BEFORE OPENING NIGHT"
            sublabel="State caps inflate resales!"
            position="bottom-right"
            stickerSize={148}
            vertical
            startFrame={-6}
            durationFrames={S4[0].durationFrames + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <VerticalForensicSlab
            revealStartFrame={-46}
            surface="ink"
            eyebrow="ARTIFICIAL SCARCITY"
            title="1933 CAP = $600K TOLL"
            sub="Frozen supply explodes resale prices — which is why..."
            sourceRight="MA AUDITOR · WHYY NJ"
            rows={[
              { label: "Cambridge Direct Permit", value: "$2,500" },
              { label: "Boston Quota Resale", value: "$600,000", accent: true },
              { label: "Cherry Hill NJ Peak", value: "$1.6M", accent: true },
            ]}
            footer="WHEN STATE QUOTAS FREEZE SUPPLY ACROSS ONE RIVER BORDER · LOOP SEAM"
            bottomCallout={{
              label: "MA AUDITOR · WHYY NJ",
              note: "Artificial scarcity explodes resale prices",
              metric: "$2.5K → $600K",
            }}
          >
            <SafeEvidenceStrip badge="ARTIFICIAL SCARCITY" sourceRight="MA AUDITOR · WHYY NJ" />
          </VerticalForensicSlab>
        </BeatTransitionWrap>
      </Sequence>

      <VerticalCaptionBand words={CLIP.words} />
      <VerticalProgressBar totalFrames={CLIP.durationFrames} />
    </AbsoluteFill>
  );
};
