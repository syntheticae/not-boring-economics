import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ForensicStamp, RiskAuditCard } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MultiAngleShotDirector } from "../../../components/nbe/MultiAngleShotDirector";
import { PhotoCutout } from "../../../components/nbe/PhotoCutout";
import { RedPenNote, RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { buildBeatSfx, evenSlices, getBeat, getEp02Chapter, wordCueLocal } from "./chapterHelpers";

/** Exact sum of B-roll <Sequence> durations (119 + 230 + 320 + 219 + 212 + 121 = 1221 / 3056 = 40.0%). */
export const brollDurationFrames = 1221;

const SolidSurface: React.FC<{ bg: string; children: React.ReactNode }> = ({ bg, children }) => {
  const frame = useCurrentFrame();
  const gx = (frame * 13) % 256;
  const gy = (frame * 5) % 256;
  return (
    <AbsoluteFill style={{ backgroundColor: bg, overflow: "hidden" }}>
      <AbsoluteFill>{children}</AbsoluteFill>
      <AbsoluteFill
        style={{
          backgroundImage: `url(${staticFile("media/film_grain_256.png")})`,
          backgroundRepeat: "repeat",
          backgroundPosition: `${gx}px ${gy}px`,
          opacity: 0.06,
          mixBlendMode: bg === NBE_COLORS.ink ? "screen" : "multiply",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

export const Ep02Ch07Verdict: React.FC = () => {
  const ch = getEp02Chapter("ch07");
  const b1 = getBeat(ch, "risk_disclaimer");
  const b2 = getBeat(ch, "risk_custom_asics");
  const b3 = getBeat(ch, "risk_neocloud_credit");
  const b4 = getBeat(ch, "risk_export_supply");
  const b5 = getBeat(ch, "verdict_stamp");
  const b6 = getBeat(ch, "ep03_airline_tease");
  const b7 = getBeat(ch, "outro");

  const s1 = evenSlices(b1.durationFrames, 3);
  const s2 = evenSlices(b2.durationFrames, 4);
  const s3 = evenSlices(b3.durationFrames, 6);
  const s4 = evenSlices(b4.durationFrames, 5);
  const s5 = evenSlices(b5.durationFrames, 5);
  const s6 = evenSlices(b6.durationFrames, 3);
  const s7 = evenSlices(b7.durationFrames, 2);

  // Silence dip #1: 18f dramatic beat right before "IP TOLLBOOTH" verdict stamp
  const dipTollbooth = b5.startFrame + Math.max(s5[1].start + 16, wordCueLocal(ch, b5, "intellectual", 145));
  // Silence dip #2: 16f beat right before "selling credit card miles" reveal
  const dipMiles = b6.startFrame + Math.max(s6[2].start + 14, wordCueLocal(ch, b6, "selling", 281));

  const stampLocalStart = Math.max(12, Math.min(44, wordCueLocal(ch, b5, "intellectual", 145) - s5[1].start));

  const sfxCues = buildBeatSfx(ch.beats, [
    { frame: b2.startFrame + s2[2].start + 6, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.38, durationFrames: 18 },
    { frame: b3.startFrame + s3[1].start + 8, src: "audio/sfx/sfx_card_slap.wav", volume: 0.36, durationFrames: 18 },
    { frame: b4.startFrame + s4[3].start + 6, src: "audio/sfx/sub_drop.wav", volume: 0.32, durationFrames: 26 },
    { frame: dipTollbooth, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.52, durationFrames: 26 },
    { frame: dipMiles, src: "audio/sfx/sfx_cha_ching.wav", volume: 0.36, durationFrames: 26 },
    { frame: b7.startFrame + s7[1].start + 18, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.44, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={ch.voSrc}
        bgmSrc={ch.bgmSrc}
        totalFrames={ch.durationFrames}
        bgmIntroVol={0.2}
        bgmUnderVoVol={0.14}
        bgmOutroVol={0.22}
        silenceDips={[
          { startFrame: Math.max(0, dipTollbooth - 18), endFrame: dipTollbooth, fadeFrames: 4 },
          { startFrame: Math.max(0, dipMiles - 16), endFrame: dipMiles, fadeFrames: 4 },
        ]}
        sfxCues={sfxCues}
      />

      {/* B1: risk_disclaimer (357f -> 3 slices, B-roll: s1[0] = 119f) */}
      <Sequence from={b1.startFrame + s1[0].start} durationInFrames={s1[0].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_08_office_desk.mp4"
          mode="fullbleed"
          startFrom={14}
          brightness={1.04}
          kicker="CHAPTER 07  ·  STRESS TEST"
          badgeText="Three Risks"
          badgeSub="Before we stamp the final ledger."
        />
      </Sequence>

      <Sequence from={b1.startFrame + s1[1].start} durationInFrames={s1[1].dur}>
        <SolidSurface bg={NBE_COLORS.ink}>
          <MultiAngleShotDirector durationFrames={s1[1].dur} entry="drop-up">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "96px 110px" }}>
              <div
                style={{
                  width: 1320,
                  border: "3px solid rgba(255,255,255,0.28)",
                  borderTop: `12px solid ${NBE_COLORS.red}`,
                  backgroundColor: "rgba(255,255,255,0.05)",
                  padding: "58px 70px",
                  textAlign: "center",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 3.4, color: "#FFD43B" }}>
                  EDUCATIONAL FORENSIC ANALYSIS ONLY
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.08, marginTop: 22 }}>
                  NOT financial advice.
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 30, fontWeight: 500, color: "rgba(255,255,255,0.86)", marginTop: 24 }}>
                  No{" "}
                  <RedPenWrap mode="strike" startFrame={16} durationFrames={12} color="#FFD43B" strokeWidth={6} padX={6} padY={2}>
                    stock picks
                  </RedPenWrap>
                  {"  ·  "}No{" "}
                  <RedPenWrap mode="strike" startFrame={26} durationFrames={12} color="#FFD43B" strokeWidth={6} padX={6} padY={2}>
                    price targets
                  </RedPenWrap>
                  {"  ·  "}Public SEC filings only.
                </div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </SolidSurface>
      </Sequence>

      <Sequence from={b1.startFrame + s1[2].start} durationInFrames={s1[2].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s1[2].dur} entry="whip-left">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "96px 100px" }}>
              <div style={{ width: "100%", maxWidth: 1560 }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 3, color: NBE_COLORS.red, textAlign: "center" }}>
                  FY2026 FORM 10-K  ·  THREE STRUCTURAL RISKS
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 28, marginTop: 34 }}>
                  {[
                    ["01", "CUSTOM SILICON", "Buyers building in-house ASICs"],
                    ["02", "CREDIT REFLEXIVITY", "Ecosystem capital & Neoclouds"],
                    ["03", "EXPORT & SUPPLY", "Policy shifts × $95.2B orders"],
                  ].map(([idx, title, sub], i) => (
                    <div
                      key={i}
                      style={{
                        backgroundColor: i === 1 ? "#FFF7F6" : NBE_COLORS.receipt,
                        border: `3px solid ${i === 1 ? NBE_COLORS.red : NBE_COLORS.ink}`,
                        borderTop: `10px solid ${i === 1 ? NBE_COLORS.red : NBE_COLORS.ink}`,
                        padding: "42px 32px",
                        boxShadow: "0 18px 34px rgba(17,17,17,0.09)",
                      }}
                    >
                      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, color: i === 1 ? NBE_COLORS.red : NBE_COLORS.muted }}>
                        RISK {idx}
                      </div>
                      <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 14, lineHeight: 1.05 }}>
                        {title}
                      </div>
                      <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, color: NBE_COLORS.inkSoft, marginTop: 14 }}>
                        {sub}
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, color: NBE_COLORS.muted, textAlign: "center", marginTop: 30, letterSpacing: 1.4 }}>
                  SOURCE: SEC EDGAR ACCESSION 0001045810-26-000021  ·  FILED FEB 25, 2026
                </div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* B2: risk_custom_asics (460f -> 4 slices, B-roll: s2[0]+s2[3] = 230f) */}
      <Sequence from={b2.startFrame + s2[0].start} durationInFrames={s2[0].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_02_microchip.mp4"
          mode="split"
          side="right"
          startFrom={18}
          brightness={1.14}
          kicker="RISK 01"
          markerNote="In-house chips"
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 240 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.6, color: NBE_COLORS.red }}>
                CUSTOM SILICON PRESSURE
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 66, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.06, marginTop: 18 }}>
                Top cloud buyers are building their own AI accelerators.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 58, fontWeight: 700, color: NBE_COLORS.red, marginTop: 26, transform: "rotate(-2deg)" }}>
                Customers become rivals.
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={b2.startFrame + s2[1].start} durationInFrames={s2[1].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s2[1].dur} entry="drop-up">
            <RiskAuditCard
              index="RISK 01"
              tag="HYPERSCALER ALTERNATIVES"
              title="Custom AI Accelerators"
              metric="36%"
              explanation="The two largest direct buyers generating 36% of FY2026 revenue are actively designing in-house silicon to cut hardware costs."
              x={440}
              y={220}
              width={1040}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={b2.startFrame + s2[2].start} durationInFrames={s2[2].dur}>
        <SolidSurface bg={NBE_COLORS.red}>
          <MultiAngleShotDirector durationFrames={s2[2].dur} entry="punch-zoom">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "96px 88px" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3.4, color: "#FFD43B" }}>
                  TRYING TO TRIM THE HARDWARE TAX
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 224, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 16 }}>
                  71.1%
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 52, fontWeight: 800, color: "#FFFFFF", marginTop: 16 }}>
                  FY2026 Gross Margin  ·  $153.5B Gross Profit
                </div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </SolidSurface>
      </Sequence>

      <Sequence from={b2.startFrame + s2[3].start} durationInFrames={s2[3].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_11_cpu_socket.mp4"
          mode="fullbleed"
          startFrom={20}
          brightness={1.14}
          kicker="SOFTWARE MOAT TEST"
          badgeText="Off GPU Racks"
          badgeSub="Every shifted workload tests switching costs."
        />
      </Sequence>

      {/* B3: risk_neocloud_credit (640f -> 6 slices, B-roll: s3[0]+s3[2]+s3[4] = 320f) */}
      <Sequence from={b3.startFrame + s3[0].start} durationInFrames={s3[0].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_01_datacenter.mp4"
          mode="fullbleed"
          startFrom={32}
          brightness={1.26}
          contrast={1.1}
          kicker="RISK 02  ·  THE LOOP IN REVERSE"
          badgeText="Credit Reflexivity"
          badgeSub="When debt-heavy funding tightens."
        />
      </Sequence>

      <Sequence from={b3.startFrame + s3[1].start} durationInFrames={s3[1].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s3[1].dur} entry="drop-up">
            <RiskAuditCard
              index="RISK 02"
              tag="ECOSYSTEM CAPITAL STACK"
              title="Correlated Exposure"
              metric="$64.15B"
              accent={true}
              explanation="Private AI equity stakes, investment commitments, lease guarantees, and multi-year cloud contracts all lean on the same AI capex cycle."
              x={440}
              y={220}
              width={1040}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={b3.startFrame + s3[2].start} durationInFrames={s3[2].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_06_power_grid.mp4"
          mode="split"
          side="left"
          startFrom={26}
          brightness={1.04}
          kicker="DERIVED STACK"
          markerNote="4 connected lines"
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 185 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.2, color: NBE_COLORS.red }}>
                FY2026 FORM 10-K  ·  COMBINED SUM
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 18, marginTop: 26 }}>
                {[
                  ["Private AI Equity Stakes", "$22.25B"],
                  ["Investment Commitments", "$11.40B"],
                  ["Datacenter Lease Guarantees", "$3.50B"],
                  ["Multi-Year Cloud Contracts", "$27.00B"],
                ].map(([label, val], i) => (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "baseline",
                      padding: "20px 26px",
                      backgroundColor: i === 3 ? "#FFF5F4" : NBE_COLORS.receipt,
                      border: `2.5px solid ${i === 3 ? NBE_COLORS.red : NBE_COLORS.ink}`,
                    }}
                  >
                    <span style={{ fontFamily: NBE_FONTS.body, fontSize: 23, fontWeight: 600, color: NBE_COLORS.ink }}>{label}</span>
                    <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 30, fontWeight: 700, color: i === 3 ? NBE_COLORS.red : NBE_COLORS.ink }}>{val}</span>
                  </div>
                ))}
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, color: NBE_COLORS.red, marginTop: 20, textAlign: "right" }}>
                = $64.15B COMBINED
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={b3.startFrame + s3[3].start} durationInFrames={s3[3].dur}>
        <SolidSurface bg={NBE_COLORS.ink}>
          <MultiAngleShotDirector durationFrames={s3[3].dur} entry="whip-left">
            <AbsoluteFill style={{ justifyContent: "center", padding: "96px 110px" }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 3, color: "#FFD43B", textAlign: "center" }}>
                IF NEOCLOUD CREDIT FREEZES
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 38, marginTop: 42 }}>
                <div style={{ border: `4px solid ${NBE_COLORS.red}`, backgroundColor: "rgba(215,38,30,0.14)", padding: "50px 44px" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, color: NBE_COLORS.red }}>IMPACT 01  ·  INCOME STATEMENT</div>
                  <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: "#FFFFFF", marginTop: 18, lineHeight: 1.06 }}>
                    Line-One Revenue
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 26, color: "rgba(255,255,255,0.85)", marginTop: 16 }}>
                    Debt-funded GPU buildouts pause orders quickly.
                  </div>
                </div>
                <div style={{ border: `4px solid ${NBE_COLORS.red}`, backgroundColor: "rgba(215,38,30,0.14)", padding: "50px 44px" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, color: NBE_COLORS.red }}>IMPACT 02  ·  BALANCE SHEET</div>
                  <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: "#FFFFFF", marginTop: 18, lineHeight: 1.06 }}>
                    Asset Valuations
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 26, color: "rgba(255,255,255,0.85)", marginTop: 16 }}>
                    Private stakes &amp; lease guarantees mark down together.
                  </div>
                </div>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 64, fontWeight: 700, color: "#FFD43B", textAlign: "center", marginTop: 34 }}>
                Hit in the exact same quarter.
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </SolidSurface>
      </Sequence>

      <Sequence from={b3.startFrame + s3[4].start} durationInFrames={s3[4].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_04_cash.mp4"
          mode="split"
          side="right"
          startFrom={36}
          brightness={1.04}
          kicker="SAME-QUARTER HIT"
          markerNote="Two-way risk"
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 250 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 70, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.06 }}>
                Same buyers. Same cycle.{" "}
                <span style={{ color: NBE_COLORS.red }}>Same quarter.</span>
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={b3.startFrame + s3[5].start} durationInFrames={s3[5].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s3[5].dur} entry="whip-right">
            <MarkerChart
              title="Ecosystem Capital Components ($ Billions)"
              subtitle="Audited FY2026 Form 10-K Figures · Combined Derived Sum: $64.15B"
              x={140}
              y={136}
              width={1180}
              height={780}
              maxValue={32}
              seed={97}
              data={[
                { label: "Lease Guar.", value: 3.5, displayValue: "$3.5B" },
                { label: "Invest Commit", value: 11.4, displayValue: "$11.4B" },
                { label: "Equity Stakes", value: 22.25, displayValue: "$22.25B" },
                { label: "Cloud CSAs", value: 27.0, displayValue: "$27.0B", isRed: true },
              ]}
            />
            <RedPenNote
              text={"$64.15B\nlinked to one\nAI buildout."}
              x={1380}
              y={320}
              startFrame={16}
              fontSize={72}
              rotationDeg={-3}
              maxWidth={440}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* B4: risk_export_supply (546f -> 5 slices, B-roll: s4[0]+s4[2] = 219f) */}
      <Sequence from={b4.startFrame + s4[0].start} durationInFrames={s4[0].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_12_skyscrapers.mp4"
          mode="fullbleed"
          startFrom={32}
          brightness={1.1}
          kicker="RISK 03  ·  POLICY & SUPPLY"
          badgeText="Export & Supply"
          badgeSub="Margin volatility can swing fast."
        />
      </Sequence>

      <Sequence from={b4.startFrame + s4[1].start} durationInFrames={s4[1].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s4[1].dur} entry="drop-up">
            <MarkerChart
              title="Non-US Revenue Share (Direct Customer HQ)"
              subtitle="NVIDIA FY2025 vs FY2026 Form 10-K Geographic Footnote"
              x={160}
              y={136}
              width={1080}
              height={780}
              maxValue={50}
              seed={109}
              data={[
                { label: "FY2025 Non-US HQ", value: 41, displayValue: "41%" },
                { label: "FY2026 Non-US HQ", value: 31, displayValue: "31%", isRed: true },
              ]}
            />
            <RedPenNote
              text={"−10 points\nin a single\nfiscal year."}
              x={1320}
              y={320}
              startFrame={16}
              fontSize={74}
              rotationDeg={-3}
              maxWidth={480}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={b4.startFrame + s4[2].start} durationInFrames={s4[2].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_10_wafer_tech.mp4"
          mode="split"
          side="left"
          startFrom={28}
          brightness={1.24}
          contrast={1.1}
          kicker="GEOGRAPHIC SHIFT"
          markerNote="Tighter rules"
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 245 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.4, color: NBE_COLORS.red }}>
                WHY IT DROPPED 10 POINTS
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.07, marginTop: 18 }}>
                Tighter export rules &amp; US hyperscaler concentration.
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={b4.startFrame + s4[3].start} durationInFrames={s4[3].dur}>
        <SolidSurface bg={NBE_COLORS.red}>
          <MultiAngleShotDirector durationFrames={s4[3].dur} entry="punch-zoom">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "96px 88px" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3.4, color: "#FFD43B" }}>
                  POLICY RISK  ×  FIXED COMMITMENTS
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 56, marginTop: 28 }}>
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 168, fontWeight: 700, color: "#FFFFFF", lineHeight: 1 }}>−10 pts</div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, color: "#FFD43B", marginTop: 10 }}>NON-US SHARE</div>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 96, color: "#FFD43B" }}>×</div>
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 168, fontWeight: 700, color: "#FFFFFF", lineHeight: 1 }}>$95.2B</div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, color: "#FFD43B", marginTop: 10 }}>SUPPLY ORDERS</div>
                  </div>
                </div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </SolidSurface>
      </Sequence>

      <Sequence from={b4.startFrame + s4[4].start} durationInFrames={s4[4].dur}>
        <SolidSurface bg={NBE_COLORS.ink}>
          <MultiAngleShotDirector durationFrames={s4[4].dur} entry="desk-settle">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "96px 130px" }}>
              <div style={{ textAlign: "center", maxWidth: 1380 }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3.4, color: NBE_COLORS.red }}>
                  FY2026 FORM 10-K  ·  MARGIN SENSITIVITY
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 80, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.08, marginTop: 22 }}>
                  Combine export policy risk with $95.2B locked upstream — margins can swing fast.
                </div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </SolidSurface>
      </Sequence>

      {/* B5: verdict_stamp (531f -> 5 slices, B-roll: s5[2]+s5[4] = 212f) */}
      <Sequence from={b5.startFrame + s5[0].start} durationInFrames={s5[0].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s5[0].dur} entry="whip-left">
            <PhotoCutout
              src="media/ep02/server_rack_cutout.png"
              x={1330}
              y={170}
              width={430}
              startFrame={4}
              rotationDeg={3}
              stickerBorderPx={10}
            />
            <div style={{ position: "absolute", left: 100, top: 280, width: 1120 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3, color: NBE_COLORS.muted }}>
                THE AUDITOR&apos;S VERDICT
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 94, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.06, marginTop: 20 }}>
                NOT merely a{" "}
                <RedPenWrap mode="strike" startFrame={16} durationFrames={12} strokeWidth={11} padX={8} padY={4}>
                  chipmaker.
                </RedPenWrap>
              </div>
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={b5.startFrame + s5[1].start} durationInFrames={s5[1].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s5[1].dur} entry="punch-zoom">
            <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
              <div style={{ textAlign: "center", marginBottom: 310 }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3.2, color: NBE_COLORS.muted }}>
                  NVIDIA CORPORATION  ·  FY2026
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 80, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 14 }}>
                  Selling silicon — taxing the AI buildout.
                </div>
              </div>
            </AbsoluteFill>
            <ForensicStamp
              topLabel="FINAL CLASSIFICATION  ·  FY2026 FORM 10-K"
              text="IP TOLLBOOTH"
              subLabel="60.4% OP MARGIN  ·  ZERO FOUNDRIES"
              startFrame={stampLocalStart}
              x={470}
              y={526}
              width={980}
              rotationDeg={-4.5}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={b5.startFrame + s5[2].start} durationInFrames={s5[2].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_03_circuit.mp4"
          mode="fullbleed"
          startFrom={38}
          brightness={1.04}
          kicker="FABLESS ENGINE"
          badgeText="60.4% Op Margin"
          badgeSub="Zero foundries · CapEx just 2.8% of revenue."
        />
      </Sequence>

      <Sequence from={b5.startFrame + s5[3].start} durationInFrames={s5[3].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s5[3].dur} entry="drop-up">
            <AbsoluteFill style={{ justifyContent: "center", padding: "96px 96px" }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 3, color: NBE_COLORS.muted, textAlign: "center", marginBottom: 34 }}>
                AUDITED SNAPSHOT  ·  FY2026 FORM 10-K
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24 }}>
                {[
                  ["$215.9B", "FY26 Total Revenue"],
                  ["60.4%", "Operating Margin"],
                  ["$64.15B", "Ecosystem Capital Loop"],
                  ["$95.2B", "Supply Commitments"],
                ].map(([v, l], i) => (
                  <div
                    key={i}
                    style={{
                      backgroundColor: i === 1 ? "#FFF7F6" : NBE_COLORS.receipt,
                      border: `3.5px solid ${i === 1 ? NBE_COLORS.red : NBE_COLORS.ink}`,
                      padding: "48px 24px",
                      textAlign: "center",
                      boxShadow: "0 18px 34px rgba(17,17,17,0.09)",
                    }}
                  >
                    <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 66, fontWeight: 800, color: i === 1 ? NBE_COLORS.red : NBE_COLORS.ink }}>{v}</div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, color: NBE_COLORS.muted, marginTop: 14 }}>{l}</div>
                  </div>
                ))}
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={b5.startFrame + s5[4].start} durationInFrames={s5[4].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_09_building.mp4"
          mode="fullbleed"
          startFrom={52}
          brightness={1.06}
          kicker="THE $95.2B WAGER"
          badgeText="No Brakes"
          badgeSub="Betting the AI buildout never pauses."
        />
      </Sequence>

      {/* B6: ep03_airline_tease (362f -> 3 slices, B-roll: s6[0] = 121f) */}
      <Sequence from={b6.startFrame + s6[0].start} durationInFrames={s6[0].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_05_office_ledger.mp4"
          mode="fullbleed"
          startFrom={22}
          brightness={1.1}
          kicker="READ PAST LINE ONE"
          badgeText="Disguised Engines"
          badgeSub="Every giant filing hides a second business."
        />
      </Sequence>

      <Sequence from={b6.startFrame + s6[1].start} durationInFrames={s6[1].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s6[1].dur} entry="whip-right">
            <PhotoCutout
              src="media/nbe/airplane_card_cutout.png"
              x={96}
              y={380}
              width={760}
              startFrame={4}
              rotationDeg={-3}
              stickerBorderPx={12}
            />
            <div style={{ position: "absolute", left: 920, top: 240, right: 92 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 21, fontWeight: 700, letterSpacing: 3, color: NBE_COLORS.red }}>
                NEXT AUDIT  ·  EPISODE 03
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 82, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 16, lineHeight: 1.04 }}>
                Major Airlines
              </div>
              <div style={{ fontFamily: NBE_FONTS.body, fontSize: 32, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 22, lineHeight: 1.35 }}>
                Flying passengers barely breaks even.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 64, fontWeight: 700, color: NBE_COLORS.red, marginTop: 28, transform: "rotate(-2deg)" }}>
                Pulling the airline 10-K next.
              </div>
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={b6.startFrame + s6[2].start} durationInFrames={s6[2].dur}>
        <SolidSurface bg={NBE_COLORS.red}>
          <MultiAngleShotDirector durationFrames={s6[2].dur} entry="punch-zoom">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "96px 88px" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3.6, color: "#FFD43B" }}>
                  EPISODE 03  ·  THE REAL PROFIT MACHINE
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 108, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.02, marginTop: 20 }}>
                  Credit Card Miles
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 66, fontWeight: 700, color: "#FFD43B", marginTop: 24, transform: "rotate(-1.8deg)" }}>
                  Subscribe for Episode 03.
                </div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </SolidSurface>
      </Sequence>

      {/* B7: outro (160f -> 2 slices of 80f each so every cut stays < 5.0s) */}
      <Sequence from={b7.startFrame + s7[0].start} durationInFrames={s7[0].dur}>
        <SolidSurface bg={NBE_COLORS.ink}>
          <MultiAngleShotDirector durationFrames={s7[0].dur} entry="punch-zoom" fromScale={0.96} toScale={1.04}>
            <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", padding: "96px 88px" }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24 }}>
                <Img
                  src={staticFile("media/brand/NBE_Logo_v5_SignalRed.png")}
                  style={{ width: 170, height: 170, borderRadius: 28, border: "4px solid #FFFFFF", boxShadow: "0 20px 44px rgba(0,0,0,0.45)" }}
                />
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 118, fontWeight: 800, color: "#FFFFFF", display: "flex", alignItems: "baseline", gap: 24 }}>
                  <span>Not</span>
                  <RedPenWrap mode="strike" startFrame={12} durationFrames={12} strokeWidth={12} padX={10} padY={4}>
                    Boring
                  </RedPenWrap>
                  <span>Economics</span>
                </div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </SolidSurface>
      </Sequence>

      <Sequence from={b7.startFrame + s7[1].start} durationInFrames={s7[1].dur}>
        <GraphPaperDesk drift={true} vignette={true}>
          <MultiAngleShotDirector durationFrames={s7[1].dur} entry="desk-settle" fromScale={0.98} toScale={1.04}>
            <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", padding: "96px 88px" }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
                <Img
                  src={staticFile("media/brand/NBE_Logo_v5_SignalRed.png")}
                  style={{ width: 170, height: 170, borderRadius: 28, border: `4px solid ${NBE_COLORS.ink}`, boxShadow: "0 18px 36px rgba(17,17,17,0.18)" }}
                />
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 118, fontWeight: 800, color: NBE_COLORS.ink, display: "flex", alignItems: "baseline", gap: 24 }}>
                  <span>Not</span>
                  <RedPenWrap mode="strike" startFrame={-600} durationFrames={1} strokeWidth={12} padX={10} padY={4}>
                    Boring
                  </RedPenWrap>
                  <span>Economics</span>
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 80, fontWeight: 700, color: NBE_COLORS.red, transform: "rotate(-2deg)" }}>
                  File closed.
                </div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
