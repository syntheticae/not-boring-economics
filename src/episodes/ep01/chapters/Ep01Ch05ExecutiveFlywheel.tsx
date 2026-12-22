import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { AnimatedNumberRoll } from "../../../components/nbe/AnimatedNumberRoll";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MultiAngleShotDirector } from "../../../components/nbe/MultiAngleShotDirector";
import { PhotoCutout } from "../../../components/nbe/PhotoCutout";
import { RedPenNote, RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { buildBeatSfx, evenSlices, getBeat, getEp01Chapter, wordCueLocal } from "./chapterHelpers";

export const brollDurationFrames = 1397;

export const Ep01Ch05ExecutiveFlywheel: React.FC = () => {
  const ch = getEp01Chapter("ch05");
  const b1 = getBeat(ch, "fee_hike_open");
  const b2 = getBeat(ch, "fee_jump");
  const b3 = getBeat(ch, "exec_math");
  const b4 = getBeat(ch, "exec_metric");
  const b5 = getBeat(ch, "flywheel");
  const b6 = getBeat(ch, "kirkland");

  const s1 = evenSlices(b1.durationFrames, 4);
  const s2 = evenSlices(b2.durationFrames, 5);
  const s3 = evenSlices(b3.durationFrames, 3);
  const s4 = evenSlices(b4.durationFrames, 5);
  const s5 = evenSlices(b5.durationFrames, 4);
  const s6 = evenSlices(b6.durationFrames, 5);

  const dipSeventy = b4.startFrame + Math.max(12, wordCueLocal(ch, b4, "seventy", 30));
  const sfxCues = buildBeatSfx(ch.beats, [
    { frame: b1.startFrame + s1[1].start + 10, src: "audio/ep01/sfx_receipt_print.wav", volume: 0.36, durationFrames: 36 },
    { frame: b2.startFrame + s2[1].start + 12, src: "audio/ep01/sfx_cha_ching.wav", volume: 0.34, durationFrames: 26 },
    { frame: dipSeventy + 12, src: "audio/ep01/sfx_punch_hit.wav", volume: 0.45, durationFrames: 24 },
    { frame: b6.startFrame + s6[1].start + 16, src: "audio/ep01/sfx_marker_squeak.wav", volume: 0.44, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={ch.voSrc}
        bgmSrc={ch.bgmSrc}
        totalFrames={ch.durationFrames}
        bgmIntroVol={0.2}
        bgmUnderVoVol={0.14}
        bgmOutroVol={0.2}
        silenceDips={[{ startFrame: Math.max(0, dipSeventy - 14), endFrame: dipSeventy + 2, fadeFrames: 4 }]}
        sfxCues={sfxCues}
      />

      {/* B1: fee_hike_open */}
      <Sequence from={b1.startFrame + s1[0].start} durationInFrames={s1[0].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_06_card.mp4" mode="fullbleed" startFrom={18} kicker="CHAPTER 05  ·  SEPT 1, 2024" badgeText="Fee Hike Day" badgeSub="High-octane fuel into the vault." />
      </Sequence>
      <Sequence from={b1.startFrame + s1[1].start} durationInFrames={s1[1].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s1[1].dur} entry="drop-up">
            <ThermalReceipt
              header="US & CANADA FEE UPDATE"
              subHeader="EFFECTIVE SEPTEMBER 1, 2024"
              items={[
                { label: "GOLD STAR", price: "$60 → $65", sublabel: "+$5/year (42¢/month)" },
                { label: "EXECUTIVE TIER", price: "$120 → $130", sublabel: "+$10/year (83¢/month)" },
              ]}
              highlightIndex={1}
              highlightStartFrame={22}
              circleIndex={1}
              circleStartFrame={30}
              printStartFrame={-4}
              framesPerLine={12}
              x={160}
              y={210}
              width={780}
              rotationDeg={-1.5}
            />
            <RedPenNote text={"First increase\nin 7 years!"} x={1060} y={320} startFrame={22} fontSize={84} rotationDeg={-3.5} maxWidth={600} />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b1.startFrame + s1[2].start} durationInFrames={s1[2].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_07_crowd.mp4" mode="split" side="right" startFrom={18} kicker="STICKY BASE" markerNote="Barely a ripple">
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 82, right: 64, top: 260 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, color: NBE_COLORS.red }}>7-YEAR WAIT</div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 66, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.05, marginTop: 14 }}>Wait until inflation makes $5 feel tiny — then pull the lever.</div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>
      <Sequence from={b1.startFrame + s1[3].start} durationInFrames={s1[3].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s1[3].dur} entry="desk-settle">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 104, fontWeight: 900, color: NBE_COLORS.ink }}>+$5 / year = <span style={{ color: NBE_COLORS.red }}>42¢ / month.</span></div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* B2: fee_jump */}
      <Sequence from={b2.startFrame + s2[0].start} durationInFrames={s2[0].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s2[0].dur} entry="punch-zoom">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3, color: NBE_COLORS.muted }}>WHO CANCELS OVER</div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 184, fontWeight: 900, color: NBE_COLORS.ink, marginTop: 48 }}>
                  <RedPenWrap mode="circle" startFrame={14} durationFrames={12} strokeWidth={9} padX={34} padY={12}>42¢/mo?</RedPenWrap>
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 70, fontWeight: 700, color: NBE_COLORS.red, marginTop: 48 }}>Almost nobody.</div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b2.startFrame + s2[1].start} durationInFrames={s2[1].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s2[1].dur} entry="drop-up">
            <MarkerChart
              title="Membership Fee Revenue Surge"
              subtitle="Audited Costco Form 10-K ($ Billions)"
              x={180}
              y={132}
              width={1120}
              height={800}
              maxValue={6.4}
              data={[
                { label: "FY2024", value: 4.83, displayValue: "$4.83B" },
                { label: "FY2025", value: 5.32, displayValue: "$5.32B", isRed: true },
              ]}
            />
            <RedPenNote text={"+10.3% YoY\n(+$495M!)"} x={1350} y={320} startFrame={22} fontSize={82} rotationDeg={-3} maxWidth={460} />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b2.startFrame + s2[2].start} durationInFrames={s2[2].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_15_cash_fan.mp4" mode="split" side="left" startFrom={12} kicker="PURE FLOW-THROUGH" markerNote="Straight to profit">
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 78, right: 64, top: 260 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, color: NBE_COLORS.red }}>INCREMENTAL COST</div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 72, fontWeight: 900, color: NBE_COLORS.ink, lineHeight: 1.05, marginTop: 14 }}>Zero extra freight. Zero extra labor. Zero extra shelf space.</div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>
      <Sequence from={b2.startFrame + s2[3].start} durationInFrames={s2[3].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s2[3].dur} entry="whip-right">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 84, fontWeight: 900, color: NBE_COLORS.ink, textAlign: "center", maxWidth: 1320 }}>
                Multiply 42¢/month × 81M households ={" "}
                <RedPenWrap mode="highlighter" startFrame={14} durationFrames={12} color="rgba(255,212,59,0.75)">nearly pure profit.</RedPenWrap>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b2.startFrame + s2[4].start} durationInFrames={s2[4].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_14_cash_bills.mp4" mode="fullbleed" startFrom={16} kicker="PRICING POWER" badgeText="+$495M YoY" badgeSub="From $4.83B to $5.32B." />
      </Sequence>

      {/* B3: exec_math */}
      <Sequence from={b3.startFrame + s3[0].start} durationInFrames={s3[0].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s3[0].dur} entry="whip-left">
            <PhotoCutout src="media/nbe/exec_card_cutout.png" x={110} y={240} width={640} startFrame={4} rotationDeg={-4} stickerBorderPx={12} />
            <div style={{ position: "absolute", left: 860, top: 220, right: 92 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.6, color: NBE_COLORS.red }}>CONSUMER UPGRADE MATH</div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: NBE_COLORS.ink, marginTop: 14, lineHeight: 1.05 }}>$65 extra fee ÷ 2% reward</div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 64, fontWeight: 800, color: NBE_COLORS.red, marginTop: 22 }}>
                = <AnimatedNumberRoll from={0} to={3250} startFrame={14} durationFrames={24} prefix="$" suffix="/yr" />
              </div>
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b3.startFrame + s3[1].start} durationInFrames={s3[1].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s3[1].dur} entry="punch-zoom">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3, color: NBE_COLORS.muted }}>BREAKEVEN MONTHLY SPEND</div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 176, fontWeight: 900, color: NBE_COLORS.ink, marginTop: 12 }}>
                  <RedPenWrap mode="underline" startFrame={12} durationFrames={12} strokeWidth={10}>$271/mo</RedPenWrap>
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 66, fontWeight: 700, color: NBE_COLORS.red, marginTop: 26 }}>Easy for one family grocery run.</div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b3.startFrame + s3[2].start} durationInFrames={s3[2].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_06_card.mp4" mode="split" side="left" startFrom={30} kicker="2% REWARD HOOK" markerNote="Upgrade trap?">
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 78, right: 64, top: 270 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.05 }}>Once you upgrade, you feel pressured to spend everything here.</div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      {/* B4: exec_metric */}
      <Sequence from={b4.startFrame + s4[0].start} durationInFrames={s4[0].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s4[0].dur} entry="drop-up">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3, color: NBE_COLORS.red }}>FY2025 EXECUTIVE HOUSEHOLDS</div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 168, fontWeight: 900, color: NBE_COLORS.ink, marginTop: 12 }}>38.7M</div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 28, color: NBE_COLORS.muted, marginTop: 10 }}>Up from 35.4M in FY2024 (+9.3% YoY)</div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b4.startFrame + s4[1].start} durationInFrames={s4[1].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s4[1].dur} entry="whip-right">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 88, fontWeight: 900, color: NBE_COLORS.ink, textAlign: "center" }}>
                Less than HALF of paid members...
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 78, color: NBE_COLORS.red, marginTop: 22 }}>Wait for the sales share.</div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b4.startFrame + s4[2].start} durationInFrames={s4[2].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s4[2].dur} entry="punch-zoom" punchAtFrame={20} punchBoost={0.045}>
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3, color: NBE_COLORS.red }}>EXECUTIVE SHARE OF WORLDWIDE NET SALES</div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 204, fontWeight: 900, color: NBE_COLORS.red, lineHeight: 0.96, marginTop: 48 }}>
                  <RedPenWrap mode="circle" startFrame={16} durationFrames={12} strokeWidth={10} padX={34} padY={12}>73.6%</RedPenWrap>
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 66, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 52 }}>Straight from the FY2025 Form 10-K.</div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b4.startFrame + s4[3].start} durationInFrames={s4[3].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_02_cart.mp4" mode="fullbleed" startFrom={10} kicker="POWER LAW" badgeText="73.6% Sales" badgeSub="Driven by 38.7M upgraded cards." />
      </Sequence>
      <Sequence from={b4.startFrame + s4[4].start} durationInFrames={s4[4].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s4[4].dur} entry="drop-up">
            <MarkerChart
              title="The Executive Skew"
              subtitle="FY2025 Form 10-K Concentration"
              x={180}
              y={140}
              width={1540}
              height={790}
              maxValue={88}
              data={[
                { label: "Share of Paid Households (38.7M / 81M)", value: 47.8, displayValue: "47.8%" },
                { label: "Share of Worldwide Net Sales", value: 73.6, displayValue: "73.6%", isRed: true },
              ]}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* B5: flywheel */}
      <Sequence from={b5.startFrame + s5[0].start} durationInFrames={s5[0].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s5[0].dur} entry="drop-up">
            <div style={{ position: "absolute", left: 100, right: 100, top: 190 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 3, color: NBE_COLORS.red }}>BEHAVIORAL ECONOMICS · THE FLYWHEEL</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 22, marginTop: 42 }}>
                {[["1", "PREPAY $130", "Sunk cost locked upfront"], ["2", "TRACK 2%", "Reward check grows weekly"], ["3", "CONCENTRATE", "Skip rival supermarkets"], ["4", "AUTO-RENEW", "92.3% stay locked in"]].map(([n, t, d], i) => (
                  <div key={i} style={{ backgroundColor: i === 3 ? "#FFF9F8" : NBE_COLORS.receipt, border: `3px solid ${i === 3 ? NBE_COLORS.red : NBE_COLORS.ink}`, padding: "36px 26px" }}>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 800, color: i === 3 ? NBE_COLORS.red : NBE_COLORS.muted }}>STEP 0{n}</div>
                    <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 38, fontWeight: 900, color: i === 3 ? NBE_COLORS.red : NBE_COLORS.ink, marginTop: 14 }}>{t}</div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, color: NBE_COLORS.inkSoft, marginTop: 12 }}>{d}</div>
                  </div>
                ))}
              </div>
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b5.startFrame + s5[1].start} durationInFrames={s5[1].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_04_shelves.mp4" mode="split" side="right" startFrom={22} kicker="SUNK COST LOCK" markerNote="No drifting away">
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 82, right: 64, top: 270 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.05 }}>Every dollar spent at a rival feels like leaving cashback behind.</div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>
      <Sequence from={b5.startFrame + s5[2].start} durationInFrames={s5[2].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s5[2].dur} entry="whip-left">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 94, fontWeight: 700, color: NBE_COLORS.red, textAlign: "center", maxWidth: 1240, transform: "rotate(-2deg)" }}>
                Sunk cost turns groceries into a self-reinforcing loop.
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b5.startFrame + s5[3].start} durationInFrames={s5[3].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_07_crowd.mp4" mode="fullbleed" startFrom={24} kicker="HABIT ENGINE" badgeText="Weekend Loop" badgeSub="And Kirkland seals the exit." />
      </Sequence>

      {/* B6: kirkland */}
      <Sequence from={b6.startFrame + s6[0].start} durationInFrames={s6[0].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_17_cardboard_box.mp4" mode="split" side="left" kicker="PRIVATE LABEL" markerNote="House brand moat">
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 78, right: 64, top: 250 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, color: NBE_COLORS.red }}>KIRKLAND SIGNATURE</div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 72, fontWeight: 900, color: NBE_COLORS.ink, lineHeight: 1.05, marginTop: 14 }}>The quiet amplifier down every single aisle.</div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>
      <Sequence from={b6.startFrame + s6[1].start} durationInFrames={s6[1].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s6[1].dur} entry="drop-up">
            <PhotoCutout src="media/nbe/kirkland_pallet_cutout.png" x={110} y={175} width={680} startFrame={4} rotationDeg={-2.5} stickerBorderPx={12} />
            <div style={{ position: "absolute", left: 880, top: 220, right: 92 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.5, color: NBE_COLORS.red }}>COSTCO FY2025 FORM 10-K</div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 122, fontWeight: 900, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 48 }}>
                <RedPenWrap mode="circle" startFrame={16} durationFrames={12} strokeWidth={8} padX={24} padY={8}>15%–20%</RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 64, fontWeight: 700, color: NBE_COLORS.red, marginTop: 48 }}>Member savings + HIGHER margin.</div>
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b6.startFrame + s6[2].start} durationInFrames={s6[2].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s6[2].dur} entry="whip-right">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 88, fontWeight: 900, color: NBE_COLORS.ink }}>No TV ads. No celebrity deals.</div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 78, fontWeight: 700, color: NBE_COLORS.red, marginTop: 24 }}>Pure concentrated pallet volume.</div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b6.startFrame + s6[3].start} durationInFrames={s6[3].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_08_factory.mp4" mode="fullbleed" startFrom={18} kicker="SWITCHING COST" badgeText="One Label Lock-In" badgeSub="Harder to ever cancel that card." />
      </Sequence>
      <Sequence from={b6.startFrame + s6[4].start} durationInFrames={s6[4].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s6[4].dur} entry="desk-settle">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 4, color: NBE_COLORS.muted }}>NEXT: CHAPTER 06</div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 88, fontWeight: 900, color: NBE_COLORS.ink, marginTop: 14 }}>The $4.5B Interest-Free Cash Float</div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
