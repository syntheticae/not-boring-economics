import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { DeskCameraCanvas } from "../../../components/nbe/DeskCameraCanvas";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MarkerFlowDiagram, MarkerLineChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  ContrastPenTag,
  DarkLedgerGrid,
  HeroMetricCard,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../components/ep15Ui";
import { buildBeatSfx, getBeat, getEp15Chapter, sliceSubShots } from "./chapterHelpers";

const CH02 = getEp15Chapter("ch02");
const B1 = getBeat(CH02, "radford_pow_camp"); // 0..830 (830f)
const B2 = getBeat(CH02, "cigarette_price_board"); // 830..1619 (789f)
const B3 = getBeat(CH02, "gresham_and_macks"); // 1619..2595 (976f)

const S1 = sliceSubShots(B1, 145); // 6 shots: [139, 139, 138, 138, 138, 138]
const S2 = sliceSubShots(B2, 145); // 6 shots: [132, 132, 132, 131, 131, 131]
const S3 = sliceSubShots(B3, 145); // 7 shots: [140, 140, 140, 139, 139, 139, 139]

/**
 * 6 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](139, broll_15_freight_trucks_dock) + S1[4](138, broll_17_office_ledger_desk)
 * + S2[0](132, broll_12_one_dollar_macro) + S2[5](131, broll_18_typing_hands_desk)
 * + S3[0](140, broll_09_counting_dollars_white) + S3[4](139, broll_05_dry_wheat_macro)
 * Total = 819f (31.6% of 2595f).
 */
export const brollDurationFrames = 819;

