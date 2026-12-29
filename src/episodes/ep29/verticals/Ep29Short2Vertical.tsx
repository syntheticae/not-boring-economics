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
import { PaymentTollBridgeDiorama } from "../../../components/nbe/PaymentTollBridgeDiorama";
import { buildVerticalBlooms, buildVerticalSfx, getEp29Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp29Vertical("short2");
const B1 = getVBeat(CLIP, "hook"); // 0..250 (250f)
const B2 = getVBeat(CLIP, "bank_pain"); // 250..758 (508f)
const B3 = getVBeat(CLIP, "bridge_shield"); // 758..1276 (518f)
const B4 = getVBeat(CLIP, "loop_turn"); // 1276..1426 (150f)

const S1 = sliceVSubShots(B1, 84); // [84, 83, 83]
const S2 = sliceVSubShots(B2, 102); // [102, 102, 102, 101, 101]
const S3 = sliceVSubShots(B3, 87); // [87, 87, 86, 86, 86, 86]
const S4 = sliceVSubShots(B4, 75); // [75, 75]

/**
 * 8 unique daylight B-roll shots (exact ep29_tsx_plan short2 allocation broll_09..broll_16, 0 duplicates, <= 3.40s per cut):
 * S1[0](84, broll_10_hundred_bills_pile) + S1[2](83, broll_14_skyscrapers_day)
 * + S2[0](102, broll_11_laptop_phone_desk) + S2[2](102, broll_15_office_atrium_walk startFrom=45) + S2[4](101, broll_13_keys_contract_desk)
 * + S3[0](87, broll_12_mall_atrium_day) + S3[2](86, broll_16_overhead_shoppers) + S3[3](86, broll_09_suspension_bridge)
 * = 731f (51.3% of 1426f).
 */
export const brollDurationFrames = 731;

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

export const Ep29Short2Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/sfx_card_slap.wav", volume: 0.2, durationFrames: 16 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: "audio/sfx/sfx_paper_slide.wav", volume: 0.18, durationFrames: 16 },
    { frame: B2.startFrame + S2[3].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
    { frame: B3.startFrame + S3[4].startFrame + 10, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 16 },
    { frame: B3.startFrame + S3[5].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
    { frame: B4.startFrame + S4[0].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CLIP.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_b.mp3"
        bgmMode="embedded"
        totalFrames={CLIP.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildVerticalBlooms(CLIP.beats)}
        silenceDips={[
          { startFrame: 742, endFrame: 758, fadeFrames: 4 },
          { startFrame: 1254, endFrame: 1269, fadeFrames: 4 },
        ]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: hook (0..250) */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep29/broll/broll_10_hundred_bills_pile.mp4"
          kicker="CARD DEFAULT AUDIT · SEC 10-K"
          headline="VISA LOSES $0"
          markerSub="Even if you stop paying tomorrow."
          durationFrames={S1[0].durationFrames}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/card_cutout.png"
            label="UNPAID CARD BILL"
            sublabel="Visa credit loss: $0!"
            position="bottom-right"
            stickerSize={148}
            vertical
            startFrame={4}
            durationFrames={74}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-28}
          surface="crimson"
          eyebrow="WHO EATS UNPAID BILLS · 10-K"
          title="$0 VS. $14.2B"
          sub="Visa holds zero card loans while JPMorgan reserves $14.2B!"
          sourceRight="V FY26 · JPM FY25 10-K"
          rows={[
            { label: "Visa Credit-Loss Prov", value: "$0.00" },
            { label: "JPMorgan Loss Prov", value: "$14.21B", accent: true },
            { label: "JPM Card Services Cut", value: "$10.83B (76%)", accent: true },
          ]}
          footer="AUDITED SEC FORM 10-K FILINGS · ZERO CONSUMER LOANS AT VISA"
          bottomCallout={{
            label: "RISK FIREWALL",
            note: "Issuing banks eat every card default",
            metric: "$0 AT VISA",
          }}
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep29/broll/broll_14_skyscrapers_day.mp4"
          kicker="JPMORGAN FY2025 FORM 10-K"
          headline="$14.2B RESERVE"
          markerSub="Set aside to absorb unpaid borrower bills."
          durationFrames={S1[2].durationFrames}
          brightness={1.1}
        >
          <BrollFloatingStatChartNBE
            title="CREDIT-LOSS PROVISION"
            unitLabel="SEC 10-K"
            bars={[
              { label: "JPMorgan Chase (FY25)", value: 14.21, displayValue: "$14.2B", isRed: true },
              { label: "Visa Inc. (FY26)", value: 0.2, displayValue: "$0" },
            ]}
            position="bottom-left"
            tone="ink"
            vertical
            startFrame={4}
            durationFrames={74}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      {/* Beat 2: bank_pain (250..758) */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep29/broll/broll_11_laptop_phone_desk.mp4"
          kicker="PULL OUT YOUR CREDIT CARD"
          headline="LOGO ILLUSION"
          markerSub="Visa's name stares right back at you."
          durationFrames={S2[0].durationFrames}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/exec_card_cutout.png"
            label="NOT THE LENDER"
            sublabel="Zero loans behind logo!"
            position="bottom-right"
            stickerSize={148}
            vertical
            startFrame={6}
            durationFrames={88}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="cream" vertical>
          <SafeEvidenceStrip badge="FRONT LOGO vs. AUDITED 10-K" sourceRight="VISA FY2026 10-K" />
          <CutoutStage
            mode="callout-pin"
            cutoutSrc="media/nbe/card_cutout.png"
            x={534}
            y={404}
            cutoutWidth={290}
            rotationDeg={-5}
            startFrame={-24}
            callouts={[
              {
                label: "FRONT LOGO:\nVISA NETWORK",
                noteX: 84,
                noteY: 422,
                fromX: 356,
                fromY: 492,
                toX: 548,
                toY: 488,
                curveOffset: -24,
                startFrame: -14,
              },
              {
                label: "REAL LENDER:\nYOUR BANK",
                noteX: 84,
                noteY: 632,
                fromX: 344,
                fromY: 696,
                toX: 616,
                toY: 668,
                curveOffset: 22,
                startFrame: -8,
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
              VISA FY2026 FORM 10-K · NOTE 1 DISCLOSURE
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
                Consumer Credit Card Loans
              </span>
              <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, color: "#FFFFFF" }}>
                $0.00
              </span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 8 }}>
              <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: "#FFFFFF" }}>
                Cardholder Credit-Loss Risk
              </span>
              <span
                style={{
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 34,
                  fontWeight: 700,
                  color: NBE_SURFACES.ink.accentText,
                }}
              >
                NONE ($0)
              </span>
            </div>
          </div>
          <CutoutSpecimenStrip
            src="media/nbe/marble_bank_cutout.png"
            tag="NOT A FINANCIAL INSTITUTION"
            caption="Visa's audited 10-K states it does not issue cards, extend credit, or bear credit risk."
            left={SAFE_9X16.left + 8}
            bottom={698}
            width={SAFE_9X16.width - 16}
          />
          <SourceBadge
            tag="VISA FY2026 10-K"
            text="Item 1 & Note 1 · $0 Consumer Credit Card Loans"
            left={SAFE_9X16.left + 8}
            bottom={636}
          />
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep29/broll/broll_15_office_atrium_walk.mp4"
          startFrom={45}
          kicker="CLOSED-LOOP VS. OPEN RAIL"
          headline="$0 ON VISA"
          markerSub="Direct lenders take every default hit."
          durationFrames={S2[2].durationFrames}
          brightness={1.12}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/marble_bank_cutout.png"
            label="LENDER EXPOSURE"
            sublabel="Banks absorb losses!"
            position="bottom-left"
            stickerSize={148}
            vertical
            startFrame={6}
            durationFrames={88}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="ink" vertical>
            <SafeEvidenceStrip badge="ANNUAL CREDIT-LOSS PROVISION" sourceRight="SEC 10-K · FY25–26" />
            <div style={{ position: "absolute", left: SAFE_9X16.left + 6, top: 368 }}>
              <EditorialBarChart
                title="DEFAULT *PAIN*"
                subtitle="Annual provision for credit losses (audited SEC 10-K)"
                rows={[
                  { label: "JPMorgan (JPM)", value: 14.21, displayValue: "$14.2B", isRed: true, note: "$10.8B card losses" },
                  { label: "American Express (AXP)", value: 5.26, displayValue: "$5.3B", note: "direct card lender" },
                  { label: "Visa (V)", value: 0, displayValue: "$0", note: "zero consumer loans" },
                ]}
                surface="ink"
                framed={false}
                width={SAFE_9X16.width - 12}
                height={540}
                startFrame={-18}
                rowStaggerFrames={6}
                barDurationFrames={14}
                seed={292}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/cash_brick_cutout.png"
              tag="CLOSED-LOOP LENDING HIT"
              caption="AmEx holds $151.8B in card loans and booked $5.26B in FY25 credit losses."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="JPM · AXP · V 10-K"
              text="JPM $14.21B · AXP $5.26B · Visa $0 Cardholder Loss"
              left={SAFE_9X16.left + 8}
              bottom={636}
              dark
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep29/broll/broll_13_keys_contract_desk.mp4"
          kicker="AMERICAN EXPRESS FY25 10-K"
          headline="$5.3B LOSSES"
          markerSub="Lending directly puts defaults on AmEx."
          durationFrames={S2[4].durationFrames}
          brightness={1.04}
        />
      </Sequence>

      {/* Beat 3: bridge_shield (758..1276) */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep29/broll/broll_12_mall_atrium_day.mp4"
          kicker="1970 CO-OP SPIN-OFF · FED HISTORY"
          headline="SHARED RAILS"
          markerSub="Banks spun Visa off as a clearing network."
          durationFrames={S3[0].durationFrames}
          brightness={1.12}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/server_rack_cutout.png"
            label="CLEARING RAIL"
            sublabel="Spun off by banks!"
            position="bottom-right"
            stickerSize={148}
            vertical
            startFrame={6}
            durationFrames={74}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-28}
          surface="cream"
          eyebrow="THE BANK FIREWALL · 4-PARTY RAIL"
          title="YOUR BANK'S RISK"
          sub="Your bank sets your limit, collects APR & eats write-offs!"
          sourceRight="VISA FY26 10-K · NOTE 1"
          rows={[
            { label: "Sets Your Credit Limit", value: "ISSUING BANK" },
            { label: "Collects Card Interest", value: "ISSUING BANK" },
            { label: "Absorbs Unpaid Write-Off", value: "100% BANK", accent: true },
          ]}
          footer="VISA CLEARS MESSAGES & COLLECTS TOLLS — ZERO CARD LOANS"
          bottomCallout={{
            label: "RISK SHIELD",
            note: "Lending headache stays on bank books",
            metric: "100% BANK",
          }}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep29/broll/broll_16_overhead_shoppers.mp4"
          kicker="UNPAID BILL WRITE-OFFS"
          headline="BANKS PAY IT"
          markerSub="Default losses stop at your bank's ledger."
          durationFrames={S3[2].durationFrames}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/gavel_cutout.png"
            label="WRITE-OFF BILL"
            sublabel="Absorbed by issuer!"
            position="bottom-left"
            stickerSize={148}
            vertical
            startFrame={6}
            durationFrames={74}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep29/broll/broll_09_suspension_bridge.mp4"
          kicker="THE DIGITAL TOLL BRIDGE"
          headline="BANKS ↔ STORES"
          markerSub="Visa just runs the bridge linking both sides."
          durationFrames={S3[3].durationFrames}
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/tollgate_booth_cutout.png"
            label="DIGITAL TOLLWAY"
            sublabel="281.3B crossings/yr!"
            position="bottom-right"
            stickerSize={148}
            vertical
            startFrame={6}
            durationFrames={74}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: "#F6F4EC" }}>
          <PaymentTollBridgeDiorama
            width={1080}
            height={1920}
            mode="toll_span"
            startFrame={-28}
            sweepDurationFrames={170}
            zoomScale={0.76}
            showCallouts={false}
            showLedgerGrid={false}
            editorialLayer={{
              showLedgerGrid: true,
              avoidRects: [{ x: 350, y: 700, w: 380, h: 260 }],
              notes: [
                {
                  badge: "ISSUING BANK",
                  text: "Holds loans &\neats defaults",
                  x: SAFE_9X16.left + 16,
                  y: 388,
                  arrowStartX: 256,
                  arrowStartY: 512,
                  targetX: 276,
                  targetY: 790,
                  curveOffset: 30,
                  startFrame: -12,
                  fontSize: 34,
                  maxWidth: 320,
                  seed: 291,
                },
                {
                  badge: "VISANET BRIDGE",
                  text: "Pure toll rail\n→ 61.2% margin",
                  x: SAFE_9X16.left + 440,
                  y: 398,
                  arrowStartX: 688,
                  arrowStartY: 522,
                  targetX: 560,
                  targetY: 765,
                  curveOffset: -76,
                  startFrame: 6,
                  fontSize: 34,
                  maxWidth: 350,
                  seed: 292,
                },
              ],
              stamp: {
                topLabel: "AUDITED FY2026 10-K",
                text: "61.2% MARGIN",
                subLabel: "$0 CONSUMER CREDIT LOANS",
                x: SAFE_9X16.left + 16,
                y: 1106,
                width: 420,
                rotationDeg: -2.0,
                startFrame: 12,
              },
            }}
          />
          <SafeEvidenceStrip badge="3D TOLL BRIDGE · ZERO CONSUMER LOANS" sourceRight="VISA FY2026 10-K" />
          <SourceBadge
            tag="VISA FY2026 10-K"
            text="Note 1 · Banks Hold Default Risk · VisaNet Toll Only"
            left={SAFE_9X16.left + 8}
            bottom={636}
          />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <VerticalForensicSlab
            revealStartFrame={-28}
            surface="ink"
            eyebrow="PURE RAIL ECONOMICS · FY2026"
            title="61.2% MARGIN"
            sub="Zero loan reserves lets 61¢ of every dollar stay operating profit!"
            sourceRight="VISA FY2026 10-K"
            rows={[
              { label: "FY26 GAAP Op Income", value: "$28.11B" },
              { label: "GAAP Operating Margin", value: "61.2%", accent: true },
              { label: "Ex-Litigation Op Margin", value: "65.1%", accent: true },
            ]}
            footer="NET MARGIN 51.2% ($23.50B) · 34,800 STAFF ($1.32M REV/EMP)"
            bottomCallout={{
              label: "NO LENDING DRAG",
              note: "Pure toll bridge without default reserves",
              metric: "61.2% OP",
            }}
          />
        </BeatTransitionWrap>
      </Sequence>

      {/* Beat 4: loop_turn (1276..1426) — ZERO promo outro; seamless loop into Beat 1 */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream" vertical>
            <SafeEvidenceStrip badge="PARTNER BANKS CARRY 100% RISK" sourceRight="V · JPM · AXP 10-K" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/nbe/marble_bank_cutout.png"
              x={548}
              y={404}
              cutoutWidth={268}
              rotationDeg={3}
              startFrame={-24}
              callouts={[
                {
                  label: "JPMORGAN:\n$14.2B LOSSES",
                  noteX: 84,
                  noteY: 422,
                  fromX: 356,
                  fromY: 492,
                  toX: 556,
                  toY: 486,
                  curveOffset: -22,
                  startFrame: -14,
                },
                {
                  label: "AMEX:\n$5.3B LOSSES",
                  noteX: 84,
                  noteY: 632,
                  fromX: 344,
                  fromY: 696,
                  toX: 616,
                  toY: 668,
                  curveOffset: 24,
                  startFrame: -8,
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
                AUDITED CARDHOLDER DEFAULT EXPOSURE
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
                  Partner Banks (JPM + Issuers)
                </span>
                <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, color: "#FFFFFF" }}>
                  100% RISK
                </span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 8 }}>
                <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: "#FFFFFF" }}>
                  Visa Payment Rail Exposure
                </span>
                <span
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 34,
                    fontWeight: 700,
                    color: NBE_SURFACES.ink.accentText,
                  }}
                >
                  $0 CARD LOANS
                </span>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/tollgate_booth_cutout.png"
              tag="BUILT TO DODGE DEFAULTS"
              caption="Member banks spun off Visa as a toll rail — leaving every penny of default risk behind."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="V · JPM · AXP 10-K"
              text="Partner Banks Carry 100% of Cardholder Default Risk"
              left={SAFE_9X16.left + 8}
              bottom={636}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-28}
          surface="crimson"
          eyebrow="THE DEFAULT FIREWALL · LOOP"
          title="SO..."
          sub="Partner banks carry every penny of cardholder default risk!"
          sourceRight="V · JPM · AXP 10-K"
          rows={[
            { label: "JPMorgan Credit Losses", value: "$14.2B / YR" },
            { label: "AmEx Credit Losses", value: "$5.3B / YR" },
            { label: "Visa Cardholder Loss", value: "$0.00", accent: true },
          ]}
          footer="IF YOU STOP PAYING YOUR VISA CARD TOMORROW..."
          bottomCallout={{
            label: "LOOP BACK",
            note: "Visa loses $0 · JPM reserves $14.2B",
            metric: "$0 LOSS",
          }}
        />
      </Sequence>

      <VerticalCaptionBand words={CLIP.words} />
      <VerticalProgressBar totalFrames={CLIP.durationFrames} />
    </AbsoluteFill>
  );
};
