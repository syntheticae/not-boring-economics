import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ForensicStamp, RiskAuditCard } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MultiAngleShotDirector } from "../../../components/nbe/MultiAngleShotDirector";
import { PhotoCutout } from "../../../components/nbe/PhotoCutout";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { buildBeatSfx, evenSlices, getBeat, getEp01Chapter, wordCueLocal } from "./chapterHelpers";

export const brollDurationFrames = 1432;

export const Ep01Ch07Verdict: React.FC = () => {
  const ch = getEp01Chapter("ch07");
  const b1 = getBeat(ch, "risk_open");
  const b2 = getBeat(ch, "risk_ecom");
  const b3 = getBeat(ch, "risk_sga");
  const b4 = getBeat(ch, "risk_renewal");
  const b5 = getBeat(ch, "verdict");
  const b6 = getBeat(ch, "ep02_tease");
  const b7 = getBeat(ch, "outro");

  const s1 = evenSlices(b1.durationFrames, 4);
  const s2 = evenSlices(b2.durationFrames, 5);
  const s3 = evenSlices(b3.durationFrames, 4);
  const s4 = evenSlices(b4.durationFrames, 5);
  const s5 = evenSlices(b5.durationFrames, 4);
  const s6 = evenSlices(b6.durationFrames, 3);

  const dipSub = b5.startFrame + Math.max(12, wordCueLocal(ch, b5, "subscription", 36));
  const sfxCues = buildBeatSfx(ch.beats, [
    { frame: b5.startFrame + s5[1].start + 12, src: "audio/ep01/sfx_punch_hit.wav", volume: 0.52, durationFrames: 26 },
    { frame: b6.startFrame + 8, src: "audio/ep01/sfx_whoosh_tight.wav", volume: 0.36, durationFrames: 18 },
    { frame: b7.startFrame + 20, src: "audio/ep01/sfx_marker_squeak.wav", volume: 0.48, durationFrames: 18 },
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
        silenceDips={[{ startFrame: Math.max(0, dipSub - 14), endFrame: dipSub + 2, fadeFrames: 4 }]}
        sfxCues={sfxCues}
      />

      {/* B1: risk_open */}
      <Sequence from={b1.startFrame + s1[0].start} durationInFrames={s1[0].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_01_warehouse.mp4" mode="fullbleed" startFrom={12} kicker="CHAPTER 07  ·  STRESS TEST" badgeText="Where It Cracks" badgeSub="3 structural risks in the filings." />
      </Sequence>
      <Sequence from={b1.startFrame + s1[1].start} durationInFrames={s1[1].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s1[1].dur} entry="drop-up">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
              <div style={{ width: 1220, backgroundColor: NBE_COLORS.receipt, border: `3px solid ${NBE_COLORS.ink}`, borderTop: `12px solid ${NBE_COLORS.ink}`, padding: "54px 66px", textAlign: "center" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 3, color: NBE_COLORS.red }}>IMPORTANT DISCLAIMER</div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 68, fontWeight: 900, color: NBE_COLORS.ink, marginTop: 18, lineHeight: 1.1 }}>Not financial advice or a stock pitch.</div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, color: NBE_COLORS.muted, marginTop: 18 }}>Strictly a forensic audit of business-model mechanics.</div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b1.startFrame + s1[2].start} durationInFrames={s1[2].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_13_office_ledger.mp4" mode="split" side="left" startFrom={10} kicker="RISK LEDGER" markerNote="Look closer">
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 78, right: 64, top: 270 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 66, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.05 }}>Even bulletproof models have physical fault lines.</div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>
      <Sequence from={b1.startFrame + s1[3].start} durationInFrames={s1[3].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s1[3].dur} entry="desk-settle">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 38, fontWeight: 800, color: NBE_COLORS.ink, letterSpacing: 2 }}>
                01 E-COMMERCE &nbsp;·&nbsp; 02 SG&amp;A WAGES &nbsp;·&nbsp; <span style={{ color: NBE_COLORS.red }}>03 RENEWALS</span>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* B2: risk_ecom */}
      <Sequence from={b2.startFrame + s2[0].start} durationInFrames={s2[0].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_17_cardboard_box.mp4" mode="split" side="right" startFrom={14} kicker="RISK 01" markerNote="Heavy freight">
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 82, right: 64, top: 250 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, color: NBE_COLORS.red }}>E-COMMERCE PHYSICS</div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.05, marginTop: 14 }}>Warehouse customers are free delivery drivers.</div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>
      <Sequence from={b2.startFrame + s2[1].start} durationInFrames={s2[1].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s2[1].dur} entry="drop-up">
            <RiskAuditCard index="RISK 01" tag="LOGISTICS PHYSICS" title="Last-Mile Freight Drag" metric="1.87%" explanation="Shipping bulky 40-lb pet food, paper towels, and cases of water burns freight cash fast against a razor-thin retail cushion." x={480} y={240} width={960} />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b2.startFrame + s2[2].start} durationInFrames={s2[2].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_10_truck_straight.mp4" mode="fullbleed" startFrom={22} kicker="LAST-MILE COST" badgeText="Heavy Packages" badgeSub="Suburban doorstep delivery eats margin." />
      </Sequence>
      <Sequence from={b2.startFrame + s2[3].start} durationInFrames={s2[3].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s2[3].dur} entry="whip-left">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 80, fontWeight: 900, color: NBE_COLORS.ink, textAlign: "center", maxWidth: 1280 }}>
                Customer trunk = <span style={{ color: NBE_COLORS.red }}>$0 delivery.</span> Doorstep truck = brutal margin squeeze.
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b2.startFrame + s2[4].start} durationInFrames={s2[4].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s2[4].dur} entry="desk-settle">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 88, fontWeight: 700, color: NBE_COLORS.red }}>Every last-mile misstep hits hard.</div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* B3: risk_sga */}
      <Sequence from={b3.startFrame + s3[0].start} durationInFrames={s3[0].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_05_forklift.mp4" mode="split" side="left" startFrom={22} kicker="RISK 02" markerNote="People cost">
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 78, right: 64, top: 250 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, color: NBE_COLORS.red }}>OPERATING COST CREEP</div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.05, marginTop: 14 }}>Generous wages &amp; healthcare power the floor.</div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>
      <Sequence from={b3.startFrame + s3[1].start} durationInFrames={s3[1].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s3[1].dur} entry="drop-up">
            <RiskAuditCard index="RISK 02" tag="OPERATING LEVERAGE" title="SG&A Wage Inflation" metric="$24.97B" explanation="Annual operating overhead already consumes $24.97B. Persistent wage creep narrows the 1.87% retail buffer unless sales per store keep rising." x={480} y={240} width={960} />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b3.startFrame + s3[2].start} durationInFrames={s3[2].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s3[2].dur} entry="whip-right">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 162, fontWeight: 900, color: NBE_COLORS.ink }}>$24.97B</div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 66, fontWeight: 700, color: NBE_COLORS.red, marginTop: 18 }}>Requires relentless traffic growth to stay flat.</div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b3.startFrame + s3[3].start} durationInFrames={s3[3].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_04_shelves.mp4" mode="split" side="right" startFrom={30} kicker="TRAFFIC RACE" markerNote="Keep carts rolling">
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 82, right: 64, top: 270 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.05 }}>Volume per warehouse must outpace wage inflation.</div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      {/* B4: risk_renewal */}
      <Sequence from={b4.startFrame + s4[0].start} durationInFrames={s4[0].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s4[0].dur} entry="punch-zoom">
            <RiskAuditCard index="RISK 03" tag="THE CROWN JEWEL" title="Renewal Rate Sensitivity" metric="92.3%" accent={true} explanation="Because membership fees carry near-zero variable cost, even a 1% slip slices straight into pure operating profit with zero cost offset." x={480} y={240} width={960} />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b4.startFrame + s4[1].start} durationInFrames={s4[1].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_07_crowd.mp4" mode="split" side="left" startFrom={12} kicker="ZERO OFFSET" markerNote="Pure profit line">
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 78, right: 64, top: 260 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 68, fontWeight: 900, color: NBE_COLORS.red, lineHeight: 1.05 }}>−1% Renewal = Direct hit to pure profit.</div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>
      <Sequence from={b4.startFrame + s4[2].start} durationInFrames={s4[2].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s4[2].dur} entry="drop-up">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 84, fontWeight: 900, color: NBE_COLORS.ink, textAlign: "center" }}>
                Zero variable cost saved when a member walks away.
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b4.startFrame + s4[3].start} durationInFrames={s4[3].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s4[3].dur} entry="whip-right">
            <PhotoCutout src="media/nbe/hotdog_cutout.png" x={1160} y={220} width={540} startFrame={4} rotationDeg={4} stickerBorderPx={12} />
            <div style={{ position: "absolute", left: 100, top: 270, width: 960 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: NBE_COLORS.ink, lineHeight: 1.06 }}>
                That&apos;s why they guard the <span style={{ color: NBE_COLORS.red }}>$1.50 hot dog</span> like a fortified wall.
              </div>
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b4.startFrame + s4[4].start} durationInFrames={s4[4].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_03_food.mp4" mode="fullbleed" startFrom={12} kicker="DEFENDING TRUST" badgeText="Fortified Wall" badgeSub="Cheap lunch protects 92.3% renewal." brightness={1.18} />
      </Sequence>

      {/* B5: verdict */}
      <Sequence from={b5.startFrame + s5[0].start} durationInFrames={s5[0].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s5[0].dur} entry="whip-left">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3, color: NBE_COLORS.muted }}>THE AUDITOR&apos;S VERDICT</div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 92, fontWeight: 900, color: NBE_COLORS.ink, marginTop: 18 }}>
                  NOT a <RedPenWrap mode="strike" startFrame={16} durationFrames={12} strokeWidth={10}>grocery store.</RedPenWrap>
                </div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b5.startFrame + s5[1].start} durationInFrames={s5[1].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s5[1].dur} entry="punch-zoom">
            <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
              <div style={{ textAlign: "center", marginBottom: 290 }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3, color: NBE_COLORS.muted }}>COSTCO WHOLESALE CORP. · FY2025</div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 82, fontWeight: 900, color: NBE_COLORS.ink, marginTop: 12 }}>Disguised as a bulk warehouse.</div>
              </div>
            </AbsoluteFill>
            <ForensicStamp
              topLabel="FINAL CLASSIFICATION  ·  FY2025 FORM 10-K"
              text="SUBSCRIPTION BUYING CLUB"
              subLabel="$5.32B FEES  ·  51.3% OPERATING PROFIT"
              startFrame={10}
              x={470}
              y={548}
              width={980}
              rotationDeg={-4.5}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b5.startFrame + s5[2].start} durationInFrames={s5[2].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s5[2].dur} entry="drop-up">
            <div style={{ position: "absolute", left: 96, right: 96, top: 260, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 22 }}>
              {[["< 4,000", "Active SKUs"], ["$5.32B", "Membership Fees"], ["~$4.52B", "0% Cash Float"], ["92.3%", "US/CA Renewal"]].map(([v, l], i) => (
                <div key={i} style={{ backgroundColor: i === 1 ? "#FFF9F8" : NBE_COLORS.receipt, border: `3px solid ${i === 1 ? NBE_COLORS.red : NBE_COLORS.ink}`, padding: "44px 26px", textAlign: "center" }}>
                  <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 900, color: i === 1 ? NBE_COLORS.red : NBE_COLORS.ink }}>{v}</div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, color: NBE_COLORS.muted, marginTop: 12 }}>{l}</div>
                </div>
              ))}
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b5.startFrame + s5[3].start} durationInFrames={s5[3].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_06_card.mp4" mode="fullbleed" startFrom={10} kicker="DISGUISED MODEL" badgeText="File Audited" badgeSub="Once you see it, you see it everywhere." />
      </Sequence>

      {/* B6: ep02_tease */}
      <Sequence from={b6.startFrame + s6[0].start} durationInFrames={s6[0].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_18_airplane.mp4" mode="fullbleed" kicker="NEXT AUDIT  ·  EPISODE 02" badgeText="Major Airlines" badgeSub="Flying seats barely pays the bills." />
      </Sequence>
      <Sequence from={b6.startFrame + s6[1].start} durationInFrames={s6[1].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s6[1].dur} entry="whip-right">
            <PhotoCutout src="media/nbe/airplane_card_cutout.png" x={110} y={240} width={660} startFrame={4} rotationDeg={-3} stickerBorderPx={12} />
            <div style={{ position: "absolute", left: 860, top: 240, right: 92 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.8, color: NBE_COLORS.red }}>COMING NEXT</div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: NBE_COLORS.ink, marginTop: 14, lineHeight: 1.04 }}>Credit card miles are the real money printer.</div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 64, fontWeight: 700, color: NBE_COLORS.red, marginTop: 22 }}>Pulling the airline Form 10-K next.</div>
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b6.startFrame + s6[2].start} durationInFrames={s6[2].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_18_airplane.mp4" mode="split" side="left" startFrom={32} kicker="EPISODE 02" markerNote="Miles = Billions">
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 78, right: 64, top: 270 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 68, fontWeight: 900, color: NBE_COLORS.ink, lineHeight: 1.05 }}>Subscribe for Episode 02.</div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      {/* B7: outro */}
      <Sequence from={b7.startFrame} durationInFrames={b7.durationFrames}>
        <GraphPaperDesk drift={true} vignette={true}>
          <MultiAngleShotDirector durationFrames={b7.durationFrames} entry="desk-settle" fromScale={0.97} toScale={1.05}>
            <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
                <Img src={staticFile("media/brand/NBE_Logo_v5_SignalRed.png")} style={{ width: 170, height: 170, borderRadius: 28, border: `4px solid ${NBE_COLORS.ink}`, boxShadow: "0 18px 36px rgba(17,17,17,0.18)" }} />
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 118, fontWeight: 900, color: NBE_COLORS.ink, display: "flex", alignItems: "baseline", gap: 24 }}>
                  <span>Not</span>
                  <RedPenWrap mode="strike" startFrame={16} durationFrames={12} strokeWidth={12} padX={10} padY={4}>Boring</RedPenWrap>
                  <span>Economics</span>
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 78, fontWeight: 700, color: NBE_COLORS.red, transform: "rotate(-2deg)" }}>File closed.</div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
