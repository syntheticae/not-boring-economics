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
import { PropertyLeaseStackBoard } from "../../../components/nbe/PropertyLeaseStackBoard";
import { CutoutSpecimenStrip, SourceBadge } from "../components/ep23Ui";
import { buildVerticalBlooms, buildVerticalSfx, getEp23Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp23Vertical("short1");
const B1 = getVBeat(CLIP, "hook"); // 0..244 (244f)
const B2 = getVBeat(CLIP, "burger_vs_landlord"); // 244..744 (500f)
const B3 = getVBeat(CLIP, "refranchise_pivot"); // 744..1214 (470f)
const B4 = getVBeat(CLIP, "loop_payoff"); // 1214..1337 (123f)

const S1 = sliceVSubShots(B1, 84); // [82, 81, 81]
const S2 = sliceVSubShots(B2, 86); // [84, 84, 83, 83, 83, 83]
const S3 = sliceVSubShots(B3, 86); // [79, 79, 78, 78, 78, 78]
const S4 = sliceVSubShots(B4, 84); // [62, 61]

/**
 * 9 unique daylight B-roll shots, 0 repeats, <= 2.80s per cut:
 * S1[0](82, broll_01_fries_scoop) + S1[2](81, broll_03_burger_fries)
 * + S2[0](84, broll_04_patty_grill) + S2[2](83, broll_02_takeout_bags) + S2[4](83, broll_05_fryer_basket)
 * + S3[1](79, broll_09_keys_handoff) + S3[3](78, broll_12_cash_payout) + S3[5](78, broll_06_suburban_corner)
 * + S4[0](62, broll_08_intersection) = 710f (53.1% of 1337f).
 */
export const brollDurationFrames = 710;

export const Ep23Short1Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.18, durationFrames: 26 },
    { frame: B3.startFrame + S3[0].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.22, durationFrames: 16 },
    { frame: B4.startFrame + S4[1].startFrame + 4, src: "audio/sfx/sub_drop.wav", volume: 0.22, durationFrames: 18 },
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

      {/* Beat 1: hook (0..244) */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep23/broll/broll_01_fries_scoop.mp4"
          kicker="MCDONALD'S · SEC FORM 10-K"
          headline="84% MARGIN"
          markerSub="Before your local owner pays for a single fry!"
          durationFrames={S1[0].durationFrames}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/property_deed_cutout.png"
            label="RENT FIRST"
            sublabel="84.2% margin!"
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
          eyebrow="TOP-LINE RENT CUT"
          title="84.2% KEPT"
          sub="The rent cut off your lunch clears 84.2% before kitchen costs!"
          sourceRight="MCD FY25 10-K"
          rows={[
            { label: "Franchised Revenue", value: "$16.55B" },
            { label: "Franchised Margin Kept", value: "84.2%", accent: true },
          ]}
          footer="TWO OPPOSITE BUSINESSES UNDER ONE ROOF"
          bottomCallout={{
            label: "RENT STREAM",
            note: "Largest corporate revenue line",
            metric: "$10.44B",
          }}
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep23/broll/broll_03_burger_fries.mp4"
          kicker="OPEN THE AUDITED 10-K FILING"
          headline="ONE ROOF, TWO ENGINES"
          markerSub="Flipping patties vs collecting corner rent."
          durationFrames={S1[2].durationFrames}
          brightness={1.08}
        />
      </Sequence>

      {/* Beat 2: burger_vs_landlord (244..744) */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep23/broll/broll_04_patty_grill.mp4"
          kicker="DIVISION A · COMPANY KITCHENS"
          headline="UNDER 15%"
          markerSub="Beef, fries, and crew payroll swallow almost every dollar."
          durationFrames={S2[0].durationFrames}
          brightness={1.08}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-46}
          surface="ink"
          eyebrow="COMPANY-RUN KITCHENS · FY25"
          title="14.7% LEFT"
          sub="85.3% of company burger sales vanish on food, labor & repairs!"
          sourceRight="10-K P. 41"
          rows={[
            { label: "Company Burger Sales", value: "$9.69B" },
            { label: "Food, Payroll & Occupancy", value: "-$8.27B" },
            { label: "Store Margin Left", value: "14.7%", accent: true },
          ]}
          footer="GRILLING DINNER IS THIN-MARGIN WORK"
          bottomCallout={{
            label: "COMPANY PROFIT",
            note: "Out of $9.69B in meal sales",
            metric: "$1.42B",
          }}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep23/broll/broll_02_takeout_bags.mp4"
          kicker="PURE KITCHEN PEER · CHIPOTLE (CMG)"
          headline="16.2% MARGIN"
          markerSub="Even elite Chipotle kitchens cap out around 16% total operating margin."
          durationFrames={S2[2].durationFrames}
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="COOKING vs LANDLORD"
            unitLabel="FY2025 SEC 10-K"
            bars={[
              { label: "MCD Kitchens", value: 14.7, displayValue: "14.7%" },
              { label: "Chipotle Op Margin", value: 16.2, displayValue: "16.2%" },
              { label: "MCD Landlord Div.", value: 84.2, displayValue: "84.2%", isRed: true },
            ]}
            position="bottom-left"
            tone="paper"
            vertical
            startFrame={6}
            durationFrames={68}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="cream" vertical>
          <div style={{ position: "absolute", left: SAFE_9X16.left + 12, top: 342, width: SAFE_9X16.width - 24 }}>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.8, marginBottom: 14 }}>
              SEC HEAD-TO-HEAD · FY2025 10-K
            </div>
            <SplitFlapCounterNBE
              label="CHIPOTLE OP MARGIN → MCDONALD'S OP MARGIN"
              fromValue="16.2% CMG"
              toValue="46.1% MCD"
              flipFrame={14}
              flipDuration={14}
              tone="red"
              width={SAFE_9X16.width - 40}
              fontSize={62}
            />
          </div>
          <CutoutSpecimenStrip
            src="media/nbe/burger_cutout.png"
            tag="PURE FOOD CEILING"
            caption="Chipotle runs 0% franchises and posts 16.2% GAAP operating margin after corporate overhead."
            left={SAFE_9X16.left + 12}
            bottom={732}
            width={SAFE_9X16.width - 40}
          />
          <SourceBadge tag="CMG vs MCD" text="Audited FY2025 SEC Form 10-K Filings" left={SAFE_9X16.left + 12} bottom={660} />
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep23/broll/broll_05_fryer_basket.mp4"
          kicker="SO HOW DID CHICAGO ESCAPE 15% MARGINS?"
          headline="SELL THE KITCHENS"
          markerSub="Keep the dirt underneath — offload the fryers!"
          durationFrames={S2[4].durationFrames}
          brightness={1.08}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-46}
          surface="crimson"
          eyebrow="THE 10-YEAR PIVOT (2015–2025)"
          title="4,000+ SOLD"
          sub="Headquarters sold over 4,000 kitchens while locking in the land!"
          sourceRight="FY15 → FY25"
          rows={[
            { label: "2015 Company Kitchens", value: "6,444" },
            { label: "2025 Company Kitchens", value: "2,039", accent: true },
          ]}
          footer="SHED THE GRILLS · KEEP THE REAL ESTATE"
          bottomCallout={{
            label: "FRANCHISED NOW",
            note: "Global restaurant share",
            metric: "95.5%",
          }}
        />
      </Sequence>

      {/* Beat 3: refranchise_pivot (744..1214) */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <GraphPaperDesk surface="cream" vertical>
            <div style={{ position: "absolute", left: SAFE_9X16.left + 8, top: 298 }}>
              <PropertyLeaseStackBoard compact width={SAFE_9X16.width - 24} startFrame={-20} stampFrame={6} />
            </div>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep23/broll/broll_09_keys_handoff.mp4"
          kicker="IRON CONTROL OVER THE REAL ESTATE"
          headline="HQ HOLDS THE KEYS"
          markerSub="Local owners absorb food inflation and staffing bills every day."
          durationFrames={S3[1].durationFrames}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/house_key_cutout.png"
            label="20-YR LEASE"
            sublabel="Chicago keeps dirt!"
            position="bottom-right"
            stickerSize={150}
            vertical
            startFrame={6}
            durationFrames={64}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-46}
          surface="ink"
          eyebrow="LOCAL OWNER RISK vs HQ CUT"
          title="GROSS SALES"
          sub="Chicago collects rent & royalties straight off top-line register sales!"
          sourceRight="MCD FY25 10-K"
          rows={[
            { label: "Beef, Fries & Staffing Bills", value: "LOCAL OWNER" },
            { label: "Rent + Royalty Priority Cut", value: "CHICAGO HQ", accent: true },
            { label: "Share of Restaurant Profit", value: "90.7%", accent: true },
          ]}
          footer="ZERO BEEF INVOICES · ZERO CREW PAYROLL"
          bottomCallout={{
            label: "LANDLORD MARGIN",
            note: "$13.93B on $16.55B revenue",
            metric: "84.2%",
          }}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep23/broll/broll_12_cash_payout.mp4"
          kicker="STRAIGHT OFF GROSS REGISTER SALES"
          headline="$13.93B MARGIN"
          markerSub="Rent and royalties deliver 90.7% of McDonald's restaurant profit pool."
          durationFrames={S3[3].durationFrames}
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk surface="cream" vertical>
          <div style={{ position: "absolute", left: SAFE_9X16.left + 12, top: 342, width: SAFE_9X16.width - 24 }}>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.8, marginBottom: 14 }}>
              THE MARGIN CHASM · FY2025 AUDITED
            </div>
            <SplitFlapCounterNBE
              label="BURGER STORE MARGIN → LANDLORD MARGIN"
              fromValue="14.7% FOOD"
              toValue="84.2% RENT"
              flipFrame={12}
              flipDuration={14}
              tone="red"
              width={SAFE_9X16.width - 40}
              fontSize={62}
            />
          </div>
          <CutoutSpecimenStrip
            src="media/nbe/red_fries_cutout.png"
            tag="TRAFFIC vs SURPLUS"
            caption="Hot fries pull diners onto the lot — long-term control over the real estate keeps the margin."
            left={SAFE_9X16.left + 12}
            bottom={732}
            width={SAFE_9X16.width - 40}
          />
          <SourceBadge tag="MCD 10-K" text="Franchised $13.93B vs Company-Owned $1.42B" left={SAFE_9X16.left + 12} bottom={660} />
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep23/broll/broll_06_suburban_corner.mp4"
          kicker="PRIME INTERSECTIONS WORLDWIDE"
          headline="OWN THE CORNER"
          markerSub="Control the bottleneck and let franchisees run the grill."
          durationFrames={S3[5].durationFrames}
          brightness={1.06}
        />
      </Sequence>

      {/* Beat 4: loop_payoff (1214..1337) — ZERO promo end-card, seamless loop! */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep23/broll/broll_08_intersection.mp4"
          kicker="THE REAL ECONOMIC RULE"
          headline="CROWD vs PROFIT"
          markerSub="Burgers pull the crowd onto the lot..."
          durationFrames={S4[0].durationFrames}
          brightness={1.08}
        />
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-46}
          surface="crimson"
          eyebrow="LOOP BACK TO YOUR LUNCH"
          title="RENT WINS"
          sub="Burgers pull the crowd onto the lot, while rent keeps the profit..."
          sourceRight="NYSE: MCD"
          rows={[
            { label: "Company Burger Margin", value: "14.7%" },
            { label: "Franchised Landlord Margin", value: "84.2%", accent: true },
          ]}
          footer="OWN THE BOTTLENECK · COLLECT THE CHECK"
          bottomCallout={{
            label: "RENT MARGIN",
            note: "Before your local owner buys a fry",
            metric: "84.2%",
          }}
        />
      </Sequence>

      <VerticalProgressBar totalFrames={CLIP.durationFrames} label="MCDONALD'S LANDLORD AUDIT" />
      <VerticalCaptionBand words={CLIP.words} />
    </AbsoluteFill>
  );
};
