import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { DeskCameraCanvas } from "../../../components/nbe/DeskCameraCanvas";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { EditorialBarChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { StagedMarkerLineChart } from "../../../components/nbe/StagedMarkerLineChart";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  ContrastPenTag,
  CutoutSpecimenStrip,
  HeroMetricCard,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../components/ep25Ui";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp25Chapter, sliceSubShots } from "./chapterHelpers";

const CH03 = getEp25Chapter("ch03");
const B1 = getBeat(CH03, "postel_iso_list"); // 0..710 (710f)
const B2 = getBeat(CH03, "vince_cate_rent"); // 710..1579 (869f)
const B3 = getBeat(CH03, "hurricane_fragility"); // 1579..2389 (810f)
const B4 = getBeat(CH03, "chatgpt_google_spark"); // 2389..3106 (717f)

const S1 = sliceSubShots(B1, 120); // [119, 119, 118, 118, 118, 118]
const S2 = sliceSubShots(B2, 126); // [125, 124, 124, 124, 124, 124, 124]
const S3 = sliceSubShots(B3, 136); // [135, 135, 135, 135, 135, 135]
const S4 = sliceSubShots(B4, 120); // [120, 120, 120, 119, 119, 119]

/**
 * 7 unique daylight B-roll shots, 0 within-chapter repeats, 0 overlap with Ch02 or Ch04:
 * S1[0](119, broll_03_turquoise_reef) + S2[0](125, broll_09_wing_takeoff)
 * + S2[4](124, broll_01_caribbean_coast) + S3[0](135, broll_12_storm_surf)
 * + S3[3](135, broll_10_prop_hopper) + S4[0](120, broll_06_laptop_coffee)
 * + S4[3](119, broll_13_cash_fan)
 * = 877f (28.2% of 3106f).
 */
export const brollDurationFrames = 877;

export const Ep25Ch03Accident1995: React.FC = () => {
  const sfxCues = buildBeatSfx(CH03.beats, [
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH03.voSrc}
        bgmSrc={CH03.bgmSrc}
        bgmMode="master"
        totalFrames={CH03.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH03.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 14, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: postel_iso_list (0..710) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep25/broll/broll_03_turquoise_reef.mp4"
          mode="fullbleed"
          kicker="CHAPTER 03 · FEBRUARY 1995 · HOW AN ACCIDENT BUILT A TREASURY"
          badgeText="REWIND TO FEB 1995"
          badgeSub="Internet pioneer Jon Postel assigned country codes straight off the ISO 3166-1 international list."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/coral_island_cutout.png"
            label="FEB 16, 1995"
            sublabel="ISO code .ai assigned!"
            position="top-right"
            stickerSize={196}
            startFrame={8}
            durationFrames={100}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={301}>
            <SafeKicker label="IANA ARCHIVE · RFC 1591 (MARCH 1994)" tone="ink" />
            <EvidenceHighlightCard
              sourceHeader="JON POSTEL · RFC 1591 · DOMAIN NAME SYSTEM STRUCTURE"
              filingMeta="INTERNET ASSIGNED NUMBERS AUTHORITY (IANA) · MARCH 1994"
              excerptLines={[
                {
                  text: "Concerns about 'rights' and 'ownership' of domains are inappropriate. It is appropriate to be concerned about 'responsibilities' and 'service' to the community.",
                  highlightPhrase: "'ownership' of domains are inappropriate",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Two-letter country codes are taken strictly from the ISO 3166-1 international table — Anguilla received .ai purely from its name.",
                  highlightPhrase: "Anguilla received .ai",
                  highlightColor: "red",
                  highlightFrame: 18,
                },
              ]}
              marginNote="Zero commercial intent in 1994!"
              x={140}
              y={202}
              width={1460}
              startFrame={-8}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/ai_keycap_cutout.png"
              items={[
                { label: "POLICY DOC", value: "RFC 1591 (MAR 1994)" },
                { label: "IANA RULE", value: "UNPAID PUBLIC SERVICE" },
                { label: "ISO 3166 CODE", value: "AI = ANGUILLA", accent: true },
              ]}
              bottom={84}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={302}>
            <SafeKicker label="THE ISO 3166-1 ALPHABET LOTTERY · 1995" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 204 }}>
              <EditorialBarChart
                title="TWO LETTERS TAKEN STRAIGHT OFF *ONE TABLE*"
                subtitle="How standard ISO 3166-1 alpha-2 country codes accidentally mapped onto future tech words"
                rows={[
                  { label: "AI -> Anguilla (British Overseas Territory)", value: 100, displayValue: "ARTIFICIAL INTEL.", isRed: true, note: "Delegated Feb 1995" },
                  { label: "TV -> Tuvalu (South Pacific Atoll)", value: 72, displayValue: "TELEVISION / VIDEO" },
                  { label: "IO -> British Indian Ocean Territory", value: 64, displayValue: "INPUT / OUTPUT" },
                  { label: "SI -> Republic of Slovenia", value: 38, displayValue: "SI / TECH" },
                ]}
                surface="ink"
                framed={false}
                width={1744}
                height={650}
                startFrame={2}
                rowStaggerFrames={10}
                barDurationFrames={18}
                seed={302}
              />
            </div>
            <SourceBadge tag="IANA ROOT ZONE" text="ISO 3166-1 Alpha-2 Delegations · 1995–1997" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <DeskCameraCanvas
          worldWidth={2400}
          worldHeight={1350}
          keyframes={[
            { frame: 0, fx: 960, fy: 540, zoom: 1.0 },
            { frame: 55, fx: 1460, fy: 560, zoom: 1.08 },
            { frame: 118, fx: 1480, fy: 580, zoom: 1.1 },
          ]}
        >
          <ThermalReceipt
            header="1994 IANA ROOT POLICY"
            subHeader="JON POSTEL · RFC 1591"
            items={[
              { label: "Commercial Value (1995)", price: "$0.00", sublabel: "Not real estate" },
              { label: "Manager Salary", price: "UNPAID", sublabel: "Volunteer trustee" },
              { label: "Anguilla .ai Manager", price: "NOBODY", sublabel: "Unclaimed in 1995" },
            ]}
            footer="COMMUNITY SERVICE FOR LOCAL NETWORKS ONLY"
            circleIndex={2}
            circleStartFrame={12}
            x={160}
            y={180}
            width={620}
            printStartFrame={0}
            framesPerLine={5}
          />
          <div style={{ position: "absolute", left: 1020, top: 220, width: 920 }}>
            <HeroMetricCard tag="FEBRUARY 1995 STATUS" sub="Nobody on the island had even claimed .ai yet!" accent="red" width={510}>
              <RedPenWrap mode="underline" padY={10} color="#FFFFFF" startFrame={32}>UNCLAIMED</RedPenWrap>
            </HeroMetricCard>
          </div>
          <CutoutSpecimenStrip
            src="media/nbe/ai_keycap_cutout.png"
            tag="THE UNPAID VOLUNTEER ERA"
            caption="In 1995, running a country's domain suffix was a volunteer chore — until one cryptography researcher rented a $470 apartment."
            left={1020}
            bottom={220}
            width={880}
          />
        </DeskCameraCanvas>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={304}>
            <SafeKicker label="THE UNPAID SERVICE ERA · ZERO COMMERCIAL HYPE" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 230, width: 1140 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 74, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Running a National Suffix Was Supposed to Be Unpaid Community Work.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.94)", marginTop: 22 }}>
                Enter one budget-minded American computer scientist...
              </div>
            </div>
            <ForensicStamp
              topLabel="FEBRUARY 16, 1995"
              text="VOLUNTEER JOB"
              subLabel="ZERO SALARY · LOCAL NETWORKS ONLY"
              x={1260}
              y={316}
              width={548}
              rotationDeg={-3.5}
              startFrame={10}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/coral_island_cutout.png"
              items={[
                { label: "IANA AUTHOR", value: "JON POSTEL" },
                { label: "COMMERCIAL VALUE IN 1995", value: "$0" },
                { label: "NEXT: THE $470 RENT", value: "VINCE CATE ARRIVES", accent: true },
              ]}
              bottom={84}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={305}>
            <SafeKicker label="THE $470 APARTMENT THAT CHANGED FISCAL HISTORY" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="BERMUDA & CAYMAN ISLANDS"
              leftValue={3000}
              leftPrefix="> $ "
              leftSuffix=" / MO"
              leftSub="Too expensive for a lean offshore cryptography email startup in 1995"
              unitCount={8}
              unitShape="box"
              rightEyebrow="ANGUILLA RENT (VINCE CATE)"
              rightStat="$470 / MO"
              rightSub="Computer scientist Vince Cate picked Anguilla purely for cheap rent — then sent one email to Jon Postel!"
              rightCutoutSrc="media/nbe/coral_island_cutout.png"
              startFrame={0}
              slamFrame={14}
              x={88}
              y={192}
              width={1744}
              height={730}
            />
            <SourceBadge tag="HISTORICAL RECORD" text="Vince Cate 1995 Move · Wired / IEEE / IANA Archives" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: vince_cate_rent (710..1579) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep25/broll/broll_09_wing_takeoff.mp4"
          mode="fullbleed"
          kicker="1995 · BERMUDA & CAYMAN TOO PRICEY -> FLY TO ANGUILLA"
          badgeText="$470 / MONTH RENT"
          badgeSub="Vince Cate skipped pricier offshore islands, landed in Anguilla, unpacked, and emailed Jon Postel."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/ai_keycap_cutout.png"
            label="1 COLD EMAIL"
            sublabel="Who runs .ai? Nobody!"
            position="top-right"
            stickerSize={196}
            startFrame={8}
            durationFrames={106}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={16}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={306}>
              <SafeKicker label="THE THREE-DECADE SOLO STEWARDSHIP · 1995–2024" tone="ink" />
              <div style={{ position: "absolute", left: 88, top: 184 }}>
                <EditorialBarChart
                  title="HOW *ONE* VOLUNTEER BUILT A 30-YEAR REGISTRY"
                  subtitle="Vince Cate's solo stewardship from a $470 apartment to global .ai scale (1995–2026)"
                  rows={[
                    { label: "1995: Cold-emailed Jon Postel ('Who runs .ai? Nobody!')", value: 12, displayValue: "$470 RENT" },
                    { label: "1995–2008: Local Anguilla businesses & volunteer DNS", value: 28, displayValue: "13 YRS LOCAL" },
                    { label: "2009: Opened .ai registrations globally (no residency rule)", value: 58, displayValue: "GLOBAL OPEN" },
                    { label: "2024–2026: Kept 100% sovereign control -> 1M+ sites!", value: 100, displayValue: "1,000,000+", isRed: true, note: "Never sold out" },
                  ]}
                  surface="cream"
                  framed={false}
                  width={1744}
                  height={575}
                  startFrame={-24}
                  rowStaggerFrames={4}
                  barDurationFrames={12}
                  seed={306}
                />
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/coral_island_cutout.png"
                items={[
                  { label: "DELEGATED", value: "FEB 16, 1995" },
                  { label: "SOLO RUNWAY", value: "~30 YEARS" },
                  { label: "SOVEREIGN CONTROL", value: "100% RETAINED", accent: true },
                ]}
                bottom={84}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={307}>
            <SafeKicker label="30 YEARS OF PATIENCE · ZERO SELL-OUT" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 234, width: 1744, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 40 }}>
              <SplitFlapCounterNBE
                label="VINCE CATE'S SOLO REGISTRY TENURE"
                fromValue="1995 VOLUNTEER"
                toValue="~30 YEARS"
                flipFrame={12}
                flipDuration={16}
                tone="red"
                width={840}
                fontSize={86}
              />
              <HeroMetricCard tag="CRITICAL DECISION" sub="Never sold sovereignty to a private firm!" accent="light" width={510}>
                <RedPenWrap mode="underline" padY={10} startFrame={18}>KEPT .AI</RedPenWrap>
              </HeroMetricCard>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/tollgate_booth_cutout.png"
              items={[
                { label: "LOCAL PHASE", value: "1995–2008 SHOPS" },
                { label: "GLOBAL OPENING", value: "2009 WORLDWIDE", accent: true },
                { label: "SOVEREIGN CONTROL", value: "100% RETAINED", accent: true },
              ]}
              bottom={84}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={308}>
            <SafeKicker label="SLOW BURN BEFORE THE BOOM · 2009–2022" tone="ink" />
            <ThermalReceipt
              header="WHOIS.AI EARLY LEDGER"
              subHeader="LOCAL SHOPS -> GLOBAL STARTUPS"
              items={[
                { label: "1995–2008 Local Phase", price: "TINY", sublabel: "Local Anguilla businesses" },
                { label: "2009 Global Registration", price: "OPENED", sublabel: "Worldwide buyers allowed" },
                { label: "2018 Active .ai Sites", price: "~48,000", sublabel: "Early tech adopters" },
                { label: "Pre-2022 Budget Share", price: "~5%", sublabel: "Minor fiscal footnote" },
              ]}
              footer="MEANWHILE, TOURISM CARRIED THE REAL-WORLD ISLAND"
              circleIndex={3}
              circleStartFrame={20}
              x={110}
              y={192}
              width={650}
              printStartFrame={0}
              framesPerLine={6}
            />
            <div style={{ position: "absolute", left: 826, top: 214, width: 980 }}>
              <HeroMetricCard tag="PRE-BOOM SHARE" sub="Barely 5% of public receipts for years!" accent="ink" width={510}>
                ~5% SHARE
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/coral_island_cutout.png"
              tag="MEANWHILE ON THE GROUND"
              caption="While .ai ticked along quietly at ~5% of revenue, Anguilla's physical economy lived on a seasonal knife-edge."
              right={88}
              bottom={166}
              width={920}
            />
            <SourceBadge tag="IMF MAY 2024" text="Pre-2023 Baseline vs Post-ChatGPT Inflection" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep25/broll/broll_01_caribbean_coast.mp4"
          mode="fullbleed"
          kicker="THE REAL-WORLD ECONOMY · SEASONAL TOURISM KNIFE-EDGE"
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="ANGUILLA GDP EXPOSURE"
            unitLabel="IMF COUNTRY FOCUS"
            bars={[
              { label: "Tourism Direct Share", value: 37, displayValue: "37% OF GDP", isRed: true },
              { label: "Pre-Boom .ai Share", value: 5, displayValue: "~5% REV" },
            ]}
            position="bottom-right"
            tone="paper"
            startFrame={8}
            durationFrames={106}
          />
          <ContrastPenTag
            text="Sunny in winter — brutal when Atlantic storms strike!"
            left={88}
            bottom={84}
            fontSize={38}
            startFrame={12}
            tone="ink"
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={309}>
            <SafeKicker label="THE TOURISM CONCENTRATION TRAP · IMF DATA" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 212, width: 1744, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 40 }}>
              <HeroMetricCard tag="TOURISM SHARE OF GDP" sub="Over a third of the entire economy!" accent="light" width={510}>
                <RedPenWrap mode="circle" padY={12} startFrame={12}>37% GDP</RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="SINGLE-WEATHER SHOCK" sub="One storm or travel freeze halts cash!" accent="ink" width={510}>
                2 SHOCKS
              </HeroMetricCard>
              <HeroMetricCard tag="2017 & 2020 HITS" sub="Hurricane Irma + Pandemic flight freeze" accent="light" width={510}>
                -29.5%
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/coral_island_cutout.png"
              tag="PRE-BOOM FRAGILITY · TWO MASSIVE SHOCKS"
              caption="2017 Hurricane Irma missed revenue by >10%, and 2020's pandemic flight freeze slashed real GDP by -29.45%!"
              left={88}
              bottom={84}
              width={1160}
            />
            <SourceBadge tag="IMF & GOA" text="37% Tourism GDP · 2017 Irma & 2020 Pandemic Shocks" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={310}>
            <SafeKicker label="TWO BACK-TO-BACK ECONOMIC SHOCKS" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 204 }}>
              <EditorialBarChart
                title="HOW *FRAGILE* ANGUILLA WAS BEFORE .AI"
                subtitle="Official fiscal and GDP shocks before the 2023 AI domain wave arrived"
                rows={[
                  { label: "Tourism Dependence (IMF Baseline)", value: 37, displayValue: "37.0% of GDP" },
                  { label: "2017 Hurricane Irma Revenue Shortfall", value: 10.5, displayValue: ">10% below budget", note: "Hotels shuttered" },
                  { label: "2020 Pandemic Real GDP Plunge (GoA)", value: 29.5, displayValue: "-29.45% in 1 year!", isRed: true, note: "Flights frozen" },
                ]}
                surface="cream"
                framed={false}
                width={1744}
                height={620}
                startFrame={2}
                rowStaggerFrames={12}
                barDurationFrames={18}
                seed={310}
              />
            </div>
            <SourceBadge tag="IMF & GOA" text="IMF Country Focus (2024) · Plan Anguilla GDP Tables" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: hurricane_fragility (1579..2389) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep25/broll/broll_12_storm_surf.mp4"
          mode="fullbleed"
          kicker="SEPTEMBER 2017 · HURRICANE IRMA CATEGORY 5 IMPACT"
          badgeText="HURRICANE IRMA SHOCK"
          badgeSub="Hotels shut down, the island shrank, and government revenue fell more than 10% short of budget."
          brightness={1.08}
        >
          <BrollRedMarkerSpotNBE
            kind="underline"
            x={160}
            y={520}
            width={760}
            height={140}
            label=">10% BUDGET SHORTFALL"
            startFrame={10}
            durationFrames={112}
            seed={311}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={16}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={312}>
              <SafeKicker label="OFFICIAL GOVERNMENT OUTLOOK · 2020 PANDEMIC FREEZE" tone="red" />
              <EvidenceHighlightCard
                sourceHeader="GOVERNMENT OF ANGUILLA · MEDIUM-TERM ECONOMIC OUTLOOK"
                filingMeta="IMF COUNTRY FOCUS & PLAN ANGUILLA HISTORICAL SERIES"
                excerptLines={[
                  {
                    text: "Tourism accounts for 37% of GDP; when Hurricane Irma hit in 2017, public revenue missed budget by more than 10%.",
                    highlightPhrase: "missed budget by more than 10%",
                    highlightColor: "red",
                    highlightFrame: 6,
                  },
                  {
                    text: "When global flights froze in 2020, Anguilla's real GDP plunged nearly 30% (-29.45%) in a single brutal year.",
                    highlightPhrase: "real GDP plunged nearly 30%",
                    highlightColor: "red",
                    highlightFrame: 18,
                  },
                ]}
                marginNote="Zero fiscal buffer before .ai!"
                x={140}
                y={202}
                width={1460}
                startFrame={-8}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/coral_island_cutout.png"
                items={[
                  { label: "2017 IRMA HIT", value: ">10% REV MISS" },
                  { label: "2020 COVID HIT", value: "-29.45% REAL GDP", accent: true },
                  { label: ".AI SHARE THEN", value: "ONLY ~5%" },
                ]}
                bottom={84}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={313}>
            <SafeKicker label="2020 REAL GDP COLLAPSE · NEARLY ONE-THIRD WIPED OUT" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 196, width: 1744, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 40 }}>
              <SplitFlapCounterNBE
                label="ANGUILLA 2020 REAL GDP SHOCK (1 YEAR)"
                fromValue="WINTER BOOM"
                toValue="-29.5% GDP"
                flipFrame={-4}
                flipDuration={10}
                tone="ink"
                width={840}
                fontSize={88}
              />
              <HeroMetricCard tag="PRE-2023 .AI CONTRIBUTION" sub="Still barely ~5% of state funds!" accent="light" width={510}>
                ~5% ONLY
              </HeroMetricCard>
            </div>
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 526,
                backgroundColor: "rgba(253,253,251,0.97)",
                border: `4px solid ${NBE_COLORS.ink}`,
                borderLeft: `12px solid ${NBE_COLORS.ink}`,
                padding: "22px 30px",
                boxShadow: "0 20px 42px rgba(0,0,0,0.34)",
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, letterSpacing: 1.6, color: NBE_COLORS.red }}>
                PRE-BOOM FRAGILITY · IMF & PLAN ANGUILLA HISTORICAL LEDGER
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 14 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  <span style={{ width: 340, fontFamily: NBE_FONTS.body, fontSize: 18, fontWeight: 700, color: NBE_COLORS.ink }}>Tourism Exposure (IMF Baseline)</span>
                  <div style={{ flex: 1, height: 18, backgroundColor: "rgba(17,17,17,0.10)" }}>
                    <div style={{ width: "100%", height: "100%", backgroundColor: NBE_COLORS.ink }} />
                  </div>
                  <span style={{ width: 190, textAlign: "right", fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 800, color: NBE_COLORS.ink }}>37.0% OF GDP</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  <span style={{ width: 340, fontFamily: NBE_FONTS.body, fontSize: 18, fontWeight: 700, color: NBE_COLORS.ink }}>2020 Pandemic GDP Collapse</span>
                  <div style={{ flex: 1, height: 18, backgroundColor: "rgba(17,17,17,0.10)" }}>
                    <div style={{ width: "80%", height: "100%", backgroundColor: NBE_COLORS.red }} />
                  </div>
                  <span style={{ width: 190, textAlign: "right", fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 800, color: NBE_COLORS.red }}>-29.45% IN 1 YR</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  <span style={{ width: 340, fontFamily: NBE_FONTS.body, fontSize: 18, fontWeight: 700, color: NBE_COLORS.ink }}>Pre-2022 .ai Revenue Share</span>
                  <div style={{ flex: 1, height: 18, backgroundColor: "rgba(17,17,17,0.10)" }}>
                    <div style={{ width: "14%", height: "100%", backgroundColor: NBE_COLORS.ink }} />
                  </div>
                  <span style={{ width: 190, textAlign: "right", fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 800, color: NBE_COLORS.ink }}>ONLY ~5%</span>
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/ai_keycap_cutout.png"
              items={[
                { label: "SEASONAL RISK", value: "ATLANTIC STORMS" },
                { label: "TRAVEL SHOCK", value: "ZERO COMMERCIAL JETS" },
                { label: "TURNING POINT", value: "NOVEMBER 2022", accent: true },
              ]}
              bottom={84}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep25/broll/broll_10_prop_hopper.mp4"
          mode="fullbleed"
          kicker="PRE-2023 REALITY · SHORT RUNWAY & TRAVEL VULNERABILITY"
          badgeText="FLIGHTS FROZEN IN 2020"
          badgeSub="Small propeller planes stopped flying, resorts emptied, and .ai barely brought in ~5% of public revenue."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={314}>
            <SafeKicker label="TWO CATALYSTS THAT FLIPPED THE ENTIRE LEDGER" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="CATALYST 1 · NOV 2022"
              leftValue={2022}
              leftSuffix=" CHATGPT"
              leftSub="ChatGPT ignited a worldwide startup branding stampede for every short .ai name on Earth"
              unitCount={8}
              unitShape="card"
              rightEyebrow="CATALYST 2 · JUNE 2023"
              rightStat="GOOGLE gTLD"
              rightSub="Google added .ai to its generic country-code list — letting .ai rank globally right beside .com!"
              rightCutoutSrc="media/nbe/ai_keycap_cutout.png"
              startFrame={0}
              slamFrame={14}
              x={88}
              y={192}
              width={1744}
              height={730}
            />
            <SourceBadge tag="DOUBLE SPARK" text="Nov 2022 ChatGPT Launch + June 2023 Google Search gccTLD Update" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={315}>
            <SafeKicker label="JUNE 2023 · THE HIDDEN SEO GAME-CHANGER" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="GOOGLE SEARCH CENTRAL · GENERIC COUNTRY-CODE TLD LIST"
              filingMeta="UPDATED JUNE 2023 · GLOBAL SEARCH EQUIVALENCE"
              excerptLines={[
                {
                  text: "Google formally reclassified .ai as a generic country-code top-level domain (gccTLD) rather than geo-targeting Anguilla.",
                  highlightPhrase: "generic country-code top-level domain",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Your startup's .ai website could now rank globally right beside .com — removing founders' last SEO hesitation overnight.",
                  highlightPhrase: "rank globally right beside .com",
                  highlightColor: "red",
                  highlightFrame: 18,
                },
              ]}
              marginNote="No SEO penalty for picking .ai!"
              x={140}
              y={202}
              width={1460}
              startFrame={-8}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/ai_keycap_cutout.png"
              items={[
                { label: "BEFORE JUNE 2023", value: "GEO-TAGGED CARIBBEAN" },
                { label: "AFTER JUNE 2023", value: "GLOBAL .COM PEER", accent: true },
                { label: "ANNUAL SIGNUPS", value: "MORE THAN DOUBLED!", accent: true },
              ]}
              bottom={84}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: chatgpt_google_spark (2389..3106) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep25/broll/broll_06_laptop_coffee.mp4"
          mode="fullbleed"
          kicker="2023–2026 STAMPEDE · GLOBAL STARTUP BRANDING RUSH"
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="ACTIVE .AI DOMAINS"
            unitLabel="GLOBAL REGISTRATIONS"
            bars={[
              { label: "2022 Pre-Spark", value: 144, displayValue: "144K" },
              { label: "2023 Post-Google", value: 354, displayValue: "354K" },
              { label: "Jan 2026 Milestone", value: 1000, displayValue: "1,000,000+", isRed: true },
            ]}
            position="bottom-right"
            tone="paper"
            startFrame={8}
            durationFrames={102}
          />
          <ContrastPenTag
            text="Annual registrations more than DOUBLED almost overnight!"
            left={88}
            bottom={84}
            fontSize={38}
            startFrame={12}
            tone="red"
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={16}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={316}>
              <SafeKicker label="THE REGISTRATION ROCKET · 2018 TO JAN 2026" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 196 }}>
                <StagedMarkerLineChart
                  title="FROM 48K TO *ONE MILLION+* .AI DOMAINS"
                  subtitle="Active worldwide .ai registrations (thousands) across the ChatGPT + Google gccTLD inflection"
                  surface="cream"
                  framed={false}
                  width={1744}
                  height={670}
                  maxValue={1150}
                  series={[
                    {
                      name: "Active .ai Domains (K)",
                      isRed: true,
                      revealStartFrame: 4,
                      revealDurationFrames: 42,
                      points: [
                        { label: "2018", value: 48, displayValue: "48K" },
                        { label: "2022", value: 144, displayValue: "144K" },
                        { label: "2023", value: 354, displayValue: "354K" },
                        { label: "2024", value: 570, displayValue: "570K" },
                        { label: "Jan 2026", value: 1000, displayValue: "1,000K+" },
                      ],
                    },
                  ]}
                  calloutText="June 2023: Google adds .ai to global gccTLD!"
                  calloutFrame={36}
                  seed={316}
                />
              </div>
              <SourceBadge tag="REGISTRY SERIES" text="DomainNameWire / Identity Digital Milestones (2018–2026)" right={88} bottom={84} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={317}>
            <SafeKicker label="THE FISCAL FLIP · FROM ~5% TO OVER HALF" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 192,
                height: 620,
                display: "flex",
                alignItems: "stretch",
                gap: 40,
              }}
            >
              {/* Left: Unobstructed Giant Headline + 3-Milestone Growth Stack */}
              <div
                style={{
                  flex: 1.28,
                  backgroundColor: "rgba(253,253,251,0.97)",
                  border: `4px solid ${NBE_COLORS.red}`,
                  borderTop: `12px solid ${NBE_COLORS.red}`,
                  padding: "30px 36px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 22px 44px rgba(0,0,0,0.42)",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, letterSpacing: 1.8, color: NBE_COLORS.red }}>
                    WORLDWIDE ACTIVE .AI REGISTRY MILESTONE · JAN 2026
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 128, fontWeight: 700, color: NBE_COLORS.red, lineHeight: 0.92, letterSpacing: -2, marginTop: 10 }}>
                    1,000,000+ .AI
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 32, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 10 }}>
                    From a 5% footnote to over half of an island&apos;s government budget.
                  </div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <span style={{ width: 120, fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.ink }}>2022</span>
                    <div style={{ flex: 1, height: 18, backgroundColor: "rgba(17,17,17,0.10)" }}>
                      <div style={{ width: "14%", height: "100%", backgroundColor: NBE_COLORS.ink }} />
                    </div>
                    <span style={{ width: 140, textAlign: "right", fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 800, color: NBE_COLORS.ink }}>144K SITES</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <span style={{ width: 120, fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.ink }}>2024</span>
                    <div style={{ flex: 1, height: 18, backgroundColor: "rgba(17,17,17,0.10)" }}>
                      <div style={{ width: "57%", height: "100%", backgroundColor: NBE_COLORS.ink }} />
                    </div>
                    <span style={{ width: 140, textAlign: "right", fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 800, color: NBE_COLORS.ink }}>570K SITES</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <span style={{ width: 120, fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red }}>JAN 2026</span>
                    <div style={{ flex: 1, height: 22, backgroundColor: "rgba(17,17,17,0.10)" }}>
                      <div style={{ width: "100%", height: "100%", backgroundColor: NBE_COLORS.red }} />
                    </div>
                    <span style={{ width: 140, textAlign: "right", fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 800, color: NBE_COLORS.red }}>1,000K+</span>
                  </div>
                </div>
              </div>

              {/* Right: Clean Unobstructed Tollbooth Specimen Card */}
              <div
                style={{
                  flex: 0.72,
                  backgroundColor: NBE_COLORS.red,
                  border: "4px solid #FFFFFF",
                  padding: "28px 30px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "space-between",
                  textAlign: "center",
                  boxShadow: "0 22px 44px rgba(0,0,0,0.42)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, letterSpacing: 1.8, color: "#FFFFFF" }}>
                  SOVEREIGN DIGITAL GATE
                </div>
                <Img
                  src={staticFile("media/nbe/tollgate_booth_cutout.png")}
                  style={{
                    width: 390,
                    height: 360,
                    objectFit: "contain",
                    filter: "drop-shadow(0 22px 32px rgba(17,17,17,0.42))",
                  }}
                />
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 38, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.04 }}>
                  Annual signups more than DOUBLED overnight!
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              items={[
                { label: "PRE-2023 SHARE", value: "~5% OF REVENUE" },
                { label: "2025 ACTUAL SHARE", value: "40.0% ($85.4M)" },
                { label: "2027 BUDGET SHARE", value: "51.5% ($134.0M)", accent: true },
              ]}
              bottom={84}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep25/broll/broll_13_cash_fan.mp4"
          mode="fullbleed"
          kicker="WAIT — DID OTHER LUCKY ISLANDS WIN THIS BIG?"
          badgeText="NOT AUTOMATICALLY!"
          badgeSub="Alphabet luck only brings buyers to your door — rival islands signed very different contracts."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B4.startFrame + S4[4].startFrame} durationInFrames={S4[4].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={318}>
            <SafeKicker label="NEXT CHAPTER · THE GLOBAL DOMAIN LOTTERY" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 230, width: 1744, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 40 }}>
              <HeroMetricCard tag="ANGUILLA (.AI)" sub="Kept control + rev-share!" accent="light" width={510}>
                $85.4M/YR
              </HeroMetricCard>
              <HeroMetricCard tag="TUVALU (.TV)" sub="Capped for years at $5M!" accent="ink" width={500}>
                $5M → $10M
              </HeroMetricCard>
              <HeroMetricCard tag="CHAGOS (.IO)" sub="UK Foreign Office confirmed!" accent="light" width={510}>
                <RedPenWrap mode="circle" padY={12} startFrame={16}>$0</RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/ai_keycap_cutout.png"
              tag="UP NEXT · CH 04 GLOBAL MAP AUDIT"
              caption="Comparing .ai vs .tv vs .io vs .si proves contract structure — not alphabet luck — decides who keeps the jackpot."
              left={88}
              bottom={84}
              width={1160}
            />
            <SourceBadge tag="NEXT CHAPTER" text=".ai ($85.4M) vs .tv ($5M->$10M) vs .io ($0)" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[5].startFrame} durationInFrames={S4[5].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={319}>
            <SafeKicker label="THE CONTRACT DECIDES WHO GETS PAID" tone="ink" />
            <ForensicStamp
              topLabel="CHAPTER 04 · PEER AUDIT"
              text="LUCK ISN'T ENOUGH"
              subLabel="OPEN THE GLOBAL COUNTRY-CODE MAP"
              x={510}
              y={292}
              width={900}
              rotationDeg={-3.0}
              startFrame={10}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/coral_island_cutout.png"
              items={[
                { label: "TUVALU (.TV)", value: "FLAT-FEE CEILING" },
                { label: "BIOT (.IO)", value: "PRIVATIZED -> $0", accent: true },
                { label: "SLOVENIA (.SI)", value: "€10 COST RECOVERY" },
              ]}
              bottom={84}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
