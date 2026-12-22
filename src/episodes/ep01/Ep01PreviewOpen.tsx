import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { CameraRig } from "../../components/nbe/CameraRig";
import { GraphPaperDesk } from "../../components/nbe/GraphPaperDesk";
import { IsoDiorama } from "../../components/nbe/IsoDiorama";
import { MarkerChart } from "../../components/nbe/MarkerChart";
import { PhotoCutout } from "../../components/nbe/PhotoCutout";
import { PnLStatement } from "../../components/nbe/PnLStatement";
import { RedPenArrow, RedPenCircle, RedPenNote, RedPenStrike } from "../../components/nbe/RedPen";
import { ThermalReceipt } from "../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../design/tokens";

/**
 * Ep01 Cold Open Preview — "Costco FY2025 Audit" (72.0s = 2160 frames @ 30fps).
 * Every red-pen circle, strike, cutout drop, and chart reveal is locked to
 * faster-whisper word timestamps from `src/data/ep01_preview_words.json`.
 *
 * Beat schedule (audio 0.00–66.87s + ~5s title hold):
 *  - Scene 1 (0.0–19.6s / f0–588):   Cold Open Receipt prints + Hot dog @8.36s + Chicken @14.90s
 *  - Scene 2 (19.6–28.6s / f588–858): Tight Receipt Zoom + MEMBERSHIP $65 circled @24.38s + Note + Arrow
 *  - Scene 3 (28.6–45.3s / f858–1359): FY2025 Form 10-K P&L Ledger ($269.9B sales -> $5.06B op inc ex-fees)
 *  - Scene 4 (45.3–53.5s / f1359–1605): Membership Card Drop + MarkerChart ($5.06B vs $5.32B fees — red bar!)
 *  - Scene 5 (53.5–62.2s / f1605–1866): Three.js Isometric Warehouse Diorama (gold coin river -> vault)
 *  - Scene 6 (62.2–72.0s / f1866–2160): Not Boring Economics Title Card + Red-Pen strike on BORING
 */
