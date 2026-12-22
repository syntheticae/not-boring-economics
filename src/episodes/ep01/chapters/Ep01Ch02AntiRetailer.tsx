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

export const brollDurationFrames = 1425;

export const Ep01Ch02AntiRetailer: React.FC = () => {
  const ch = getEp01Chapter("ch02");
  const b1 = getBeat(ch, "supermarket_40k");
  const b2 = getBeat(ch, "costco_4k");
  const b3 = getBeat(ch, "focus_math");
  const b4 = getBeat(ch, "bare_bones");
  const b5 = getBeat(ch, "markup_cap");
  const b6 = getBeat(ch, "peer_chart");
  const b7 = getBeat(ch, "costco_margin");

  const s1 = evenSlices(b1.durationFrames, 3);
  const s2 = evenSlices(b2.durationFrames, 4);
  const s3 = evenSlices(b3.durationFrames, 5);
  const s4 = evenSlices(b4.durationFrames, 3);
  const s5 = evenSlices(b5.durationFrames, 7);
  const s6 = evenSlices(b6.durationFrames, 3);
  const s7 = evenSlices(b7.durationFrames, 4);

  const dipEleven = b7.startFrame + Math.max(12, wordCueLocal(ch, b7, "eleven", 20));
  const sfxCues = buildBeatSfx(ch.beats, [
    { frame: b2.startFrame + s2[3].start + 12, src: "audio/ep01/sfx_receipt_print.wav", volume: 0.36, durationFrames: 36 },
    { frame: b5.startFrame + s5[1].start + 18, src: "audio/ep01/sfx_marker_squeak.wav", volume: 0.4, durationFrames: 18 },
    { frame: b6.startFrame + 16, src: "audio/ep01/sfx_paper_slide.wav", volume: 0.36, durationFrames: 16 },
    { frame: dipEleven + 14, src: "audio/ep01/sfx_punch_hit.wav", volume: 0.42, durationFrames: 24 },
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
        silenceDips={[{ startFrame: Math.max(0, dipEleven - 14), endFrame: dipEleven + 2, fadeFrames: 4 }]}
        sfxCues={sfxCues}
      />

      {/* B1: supermarket_40k */}
      <Sequence from={b1.startFrame + s1[0].start} durationInFrames={s1[0].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_04_shelves.mp4" mode="fullbleed" kicker="CHAPTER 02  ·  THE ANTI-RETAILER RULE" badgeText="40,000 SKUs" badgeSub="Inside a typical supermarket." />
      </Sequence>
      <Sequence from={b1.startFrame + s1[1].start} durationInFrames={s1[1].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s1[1].dur} entry="punch-zoom">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3, color: NBE_COLORS.muted }}>TRADITIONAL GROCERY AISLE</div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 132, fontWeight: 900, color: NBE_COLORS.ink, marginTop: 12 }}>
                  <RedPenWrap mode="strike" startFrame={22} durationFrames={12} strokeWidth={12} padX={16}>30K–40K</RedPenWrap>
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 64, fontWeight: 700, color: NBE_COLORS.red, marginTop: 18 }}>12 ketchups. 18 pasta shapes. Dead rent.</div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b1.startFrame + s1[2].start} durationInFrames={s1[2].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_02_cart.mp4" mode="split" side="left" startFrom={15} kicker="SHELF RENT" markerNote="Slow bottles...">
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 76, right: 64, top: 270 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.5, color: NBE_COLORS.red }}>THE HIDDEN COST</div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 68, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.04, marginTop: 16 }}>Endless variety pays rent while waiting to expire.</div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      {/* B2: costco_4k */}
      <Sequence from={b2.startFrame + s2[0].start} durationInFrames={s2[0].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_01_warehouse.mp4" mode="split" side="right" kicker="GLOBAL FOOTPRINT" markerNote="Big concrete box">
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 82, right: 56, top: 240 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.4, color: NBE_COLORS.red }}>FY2025 WAREHOUSES</div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 156, fontWeight: 900, color: NBE_COLORS.ink, lineHeight: 1.0, marginTop: 8 }}>
                <AnimatedNumberRoll from={0} to={914} startFrame={6} durationFrames={28} decimals={0} />
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 58, fontWeight: 700, color: NBE_COLORS.red, marginTop: 18 }}>Across 14 countries &amp; territories.</div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>
      <Sequence from={b2.startFrame + s2[1].start} durationInFrames={s2[1].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s2[1].dur} entry="whip-left">
            <div style={{ position: "absolute", left: 100, top: 130, right: 100 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 3, color: NBE_COLORS.red }}>COSTCO FY2025 FORM 10-K · STORE MAP</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 28, marginTop: 44 }}>
                {[
                  { k: "UNITED STATES", v: "618", sub: "Core profit anchor" },
                  { k: "CANADA", v: "109", sub: "Highest renewal region" },
                  { k: "INTL (12 MKTS)", v: "187", sub: "MX, JP, UK, KR, AU & more" },
                ].map((c, idx) => (
                  <div key={idx} style={{ backgroundColor: NBE_COLORS.receipt, border: `2.5px solid ${NBE_COLORS.ink}`, borderTop: `10px solid ${idx === 0 ? NBE_COLORS.red : NBE_COLORS.ink}`, padding: "36px 34px", boxShadow: "0 20px 42px rgba(17,17,17,0.10)" }}>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, fontWeight: 700, letterSpacing: 2, color: NBE_COLORS.muted }}>{c.k}</div>
                    <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 96, fontWeight: 900, color: idx === 0 ? NBE_COLORS.red : NBE_COLORS.ink, marginTop: 12 }}>{c.v}</div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, color: NBE_COLORS.inkSoft, marginTop: 10 }}>{c.sub}</div>
                  </div>
                ))}
              </div>
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b2.startFrame + s2[2].start} durationInFrames={s2[2].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_08_factory.mp4" mode="fullbleed" kicker="CATALOG DISCIPLINE" badgeText="< 4,000 SKUs" badgeSub="Inside every giant concrete box." />
      </Sequence>
      <Sequence from={b2.startFrame + s2[3].start} durationInFrames={s2[3].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s2[3].dur} entry="drop-up">
            <ThermalReceipt
              header="INVENTORY RULE"
              subHeader="COSTCO FY2025 FORM 10-K"
              items={[
                { label: "AVG SUPERMARKET", price: "35,000", muted: true },
                { label: "CUT BY ~90%", price: "−31,000", muted: true },
                { label: "COSTCO ACTIVE SKUs", price: "< 4,000", sublabel: "Printed directly in the 10-K" },
              ]}
              highlightIndex={2}
              highlightStartFrame={16}
              circleIndex={2}
              circleStartFrame={24}
              printStartFrame={-6}
              framesPerLine={10}
              x={160}
              y={170}
              width={740}
              rotationDeg={-1.5}
            />
            <RedPenNote text={"Ten times fewer\nproducts.\nTen times the power."} x={1020} y={320} startFrame={22} fontSize={74} rotationDeg={-3} maxWidth={680} />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* B3: focus_math */}
      <Sequence from={b3.startFrame + s3[0].start} durationInFrames={s3[0].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s3[0].dur} entry="whip-right">
            <div style={{ position: "absolute", left: 96, top: 200, width: 900 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.6, color: NBE_COLORS.red }}>AVG NET SALES PER WAREHOUSE</div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 152, fontWeight: 900, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 48 }}>
                <RedPenWrap mode="circle" startFrame={24} durationFrames={14} strokeWidth={8} padX={26} padY={10}>
                  <AnimatedNumberRoll from={0} to={295} startFrame={4} durationFrames={28} prefix="$" suffix="M" />
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 64, fontWeight: 700, color: NBE_COLORS.red, marginTop: 48 }}>Why reject 90% of a grocery store?</div>
            </div>
            <PhotoCutout src="media/nbe/warehouse_cutout.png" x={1080} y={300} width={720} startFrame={8} rotationDeg={2.5} stickerBorderPx={12} />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b3.startFrame + s3[1].start} durationInFrames={s3[1].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s3[1].dur} entry="desk-settle">
            <MarkerChart
              title="Volume Loves Focus"
              subtitle="Relative Buying Power Per Active SKU"
              x={140}
              y={150}
              width={1000}
              height={760}
              maxValue={12}
              data={[
                { label: "Normal Supermarket (40K SKUs)", value: 1.0, displayValue: "1×" },
                { label: "Costco Warehouse (<4K SKUs)", value: 10.0, displayValue: "10×", isRed: true },
              ]}
            />
            <RedPenNote text={"Same demand.\n10× larger\npurchase orders."} x={1230} y={320} startFrame={28} fontSize={72} rotationDeg={-3} maxWidth={560} />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b3.startFrame + s3[2].start} durationInFrames={s3[2].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_16_cargo_port.mp4" mode="split" side="left" kicker="BUYING SCALE" markerNote="Buy the harvest!">
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 76, right: 60, top: 260 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.5, color: NBE_COLORS.red }}>WHOLESALE LEVERAGE</div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 66, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.05, marginTop: 14 }}>Forget 20 pallets of olive oil. Buy the entire seasonal harvest.</div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>
      <Sequence from={b3.startFrame + s3[3].start} durationInFrames={s3[3].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s3[3].dur} entry="drop-up">
            <PhotoCutout src="media/nbe/kirkland_pallet_cutout.png" x={110} y={175} width={720} startFrame={4} rotationDeg={-2.5} stickerBorderPx={12} />
            <div style={{ position: "absolute", left: 920, top: 270, right: 92 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.6, color: NBE_COLORS.red }}>SUPPLIER POWER SHIFT</div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 72, fontWeight: 900, color: NBE_COLORS.ink, lineHeight: 1.02, marginTop: 16 }}>Vendors don&apos;t negotiate price.</div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 68, fontWeight: 700, color: NBE_COLORS.red, marginTop: 22 }}>They fight to keep one pallet slot.</div>
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b3.startFrame + s3[4].start} durationInFrames={s3[4].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s3[4].dur} entry="desk-settle">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
              <div style={{ width: 1220, backgroundColor: NBE_COLORS.receipt, border: `3px solid ${NBE_COLORS.ink}`, padding: "54px 66px", boxShadow: "0 26px 52px rgba(17,17,17,0.12)" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 3, color: NBE_COLORS.red }}>THE CONCENTRATION EQUATION</div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 76, fontWeight: 900, color: NBE_COLORS.ink, marginTop: 18, lineHeight: 1.06 }}>
                  1 precious concrete slot ={" "}
                  <RedPenWrap mode="highlighter" startFrame={14} durationFrames={14} color="rgba(255,212,59,0.72)">instant global volume.</RedPenWrap>
                </div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* B4: bare_bones */}
      <Sequence from={b4.startFrame + s4[0].start} durationInFrames={s4[0].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_05_forklift.mp4" mode="split" side="right" startFrom={18} kicker="ZERO FRILLS" markerNote="Straight off the truck">
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 84, right: 64, top: 260 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.5, color: NBE_COLORS.red }}>WAREHOUSE PHYSICS</div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 66, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.05, marginTop: 14 }}>Forklifts drop pallets straight onto the sales floor.</div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>
      <Sequence from={b4.startFrame + s4[1].start} durationInFrames={s4[1].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s4[1].dur} entry="whip-left">
            <div style={{ position: "absolute", left: 120, right: 120, top: 180 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 3, color: NBE_COLORS.red }}>EVERY WASTED PENNY STRIPPED</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28, marginTop: 36 }}>
                {["Unpolished concrete slabs", "Exposed steel rafters", "No back-room double handling", "Zero fancy store music"].map((item, i) => (
                  <div key={i} style={{ backgroundColor: NBE_COLORS.receipt, border: `2.5px solid ${NBE_COLORS.ink}`, borderLeft: `10px solid ${NBE_COLORS.red}`, padding: "32px 34px", fontFamily: NBE_FONTS.serif, fontSize: 40, fontWeight: 800, color: NBE_COLORS.ink }}>
                    ✕  {item}
                  </div>
                ))}
              </div>
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b4.startFrame + s4[2].start} durationInFrames={s4[2].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_09_truck_aerial.mp4" mode="fullbleed" kicker="DIRECT LOGISTICS" badgeText="Truck → Pallet" badgeSub="No stockroom middlemen." />
      </Sequence>

      {/* B5: markup_cap */}
      <Sequence from={b5.startFrame + s5[0].start} durationInFrames={s5[0].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s5[0].dur} entry="punch-zoom">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
              <div style={{ textAlign: "center", maxWidth: 1260 }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3, color: NBE_COLORS.red }}>BREAKING RETAIL&apos;S GOLDEN RULE</div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 88, fontWeight: 900, color: NBE_COLORS.ink, marginTop: 18, lineHeight: 1.04 }}>
                  Most chains price for <RedPenWrap mode="strike" startFrame={16} durationFrames={12} strokeWidth={10}>maximum margin.</RedPenWrap>
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 70, fontWeight: 700, color: NBE_COLORS.red, marginTop: 22 }}>Costco enforces a hard ceiling.</div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b5.startFrame + s5[1].start} durationInFrames={s5[1].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s5[1].dur} entry="drop-up">
            <div style={{ position: "absolute", left: 100, right: 100, top: 132 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, letterSpacing: 2.5, color: "#FFFFFF", backgroundColor: NBE_COLORS.ink, display: "inline-block", padding: "8px 18px" }}>
                EXECUTIVE PHILOSOPHY · INTERVIEWS (NOT A PRINTED 10-K CLAUSE)
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, marginTop: 42 }}>
                <div style={{ backgroundColor: NBE_COLORS.receipt, border: `3px solid ${NBE_COLORS.ink}`, padding: "48px 50px", boxShadow: "0 22px 44px rgba(17,17,17,0.12)" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, color: NBE_COLORS.muted, letterSpacing: 2 }}>NATIONAL BRANDS CAP</div>
                  <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 150, fontWeight: 900, color: NBE_COLORS.ink, lineHeight: 1.0, marginTop: 12 }}>~14%</div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 24, color: NBE_COLORS.inkSoft, marginTop: 14 }}>Reported max markup described by co-founder Jim Sinegal.</div>
                </div>
                <div style={{ backgroundColor: "#FFF9F8", border: `3.5px solid ${NBE_COLORS.red}`, padding: "48px 50px", boxShadow: "0 22px 44px rgba(215,38,30,0.14)" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, color: NBE_COLORS.red, letterSpacing: 2 }}>KIRKLAND SIGNATURE CAP</div>
                  <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 150, fontWeight: 900, color: NBE_COLORS.red, lineHeight: 1.0, marginTop: 48 }}>
                    <RedPenWrap mode="circle" startFrame={22} durationFrames={14} strokeWidth={7} padX={24} padY={10}>~15%</RedPenWrap>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 24, color: NBE_COLORS.inkSoft, marginTop: 48 }}>Higher savings for members, stronger margin than branded rivals.</div>
                </div>
              </div>
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b5.startFrame + s5[2].start} durationInFrames={s5[2].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_04_shelves.mp4" mode="split" side="left" startFrom={25} kicker="PASS-THROUGH" markerNote="No pocketing spreads">
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 76, right: 60, top: 270 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.5, color: NBE_COLORS.red }}>WHOLESALE DROP</div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.06, marginTop: 14 }}>When vendor cost falls, the shelf tag drops right with it.</div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>
      <Sequence from={b5.startFrame + s5[3].start} durationInFrames={s5[3].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s5[3].dur} entry="desk-settle">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
              <div style={{ maxWidth: 1240, borderLeft: `12px solid ${NBE_COLORS.red}`, paddingLeft: 48 }}>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 68, fontStyle: "italic", fontWeight: 600, color: NBE_COLORS.ink, lineHeight: 1.18 }}>
                  &ldquo;When a vendor lowers its price, pass the drop straight to the member.&rdquo;
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.4, color: NBE_COLORS.muted, marginTop: 26 }}>
                  SOURCE: REPORTED CO-FOUNDER INTERVIEWS · JIM SINEGAL ERA PHILOSOPHY
                </div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b5.startFrame + s5[4].start} durationInFrames={s5[4].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s5[4].dur} entry="whip-right">
            <ThermalReceipt
              header="MARKUP CHECK"
              subHeader="ILLUSTRATIVE $10.00 WHOLESALE ITEM"
              items={[
                { label: "SUPPLIER COST", price: "$10.00" },
                { label: "COSTCO CEILING (14%)", price: "$11.40", sublabel: "Strict price-drop pass-through" },
                { label: "TYPICAL RETAIL (~25%)", price: "$12.50", muted: true },
              ]}
              circleIndex={1}
              circleStartFrame={18}
              printStartFrame={-60}
              framesPerLine={2}
              x={540}
              y={170}
              width={840}
              rotationDeg={-1.2}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b5.startFrame + s5[5].start} durationInFrames={s5[5].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_10_truck_straight.mp4" mode="split" side="right" kicker="DISCIPLINE" markerNote="Zero fat spread">
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 82, right: 64, top: 270 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.4, color: NBE_COLORS.red }}>UNMISTAKABLE RESULT</div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.05, marginTop: 14 }}>Shoppers stop comparison-shopping when they trust your margin cap.</div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>
      <Sequence from={b5.startFrame + s5[6].start} durationInFrames={s5[6].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s5[6].dur} entry="desk-settle">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3, color: NBE_COLORS.red }}>NOW CHECK THE AUDITED FILINGS</div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 96, fontWeight: 900, color: NBE_COLORS.ink, marginTop: 14 }}>Does it show up in the 10-K?</div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 70, fontWeight: 700, color: NBE_COLORS.red, marginTop: 18 }}>Brace for the shockwave.</div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* B6: peer_chart */}
      <Sequence from={b6.startFrame + s6[0].start} durationInFrames={s6[0].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s6[0].dur} entry="drop-up">
            <MarkerChart
              title="FY2025 Gross Margin Showdown"
              subtitle="Audited Retail Peer Form 10-K Filings"
              x={160}
              y={132}
              width={1580}
              height={820}
              maxValue={32}
              data={[
                { label: "Kroger", value: 22.9, displayValue: "22.9%" },
                { label: "Walmart", value: 24.9, displayValue: "24.9%" },
                { label: "Target", value: 27.9, displayValue: "27.9%" },
                { label: "Costco", value: 11.1, displayValue: "11.1%", isRed: true },
              ]}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b6.startFrame + s6[1].start} durationInFrames={s6[1].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_13_office_ledger.mp4" mode="split" side="left" kicker="PEER BENCHMARK" markerNote="Audited 10-Ks">
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 76, right: 64, top: 240 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.4, color: NBE_COLORS.red }}>GROSS MARGIN %</div>
              {[["TARGET", "27.9%"], ["WALMART", "24.9%"], ["KROGER", "22.9%"]].map(([n, v], i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", fontFamily: NBE_FONTS.mono, fontSize: 42, fontWeight: 700, color: NBE_COLORS.ink, borderBottom: `2px solid ${NBE_COLORS.rule}`, padding: "22px 0" }}>
                  <span>{n}</span><span>{v}</span>
                </div>
              ))}
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>
      <Sequence from={b6.startFrame + s6[2].start} durationInFrames={s6[2].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s6[2].dur} entry="desk-settle">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 82, fontWeight: 900, color: NBE_COLORS.ink }}>Every rival sits between <span style={{ color: NBE_COLORS.muted }}>23% and 28%.</span></div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* B7: costco_margin */}
      <Sequence from={b7.startFrame + s7[0].start} durationInFrames={s7[0].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s7[0].dur} entry="punch-zoom" punchAtFrame={26} punchBoost={0.04}>
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3, color: NBE_COLORS.red }}>COSTCO MERCHANDISE GROSS MARGIN</div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 196, fontWeight: 900, color: NBE_COLORS.red, lineHeight: 0.96, marginTop: 48 }}>
                  <RedPenWrap mode="circle" startFrame={24} durationFrames={12} strokeWidth={10} padX={34} padY={14}>11.1%</RedPenWrap>
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 70, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 48 }}>Less than HALF of every major rival.</div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b7.startFrame + s7[1].start} durationInFrames={s7[1].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s7[1].dur} entry="whip-left">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
              <div style={{ maxWidth: 1220, textAlign: "center" }}>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 80, fontWeight: 900, color: NBE_COLORS.ink, lineHeight: 1.06 }}>
                  On a spreadsheet: <RedPenWrap mode="strike" startFrame={16} durationFrames={12} strokeWidth={10}>retail suicide.</RedPenWrap>
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 78, fontWeight: 700, color: NBE_COLORS.red, marginTop: 26 }}>In reality: an unbreakable moat.</div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b7.startFrame + s7[2].start} durationInFrames={s7[2].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_07_crowd.mp4" mode="fullbleed" startFrom={14} kicker="COMPETITIVE MOAT" badgeText="Price-Floor Trap" badgeSub="Cluttered rivals can't survive down here." />
      </Sequence>
      <Sequence from={b7.startFrame + s7[3].start} durationInFrames={s7[3].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s7[3].dur} entry="desk-settle">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 4, color: NBE_COLORS.muted }}>NEXT: CHAPTER 03</div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 88, fontWeight: 900, color: NBE_COLORS.ink, marginTop: 14 }}>The $1.50 Hot Dog &amp; $4.99 Chicken</div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
