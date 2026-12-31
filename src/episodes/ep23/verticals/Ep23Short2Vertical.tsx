import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { BrollFloatingStatChartNBE, BrollStickerPopupNBE } from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import type { DioramaEditorialLayerProps } from "../../../components/nbe/DioramaEditorialLayer";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import {
  SAFE_9X16,
  VerticalCaptionBand,
  VerticalForensicSlab,
  VerticalFullBleedBroll,
  VerticalProgressBar,
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { CornerLandlordDiorama } from "../../../components/nbe/CornerLandlordDiorama";
import { CutoutSpecimenStrip, SourceBadge } from "../components/ep23Ui";
import { buildVerticalBlooms, buildVerticalSfx, getEp23Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp23Vertical("short2");
const B1 = getVBeat(CLIP, "hook"); // 0..191 (191f)
const B2 = getVBeat(CLIP, "myth_vs_filing"); // 191..758 (567f)
const B3 = getVBeat(CLIP, "sales_ratchet"); // 758..1237 (479f)
const B4 = getVBeat(CLIP, "loop_payoff"); // 1237..1398 (161f)

const S1 = sliceVSubShots(B1, 84); // [64, 64, 63]
const S2 = sliceVSubShots(B2, 86); // [81, 81, 81, 81, 81, 81, 81]
const S3 = sliceVSubShots(B3, 86); // [80, 80, 80, 80, 80, 79]
const S4 = sliceVSubShots(B4, 84); // [81, 80]

/**
 * 10 unique daylight B-roll shots, 0 repeats, <= 2.70s per cut:
 * S1[0](64, broll_06_suburban_corner) + S1[2](63, broll_07_highway_aerial)
 * + S2[0](81, broll_14_commercial_lot) + S2[2](81, broll_10_lease_signing) + S2[4](81, broll_09_keys_handoff) + S2[6](81, broll_13_crane_site)
 * + S3[1](80, broll_03_burger_fries) + S3[3](80, broll_01_fries_scoop) + S3[5](79, broll_11_dollar_macro)
 * + S4[0](81, broll_12_cash_payout) = 771f (55.2% of 1398f).
 */
export const brollDurationFrames = 771;

const SUBLEASE_3D_EDITORIAL: Omit<DioramaEditorialLayerProps, "width" | "height" | "localFrame"> = {
  showLedgerGrid: true,
  notes: [
    {
      badge: "44% UNOWNED LAND",
      text: "Master lease ->\n20-yr sublet!",
      x: 84,
      y: 356,
      arrowStartX: 354,
      arrowStartY: 422,
      targetX: 525,
      targetY: 790,
      curveOffset: -28,
      startFrame: 4,
      endFrame: 80,
      fontSize: 34,
      rotationDeg: -1.8,
      maxWidth: 270,
      seed: 821,
    },
  ],
  stamp: {
    topLabel: "MASTER TENANT",
    text: "$1.63B → $10.4B",
    subLabel: "SALES-LINKED SUBLEASE",
    x: 446,
    y: 326,
    width: 392,
    rotationDeg: -2.4,
    startFrame: 4,
  },
};

export const Ep23Short2Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.18, durationFrames: 26 },
    { frame: B2.startFrame + S2[5].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.22, durationFrames: 16 },
    { frame: B3.startFrame + S3[0].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
    { frame: B4.startFrame + S4[1].startFrame + 4, src: "audio/sfx/sub_drop.wav", volume: 0.22, durationFrames: 18 },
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
        silenceDips={[{ startFrame: B3.startFrame - 14, endFrame: B3.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: hook (0..191) */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep23/broll/broll_06_suburban_corner.mp4"
          kicker="MCDONALD'S REAL ESTATE MYTH CHECK"
          headline="$10.4B RENT"
          markerSub="Stop telling friends McDonald's owns every corner lot!"
          durationFrames={S1[0].durationFrames}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/property_deed_cutout.png"
            label="56% OWNED"
            sublabel="44% master-leased!"
            position="bottom-right"
            stickerSize={150}
            vertical
            startFrame={6}
            durationFrames={54}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-46}
          surface="crimson"
          eyebrow="THE VIRAL MYTH · FACT-CHECKED"
          title="44% LEASED"
          sub="Headquarters pulls $10.4B in rent without owning nearly half its core dirt!"
          sourceRight="MCD FY25 10-K"
          rows={[
            { label: "Core Land Owned Outright", value: "~56%" },
            { label: "Core Land Master-Leased", value: "~44%", accent: true },
          ]}
          footer="MASTER TENANT ARBITRAGE · PAGE 19"
          bottomCallout={{
            label: "RENT COLLECTED",
            note: "FY2025 SEC Form 10-K",
            metric: "$10.44B",
          }}
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep23/broll/broll_07_highway_aerial.mp4"
          kicker="OPEN THE ACTUAL 10-K FILING"
          headline="CHECK THE DEEDS"
          markerSub="Viral videos get half the real estate math wrong."
          durationFrames={S1[2].durationFrames}
          brightness={1.06}
        />
      </Sequence>

      {/* Beat 2: myth_vs_filing (191..758) */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep23/broll/broll_14_commercial_lot.mp4"
          kicker="VIRAL CLAIM vs SEC BALANCE SHEET"
          headline="NOT ALL DIRT"
          markerSub="Even in core consolidated markets, HQ owns ~56% of the land."
          durationFrames={S2[0].durationFrames}
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-46}
          surface="ink"
          eyebrow="CONSOLIDATED MARKETS · 10-K P. 19"
          title="56% LAND"
          sub="McDonald's owns ~56% of land and ~80% of buildings — leasing the rest!"
          sourceRight="MCD FY25 10-K"
          rows={[
            { label: "Land Owned Outright", value: "~56%" },
            { label: "Buildings Owned Outright", value: "~80%" },
            { label: "Unowned Master-Leased Lots", value: "~44%", accent: true },
          ]}
          footer="LONG-TERM GROUND LEASES SUBLET TO OPERATORS"
          bottomCallout={{
            label: "PAID TO LANDLORDS",
            note: "Annual underlying ground lease cost",
            metric: "$1.63B",
          }}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep23/broll/broll_10_lease_signing.mp4"
          kicker="THE MIDDLEMAN MOVE · MASTER TENANT"
          headline="20-YR SUBLET"
          markerSub="Signs long-term ground leases, then sublets corners to franchisees!"
          durationFrames={S2[2].durationFrames}
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="MASTER-LEASE SPREAD"
            unitLabel="FY2025 (USD BILLIONS)"
            bars={[
              { label: "Paid Out on Leases", value: 1.63, displayValue: "$1.63B" },
              { label: "Rent Collected In", value: 10.44, displayValue: "$10.44B", isRed: true },
            ]}
            position="bottom-left"
            tone="paper"
            vertical
            startFrame={6}
            durationFrames={68}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="cream" vertical>
          <div style={{ position: "absolute", left: SAFE_9X16.left + 12, top: 342, width: SAFE_9X16.width - 24 }}>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.8, marginBottom: 14 }}>
              MASTER-TENANT ARBITRAGE · FY2025
            </div>
            <SplitFlapCounterNBE
              label="GROUND LEASE PAID OUT → FRANCHISE RENT IN"
              fromValue="$1.63B OUT"
              toValue="$10.44B IN"
              flipFrame={12}
              flipDuration={14}
              tone="red"
              width={SAFE_9X16.width - 40}
              fontSize={62}
            />
          </div>
          <CutoutSpecimenStrip
            src="media/nbe/house_key_cutout.png"
            tag="20-YEAR SUBLEASE CONTROL"
            caption="16-year average remaining lease term gives Chicago corner control without buying every parcel."
            left={SAFE_9X16.left + 12}
            bottom={732}
            width={SAFE_9X16.width - 40}
          />
          <SourceBadge tag="LEASE NOTE" text="$14.84B Lease Liabilities · 16-Yr Avg Term" left={SAFE_9X16.left + 12} bottom={660} />
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep23/broll/broll_09_keys_handoff.mp4"
          kicker="HOW MASTER LEASES LOCK IN PRIME CORNERS"
          headline="SUBLET THE LOT"
          markerSub="Step inside the 3D master-sublease corner engine."
          durationFrames={S2[4].durationFrames}
          brightness={1.06}
        />
      </Sequence>

      {/* Bright Studio 3D Kinetic Diorama — S2[5] spans 596..677, sampled at 45% = frame 629! */}
      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <CornerLandlordDiorama
            width={1080}
            height={1920}
            mode="master_sublease"
            title="MASTER-SUBLEASE ENGINE"
            subtitle="44% Leased Dirt Sublet on 20-Year Sales-Linked Deals"
            startFrame={0}
            sweepDurationFrames={S2[5].durationFrames}
            zoomScale={0.78}
            showCallouts={false}
            showLedgerGrid
            editorialLayer={SUBLEASE_3D_EDITORIAL}
          />
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep23/broll/broll_13_crane_site.mp4"
          kicker="NOW HERE'S THE SHARPER CATCH..."
          headline="NOT FLAT RENT"
          markerSub="Check how much of that $10.4B floats with store sales!"
          durationFrames={S2[6].durationFrames}
          brightness={1.06}
        />
      </Sequence>

      {/* Beat 3: sales_ratchet (758..1237) */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <VerticalForensicSlab
            revealStartFrame={-46}
            surface="crimson"
            eyebrow="THE SHARPER CATCH · 10-K P. 53"
            title="70.8% FLOATS"
            sub="Under a third is fixed rent — 71% is percentage rent off gross sales!"
            sourceRight="FLOOR vs TOTAL"
            rows={[
              { label: "2026 Fixed Minimum Floor", value: "$3.05B (29%)" },
              { label: "Variable Percentage Rent", value: "$7.40B (71%)", accent: true },
            ]}
            footer="WIRED STRAIGHT INTO THE REGISTER"
            bottomCallout={{
              label: "VARIABLE SHARE",
              note: "Rises automatically with menu prices",
              metric: "~71%",
            }}
          />
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep23/broll/broll_03_burger_fries.mp4"
          kicker="PERCENTAGE RENT · STRAIGHT OFF THE REGISTER"
          headline="MENU UP = RENT UP"
          markerSub="When food inflation forces combo prices up, rent climbs too!"
          durationFrames={S3[1].durationFrames}
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/cash_brick_cutout.png"
            label="~11% GROSS"
            sublabel="+ ~4.6% royalty"
            position="bottom-right"
            stickerSize={150}
            vertical
            startFrame={6}
            durationFrames={66}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-46}
          surface="ink"
          eyebrow="THE INFLATION RATCHET"
          title="TOP-LINE FIRST"
          sub="Higher combo prices automatically lift Chicago's rent check!"
          sourceRight="CONV. STORES"
          rows={[
            { label: "Owner Raises Combo Price", value: "+20%" },
            { label: "Beef & Wage Inflation", value: "OWNER PAYS" },
            { label: "Chicago Gross-Sales Rent", value: "+20% AUTO", accent: true },
          ]}
          footer="BUILT-IN INFLATION ESCALATOR"
          bottomCallout={{
            label: "RENT FLOOR",
            note: "Protected downside, uncapped upside",
            metric: "$3.05B+",
          }}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep23/broll/broll_01_fries_scoop.mp4"
          kicker="LOCAL OWNERS RAISE COMBO PRICES"
          headline="CHICAGO LIFTS"
          markerSub="Percentage rent climbs straight off gross register sales."
          durationFrames={S3[3].durationFrames}
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk surface="cream" vertical>
          <div style={{ position: "absolute", left: SAFE_9X16.left + 12, top: 342, width: SAFE_9X16.width - 24 }}>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.8, marginBottom: 14 }}>
              FLOOR vs ACTUAL RENT · MCD 10-K
            </div>
            <SplitFlapCounterNBE
              label="FIXED MINIMUM FLOOR → TOTAL ANNUAL RENT"
              fromValue="$3.05B FLOOR"
              toValue="$10.44B RENT"
              flipFrame={12}
              flipDuration={14}
              tone="red"
              width={SAFE_9X16.width - 40}
              fontSize={62}
            />
          </div>
          <CutoutSpecimenStrip
            src="media/nbe/property_deed_cutout.png"
            tag="UNOWNED DIRT · REAL RENT"
            caption="Master leases plus sales-linked percentage rent turn every busy drive-thru into recurring rent."
            left={SAFE_9X16.left + 12}
            bottom={732}
            width={SAFE_9X16.width - 40}
          />
          <SourceBadge tag="10-K P. 53" text="$3,045M Fixed Floor vs $10,442M Total Rent" left={SAFE_9X16.left + 12} bottom={660} />
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep23/broll/broll_11_dollar_macro.mp4"
          kicker="MASTER LEASES + PERCENTAGE RENT"
          headline="EVERY COMBO"
          markerSub="Chicago collects off every combo — owned land or not!"
          durationFrames={S3[5].durationFrames}
          brightness={1.06}
        />
      </Sequence>

      {/* Beat 4: loop_payoff (1237..1398) — ZERO promo end-card, seamless loop! */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep23/broll/broll_12_cash_payout.mp4"
          kicker="THE REAL ESTATE ARBITRAGE"
          headline="CONTROL > OWNERSHIP"
          markerSub="Master leases and percentage rent let headquarters collect off every combo..."
          durationFrames={S4[0].durationFrames}
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-46}
          surface="crimson"
          eyebrow="LOOP BACK TO THE MYTH"
          title="44% LEASED"
          sub="Master leases and percentage rent collect off every combo you buy, so..."
          sourceRight="NYSE: MCD"
          rows={[
            { label: "Core Land Owned Outright", value: "~56%" },
            { label: "Sales-Linked Rent Share", value: "~71%", accent: true },
          ]}
          footer="CONTROL THE LEASE · CAPTURE THE TOP LINE"
          bottomCallout={{
            label: "ANNUAL RENT",
            note: "Even on unowned corner dirt",
            metric: "$10.44B",
          }}
        />
      </Sequence>

      <VerticalProgressBar totalFrames={CLIP.durationFrames} label="MCD MASTER-LEASE AUDIT" />
      <VerticalCaptionBand words={CLIP.words} />
    </AbsoluteFill>
  );
};
