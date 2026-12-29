import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { BrollFloatingStatChartNBE, BrollStickerPopupNBE } from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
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
import { DigitalTollRegistryBoard } from "../../../components/nbe/DigitalTollRegistryBoard";
import { CutoutSpecimenStrip, SourceBadge } from "../components/ep25Ui";
import { buildVerticalBlooms, buildVerticalSfx, getEp25Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp25Vertical("short1");
const B1 = getVBeat(CLIP, "hook"); // 0..235 (235f)
const B2 = getVBeat(CLIP, "island_accident"); // 235..634 (399f)
const B3 = getVBeat(CLIP, "toll_boom"); // 634..1096 (462f)
const B4 = getVBeat(CLIP, "budget_loop"); // 1096..1463 (367f)

const S1 = sliceVSubShots(B1, 80); // [79, 78, 78]
const S2 = sliceVSubShots(B2, 82); // [80, 80, 80, 80, 79]
const S3 = sliceVSubShots(B3, 94); // [93, 93, 92, 92, 92]
const S4 = sliceVSubShots(B4, 92); // [92, 92, 92, 91]

/**
 * 9 unique daylight B-roll shots, 0 repeats, <= 3.10s per cut:
 * S1[0](79, broll_06_laptop_coffee) + S1[2](78, broll_01_caribbean_coast)
 * + S2[0](80, broll_07_macbook_typing) + S2[2](80, broll_03_turquoise_reef) + S2[4](79, broll_04_sandbar_aerial)
 * + S3[0](93, broll_13_cash_fan) + S3[2](92, broll_08_ethernet_patch) + S3[4](92, broll_16_highway_aerial)
 * + S4[1](92, broll_02_palm_beach)
 * = 765f (52.3% of 1463f).
 */
export const brollDurationFrames = 765;

export const Ep25Short1Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.18, durationFrames: 26 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
    { frame: B4.startFrame + S4[0].startFrame + 4, src: "audio/sfx/paper_snap.wav", volume: 0.22, durationFrames: 18 },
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

      {/* Beat 1: hook (0..235) */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep25/broll/broll_06_laptop_coffee.mp4"
          kicker="DOMAIN CHECKOUT · MARCH 2026"
          headline="$160 WHOLESALE"
          markerSub="Where does your .ai money REALLY wire?"
          durationFrames={S1[0].durationFrames}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/ai_keycap_cutout.png"
            label=".AI TOLL"
            sublabel="2-yr mandatory lock!"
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
          eyebrow="FOLLOW THE WHOLESALE WIRE"
          title="15,000 PEOPLE"
          sub="A tiny Caribbean island keeps almost every wholesale dollar of your .ai domain!"
          sourceRight="ECCB & GOA 2026"
          rows={[
            { label: "Mandatory 2-Yr Wholesale Fee", value: "$160", accent: true },
            { label: "Island Population Base", value: "~15,000" },
          ]}
          footer="NOT SILICON VALLEY — ANGUILLA!"
          bottomCallout={{
            label: "ISLAND SIZE",
            note: "Flat British coral territory",
            metric: "35 SQ MI",
          }}
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep25/broll/broll_01_caribbean_coast.mp4"
          kicker="NOT SILICON VALLEY · NOT A TECH GIANT"
          headline="MEET ANGUILLA"
          markerSub="Barely 35 square miles in the Eastern Caribbean."
          durationFrames={S1[2].durationFrames}
          brightness={1.06}
        />
      </Sequence>

      {/* Beat 2: island_accident (235..634) */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep25/broll/broll_07_macbook_typing.mp4"
          kicker="FEBRUARY 1995 · ISO COUNTRY CODE"
          headline="PURE NAME LUCK"
          markerSub="Early internet engineers gave Anguilla .ai purely off its name."
          durationFrames={S2[0].durationFrames}
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-46}
          surface="ink"
          eyebrow="IANA ROOT ZONE · FEB 16, 1995"
          title="ISO CODE .AI"
          sub="Assigned from the ISO 3166-1 country-code table decades before ChatGPT!"
          sourceRight="IANA RECORD"
          rows={[
            { label: "Territory Assigned .ai", value: "ANGUILLA" },
            { label: "1995 Commercial Intent", value: "$0 / UNPAID" },
            { label: "Sovereign Ownership", value: "KEPT 100%", accent: true },
          ]}
          footer="ZERO TECH LABS — TWO LUCKY LETTERS"
          bottomCallout={{
            label: "DELEGATION YEAR",
            note: "27 yrs before ChatGPT",
            metric: "1995",
          }}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep25/broll/broll_03_turquoise_reef.mp4"
          kicker="35 SQUARE MILES OF CORAL & SAND"
          headline="ZERO CHIP FABS"
          markerSub="No GPU clusters, no cloud giants — just sovereign DNS."
          durationFrames={S2[2].durationFrames}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/coral_island_cutout.png"
            label="BRITISH O.T."
            sublabel="Kept sovereign .ai!"
            position="bottom-left"
            stickerSize={152}
            vertical
            startFrame={6}
            durationFrames={68}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="cream" vertical>
          <div style={{ position: "absolute", left: SAFE_9X16.left + 12, top: 312, width: SAFE_9X16.width - 24 }}>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.8, marginBottom: 12 }}>
              THE PRICING FLIP · .COM vs .AI
            </div>
            <SplitFlapCounterNBE
              label="WHOLESALE MINIMUM COMMITMENT"
              fromValue="$10 / 1 YR .COM"
              toValue="$160 / 2 YR .AI"
              flipFrame={12}
              flipDuration={14}
              tone="red"
              width={SAFE_9X16.width - 40}
              fontSize={52}
            />
            <div
              style={{
                marginTop: 28,
                backgroundColor: NBE_COLORS.ink,
                borderLeft: `8px solid ${NBE_COLORS.red}`,
                padding: "20px 24px",
                width: SAFE_9X16.width - 40,
                boxSizing: "border-box",
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.6 }}>
                MANDATORY TWO-YEAR LEASE FLOOR
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 12, borderBottom: "1.5px dashed rgba(255,255,255,0.22)", paddingBottom: 10 }}>
                <span style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 700, color: "#FFFFFF" }}>12-Month Cheap Trial?</span>
                <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, color: NBE_COLORS.red }}>BLOCKED</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 10 }}>
                <span style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 700, color: "#FFFFFF" }}>Anguilla Wholesale Share</span>
                <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, color: "#FFFFFF" }}>~90% EST.</span>
              </div>
            </div>
          </div>
          <CutoutSpecimenStrip
            src="media/nbe/tollgate_booth_cutout.png"
            tag="THE 2-YEAR GATE"
            caption="Every registration, renewal, and transfer pays a mandatory 2-year wholesale fee upfront."
            left={SAFE_9X16.left + 12}
            bottom={724}
            width={SAFE_9X16.width - 40}
          />
          <SourceBadge tag="MAR 2026 TARIFF" text="$160 Wholesale Minimum · ~90% Island Share (Trade Est.)" left={SAFE_9X16.left + 12} bottom={654} />
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep25/broll/broll_04_sandbar_aerial.mp4"
          kicker="MANDATORY 2-YEAR MINIMUM UPFRONT"
          headline="NO 1-YEAR TESTS"
          markerSub="Every startup pays two full years straight out of the gate."
          durationFrames={S2[4].durationFrames}
          brightness={1.06}
        />
      </Sequence>

      {/* Beat 3: toll_boom (634..1096) */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep25/broll/broll_13_cash_fan.mp4"
          kicker="5-YEAR REGISTRY CONTRACT · TRADE REPORTS"
          headline="~90% TO ISLAND"
          markerSub="Identity Digital runs global servers for ~10%; the island keeps ~90%."
          durationFrames={S3[0].durationFrames}
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="WHOLESALE FEE SPLIT"
            unitLabel="TRADE EST."
            bars={[
              { label: "DNS Operator", value: 10, displayValue: "~10%" },
              { label: "Anguilla Treasury", value: 90, displayValue: "~90%", isRed: true },
            ]}
            position="bottom-left"
            tone="paper"
            vertical
            startFrame={6}
            durationFrames={78}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="cream" vertical>
            <div style={{ position: "absolute", left: SAFE_9X16.left + 4, top: 280 }}>
              <DigitalTollRegistryBoard compact width={SAFE_9X16.width - 8} startFrame={-18} stampFrame={12} />
            </div>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep25/broll/broll_08_ethernet_patch.mp4"
          kicker="CHATGPT IGNITED THE BRANDING RUSH"
          headline="1,000,000+ SITES"
          markerSub="Active .ai registrations exploded past one million worldwide!"
          durationFrames={S3[2].durationFrames}
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-46}
          surface="ink"
          eyebrow="GLOBAL AI REGISTRATION EXPLOSION"
          title="1M+ ACTIVE .AI"
          sub="From 144K domains in 2022 past 1,000,000 active sites in early 2026!"
          sourceRight="REGISTRY DATA"
          rows={[
            { label: "2022 Active Domains", value: "144,000" },
            { label: "2024 Active Domains", value: "570,000" },
            { label: "Jan 2026 Milestone", value: "1,000,000+", accent: true },
          ]}
          footer="EVERY SINGLE ONE PAYS ANGUILLA'S GATE"
          bottomCallout={{
            label: "4-YEAR GROWTH",
            note: "2022 -> Jan 2026 boom",
            metric: "7X SURGE",
          }}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep25/broll/broll_16_highway_aerial.mp4"
          kicker="OFFICIAL MINISTRY OF FINANCE DATA"
          headline="$85M IN 2025"
          markerSub="Two letters collected EC$230.5M in a single calendar year!"
          durationFrames={S3[4].durationFrames}
          brightness={1.06}
        />
      </Sequence>

      {/* Beat 4: budget_loop (1096..1463) — ZERO promo outro; logical loop back to hook */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-46}
          surface="crimson"
          eyebrow="2025 ACTUALS -> 2027 PASSED BUDGET"
          title="51.5% OF STATE"
          sub="Pulled in $85M in 2025 and budgeted to fund OVER HALF of all government revenue!"
          sourceRight="ECCB NOV 2026"
          rows={[
            { label: "2025 Actual .ai Revenue", value: "$85.4M (40%)" },
            { label: "2027 Passed Budget Share", value: "51.5% ($134M)", accent: true },
          ]}
          footer="OVER $8,000 PER RESIDENT PER YEAR"
          bottomCallout={{
            label: "GLOBAL TOLLBOOTH",
            note: "35 sq mi -> 1M+ sites",
            metric: "$134M",
          }}
        />
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep25/broll/broll_02_palm_beach.mp4"
          kicker="35 SQUARE MILES · GLOBAL DIGITAL TOLLBOOTH"
          headline="OVER HALF THE BUDGET"
          markerSub="Funded purely by two letters at the end of a URL."
          durationFrames={S4[1].durationFrames}
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="STATE BUDGET SHARE"
            unitLabel="ECCB / MOF"
            bars={[
              { label: "2023 Actual", value: 21.1, displayValue: "21.1%" },
              { label: "2025 Actual", value: 40.0, displayValue: "40.0%" },
              { label: "2027 Budget", value: 51.5, displayValue: "51.5%!", isRed: true },
            ]}
            position="bottom-right"
            tone="ink"
            vertical
            startFrame={6}
            durationFrames={80}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="ink" vertical>
          <div style={{ position: "absolute", left: SAFE_9X16.left + 12, top: 312, width: SAFE_9X16.width - 24 }}>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#FF6E67", letterSpacing: 1.8, marginBottom: 14 }}>
              TINY ISLAND · MASSIVE TOLLBOOTH
            </div>
            <SplitFlapCounterNBE
              label="2025 ACTUAL → 2027 PASSED BUDGET"
              fromValue="$85M (2025)"
              toValue="$134M (51.5%)"
              flipFrame={-8}
              flipDuration={8}
              tone="red"
              width={SAFE_9X16.width - 40}
              fontSize={52}
            />
            <div
              style={{
                marginTop: 28,
                backgroundColor: "rgba(253,253,251,0.96)",
                borderLeft: `8px solid ${NBE_COLORS.red}`,
                padding: "22px 24px",
                width: SAFE_9X16.width - 40,
                boxSizing: "border-box",
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.6 }}>
                ANGUILLA FISCAL SURGE · ECCB & MOF
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 14, borderBottom: "1.5px dashed rgba(17,17,17,0.22)", paddingBottom: 10 }}>
                <span style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 700, color: NBE_COLORS.ink }}>2025 Actual .ai Revenue</span>
                <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, color: NBE_COLORS.ink }}>$85.4M (40%)</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 12, borderBottom: "1.5px dashed rgba(17,17,17,0.22)", paddingBottom: 10 }}>
                <span style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 700, color: NBE_COLORS.ink }}>2027 Budget Share</span>
                <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, color: NBE_COLORS.red }}>51.5% ($134M)</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 12 }}>
                <span style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 700, color: NBE_COLORS.ink }}>Per Resident (~15K)</span>
                <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, color: NBE_COLORS.ink }}>$8,000+ / YR</span>
              </div>
            </div>
          </div>
          <CutoutSpecimenStrip
            src="media/nbe/ai_keycap_cutout.png"
            tag="SOVEREIGN DIGITAL RENT"
            caption="A 15,000-person island collecting wholesale tolls from the world's fastest-growing AI industry."
            left={SAFE_9X16.left + 12}
            bottom={724}
            width={SAFE_9X16.width - 40}
          />
          <SourceBadge tag="ECCB & MOF" text="Anguilla 2025 Actuals & 2027 Passed Budget" left={SAFE_9X16.left + 12} bottom={654} dark />
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-46}
          surface="cream"
          eyebrow="SOVEREIGN TOLLBOOTH · SEAMLESS LOOP"
          title="TWO LETTERS"
          sub="Turning a tiny Caribbean territory into a global tollbooth..."
          sourceRight="ECCB / IANA"
          rows={[
            { label: "Mandatory Wholesale Toll", value: "$160 / 2 YRS", accent: true },
            { label: "Island Budget Share", value: "51.5%", accent: true },
          ]}
          footer="EVEN THOUGH..."
          bottomCallout={{
            label: "EVERY CHECKOUT",
            note: "Wires straight to Anguilla",
            metric: "~90%",
          }}
        />
      </Sequence>

      <VerticalCaptionBand words={CLIP.words} />
      <VerticalProgressBar totalFrames={CLIP.durationFrames} />
    </AbsoluteFill>
  );
};
