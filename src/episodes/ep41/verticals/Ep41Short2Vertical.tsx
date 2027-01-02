import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { BrollFloatingStatChartNBE, BrollStickerPopupNBE } from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import {
  CutoutSpecimenStrip,
  SourceBadge,
  VerticalEvidenceStrip,
} from "../../../components/nbe/EpisodeEditorialKit";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { EditorialBarChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import {
  SAFE_9X16,
  VerticalCaptionBand,
  VerticalForensicSlab,
  VerticalFullBleedBroll,
  VerticalProgressBar,
  VerticalStatCard,
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { BookingEscrowVaultDiorama } from "../../../components/nbe/BookingEscrowVaultDiorama";
import { buildVerticalBlooms, buildVerticalSfx, getEp41Vertical, getVBeat } from "./verticalHelpers";

const CLIP = getEp41Vertical("short2");
const B1 = getVBeat(CLIP, "b01_hook"); // 0..109 (109f)
const B2 = getVBeat(CLIP, "b02_hotel_burden"); // 109..412 (303f)
const B3 = getVBeat(CLIP, "b03_airbnb_light"); // 412..664 (252f)
const B4 = getVBeat(CLIP, "b04_loop_turn"); // 664..978 (314f)

// Beat 1 (109f): Hook — "Why does your hotel bill pay $809 million in interest?"
const B1_S0_DUR = 59; // 0..59 (10_urban_facade_sky_pan + property_deed_cutout)
const B1_S1_DUR = B1.durationFrames - B1_S0_DUR; // 50f: 59..109 (ink Marriott $809M debt interest & $604M CapEx slab)

// Beat 2 (303f): Hotel Burden — Marriott franchises/manages 9,805 hotels (51 owned/leased), pays $809M interest + $604M CapEx
const B2_S0_DUR = 78; // 109..187 (11_aerial_apartment_blocks + property_deed_cutout)
const B2_S1_DUR = 74; // 187..261 (cream settled ThermalReceipt Marriott FY25 10-K debt/interest/CapEx ledger)
const B2_S2_DUR = 75; // 261..336 (15_filing_archive_folders + BrollFloatingStatChartNBE $809M & $604M)
const B2_S3_DUR = B2.durationFrames - B2_S0_DUR - B2_S1_DUR - B2_S2_DUR; // 76f: 336..412 (ink SplitFlapCounterNBE -$809M interest / $604M CapEx)

// Beat 3 (252f): Airbnb Light — Zero hotels owned, hosts pay mortgages, Airbnb spent just $33M CapEx all year
const B3_S0_DUR = 84; // 412..496 (09_modern_apartment_facade + beach_house_cutout)
const B3_S1_DUR = 84; // 496..580 (cream EditorialBarChart FY25 CapEx: EXPE $770M / MAR $604M / ABNB $33M)
const B3_S2_DUR = B3.durationFrames - B3_S0_DUR - B3_S1_DUR; // 84f: 580..664 (13_keyboard_checkout_hands + BrollFloatingStatChartNBE Net PP&E)

// Beat 4 (314f): Loop Turn — Tight 92f 3D BookingEscrowVaultDiorama cameo + VerticalStatCard +77% FCF + B-roll float + settled crimson payoff
const B4_S0_DUR = 92; // 664..756 (cream 3D BookingEscrowVaultDiorama vault_focus zoomScale=0.54 cameo <= 100f)
const B4_S1_DUR = 72; // 756..828 (cream VerticalStatCard +77% FCF lead)
const B4_S2_DUR = 78; // 828..906 (12_aerial_city_rooftops + BrollFloatingStatChartNBE $12.22B float & $4.61B vs $2.61B FCF)
const B4_S3_DUR = B4.durationFrames - B4_S0_DUR - B4_S1_DUR - B4_S2_DUR; // 72f: 906..978 (crimson settled payoff slab)

/**
 * Strictly disjoint Short 2 B-roll pool (ONLY clips from short2.brollClips 09..16; 1 mount each, zero overlap with Short 1):
 * B1_S0(59, 10) + B2_S0(78, 11) + B2_S2(75, 15) + B3_S0(84, 09) + B3_S2(84, 13) + B4_S2(78, 12)
 * = 458f (46.8% of 978f).
 */
export const brollDurationFrames = 458;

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

export const Ep41Short2Vertical: React.FC = () => {
  const b1S1Start = B1.startFrame + B1_S0_DUR;

  const b2S1Start = B2.startFrame + B2_S0_DUR;
  const b2S2Start = b2S1Start + B2_S1_DUR;
  const b2S3Start = b2S2Start + B2_S2_DUR;

  const b3S1Start = B3.startFrame + B3_S0_DUR;
  const b3S2Start = b3S1Start + B3_S1_DUR;

  const b4S1Start = B4.startFrame + B4_S0_DUR;
  const b4S2Start = b4S1Start + B4_S1_DUR;
  const b4S3Start = b4S2Start + B4_S2_DUR;

  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.2, durationFrames: 16 },
    { frame: b1S1Start + 2, src: "audio/sfx/sfx_card_slap.wav", volume: 0.2, durationFrames: 16 },
    { frame: b2S1Start + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 18 },
    { frame: b2S2Start + 2, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 16 },
    { frame: b2S3Start + 6, src: "audio/sfx/metal_clank.wav", volume: 0.18, durationFrames: 16 },
    { frame: b3S1Start + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
    { frame: b3S2Start + 2, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 16 },
    { frame: B4.startFrame + 2, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 16 },
    { frame: b4S1Start + 2, src: "audio/sfx/sfx_card_slap.wav", volume: 0.2, durationFrames: 16 },
    { frame: b4S3Start + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CLIP.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_forensic_a.mp3"
        bgmMode="embedded"
        totalFrames={CLIP.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.32}
        pauseBloomWindows={buildVerticalBlooms(CLIP.beats)}
        silenceDips={[
          { startFrame: 387, endFrame: 403, fadeFrames: 4 },
          { startFrame: 644, endFrame: 659, fadeFrames: 4 },
        ]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: b01_hook (0..109) */}
      <Sequence from={B1.startFrame} durationInFrames={B1_S0_DUR}>
        <VerticalFullBleedBroll
          src="media/ep41/broll/10_urban_facade_sky_pan.mp4"
          kicker="MARRIOTT FY2025 SEC 10-K"
          headline="$809M INTEREST"
          markerSub="Annual debt bill inside hotel scale."
          startFrom={0}
          objectPosition="50% center"
          durationFrames={B1_S0_DUR}
          brightness={1.05}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/property_deed_cutout.png"
            label="MARRIOTT DEBT LOAD"
            sublabel="$16.20B debt · $809M/yr interest!"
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
          eyebrow="BALANCE SHEET SHOWDOWN"
          title="$809M DEBT BILL"
          sub="Zero-hotel Airbnb flips the cash ledger!"
          sourceRight="MAR & ABNB FY25 10-K"
          rows={[
            { label: "Marriott FY25 Debt Interest", value: "-$809M / YR", accent: true },
            { label: "Marriott FY25 CapEx", value: "$604M (18×)" },
            { label: "Airbnb FY25 CapEx", value: "$33M (0.27%)", accent: true },
          ]}
          footer="AUDITED FY2025 SEC FORM 10-K · MARRIOTT (MAR) VS. AIRBNB (ABNB)"
          bottomCallout={{
            label: "FREE CASH FLOW GAP",
            note: "Airbnb generated $4.61B FCF vs. Marriott's $2.61B (+77%)",
            metric: "+77% FCF",
          }}
        >
          <SafeEvidenceStrip badge="MARRIOTT DEBT VS. ZERO-HOTEL ABNB" sourceRight="FY2025 SEC 10-K" />
        </VerticalForensicSlab>
      </Sequence>

      {/* Beat 2: b02_hotel_burden (109..412) */}
      <Sequence from={B2.startFrame} durationInFrames={B2_S0_DUR}>
        <VerticalFullBleedBroll
          src="media/ep41/broll/11_aerial_apartment_blocks.mp4"
          kicker="MARRIOTT SYSTEM · FY25 10-K"
          headline="9,805 HOTELS"
          markerSub="Franchised/managed — 51 owned/leased."
          startFrom={0}
          objectPosition="50% center"
          durationFrames={B2_S0_DUR}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/property_deed_cutout.png"
            label="51 OWNED / LEASED"
            sublabel="9,754 franchised · $16.20B debt!"
            position="bottom-left"
            stickerSize={114}
            vertical
            startFrame={-6}
            durationFrames={B2_S0_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={b2S1Start} durationInFrames={B2_S1_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream" vertical>
            <SafeEvidenceStrip badge="MARRIOTT FY25 CASH DRAIN" sourceRight="MARRIOTT FY2025 10-K" />
            <ThermalReceipt
              header="MARRIOTT INT'L (MAR) · FY25 10-K"
              subHeader="9,805 HOTELS (51 OWNED / LEASED)"
              items={[
                {
                  label: "TOTAL DEBT LOAD",
                  price: "$16.20B",
                  sublabel: "System financing & capital return leverage",
                },
                {
                  label: "ANNUAL DEBT INTEREST",
                  price: "-$809M",
                  sublabel: "Net interest: -$767M (only +$42M earned)",
                },
                {
                  label: "ANNUAL CAPEX SPEND",
                  price: "$604M",
                  sublabel: "18.3× Airbnb's $33M capital spending",
                },
              ]}
              footer="NET RESULT: $2.61B FREE CASH FLOW IN FY2025"
              highlightIndex={1}
              highlightStartFrame={-4}
              circleIndex={2}
              circleStartFrame={6}
              printStartFrame={-18}
              framesPerLine={4}
              x={SAFE_9X16.left + 48}
              y={372}
              width={720}
              rotationDeg={-1.1}
              showBarcode
            />
            <CutoutSpecimenStrip
              src="media/nbe/cash_brick_cutout.png"
              tag="HEAVY DEBT SERVICE"
              caption="Even as an asset-light franchisor (51 owned/leased), Marriott paid $809M in FY25 debt interest."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="MAR FY25 10-K"
              text="$5.44B Gross Fees · $19.2B Pass-Through Reimb. · $2.61B FCF"
              left={SAFE_9X16.left + 8}
              bottom={636}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={b2S2Start} durationInFrames={B2_S2_DUR}>
        <VerticalFullBleedBroll
          src="media/ep41/broll/15_filing_archive_folders.mp4"
          kicker="AUDITED SEC FORM 10-K"
          headline="-$809M & $604M"
          markerSub="Interest & CapEx drain $1.41B combined."
          startFrom={0}
          objectPosition="50% center"
          durationFrames={B2_S2_DUR}
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="MARRIOTT FY25 CASH DRAIN"
            unitLabel="MAR 10-K"
            bars={[
              { label: "Debt Interest Paid", value: 809, displayValue: "$809M", isRed: true },
              { label: "Capital Spending", value: 604, displayValue: "$604M" },
            ]}
            position="bottom-left"
            tone="ink"
            vertical
            startFrame={-6}
            durationFrames={B2_S2_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={b2S3Start} durationInFrames={B2_S3_DUR}>
        <GraphPaperDesk surface="ink" vertical>
          <SafeEvidenceStrip badge="DEBT & CAPEX COUNTERWEIGHT" sourceRight="MARRIOTT FY2025 10-K" />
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
              label="MARRIOTT ANNUAL DEBT INTEREST"
              fromValue="$16.2B DEBT"
              toValue="-$809M/YR"
              flipFrame={4}
              flipDuration={10}
              tone="red"
              width={740}
              fontSize={72}
            />
            <SplitFlapCounterNBE
              label="MARRIOTT ANNUAL CAPEX (FY25)"
              fromValue="$1.95B PP&E"
              toValue="$604M CAPEX"
              flipFrame={12}
              flipDuration={10}
              tone="ink"
              width={740}
              fontSize={70}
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
              MARRIOTT NET INTEREST BALANCE · FY2025 10-K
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
              Marriott earned $42M in interest vs. $809M paid (-$767M net) while spending $604M on CapEx.
            </div>
          </div>
          <CutoutSpecimenStrip
            src="media/nbe/property_deed_cutout.png"
            tag="$1,954M NET PP&E"
            caption="Marriott carries $1.95B in net property & equipment and $16.20B in total debt on its balance sheet."
            left={SAFE_9X16.left + 8}
            bottom={698}
            width={SAFE_9X16.width - 16}
          />
          <SourceBadge
            tag="MAR FY25 10-K"
            text="Debt $16.20B · Interest -$809M · CapEx $604M · FCF $2.61B"
            left={SAFE_9X16.left + 8}
            bottom={636}
            dark
          />
        </GraphPaperDesk>
      </Sequence>

      {/* Beat 3: b03_airbnb_light (412..664) */}
      <Sequence from={B3.startFrame} durationInFrames={B3_S0_DUR}>
        <VerticalFullBleedBroll
          src="media/ep41/broll/09_modern_apartment_facade.mp4"
          kicker="ASSET-LIGHT MARKETPLACE"
          headline="0 HOTELS OWNED"
          markerSub="5.5M+ hosts fund 9M+ global listings."
          startFrom={0}
          objectPosition="50% center"
          durationFrames={B3_S0_DUR}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/beach_house_cutout.png"
            label="HOSTS PAY MORTGAGES"
            sublabel="Airbnb Net PP&E = $107M (0.48% assets)!"
            position="bottom-left"
            stickerSize={114}
            vertical
            startFrame={-6}
            durationFrames={B3_S0_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={b3S1Start} durationInFrames={B3_S1_DUR}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="cream" vertical>
            <SafeEvidenceStrip badge="18.3× LOWER CAPITAL SPENDING" sourceRight="ABNB & MAR FY25 10-K" />
            <div style={{ position: "absolute", left: SAFE_9X16.left + 6, top: 368 }}>
              <EditorialBarChart
                title="FY25 *CAPEX* SHOWDOWN"
                subtitle="Annual capital expenditures ($M · SEC Form 10-K)"
                rows={[
                  { label: "EXPEDIA", value: 770, displayValue: "$770M", note: "23.3× ABNB" },
                  { label: "MARRIOTT", value: 604, displayValue: "$604M", note: "18.3× ABNB" },
                  { label: "AIRBNB", value: 33, displayValue: "$33M", isRed: true, note: "0.27% of rev" },
                ]}
                maxValue={850}
                surface="cream"
                framed={false}
                width={SAFE_9X16.width - 12}
                height={510}
                startFrame={-12}
                rowStaggerFrames={4}
                barDurationFrames={12}
                seed={416}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/ep41/key_lockbox_cutout.png"
              tag="0.27% OF REVENUE CAPEX"
              caption="Airbnb's $107M net PP&E is so small (0.48% of assets) it doesn't even get its own balance-sheet line."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="SEC FORM 10-K"
              text="FY25 CapEx: ABNB $33M vs. MAR $604M vs. EXPE $770M"
              left={SAFE_9X16.left + 8}
              bottom={636}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={b3S2Start} durationInFrames={B3_S2_DUR}>
        <VerticalFullBleedBroll
          src="media/ep41/broll/13_keyboard_checkout_hands.mp4"
          kicker="SOFTWARE, NOT CONCRETE"
          headline="JUST $33M CAPEX"
          markerSub="Zero hotel roofs, zero mortgage debt."
          startFrom={0}
          objectPosition="50% center"
          durationFrames={B3_S2_DUR}
          brightness={1.03}
        >
          <BrollFloatingStatChartNBE
            title="NET PP&E ON BOOKS"
            unitLabel="FY25 10-K"
            bars={[
              { label: "Marriott (MAR)", value: 1954, displayValue: "$1,954M" },
              { label: "Airbnb (ABNB)", value: 107, displayValue: "$107M", isRed: true },
            ]}
            position="bottom-left"
            tone="ink"
            vertical
            startFrame={-6}
            durationFrames={B3_S2_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      {/* Beat 4: b04_loop_turn (664..978) — Tight 92f 3D BookingEscrowVaultDiorama cameo + +77% FCF + Float + Payoff */}
      <Sequence from={B4.startFrame} durationInFrames={B4_S0_DUR}>
        <GraphPaperDesk surface="cream" vertical>
          <BookingEscrowVaultDiorama
            width={1080}
            height={1920}
            mode="vault_focus"
            zoomScale={0.54}
            showCallouts={false}
            showLedgerGrid={false}
            sweepDurationFrames={B4_S0_DUR}
            editorialLayer={{
              showLedgerGrid: true,
              avoidRects: [{ x: 180, y: 740, w: 720, h: 360 }],
              notes: [
                {
                  badge: "ZERO-HOTEL CAPEX",
                  text: "$33M FY25 CapEx\nHosts buy homes",
                  x: SAFE_9X16.left + 12,
                  y: 454,
                  arrowStartX: 222,
                  arrowStartY: 572,
                  targetX: 350,
                  targetY: 850,
                  curveOffset: 24,
                  startFrame: -12,
                  fontSize: 32,
                  maxWidth: 336,
                  seed: 414,
                },
                {
                  badge: "FCF CROWN",
                  text: "$4.61B FCF (38%)\n+77% vs Marriott",
                  x: SAFE_9X16.left + 444,
                  y: 454,
                  arrowStartX: 684,
                  arrowStartY: 572,
                  targetX: 730,
                  targetY: 840,
                  curveOffset: -26,
                  startFrame: -6,
                  fontSize: 32,
                  maxWidth: 348,
                  seed: 415,
                },
              ],
              miniChart: {
                title: "FREE CASH FLOW",
                unitLabel: "FY25 10-K",
                bars: [
                  { label: "Airbnb (ABNB)", value: 4.61, displayValue: "$4.61B", isRed: true },
                  { label: "Marriott (MAR)", value: 2.61, displayValue: "$2.61B" },
                ],
                position: "bottom-left",
                tone: "ink",
                startFrame: -12,
                durationFrames: B4_S0_DUR + 30,
                width: 396,
              },
              stamp: {
                topLabel: "ABNB FY25 10-K",
                text: "+77% FCF",
                subLabel: "$4.61B vs $2.61B",
                x: 500,
                y: 1120,
                width: 376,
                rotationDeg: -2.0,
                startFrame: -12,
              },
            }}
          />
          <SafeEvidenceStrip badge="ZERO-HOTEL CASH MACHINE" sourceRight="ABNB & MAR FY25 10-K" />
          <SourceBadge
            tag="FY25 SEC 10-K"
            text="Airbnb $4.61B FCF ($33M CapEx) vs. Marriott $2.61B ($604M)"
            left={SAFE_9X16.left + 8}
            bottom={636}
          />
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={b4S1Start} durationInFrames={B4_S1_DUR}>
        <VerticalStatCard
          kicker="FREE CASH FLOW ADVANTAGE"
          bigNumber="+77%"
          unitLabel="MORE FREE CASH FLOW THAN MARRIOTT"
          subNote="$4.61B Airbnb vs. $2.61B Marriott!"
          top={410}
          tickerText="AIRBNB FY2025 10-K · ZERO HOTELS OWNED · 37.7% FCF MARGIN · "
          durationFrames={B4_S1_DUR}
        >
          <SafeEvidenceStrip badge="AIRBNB BEATS MARRIOTT BY +77% FCF" sourceRight="ABNB & MAR FY25 10-K" />
          <CutoutSpecimenStrip
            src="media/nbe/cash_brick_cutout.png"
            tag="37.7% FCF MARGIN"
            caption="Airbnb turned $12.24B in FY25 revenue into $4.61B in free cash flow — +$2.00B ahead of Marriott."
            left={SAFE_9X16.left + 8}
            bottom={698}
            width={SAFE_9X16.width - 16}
          />
          <SourceBadge
            tag="FY25 10-K"
            text="ABNB $4.61B FCF (+$703M Net Int.) vs. MAR $2.61B (-$767M)"
            left={SAFE_9X16.left + 8}
            bottom={636}
          />
        </VerticalStatCard>
      </Sequence>

      <Sequence from={b4S2Start} durationInFrames={B4_S2_DUR}>
        <VerticalFullBleedBroll
          src="media/ep41/broll/12_aerial_city_rooftops.mp4"
          kicker="PREPAID FLOAT + ASSET-LIGHT"
          headline="$12.22B FLOAT"
          markerSub="Cash arrives months before stay."
          startFrom={0}
          objectPosition="50% center"
          durationFrames={B4_S2_DUR}
          brightness={1.04}
        >
          <BrollFloatingStatChartNBE
            title="PREPAID FLOAT & FCF"
            unitLabel="SEC 10-K/Q"
            bars={[
              { label: "ABNB Q2 26 Peak Float", value: 12.22, displayValue: "$12.22B", isRed: true },
              { label: "ABNB FY25 FCF", value: 4.61, displayValue: "$4.61B", isRed: true },
              { label: "Marriott FY25 FCF", value: 2.61, displayValue: "$2.61B" },
            ]}
            position="bottom-left"
            tone="ink"
            vertical
            startFrame={-6}
            durationFrames={B4_S2_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={b4S3Start} durationInFrames={B4_S3_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <VerticalForensicSlab
            revealStartFrame={-14}
            surface="crimson"
            eyebrow="ZERO-HOTEL CASH SHOWDOWN"
            title="0 HOTELS → +77% FCF"
            sub="Airbnb turns host roofs into a $4.61B engine!"
            sourceRight="ABNB & MAR FY25 10-K"
            rows={[
              { label: "Airbnb FY25 FCF", value: "$4.61B ($33M CapEx)", accent: true },
              { label: "Marriott FY25 FCF", value: "$2.61B ($604M CapEx)" },
              { label: "FY25 Net Interest", value: "+$703M vs -$767M", accent: true },
            ]}
            footer="AUDITED FY2025 SEC FORM 10-K · AIRBNB (ABNB) VS. MARRIOTT (MAR)"
            bottomCallout={{
              label: "ASSET-LIGHT + FLOAT",
              note: "Zero owned hotels, $12.22B Q2 26 peak float, +$2.00B more FCF",
              metric: "$4.61B",
            }}
          >
            <SafeEvidenceStrip badge="ZERO HOTELS · $4.61B FCF CROWN" sourceRight="FY2025 SEC 10-K" />
          </VerticalForensicSlab>
        </BeatTransitionWrap>
      </Sequence>

      <VerticalCaptionBand words={CLIP.words} />
      <VerticalProgressBar totalFrames={CLIP.durationFrames} />
    </AbsoluteFill>
  );
};
