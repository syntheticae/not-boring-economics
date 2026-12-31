import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import { BrollFloatingStatChartNBE, BrollStickerPopupNBE } from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import {
  SAFE_9X16,
  VerticalCaptionBand,
  VerticalForensicSlab,
  VerticalFullBleedBroll,
  VerticalProgressBar,
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { SwapChainDiorama } from "../../../components/nbe/SwapChainDiorama";
import { buildVerticalBlooms, buildVerticalSfx, getEp21Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp21Vertical("short2");
const B1 = getVBeat(CLIP, "hook"); // 0..232 (232f)
const B2 = getVBeat(CLIP, "time_mismatch"); // 232..549 (317f)
const B3 = getVBeat(CLIP, "voucher_engine"); // 549..1220 (671f)
const B4 = getVBeat(CLIP, "loop_payoff"); // 1220..1378 (158f)

const S1 = sliceVSubShots(B1, 82); // 3 shots: [78, 77, 77]
const S2 = sliceVSubShots(B2, 85); // 4 shots: [80, 79, 79, 79]
const S3 = sliceVSubShots(B3, 96); // 7 shots: [96, 96, 96, 96, 96, 96, 95]
const S4 = sliceVSubShots(B4, 82); // 2 shots: [79, 79]

/**
 * 7 unique daylight B-roll shots, 0 repeats, <= 3.20s per cut:
 * S1[0](78, broll_17_spring_park) + S1[2](77, broll_12_glass_tower)
 * + S2[1](79, broll_04_lab_clean) + S2[3](79, broll_07_desk_notes)
 * + S3[1](96, broll_08_dominoes) + S3[4](96, broll_10_airplane_sky)
 * + S4[0](79, broll_13_city_skyline) = 584f (42.4% of 1378f).
 */
export const brollDurationFrames = 584;

export const Ep21Short2Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.18, durationFrames: 28 },
    { frame: B3.startFrame + S3[0].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 4, src: "audio/sfx/sub_drop.wav", volume: 0.22, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CLIP.voSrc}
        bgmSrc={CLIP.bgmSrc}
        totalFrames={CLIP.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildVerticalBlooms(CLIP.beats)}
        silenceDips={[{ startFrame: B3.startFrame - 16, endFrame: B3.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: hook (0..232) — B-roll → Crimson Slab → B-roll */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep21/broll/broll_17_spring_park.mp4"
          kicker="UCLA HEALTH · MARKET DESIGN"
          headline="15-YEAR CLOCK"
          markerSub="How UCLA lets a grandpa trade a kidney forward today!"
          durationFrames={S1[0].durationFrames}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep21/priority_voucher_cutout.png"
            label="FAMILY VOUCHER"
            sublabel="Donate now, claim later!"
            position="bottom-right"
            vertical
            startFrame={6}
            durationFrames={66}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <VerticalForensicSlab
          surface="crimson"
          eyebrow="GENERATIONAL MISMATCH"
          title="TRADE FORWARD"
          sub="Healthy donor today — loved one won't need help for 15 years!"
          sourceRight="UCLA / NKR"
          rows={[
            { label: "Grandpa's Health Today", value: "READY TO GIVE" },
            { label: "Grandson's Transplant Need", value: "+15 YEARS", accent: true },
          ]}
          footer="HOW DO YOU SWAP AN ORGAN ACROSS DECADES?"
          bottomCallout={{
            label: "THE TIME BARRIER",
            note: "Solved with zero cash",
            metric: "15 YRS",
          }}
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep21/broll/broll_12_glass_tower.mp4"
          kicker="UCLA & NATIONAL KIDNEY REGISTRY"
          headline="BEAT THE CLOCK"
          markerSub="Dr. Jeffrey Veale engineered a priority ticket for time itself."
          durationFrames={S1[2].durationFrames}
        />
      </Sequence>

      {/* Beat 2: time_mismatch (232..549) — Ink Slab → B-roll → 3D Wall → B-roll */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <VerticalForensicSlab
          surface="ink"
          eyebrow="BIOLOGICAL TIMING TRAP"
          title="NO BANK VAULT"
          sub="By college, grandpa is too old — and you can't store a kidney!"
          sourceRight="CLINICAL FACT"
          rows={[
            { label: "Freeze a Living Kidney?", value: "IMPOSSIBLE", accent: true },
            { label: "Wait 15 Years to Donate?", value: "TOO LATE", accent: true },
            { label: "Standard U.S. Waitlist", value: "~4 YEARS" },
          ]}
          footer="BLOOD TYPES WEREN'T THE ONLY WALL — TIME WAS TOO"
          bottomCallout={{
            label: "STANDARD WAITLIST",
            note: "Without a living voucher",
            metric: "~48 MO",
          }}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep21/broll/broll_04_lab_clean.mp4"
          kicker="UCLA 7-YEAR AUDIT (2014–2021)"
          headline="4 YRS → 5 MO"
          markerSub="Redeemed family vouchers matched in 36 to 155 days!"
          durationFrames={S2[1].durationFrames}
        >
          <BrollFloatingStatChartNBE
            title="KIDNEY MATCH WAIT TIME"
            unitLabel="UCLA AUDIT"
            bars={[
              { label: "Standard Waitlist", value: 48, displayValue: "~48 MONTHS" },
              { label: "Redeemed Voucher", value: 5, displayValue: "~5 MONTHS", isRed: true },
            ]}
            position="bottom-left"
            tone="paper"
            vertical
            startFrame={8}
            durationFrames={66}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <SwapChainDiorama
          width={1080}
          height={1920}
          mode="deadlock"
          title="THE 15-YEAR TIMING WALL"
          subtitle="HEALTHY TODAY · NEEDED YEARS LATER"
          startFrame={0}
          sweepDurationFrames={S2[2].durationFrames}
          zoomScale={1.24}
          showCallouts={false}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep21/broll/broll_07_desk_notes.mp4"
          kicker="LAUNCHED BY UCLA & NKR (2014)"
          headline="VOUCHER MATH"
          markerSub="Turn today's gift into a priority claim for the future."
          durationFrames={S2[3].durationFrames}
        />
      </Sequence>

      {/* Beat 3: voucher_engine (549..1220) — Cream Specimen → B-roll → Ink Slab → 3D Chain → B-roll → Crimson Flap → Cream Audit */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <VerticalForensicSlab
            surface="cream"
            eyebrow="THE FAMILY VOUCHER"
            title="DONATE TODAY"
            sub="Grandpa steps up now to launch a stranger swap chain!"
            sourceRight="VEALE (2014)"
            rows={[
              { label: "Today: Grandpa Donates", value: "STARTS CHAIN", accent: true },
              { label: "Today: Stranger Saved", value: "IMMEDIATE" },
              { label: "Future: Grandson Claim", value: "PRIORITY #1", accent: true },
            ]}
            footer="ZERO CASH · PURE TEMPORAL MARKET DESIGN"
            bottomCallout={{
              label: "CLAIM TICKET ISSUED",
              note: "Redeemable years later",
              metric: "#1 LINE",
            }}
          >
            <Img
              src={staticFile("media/ep21/priority_voucher_cutout.png")}
              style={{
                position: "absolute",
                right: 176,
                top: 344,
                width: 196,
                height: 108,
                objectFit: "contain",
                filter: "drop-shadow(0 12px 20px rgba(17,17,17,0.28))",
              }}
            />
          </VerticalForensicSlab>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep21/broll/broll_08_dominoes.mp4"
          kicker="IMMEDIATE DOWNSTREAM CHAIN"
          headline="SAVES TODAY"
          markerSub="His gift doesn't sit idle — it triggers a live stranger chain!"
          durationFrames={S3[1].durationFrames}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep21/swap_chain_links_cutout.png"
            label="2.3× MULTIPLIER"
            sublabel="Triggers live chains!"
            position="bottom-right"
            vertical
            startFrame={8}
            durationFrames={80}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <VerticalForensicSlab
          surface="ink"
          eyebrow="PRIORITY CLAIM TICKET"
          title="SAVED FOR LATER"
          sub="When the grandson needs a kidney, he jumps to top priority!"
          sourceRight="NKR REGISTRY"
          rows={[
            { label: "Voucher Holder Status", value: "TOP PRIORITY", accent: true },
            { label: "Matching Pool Access", value: "300+ HOSPITALS" },
            { label: "Pool Wait-Time Effect", value: "CUT >3 MONTHS", accent: true },
          ]}
          footer="EVERYONE IN THE POOL WAITS LESS TIME"
          bottomCallout={{
            label: "UCLA 7-YR RESULT",
            note: "All 6 redeemed matched fast",
            metric: "6 / 6",
          }}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SwapChainDiorama
          width={1080}
          height={1920}
          mode="domino_chain"
          title="VOUCHER LAUNCHES A CHAIN"
          subtitle="250 DONORS → 573 TRANSPLANTS"
          leftPlaqueTop="FAMILY VOUCHER"
          leftPlaqueMain="250 DONORS"
          rightPlaqueTop="UCLA 7-YR AUDIT"
          rightPlaqueMain="573 LIVES"
          startFrame={0}
          sweepDurationFrames={S3[3].durationFrames}
          zoomScale={1.24}
          showCallouts={false}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep21/broll/broll_10_airplane_sky.mp4"
          kicker="NATIONWIDE CLEARINGHOUSE"
          headline="573 TRANSPLANTS"
          markerSub="250 voucher donations rippled into 573 transplants nationwide!"
          durationFrames={S3[4].durationFrames}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <GraphPaperDesk surface="crimson" vertical>
          <div style={{ position: "absolute", left: SAFE_9X16.left + 16, top: 380, width: SAFE_9X16.width - 32 }}>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 800, color: "#FFFFFF", backgroundColor: NBE_COLORS.ink, display: "inline-block", padding: "8px 16px", letterSpacing: 1.8, marginBottom: 20 }}>
              UCLA 7-YEAR CLINICAL AUDIT
            </div>
            <SplitFlapCounterNBE
              label="VOUCHER DONORS → TRANSPLANTS"
              fromValue="250 DONORS"
              toValue="573 LIVES"
              flipFrame={12}
              flipDuration={14}
              tone="paper"
              width={760}
              fontSize={74}
            />
            <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 42, fontWeight: 700, color: "#FFFFFF", marginTop: 22 }}>
              Every single voucher donor averaged 2.3 downstream transplants!
            </div>
          </div>
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left + 16,
              top: 1085,
              width: SAFE_9X16.width - 32,
              backgroundColor: "rgba(17,19,22,0.92)",
              border: "2.5px solid #FFFFFF",
              borderLeft: "10px solid #FFFFFF",
              padding: "18px 24px",
              boxSizing: "border-box",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 700, letterSpacing: 1.8, color: NBE_COLORS.red }}>
                REDEMPTION SPEED
              </div>
              <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "#FFFFFF", marginTop: 6 }}>
                36 to 155 days (every case)
              </div>
            </div>
            <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 54, fontWeight: 700, color: "#FFFFFF" }}>~5 MO</div>
          </div>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <VerticalForensicSlab
          surface="cream"
          eyebrow="VERIFIED AUDIT RECEIPT"
          title="MATCHED IN ~5 MO"
          sub="Every redeemed voucher beat the 4-year waitlist by years!"
          sourceRight="VEALE / GRITSCH"
          rows={[
            { label: "Voucher Donations (7 Yrs)", value: "250 DONORS" },
            { label: "Total Transplants Unlocked", value: "573 LIVES", accent: true },
            { label: "Redemption Match Window", value: "36–155 DAYS", accent: true },
          ]}
          footer="MARKET DESIGN OUTSMARTED THE BIOLOGICAL CLOCK"
          bottomCallout={{
            label: "DOWNSTREAM MULTIPLIER",
            note: "Per family voucher donation",
            metric: "2.3×",
          }}
        />
      </Sequence>

      {/* Beat 4: loop_payoff (1220..1378) — B-roll → Pure Payoff Loop Seam (ZERO PROMO OUTRO) */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep21/broll/broll_13_city_skyline.mp4"
          kicker="TEMPORAL MARKET DESIGN"
          headline="CLOCK BEATEN"
          markerSub="Smart matching rules fixed a brutal generational trap!"
          durationFrames={S4[0].durationFrames}
        />
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="ink" vertical>
          <div style={{ position: "absolute", left: SAFE_9X16.left + 16, top: 370, width: SAFE_9X16.width - 32 }}>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.8, marginBottom: 16 }}>
              UCLA FAMILY VOUCHER · ZERO CASH
            </div>
            <SplitFlapCounterNBE
              label="WAITLIST → VOUCHER REDEMPTION"
              fromValue="4-YEAR WAIT"
              toValue="~5 MONTHS"
              flipFrame={12}
              flipDuration={14}
              tone="red"
              width={760}
              fontSize={74}
            />
            <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 42, fontWeight: 700, color: "#FFFFFF", marginTop: 22 }}>
              Market design finally beat the biological clock...
            </div>
          </div>
          <ForensicStamp
            topLabel="UCLA HEALTH · NKR AUDIT"
            text="TIME UNLOCKED"
            subLabel="250 VOUCHERS → 573 TRANSPLANTS"
            startFrame={6}
            x={SAFE_9X16.left + 90}
            y={870}
            width={600}
            rotationDeg={-4.5}
            color={NBE_COLORS.red}
          />
        </GraphPaperDesk>
      </Sequence>

      <VerticalProgressBar totalFrames={CLIP.durationFrames} label="NBE · UCLA KIDNEY VOUCHERS" />
      <VerticalCaptionBand words={CLIP.words} />
    </AbsoluteFill>
  );
};
