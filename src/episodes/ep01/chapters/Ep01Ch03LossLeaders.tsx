import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { AnimatedNumberRoll } from "../../../components/nbe/AnimatedNumberRoll";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MultiAngleShotDirector } from "../../../components/nbe/MultiAngleShotDirector";
import { PhotoCutout } from "../../../components/nbe/PhotoCutout";
import { RedPenNote, RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { buildBeatSfx, evenSlices, getBeat, getEp01Chapter, wordCueLocal } from "./chapterHelpers";

export const brollDurationFrames = 1568;

export const Ep01Ch03LossLeaders: React.FC = () => {
  const ch = getEp01Chapter("ch03");
  const b1 = getBeat(ch, "hotdog_open");
  const b2 = getBeat(ch, "inflation_receipt");
  const b3 = getBeat(ch, "sinegal_quote");
  const b4 = getBeat(ch, "hotdog_plant");
  const b5 = getBeat(ch, "fremont_plant");
  const b6 = getBeat(ch, "renewal_trust");
  const b7 = getBeat(ch, "treasure_hunt");

  const s1 = evenSlices(b1.durationFrames, 4);
  const s2 = evenSlices(b2.durationFrames, 3);
  const s3 = evenSlices(b3.durationFrames, 2);
  const s4 = evenSlices(b4.durationFrames, 4);
  const s5 = evenSlices(b5.durationFrames, 6);
  const s6 = evenSlices(b6.durationFrames, 5);
  const s7 = evenSlices(b7.durationFrames, 4);

  const dipFiveBill = b6.startFrame + Math.max(12, wordCueLocal(ch, b6, "five", 30));
  const sfxCues = buildBeatSfx(ch.beats, [
    { frame: b2.startFrame + 10, src: "audio/ep01/sfx_receipt_print.wav", volume: 0.36, durationFrames: 36 },
    { frame: b3.startFrame + s3[1].start + 10, src: "audio/ep01/sfx_marker_squeak.wav", volume: 0.45, durationFrames: 18 },
    { frame: dipFiveBill + 12, src: "audio/ep01/sfx_cha_ching.wav", volume: 0.32, durationFrames: 26 },
    { frame: b7.startFrame + s7[2].start + 12, src: "audio/ep01/sfx_barcode_beep.wav", volume: 0.3, durationFrames: 14 },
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
        silenceDips={[{ startFrame: Math.max(0, dipFiveBill - 14), endFrame: dipFiveBill + 2, fadeFrames: 4 }]}
        sfxCues={sfxCues}
      />

      {/* B1: hotdog_open */}
      <Sequence from={b1.startFrame + s1[0].start} durationInFrames={s1[0].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_03_food.mp4" mode="fullbleed" kicker="CHAPTER 03  ·  THE PARADOX" badgeText="$1.50 Combo" badgeSub="Unchanged since 1985." brightness={1.18} />
      </Sequence>
      <Sequence from={b1.startFrame + s1[1].start} durationInFrames={s1[1].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s1[1].dur} entry="drop-up">
            <PhotoCutout src="media/nbe/hotdog_cutout.png" x={1140} y={190} width={580} startFrame={4} rotationDeg={4} stickerBorderPx={12} />
            <div style={{ position: "absolute", left: 100, top: 210, width: 920 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 3, color: NBE_COLORS.red }}>¼-LB BEEF HOT DOG + 20 OZ SODA</div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 168, fontWeight: 900, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 48 }}>
                <RedPenWrap mode="circle" startFrame={16} durationFrames={14} strokeWidth={9} padX={30} padY={10}>$1.50</RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 66, fontWeight: 700, color: NBE_COLORS.red, marginTop: 48 }}>40 years. Zero price hikes.</div>
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b1.startFrame + s1[2].start} durationInFrames={s1[2].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_12_grill.mp4" mode="split" side="left" startFrom={12} kicker="1985 → 2025" markerNote="Same buck fifty" brightness={1.16}>
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 78, right: 64, top: 260 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.5, color: NBE_COLORS.red }}>TIME CAPSULE</div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.05, marginTop: 14 }}>Born when Back to the Future hit theaters? You pay the exact same $1.50 today.</div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>
      <Sequence from={b1.startFrame + s1[3].start} durationInFrames={s1[3].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s1[3].dur} entry="desk-settle">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 60 }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 72, fontWeight: 700, color: NBE_COLORS.muted }}>1985: $1.50</div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 80, fontWeight: 700, color: NBE_COLORS.red }}>→</div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 112, fontWeight: 900, color: NBE_COLORS.ink }}>
                  <RedPenWrap mode="underline" startFrame={12} durationFrames={12} strokeWidth={8}>2025: $1.50</RedPenWrap>
                </div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* B2: inflation_receipt */}
      <Sequence from={b2.startFrame + s2[0].start} durationInFrames={s2[0].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s2[0].dur} entry="whip-left">
            <ThermalReceipt
              header="INFLATION CHECK"
              subHeader="40 YEARS OF US CPI ADJUSTMENT"
              items={[
                { label: "1985 COMBO PRICE", price: "$1.50" },
                { label: "CPI-ADJUSTED TODAY", price: "$4.50+", sublabel: "Standard finance textbook price" },
                { label: "ACTUAL COSTCO TAG", price: "$1.50", sublabel: "Refused to budge" },
              ]}
              strikeIndex={1}
              strikeStartFrame={24}
              circleIndex={2}
              circleStartFrame={42}
              printStartFrame={-4}
              framesPerLine={12}
              x={160}
              y={170}
              width={740}
              rotationDeg={-1.6}
            />
            <RedPenNote text={"Textbooks scream:\n\"Raise it to $2.50!\""} x={1020} y={310} startFrame={28} fontSize={74} rotationDeg={-3} maxWidth={680} />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b2.startFrame + s2[1].start} durationInFrames={s2[1].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s2[1].dur} entry="punch-zoom">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3, color: NBE_COLORS.muted }}>PRICE IT &ldquo;SHOULD&rdquo; BE</div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 168, fontWeight: 900, color: NBE_COLORS.ink, marginTop: 12 }}>
                  <RedPenWrap mode="x-strike" startFrame={16} durationFrames={14} strokeWidth={12} padX={24} padY={10}>$4.50+</RedPenWrap>
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 66, fontWeight: 700, color: NBE_COLORS.red, marginTop: 22 }}>Leaving tens of millions on the table?</div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b2.startFrame + s2[2].start} durationInFrames={s2[2].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_02_cart.mp4" mode="split" side="right" startFrom={30} kicker="TEXTBOOK VS REALITY" markerNote="Easy food profit?">
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 82, right: 64, top: 270 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.4, color: NBE_COLORS.red }}>THE TEMPTATION</div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.05, marginTop: 14 }}>Bump the combo 50¢ and collect effortless margin… or don&apos;t.</div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      {/* B3: sinegal_quote */}
      <Sequence from={b3.startFrame + s3[0].start} durationInFrames={s3[0].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s3[0].dur} entry="drop-up">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
              <div style={{ maxWidth: 1280, backgroundColor: NBE_COLORS.receipt, border: `3px solid ${NBE_COLORS.ink}`, borderTop: `12px solid ${NBE_COLORS.red}`, padding: "58px 72px", boxShadow: "0 26px 56px rgba(17,17,17,0.14)" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 3, color: NBE_COLORS.red }}>2018 INTERVIEW · FORMER CEO CRAIG JELINEK</div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 62, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 1.18, marginTop: 22 }}>
                  Asked co-founder Jim Sinegal about raising the hot dog price.
                </div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b3.startFrame + s3[1].start} durationInFrames={s3[1].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s3[1].dur} entry="punch-zoom">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 3.4, color: NBE_COLORS.muted }}>SINEGAL&apos;S RESPONSE</div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 148, fontStyle: "italic", fontWeight: 800, color: NBE_COLORS.ink, marginTop: 18 }}>
                  &ldquo;<RedPenWrap mode="underline" startFrame={12} durationFrames={14} strokeWidth={11} padY={10}>Figure it out.</RedPenWrap>&rdquo;
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 62, fontWeight: 700, color: NBE_COLORS.red, marginTop: 28 }}>So they rebuilt the supply chain instead.</div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* B4: hotdog_plant */}
      <Sequence from={b4.startFrame + s4[0].start} durationInFrames={s4[0].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_08_factory.mp4" mode="fullbleed" startFrom={14} kicker="VERTICAL INTEGRATION  ·  2009" badgeText="Built Their Own" badgeSub="Kirkland hot dog manufacturing plants." />
      </Sequence>
      <Sequence from={b4.startFrame + s4[1].start} durationInFrames={s4[1].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s4[1].dur} entry="whip-right">
            <div style={{ position: "absolute", left: 100, right: 100, top: 200 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 3, color: NBE_COLORS.red }}>ATTACK THE COST, NOT THE PRICE</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 28, marginTop: 42 }}>
                {[["2009", "First in-house plants launched"], ["0%", "Third-party vendor profit cut"], ["$0.001s", "Control over casing & packaging"]].map(([big, desc], i) => (
                  <div key={i} style={{ backgroundColor: NBE_COLORS.receipt, border: `2.5px solid ${NBE_COLORS.ink}`, padding: "40px 32px", boxShadow: "0 18px 36px rgba(17,17,17,0.10)" }}>
                    <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 82, fontWeight: 900, color: i === 1 ? NBE_COLORS.red : NBE_COLORS.ink }}>{big}</div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 24, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 14 }}>{desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b4.startFrame + s4[2].start} durationInFrames={s4[2].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_12_grill.mp4" mode="split" side="left" startFrom={12} kicker="IN-HOUSE LINKS" markerNote="Fractions of a cent" brightness={1.14}>
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 78, right: 64, top: 270 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.4, color: NBE_COLORS.red }}>UNIT-COST CONTROL</div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.05, marginTop: 14 }}>Own the factory, own every penny in processing &amp; packaging.</div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>
      <Sequence from={b4.startFrame + s4[3].start} durationInFrames={s4[3].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s4[3].dur} entry="desk-settle">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 82, fontWeight: 900, color: NBE_COLORS.ink, textAlign: "center", maxWidth: 1200 }}>
                Then they did the same thing to a{" "}
                <RedPenWrap mode="highlighter" startFrame={10} durationFrames={14} color="rgba(255,212,59,0.75)">$4.99 chicken.</RedPenWrap>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* B5: fremont_plant */}
      <Sequence from={b5.startFrame + s5[0].start} durationInFrames={s5[0].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_11_rotisserie.mp4" mode="fullbleed" kicker="LINCOLN PREMIUM POULTRY" badgeText="$4.99 Chicken" badgeSub="Defended by a $450M Nebraska complex." brightness={1.12} />
      </Sequence>
      <Sequence from={b5.startFrame + s5[1].start} durationInFrames={s5[1].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s5[1].dur} entry="drop-up">
            <PhotoCutout src="media/nbe/chicken_cutout.png" x={1120} y={240} width={600} startFrame={4} rotationDeg={3.5} stickerBorderPx={12} />
            <div style={{ position: "absolute", left: 100, top: 210, width: 920 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.8, color: NBE_COLORS.red }}>FREMONT, NEBRASKA COMMITMENT</div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 154, fontWeight: 900, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 14 }}>
                <AnimatedNumberRoll from={0} to={450} startFrame={4} durationFrames={26} prefix="$" suffix="M" />
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 66, fontWeight: 700, color: NBE_COLORS.red, marginTop: 22 }}>Initial dedicated poultry complex.</div>
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b5.startFrame + s5[2].start} durationInFrames={s5[2].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s5[2].dur} entry="whip-left">
            <div style={{ position: "absolute", left: 100, right: 100, top: 190 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 3, color: NBE_COLORS.red }}>VERTICAL SCALE</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, marginTop: 38 }}>
                <div style={{ backgroundColor: NBE_COLORS.receipt, border: `3px solid ${NBE_COLORS.ink}`, padding: "48px 50px" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, color: NBE_COLORS.muted, letterSpacing: 2 }}>WEEKLY PROCESSING</div>
                  <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 112, fontWeight: 900, color: NBE_COLORS.ink, marginTop: 14 }}>~2M/wk</div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 25, color: NBE_COLORS.inkSoft, marginTop: 10 }}>~100 million chickens every year</div>
                </div>
                <div style={{ backgroundColor: "#FFF9F8", border: `3.5px solid ${NBE_COLORS.red}`, padding: "48px 50px" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, color: NBE_COLORS.red, letterSpacing: 2 }}>GLOBAL ROTISSERIE SOLD</div>
                  <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 112, fontWeight: 900, color: NBE_COLORS.red, marginTop: 14 }}>150M+</div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 25, color: NBE_COLORS.inkSoft, marginTop: 10 }}>Worldwide every single year</div>
                </div>
              </div>
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b5.startFrame + s5[3].start} durationInFrames={s5[3].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_09_truck_aerial.mp4" mode="split" side="right" startFrom={18} kicker="SUPPLY CHAIN WAR" markerNote="Control the inputs">
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 82, right: 64, top: 260 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.5, color: NBE_COLORS.red }}>WHY BUILD IT?</div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.05, marginTop: 14 }}>When outside poultry spiked, Costco locked the upstream pipeline.</div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>
      <Sequence from={b5.startFrame + s5[4].start} durationInFrames={s5[4].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s5[4].dur} entry="desk-settle">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 96, fontWeight: 700, color: NBE_COLORS.red, transform: "rotate(-2deg)", textAlign: "center", maxWidth: 1200 }}>
                150 million birds a year — anchored at $4.99.
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b5.startFrame + s5[5].start} durationInFrames={s5[5].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_11_rotisserie.mp4" mode="split" side="left" startFrom={15} kicker="THE ANCHOR" markerNote="Loss-leader king" brightness={1.12}>
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 78, right: 64, top: 270 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.06 }}>Every bird protects the card renewal.</div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      {/* B6: renewal_trust */}
      <Sequence from={b6.startFrame + s6[0].start} durationInFrames={s6[0].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s6[0].dur} entry="whip-right">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
              <div style={{ maxWidth: 1240, textAlign: "center" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3, color: NBE_COLORS.red }}>THE PSYCHOLOGICAL CONTRACT</div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 82, fontWeight: 900, color: NBE_COLORS.ink, marginTop: 18, lineHeight: 1.06 }}>Not trying to get rich on your lunch.</div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b6.startFrame + s6[1].start} durationInFrames={s6[1].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_07_crowd.mp4" mode="split" side="left" startFrom={20} kicker="MEMBER TRUST" markerNote="Don't break it">
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 78, right: 64, top: 260 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.4, color: NBE_COLORS.red }}>+50¢ HIKE TRADE-OFF</div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.05, marginTop: 14 }}>Gain a few tens of millions in food court spread…</div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>
      <Sequence from={b6.startFrame + s6[2].start} durationInFrames={s6[2].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s6[2].dur} entry="punch-zoom" punchAtFrame={18} punchBoost={0.04}>
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3, color: NBE_COLORS.red }}>OR THREATEN</div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 168, fontWeight: 900, color: NBE_COLORS.red, lineHeight: 1.0, marginTop: 48 }}>
                  <RedPenWrap mode="circle" startFrame={16} durationFrames={14} strokeWidth={10} padX={34} padY={12}>$5.32B</RedPenWrap>
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 66, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 48 }}>in recurring membership fees.</div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b6.startFrame + s6[3].start} durationInFrames={s6[3].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s6[3].dur} entry="desk-settle">
            <div style={{ position: "absolute", left: 100, right: 100, top: 230, display: "grid", gridTemplateColumns: "1fr 120px 1fr", alignItems: "center", gap: 20 }}>
              <div style={{ backgroundColor: NBE_COLORS.receipt, border: `2.5px solid ${NBE_COLORS.ink}`, padding: "44px 40px", textAlign: "center" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, color: NBE_COLORS.muted }}>HOT DOG +50¢</div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 72, fontWeight: 900, color: NBE_COLORS.ink, marginTop: 10 }}>~$30–50M?</div>
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 34, fontWeight: 900, textAlign: "center", color: NBE_COLORS.muted }}>VS</div>
              <div style={{ backgroundColor: "#FFF9F8", border: `3.5px solid ${NBE_COLORS.red}`, padding: "44px 40px", textAlign: "center" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, color: NBE_COLORS.red }}>TRUST MOAT</div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 72, fontWeight: 900, color: NBE_COLORS.red, marginTop: 10 }}>$5,323M</div>
              </div>
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b6.startFrame + s6[4].start} durationInFrames={s6[4].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_06_card.mp4" mode="fullbleed" startFrom={14} kicker="EASY MATH" badgeText="Protect the Card" badgeSub="Cheap lunch = priceless loyalty." />
      </Sequence>

      {/* B7: treasure_hunt */}
      <Sequence from={b7.startFrame + s7[0].start} durationInFrames={s7[0].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_02_cart.mp4" mode="fullbleed" startFrom={20} kicker="FLOOR-PLAN PSYCHOLOGY" badgeText="Back Wall Bait" badgeSub="Never placed by the front door." />
      </Sequence>
      <Sequence from={b7.startFrame + s7[1].start} durationInFrames={s7[1].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s7[1].dur} entry="drop-up">
            <div style={{ position: "absolute", left: 100, right: 100, top: 190 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 3, color: NBE_COLORS.red }}>WAREHOUSE TREASURE-HUNT ROUTE</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 22, marginTop: 46 }}>
                {[
                  { n: "01", t: "FRONT DOOR", d: "Giant TVs & tech walls" },
                  { n: "02", t: "CENTER RUN", d: "Bulk snacks & pallets" },
                  { n: "03", t: "NO SIGNAGE", d: "Shifting treasure hunt" },
                  { n: "04", t: "BACK WALL", d: "$4.99 chicken anchor", red: true },
                ].map((st, idx) => (
                  <div key={idx} style={{ backgroundColor: st.red ? "#FFF9F8" : NBE_COLORS.receipt, border: `3px solid ${st.red ? NBE_COLORS.red : NBE_COLORS.ink}`, padding: "36px 26px", boxShadow: "0 18px 36px rgba(17,17,17,0.10)" }}>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 800, color: st.red ? NBE_COLORS.red : NBE_COLORS.muted }}>{st.n} · {st.t}</div>
                    <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 36, fontWeight: 800, color: st.red ? NBE_COLORS.red : NBE_COLORS.ink, marginTop: 18, lineHeight: 1.1 }}>{st.d}</div>
                  </div>
                ))}
              </div>
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b7.startFrame + s7[2].start} durationInFrames={s7[2].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s7[2].dur} entry="punch-zoom">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 60 }}>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, color: NBE_COLORS.muted }}>WALK IN FOR</div>
                  <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 112, fontWeight: 900, color: NBE_COLORS.ink }}>$4.99</div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 88, fontWeight: 700, color: NBE_COLORS.red }}>→</div>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, color: NBE_COLORS.red }}>WALK OUT WITH</div>
                  <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 128, fontWeight: 900, color: NBE_COLORS.red }}>
                    <RedPenWrap mode="circle" startFrame={16} durationFrames={12} strokeWidth={8} padX={24} padY={10}>$200+</RedPenWrap>
                  </div>
                </div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b7.startFrame + s7[3].start} durationInFrames={s7[3].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_04_shelves.mp4" mode="split" side="right" startFrom={12} kicker="NEXT: FORM 10-K" markerNote="Open the ledger!">
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 82, right: 64, top: 270 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.5, color: NBE_COLORS.red }}>CHAPTER 04</div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.05, marginTop: 14 }}>Auditing the FY2025 Form 10-K line by line.</div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
