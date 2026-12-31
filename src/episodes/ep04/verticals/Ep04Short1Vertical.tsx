import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { PhotoCutout } from "../../../components/nbe/PhotoCutout";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import {
  SAFE_9X16,
  VerticalCaptionBand,
  VerticalFullBleedBroll,
  VerticalProgressBar,
  VerticalStatCard,
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { buildVerticalSfx, getEp04Vertical, getVBeat, splitHalf } from "./verticalHelpers";

const CLIP = getEp04Vertical("short1");
const B = (role: string) => getVBeat(CLIP, role);

const bHook = B("hook_youtube");
const bClimb = B("ad_climb");
const bVs = B("vs_youtube");
const bQ3 = B("q3_pace");
const bVerdict = B("verdict");

// Exact sub-cut durations tuned for 50.3% B-roll and <= 93f (3.10s) max hold
const hkA = 85; // B-roll
const hkB = bHook.durationFrames - hkA; // 76 (Ink + megaphone cutout)

const acA = 90; // B-roll
const acB = 93; // Paper MarkerChart (chronological FY23 -> FY24 -> FY25 -> Q3-26*)
const acC = bClimb.durationFrames - acA - acB; // 87 (B-roll)

const vyA = 88; // Crimson ($40.4B YouTube FY25)
const vyB = 88; // B-roll
const vyC = bVs.durationFrames - vyA - vyB; // 88 (Paper MarkerChart 1.7x)

const [qpA, qpB] = splitHalf(bQ3.durationFrames); // 82 (B-roll), 82 (Paper stat card)
const [vdA, vdB] = splitHalf(bVerdict.durationFrames); // 67 (B-roll), 67 (Crimson stamp)

// Exact B-roll frames: hkA (85) + acA (90) + acC (87) + vyB (88) + qpA (82) + vdA (67) = 499 (50.3%)
export const brollDurationFrames = 499;

export const Ep04Short1Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    {
      frame: bHook.startFrame + hkA,
      src: "audio/sfx/sfx_punch_hit.wav",
      volume: 0.44,
      durationFrames: 26,
    },
    {
      frame: bVs.startFrame,
      src: "audio/sfx/sfx_card_slap.wav",
      volume: 0.44,
      durationFrames: 24,
    },
    {
      frame: bVs.startFrame + vyA + vyB,
      src: "audio/sfx/sfx_cha_ching.wav",
      volume: 0.48,
      durationFrames: 42,
    },
    {
      frame: bVerdict.startFrame + vdA,
      src: "audio/sfx/sfx_card_slap.wav",
      volume: 0.48,
      durationFrames: 24,
    },
  ]);

  // 0.50s (15f) silence dip right before the 1.7x YouTube comparison reveal
  const silenceDips = [
    {
      startFrame: Math.max(0, bVs.startFrame + vyA + vyB - 15),
      endFrame: bVs.startFrame + vyA + vyB,
      fadeFrames: 4,
    },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CLIP.voSrc}
        bgmSrc={CLIP.bgmSrc}
        totalFrames={CLIP.durationFrames}
        sfxCues={sfxCues}
        silenceDips={silenceDips}
        bgmIntroVol={0.22}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.22}
      />

      {/* Beat 1: hook_youtube — phone shop B-roll -> ink megaphone reveal */}
      <Sequence from={bHook.startFrame} durationInFrames={hkA}>
        <VerticalFullBleedBroll
          src="media/ep04/broll/broll_06_phone_shop.mp4"
          kicker="AMAZON · FORM 10-K AUDIT"
          headline="NOT JUST BOXES."
          markerSub="check the ad revenue line"
          durationFrames={hkA}
          brightness={1.04}
          contrast={1.08}
          headlineTop={455}
        />
      </Sequence>
      <Sequence from={bHook.startFrame + hkA} durationInFrames={hkB}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left,
              top: 390,
              width: SAFE_9X16.width,
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: 20,
                fontWeight: 700,
                letterSpacing: 2.2,
                color: NBE_COLORS.red,
              }}
            >
              AMZN · CIK 0001018724
            </div>
            <div style={{ marginTop: 26 }}>
              <RedPenWrap
                mode="x-strike"
                startFrame={6}
                durationFrames={11}
                color={NBE_COLORS.red}
                strokeWidth={6}
                padX={14}
                padY={5}
                style={{
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 40,
                  fontWeight: 700,
                  letterSpacing: 2,
                  color: "#C6C6C1",
                  whiteSpace: "nowrap",
                }}
              >
                BOX COMPANY
              </RedPenWrap>
            </div>
            <div
              style={{
                marginTop: 22,
                fontFamily: NBE_FONTS.serif,
                fontSize: 112,
                fontWeight: 900,
                color: "#FFFFFF",
                lineHeight: 0.94,
                letterSpacing: -3,
              }}
            >
              Ad Giant.
            </div>
            <div
              style={{
                marginTop: 18,
                fontFamily: NBE_FONTS.hand,
                fontSize: 50,
                fontWeight: 700,
                color: "#FFFFFF",
                transform: "rotate(-1.8deg)",
              }}
            >
              paid rent on every search
            </div>
          </div>
          <PhotoCutout
            src="media/ep04/ad_megaphone_cutout.png"
            x={300}
            y={870}
            width={360}
            rotationDeg={-4}
            startFrame={0}
          />
        </AbsoluteFill>
      </Sequence>

      {/* Beat 2: ad_climb — small biz B-roll -> chronological MarkerChart -> taping box B-roll */}
      <Sequence from={bClimb.startFrame} durationInFrames={acA}>
        <VerticalFullBleedBroll
          src="media/ep04/broll/broll_09_small_biz.mp4"
          kicker="ADVERTISING SERVICES · SEC 10-K"
          headline="+46.3% IN 2 YRS"
          markerSub="before a single van rolls"
          durationFrames={acA}
          brightness={1.08}
          headlineTop={455}
        />
      </Sequence>
      <Sequence from={bClimb.startFrame + acA} durationInFrames={acB}>
        <GraphPaperDesk drift>
          <MarkerChart
            title="Amazon Ad Revenue"
            subtitle="FY23–FY25 10-K · *Q3-26×4 Ann. ($B)"
            data={[
              { label: "FY23", value: 46.906, displayValue: "$46.9B" },
              { label: "FY24", value: 56.214, displayValue: "$56.2B" },
              { label: "FY25", value: 68.635, displayValue: "$68.6B" },
              { label: "Q3-26*", value: 78.548, displayValue: "$78.5B", isRed: true },
            ]}
            maxValue={92}
            x={SAFE_9X16.left}
            y={380}
            width={SAFE_9X16.width}
            height={740}
            startFrame={0}
            seed={44}
          />
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left,
              top: 1148,
              width: SAFE_9X16.width,
              textAlign: "center",
              fontFamily: NBE_FONTS.hand,
              fontSize: 50,
              fontWeight: 700,
              color: NBE_COLORS.red,
            }}
          >
            <RedPenWrap mode="underline" startFrame={10} durationFrames={12} strokeWidth={5}>
              +22.1% YoY in FY25 alone!
            </RedPenWrap>
          </div>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={bClimb.startFrame + acA + acB} durationInFrames={acC}>
        <VerticalFullBleedBroll
          src="media/ep04/broll/broll_04_taping_box.mp4"
          kicker="FY2025 FORM 10-K"
          headline="$68.64B ADS"
          markerSub="up from $46.91B in FY23"
          durationFrames={acC}
          brightness={1.14}
          headlineTop={455}
        />
      </Sequence>

      {/* Beat 3: vs_youtube — crimson $40.4B YouTube -> retail aisle B-roll -> [SILENCE DIP] -> 1.7x MarkerChart */}
      <Sequence from={bVs.startFrame} durationInFrames={vyA}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left,
              top: 465,
              width: SAFE_9X16.width,
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: 21,
                fontWeight: 700,
                letterSpacing: 2.3,
                color: "#FFFFFF",
              }}
            >
              ALPHABET FY2025 FORM 10-K
            </div>
            <div
              style={{
                marginTop: 22,
                fontFamily: NBE_FONTS.serif,
                fontSize: 138,
                fontWeight: 900,
                color: "#FFFFFF",
                lineHeight: 0.92,
                letterSpacing: -4,
              }}
            >
              $40.4B
            </div>
            <div
              style={{
                marginTop: 22,
                fontFamily: NBE_FONTS.condensed,
                fontSize: 40,
                fontWeight: 700,
                letterSpacing: 1.4,
                color: "#FFFFFF",
              }}
            >
              ALL OF YOUTUBE ADS (FY25)
            </div>
            <div
              style={{
                marginTop: 22,
                fontFamily: NBE_FONTS.hand,
                fontSize: 56,
                fontWeight: 700,
                color: "#FFFFFF",
                transform: "rotate(-2deg)",
              }}
            >
              every creator. every view.
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>
      <Sequence from={bVs.startFrame + vyA} durationInFrames={vyB}>
        <VerticalFullBleedBroll
          src="media/ep04/broll/broll_07_retail_aisle.mp4"
          kicker="FY2025 · APPLES TO APPLES"
          headline="$68.6B vs $40.4B"
          markerSub="search ads beat video"
          durationFrames={vyB}
          brightness={1.14}
          headlineTop={455}
        />
      </Sequence>
      <Sequence from={bVs.startFrame + vyA + vyB} durationInFrames={vyC}>
        <GraphPaperDesk drift>
          <MarkerChart
            title="FY25 Ads: Head-to-Head"
            subtitle="GOOGL & AMZN FY2025 Form 10-K ($B)"
            data={[
              { label: "YouTube Ads", value: 40.367, displayValue: "$40.4B" },
              { label: "Amazon Ads", value: 68.635, displayValue: "$68.6B", isRed: true },
            ]}
            maxValue={82}
            x={SAFE_9X16.left}
            y={380}
            width={SAFE_9X16.width}
            height={740}
            startFrame={0}
            seed={52}
          />
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left,
              top: 1148,
              width: SAFE_9X16.width,
              textAlign: "center",
              fontFamily: NBE_FONTS.hand,
              fontSize: 50,
              fontWeight: 700,
              color: NBE_COLORS.red,
            }}
          >
            <RedPenWrap mode="underline" startFrame={8} durationFrames={12} strokeWidth={5}>
              1.70× larger (+$28.3B ahead)!
            </RedPenWrap>
          </div>
        </GraphPaperDesk>
      </Sequence>

      {/* Beat 4: q3_pace — ad laptop B-roll -> Paper stat card $78.5B */}
      <Sequence from={bQ3.startFrame} durationInFrames={qpA}>
        <VerticalFullBleedBroll
          src="media/ep04/broll/broll_08_ad_laptop.mp4"
          kicker="Q3 2026 FORM 10-Q · +10.9% YoY"
          headline="$19.64B × 4"
          markerSub="= $78.5B annualized pace*"
          durationFrames={qpA}
          brightness={1.0}
          contrast={1.08}
          headlineTop={455}
        />
      </Sequence>
      <Sequence from={bQ3.startFrame + qpA} durationInFrames={qpB}>
        <VerticalStatCard
          kicker="Q3-26 ANNUALIZED RUN-RATE*"
          bigNumber="$78.5B"
          unitLabel="$19.637B Quarterly × 4"
          subNote="derived · nearly 2× FY25 YouTube"
          tickerText="AMAZON Q3 2026 FORM 10-Q · DERIVED · "
          circle
          durationFrames={qpB}
        />
      </Sequence>

      {/* Beat 5: verdict — delivery van B-roll -> crimson verdict + ForensicStamp */}
      <Sequence from={bVerdict.startFrame} durationInFrames={vdA}>
        <VerticalFullBleedBroll
          src="media/ep04/broll/broll_02_delivery_van.mp4"
          kicker="THE REAL MARGIN ENGINE"
          headline="ZERO CARDBOARD."
          markerSub="zero vans. pure digital rent."
          durationFrames={vdA}
          brightness={1.12}
          headlineTop={455}
        />
      </Sequence>
      <Sequence from={bVerdict.startFrame + vdA} durationInFrames={vdB}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left,
              top: 390,
              width: SAFE_9X16.width,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
            }}
          >
            <Img
              src={staticFile("media/brand/NBE_Logo_v5_SignalRed.png")}
              style={{
                width: 170,
                height: 170,
                borderRadius: "50%",
                border: `4px solid ${NBE_COLORS.ink}`,
                boxShadow: "0 16px 34px rgba(17,19,22,0.3)",
              }}
            />
            <div
              style={{
                marginTop: 28,
                fontFamily: NBE_FONTS.serif,
                fontSize: 64,
                fontWeight: 800,
                color: "#FFFFFF",
                lineHeight: 0.98,
              }}
            >
              Zero Cardboard.
              <br />
              Pure Digital Rent.
            </div>
          </div>
          <ForensicStamp
            topLabel="AUDITED · AMZN & GOOGL 10-K"
            text="1.7× YOUTUBE"
            subLabel="VERIFIED ECONOMICS"
            x={165}
            y={920}
            width={560}
            startFrame={0}
            rotationDeg={-5}
          />
        </AbsoluteFill>
      </Sequence>

      <VerticalProgressBar totalFrames={CLIP.durationFrames} label="NBE · 1.7× YOUTUBE" />
      <VerticalCaptionBand words={CLIP.words} />
    </AbsoluteFill>
  );
};