export const Ep01PreviewOpen: React.FC = () => {
  const frame = useCurrentFrame();

  // Gentle BGM ducking under active speech
  const bgmVol = interpolate(frame, [0, 30, 1980, 2100], [0.22, 0.14, 0.16, 0.02], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      {/* Narration + Underscore + Tactile Foley */}
      <Audio src={staticFile("audio/ep01/ep01_preview_vo.wav")} volume={1.0} />
      <Audio src={staticFile("audio/ep01/nbe_ep01_bgm.wav")} volume={bgmVol} />

      <Sequence from={6} durationInFrames={50}>
        <Audio src={staticFile("audio/ep01/sfx_receipt_print.wav")} volume={0.42} />
      </Sequence>
      <Sequence from={250} durationInFrames={25}>
        <Audio src={staticFile("audio/sfx/paper_snap.wav")} volume={0.34} />
      </Sequence>
      <Sequence from={445} durationInFrames={25}>
        <Audio src={staticFile("audio/sfx/paper_snap.wav")} volume={0.34} />
      </Sequence>
      <Sequence from={728} durationInFrames={25}>
        <Audio src={staticFile("audio/ep01/sfx_pen_scratch.wav")} volume={0.55} />
      </Sequence>
      <Sequence from={856} durationInFrames={25}>
        <Audio src={staticFile("audio/sfx/page-turn.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={1245} durationInFrames={25}>
        <Audio src={staticFile("audio/ep01/sfx_pen_scratch.wav")} volume={0.52} />
      </Sequence>
      <Sequence from={1357} durationInFrames={25}>
        <Audio src={staticFile("audio/sfx/paper_snap.wav")} volume={0.36} />
      </Sequence>
      <Sequence from={1603} durationInFrames={25}>
        <Audio src={staticFile("audio/sfx/whoosh.wav")} volume={0.32} />
      </Sequence>
      <Sequence from={1912} durationInFrames={25}>
        <Audio src={staticFile("audio/ep01/sfx_pen_scratch.wav")} volume={0.55} />
      </Sequence>

      {/* SCENE 1 (0.0–19.6s): Cold Open Receipt + Hot Dog + Chicken */}
      <Sequence from={0} durationInFrames={588}>
        <GraphPaperDesk>
          <CameraRig fromScale={1.0} toScale={1.05} fromX={0} toX={-24} durationFrames={588}>
            {/* Kicker header */}
            <div
              style={{
                position: "absolute",
                left: 112,
                top: 58,
                fontFamily: NBE_FONTS.mono,
                fontSize: 20,
                fontWeight: 700,
                letterSpacing: 3,
                color: NBE_COLORS.red,
              }}
            >
              EXHIBIT A  ·  FY2025 $275B EMPIRE
            </div>

            {/* Thermal Receipt prints from frame 6 */}
            <ThermalReceipt
              header="WAREHOUSE CLUB"
              subHeader="MEMBER AUDIT COPY // FY2025"
              items={[
                { label: "HOT DOG + SODA", price: "$1.50", sublabel: "Unchanged since 1985" },
                { label: "ROTISSERIE CHICKEN", price: "$4.99", sublabel: "Barely breaking even" },
                { label: "MEMBERSHIP FEE", price: "$65.00", sublabel: "Paid before you shop" },
              ]}
              footer="AUDIT IN PROGRESS"
              printStartFrame={6}
              framesPerLine={14}
              x={110}
              y={128}
              width={620}
              rotationDeg={-2.2}
            />

            {/* Hot dog cutout drops @ "hot" (8.36s = f251) */}
            <PhotoCutout
              src="media/nbe/hotdog_cutout.png"
              x={930}
              y={112}
              width={490}
              startFrame={248}
              rotationDeg={4.5}
              stickerBorderPx={11}
            />
            <RedPenNote
              text="$1.50 since 1985"
              x={945}
              y={522}
              startFrame={315}
              fontSize={58}
              rotationDeg={-4}
              color={NBE_COLORS.red}
            />

            {/* Chicken cutout drops @ "rotisserie" (14.90s = f447) */}
            <PhotoCutout
              src="media/nbe/chicken_cutout.png"
              x={1330}
              y={455}
              width={495}
              startFrame={444}
              rotationDeg={-5.5}
              stickerBorderPx={11}
            />
            <RedPenNote
              text="$4.99 loss leader"
              x={1010}
              y={760}
              startFrame={488}
              fontSize={54}
              rotationDeg={3}
              color={NBE_COLORS.ink}
            />

            {/* Quick red underline on "empire" beat (~4.5s = f135) */}
            <RedPenStrike
              x1={112}
              y1={96}
              x2={590}
              y2={94}
              startFrame={115}
              durationFrames={12}
              strokeWidth={4}
              seed={5}
            />
          </CameraRig>
        </GraphPaperDesk>
      </Sequence>

      {/* SCENE 2 (19.6–28.6s): Tight Receipt Reveal — MEMBERSHIP $65 Circled! */}
      <Sequence from={588} durationInFrames={270}>
        <GraphPaperDesk>
          <CameraRig fromScale={1.0} toScale={1.07} fromX={0} toX={18} durationFrames={270} whipIn="right">
            <div
              style={{
                position: "absolute",
                left: 112,
                top: 72,
                fontFamily: NBE_FONTS.serif,
                fontSize: 66,
                fontWeight: 800,
                letterSpacing: -1.5,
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
              highlightStartFrame={140}
              printStartFrame={-80}
              framesPerLine={1}
              x={160}
              y={184}
              width={740}
              rotationDeg={-1.8}
            />

            {/* Red circle hits "$65" @ 24.38s -> local frame 731-588 = 143 */}
            <RedPenCircle
              x={152}
              y={416}
              width={746}
              height={110}
              startFrame={140}
              durationFrames={15}
              strokeWidth={8.5}
              seed={33}
              rotationDeg={-1.8}
            />

            <RedPenArrow
              x1={890}
              y1={462}
              x2={1088}
              y2={410}
              curveOffset={-32}
              startFrame={150}
              durationFrames={12}
              strokeWidth={7}
              seed={35}
            />

            <RedPenNote
              text={"$65/yr just to\nwalk through the door."}
              x={1112}
              y={340}
              startFrame={145}
              fontSize={68}
              rotationDeg={-3}
              maxWidth={680}
              color={NBE_COLORS.red}
            />

            <PhotoCutout
              src="media/nbe/warehouse_cutout.png"
              x={1085}
              y={612}
              width={690}
              startFrame={58}
              rotationDeg={1.5}
              stickerBorderPx={10}
            />
          </CameraRig>
        </GraphPaperDesk>
      </Sequence>

      {/* SCENE 3 (28.6–45.3s): FY2025 Form 10-K P&L Ledger */}
      <Sequence from={858} durationInFrames={501}>
        <GraphPaperDesk>
          <CameraRig fromScale={1.0} toScale={1.04} durationFrames={501} whipIn="up">
            <PnLStatement
              filingTag="COSTCO WHOLESALE  ·  FY2025 FORM 10-K"
              title="Retail Operations (Ex-Fees)"
              period="Year Ended Aug 31, 2025"
              x={130}
              y={112}
              width={1180}
              startFrame={4}
              framesPerRow={62}
              rows={[
                { label: "Net Merchandise Sales", value: "$269,912", pct: "100.0%" },
                { label: "Merchandise Costs", value: "($239,886)", pct: "88.9%", indent: true },
                { label: "Merchandise Gross Profit", value: "$30,026", pct: "11.1%", isSubtotal: true },
                { label: "SG&A Expenses (Payroll, Ops)", value: "($24,966)", pct: "9.2%", indent: true },
                { label: "Operating Income (Ex-Fees)", value: "$5,060", pct: "1.87%", isTotal: true, highlightRed: true },
              ]}
              footnote="Source: Costco FY2025 Form 10-K ($ in millions). Merchandise gross margin = 11.12%."
            />

            {/* Red-pen circle on "$5,060 / 1.87%" @ "$5.06B" (39.52s -> local f328) */}
            <RedPenCircle
              x={950}
              y={516}
              width={328}
              height={78}
              startFrame={328}
              durationFrames={15}
              strokeWidth={8}
              seed={55}
              rotationDeg={0.6}
            />

            <RedPenNote
              text={"Less than 2¢\nper $1 sold"}
              x={1375}
              y={465}
              startFrame={365}
              fontSize={72}
              rotationDeg={-5}
              maxWidth={440}
              color={NBE_COLORS.red}
            />

            <RedPenArrow
              x1={1370}
              y1={555}
              x2={1288}
              y2={555}
              curveOffset={18}
              startFrame={358}
              durationFrames={10}
              strokeWidth={6}
              seed={57}
            />

            {/* Context header stamp top-right */}
            <div
              style={{
                position: "absolute",
                right: 112,
                top: 120,
                width: 460,
                fontFamily: NBE_FONTS.mono,
                fontSize: 22,
                fontWeight: 700,
                lineHeight: 1.5,
                color: NBE_COLORS.ink,
                borderLeft: `4px solid ${NBE_COLORS.red}`,
                paddingLeft: 20,
              }}
            >
              NO MEMBERSHIP FEES
              <div style={{ fontSize: 16, fontWeight: 500, color: NBE_COLORS.muted, marginTop: 6 }}>
                What remains after selling $270 billion of bulk goods.
              </div>
            </div>
          </CameraRig>
        </GraphPaperDesk>
      </Sequence>

      {/* SCENE 4 (45.3–53.5s): Membership Card + Marker Chart ($5.06B vs $5.32B) */}
      <Sequence from={1359} durationInFrames={246}>
        <GraphPaperDesk>
          <CameraRig fromScale={1.0} toScale={1.04} durationFrames={246} whipIn="left">
            <div
              style={{
                position: "absolute",
                left: 110,
                top: 96,
                fontFamily: NBE_FONTS.mono,
                fontSize: 19,
                fontWeight: 700,
                letterSpacing: 3,
                color: NBE_COLORS.red,
              }}
            >
              FY2025 OPERATING INCOME SPLIT
            </div>

            <PhotoCutout
              src="media/nbe/card_cutout.png"
              x={110}
              y={220}
              width={650}
              startFrame={18}
              rotationDeg={-4.5}
              stickerBorderPx={12}
            />

            <RedPenNote
              text={"Almost zero\nextra cost"}
              x={152}
              y={695}
              startFrame={155}
              fontSize={62}
              rotationDeg={-3}
              color={NBE_COLORS.red}
            />

            <MarkerChart
              title="Where Profit Actually Lives"
              subtitle="USD Billions  ·  Costco FY2025 10-K ($10.38B Total Op. Inc.)"
              x={860}
              y={170}
              width={940}
              height={760}
              startFrame={42}
              maxValue={6.4}
              data={[
                { label: "Selling $270B Goods", value: 5.06, displayValue: "$5.06B" },
                { label: "Membership Fees", value: 5.32, displayValue: "$5.32B", isRed: true },
              ]}
            />
          </CameraRig>
        </GraphPaperDesk>
      </Sequence>

      {/* SCENE 5 (53.5–62.2s): Three.js Isometric Warehouse Diorama Set-Piece */}
      <Sequence from={1605} durationInFrames={261}>
        <IsoDiorama
          width={1920}
          height={1080}
          vaultLabel="MEMBERSHIP FEES  ·  $5.32B  (51.3%)"
          marginLabel="RETAIL MARGIN  ·  $5.06B"
          checkoutLabel="CHECKOUT LANES"
          shelvesLabel="BULK WAREHOUSE SHELVES"
          startFrame={0}
          orbitAmplitude={0.11}
        />
        <div
          style={{
            position: "absolute",
            left: 110,
            bottom: 66,
            fontFamily: NBE_FONTS.serif,
            fontSize: 48,
            fontWeight: 800,
            color: NBE_COLORS.ink,
            backgroundColor: "rgba(250,250,247,0.88)",
            padding: "10px 24px",
            borderLeft: `6px solid ${NBE_COLORS.red}`,
          }}
        >
          51.3% of Operating Profit — Before You Fill the Cart
        </div>
      </Sequence>

      {/* SCENE 6 (62.2–70.0s): Channel Title Card ("Not Boring Economics") */}
      <Sequence from={1866} durationInFrames={294}>
        <GraphPaperDesk drift={true} vignette={true}>
          <CameraRig fromScale={0.98} toScale={1.03} durationFrames={294}>
            <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
              <div
                style={{
                  position: "relative",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 18,
                }}
              >
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 24,
                    fontWeight: 700,
                    letterSpacing: 6,
                    color: NBE_COLORS.red,
                  }}
                >
                  EPISODE 01  ·  COSTCO FY2025 AUDIT
                </div>

                <div
                  style={{
                    position: "relative",
                    fontFamily: NBE_FONTS.serif,
                    fontSize: 138,
                    fontWeight: 800,
                    letterSpacing: -3,
                    color: NBE_COLORS.ink,
                    lineHeight: 0.98,
                    display: "flex",
                    alignItems: "baseline",
                    gap: 28,
                  }}
                >
                  <span>Not</span>
                  <span style={{ position: "relative" }}>
                    Boring
                    <RedPenStrike
                      x1={-12}
                      y1={82}
                      x2={428}
                      y2={64}
                      startFrame={42}
                      durationFrames={12}
                      strokeWidth={14}
                      seed={99}
                    />
                  </span>
                  <span>Economics</span>
                </div>

                <div
                  style={{
                    fontFamily: NBE_FONTS.hand,
                    fontSize: 66,
                    fontWeight: 700,
                    color: NBE_COLORS.red,
                    marginTop: 12,
                    transform: "rotate(-2deg)",
                  }}
                >
                  Let&apos;s audit the receipt.
                </div>
              </div>
            </AbsoluteFill>
          </CameraRig>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