export const Ep15Ch02The1945CigaretteStandard: React.FC = () => {
  const sfxCues = buildBeatSfx(CH02.beats, [
    { frame: B1.startFrame + S1[2].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[2].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
  ]);

  const deskSpan = S2[2].durationFrames + S2[3].durationFrames; // 263f continuous 3-station DeskCameraCanvas

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH02.voSrc}
        bgmSrc={CH02.bgmSrc}
        totalFrames={CH02.durationFrames}
        bgmIntroVol={0.2}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.2}
        silenceDips={[
          { startFrame: 814, endFrame: 830, fadeFrames: 5 },
          { startFrame: 1603, endFrame: 1619, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: radford_pow_camp (0..830) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep15/broll/broll_15_freight_trucks_dock.mp4"
            mode="fullbleed"
            kicker="CHAPTER 02 · R. A. RADFORD & THE 1942 POW PARCEL ECONOMY"
            markerNote="Red Cross trucks delivered parcels into a cashless camp of ~2,000 men."
          />
          <ContrastPenTag text="How an ordinary ration spontaneously turns into textbook money!" left={88} bottom={124} fontSize={42} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={201}>
            <SafeKicker label="STALAG VII-A · RED CROSS WEEKLY PARCEL INJECTION" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 236, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.78)", marginBottom: 44 }}>
                WEEKLY CIGARETTE ALLOCATION PER PRISONER
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 124, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginBottom: 44 }}>
                <RedPenWrap mode="circle" startFrame={10} padX={18} padY={12} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>25–50</span>
                </RedPenWrap>{" "}
                / WEEK
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 45, fontWeight: 700, color: NBE_COLORS.paper }}>
                Alongside tinned beef, jam, butter, biscuits, and chocolate.
              </div>
            </div>
            <ForensicStamp
              topLabel="ECONOMICA NOV 1945"
              text="2,000 PRISONERS"
              subLabel="Barter vanished within weeks"
              x={1260}
              y={320}
              width={550}
              startFrame={8}
              rotationDeg={-2.8}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={202}>
              <SafeKicker label="PRIMARY ARCHIVE · ECONOMICA VOL. 12, NO. 48 (NOV. 1945)" tone="ink" left={88} top={112} />
              <EvidenceHighlightCard
                sourceHeader="R. A. RADFORD · 'THE ECONOMIC ORGANISATION OF A P.O.W. CAMP'"
                filingMeta="ECONOMICA 12(48):189–201 · LONDON SCHOOL OF ECONOMICS (1945)"
                excerptLines={[
                {
                  text: "Very soon after capture people realized that direct barter was inconvenient and wasteful.",
                  highlightPhrase: "direct barter was inconvenient",
                  highlightColor: "red",
                  highlightFrame: 4,
                },
                {
                  text: "Within a couple of weeks cigarettes rose from a normal commodity to the status of currency.",
                  highlightPhrase: "rose from a normal commodity to the status of currency",
                  highlightColor: "red",
                  highlightFrame: 12,
                },
                {
                  text: "Prices of all food and clothing were quoted exclusively in cigarettes on public notice boards.",
                  highlightPhrase: "quoted exclusively in cigarettes",
                  highlightColor: "red",
                  highlightFrame: 20,
                },
              ]}
              marginNote="No central bank ordered it — prisoners solved the double-coincidence-of-wants problem themselves."
              x={210}
              y={210}
              width={1500}
              rotationDeg={0.4}
            />
          </MotionHold>
        </GraphPaperDesk>
      </BeatTransitionWrap>
    </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={203}>
            <SafeKicker label="SPONTANEOUS MONETARY CONVERGENCE" tone="red" left={88} top={112} />
            <ComparisonScaleBoard
              leftEyebrow="CAMP POPULATION USING TOBACCO MONEY"
              leftValue={2000}
              leftPrefix=""
              leftSuffix=" MEN"
              leftDecimals={0}
              leftSub="Smokers and non-smokers alike priced every item in sticks"
              unitCount={50}
              unitShape="coin"
              rightEyebrow="CENTRAL BANK NEEDED"
              rightStat="0 DECREES"
              rightSub="Pure market emergence documented in Economica (1945)"
              startFrame={-12}
              slamFrame={16}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep15/broll/broll_17_office_ledger_desk.mp4"
          mode="fullbleed"
          kicker="PUBLIC EXCHANGE & MART NOTICE BOARD · FIXED PRICE LIST"
        >
          <div style={{ position: "absolute", left: 88, top: 244, zIndex: 30 }}>
            <HeroMetricCard tag="NON-SMOKER ACCEPTANCE" sub="Sold rations strictly for cigarettes" accent="red" width={500}>
              100% CASH
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Even men who hated tobacco hoarded cigarette packs!" left={88} bottom={96} fontSize={40} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <DarkLedgerGrid opacity={0.75} />
          <MotionHold seed={205}>
            <SafeKicker label="CARL MENGER (1892) · ON THE ORIGINS OF MONEY" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 248, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.88)" }}>
                FOUR TESTS EVERY COMMODITY CURRENCY MUST PASS
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 112, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.95, marginTop: 20 }}>
                PORTABLE · UNIFORM · DIVISIBLE
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 45, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                Single factory sticks worked like pennies and nickels for small change!
              </div>
            </div>
            <ForensicStamp
              topLabel="MENGERIAN SCORE"
              text="4 OF 4 PASSED"
              subLabel="Until meal budgets collapsed"
              x={1260}
              y={322}
              width={550}
              startFrame={6}
              rotationDeg={-2.5}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 2: cigarette_price_board (830..1619) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep15/broll/broll_12_one_dollar_macro.mp4"
            mode="fullbleed"
            kicker="EXCHANGE & MART SHOP · RADFORD'S 1945 PRICE SCHEDULE"
          />
          <ContrastPenTag text="2 cigarettes for tea · 40 for bread · 80 for a shirt!" left={88} bottom={124} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={211}>
              <SafeKicker label="RADFORD (1945) · AUDITED CAMP CIGARETTE PRICES" tone="red" left={88} top={112} />
              <MarkerChart
                title="1944 POW Camp Exchange & Mart Prices (in Factory Cigarettes)"
                subtitle="R. A. RADFORD · ECONOMICA 12(48):189–201 · FIXED SHOP POSTINGS"
                data={[
                  { label: "Cup of Tea", value: 2, displayValue: "2 cigs" },
                  { label: "Chocolate Ration", value: 15, displayValue: "15 cigs" },
                  { label: "Bread Loaf", value: 40, displayValue: "40 cigs" },
                  { label: "Cotton Shirt", value: 80, displayValue: "80 cigs", isRed: true },
                ]}
                x={140}
                y={192}
                width={1580}
                height={690}
                startFrame={-28}
              />
              <SourceBadge tag="ECONOMICA P. 193" text="Shirt prices ranged 60 to 120 cigarettes depending on cloth quality" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* Continuous 2-Shot 5600x1080 DeskCameraCanvas (S2[2] + S2[3] = 263f) — zero neighbor bleed! */}
      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={deskSpan}>
        <DeskCameraCanvas
          worldWidth={5600}
          worldHeight={1080}
          keyframes={[
            { frame: 0, fx: 960, fy: 540, zoom: 1.0 },
            { frame: Math.floor(deskSpan * 0.46), fx: 2800, fy: 540, zoom: 1.0 },
            { frame: deskSpan - 12, fx: 4640, fy: 540, zoom: 1.0 },
          ]}
        >
          {/* Station 1 (viewport 0..1920): 1944 Exchange & Mart Receipt */}
          <SafeKicker label="DESK STATION 01 · 1944 CAMP SHOP RECEIPT" tone="red" left={520} top={116} />
          <ThermalReceipt
            header="EXCHANGE & MART SHOP"
            subHeader="STALAG VII-A · NO BARTER ACCEPTED"
            items={[
              { label: "1 Cup Hot Tea / Coffee", price: "2 CIGS" },
              { label: "1 Chocolate Ration Bar", price: "15 CIGS" },
              { label: "1 Camp Bread Ration", price: "40 CIGS" },
              { label: "1 Cotton Shirt (Avg.)", price: "80 CIGS" },
            ]}
            circleIndex={3}
            circleStartFrame={8}
            printStartFrame={-45}
            footer="MACHINE-ROLLED BRANDS SERVED AS STANDARD RESERVE NOTES"
            x={520}
            y={192}
            width={880}
            rotationDeg={-0.8}
          />

          {/* Station 2 (viewport 1840..3760, card 2120..3480 — >540px clear of neighbors): Carl Menger Tests */}
          <SafeKicker label="DESK STATION 02 · CARL MENGER'S 4 MONETARY PROPERTIES" tone="ink" left={2120} top={116} />
          <EvidenceHighlightCard
            sourceHeader="WHY FACTORY CIGARETTES BEAT TINNED BEEF & JAM IN 1944"
            filingMeta="CARL MENGER (1892) · SALEABILITY & COMMODITY MONEY CRITERIA"
            excerptLines={[
              {
                text: "Portability & Durability: Packs slipped into coat pockets without spoiling like butter.",
                highlightPhrase: "Portability & Durability",
                highlightColor: "red",
                highlightFrame: 52,
              },
              {
                text: "Standardization: Machine-rolled sticks carried identical weight and recognizable quality.",
                highlightPhrase: "identical weight and recognizable quality",
                highlightColor: "red",
                highlightFrame: 72,
              },
              {
                text: "Divisibility: A 20-pack broke cleanly into single 1-cigarette sticks for small change.",
                highlightPhrase: "single 1-cigarette sticks for small change",
                highlightColor: "red",
                highlightFrame: 92,
              },
            ]}
            marginNote="Basic calories were already covered by Red Cross parcels — so luxury escape won!"
            x={2120}
            y={208}
            width={1360}
            rotationDeg={0.4}
          />

          {/* Station 3 (viewport 3680..5600, content 4220..5060 — >740px clear of Station 2): Next Challenger */}
          <SafeKicker label="DESK STATION 03 · WAITING IN THE WINGS: 380 KCAL" tone="red" left={4200} top={116} />
          <div style={{ position: "absolute", left: 4230, top: 224, width: 820, display: "flex", flexDirection: "column", alignItems: "center" }}>
            <Img
              src={staticFile("media/ep15/ramen_pack_cutout.png")}
              style={{ width: 380, height: 360, objectFit: "contain", filter: "drop-shadow(0 26px 40px rgba(17,17,17,0.24))" }}
            />
            <ContrastPenTag text="What happens when basic meal rations stop filling stomachs?" top={408} fontSize={38} tone="red" />
          </div>
        </DeskCameraCanvas>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={214}>
            <SafeKicker label="TEXTBOOK MONETARY LAW INSIDE CAPTIVITY" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 244, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.78)" }}>
                SIR THOMAS GRESHAM&apos;S MONETARY RULE
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 120, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 20 }}>
                <RedPenWrap mode="underline" startFrame={10} padX={8} padY={12} color={NBE_COLORS.red}>
                  <span>GRESHAM&apos;S LAW</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 45, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 28 }}>
                &ldquo;Bad money drives good money out of circulation.&rdquo;
              </div>
            </div>
            <ForensicStamp
              topLabel="COIN CLIPPING 1944"
              text="SWEATED STICKS"
              subLabel="Thin sticks spent · full sticks hoarded"
              x={1250}
              y={322}
              width={560}
              startFrame={8}
              rotationDeg={-2.5}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep15/broll/broll_18_typing_hands_desk.mp4"
          mode="fullbleed"
          kicker="CURRENCY DEBASEMENT · SWEATING CIGARETTE STICKS"
        >
          <div style={{ position: "absolute", left: 88, top: 244, zIndex: 30 }}>
            <HeroMetricCard tag="DENSE FACTORY BRANDS" sub="Hoarded in lockers while thin sticks circulated" accent="light" width={500}>
              HOARDED
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Prisoners rolled loose tobacco out — like clipping silver coins!" left={88} bottom={96} fontSize={40} tone="ink" />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 3: gresham_and_macks (1619..2595) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep15/broll/broll_09_counting_dollars_white.mp4"
            mode="fullbleed"
            kicker="COMMODITY MONEY'S FATAL FLAW · BURNING THE SUPPLY"
          />
          <ContrastPenTag text="Shrinking money supply → sudden camp-wide deflation crashes!" left={88} bottom={124} fontSize={42} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={221}>
            <SafeKicker label="CHRONOLOGICAL CAPTIVE PRICE SWINGS (RADFORD 1945)" tone="ink" left={88} top={112} />
            <MarkerLineChart
              title="Bread Price in Cigarettes Across Red Cross Parcel Shocks (1944)"
              subtitle="CHRONOLOGICAL CAMP SUPPLY CYCLES · PARCEL ARRIVAL INFLATION vs. AIR-RAID DEFLATION"
              series={[
                {
                  name: "Bread Ration Price (Cigarettes)",
                  isRed: true,
                  points: [
                    { label: "Full Parcels", value: 50, displayValue: "50 cigs" },
                    { label: "Normal Wk", value: 40, displayValue: "40 cigs" },
                    { label: "Truck Delay", value: 26, displayValue: "26 cigs" },
                    { label: "Air-Raid Drought", value: 16, displayValue: "16 cigs" },
                    { label: "New Delivery", value: 48, displayValue: "48 cigs" },
                  ],
                },
              ]}
              annotation={{ pointIndex: 3, text: "Smokers burned the money supply!" }}
              x={140}
              y={192}
              width={1580}
              height={690}
              startFrame={-28}
            />
            <SourceBadge tag="ECONOMICA P. 195" text="Prices fell by more than half when parcel deliveries halted" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
            <DarkLedgerGrid opacity={0.75} />
            <MotionHold seed={222}>
              <SafeKicker label="FEDERAL BUREAU OF PRISONS · JULY 15, 2004" tone="ink" left={88} top={112} />
              <div style={{ position: "absolute", left: 100, top: 244, width: 1060 }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.88)" }}>
                  28 CFR PART 551 · FEDERAL SMOKING BAN
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 122, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 20 }}>
                  JULY 2004 BAN
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 45, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                  Federal inmates pivoted to stamps and $1.40 mackerel pouches (&ldquo;macks&rdquo;)!
                </div>
              </div>
              <ForensicStamp
                topLabel="FEDERAL BOP ONLY"
                text="$1.40 'MACKS'"
                subLabel="WSJ 2008 & BOP TRUFACS lists"
                x={1260}
                y={322}
                width={550}
                startFrame={6}
                rotationDeg={-2.5}
              />
            </MotionHold>
          </AbsoluteFill>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={223}>
            <SafeKicker label="OFFICIAL FEDERAL BOP TRUFACS COMMISSARY SCHEDULE" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="FEDERAL BOP TRUFACS LIST"
              subHeader="USP BIG SANDY & FCI ENGLEWOOD PUBLIC PDFS"
              items={[
                { label: "Ramen Soup (FCI Englewood)", price: "$0.30" },
                { label: "Forever Postage Stamp", price: "$0.50" },
                { label: "Ramen Soup (USP Big Sandy)", price: "$0.50" },
                { label: "Mackerel Fillet Pouch ('Mack')", price: "$1.40" },
              ]}
              circleIndex={3}
              circleStartFrame={8}
              printStartFrame={-45}
              footer="LIMIT 20–24 UNITS PER COMMISSARY VISIT · BOP.GOV"
              x={520}
              y={184}
              width={880}
              rotationDeg={-0.6}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep15/broll/broll_05_dry_wheat_macro.mp4"
          mode="fullbleed"
          kicker="FEDERAL PRISONS vs. STATE PRISONS · THE STATE PARADOX"
        >
          <div style={{ position: "absolute", left: 88, top: 244, zIndex: 30 }}>
            <HeroMetricCard tag="SUNBELT STATE CANTEEN" sub="Tobacco stayed legal — yet died as money" accent="ink" width={500}>
              NO BAN
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Over 85% sit in state prisons — a dining shock killed tobacco!" left={88} bottom={96} fontSize={40} tone="red" />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={225}>
            <SafeKicker label="80 YEARS OF CAPTIVE CURRENCY EVOLUTION (1944–2018)" tone="red" left={88} top={112} />
            <MarkerFlowDiagram
              title="How Captive Base Money Shifted From Escape Luxury to Caloric Survival"
              subtitle="RADFORD (1945) → BOP SMOKING BAN (2004) → STATE DINING CUTS (GIBSON-LIGHT 2018)"
              layout="horizontal"
              nodes={[
                { id: "cigs", label: "1944 Cigarettes", sub: "Meals secure · escape token" },
                { id: "macks", label: "2004 BOP 'Macks'", sub: "Federal smoking ban ($1.40)" },
                { id: "cuts", label: "State Dining Cut", sub: "$2.00 → $1.25 per tray", isRed: true },
                { id: "soup", label: "59¢ Ramen Standard", sub: "380 kcal survival money", isRed: true },
              ]}
              edges={[
                { from: "cigs", to: "macks", label: "Fed Ban" },
                { from: "macks", to: "cuts", label: "State Squeeze", isRed: true },
                { from: "cuts", to: "soup", label: "9.2× Power", isRed: true },
              ]}
              x={140}
              y={192}
              width={1640}
              height={680}
              startFrame={-28}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={226}>
            <SafeKicker label="CHAPTER 03 · FOLLOW THE CAFETERIA BUDGET" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 248, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.78)" }}>
                WHAT KILLED CIGARETTE MONEY WITHOUT A BAN?
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 122, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.95, marginTop: 18 }}>
                THE $1.25 TRAY CUT
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 45, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 26 }}>
                And how it created a 9.2× dual-price exchange board on the yard →
              </div>
            </div>
            <ForensicStamp
              topLabel="DINING AUDIT"
              text="-37.5% PER MEAL"
              subLabel="Weekend lunch eliminated"
              x={1260}
              y={322}
              width={550}
              startFrame={6}
              rotationDeg={-2.5}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
