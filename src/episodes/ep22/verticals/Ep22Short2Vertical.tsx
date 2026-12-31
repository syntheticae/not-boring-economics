import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { BrollFloatingStatChartNBE, BrollStickerPopupNBE } from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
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
import { BoutiqueVaultDiorama } from "../../../components/nbe/BoutiqueVaultDiorama";
import { CutoutSpecimenStrip, SourceBadge } from "../components/ep22Ui";
import { buildVerticalBlooms, buildVerticalSfx, getEp22Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp22Vertical("short2");
const B1 = getVBeat(CLIP, "hook"); // 0..229 (229f)
const B2 = getVBeat(CLIP, "rcpo_paradox"); // 229..579 (350f)
const B3 = getVBeat(CLIP, "paper_trust_machine"); // 579..1161 (582f)
const B4 = getVBeat(CLIP, "loop_payoff"); // 1161..1253 (92f)

const S1 = sliceVSubShots(B1, 80); // 3 shots: [77, 76, 76]
const S2 = sliceVSubShots(B2, 90); // 4 shots: [88, 88, 87, 87]
const S3 = sliceVSubShots(B3, 86); // 7 shots: [84, 83, 83, 83, 83, 83, 83]
const S4 = sliceVSubShots(B4, 94); // 1 shot: [92]

/**
 * 7 unique daylight B-roll shots, 0 repeats, <= 3.07s per cut:
 * S1[0](77, broll_01_watch_green) + S1[2](76, broll_04_cash_fan)
 * + S2[1](88, broll_06_phone_browse) + S2[3](87, broll_02_watch_gears)
 * + S3[1](83, broll_03_gold_movement) + S3[3](83, broll_13_boardroom_charts)
 * + S3[6](83, broll_05_cash_count) = 577f (46.0% of 1253f).
 */
export const brollDurationFrames = 577;

export const Ep22Short2Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.18, durationFrames: 28 },
    { frame: B3.startFrame + S3[0].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.22, durationFrames: 18 },
    { frame: B4.startFrame + 4, src: "audio/sfx/sub_drop.wav", volume: 0.22, durationFrames: 20 },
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

      {/* Beat 1: hook (0..229) */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep22/broll/broll_14_pocket_watches.mp4"
          kicker="ROLEX CERTIFIED PRE-OWNED · RCPO"
          headline="+30% ON USED?!"
          markerSub="Why pay 30% extra on a $15,000 used Rolex at a boutique?"
          durationFrames={S1[0].durationFrames}
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep22/cpo_wax_seal_cutout.png"
            label="OFFICIAL SEAL"
            sublabel="+23% to +30% extra!"
            position="bottom-right"
            stickerSize={154}
            vertical
            startFrame={6}
            durationFrames={64}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <VerticalForensicSlab
          surface="crimson"
          eyebrow="SECOND-HAND PARADOX"
          title="30% MARKUP"
          sub="Used watches are supposed to save cash — NOT add thousands!"
          sourceRight="WATCHCHARTS '26"
          rows={[
            { label: "Gray-Market Used Watch", value: "$15,000" },
            { label: "Official Boutique RCPO", value: "+23%–30%", accent: true },
          ]}
          footer="EXACT SAME REFERENCE · MASSIVE TRUST GAP"
          bottomCallout={{
            label: "MEDIAN PREMIUM",
            note: "Over independent gray dealers",
            metric: "+$3.8K",
          }}
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep22/broll/broll_04_cash_fan.mp4"
          kicker="BUYING SECOND-HAND · USUAL RULE"
          headline="USED = CHEAPER?"
          markerSub="Not inside Rolex's official Certified Pre-Owned program!"
          durationFrames={S1[2].durationFrames}
        />
      </Sequence>

      {/* Beat 2: rcpo_paradox (229..579) */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <VerticalForensicSlab
          surface="ink"
          eyebrow="MORGAN STANLEY & WATCHCHARTS (2026)"
          title="SAME WATCH"
          sub="Double-digit markups over gray dealers for the exact same model!"
          sourceRight="MS / WATCHCHARTS"
          rows={[
            { label: "Same Steel Reference", value: "IDENTICAL" },
            { label: "RCPO Median Markup", value: "+22.6–30.2%", accent: true },
            { label: "Eligibility Cut (May '25)", value: "2+ YRS OLD" },
          ]}
          footer="WHY DO BUYERS HAPPILY PAY THOUSANDS EXTRA?"
          bottomCallout={{
            label: "PAPER & SEAL",
            note: "Official Swiss authentication premium",
            metric: "2-YR",
          }}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep22/broll/broll_06_phone_browse.mp4"
          kicker="GRAY MARKET VS OFFICIAL BOUTIQUE"
          headline="DOUBLE-DIGIT GAP"
          markerSub="Independent listings sit thousands below official RCPO tags."
          durationFrames={S2[1].durationFrames}
        >
          <BrollFloatingStatChartNBE
            title="USED ROLEX MARKUP"
            unitLabel="MEDIAN TAG"
            bars={[
              { label: "Gray Dealer", value: 15.0, displayValue: "$15.0K" },
              { label: "Boutique RCPO", value: 19.0, displayValue: "$18.8K+", isRed: true },
            ]}
            position="bottom-left"
            tone="paper"
            vertical
            startFrame={8}
            durationFrames={72}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <BoutiqueVaultDiorama
          width={1080}
          height={1920}
          mode="cpo_vault"
          title="GRAY VS. OFFICIAL SEAL"
          subtitle="SAME REFERENCE · +23% TO +30% TRUST PREMIUM"
          startFrame={0}
          sweepDurationFrames={S2[2].durationFrames}
          zoomScale={1.34}
          showCallouts={false}
          showLedgerGrid
          editorialLayer={{
            showLedgerGrid: true,
            notes: [
              {
                badge: "SWISS AUTH + 2-YR CARD",
                text: "Official wax seal adds\n+$3,780 median markup!",
                x: 84,
                y: 576,
                arrowStartX: 468,
                arrowStartY: 642,
                targetX: 655,
                targetY: 845,
                curveOffset: -28,
                startFrame: 4,
                endFrame: 86,
                fontSize: 34,
                rotationDeg: -1.8,
                maxWidth: 380,
                seed: 621,
              },
            ],
            stamp: {
              topLabel: "WATCHCHARTS · Q2 2026",
              text: "+30% SEAL",
              subLabel: "OFFICIAL TRUST MARKUP",
              x: 520,
              y: 530,
              width: 340,
              rotationDeg: -3.2,
              startFrame: 12,
            },
          }}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep22/broll/broll_02_watch_gears.mp4"
          kicker="WHAT BUYERS ACTUALLY PAY FOR"
          headline="ZERO FAKE RISK"
          markerSub="Official Swiss authentication, factory service, and guarantee card!"
          durationFrames={S2[3].durationFrames}
          brightness={1.22}
        />
      </Sequence>

      {/* Beat 3: paper_trust_machine (579..1161) */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <VerticalForensicSlab
            surface="crimson"
            eyebrow="THE PAPER-AND-SEAL MACHINE"
            title="TRUST COSTS $3.8K"
            sub="Buyers gladly pay extra for zero counterfeit anxiety!"
            sourceRight="ROLEX RCPO"
            rows={[
              { label: "1. Official Swiss Auth", value: "VERIFIED" },
              { label: "2. Fresh Factory Service", value: "INCLUDED" },
              { label: "3. Guarantee Card", value: "2 YEARS", accent: true },
            ]}
            footer="AUTHENTICATION TURNS USED STOCK INTO A $500M+ ENGINE"
            bottomCallout={{
              label: "SEAL VALUE",
              note: "Factory warranty + wax tag",
              metric: "SEALED",
            }}
          />
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep22/broll/broll_03_gold_movement.mp4"
          kicker="FRESH SWISS FACTORY SERVICE"
          headline="SEAL & CARD"
          markerSub="Every certified piece clears Rolex's official watchmakers."
          durationFrames={S3[1].durationFrames}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep22/cpo_wax_seal_cutout.png"
            label="SWISS CERTIFIED"
            sublabel="2-year guarantee!"
            position="bottom-right"
            stickerSize={150}
            vertical
            startFrame={6}
            durationFrames={68}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="cream" vertical>
          <div style={{ position: "absolute", left: SAFE_9X16.left + 12, top: 344, width: SAFE_9X16.width - 24 }}>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.8, marginBottom: 14 }}>
              CERTIFIED PRE-OWNED SALES TRAJECTORY
            </div>
            <SplitFlapCounterNBE
              label="2025 ACTUAL EST. → 2026 ANNUALIZED PACE"
              fromValue="$500M / YR"
              toValue="$1B PACE"
              flipFrame={16}
              flipDuration={14}
              tone="red"
              width={SAFE_9X16.width - 40}
              fontSize={64}
            />
          </div>
          <CutoutSpecimenStrip
            src="media/ep22/watch_box_cutout.png"
            tag="WATCHPRO Q3 2026"
            caption="Q3 2026 alone hit a record $229M across 157 official retailers (~288 doors)."
            left={SAFE_9X16.left + 12}
            bottom={735}
            width={SAFE_9X16.width - 40}
          />
          <SourceBadge tag="RCPO SCALE" text="WatchCharts & Morgan Stanley (2025–2026)" left={SAFE_9X16.left + 12} bottom={662} />
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep22/broll/broll_13_boardroom_charts.mp4"
          kicker="HALF A BILLION → BILLION-DOLLAR PACE"
          headline="THE WILD TWIST"
          markerSub="Wait until you hear who keeps 100% of the retail profit!"
          durationFrames={S3[3].durationFrames}
          brightness={1.22}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <VerticalForensicSlab
          surface="ink"
          eyebrow="GENEVA'S DEALER ALIGNMENT TWIST"
          title="100% KEPT"
          sub="Rolex lets participating dealers keep ALL of the retail profit!"
          sourceRight="RCPO MODEL"
          rows={[
            { label: "Participating Dealer Split", value: "100% KEPT", accent: true },
            { label: "Certified Stock in Vaults", value: "11,300+ PCS" },
            { label: "Open-Market Dumping", value: "BLOCKED", accent: true },
          ]}
          footer="PAYS STORES TO VAULT USED WATCHES IN SLOW MONTHS"
          bottomCallout={{
            label: "DEALER PROFIT",
            note: "Self-funding resale price floor",
            metric: "100%",
          }}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <BoutiqueVaultDiorama
          width={1080}
          height={1920}
          mode="allocation_wall"
          title="DEALERS VAULT SUPPLY"
          subtitle="100% RETAIL PROFIT KEEPS USED STOCK OFF GRAY MARKETS"
          startFrame={0}
          sweepDurationFrames={S3[5].durationFrames}
          zoomScale={1.3}
          showCallouts={false}
          showLedgerGrid
          editorialLayer={{
            showLedgerGrid: true,
            notes: [
              {
                badge: "DEALER PROFIT ALIGNMENT",
                text: "Stores keep 100% margin\nso stock stays vaulted!",
                x: 84,
                y: 576,
                arrowStartX: 468,
                arrowStartY: 642,
                targetX: 670,
                targetY: 855,
                curveOffset: -26,
                startFrame: 4,
                endFrame: 82,
                fontSize: 34,
                rotationDeg: -1.8,
                maxWidth: 380,
                seed: 622,
              },
            ],
            stamp: {
              topLabel: "11,300+ VAULTED",
              text: "100% KEPT",
              subLabel: "ZERO OPEN-MARKET DUMP",
              x: 520,
              y: 530,
              width: 340,
              rotationDeg: -3.2,
              startFrame: 12,
            },
          }}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep22/broll/broll_05_cash_count.mp4"
          kicker="PROTECTING THE SECONDARY FLOOR"
          headline="VAULTED STOCK"
          markerSub="Stores gladly hold used Rolexes instead of fire-selling them!"
          durationFrames={S3[6].durationFrames}
        />
      </Sequence>

      {/* Beat 4: loop_payoff (1161..1253) — Seamless loop back to frame 0, ZERO promo outro! */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <VerticalForensicSlab
          surface="crimson"
          eyebrow="THE RESALE BUSINESS MODEL"
          title="TRUST = FLOOR"
          sub="That's the exact business model behind a market where..."
          sourceRight="ROLEX RCPO"
          rows={[
            { label: "Official Trust Markup", value: "+23%–30%", accent: true },
            { label: "Dealer Profit Kept", value: "100% ALL" },
          ]}
          footer="AUTH SEAL TURNS RESALE INTO PRICE PROTECTION"
          bottomCallout={{
            label: "RCPO RUN RATE",
            note: "From $500M toward $1B/year",
            metric: "$1B",
          }}
        />
      </Sequence>

      <VerticalCaptionBand words={CLIP.words} />
      <VerticalProgressBar totalFrames={CLIP.durationFrames} />
    </AbsoluteFill>
  );
};
