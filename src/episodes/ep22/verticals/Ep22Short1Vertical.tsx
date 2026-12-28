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
import { WaitlistAllocationLedger } from "../../../components/nbe/WaitlistAllocationLedger";
import { CutoutSpecimenStrip, SourceBadge } from "../components/ep22Ui";
import { buildVerticalBlooms, buildVerticalSfx, getEp22Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp22Vertical("short1");
const B1 = getVBeat(CLIP, "hook"); // 0..181 (181f)
const B2 = getVBeat(CLIP, "store_margin_trap"); // 181..593 (412f)
const B3 = getVBeat(CLIP, "allocation_ladder"); // 593..1268 (675f)
const B4 = getVBeat(CLIP, "loop_payoff"); // 1268..1405 (137f)

const S1 = sliceVSubShots(B1, 92); // 2 shots: [91, 90]
const S2 = sliceVSubShots(B2, 85); // 5 shots: [83, 83, 82, 82, 82]
const S3 = sliceVSubShots(B3, 86); // 8 shots: [85, 85, 85, 84, 84, 84, 84, 84]
const S4 = sliceVSubShots(B4, 72); // 2 shots: [69, 68]

/**
 * 9 unique daylight B-roll shots, 0 repeats, <= 3.03s per cut:
 * S1[0](91, broll_01_watch_green) + S2[0](83, broll_04_cash_fan)
 * + S2[2](82, broll_13_boardroom_charts) + S2[4](82, broll_05_cash_count)
 * + S3[1](85, broll_06_phone_browse) + S3[3](84, broll_08_diamond_rings)
 * + S3[4](84, broll_09_gold_rings) + S3[6](84, broll_10_legal_gavel)
 * + S4[0](69, broll_11_geneva_bridge) = 744f (53.0% of 1405f).
 */
export const brollDurationFrames = 744;

export const Ep22Short1Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.18, durationFrames: 28 },
    { frame: B3.startFrame + S3[0].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.22, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 4, src: "audio/sfx/sub_drop.wav", volume: 0.22, durationFrames: 20 },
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

      {/* Beat 1: hook (0..181) */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep22/broll/broll_01_watch_green.mp4"
          kicker="ROLEX SUBMARINER · JAN 2026 MSRP"
          headline="$10,050 REFUSED"
          markerSub="Why does a Rolex waitlist cost you thousands BEFORE they sell it?"
          durationFrames={S1[0].durationFrames}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep22/steel_watch_cutout.png"
            label="EXHIBITION ONLY"
            sublabel="Cash rejected!"
            position="bottom-right"
            stickerSize={154}
            vertical
            startFrame={6}
            durationFrames={76}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <VerticalForensicSlab
          surface="crimson"
          eyebrow="BOUTIQUE PARADOX"
          title="CASH REJECTED"
          sub="Bring $10,050 in cash — still get pointed to 'Exhibition Only'!"
          sourceRight="2026 US MSRP"
          rows={[
            { label: "Submariner No-Date MSRP", value: "$10,050" },
            { label: "Walk-In Allocation Today", value: "REFUSED", accent: true },
          ]}
          footer="STEP BEHIND THE MARBLE COUNTER"
          bottomCallout={{
            label: "DEALER REALITY",
            note: "90%+ stores are independent ADs",
            metric: "90%+",
          }}
        />
      </Sequence>

      {/* Beat 2: store_margin_trap (181..593) */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep22/broll/broll_04_cash_fan.mp4"
          kicker="WALK-IN WITH CASH · MARBLE COUNTER"
          headline="EXHIBITION ONLY"
          markerSub="They point straight to the display placard on the steel Submariner."
          durationFrames={S2[0].durationFrames}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <VerticalForensicSlab
          surface="ink"
          eyebrow="LSE: WOSG FY26 PUBLIC FILING"
          title="BARELY 8.5%"
          sub="Watches of Switzerland keeps razor-thin operating profit!"
          sourceRight="WOSG FY26"
          rows={[
            { label: "Annual Luxury Revenue", value: "£1.83B" },
            { label: "Gross Margin Kept", value: "35.6%" },
            { label: "Operating Profit After Rent", value: "~8.5%", accent: true },
          ]}
          footer="MARBLE LEASES & SECURITY EAT NEARLY EVERYTHING"
          bottomCallout={{
            label: "OPERATING MARGIN",
            note: "After flagship rent & showroom staff",
            metric: "8.5%",
          }}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep22/broll/broll_13_boardroom_charts.mp4"
          kicker="WATCHES OF SWITZERLAND · FY26 ACCOUNTS"
          headline="THIN STORE NET"
          markerSub="Public filings expose why dealers protect every steel watch."
          durationFrames={S2[2].durationFrames}
          brightness={1.22}
        >
          <BrollFloatingStatChartNBE
            title="WOSG FY26 MARGIN"
            unitLabel="% OF REVENUE"
            bars={[
              { label: "Gross Margin", value: 35.6, displayValue: "35.6%" },
              { label: "Operating Net", value: 8.5, displayValue: "~8.5%", isRed: true },
            ]}
            position="bottom-left"
            tone="paper"
            vertical
            startFrame={8}
            durationFrames={66}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="cream" vertical>
          <div style={{ position: "absolute", left: SAFE_9X16.left + 12, top: 350, width: SAFE_9X16.width - 24 }}>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.8, marginBottom: 14 }}>
              AUDITED SHOWROOM MATH · LSE: WOSG
            </div>
            <SplitFlapCounterNBE
              label="GROSS MARGIN → OPERATING PROFIT"
              fromValue="35.6% GROSS"
              toValue="8.5% PROFIT"
              flipFrame={16}
              flipDuration={14}
              tone="red"
              width={SAFE_9X16.width - 40}
              fontSize={62}
            />
          </div>
          <CutoutSpecimenStrip
            src="media/nbe/marble_bank_cutout.png"
            tag="HIGH FIXED OVERHEAD"
            caption="Marble flagships, armored guards, and trained watch specialists leave thin store profit."
            left={SAFE_9X16.left + 12}
            bottom={735}
            width={SAFE_9X16.width - 40}
          />
          <SourceBadge tag="WOSG FY26" text="Watches of Switzerland Results (May 2026)" left={SAFE_9X16.left + 12} bottom={662} />
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep22/broll/broll_05_cash_count.mp4"
          kicker="NOW IMAGINE A STEEL WATCH LANDS"
          headline="IN THE SAFE"
          markerSub="It trades thousands above official retail outside the door!"
          durationFrames={S2[4].durationFrames}
        />
      </Sequence>

      {/* Beat 3: allocation_ladder (593..1268) */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <GraphPaperDesk surface="cream" vertical>
            <div style={{ position: "absolute", left: SAFE_9X16.left + 8, top: 298 }}>
              <WaitlistAllocationLedger compact width={SAFE_9X16.width - 24} startFrame={-20} stampFrame={6} />
            </div>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep22/broll/broll_06_phone_browse.mp4"
          kicker="RESALE ARBITRAGE · INSTANT FLIP"
          headline="PURE UPSIDE"
          markerSub="Sell to a walk-in stranger and they can flip it online tonight!"
          durationFrames={S3[1].durationFrames}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <VerticalForensicSlab
          surface="crimson"
          eyebrow="DEALER SELF-INTEREST"
          title="ZERO FLIPPERS"
          sub="Why gift thousands of instant spread to a stranger who never returns?"
          sourceRight="SPEND FILTER"
          rows={[
            { label: "Walk-In Cash Buyer", value: "NO HISTORY", accent: true },
            { label: "Repeat Jewelry Client", value: "HIGH MARGIN" },
            { label: "Steel Safe Allocation", value: "VIP REWARD", accent: true },
          ]}
          footer="THE WAITLIST SORTS REPEAT BUYERS FROM FLIPPERS"
          bottomCallout={{
            label: "ALLOCATION RULE",
            note: "Save scarce steel for loyal spenders",
            metric: "VIP",
          }}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep22/broll/broll_08_diamond_rings.mp4"
          kicker="HIGHER-MARGIN SHOWROOM ITEMS"
          headline="DIAMOND JEWELRY"
          markerSub="Repeat buyers who purchase jewelry first move up the list!"
          durationFrames={S3[3].durationFrames}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep22/watch_box_cutout.png"
            label="VIP HISTORY"
            sublabel="Unlocks steel stock!"
            position="bottom-right"
            stickerSize={150}
            vertical
            startFrame={6}
            durationFrames={68}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep22/broll/broll_09_gold_rings.mp4"
          kicker="SLOW-MOVING DISPLAY CASE INVENTORY"
          headline="SOLID GOLD FIRST"
          markerSub="Bundling clears gold and dress watches sitting in the case."
          durationFrames={S3[4].durationFrames}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <VerticalForensicSlab
          surface="ink"
          eyebrow="CAVALLERI V. HERMÈS · N.D. CAL."
          title="SUED & DISMISSED"
          sub="Shoppers challenged this exact luxury bundling game in federal court!"
          sourceRight="SEPT 2025"
          rows={[
            { label: "Claim Filed (Mar 2024)", value: "ANTITRUST TYING" },
            { label: "Judge Donato (Sept 2025)", value: "DISMISSED", accent: true },
            { label: "Status (2026)", value: "9TH CIR. APPEAL" },
          ]}
          footer="FAVORING LOYAL BUYERS WASN'T AUTOMATICALLY ILLEGAL"
          bottomCallout={{
            label: "COURT BENCHMARK",
            note: "Dismissed with prejudice in N.D. Cal.",
            metric: "CLEARED",
          }}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep22/broll/broll_10_legal_gavel.mp4"
          kicker="FEDERAL COURT BENCHMARK · SEPT 2025"
          headline="TYING DISMISSED"
          markerSub="A California judge dismissed the Hermès Birkin tying claim!"
          durationFrames={S3[6].durationFrames}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/gavel_cutout.png"
            label="LEGAL GREEN LIGHT"
            sublabel="Dismissed Sept 2025!"
            position="bottom-right"
            stickerSize={150}
            vertical
            startFrame={6}
            durationFrames={68}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B3.startFrame + S3[7].startFrame} durationInFrames={S3[7].durationFrames}>
        <GraphPaperDesk surface="cream" vertical>
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left + 12,
              top: 320,
              width: SAFE_9X16.width - 28,
              backgroundColor: NBE_COLORS.receipt,
              border: `3.5px solid ${NBE_COLORS.ink}`,
              borderTop: `11px solid ${NBE_COLORS.red}`,
              padding: "24px 26px",
              boxShadow: "0 20px 44px rgba(17,17,17,0.16)",
              boxSizing: "border-box",
            }}
          >
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13.5, fontWeight: 800, letterSpacing: 1.8, color: NBE_COLORS.red }}>
              U.S. DISTRICT COURT · N.D. CAL. (SEPT 17, 2025)
            </div>
            <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 1.0, marginTop: 8 }}>
              CAVALLERI V. HERMÈS
            </div>
            <div style={{ height: 2, backgroundColor: NBE_COLORS.ink, margin: "14px 0" }} />
            <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 1.32 }}>
              Judge James Donato dismissed antitrust tying claims{" "}
              <span style={{ backgroundColor: "rgba(215,38,30,0.18)", color: NBE_COLORS.red, padding: "2px 6px" }}>
                with prejudice
              </span>{" "}
              — favoring loyal repeat luxury buyers isn&apos;t automatically illegal.
            </div>
            <div
              style={{
                marginTop: 18,
                backgroundColor: NBE_COLORS.ink,
                color: "#FFFFFF",
                borderLeft: `7px solid ${NBE_COLORS.red}`,
                padding: "12px 16px",
                fontFamily: NBE_FONTS.mono,
                fontSize: 14,
                fontWeight: 800,
                letterSpacing: 1.4,
              }}
            >
              RESULT: LEGAL GREEN LIGHT FOR VIP ALLOCATION
            </div>
          </div>
          <CutoutSpecimenStrip
            src="media/nbe/gavel_cutout.png"
            tag="9TH CIRCUIT APPEAL"
            caption="Pending on appeal (No. 25-6587) — retailers keep sorting repeat clients."
            left={SAFE_9X16.left + 12}
            bottom={735}
            width={SAFE_9X16.width - 28}
          />
          <SourceBadge tag="N.D. CAL. 2025" text="Case 3:24-cv-01707 · Sept 17, 2025" left={SAFE_9X16.left + 12} bottom={662} />
        </GraphPaperDesk>
      </Sequence>

      {/* Beat 4: loop_payoff (1268..1405) — Logical seamless loop, ZERO promo outro! */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep22/broll/broll_11_geneva_bridge.mp4"
          kicker="8.5% MARGIN + LEGAL GREEN LIGHT"
          headline="BUILT-IN FILTER"
          markerSub="Those two forces explain every locked boutique display case..."
          durationFrames={S4[0].durationFrames}
        />
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <VerticalForensicSlab
          surface="crimson"
          eyebrow="THE ECONOMIC REALITY"
          title="THE REAL PUZZLE:"
          sub="8.5% store margin + legal green light explain the $10,050 waitlist!"
          sourceRight="WOSG · N.D. CAL."
          rows={[
            { label: "Dealer Operating Profit", value: "~8.5%" },
            { label: "Federal Tying Ruling", value: "DISMISSED", accent: true },
          ]}
          footer="WAITLIST = CUSTOMER-SORTING FILTER"
          bottomCallout={{
            label: "SUBMARINER MSRP",
            note: "Cash alone rarely opens the safe",
            metric: "$10,050",
          }}
        />
      </Sequence>

      <VerticalCaptionBand words={CLIP.words} />
      <VerticalProgressBar totalFrames={CLIP.durationFrames} />
    </AbsoluteFill>
  );
};
