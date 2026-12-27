import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { DeskCameraCanvas } from "../../../components/nbe/DeskCameraCanvas";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerFlowDiagram } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PnLStatement } from "../../../components/nbe/PnLStatement";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  ContrastPenTag,
  CutoutSpecimenStrip,
  HeroMetricCard,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../components/ep19Ui";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp19Chapter, sliceSubShots } from "./chapterHelpers";

const CH06 = getEp19Chapter("ch06");
const B1 = getBeat(CH06, "central_bank_catchup_and_outage"); // 0..1127 (1127f)
const B2 = getBeat(CH06, "april_2026_shilling_revolt"); // 1127..2307 (1180f)
const B3 = getBeat(CH06, "decree_ignored_and_price_squeeze"); // 2307..3038 (731f)

const S1 = sliceSubShots(B1, 128); // 9 shots: [126, 126, 125, 125, 125, 125, 125, 125, 125]
const S2 = sliceSubShots(B2, 134); // 9 shots: [132, 131, 131, 131, 131, 131, 131, 131, 131]
const S3 = sliceSubShots(B3, 125); // 6 shots: [122, 122, 122, 122, 122, 121]

/**
 * 8 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](126, 15_telecom_tower) + S1[3](125, 16_cargo_port) + S1[6](125, 14_outdoor_mobile)
 * + S2[0](132, 05_sunlit_cash) + S2[3](131, 10_market_aerial) + S2[7](131, 06_ledger_desk)
 * + S3[0](122, 11_produce_stall) + S3[4](122, 07_audit_notebook) = 1014f (33.4% of 3038f).
 */
export const brollDurationFrames = 1014;

