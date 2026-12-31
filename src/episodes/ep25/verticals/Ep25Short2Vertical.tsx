import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { BrollFloatingStatChartNBE, BrollStickerPopupNBE } from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ForensicMapCanvas } from "../../../components/nbe/ForensicMapCanvas";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { EditorialBarChart } from "../../../components/nbe/MarkerCharts";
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
import { CutoutSpecimenStrip, SourceBadge } from "../components/ep25Ui";
import { buildVerticalBlooms, buildVerticalSfx, getEp25Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp25Vertical("short2");
const B1 = getVBeat(CLIP, "hook"); // 0..240 (240f)
const B2 = getVBeat(CLIP, "io_zero_trap"); // 240..811 (571f)
const B3 = getVBeat(CLIP, "tv_vs_ai_contrast"); // 811..1286 (475f)
const B4 = getVBeat(CLIP, "contract_loop"); // 1286..1477 (191f)

const S1 = sliceVSubShots(B1, 82); // [80, 80, 80]
const S2 = sliceVSubShots(B2, 96); // [96, 95, 95, 95, 95, 95]
const S3 = sliceVSubShots(B3, 96); // [95, 95, 95, 95, 95]
const S4 = sliceVSubShots(B4, 96); // [96, 95]

/**
 * 8 unique daylight B-roll shots, 0 repeats, <= 3.20s per cut:
 * S1[0](80, broll_07_macbook_typing) + S1[2](80, broll_05_beach_waves)
 * + S2[0](96, broll_06_laptop_coffee) + S2[2](95, broll_04_sandbar_aerial) + S2[4](95, broll_14_cash_counting)
 * + S3[0](95, broll_02_palm_beach) + S3[2](95, broll_13_cash_fan)
 * + S4[0](96, broll_01_caribbean_coast)
 * = 732f (49.6% of 1477f).
 */
export const brollDurationFrames = 732;

export const Ep25Short2Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.18, durationFrames: 26 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.22, durationFrames: 16 },
    { frame: B3.startFrame + S3[3].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CLIP.voSrc}
        bgmSrc={CLIP.bgmSrc}
        bgmMode="embedded"
        totalFrames={CLIP.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildVerticalBlooms(CLIP.beats)}
        silenceDips={[{ startFrame: B3.startFrame - 14, endFrame: B3.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: hook (0..240) */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep25/broll/broll_07_macbook_typing.mp4"
          kicker="DEVELOPER FAVORITE · .IO AUDIT"
          headline="$50 FEE → $0 PAID"
          markerSub="Why does .io pay its territory NOTHING?"
          durationFrames={S1[0].durationFrames}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/ai_keycap_cutout.png"
            label=".AI vs .IO"
            sublabel="$85M vs $0!"
            position="bottom-right"
            stickerSize={152}
            vertical
            startFrame={6}
            durationFrames={68}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-46}
          surface="crimson"
          eyebrow="UK FOREIGN OFFICE · WRITTEN CONFIRMATION"
          title="ZERO ROYALTIES"
          sub="Your registrar pays $50 wholesale for .io — its island territory sees less than 1%: literally $0!"
          sourceRight="UK PARLIAMENT"
          rows={[
            { label: "Wholesale .io Fee", value: "~$50 / YR" },
            { label: "Royalties Paid to BIOT", value: "$0.00 (0%)", accent: true },
          ]}
          footer="ALL TRACEABLE TO ONE 1997 PRIVATIZATION"
          bottomCallout={{
            label: "1997 DEAL",
            note: "Privatized to UK firm",
            metric: "0%",
          }}
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep25/broll/broll_05_beach_waves.mp4"
          kicker="CHAGOS ARCHIPELAGO · INDIAN OCEAN"
          headline="NOT 'INPUT/OUTPUT'"
          markerSub="Geographically, .io is a British Indian Ocean island code."
          durationFrames={S1[2].durationFrames}
          brightness={1.06}
        />
      </Sequence>

      {/* Beat 2: io_zero_trap (240..811) */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep25/broll/broll_06_laptop_coffee.mp4"
          kicker="STARTUP & CODING APPS EVERYWHERE"
          headline="THE .IO ILLUSION"
          markerSub="Founders love the tech nod — without knowing who owns the gate."
          durationFrames={S2[0].durationFrames}
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <ForensicMapCanvas
            eyebrow="GLOBAL DOMAIN LOTTERY · 3 ISLANDS"
            title="THREE LUCKY CODES · ONE HUGE WINNER"
            surface="cream"
            vertical
            center={[35, 8]}
            scale={175}
            pins={[
              { name: "ANGUILLA (.AI)", lon: -63.07, lat: 18.22, tag: "$85M / YR", isRed: true, labelSide: "top", revealFrame: 4 },
              { name: "CHAGOS (.IO)", lon: 72.4, lat: -7.3, tag: "$0 TO GOV", isRed: true, labelSide: "bottom", revealFrame: 16 },
              { name: "TUVALU (.TV)", lon: 179.2, lat: -8.5, tag: "$5M CAP", labelSide: "top", revealFrame: 26 },
            ]}
          >
            <div
              style={{
                position: "absolute",
                left: SAFE_9X16.left + 12,
                width: SAFE_9X16.width - 24,
                bottom: 656,
                backgroundColor: NBE_COLORS.ink,
                borderTop: `6px solid ${NBE_COLORS.red}`,
                padding: "16px 20px",
                display: "flex",
                justifyContent: "space-between",
                gap: 12,
                boxSizing: "border-box",
              }}
            >
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 12, fontWeight: 800, color: "rgba(255,255,255,0.75)" }}>ANGUILLA .AI</div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 32, fontWeight: 700, color: "#FF6E67" }}>$85.4M / YR</div>
              </div>
              <div style={{ borderLeft: "2px dashed rgba(255,255,255,0.22)", paddingLeft: 14 }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 12, fontWeight: 800, color: "rgba(255,255,255,0.75)" }}>TUVALU .TV</div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 32, fontWeight: 700, color: "#FFFFFF" }}>$5M CAP</div>
              </div>
              <div style={{ borderLeft: "2px dashed rgba(255,255,255,0.22)", paddingLeft: 14 }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 12, fontWeight: 800, color: "rgba(255,255,255,0.75)" }}>CHAGOS .IO</div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 32, fontWeight: 700, color: "#FF6E67" }}>$0 TO GOV</div>
              </div>
            </div>
          </ForensicMapCanvas>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep25/broll/broll_04_sandbar_aerial.mp4"
          kicker="1997 PRIVATE TAKEOVER -> ~$70M EXIT"
          headline="PRIVATE WINDFALL"
          markerSub="A private British firm ran .io and sold for tens of millions."
          durationFrames={S2[2].durationFrames}
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title=".IO PAYOUT SPLIT"
            unitLabel="UK FOREIGN OFFICE"
            bars={[
              { label: "Private Sale (2017)", value: 70, displayValue: "~$70M" },
              { label: "Territory Royalties", value: 1, displayValue: "$0!", isRed: true },
            ]}
            position="bottom-left"
            tone="paper"
            vertical
            startFrame={6}
            durationFrames={80}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-46}
          surface="ink"
          eyebrow="1997 PRIVATIZATION · ZERO SOVEREIGN SHARE"
          title="~$70M SOLD"
          sub="Private operators pocketed the multi-million exit while BIOT got $0 in royalties!"
          sourceRight="UK FCO ANSWER"
          rows={[
            { label: "1997 Registry Takeover", value: "PRIVATE FIRM" },
            { label: "2017 Acquisition Value", value: "~$70 MILLION" },
            { label: "Gov / Territory Share", value: "$0 CONFIRMED", accent: true },
          ]}
          footer="GIVE UP OWNERSHIP -> LOSE THE BOOM"
          bottomCallout={{
            label: "ROYALTY RATE",
            note: "Confirmed by UK FCO",
            metric: "$0",
          }}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep25/broll/broll_14_cash_counting.mp4"
          kicker="NOW CHECK TUVALU'S .TV TRAP"
          headline="LOCKED AT $5M"
          markerSub="Even Tuvalu got trapped for years under flat-fee leases!"
          durationFrames={S2[4].durationFrames}
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk surface="cream" vertical>
          <div style={{ position: "absolute", left: SAFE_9X16.left + 12, top: 320, width: SAFE_9X16.width - 24 }}>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.8, marginBottom: 14 }}>
              TWO CONTRACT TRAPS TO AVOID
            </div>
            <ForensicStamp
              topLabel="BIOT (.IO) & TUVALU (.TV)"
              text="CAPPED OR SOLD"
              subLabel="$0 ROYALTIES vs $5M FLAT CEILING"
              x={36}
              y={80}
              width={660}
              rotationDeg={-3.0}
              startFrame={8}
            />
          </div>
          <CutoutSpecimenStrip
            src="media/nbe/coral_island_cutout.png"
            tag="TUVALU'S TWITCH REGRET"
            caption="Twitch exploded across .tv while Tuvalu stayed stuck on a $5M/yr flat-fee lease ceiling."
            left={SAFE_9X16.left + 12}
            bottom={724}
            width={SAFE_9X16.width - 40}
          />
          <SourceBadge tag="TUVALU & BIOT" text="Flat Ceiling ($5M) vs Total Privatization ($0)" left={SAFE_9X16.left + 12} bottom={654} />
        </GraphPaperDesk>
      </Sequence>

      {/* Beat 3: tv_vs_ai_contrast (811..1286) */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep25/broll/broll_02_palm_beach.mp4"
          kicker="TWITCH BOOM vs FLAT-FEE CAP"
          headline="CAPPED AT $5M/YR"
          markerSub="Video streaming exploded — Tuvalu's check stayed frozen."
          durationFrames={S3[0].durationFrames}
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-46}
          surface="crimson"
          eyebrow="ANGUILLA PLAYED IT COMPLETELY DIFFERENTLY"
          title="NO FLAT CAP!"
          sub="Anguilla kept sovereign ownership of .ai and signed a percentage revenue share instead!"
          sourceRight="ANGUILLA MOF"
          rows={[
            { label: "BIOT (.io) Privatized", value: "$0 / YR" },
            { label: "Tuvalu (.tv) VeriSign Cap", value: "$5M / YR" },
            { label: "Anguilla (.ai) Rev-Share", value: "$85M / YR!", accent: true },
          ]}
          footer="85 MILLION DOLLARS IN ONE SINGLE YEAR"
          bottomCallout={{
            label: "2025 ACTUALS",
            note: "Sovereign rev-share win",
            metric: "$85M",
          }}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep25/broll/broll_13_cash_fan.mp4"
          kicker="PERCENTAGE REVENUE SHARE · UNCAPPED UPSIDE"
          headline="$85M IN 1 YEAR"
          markerSub="Same lucky alphabet — completely different contract!"
          durationFrames={S3[2].durationFrames}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/tollgate_booth_cutout.png"
            label="REV-SHARE"
            sublabel="Kept sovereign .ai!"
            position="bottom-right"
            stickerSize={152}
            vertical
            startFrame={6}
            durationFrames={80}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="ink" vertical>
            <div style={{ position: "absolute", left: SAFE_9X16.left + 8, top: 280 }}>
              <EditorialBarChart
                title="ANNUAL *GOV* RECEIPTS"
                subtitle="Same alphabet luck — wildly different contracts"
                rows={[
                  { label: "Anguilla (.ai Rev-Share)", value: 85.4, displayValue: "$85M", isRed: true },
                  { label: "Tuvalu (.tv VeriSign Cap)", value: 5.0, displayValue: "$5M" },
                  { label: "Chagos / BIOT (.io)", value: 0.5, displayValue: "$0" },
                ]}
                surface="ink"
                framed={false}
                width={SAFE_9X16.width - 16}
                height={540}
                startFrame={2}
                rowStaggerFrames={8}
                barDurationFrames={14}
                seed={252}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/ai_keycap_cutout.png"
              tag="THE REAL DIFFERENCE"
              caption="Ownership + percentage revenue share beat flat caps and privatization by $85M a year."
              left={SAFE_9X16.left + 12}
              bottom={724}
              width={SAFE_9X16.width - 40}
            />
            <SourceBadge tag="PEER SCOREBOARD" text="MoF Anguilla · Tuvalu Lease · UK FCO" left={SAFE_9X16.left + 12} bottom={654} dark />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk surface="cream" vertical>
          <div style={{ position: "absolute", left: SAFE_9X16.left + 12, top: 320, width: SAFE_9X16.width - 24 }}>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.8, marginBottom: 14 }}>
              ALPHABET LUCK vs CONTRACT MATH
            </div>
            <SplitFlapCounterNBE
              label="WHO ACTUALLY GOT PAID?"
              fromValue="$0 (.IO) / $5M (.TV)"
              toValue="$85M / YR (.AI)"
              flipFrame={12}
              flipDuration={16}
              tone="red"
              width={SAFE_9X16.width - 40}
              fontSize={52}
            />
          </div>
          <CutoutSpecimenStrip
            src="media/nbe/tollgate_booth_cutout.png"
            tag="THE GOLDEN RULE"
            caption="Alphabet luck only opens the door — your contract decides who collects the check."
            left={SAFE_9X16.left + 12}
            bottom={724}
            width={SAFE_9X16.width - 40}
          />
          <SourceBadge tag="CONTRACT AUDIT" text="Sovereign Revenue Share Beat Every Peer" left={SAFE_9X16.left + 12} bottom={654} />
        </GraphPaperDesk>
      </Sequence>

      {/* Beat 4: contract_loop (1286..1477) — ZERO promo outro; logical loop back to hook */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep25/broll/broll_01_caribbean_coast.mp4"
          kicker="CONTRACT > ALPHABET LUCK"
          headline="OWN THE GATE"
          markerSub="Alphabet luck only opens the door — your contract decides who gets paid."
          durationFrames={S4[0].durationFrames}
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-46}
          surface="ink"
          eyebrow="SOVEREIGN CONTRACT RULE · SEAMLESS LOOP"
          title="OWN THE DEAL"
          sub="Your contract decides who gets paid — which makes it wild that..."
          sourceRight="UK FCO · MOF"
          rows={[
            { label: "Anguilla (.ai) Rev-Share", value: "$85M / YR", accent: true },
            { label: "BIOT (.io) 1997 Deal", value: "$0 / YR" },
          ]}
          footer="WHICH MAKES IT WILD THAT..."
          bottomCallout={{
            label: ".IO WHOLESALE",
            note: "Yet island sees 0%",
            metric: "$50",
          }}
        />
      </Sequence>

      <VerticalCaptionBand words={CLIP.words} />
      <VerticalProgressBar totalFrames={CLIP.durationFrames} />
    </AbsoluteFill>
  );
};
