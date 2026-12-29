import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicMapCanvas } from "../../../components/nbe/ForensicMapCanvas";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import {
  EditorialBarChart,
  MarkerFlowDiagram,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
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

const CH04 = getEp25Chapter("ch04");
const B1 = getBeat(CH04, "global_cctld_map"); // 0..418 (418f)
const B2 = getBeat(CH04, "tuvalu_tv_trap"); // 418..1373 (955f)
const B3 = getBeat(CH04, "biot_io_zero"); // 1373..2254 (881f)
const B4 = getBeat(CH04, "slovenia_pricing_contrast"); // 2254..2824 (570f)

const S1 = sliceSubShots(B1, 140); // [140, 139, 139]
const S2 = sliceSubShots(B2, 137); // [137, 137, 137, 136, 136, 136, 136]
const S3 = sliceSubShots(B3, 126); // [126, 126, 126, 126, 126, 126, 125]
const S4 = sliceSubShots(B4, 144); // [143, 143, 142, 142]

/**
 * 6 unique daylight B-roll shots, 0 within-chapter repeats, 0 overlap with Ch03 or Ch05:
 * S1[0](140, broll_04_sandbar_aerial) + S2[0](137, broll_05_beach_waves)
 * + S2[4](136, broll_16_highway_aerial) + S3[0](126, broll_02_palm_beach)
 * + S3[4](126, broll_07_macbook_typing) + S4[0](143, broll_14_cash_counting)
 * = 808f (28.6% of 2824f).
 */
export const brollDurationFrames = 808;

export const Ep25Ch04DomainLottery: React.FC = () => {
  const sfxCues = buildBeatSfx(CH04.beats, [
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH04.voSrc}
        bgmSrc={CH04.bgmSrc}
        bgmMode="master"
        totalFrames={CH04.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH04.beats)}
        silenceDips={[{ startFrame: B3.startFrame - 14, endFrame: B3.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: global_cctld_map (0..418) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep25/broll/broll_04_sandbar_aerial.mp4"
          mode="fullbleed"
          kicker="CHAPTER 04 · WHY RIVAL ISLAND DOMAINS MISSED THE JACKPOT"
          badgeText="CONTRACT > ALPHABET LUCK"
          badgeSub="Catchy two-letter codes only bring buyers to your shore — contract structure decides who gets paid."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/tollgate_booth_cutout.png"
            label="4 PEER AUDIT"
            sublabel=".ai vs .tv vs .io vs .si"
            position="top-right"
            stickerSize={196}
            startFrame={8}
            durationFrames={120}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={16}>
          <ForensicMapCanvas
            eyebrow="GLOBAL COUNTRY-CODE AUDIT · FOUR REAL-WORLD OUTCOMES"
            title="FOUR CATCHY TWO-LETTER CODES · WILDLY DIFFERENT PAYOUTS"
            surface="cream"
            center={[12, 10]}
            scale={325}
            pins={[
              { name: "ANGUILLA (.AI)", lon: -63.07, lat: 18.22, tag: "$85.4M (2025) · REV SHARE", isRed: true, labelSide: "left", revealFrame: 4 },
              { name: "SLOVENIA (.SI)", lon: 14.99, lat: 46.15, tag: "€10/YR COST-RECOVERY", labelSide: "top", revealFrame: 14 },
              { name: "BIOT / CHAGOS (.IO)", lon: 72.4, lat: -7.3, tag: "$0 TO GOV · PRIVATIZED 1997", isRed: true, labelSide: "bottom", revealFrame: 22 },
              { name: "TUVALU (.TV)", lon: 179.2, lat: -8.5, tag: "$5M CAP -> ~$10M (12% REV)", labelSide: "left", revealFrame: 30 },
            ]}
            arcs={[
              { from: [-122.4, 37.7], to: [-63.07, 18.22], label: "$160 .ai Toll", startFrame: 8, durationFrames: 26 },
              { from: [-122.4, 37.7], to: [72.4, -7.3], label: "$0 Royalty", startFrame: 22, durationFrames: 26 },
            ]}
          >
            <SourceBadge tag="GLOBAL MAP" text="Anguilla (.ai) vs Tuvalu (.tv) vs BIOT (.io) vs Slovenia (.si)" right={88} bottom={84} />
          </ForensicMapCanvas>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={401}>
            <SafeKicker label="THE THREE-WAY RULEBOOK · WHO KEEPS THE WINDALL?" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 204 }}>
              <EditorialBarChart
                title="ANNUAL *GOVERNMENT* DOMAIN RECEIPTS (USD)"
                subtitle="Verified annual treasury inflows across four tech-famous country-code domains"
                rows={[
                  { label: "Anguilla (.ai) — Sovereign Rev-Share (~90% est.)", value: 85.4, displayValue: "$85.4M (2025)", isRed: true, note: "Budgeted $134M in 2027" },
                  { label: "Tuvalu (.tv) — GoDaddy Tender (2021+)", value: 10.0, displayValue: "~$10.0M / yr", note: "11.9% of gov rev" },
                  { label: "Tuvalu (.tv) — Legacy VeriSign Cap (2011–2021)", value: 5.0, displayValue: "$5.0M cap", note: "Missed Twitch boom" },
                  { label: "BIOT / Chagos (.io) — UK Foreign Office Confirmed", value: 0.4, displayValue: "$0 / yr", note: "100% privatized 1997" },
                ]}
                surface="ink"
                framed={false}
                width={1744}
                height={660}
                startFrame={2}
                rowStaggerFrames={10}
                barDurationFrames={18}
                seed={401}
              />
            </div>
            <SourceBadge tag="PRIMARY ARCHIVES" text="MoF Anguilla · Tuvalu Budget · UK Parliament Written Answers" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: tuvalu_tv_trap (418..1373) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep25/broll/broll_05_beach_waves.mp4"
          mode="fullbleed"
          kicker="CASE STUDY 1 · TUVALU (.TV) IN THE SOUTH PACIFIC"
          badgeText="THE FLAT-FEE CEILING"
          badgeSub="Tuvalu leased .tv on fixed flat-fee deals ($2M, later $5M/yr) right before Twitch & streaming exploded."
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="TUVALU .TV PAYOUT CAP"
            unitLabel="ANNUAL FEE TO ISLAND"
            bars={[
              { label: "VeriSign Deal 1", value: 2, displayValue: "$2M / yr" },
              { label: "VeriSign Deal 2 (Twitch Era)", value: 5, displayValue: "$5M CAP", isRed: true },
              { label: "GoDaddy Competitive Tender", value: 10, displayValue: "~$10M / yr" },
            ]}
            position="top-right"
            tone="paper"
            startFrame={8}
            durationFrames={118}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={402}>
            <SafeKicker label="TUVALU .TV · FLAT CEILING vs UNLIMITED UPSIDE" tone="ink" />
            <ComparisonScaleBoard
              leftEyebrow="VERISIGN FLAT-FEE LEASE (2011–2021)"
              leftValue={5}
              leftPrefix="$ "
              leftSuffix="M CAP"
              leftSub="Even as Twitch and global streaming exploded across .tv, Tuvalu's check stayed frozen at $5M/yr!"
              unitCount={4}
              unitShape="coin"
              rightEyebrow="GODADDY COMPETITIVE TENDER (2021+)"
              rightStat="~$10M / YR"
              rightSub="Competitive bidding doubled Tuvalu's payout (~11.9% of 2024 gov rev) — still a fraction of Anguilla!"
              rightCutoutSrc="media/nbe/coral_island_cutout.png"
              startFrame={0}
              slamFrame={14}
              x={88}
              y={192}
              width={1744}
              height={730}
            />
            <SourceBadge tag="TUVALU BUDGET" text="VeriSign Flat Leases ($2M/$5M) -> GoDaddy Tender (A$11.2M / 11.9%)" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={403}>
            <SafeKicker label="THE STREAMING BOOM TUVALU COULDN'T CAPTURE" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 238, width: 1744, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 40 }}>
              <SplitFlapCounterNBE
                label="TUVALU'S LOCKED PAYOUT DURING TWITCH BOOM"
                fromValue="STREAMING BOOM"
                toValue="$5M CEILING"
                flipFrame={12}
                flipDuration={16}
                tone="ink"
                width={840}
                fontSize={84}
              />
              <HeroMetricCard tag="CONTRACT LESSON #1" sub="Never trade percentage upside for a flat check!" accent="light" width={510}>
                CAPPED
              </HeroMetricCard>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/tollgate_booth_cutout.png"
              items={[
                { label: "TUVALU FLAT CAP", value: "$2M -> $5M / YR" },
                { label: "TUVALU POST-TENDER", value: "~$10M (11.9% REV)" },
                { label: "ANGUILLA REV-SHARE", value: "$85.4M (8.5x MORE!)", accent: true },
              ]}
              bottom={84}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={404}>
            <SafeKicker label="TUVALU vs ANGUILLA · BUDGET IMPACT" tone="red" />
            <ThermalReceipt
              header="TUVALU .TV CONTRACT AUDIT"
              subHeader="SOUTH PACIFIC · POPULATION ~11,000"
              items={[
                { label: "VeriSign Era Lease (Early)", price: "$2.0M / YR", sublabel: "Fixed flat fee" },
                { label: "VeriSign Era Lease (2011+)", price: "$5.0M / YR", sublabel: "Capped during Twitch surge" },
                { label: "GoDaddy Tender (2022+)", price: "~$10.0M / YR", sublabel: "2024: A$11.2M = ~11.9% rev" },
                { label: "Compare: Anguilla .ai (2025)", price: "$85.4M / YR", sublabel: "40.0% -> 51.5% in 2027" },
              ]}
              footer="PERCENTAGE REV-SHARE BEAT FLAT LEASES BY 8.5X"
              circleIndex={3}
              circleStartFrame={20}
              x={110}
              y={192}
              width={650}
              printStartFrame={0}
              framesPerLine={6}
            />
            <div style={{ position: "absolute", left: 826, top: 214, width: 980 }}>
              <HeroMetricCard tag="TUVALU vs ANGUILLA" sub="Same lucky alphabet — 8.5x bigger payout!" accent="red" width={510}>
                <RedPenWrap mode="underline" padY={10} color="#FFFFFF" startFrame={16}>8.5x GAP</RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/coral_island_cutout.png"
              tag="WHY CONTRACT DESIGN WON"
              caption="Tuvalu helped fund 12% of its budget after re-tendering — Anguilla funded over half by keeping sovereign percentage upside."
              right={88}
              bottom={166}
              width={920}
            />
            <SourceBadge tag="PACIFIC COMPARISON" text="Tuvalu 2024 Budget (11.9%) vs Anguilla 2025 (40.0%)" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep25/broll/broll_16_highway_aerial.mp4"
          mode="fullbleed"
          kicker="NOW CHECK THE DEVELOPER FAVORITE · .IO"
          brightness={1.06}
        >
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={540}
            y={240}
            width={840}
            height={340}
            label="$50 WHOLESALE -> $0 TO TERRITORY"
            startFrame={10}
            durationFrames={112}
            seed={405}
          />
          <ContrastPenTag
            text="Used by coding apps everywhere — pays its territory ZERO!"
            left={88}
            bottom={84}
            fontSize={38}
            startFrame={14}
            tone="red"
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={406}>
            <SafeKicker label="THE .TV LESSON IN ONE DIAGRAM" tone="red" />
            <MarkerFlowDiagram
              title="FLAT LEASE *CAP* vs PERCENTAGE *REV-SHARE*"
              subtitle="Why Tuvalu left tens of millions on the table while Anguilla rode the wave"
              layout="horizontal"
              nodes={[
                { id: "t1", label: "TWITCH BOOM", sub: "Global .tv demand" },
                { id: "t2", label: "FLAT $5M CAP", sub: "Operator keeps surge", isRed: true },
                { id: "a1", label: "AI BOOM", sub: "1M+ .ai sites" },
                { id: "a2", label: "~90% SHARE", sub: "Island rides wave", isRed: true },
              ]}
              edges={[
                { from: "t1", to: "t2", label: "Capped Ceiling" },
                { from: "a1", to: "a2", label: "Uncapped Upside", isRed: true },
              ]}
              x={88}
              y={212}
              width={1744}
              height={540}
              startFrame={4}
              seed={406}
            />
            <SourceBadge tag="CONTRACT ECONOMICS" text="Fixed Flat-Fee Lease vs Sovereign Percentage Revenue Share" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={407}>
            <SafeKicker label="NEXT CASE STUDY · THE $0 .IO STORY" tone="red" />
            <ForensicStamp
              topLabel="CASE STUDY 2 · CHAGOS (.IO)"
              text="$0 ROYALTIES"
              subLabel="PRIVATIZED 1997 · SOLD FOR ~$70 MILLION"
              x={510}
              y={292}
              width={900}
              rotationDeg={-3.5}
              startFrame={10}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/ai_keycap_cutout.png"
              items={[
                { label: "ISO TERRITORY", value: "BRITISH INDIAN OCEAN TERR." },
                { label: "PRIVATE SALE (2017)", value: "~$70 MILLION" },
                { label: "PUBLIC ROYALTIES", value: "$0 CONFIRMED", accent: true },
              ]}
              bottom={84}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: biot_io_zero (1373..2254) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep25/broll/broll_02_palm_beach.mp4"
          mode="fullbleed"
          kicker="CASE STUDY 2 · BRITISH INDIAN OCEAN TERRITORY (.IO)"
          badgeText="CHAGOS ARCHIPELAGO · .IO"
          badgeSub="Every developer knows .io for Input/Output — yet geographically it belongs to the Chagos Islands."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/coral_island_cutout.png"
            label=".IO = CHAGOS"
            sublabel="$0 paid to gov!"
            position="top-right"
            stickerSize={196}
            startFrame={8}
            durationFrames={106}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={16}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={408}>
              <SafeKicker label="OFFICIAL UK PARLIAMENT RECORD · ZERO ROYALTIES" tone="red" />
              <EvidenceHighlightCard
                sourceHeader="UK FOREIGN & COMMONWEALTH OFFICE · WRITTEN ANSWER ON .IO"
                filingMeta="INTERNET COMPUTER BUREAU (1997) -> AFILIAS / IDENTITY DIGITAL (~$70M)"
                excerptLines={[
                  {
                    text: "A private British firm took over .io registry operations in 1997 and later sold for roughly $70 million in 2017.",
                    highlightPhrase: "sold for roughly $70 million",
                    highlightColor: "red",
                    highlightFrame: 6,
                  },
                  {
                    text: "The UK Foreign Office explicitly confirmed that zero .io royalties reach the UK government or local BIOT administration.",
                    highlightPhrase: "zero .io royalties reach the UK government",
                    highlightColor: "red",
                    highlightFrame: 18,
                  },
                ]}
                marginNote="Privatized away permanently in 1997!"
                x={140}
                y={202}
                width={1460}
                startFrame={-8}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/tollgate_booth_cutout.png"
                items={[
                  { label: "1997 PRIVATIZATION", value: "ICB (PRIVATE UK FIRM)" },
                  { label: "2017 ACQUISITION", value: "~$70 MILLION" },
                  { label: "TERRITORY SHARE", value: "$0.00 (0%)", accent: true },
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
          <MotionHold seed={409}>
            <SafeKicker label="PRIVATIZATION vs SOVEREIGN OWNERSHIP" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 196, width: 1744, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 40 }}>
              <SplitFlapCounterNBE
                label="ROYALTIES PAID TO BIOT GOVERNMENT FROM .IO"
                fromValue="$50 WHOLESALE"
                toValue="$0 TO ISLAND"
                flipFrame={-4}
                flipDuration={10}
                tone="ink"
                width={840}
                fontSize={86}
              />
              <HeroMetricCard tag="PRIVATE EXIT VALUE" sub="Captured strictly by private owners!" accent="light" width={510}>
                ~$70M EXIT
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
                UK FOREIGN OFFICE CONFIRMATION · PRIVATE WINDFALL vs PUBLIC ZERO
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 14 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  <span style={{ width: 320, fontFamily: NBE_FONTS.body, fontSize: 18, fontWeight: 700, color: NBE_COLORS.ink }}>Anguilla (.ai Sovereign 2025)</span>
                  <div style={{ flex: 1, height: 18, backgroundColor: "rgba(17,17,17,0.10)" }}>
                    <div style={{ width: "100%", height: "100%", backgroundColor: NBE_COLORS.red }} />
                  </div>
                  <span style={{ width: 190, textAlign: "right", fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 800, color: NBE_COLORS.red }}>$85.4M / YR</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  <span style={{ width: 320, fontFamily: NBE_FONTS.body, fontSize: 18, fontWeight: 700, color: NBE_COLORS.ink }}>Private .io Sale (2017 Exit)</span>
                  <div style={{ flex: 1, height: 18, backgroundColor: "rgba(17,17,17,0.10)" }}>
                    <div style={{ width: "82%", height: "100%", backgroundColor: NBE_COLORS.ink }} />
                  </div>
                  <span style={{ width: 190, textAlign: "right", fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 800, color: NBE_COLORS.ink }}>~$70M PRIVATE</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  <span style={{ width: 320, fontFamily: NBE_FONTS.body, fontSize: 18, fontWeight: 700, color: NBE_COLORS.ink }}>BIOT Gov .io Royalties</span>
                  <div style={{ flex: 1, height: 18, backgroundColor: "rgba(17,17,17,0.10)" }}>
                    <div style={{ width: "2%", height: "100%", backgroundColor: NBE_COLORS.red }} />
                  </div>
                  <span style={{ width: 190, textAlign: "right", fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 800, color: NBE_COLORS.red }}>$0.00 (0%)</span>
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/ai_keycap_cutout.png"
              items={[
                { label: ".IO WHOLESALE", value: "~$50 / YEAR" },
                { label: "GOV ROYALTY RATE", value: "0.0%", accent: true },
                { label: "SOVEREIGNTY RISK", value: "MAY 2025 TREATY", accent: true },
              ]}
              bottom={84}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <ForensicMapCanvas
          eyebrow="SOVEREIGNTY RISK · UK–MAURITIUS CHAGOS TREATY (MAY 2025)"
          title="IF ISO RETIRES 'IO' -> ICANN COULD TRIGGER A PHASE-OUT CLOCK"
          surface="ink"
          center={[62, -10]}
          scale={780}
          pins={[
            { name: "MAURITIUS", lon: 57.55, lat: -20.34, tag: "SOVEREIGNTY TRANSFER TREATY", labelSide: "left", revealFrame: 4 },
            { name: "CHAGOS / BIOT (.IO)", lon: 72.4, lat: -7.3, tag: "ISO CODE RETIREMENT RISK", isRed: true, labelSide: "right", revealFrame: 14 },
          ]}
          arcs={[
            { from: [57.55, -20.34], to: [72.4, -7.3], label: "May 2025 Treaty", startFrame: 10, durationFrames: 28 },
          ]}
        >
          <SourceBadge tag="ICANN POLICY" text="ISO 3166 Code Retirement Rules · May 2025 UK–Mauritius Treaty" right={88} bottom={84} dark />
        </ForensicMapCanvas>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep25/broll/broll_07_macbook_typing.mp4"
          mode="fullbleed"
          kicker="FOUNDER RISK ON .IO · SOVEREIGNTY DEBATE"
          badgeText="ICANN PHASE-OUT RISK"
          badgeSub="If the territory's ISO country code gets retired after treaty handover, ICANN policy can trigger a phase-out clock."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={410}>
            <SafeKicker label="THE .IO DOUBLE TRAP · ZERO PUBLIC REVENUE + ISO RISK" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="BRITISH INDIAN OCEAN TERR. (.IO)"
              leftValue={0}
              leftPrefix="$ "
              leftSuffix=" PUBLIC CASH"
              leftSub="Privatized in 1997 -> $0 public royalties PLUS ongoing ISO retirement uncertainty for startups"
              unitCount={2}
              unitShape="box"
              rightEyebrow="ANGUILLA (.AI) SOVEREIGNTY"
              rightStat="STABLE + 90%"
              rightSub="Remains a stable British Overseas Territory with sovereign control & percentage revenue share!"
              rightCutoutSrc="media/nbe/coral_island_cutout.png"
              startFrame={0}
              slamFrame={14}
              x={88}
              y={192}
              width={1744}
              height={730}
            />
            <SourceBadge tag="STABILITY AUDIT" text="Sovereign Retention vs Private Registry Transfer" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={411}>
            <SafeKicker label="CASE STUDY 3 · SLOVENIA (.SI) COST RECOVERY" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 238, width: 1744, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 40 }}>
              <SplitFlapCounterNBE
                label="SLOVENIA ARNES PUBLIC REGISTRY FEE (.SI)"
                fromValue="TECH SPIKES"
                toValue="€10 / YEAR"
                flipFrame={12}
                flipDuration={16}
                tone="ink"
                width={820}
                fontSize={88}
              />
              <HeroMetricCard tag="POLICY CHOICE" sub="Flat cost-recovery = zero treasury windfall!" accent="light" width={510}>
                €10 FLAT
              </HeroMetricCard>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/ai_keycap_cutout.png"
              items={[
                { label: "OPERATOR", value: "ARNES (PUBLIC ACADEMIC)" },
                { label: "ANNUAL WHOLESALE", value: "€10 COST-RECOVERY" },
                { label: "TREASURY WINDFALL", value: "$0 BUDGET SURPLUS", accent: true },
              ]}
              bottom={84}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: slovenia_pricing_contrast (2254..2824) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep25/broll/broll_14_cash_counting.mp4"
          mode="fullbleed"
          kicker="CASE STUDY 3 · SLOVENIA (.SI) vs ANGUILLA (.AI)"
          badgeText="€10 COST RECOVERY vs $160 TOLL"
          badgeSub="Slovenia's public institute charges €10/yr at cost — Anguilla priced boldly upfront and kept sovereign control."
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="WHOLESALE PRICING POWER"
            unitLabel="REGISTRY STRATEGY"
            bars={[
              { label: "Slovenia (.si · 1 Yr)", value: 11, displayValue: "€10 (~$11)" },
              { label: "BIOT (.io -> Gov Share)", value: 1, displayValue: "$0 to gov" },
              { label: "Anguilla (.ai · 2-Yr Min)", value: 160, displayValue: "$160 MIN!", isRed: true },
            ]}
            position="top-right"
            tone="ink"
            startFrame={8}
            durationFrames={124}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={16}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={412}>
              <SafeKicker label="THE THREE-PILLAR WINNING FORMULA · ANGUILLA" tone="red" />
              <MarkerFlowDiagram
                title="HOW ANGUILLA *CRUSHED* EVERY RIVAL"
                subtitle="Three deliberate policy choices that turned lucky letters into 51.5% of a national budget"
                layout="horizontal"
                nodes={[
                  { id: "w1", label: "SOVEREIGNTY", sub: "Never sold like .io", isRed: true },
                  { id: "w2", label: "BOLD PRICING", sub: "$160 2-yr vs €10 .si", isRed: true },
                  { id: "w3", label: "NO FLAT CAP", sub: "Beat Tuvalu's $5M cap", isRed: true },
                ]}
                edges={[
                  { from: "w1", to: "w2", label: "Own the Gate" },
                  { from: "w2", to: "w3", label: "Scale Revenue", isRed: true },
                ]}
                x={88}
                y={184}
                width={1744}
                height={460}
                startFrame={-36}
                seed={412}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/tollgate_booth_cutout.png"
                items={[
                  { label: "ANGUILLA (.AI)", value: "$85.4M (51.5% IN '27)", accent: true },
                  { label: "TUVALU (.TV)", value: "~$10M (11.9% REV)" },
                  { label: "BIOT (.IO) / SLOVENIA (.SI)", value: "$0 / €10 COST" },
                ]}
                bottom={84}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={413}>
            <SafeKicker label="THE SCOREBOARD · FOUR ISLANDS & NATIONS" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 204 }}>
              <EditorialBarChart
                title="CONTRACT STRUCTURE *DECIDES EVERYTHING*"
                subtitle="Government budget share funded by national domain suffix (latest official records)"
                rows={[
                  { label: "Anguilla (.ai) — 2027 Budgeted Share", value: 51.5, displayValue: "51.5% ($134M)", isRed: true, note: "Sovereign rev-share" },
                  { label: "Tuvalu (.tv) — 2024 Post-Tender Share", value: 11.9, displayValue: "11.9% (~$10M)", note: "After exiting $5M cap" },
                  { label: "Slovenia (.si) — Cost-Recovery Registry", value: 0.4, displayValue: "~0% (€10/yr)" },
                  { label: "BIOT / Chagos (.io) — 1997 Privatization", value: 0.4, displayValue: "0.0% ($0)" },
                ]}
                surface="ink"
                framed={false}
                width={1744}
                height={650}
                startFrame={2}
                rowStaggerFrames={10}
                barDurationFrames={18}
                seed={413}
              />
            </div>
            <SourceBadge tag="PEER VERDICT" text="ECCB 2026 · Tuvalu 2024 · ARNES · UK Foreign Office" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={414}>
            <SafeKicker label="NEXT CHAPTER · TURNING TWO LETTERS INTO REAL CONCRETE" tone="ink" />
            <ForensicStamp
              topLabel="CHAPTER 05 · PHYSICAL UPGRADE"
              text="PIXELS -> RUNWAYS"
              subLabel="7X CAPITAL SPENDING JUMP · 7,000-FT AIRPORT"
              x={510}
              y={292}
              width={900}
              rotationDeg={-3.2}
              startFrame={10}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/coral_island_cutout.png"
              items={[
                { label: "JAN 2025 MIGRATION", value: "GLOBAL DNS BACKBONE" },
                { label: "CAPITAL SPEND", value: ">7X JUMP SINCE 2023", accent: true },
                { label: "AIRPORT RUNWAY", value: "5,358 -> 7,000 FT", accent: true },
              ]}
              bottom={84}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
