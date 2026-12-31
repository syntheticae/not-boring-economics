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
import { CutoutSpecimenStrip, SourceBadge } from "../components/ep24Ui";
import { buildVerticalBlooms, buildVerticalSfx, getEp24Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp24Vertical("short2");
const B1 = getVBeat(CLIP, "hook"); // 0..229 (229f)
const B2 = getVBeat(CLIP, "two_banned_assets"); // 229..774 (545f)
const B3 = getVBeat(CLIP, "hollywood_twist"); // 774..1337 (563f)
const B4 = getVBeat(CLIP, "loop_payoff"); // 1337..1446 (109f)

const S1 = sliceVSubShots(B1, 80); // [77, 76, 76]
const S2 = sliceVSubShots(B2, 92); // [91, 91, 91, 91, 91, 90]
const S3 = sliceVSubShots(B3, 94); // [94, 94, 94, 94, 94, 93]
const S4 = sliceVSubShots(B4, 56); // [55, 54]

/**
 * 9 unique daylight B-roll shots, 0 repeats, <= 3.13s per cut:
 * S1[0](77, broll_15_popcorn_cinema) + S1[2](76, broll_08_trading_desk)
 * + S2[0](91, broll_09_dollar_count) + S2[2](91, broll_01_onion_slice) + S2[4](91, broll_03_chicago_skyline)
 * + S3[0](94, broll_11_courthouse) + S3[2](94, broll_10_capitol_dc) + S3[4](94, broll_14_highway_truck)
 * + S4[0](55, broll_16_onion_chop) = 763f (52.8% of 1446f).
 */
export const brollDurationFrames = 763;

export const Ep24Short2Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.18, durationFrames: 26 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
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

      {/* Beat 1: hook (0..229) */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep24/broll/broll_15_popcorn_cinema.mp4"
          kicker="7 U.S.C. § 13-1 · FEDERAL BAN"
          headline="$5,000 FINE"
          markerSub="Why does a 1958 onion law ban Hollywood box office futures?"
          durationFrames={S1[0].durationFrames}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/cinema_ticket_cutout.png"
            label="BANNED FUTURES"
            sublabel="Up to $5,000 fine!"
            position="bottom-right"
            stickerSize={150}
            vertical
            startFrame={6}
            durationFrames={64}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-46}
          surface="crimson"
          eyebrow="TITLE 7 U.S. CODE · SECTION 13-1"
          title="EXACTLY TWO"
          sub="Federal law bans exactly two futures markets in America: onions & movie receipts!"
          sourceRight="7 U.S.C. § 13-1"
          rows={[
            { label: "Banned Market #1 (1958)", value: "YELLOW ONIONS" },
            { label: "Banned Market #2 (2010)", value: "BOX OFFICE", accent: true },
          ]}
          footer="CRUDE OIL, GOLD & EVEN WEATHER ARE 100% LEGAL"
          bottomCallout={{
            label: "STATUTORY FINE",
            note: "Federal misdemeanor penalty",
            metric: "$5,000",
          }}
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep24/broll/broll_08_trading_desk.mp4"
          kicker="AMERICAN FUTURES EXCHANGES"
          headline="TRADE WEATHER?"
          markerSub="Oil, cattle, gold, wheat — even tomorrow's weather trades legally."
          durationFrames={S1[2].durationFrames}
          brightness={1.06}
        />
      </Sequence>

      {/* Beat 2: two_banned_assets (229..774) */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep24/broll/broll_09_dollar_count.mp4"
          kicker="WALL STREET'S BIZARRE EXCEPTIONS"
          headline="ONLY 2 BANNED"
          markerSub="Out of every commodity and index on Earth, Congress singled out just two."
          durationFrames={S2[0].durationFrames}
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="cream" vertical>
          <div style={{ position: "absolute", left: SAFE_9X16.left + 12, top: 312, width: SAFE_9X16.width - 24 }}>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.8, marginBottom: 12 }}>
              FEDERAL PROHIBITION LIST · 7 U.S.C. § 13-1
            </div>
            <SplitFlapCounterNBE
              label="THE ONLY TWO ILLEGAL U.S. FUTURES MARKETS"
              fromValue="1958: ONIONS"
              toValue="2010: MOVIES"
              flipFrame={12}
              flipDuration={14}
              tone="red"
              width={SAFE_9X16.width - 40}
              fontSize={60}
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
                TITLE 7 U.S. CODE · ACTIVE PROHIBITION
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 12, borderBottom: "1.5px dashed rgba(255,255,255,0.22)", paddingBottom: 10 }}>
                <span style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 700, color: "#FFFFFF" }}>1. Yellow Onions (1958)</span>
                <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, color: NBE_COLORS.red }}>BANNED</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 10 }}>
                <span style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 700, color: "#FFFFFF" }}>2. Box Office Receipts (2010)</span>
                <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, color: NBE_COLORS.red }}>BANNED</span>
              </div>
            </div>
          </div>
          <CutoutSpecimenStrip
            src="media/nbe/onion_sack_cutout.png"
            tag="BAN #1 · AUGUST 28, 1958"
            caption="Two insiders cornered Chicago's cold storage and crashed 50-lb onion bags to 10¢ — half the empty sack."
            left={SAFE_9X16.left + 12}
            bottom={724}
            width={SAFE_9X16.width - 40}
          />
          <SourceBadge tag="PUB. L. 85-839" text="Onion Futures Act (1958)" left={SAFE_9X16.left + 12} bottom={654} />
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep24/broll/broll_01_onion_slice.mp4"
          kicker="WHY ONIONS CAME FIRST · 1956 CRASH"
          headline="BELOW THE SACK"
          markerSub="Two Chicago insiders crashed prices below an empty burlap bag!"
          durationFrames={S2[2].durationFrames}
          brightness={1.08}
        >
          <BrollFloatingStatChartNBE
            title="LEGAL vs BANNED FUTURES"
            unitLabel="U.S. FEDERAL LAW"
            bars={[
              { label: "Oil, Gold, Wheat & Weather", value: 100, displayValue: "LEGAL" },
              { label: "Yellow Onions (1958)", value: 12, displayValue: "BANNED", isRed: true },
              { label: "Box Office Receipts (2010)", value: 12, displayValue: "BANNED", isRed: true },
            ]}
            position="bottom-left"
            tone="paper"
            vertical
            startFrame={6}
            durationFrames={76}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-46}
          surface="ink"
          eyebrow="BAN #1 · CHICAGO 1955–1958"
          title="10¢ CRASH"
          sub="Two insiders locked Chicago's warehouses and crashed 50-lb sacks below burlap cost!"
          sourceRight="USDA CEA DOCKET 72"
          rows={[
            { label: "Empty 50-lb Burlap Bag", value: "$0.20" },
            { label: "March 15, 1956 Intraday Low", value: "$0.10", accent: true },
            { label: "Congressional Response", value: "1958 BAN", accent: true },
          ]}
          footer="SO HOW DID HOLLYWOOD LAND IN THE SAME LAW?"
          bottomCallout={{
            label: "52 YEARS LATER",
            note: "June 2010 CFTC ruling",
            metric: "2010",
          }}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep24/broll/broll_03_chicago_skyline.mp4"
          kicker="52 YEARS LATER · JUNE 2010"
          headline="REGULATORS SAID YES"
          markerSub="Federal regulators finally approved real-money futures on opening-weekend tickets."
          durationFrames={S2[4].durationFrames}
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-46}
          surface="crimson"
          eyebrow="JUNE 28, 2010 · CFTC 3–2 VOTE"
          title="APPROVED!"
          sub="Cantor Exchange won federal approval to trade opening-weekend movie ticket sales!"
          sourceRight="CFTC ORDER · 2010"
          rows={[
            { label: "CFTC Commission Vote", value: "3–2 YES" },
            { label: "Hollywood Studio Reaction", value: "PANIC!", accent: true },
          ]}
          footer="STUDIOS HATED PUBLIC FLOP PRICING"
          bottomCallout={{
            label: "TIME TO BAN",
            note: "From CFTC vote to House bill",
            metric: "48 HRS",
          }}
        />
      </Sequence>

      {/* Beat 3: hollywood_twist (774..1337) */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep24/broll/broll_11_courthouse.mp4"
          kicker="JUNE 28, 2010 · CFTC APPROVAL"
          headline="PRICING A FLOP"
          markerSub="Major studios hated Wall Street pricing a summer bomb before Friday night!"
          durationFrames={S3[0].durationFrames}
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream" vertical>
            <div style={{ position: "absolute", left: SAFE_9X16.left + 12, top: 312, width: SAFE_9X16.width - 24 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.8, marginBottom: 12 }}>
                JUNE 28 → JUNE 30, 2010 · LOBBYING BLITZ
              </div>
              <SplitFlapCounterNBE
                label="CFTC APPROVAL → HOUSE DODD-FRANK BAN"
                fromValue="JUNE 28 YES"
                toValue="48 HRS: BANNED"
                flipFrame={12}
                flipDuration={14}
                tone="red"
                width={SAFE_9X16.width - 40}
                fontSize={58}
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
                  CAPITOL HILL 48-HOUR REVERSAL
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 12, borderBottom: "1.5px dashed rgba(255,255,255,0.22)", paddingBottom: 10 }}>
                  <span style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 700, color: "#FFFFFF" }}>Cantor CFTC Approval</span>
                  <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, color: "#FFFFFF" }}>JUNE 28</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 10 }}>
                  <span style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 700, color: "#FFFFFF" }}>House Dodd-Frank Ban</span>
                  <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, color: NBE_COLORS.red }}>JUNE 30</span>
                </div>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/cinema_ticket_cutout.png"
              tag="DODD-FRANK § 721(e)(10)"
              caption="Studio lobbying tucked 'motion picture box office receipts' straight into the 1958 Onion Futures Act!"
              left={SAFE_9X16.left + 12}
              bottom={724}
              width={SAFE_9X16.width - 40}
            />
            <SourceBadge tag="PUB. L. 111-203" text="Dodd-Frank § 721(e)(10) · Signed July 21, 2010" left={SAFE_9X16.left + 12} bottom={654} />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep24/broll/broll_10_capitol_dc.mp4"
          kicker="48 HOURS LATER · JUNE 30, 2010"
          headline="TUCKED IN!"
          markerSub="House lawmakers inserted movie receipts straight into the Onion Futures Act!"
          durationFrames={S3[2].durationFrames}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/onion_sack_cutout.png"
            label="48 HOURS!"
            sublabel="Shared with onions!"
            position="bottom-right"
            stickerSize={150}
            vertical
            startFrame={6}
            durationFrames={78}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-46}
          surface="ink"
          eyebrow="7 U.S.C. § 13-1 · EXACT STATUTE TEXT"
          title="TWIN BANS"
          sub="Onions and movie receipts sit side by side in the exact same federal law!"
          sourceRight="DODD-FRANK 2010"
          rows={[
            { label: "June 28, 2010", value: "CANTOR APPROVED" },
            { label: "June 30, 2010 (+48h)", value: "HOUSE BANS IT", accent: true },
            { label: "July 21, 2010", value: "SIGNED LAW", accent: true },
          ]}
          footer="LOBBYING POWER IN ACTION ON CAPITOL HILL"
          bottomCallout={{
            label: "ONLY 2 BANNED",
            note: "Across all U.S. exchanges",
            metric: "ONION + FILM",
          }}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep24/broll/broll_14_highway_truck.mp4"
          kicker="EVERY OTHER MARKET STAYS OPEN"
          headline="TWO STRANGE BEDFELLOWS"
          markerSub="Yellow onions from 1958 and Hollywood box office tickets from 2010."
          durationFrames={S3[4].durationFrames}
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-46}
          surface="crimson"
          eyebrow="STILL FEDERAL LAW TODAY"
          title="UP TO $5,000"
          sub="Trade crude oil or hurricanes legally — trade box office receipts and break the onion law!"
          sourceRight="7 U.S.C. § 13-1"
          rows={[
            { label: "Weather & Crude Oil", value: "100% LEGAL" },
            { label: "Onions & Box Office", value: "ILLEGAL", accent: true },
          ]}
          footer="NEXT TIME YOU BUY MOVIE POPCORN..."
          bottomCallout={{
            label: "STATUTE YEAR",
            note: "Amended by Dodd-Frank 2010",
            metric: "1958 -> 2010",
          }}
        />
      </Sequence>

      {/* Beat 4: loop_payoff (1337..1446) — ZERO promo end-card, seamless loop! */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep24/broll/broll_16_onion_chop.mp4"
          kicker="POPCORN & ONIONS"
          headline="ASK YOURSELF..."
          markerSub="Next time you buy popcorn at your local theater..."
          durationFrames={S4[0].durationFrames}
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-46}
          surface="ink"
          eyebrow="LOOP BACK TO TITLE 7"
          title="ASK YOURSELF"
          sub="Next time you buy popcorn at your local theater, ask yourself..."
          sourceRight="7 U.S.C. § 13-1"
          rows={[
            { label: "1958 Onion Futures Act", value: "ONIONS" },
            { label: "2010 Dodd-Frank § 721(e)(10)", value: "BOX OFFICE", accent: true },
          ]}
          footer="TWO BANNED MARKETS · ONE FEDERAL LAW"
          bottomCallout={{
            label: "PENALTY CAP",
            note: "Misdemeanor federal fine",
            metric: "$5,000",
          }}
        />
      </Sequence>

      <VerticalProgressBar totalFrames={CLIP.durationFrames} label="ONIONS & HOLLYWOOD BAN AUDIT" />
      <VerticalCaptionBand words={CLIP.words} />
    </AbsoluteFill>
  );
};
