import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ForensicStamp, RiskAuditCard } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MultiAngleShotDirector } from "../../../components/nbe/MultiAngleShotDirector";
import { PhotoCutout } from "../../../components/nbe/PhotoCutout";
import { PrimeTollDiorama } from "../../../components/nbe/PrimeTollDiorama";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  buildBeatSfx,
  getBeat,
  getEp04Chapter,
  sliceSubShots,
} from "./chapterHelpers";

const CH07 = getEp04Chapter("ch07");
const B1 = getBeat(CH07, "verdict_recap");
const B2 = getBeat(CH07, "three_risks");
const B3 = getBeat(CH07, "next_ep05_tease");

const S1 = sliceSubShots(B1, 145);
const S2 = sliceSubShots(B2, 145);
const S3 = sliceSubShots(B3, 145);

/** Exact sum of fullbleed & split B-roll <Sequence> durations in ch07 (B1: 114+81+126+123=444, B2: 95+106+104=305, B3: 126+105+85=316). */
export const brollDurationFrames = 1065;

/**
 * EP04 Chapter 7 — The Auditor's Verdict, 3 Risks & EP05 Ticketmaster Tease (2291f / 76.37s).
 * Beats: verdict_recap, three_risks, next_ep05_tease.
 */
export const Ep04Ch07Verdict: React.FC = () => {
  const sfxCues = buildBeatSfx(CH07.beats, [
    { frame: 12, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.36, durationFrames: 18 },
    { frame: B1.startFrame + S1[1].startFrame + 8, src: "audio/sfx/sfx_paper_slide.wav", volume: 0.32, durationFrames: 18 },
    { frame: B1.startFrame + S1[3].startFrame + 10, src: "audio/sfx/sfx_card_slap.wav", volume: 0.36, durationFrames: 18 },
    { frame: B1.startFrame + S1[5].startFrame + 10, src: "audio/sfx/seismic_impact.wav", volume: 0.4, durationFrames: 28 },
    { frame: B1.startFrame + S1[7].startFrame + 12, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.38, durationFrames: 22 },
    { frame: B2.startFrame + S2[0].startFrame + 8, src: "audio/sfx/sub_drop.wav", volume: 0.38, durationFrames: 26 },
    { frame: B2.startFrame + S2[2].startFrame + 10, src: "audio/sfx/paper_snap.wav", volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[4].startFrame + 12, src: "audio/sfx/sfx_card_slap.wav", volume: 0.36, durationFrames: 18 },
    { frame: B2.startFrame + S2[6].startFrame + 12, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.36, durationFrames: 18 },
    { frame: B3.startFrame + S3[0].startFrame + 12, src: "audio/sfx/cinema_riser.wav", volume: 0.28, durationFrames: 42 },
    { frame: B3.startFrame + S3[2].startFrame + 10, src: "audio/sfx/seismic_impact.wav", volume: 0.4, durationFrames: 28 },
    { frame: B3.startFrame + S3[3].startFrame + 8, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.4, durationFrames: 22 },
    { frame: B3.startFrame + S3[4].startFrame + 10, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.34, durationFrames: 42 },
    { frame: B3.startFrame + S3[5].startFrame + 12, src: "audio/sfx/sfx_cha_ching.wav", volume: 0.26, durationFrames: 26 },
    { frame: B3.startFrame + S3[6].startFrame + 14, src: "audio/sfx/chapter_sting.wav", volume: 0.34, durationFrames: 46 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH07.voSrc}
        bgmSrc={CH07.bgmSrc}
        totalFrames={CH07.durationFrames}
        bgmIntroVol={0.22}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.22}
        silenceDips={[
          { startFrame: 378, endFrame: 396, fadeFrames: 5 }, // Before "$78.5B annualized ads"
          { startFrame: 648, endFrame: 666, fadeFrames: 5 }, // Before "$45.6B AWS profit"
          { startFrame: B2.startFrame + 474, endFrame: B2.startFrame + 492, fadeFrames: 5 }, // Before "$215B CapEx"
          { startFrame: B3.startFrame + 250, endFrame: B3.startFrame + 268, fadeFrames: 5 }, // Before "$280M DOJ settlement"
          { startFrame: B3.startFrame + 474, endFrame: B3.startFrame + 492, fadeFrames: 5 }, // Before "$135 checkout"
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: verdict_recap (830f) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep04/broll/broll_01_porch_box.mp4"
          mode="fullbleed"
          kicker="CHAPTER 07  ·  THE VERDICT"
          startFrom={0}
          brightness={1.22}
          contrast={1.08}
          saturate={1.06}
          badgeText="FULL X-RAY"
          badgeSub="Free shipping finally clicks into focus."
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <PrimeTollDiorama
          mode="box_toll"
          title="One Free Box. Four Profit Engines."
          subtitle="AMZN FY2025 10-K & Q3 2026 10-Q"
          startFrame={0}
          sweepDurationFrames={S1[1].durationFrames}
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep04/broll/broll_02_delivery_van.mp4"
          mode="split"
          side="left"
          kicker="PILLAR 01  ·  THE BAIT"
          markerNote="Gets you inside the mall."
          startFrom={5}
          brightness={1.08}
          contrast={1.06}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 72, right: 64, top: 205 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.6, color: NBE_COLORS.red }}>
                FY2025 SHIPPING COSTS
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 132, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.94, marginTop: 18 }}>
                $102.7B
              </div>
              <div style={{ fontFamily: NBE_FONTS.body, fontSize: 28, color: NBE_COLORS.inkSoft, marginTop: 22, lineHeight: 1.4 }}>
                Spent moving boxes so millions of shoppers never open another app.
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S1[3].durationFrames} entry="whip-left" fromScale={1.0} toScale={1.045}>
            <div style={{ position: "absolute", left: 88, top: 215, maxWidth: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 21, fontWeight: 700, letterSpacing: 2.8, color: NBE_COLORS.red }}>
                STEP 2  ·  THE LOCK-IN
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 102, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.98, marginTop: 24 }}>
                Once shoppers{" "}
                <RedPenWrap mode="circle" startFrame={10} durationFrames={12} color={NBE_COLORS.red} strokeWidth={8} padX={24} padY={8}>
                  never leave
                </RedPenWrap>
                , sellers pay tolls.
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 24, color: NBE_COLORS.barGrey, marginTop: 36 }}>
                FY25 3P SELLER SERVICES: $172.16B
              </div>
            </div>
            <PhotoCutout
              src="media/ep04/prime_box_cutout.png"
              x={1240}
              y={210}
              width={500}
              startFrame={6}
              rotationDeg={-5}
              stickerBorderPx={10}
            />
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep04/broll/broll_01_porch_box.mp4"
          mode="split"
          side="right"
          kicker="PILLAR 02  ·  AD TOLLBOOTH"
          markerNote="Top row costs extra."
          startFrom={70}
          brightness={1.22}
          contrast={1.08}
          saturate={1.06}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 72, right: 64, top: 155 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.6, color: NBE_COLORS.red }}>
                Q3-26 ANNUALIZED RUN-RATE
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 124, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.94, marginTop: 14 }}>
                $78.5B
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, color: NBE_COLORS.muted, marginTop: 12 }}>
                $19.637B Q3-26 × 4  ·  FY25: $68.64B
              </div>
            </div>
            <PhotoCutout
              src="media/ep04/ad_megaphone_cutout.png"
              x={210}
              y={470}
              width={480}
              startFrame={8}
              rotationDeg={-3}
              stickerBorderPx={9}
            />
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <MultiAngleShotDirector durationFrames={S1[5].durationFrames} entry="punch-zoom" fromScale={1.0} toScale={1.045}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 210, textAlign: "center" }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3, color: "rgba(255,255,255,0.92)" }}>
                PILLAR 03  ·  Q3-26 AP − INVENTORY
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 202, fontWeight: 800, color: "#FFFFFF", letterSpacing: -5, lineHeight: 0.94, marginTop: 18 }}>
                $116.1B
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 66, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 22, transform: "rotate(-1.5deg)" }}>
                Interest-free supplier float.
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[6].startFrame} durationInFrames={S1[6].durationFrames}>
        <SplitFootageDesk
          src="media/ep04/broll/broll_10_server_rack.mp4"
          mode="fullbleed"
          kicker="PILLAR 04  ·  AWS CLOUD RENT"
          startFrom={45}
          brightness={1.25}
          contrast={1.1}
          saturate={1.08}
          badgeText="$45.6B AWS"
          badgeSub="Bankrolls the AI infrastructure spree."
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[7].startFrame} durationInFrames={S1[7].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S1[7].durationFrames} entry="drop-up" fromScale={1.0} toScale={1.03}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 140 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 21, fontWeight: 700, letterSpacing: 2.8, color: NBE_COLORS.red }}>
                EPISODE 04  ·  COMPLETE FORENSIC X-RAY
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 62, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 12 }}>
                How &ldquo;Free Shipping&rdquo; prints $80B in Operating Profit
              </div>
              <div style={{ display: "flex", alignItems: "stretch", gap: 22, marginTop: 58 }}>
                {[
                  { tag: "01 · BAIT", num: "$102.7B", sub: "FY25 Shipping Cost", bg: NBE_COLORS.receipt, fg: NBE_COLORS.ink, border: NBE_COLORS.ink },
                  { tag: "02 · ANN. ADS", num: "$78.5B", sub: "Q3-26 Ad Run-Rate", bg: NBE_COLORS.red, fg: "#FFFFFF", border: NBE_COLORS.ink },
                  { tag: "03 · FLOAT", num: "$116.1B", sub: "Q3-26 AP − Inv Float", bg: NBE_COLORS.ink, fg: "#FFFFFF", border: NBE_COLORS.ink },
                  { tag: "04 · AWS", num: "$45.6B", sub: "FY25 OpInc (57%)", bg: NBE_COLORS.receipt, fg: NBE_COLORS.red, border: NBE_COLORS.red },
                ].map((c, idx) => (
                  <React.Fragment key={c.tag}>
                    <div style={{ flex: 1, backgroundColor: c.bg, border: `4px solid ${c.border}`, padding: "40px 26px", boxShadow: "0 20px 40px rgba(17,17,17,0.12)" }}>
                      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 700, letterSpacing: 1.8, opacity: 0.85, color: c.fg }}>
                        {c.tag}
                      </div>
                      <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 68, fontWeight: 800, color: c.fg, marginTop: 16, lineHeight: 0.98 }}>
                        {c.num}
                      </div>
                      <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: c.fg, opacity: 0.88, marginTop: 14 }}>
                        {c.sub}
                      </div>
                    </div>
                    {idx < 3 && (
                      <div style={{ display: "flex", alignItems: "center", fontFamily: NBE_FONTS.mono, fontSize: 42, fontWeight: 700, color: NBE_COLORS.red }}>
                        →
                      </div>
                    )}
                  </React.Fragment>
                ))}
              </div>
              <div style={{ marginTop: 48, fontFamily: NBE_FONTS.mono, fontSize: 16, color: NBE_COLORS.muted, borderTop: `2px solid ${NBE_COLORS.rule}`, paddingTop: 16 }}>
                SOURCES: AMZN FY2025 Form 10-K &amp; Q3 2026 Form 10-Q. Operating Income ($79.975B FY25) excludes $68.359B 9M26 non-op gains.
              </div>
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: three_risks (724f) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <MultiAngleShotDirector durationFrames={S2[0].durationFrames} entry="punch-zoom" fromScale={1.0} toScale={1.045}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 225, textAlign: "center" }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3.2, color: "rgba(255,255,255,0.9)" }}>
                ITEM 1A RISK FACTORS &amp; BALANCE SHEET
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 132, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.96, marginTop: 22 }}>
                WHAT BREAKS THIS MACHINE?
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 66, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 28, transform: "rotate(-1.4deg)" }}>
                Three real pressure points.
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep04/broll/broll_02_delivery_van.mp4"
          mode="split"
          side="left"
          kicker="RISK 01  ·  MERCHANT EXHAUSTION"
          markerNote="Walmart wants sellers too."
          startFrom={90}
          brightness={1.08}
          contrast={1.06}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 72, right: 64, top: 195 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.6, color: NBE_COLORS.red }}>
                PUSH FEES TOO FAR...
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 74, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.0, marginTop: 22 }}>
                Sellers raise prices or migrate to Walmart&apos;s marketplace.
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, color: NBE_COLORS.muted, marginTop: 26 }}>
                WMT FY26 10-K REV: $713.16B (nearly tied with AMZN)
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S2[2].durationFrames} entry="whip-right" fromScale={1.0} toScale={1.03}>
            <RiskAuditCard
              index="01 / 03"
              tag="ITEM 1A  ·  MARKETPLACE"
              title="Merchant Exhaustion & Rival Scale"
              metric="96.6%"
              explanation="In Q3 2026, 3P seller fees + ads hit $66.13B — 96.6% of Online Stores ($68.47B). Push ad load too hard and brands shift spend toward Walmart ($713.2B revenue)."
              x={380}
              y={170}
              width={1160}
              startFrame={4}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep04/broll/broll_05_warehouse_aisle.mp4"
          mode="fullbleed"
          kicker="RISK 02  ·  REGULATORY PRESSURE"
          startFrom={40}
          brightness={1.08}
          contrast={1.06}
          badgeText="ANTITRUST HEAT"
          badgeSub="Self-preferencing & marketplace fees."
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S2[4].durationFrames} entry="whip-left" fromScale={1.0} toScale={1.045}>
            <div style={{ position: "absolute", left: 88, top: 215, maxWidth: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 21, fontWeight: 700, letterSpacing: 2.8, color: NBE_COLORS.red }}>
                RISK 02 / 03  ·  LEGAL &amp; POLICY
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 96, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.98, marginTop: 22 }}>
                Self-preferencing &amp; seller fee scrutiny.
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, color: NBE_COLORS.barGrey, marginTop: 28 }}>
                Ongoing regulatory overhang cited in Form 10-K Risk Factors.
              </div>
            </div>
            <ForensicStamp
              topLabel="RISK FACTOR 02"
              text="FEE SCRUTINY"
              subLabel="ITEM 1A · FORM 10-K"
              startFrame={12}
              x={1240}
              y={215}
              width={560}
              rotationDeg={7}
              color={NBE_COLORS.red}
            />
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep04/broll/broll_10_server_rack.mp4"
          mode="split"
          side="right"
          kicker="RISK 03  ·  AI RETURN RISK"
          markerNote="Huge bill. Big debt."
          startFrom={95}
          brightness={1.25}
          contrast={1.1}
          saturate={1.08}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 72, right: 64, top: 190 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.6, color: NBE_COLORS.red }}>
                $215.2B CAPEX + 2.6× DEBT
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 72, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.0, marginTop: 22 }}>
                Only pays off if enterprise cloud demand stays scorching hot.
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S2[6].durationFrames} entry="desk-settle" fromScale={1.0} toScale={1.03}>
            <div style={{ position: "absolute", left: 88, top: 108, fontFamily: NBE_FONTS.mono, fontSize: 21, fontWeight: 700, letterSpacing: 2.8, color: NBE_COLORS.red }}>
              SUMMARY SCORECARD  ·  THREE REAL RISKS
            </div>
            <RiskAuditCard
              index="01"
              tag="MERCHANTS"
              title="Fee Exhaustion"
              metric="96.6%"
              explanation="3P+Ads vs Online Stores in Q3-26. Rival Walmart sits at $713.2B revenue."
              x={88}
              y={196}
              width={548}
              startFrame={0}
            />
            <RiskAuditCard
              index="02"
              tag="REGULATORS"
              title="Policy Pressure"
              metric="10-K 1A"
              explanation="Scrutiny over self-preferencing and marketplace fee bundling."
              x={686}
              y={196}
              width={548}
              startFrame={8}
            />
            <RiskAuditCard
              index="03"
              tag="AI CAPEX"
              title="Return Risk"
              metric="$215.2B"
              explanation="TTM CapEx while LT debt rose 2.6× ($65.65B → $173.13B)."
              x={1284}
              y={196}
              width={548}
              startFrame={16}
              accent
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: next_ep05_tease (737f) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep04/broll/broll_12_concert_crowd.mp4"
          mode="fullbleed"
          kicker="COMING NEXT  ·  EPISODE 05"
          startFrom={0}
          brightness={1.22}
          contrast={1.1}
          saturate={1.08}
          badgeText="INVISIBLE FEES"
          badgeSub="Nobody notices until checkout."
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S3[1].durationFrames} entry="whip-left" fromScale={1.0} toScale={1.045}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 205, textAlign: "center" }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3.2, color: NBE_COLORS.red }}>
                NEXT FORENSIC AUDIT  ·  EP05  ·  TICKER: LYV
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 132, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.96, marginTop: 26 }}>
                LIVE NATION &amp; TICKETMASTER
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 24, color: NBE_COLORS.barGrey, marginTop: 30 }}>
                FY2025 FORM 10-K  ·  ACCESSION 0001335258-26-000009
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep04/broll/broll_12_concert_crowd.mp4"
          mode="fullbleed"
          kicker="MARCH 2026  ·  DOJ SETTLEMENT"
          startFrom={100}
          brightness={1.22}
          contrast={1.1}
          saturate={1.08}
          badgeText="$280M"
          badgeSub="Inside the March 2026 settlement."
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <MultiAngleShotDirector durationFrames={S3[3].durationFrames} entry="punch-zoom" fromScale={1.0} toScale={1.045}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 205, textAlign: "center" }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3, color: "rgba(255,255,255,0.9)" }}>
                MARCH 2026  ·  DEPARTMENT OF JUSTICE
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 212, fontWeight: 800, color: "#FFFFFF", letterSpacing: -5, lineHeight: 0.94, marginTop: 18 }}>
                $280M
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 70, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 22 }}>
                SETTLEMENT + LYV FORM 10-K TEARDOWN
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S3[4].durationFrames} entry="desk-settle" fromScale={1.0} toScale={1.03}>
            <ThermalReceipt
              header="LIVE CONCERT CHECKOUT"
              subHeader="EP05 TEASE  //  FEE BREAKDOWN"
              x={220}
              y={128}
              width={650}
              rotationDeg={-1.8}
              framesPerLine={14}
              strikeIndex={0}
              strikeStartFrame={24}
              highlightIndex={2}
              highlightStartFrame={64}
              circleIndex={2}
              circleStartFrame={68}
              items={[
                { label: "Advertised Ticket Price", price: "$90.00", sublabel: "Before checkout fees" },
                { label: "Service & Checkout Fees", price: "+$45.00", sublabel: "Stacked right before Pay" },
                { label: "FINAL CHECKOUT TOTAL", price: "$135.00", sublabel: "+50% above face value" },
              ]}
              footer="NEXT: LYV 10-K & DOJ SETTLEMENT"
            />
            <div style={{ position: "absolute", left: 1000, right: 96, top: 270 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.6, color: NBE_COLORS.red }}>
                HOW DOES THAT HAPPEN?
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 20 }}>
                A $90 seat quietly becomes $135.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 58, fontWeight: 700, color: NBE_COLORS.red, marginTop: 28, transform: "rotate(-1.8deg)" }}>
                Next episode we follow every dollar.
              </div>
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep04/broll/broll_12_concert_crowd.mp4"
          mode="split"
          side="left"
          kicker="EPISODE 05  ·  NEXT WEEK"
          markerNote="+$45 at checkout."
          startFrom={45}
          brightness={1.22}
          contrast={1.1}
          saturate={1.08}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 72, right: 64, top: 205 }}>
              <div style={{ display: "inline-block" }}>
                <RedPenWrap mode="x-strike" startFrame={6} durationFrames={12} color={NBE_COLORS.red} strokeWidth={5.5} padX={16} padY={6}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 40, fontWeight: 700, color: NBE_COLORS.muted, whiteSpace: "nowrap" }}>
                    $90 TICKET
                  </span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 132, fontWeight: 800, color: NBE_COLORS.red, lineHeight: 0.94, marginTop: 32 }}>
                $135
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, color: NBE_COLORS.ink, marginTop: 18, fontWeight: 700 }}>
                LIVE NATION (LYV) · $280M DOJ
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S3[6].durationFrames} entry="drop-up" fromScale={1.0} toScale={1.035}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 185, textAlign: "center" }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3.4, color: NBE_COLORS.red }}>
                NOT BORING ECONOMICS
              </div>
              <div
                style={{
                  display: "inline-block",
                  marginTop: 38,
                  backgroundColor: NBE_COLORS.red,
                  color: "#FFFFFF",
                  border: `5px solid ${NBE_COLORS.ink}`,
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 112,
                  fontWeight: 700,
                  letterSpacing: 3,
                  padding: "18px 72px",
                  boxShadow: "0 22px 48px rgba(17,17,17,0.18)",
                }}
              >
                SUBSCRIBE
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 64, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 40, transform: "rotate(-1.2deg)" }}>
                Don&apos;t miss the next forensic audit → EP05: Ticketmaster
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, color: NBE_COLORS.muted, marginTop: 46, letterSpacing: 1.6 }}>
                NEXT: LIVE NATION (LYV) 10-K  ·  $280M MARCH 2026 DOJ SETTLEMENT  ·  $90 → $135
              </div>
            </div>
            <ForensicStamp
              topLabel="EPISODE 04 COMPLETE"
              text="AUDIT CLOSED"
              subLabel="NEXT: LYV FORM 10-K"
              startFrame={16}
              x={1320}
              y={155}
              width={480}
              rotationDeg={8}
              color={NBE_COLORS.ink}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