export const Ep19Ch06PaperDecay2026: React.FC = () => {
  const sfxCues = buildBeatSfx(CH06.beats, [
    { frame: B1.startFrame + S1[4].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[4].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[3].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH06.voSrc}
        bgmSrc={CH06.bgmSrc}
        totalFrames={CH06.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH06.beats)}
        silenceDips={[{ startFrame: B2.startFrame - 18, endFrame: B2.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: central_bank_catchup_and_outage (0..1127) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep19/broll/15_telecom_tower.mp4"
          mode="fullbleed"
          kicker="CHAPTER 06 · PRIVATE SERVER CONCENTRATION RISK"
          badgeText="AUG 2019 OUTAGE"
          badgeSub="A brief EVC Plus blink froze checkout across Mogadishu."
        >
          <BrollRedMarkerSpotNBE
            kind="circle"
            x={760}
            y={220}
            width={340}
            height={340}
            label="SINGLE-POINT FAILURE"
            startFrame={10}
            durationFrames={104}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={611}>
            <SafeKicker label="AUGUST 2019 · WHEN ONE SERVER BLINKED" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/nbe/server_rack_cutout.png"
              callouts={[
                { fromX: 480, fromY: 420, toX: 740, toY: 470, label: "EVC Plus outage", noteX: 100, noteY: 350, startFrame: 6 },
                { fromX: 1420, fromY: 430, toX: 1180, toY: 470, label: "Checkout froze citywide", noteX: 1380, noteY: 350, startFrame: 12 },
              ]}
              x={730}
              y={250}
              cutoutWidth={460}
              startFrame={-10}
              stickerBorderPx={0}
            />
            <SourceBadge tag="CONCENTRATION" text="World Bank (2018) Warning Confirmed Aug 2019" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={612}>
            <SafeKicker label="FEBRUARY 2021 · FIRST FORMAL MOBILE LICENSE" tone="ink" />
            <PnLStatement
              filingTag="TRACK 2 · CENTRAL BANK OF SOMALIA (2021–2026)"
              title="Institutional Rebuild & Dollarized Banking"
              period="2021 – MARCH 2026"
              rows={[
                { label: "Hormuud EVC Plus License (Feb 2021)", value: "3.0M USERS", pct: "FIRST LICENSE", highlightRed: true },
                { label: "Licensed Commercial Banks", value: "11 BANKS", pct: "100% USD" },
                { label: "National Instant Payment Switch", value: "2025", pct: "LIVE" },
                { label: "Pan-African Payment Network", value: "MAR 2026", pct: "CROSS-BORDER", isTotal: true, highlightRed: true },
              ]}
              startFrame={-28}
              framesPerRow={6}
              circleRowIndex={0}
              circleStartFrame={10}
              x={88}
              y={212}
              width={1180}
              footnote="Source: Central Bank of Somalia · IMF Article IV (2024–2026)"
            />
            <CutoutSpecimenStrip
              src="media/ep19/keypad_phone_cutout.png"
              tag="OVERSIGHT MILESTONE"
              caption="3.0M EVC Plus users brought under formal CBS licensing."
              right={88}
              bottom={150}
              width={500}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep19/broll/16_cargo_port.mp4"
          mode="fullbleed"
          kicker="CROSS-BORDER MODERNIZATION · 2025–2026"
          badgeText="11 USD BANKS"
          badgeSub="Commercial banks hold deposits entirely in U.S. dollars."
        >
          <BrollFloatingStatChartNBE
            title="CBS MODERNIZATION TIMELINE"
            unitLabel="YEAR"
            bars={[
              { label: "First Mobile Money License", value: 75, displayValue: "FEB 2021" },
              { label: "Instant Payment Switch", value: 90, displayValue: "2025" },
              { label: "Pan-African Settlement", value: 100, displayValue: "MAR 2026", isRed: true },
            ]}
            position="bottom-right"
            tone="paper"
            startFrame={10}
            durationFrames={104}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* S1[4]: BEAT 1 MIDPOINT — DeskCameraCanvas Institutional Rebuild Timeline */}
      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <DeskCameraCanvas
            worldWidth={2400}
            worldHeight={1280}
            keyframes={[
              { frame: 0, fx: 980, fy: 600, zoom: 1.0 },
              { frame: 62, fx: 1220, fy: 620, zoom: 1.05 },
              { frame: 125, fx: 1380, fy: 600, zoom: 1.02 },
            ]}
          >
            <div style={{ position: "absolute", left: 160, top: 140 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, letterSpacing: 2, color: NBE_COLORS.red }}>
                CENTRAL BANK OF SOMALIA · DIGITAL REBUILD
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 900, color: NBE_COLORS.ink, marginTop: 8 }}>
                Digital Rails Grew. Paper Still Rotted.
              </div>
            </div>
            <EvidenceHighlightCard
              sourceHeader="CENTRAL BANK OF SOMALIA · 2021–2026"
              filingMeta="REGULATORY & PAYMENT INFRASTRUCTURE RECORD"
              excerptLines={[
                {
                  text: "In February 2021, the rebuilt Central Bank issued its first formal mobile money license to Hormuud, bringing 3 million EVC Plus users under oversight.",
                  highlightPhrase: "3 million EVC Plus users",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Yet since January 1991, the Central Bank still had not circulated a single fresh official Somali shilling banknote.",
                  highlightPhrase: "not circulated a single fresh official",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
              ]}
              marginNote="35 years without one official reprint!"
              startFrame={-24}
              x={180}
              y={330}
              width={1160}
            />
            <ThermalReceipt
              header="CBS INFRASTRUCTURE LOG"
              subHeader="2019 TO MARCH 2026"
              items={[
                { label: "AUG 2019 EVC OUTAGE", price: "CITY FROZE" },
                { label: "FEB 2021 MOBILE LICENSE", price: "3.0M USERS" },
                { label: "2025 PAYMENT SWITCH", price: "LIVE" },
                { label: "NEW OFFICIAL PAPER NOTES", price: "ZERO" },
              ]}
              circleIndex={3}
              circleStartFrame={12}
              printStartFrame={-45}
              x={1440}
              y={320}
              width={640}
              rotationDeg={1.3}
              footer="ONE PHYSICAL CLOCK NEVER STOPPED"
            />
          </DeskCameraCanvas>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={615}>
            <SafeKicker label="THE TICKING PHYSICAL CLOCK (1991–2026)" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 80, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.02 }}>
                35 Years. Zero Fresh Official Notes.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                Cotton paper wasn&apos;t built to survive three decades of daily pockets!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 230 }}>
              <HeroMetricCard tag="OFFICIAL REPRINTS (1991–2026)" sub="Old notes literally turned to shreds" accent="ink" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color={NBE_COLORS.red}>
                  <span>0 BILLS</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep19/shilling_note_cutout.png"
              tag="35-YEAR PHYSICAL WEAR"
              caption="Zero fresh official notes circulated between 1991 and April 2026."
              right={88}
              bottom={112}
              width={480}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[6].startFrame} durationInFrames={S1[6].durationFrames}>
        <SplitFootageDesk
          src="media/ep19/broll/14_outdoor_mobile.mp4"
          mode="fullbleed"
          kicker="DIGITAL RAILS MODERNIZED · CASH CRUMBLED"
          badgeText="MARCH 2026"
          badgeSub="Somalia joined Africa's cross-border Pan-African settlement network."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep19/keypad_phone_cutout.png"
            label="DIGITAL JUMP"
            sublabel="Paper left behind!"
            position="bottom-right"
            startFrame={10}
            durationFrames={104}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[7].startFrame} durationInFrames={S1[7].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={617}>
            <SafeKicker label="35 YEARS OF PHYSICAL WEAR · ZERO OFFICIAL REPRINTS" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep19/shilling_note_cutout.png"
              callouts={[
                { fromX: 440, fromY: 420, toX: 610, toY: 470, label: "35 yrs daily wear", noteX: 100, noteY: 350, startFrame: 6 },
                { fromX: 1460, fromY: 430, toX: 1300, toY: 470, label: "0 fresh CBS notes", noteX: 1400, noteY: 350, startFrame: 12 },
              ]}
              x={590}
              y={290}
              cutoutWidth={740}
              startFrame={-8}
              stickerBorderPx={0}
            />
            <ContrastPenTag
              text="Greasy, tattered, falling apart — until April 2026 broke the loop!"
              left={88}
              bottom={84}
              fontSize={44}
              tone="red"
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[8].startFrame} durationInFrames={S1[8].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={618}>
            <SafeKicker label="APRIL 2026 · THE SHILLING BREAKING POINT" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 230, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 80, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Mogadishu Traders Finally Said{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>Enough.</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 26 }}>
                After 35 straight years, buses and stalls suddenly rejected paper cash!
              </div>
            </div>
            <ForensicStamp
              topLabel="THE GUARDIAN · MAY 11, 2026"
              text="CASH REVOLT"
              subLabel="SHOPS & BUSES REJECTED SHREDDED NOTES"
              startFrame={6}
              x={1080}
              y={290}
              width={720}
              rotationDeg={-4}
              color={NBE_COLORS.red}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: april_2026_shilling_revolt (1127..2307) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep19/broll/05_sunlit_cash.mp4"
          mode="fullbleed"
          kicker="APRIL – MAY 2026 · MOGADISHU CASH REJECTION"
          badgeText="35-YEAR PAPER ROT"
          badgeSub="Shops, stalls & city buses stopped taking crumbling 1,000-SOS bills."
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep19/shilling_note_cutout.png"
            label="APRIL 2026"
            sublabel="Refused across Mogadishu!"
            position="bottom-right"
            startFrame={10}
            durationFrames={108}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={621}>
            <SafeKicker label="MAY 4, 2026 · MOGADISHU EXCHANGE TRADER PROTEST" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 76, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.04 }}>
                &ldquo;The Only Nation Without Its Own Cash.&rdquo;
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                Traders waved bundles of shredded shillings in the streets on May 4, 2026!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 230 }}>
              <HeroMetricCard tag="BAKAARA TRADER TENURE" sub="Muse Omar Jama (since 1994)" accent="ink" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color={NBE_COLORS.red}>
                  <span>32 YRS</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep19/cash_brick_cutout.png"
              tag="MAY 4, 2026 PROTEST"
              caption="Traders held up shredded bundles refused by city buses & stalls."
              right={88}
              bottom={112}
              width={480}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={622}>
            <SafeKicker label="METAL SAFES FULL OF UNTRADEABLE PAPER" tone="red" />
            <ThermalReceipt
              header="MUSE OMAR JAMA · BAKAARA"
              subHeader="THE GUARDIAN · MAY 11, 2026"
              items={[
                { label: "TRADING SINCE", price: "1994" },
                { label: "SHILLINGS IN METAL SAFES", price: "MILLIONS SOS" },
                { label: "DOLLAR BUYERS AVAILABLE", price: "ZERO" },
                { label: "DAILY WALK TO WORK", price: "3 MILES" },
              ]}
              circleIndex={3}
              circleStartFrame={10}
              printStartFrame={-45}
              x={88}
              y={204}
              width={740}
              rotationDeg={-1.3}
              footer="CITY BUSES REFUSED PAPER SHILLINGS"
            />
            <CutoutSpecimenStrip
              src="media/ep19/cash_brick_cutout.png"
              tag="BANKRUPT OVERNIGHT"
              caption="Millions of shillings locked in safes nobody would trade for dollars."
              right={88}
              bottom={150}
              width={520}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep19/broll/10_market_aerial.mp4"
          mode="fullbleed"
          kicker="BAKAARA MARKET · MAY 2026"
          badgeText="BUSES REFUSED CASH"
          badgeSub="Exchange traders walked 3 miles to work holding millions in paper."
          brightness={1.1}
        >
          <BrollFloatingStatChartNBE
            title="MAY 2026 SHOCK REPORT"
            unitLabel="STATUS"
            bars={[
              { label: "Shilling Age (1991–2026)", value: 35, displayValue: "35 YRS" },
              { label: "Market Acceptance (Apr 2026)", value: 5, displayValue: "COLLAPSED", isRed: true },
            ]}
            position="bottom-right"
            tone="ink"
            startFrame={10}
            durationFrames={108}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* S2[4]: BEAT 2 MIDPOINT — PaperTear onto Cream + EvidenceHighlightCard (The Guardian May 11, 2026) */}
      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={624}>
              <SafeKicker label="THE GUARDIAN · MAY 11, 2026 (MOHAMED GABOBE)" tone="red" />
              <EvidenceHighlightCard
                sourceHeader="THE GUARDIAN · MOGADISHU DISPATCH"
                filingMeta="MAY 11, 2026 · MOHAMED GABOBE"
                excerptLines={[
                  {
                    text: "Bakaara Market trader Muse Omar Jama (active since 1994) said refusing worn shillings felt like going bankrupt overnight.",
                    highlightPhrase: "felt like going bankrupt overnight",
                    highlightColor: "red",
                    highlightFrame: 6,
                  },
                  {
                    text: "With metal safes stuffed with untradeable shillings, he had to walk three miles to work because city buses refused paper cash.",
                    highlightPhrase: "walk three miles to work",
                    highlightColor: "red",
                    highlightFrame: 16,
                  },
                ]}
                marginNote="Network inertia works both ways — fast!"
                startFrame={-24}
                x={88}
                y={216}
                width={1260}
              />
              <CutoutSpecimenStrip
                src="media/ep19/shilling_note_cutout.png"
                tag="PHYSICAL COLLAPSE"
                caption="Not hyperinflation — literal physical disintegration ended the note."
                right={88}
                bottom={150}
                width={470}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={625}>
            <SafeKicker label="THE NETWORK INERTIA REVERSAL" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 204, width: 960 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 66, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Once Wednesday Refuses —{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>Tuesday Refuses Too.</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 38, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 18 }}>
                The exact coordination loop that saved the shilling for 35 years unwound overnight!
              </div>
            </div>
            <ThermalReceipt
              header="COORDINATION LOOP UNWOUND"
              subHeader="MOGADISHU · APRIL–MAY 2026"
              items={[
                { label: "1991–2025: VENDOR ACCEPTS", price: "TRUSTS NEXT" },
                { label: "APR 2026: BUSES REFUSE", price: "SHREDDED PAPER" },
                { label: "MAY 2026: SAFES FROZEN", price: "0 BUYERS" },
              ]}
              circleIndex={2}
              circleStartFrame={8}
              printStartFrame={-45}
              x={88}
              y={520}
              width={780}
              rotationDeg={-0.8}
              showBarcode={false}
              footer="SOURCE: THE GUARDIAN (MAY 11, 2026)"
            />
            <ForensicStamp
              topLabel="KIYOTAKI & WRIGHT IN REVERSE"
              text="LOOP UNWOUND"
              subLabel="ZERO FRESH BILLS TO SWAP IN"
              startFrame={6}
              x={1080}
              y={224}
              width={720}
              rotationDeg={-4}
              color={NBE_COLORS.red}
            />
            <CutoutSpecimenStrip
              src="media/ep19/shilling_note_cutout.png"
              tag="PHYSICAL BREAKING POINT"
              caption="35 years of wear with zero fresh reprints finally broke market habit."
              right={88}
              bottom={112}
              width={660}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={626}>
            <SafeKicker label="WHY A TELEVISED LEGAL-TENDER DECREE FAILED" tone="ink" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/nbe/gavel_cutout.png"
              callouts={[
                { fromX: 480, fromY: 420, toX: 720, toY: 470, label: "TV decree: crime to refuse", noteX: 90, noteY: 350, startFrame: 6 },
                { fromX: 1420, fromY: 430, toX: 1180, toY: 470, label: "Markets ignored it!", noteX: 1380, noteY: 350, startFrame: 12 },
              ]}
              x={700}
              y={280}
              cutoutWidth={520}
              startFrame={-10}
              stickerBorderPx={0}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[7].startFrame} durationInFrames={S2[7].durationFrames}>
        <SplitFootageDesk
          src="media/ep19/broll/06_ledger_desk.mp4"
          mode="fullbleed"
          kicker="ZERO REPLACEMENT NOTES IN THE VAULT"
          badgeText="DECREE IGNORED"
          badgeSub="You can't force merchants to take shredded paper with no clean bills."
          brightness={1.06}
        >
          <BrollRedMarkerSpotNBE
            kind="underline"
            x={88}
            y={770}
            width={580}
            height={56}
            startFrame={10}
            durationFrames={108}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[8].startFrame} durationInFrames={S2[8].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={628}>
            <SafeKicker label="THE HIDDEN TAX OF SUDDEN CASHLESSNESS" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Who Paid When Tiny Cash Vanished?
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                Not wealthy importers — Mogadishu&apos;s poorest micro-buyers!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 230 }}>
              <HeroMetricCard tag="POWDERED MILK STAPLE SHOCK" sub="Asha Ali Ahmed · May 2026" accent="ink" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color={NBE_COLORS.red}>
                  <span>&gt; 2×</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep19/shilling_note_cutout.png"
              tag="POVERTY ROUNDING TAX"
              caption="Losing 3-cent paper change doubled micro-staple prices."
              right={88}
              bottom={112}
              width={480}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: decree_ignored_and_price_squeeze (2307..3038) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep19/broll/11_produce_stall.mp4"
          mode="fullbleed"
          kicker="ASHA ALI AHMED · MOGADISHU VEGETABLE VENDOR"
          badgeText="MOBILE USD ONLY"
          badgeSub="Wholesale farmers demanded mobile dollars instead of paper shillings."
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep19/keypad_phone_cutout.png"
            label="WHOLESALE SHIFT"
            sublabel="Farmers want EVC USD!"
            position="bottom-right"
            startFrame={10}
            durationFrames={98}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={631}>
              <SafeKicker label="THE MICRO-CHANGE POVERTY TAX (MAY 2026)" tone="red" />
              <ThermalReceipt
                header="MOGADISHU STAPLE RECEIPT"
                subHeader="POST-SHILLING MICRO-PURCHASE SQUEEZE"
                items={[
                  { label: "OLD 1,000 SOS SMALL CHANGE", price: "GONE" },
                  { label: "FARMER WHOLESALE DEMAND", price: "MOBILE USD" },
                  { label: "SMALL BAG POWDERED MILK", price: "> 2× PRICE" },
                  { label: "WHO ABSORBS ROUNDING TAX", price: "POOREST FAMILIES" },
                ]}
                circleIndex={2}
                circleStartFrame={10}
                printStartFrame={-45}
                x={88}
                y={204}
                width={760}
                rotationDeg={-1.2}
                footer="SOURCE: THE GUARDIAN (MAY 11, 2026)"
              />
              <div style={{ position: "absolute", right: 88, top: 240 }}>
                <HeroMetricCard tag="SMALL-PACK STAPLE JUMP" sub="Without 3¢ change, micro-prices rounded up" accent="red" width={500}>
                  <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color="#FFFFFF">
                    <span>2×+</span>
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={632}>
            <SafeKicker label="THE MISSING PHYSICAL CUSTODIAN" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Markets Built Digital Rails —{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>Nobody Replaced Worn Cash.</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 26 }}>
                When small change disappears, rounding up acts like a brutal regressive tax!
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/ep19/shilling_note_cutout.png"
              tag="REGRETS OF ZERO UPKEEP"
              caption="Even a commodity-floor currency needs a custodian to swap tattered bills."
              right={88}
              bottom={112}
              width={540}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* S3[3]: Sampled f2673 — MarkerFlowDiagram at 100% visibility (zero blank transition frame) */}
      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={633}>
            <SafeKicker label="CAUSAL CHAIN · HOW PHYSICAL DECAY HIT POOREST BUYERS" tone="ink" />
            <MarkerFlowDiagram
              title="The 2026 Cashless Shock Loop"
              subtitle="FROM 35-YEAR PAPER WEAR TO >2× MICRO-STAPLE PRICE JUMP (MAY 2026)"
              layout="horizontal"
              nodes={[
                { id: "n1", label: "35-YR ROT", sub: "0 official reprints" },
                { id: "n2", label: "APR REFUSAL", sub: "Shops & buses stop", isRed: true },
                { id: "n3", label: "TV DECREE", sub: "Ignored by stalls" },
                { id: "n4", label: ">2× STAPLES", sub: "No 3¢ change left", isRed: true },
              ]}
              edges={[
                { from: "n1", to: "n2", label: "Shredded" },
                { from: "n2", to: "n3", label: "Protests", isRed: true },
                { from: "n3", to: "n4", label: "USD rounding", isRed: true },
              ]}
              startFrame={-28}
              x={88}
              y={204}
              width={1744}
              height={660}
            />
            <SourceBadge tag="CAUSALITY" text="The Guardian (May 11, 2026) · Central Bank of Somalia" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep19/broll/07_audit_notebook.mp4"
          mode="fullbleed"
          kicker="NO MONETARY POLICY LEVERS LEFT"
          badgeText="THE CBS TRAP"
          badgeSub="How does a central bank steer an economy running 98% fake cash + USD?"
          brightness={1.12}
        >
          <BrollFloatingStatChartNBE
            title="THE 2026 MONETARY PUZZLE"
            unitLabel="SHARE"
            bars={[
              { label: "Paper Shillings Counterfeit", value: 98, displayValue: "> 98%", isRed: true },
              { label: "Bank & Mobile Deposits in USD", value: 99, displayValue: "~100%" },
            ]}
            position="bottom-right"
            tone="ink"
            startFrame={10}
            durationFrames={98}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={635}>
            <SafeKicker label="FINAL CHAPTER · WHAT ACTUALLY BACKS MONEY?" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 230, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                35 Years of Evidence. One Final Verdict.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                Inside the IMF currency-board fix — and the real rule behind every currency!
              </div>
            </div>
            <ForensicStamp
              topLabel="CHAPTER 07 · VERDICT"
              text="FINAL AUDIT"
              subLabel="HABIT · MARGINAL COST · UPKEEP"
              startFrame={6}
              x={1080}
              y={290}
              width={720}
              rotationDeg={-4}
              color={NBE_COLORS.ink}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
