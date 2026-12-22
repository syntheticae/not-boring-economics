import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { AnimatedNumberRoll } from "../../../components/nbe/AnimatedNumberRoll";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { IsoDiorama } from "../../../components/nbe/IsoDiorama";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MultiAngleShotDirector } from "../../../components/nbe/MultiAngleShotDirector";
import { PhotoCutout } from "../../../components/nbe/PhotoCutout";
import { PnLStatement } from "../../../components/nbe/PnLStatement";
import { RedPenNote, RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { VisualScaleGrid } from "../../../components/nbe/VisualScaleGrid";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";

export const brollDurationFrames = 651;

/**
 * Full Ep01 Chapter 1 — Cold Open (upgraded from Milestone 1.5 preview:
 * US-signage broll_01 swap, Beat 2 printStartFrame=-4, Beat 12 cardSlamFrame=6,
 * MP3 audio beds for fast cloud render, tightened Beat 5/6/15 kinetic motion).
 */
export const Ep01Ch01ColdOpen: React.FC = () => {
  const frame = useCurrentFrame();

  // Dynamic Form 10-K row highlight stepping smoothly with narration (f867–1032)
  const pnlActiveRow =
    frame < 886
      ? 0
      : frame < 912
        ? 1
        : frame < 935
          ? 2
          : frame < 962
            ? 3
            : 4;

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      {/* Energetic Puck Narration + 118 BPM Underscore + 3 Pre-Punchline Silence Dips + Foley */}
      <CinemaAudioBedNBE
        voSrc="audio/ep01/full/ep01_ch01_vo.mp3"
        bgmSrc="audio/ep01/full/bgm_groove_main.mp3"
        totalFrames={1740}
        bgmIntroVol={0.22}
        bgmUnderVoVol={0.14}
        bgmOutroVol={0.2}
        silenceDips={[
          { startFrame: 544, endFrame: 562, fadeFrames: 5 }, // Right before "$65/yr"
          { startFrame: 1205, endFrame: 1223, fadeFrames: 5 }, // Right before "$5.32B"
          { startFrame: 1361, endFrame: 1380, fadeFrames: 5 }, // Right before "Wait a second!" / "Over half"
        ]}
        sfxCues={[
          { frame: 0, src: "audio/ep01/sfx_whoosh_tight.wav", volume: 0.34, durationFrames: 18 },
          { frame: 74, src: "audio/ep01/sfx_receipt_print.wav", volume: 0.44, durationFrames: 46 },
          { frame: 159, src: "audio/ep01/sfx_barcode_beep.wav", volume: 0.32, durationFrames: 14 },
          { frame: 210, src: "audio/ep01/sfx_marker_squeak.wav", volume: 0.45, durationFrames: 18 },
          { frame: 292, src: "audio/ep01/sfx_card_slap.wav", volume: 0.34, durationFrames: 18 },
          { frame: 406, src: "audio/ep01/sfx_paper_slide.wav", volume: 0.36, durationFrames: 16 },
          { frame: 503, src: "audio/ep01/sfx_whoosh_tight.wav", volume: 0.36, durationFrames: 16 },
          { frame: 561, src: "audio/ep01/sfx_marker_squeak.wav", volume: 0.5, durationFrames: 20 },
          { frame: 566, src: "audio/ep01/sfx_cha_ching.wav", volume: 0.28, durationFrames: 28 },
          { frame: 663, src: "audio/ep01/sfx_whoosh_tight.wav", volume: 0.32, durationFrames: 18 },
          { frame: 768, src: "audio/ep01/sfx_paper_slide.wav", volume: 0.34, durationFrames: 16 },
          { frame: 867, src: "audio/ep01/sfx_paper_slide.wav", volume: 0.38, durationFrames: 16 },
          { frame: 970, src: "audio/ep01/sfx_marker_squeak.wav", volume: 0.5, durationFrames: 20 },
          { frame: 1032, src: "audio/ep01/sfx_barcode_beep.wav", volume: 0.26, durationFrames: 16 },
          { frame: 1130, src: "audio/ep01/sfx_card_slap.wav", volume: 0.44, durationFrames: 18 },
          { frame: 1224, src: "audio/ep01/sfx_punch_hit.wav", volume: 0.46, durationFrames: 24 },
          { frame: 1252, src: "audio/ep01/sfx_cha_ching.wav", volume: 0.34, durationFrames: 28 },
          { frame: 1380, src: "audio/ep01/sfx_whoosh_tight.wav", volume: 0.38, durationFrames: 24 },
          { frame: 1479, src: "audio/ep01/sfx_whoosh_tight.wav", volume: 0.32, durationFrames: 18 },
          { frame: 1585, src: "audio/ep01/sfx_marker_squeak.wav", volume: 0.52, durationFrames: 20 },
        ]}
      />

      {/* BEAT 1 (0.0–2.4s / f0–72): ZERO BLANK-PAPER COLD OPEN — Live POV Warehouse Cart */}
      <Sequence from={0} durationInFrames={72}>
        <SplitFootageDesk
          src="media/ep01/broll/broll_01_warehouse.mp4"
          mode="fullbleed"
          kicker="COSTCO WHOLESALE  ·  FY2025 AUDIT"
          badgeText="$275B Empire"
          badgeSub="One warehouse receipt explains it all."
        />
      </Sequence>

      {/* BEAT 2 (2.4–5.3s / f72–159): Split Footage + Thermal Receipt Printing */}
      <Sequence from={72} durationInFrames={87}>
        <SplitFootageDesk
          src="media/ep01/broll/broll_02_cart.mp4"
          mode="split"
          side="left"
          kicker="EXHIBIT A"
          markerNote="Follow the receipt..."
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <ThermalReceipt
              header="WAREHOUSE CLUB"
              subHeader="MEMBER AUDIT COPY // FY2025"
              items={[
                { label: "HOT DOG + SODA", price: "$1.50", sublabel: "Unchanged since 1985" },
                { label: "ROTISSERIE CHICKEN", price: "$4.99", sublabel: "Barely breaking even" },
                { label: "MEMBERSHIP FEE", price: "$65.00", sublabel: "Paid before you shop" },
              ]}
              footer="AUDIT IN PROGRESS"
              printStartFrame={-4}
              framesPerLine={12}
              x={160}
              y={132}
              width={640}
              rotationDeg={-1.8}
            />
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      {/* BEAT 3 (5.3–9.65s / f159–290): Live Sizzling Hot Dog + $1.50 Circled */}
      <Sequence from={159} durationInFrames={131}>
        <SplitFootageDesk
          src="media/ep01/broll/broll_03_food.mp4"
          mode="fullbleed"
          kicker="LINE ONE  ·  THE HOOK"
          brightness={1.22}
          contrast={1.06}
          saturate={1.12}
        >
          <PhotoCutout
            src="media/nbe/hotdog_cutout.png"
            x={1240}
            y={200}
            width={500}
            startFrame={10}
            rotationDeg={4.5}
            stickerBorderPx={11}
          />
          <div
            style={{
              position: "absolute",
              left: 96,
              top: 516,
              backgroundColor: "rgba(255,255,255,0.96)",
              border: `3px solid ${NBE_COLORS.ink}`,
              padding: "30px 58px 34px 58px",
              boxShadow: "0 24px 50px rgba(17,19,22,0.28)",
            }}
          >
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, letterSpacing: 2, color: NBE_COLORS.muted }}>
              HOT DOG + SODA COMBO
            </div>
            <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 108, fontWeight: 900, color: NBE_COLORS.ink, lineHeight: 1.0, marginTop: 32, marginBottom: 24, paddingLeft: 14 }}>
              <RedPenWrap mode="circle" startFrame={50} durationFrames={12} color={NBE_COLORS.red} strokeWidth={7} padX={24} padY={10}>
                $1.50
              </RedPenWrap>
            </div>
            <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 56, fontWeight: 700, color: NBE_COLORS.red, marginTop: 20, transform: "rotate(-2deg)" }}>
              Same price since 1985!
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      {/* BEAT 4 (9.65–13.5s / f290–405): Line Two Chicken + Polaroid Cart Clip */}
      <Sequence from={290} durationInFrames={115}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={115} entry="whip-left" fromScale={1.0} toScale={1.04}>
            <div
              style={{
                position: "absolute",
                left: 104,
                top: 104,
                fontFamily: NBE_FONTS.mono,
                fontSize: 20,
                fontWeight: 700,
                letterSpacing: 3,
                color: NBE_COLORS.red,
              }}
            >
              LINE TWO  ·  ANOTHER LOSS LEADER
            </div>
            <div
              style={{
                position: "absolute",
                left: 104,
                top: 146,
                fontFamily: NBE_FONTS.serif,
                fontSize: 92,
                fontWeight: 900,
                letterSpacing: -2,
                color: NBE_COLORS.ink,
                lineHeight: 0.98,
              }}
            >
              Rotisserie Chicken:{" "}
              <RedPenWrap mode="highlighter" startFrame={16} durationFrames={14} color="rgba(255,212,59,0.72)">
                $4.99
              </RedPenWrap>
            </div>
            <ThermalReceipt
              header="WAREHOUSE CLUB"
              subHeader="LOSS-LEADER AUDIT"
              items={[
                { label: "HOT DOG + SODA", price: "$1.50", muted: true },
                { label: "ROTISSERIE CHICKEN", price: "$4.99", sublabel: "Barely breaking even" },
                { label: "MEMBERSHIP FEE", price: "$65.00", muted: true },
              ]}
              highlightIndex={1}
              highlightStartFrame={6}
              printStartFrame={-90}
              framesPerLine={1}
              x={104}
              y={292}
              width={650}
              rotationDeg={-2.2}
            />
            <PhotoCutout
              src="media/nbe/chicken_cutout.png"
              x={840}
              y={270}
              width={560}
              startFrame={4}
              rotationDeg={4}
              stickerBorderPx={12}
            />
            <SplitFootageDesk
              src="media/ep01/broll/broll_02_cart.mp4"
              mode="polaroid"
              x={1340}
              y={540}
              width={440}
              rotationDeg={-4.5}
              startFrame={10}
              markerNote="Bait at the back"
              kicker="AISLE POV"
            />
            <RedPenNote
              text={"Barely breaks even\n— on purpose."}
              x={850}
              y={765}
              startFrame={26}
              fontSize={58}
              rotationDeg={-3}
              color={NBE_COLORS.red}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* BEAT 5 (13.5–16.75s / f405–503): "Don't Fall For The Illusion" */}
      <Sequence from={405} durationInFrames={98}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={98} entry="punch-zoom" fromScale={1.0} toScale={1.085} fromX={-10} toX={10}>
            <PhotoCutout
              src="media/nbe/hotdog_cutout.png"
              x={120}
              y={220}
              width={440}
              startFrame={-20}
              rotationDeg={-8}
              stickerBorderPx={10}
            />
            <PhotoCutout
              src="media/nbe/chicken_cutout.png"
              x={1360}
              y={240}
              width={450}
              startFrame={-20}
              rotationDeg={7}
              stickerBorderPx={10}
            />
            <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 4, color: NBE_COLORS.muted }}>
                  STOP READING AT LINE 2?
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 132, fontWeight: 900, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 12 }}>
                  <RedPenWrap mode="strike" startFrame={22} durationFrames={11} color={NBE_COLORS.red} strokeWidth={12} padX={18} padY={6}>
                    THE DECOY
                  </RedPenWrap>
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 78, fontWeight: 700, color: NBE_COLORS.red, marginTop: 22, transform: "rotate(-2.5deg)" }}>
                  It&apos;s all an illusion...
                </div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* BEAT 6 (16.75–22.1s / f503–663): Tight Receipt Reveal — DOM-Anchored $65.00 Circled! */}
      <Sequence from={503} durationInFrames={160}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={160} entry="whip-right" fromScale={1.0} toScale={1.06} punchAtFrame={58} punchBoost={0.042}>
            <div
              style={{
                position: "absolute",
                left: 108,
                top: 100,
                fontFamily: NBE_FONTS.serif,
                fontSize: 74,
                fontWeight: 900,
                letterSpacing: -1.8,
                color: NBE_COLORS.ink,
              }}
            >
              Read Line Three.
            </div>
            <ThermalReceipt
              header="WAREHOUSE CLUB"
              subHeader="MEMBER AUDIT COPY // FY2025"
              items={[
                { label: "HOT DOG + SODA", price: "$1.50", muted: true },
                { label: "ROTISSERIE CHICKEN", price: "$4.99", muted: true },
                { label: "MEMBERSHIP FEE", price: "$65.00", sublabel: "US & Canada Gold Star" },
              ]}
              footer="92.3% RENEWAL RATE"
              highlightIndex={2}
              highlightStartFrame={54}
              circleIndex={2}
              circleStartFrame={58}
              printStartFrame={-90}
              framesPerLine={1}
              x={124}
              y={220}
              width={780}
              rotationDeg={-1.6}
            />
            <PhotoCutout
              src="media/nbe/warehouse_cutout.png"
              x={1060}
              y={530}
              width={720}
              startFrame={18}
              rotationDeg={1.5}
              stickerBorderPx={11}
            />
            <RedPenNote
              text={"$65/yr just to\nwalk through the door."}
              x={1068}
              y={238}
              startFrame={60}
              fontSize={74}
              rotationDeg={-3}
              maxWidth={720}
              color={NBE_COLORS.red}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* BEAT 7 (22.1–25.6s / f663–768): Live Warehouse Shelves — Form 10-K Intro */}
      <Sequence from={663} durationInFrames={105}>
        <SplitFootageDesk
          src="media/ep01/broll/broll_04_shelves.mp4"
          mode="fullbleed"
          kicker="SEC FILING  ·  COSTCO FY2025 FORM 10-K"
          badgeText="The Wild Math"
          badgeSub="Straight from the audited ledger."
        />
      </Sequence>

      {/* BEAT 8 (25.6–28.9s / f768–867): Split Forklift + Odometer $269.9B */}
      <Sequence from={768} durationInFrames={99}>
        <SplitFootageDesk
          src="media/ep01/broll/broll_05_forklift.mp4"
          mode="split"
          side="right"
          kicker="BULK OPERATIONS"
          markerNote="Pallets & payroll..."
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 84, right: 64, top: 220 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.6, color: NBE_COLORS.red }}>
                NET MERCHANDISE SALES
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 138, fontWeight: 900, letterSpacing: -3, color: NBE_COLORS.ink, lineHeight: 1.0, marginTop: 14 }}>
                <AnimatedNumberRoll from={0} to={269.9} startFrame={4} durationFrames={32} decimals={1} prefix="$" suffix="B" />
              </div>
              <div style={{ width: 520, height: 8, backgroundColor: NBE_COLORS.ink, marginTop: 24 }} />
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 66, fontWeight: 700, color: NBE_COLORS.red, marginTop: 26, transform: "rotate(-2deg)", lineHeight: 0.96 }}>
                Mountains of goods sold.
                <br />
                Almost zero markup.
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      {/* BEAT 9 (28.9–34.4s / f867–1032): Form 10-K P&L Ledger (DynamicLedgerFocus + DOM Circle!) */}
      <Sequence from={867} durationInFrames={165}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={165} entry="drop-up" fromScale={1.0} toScale={1.035}>
            <PnLStatement
              filingTag="COSTCO WHOLESALE  ·  FY2025 FORM 10-K"
              title="Retail Operations (Ex-Fees)"
              period="Year Ended Aug 31, 2025"
              x={116}
              y={130}
              width={1180}
              startFrame={0}
              framesPerRow={14}
              activeRowIndex={pnlActiveRow}
              circleRowIndex={4}
              circleStartFrame={103}
              animateValues={true}
              rows={[
                { label: "Net Merchandise Sales", value: "$269,912", numericValue: 269912, prefix: "$", pct: "100.0%" },
                { label: "Merchandise Costs", value: "($239,886)", pct: "88.9%", indent: true },
                { label: "Merchandise Gross Profit", value: "$30,026", numericValue: 30026, prefix: "$", pct: "11.1%", isSubtotal: true },
                { label: "SG&A Expenses (Payroll, Ops)", value: "($24,966)", pct: "9.2%", indent: true },
                { label: "Operating Income (Ex-Fees)", value: "$5,060", numericValue: 5060, prefix: "$", pct: "1.87%", isTotal: true, highlightRed: true },
              ]}
              footnote="Source: Costco FY2025 Form 10-K ($ in millions). Merchandise gross margin = 11.12%."
            />
            <div
              style={{
                position: "absolute",
                right: 92,
                top: 152,
                width: 470,
                fontFamily: NBE_FONTS.mono,
                fontSize: 22,
                fontWeight: 700,
                lineHeight: 1.45,
                color: NBE_COLORS.ink,
                borderLeft: `5px solid ${NBE_COLORS.red}`,
                paddingLeft: 22,
              }}
            >
              EX-MEMBERSHIP FEES
              <div style={{ fontSize: 17, fontWeight: 500, color: NBE_COLORS.muted, marginTop: 8 }}>
                What remains after selling $270 billion of bulk goods.
              </div>
            </div>
            <RedPenNote
              text={"Just $5.06B\nleft over!"}
              x={1360}
              y={510}
              startFrame={105}
              fontSize={74}
              rotationDeg={-4}
              color={NBE_COLORS.red}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* BEAT 10 (34.4–37.65s / f1032–1130): "Less than 2 cents on every dollar" */}
      <Sequence from={1032} durationInFrames={98}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={98} entry="whip-left" fromScale={1.0} toScale={1.045}>
            <div
              style={{
                position: "absolute",
                left: 108,
                top: 112,
                fontFamily: NBE_FONTS.mono,
                fontSize: 20,
                fontWeight: 700,
                letterSpacing: 3,
                color: NBE_COLORS.red,
              }}
            >
              EVERY $1.00 OF RETAIL SALES
            </div>
            <div style={{ position: "absolute", left: 108, top: 196, width: 780 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 148, fontWeight: 900, color: NBE_COLORS.ink, lineHeight: 0.96 }}>
                <RedPenWrap mode="circle" startFrame={18} durationFrames={12} color={NBE_COLORS.red} strokeWidth={8} padX={28} padY={12}>
                  1.87¢
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 70, fontWeight: 700, color: NBE_COLORS.red, marginTop: 32, transform: "rotate(-2.5deg)", lineHeight: 0.95 }}>
                Less than two cents
                <br />
                kept per dollar sold.
              </div>
            </div>
            <MarkerChart
              title="Where One Dollar Goes"
              subtitle="Cents per $1.00 of Merchandise Sold (FY2025)"
              x={890}
              y={156}
              width={920}
              height={760}
              startFrame={4}
              maxValue={105}
              data={[
                { label: "Goods + Payroll Costs", value: 98.13, displayValue: "98.13¢" },
                { label: "Retail Profit Kept", value: 1.87, displayValue: "1.87¢", isRed: true },
              ]}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* BEAT 11 (37.65–40.3s / f1130–1209): Live Card Tap Payment Terminal */}
      <Sequence from={1130} durationInFrames={79}>
        <SplitFootageDesk
          src="media/ep01/broll/broll_06_card.mp4"
          mode="fullbleed"
          kicker="NOW LOOK AT THE REAL ENGINE"
          badgeText="One Plastic Card"
          badgeSub="Paid before you even grab a cart."
        />
      </Sequence>

      {/* BEAT 12 (40.3–45.3s / f1209–1359): VisualScaleGrid (100 Carts vs 1 Card!) */}
      <Sequence from={1209} durationInFrames={150}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={150} entry="desk-settle" punchAtFrame={18} punchBoost={0.025}>
            <div
              style={{
                position: "absolute",
                left: 88,
                top: 96,
                fontFamily: NBE_FONTS.mono,
                fontSize: 20,
                fontWeight: 700,
                letterSpacing: 3,
                color: NBE_COLORS.red,
              }}
            >
              FY2025 OPERATING PROFIT SHOWDOWN  ·  $10.38B TOTAL
            </div>
            <VisualScaleGrid
              startFrame={0}
              cardSlamFrame={6}
              retailValue={5.06}
              feesValue={5.32}
              x={88}
              y={152}
              width={1744}
              height={820}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* BEAT 13 (45.3–49.3s / f1359–1479): Bright Daylight Studio 3D IsoDiorama v2 */}
      <Sequence from={1359} durationInFrames={120}>
        <IsoDiorama
          width={1920}
          height={1080}
          vaultLabel="MEMBERSHIP FEES  ·  $5.32B (51.3%)"
          marginLabel="RETAIL MARGIN  ·  $5.06B"
          checkoutLabel="CHECKOUT LANES"
          shelvesLabel="BULK WAREHOUSE SHELVES"
          startFrame={0}
          orbitAmplitude={0.09}
          sweepDurationFrames={120}
        />
        <div
          style={{
            position: "absolute",
            left: 88,
            bottom: 66,
            fontFamily: NBE_FONTS.serif,
            fontSize: 48,
            fontWeight: 900,
            color: NBE_COLORS.ink,
            backgroundColor: "rgba(255,255,255,0.96)",
            padding: "12px 26px",
            border: `2.5px solid ${NBE_COLORS.ink}`,
            borderLeft: `10px solid ${NBE_COLORS.red}`,
            boxShadow: "0 14px 32px rgba(17,19,22,0.14)",
          }}
        >
          51.3% of Operating Profit — Before You Fill the Cart
        </div>
      </Sequence>

      {/* BEAT 14 (49.3–51.9s / f1479–1557): Bustling Retail Crowd Payoff */}
      <Sequence from={1479} durationInFrames={78}>
        <SplitFootageDesk
          src="media/ep01/broll/broll_07_crowd.mp4"
          mode="fullbleed"
          kicker="THE SUBSCRIPTION EMPIRE"
          badgeText="51.3% Profit"
          badgeSub="Before one item hits the cart."
        />
      </Sequence>

      {/* BEAT 15 (51.9–58.0s / f1557–1740): Channel Title Card + RedPenWrap Strike */}
      <Sequence from={1557} durationInFrames={183}>
        <GraphPaperDesk drift={true} vignette={true}>
          <MultiAngleShotDirector durationFrames={183} entry="desk-settle" fromScale={0.97} toScale={1.075} fromY={6} toY={-6}>
            <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 22,
                    fontWeight: 700,
                    letterSpacing: 6,
                    color: "#FFFFFF",
                    backgroundColor: NBE_COLORS.ink,
                    padding: "10px 26px",
                  }}
                >
                  EPISODE 01  ·  COSTCO FY2025 AUDIT
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.serif,
                    fontSize: 138,
                    fontWeight: 900,
                    letterSpacing: -3,
                    color: NBE_COLORS.ink,
                    lineHeight: 0.98,
                    display: "flex",
                    alignItems: "baseline",
                    gap: 28,
                    marginTop: 8,
                  }}
                >
                  <span>Not</span>
                  <RedPenWrap
                    mode="strike"
                    startFrame={28}
                    durationFrames={12}
                    color={NBE_COLORS.red}
                    strokeWidth={14}
                    padX={10}
                    padY={6}
                  >
                    Boring
                  </RedPenWrap>
                  <span>Economics</span>
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.hand,
                    fontSize: 72,
                    fontWeight: 700,
                    color: NBE_COLORS.red,
                    marginTop: 10,
                    transform: "rotate(-2deg)",
                  }}
                >
                  Let&apos;s audit the receipt.
                </div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
