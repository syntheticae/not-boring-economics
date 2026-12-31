import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { DeskCameraCanvas } from "../../../components/nbe/DeskCameraCanvas";
import {
  CutoutSpecimenStrip,
  HeroMetricCard,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
} from "../../../components/nbe/EpisodeEditorialKit";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicMapCanvas } from "../../../components/nbe/ForensicMapCanvas";
import { FranchiseFeeSplitCard } from "../../../components/nbe/FranchiseFeeSplitCard";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import {
  EditorialBarChart,
  MarkerSplitBar,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp35Chapter,
} from "./chapterHelpers";

const CH04 = getEp35Chapter("ch04");
const B1 = getBeat(CH04, "b01_ach_direct_debit"); // 0..521 (521f)
const B2 = getBeat(CH04, "b02_routing_number_moat"); // 521..913 (392f)
const B3 = getBeat(CH04, "b03_asset_light_franchise"); // 913..1492 (579f)
const B4 = getBeat(CH04, "b04_seventy_two_percent_toll"); // 1492..2252 (760f)

const S1 = [
  { id: "b01_broll_banking", startFrame: 0, durationFrames: 136 },
  { id: "b01_ach_splitbar", startFrame: 136, durationFrames: 194 },
  { id: "b01_ach_evidence", startFrame: 330, durationFrames: B1.durationFrames - 330 }, // 191f
];

const S2 = [
  { id: "b02_broll_treadmill", startFrame: 0, durationFrames: 134 },
  { id: "b02_ach_desk_camera", startFrame: 134, durationFrames: B2.durationFrames - 134 }, // 258f
];

const S3 = [
  { id: "b03_broll_bills", startFrame: 0, durationFrames: 134 },
  { id: "b03_us_club_map", startFrame: 134, durationFrames: 205 },
  { id: "b03_broll_gym_floor", startFrame: 339, durationFrames: 134 },
  { id: "b03_franchise_cards", startFrame: 473, durationFrames: B3.durationFrames - 473 }, // 106f
];

const S4 = [
  { id: "b04_broll_treadmills", startFrame: 0, durationFrames: 134 },
  { id: "b04_franchise_fee_split", startFrame: 134, durationFrames: 230 },
  { id: "b04_segment_margin_bar", startFrame: 364, durationFrames: 210 },
  { id: "b04_crimson_verdict", startFrame: 574, durationFrames: B4.durationFrames - 574 }, // 186f
];

/**
 * 5 unique daylight B-roll shots, 0 within-chapter duplicates, 0 overlap with Ch03/Ch05:
 * S1[0](136, broll_16) + S2[0](134, broll_01) + S3[0](134, broll_02)
 * + S3[2](134, broll_03) + S4[0](134, broll_04)
 * = 672f (29.8% of 2252f).
 */
export const brollDurationFrames = 672;

export const Ep35Ch04AchAndFranchiseToll: React.FC = () => {
  const sfxCues = buildBeatSfx(CH04.beats, [
    { frame: 4, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + S1[2].startFrame + 8, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 12, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 16, src: "audio/sfx/sfx_card_slap.wav", volume: 0.19, durationFrames: 16 },
    { frame: B4.startFrame + S4[2].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + S4[3].startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + S4[3].startFrame + 10, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH04.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_forensic_a.mp3"
        bgmMode="master"
        totalFrames={CH04.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH04.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 12, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_ach_direct_debit (0..521) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep35/broll/broll_16.mp4"
          playbackRate={0.85}
          mode="fullbleed"
          kicker="CHAPTER 04 · DIRECT CHECKING ACCOUNT PLUMBING (FY25 10-K)"
          badgeText="87% BANK ACH"
          badgeSub="87% of system dues draft straight from checking — skipping cards."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/card_cutout.png"
            label="CARDS EXPIRE EVERY 3–4 YRS"
            sublabel="Routing numbers stay put!"
            position="top-right"
            stickerSize={188}
            startFrame={-6}
            durationFrames={S1[0].durationFrames + 24}
            seed={3540}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3541}>
              <SafeKicker label="PAYMENT RAIL AUDIT · DIRECT BANK ACH VS. EXPIRING PLASTIC CARDS" tone="red" />
              <MarkerSplitBar
                title="HOW DUES CLEAR: *87% DIRECT ACH* VS. 13% CARDS"
                subtitle="Audited PLNT FY2025 Form 10-K — ~87% of system-wide dues (92% at corporate clubs) bypass credit and debit cards"
                segments={[
                  { label: "Direct Bank ACH Drafts (~17th of Month)", value: 87, displayValue: "87% BANK ACH", isRed: true },
                  { label: "Credit & Debit Cards", value: 13, displayValue: "13% CARDS" },
                ]}
                surface="cream"
                x={88}
                y={176}
                width={1744}
                height={340}
                startFrame={-12}
                seed={3541}
              />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 552,
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 28,
                }}
              >
                <div
                  style={{
                    backgroundColor: NBE_COLORS.receipt,
                    border: `2.5px solid ${NBE_COLORS.ink}`,
                    borderTop: `6px solid ${NBE_COLORS.ink}`,
                    padding: "20px 26px",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.3 }}>
                    1. CARD-BASED STREAMING APPS
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 38, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 6 }}>
                    PLASTIC EXPIRES → PASSIVE CHURN
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 6, lineHeight: 1.3 }}>
                    Every time a lost or expired card arrives in the mail, recurring streaming apps break automatically.
                  </div>
                </div>
                <div
                  style={{
                    backgroundColor: NBE_COLORS.receipt,
                    border: `2.5px solid ${NBE_COLORS.red}`,
                    borderTop: `6px solid ${NBE_COLORS.red}`,
                    padding: "20px 26px",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.3 }}>
                    2. PLANET FITNESS · BANK ROUTING NUMBER
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 38, fontWeight: 700, color: NBE_COLORS.red, marginTop: 6 }}>
                    CHECKING ACCOUNTS STAY OPEN FOR YEARS
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 6, lineHeight: 1.3 }}>
                    Drafting straight via ACH near the 17th eliminates card-expiration failures and lowers involuntary churn.
                  </div>
                </div>
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/card_cutout.png"
                items={[
                  { label: "SYSTEM ACH SHARE", value: "~87% OF DUES", accent: true },
                  { label: "CORPORATE CLUBS", value: "92% DIRECT ACH", accent: true },
                  { label: "DRAFT TIMING", value: "NEAR 17TH MONTHLY" },
                ]}
                bottom={96}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3542}>
            <SafeKicker label="AUDITED SEC FILING · PLNT FORM 10-K ON ACH DIRECT DEBIT" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="PLANET FITNESS INC. (PLNT) · FY2025 SEC FORM 10-K (ITEM 1)"
              filingMeta="DIRECT BANK DRAFT ARCHITECTURE · FILED FEB 25, 2026"
              excerptLines={[
                {
                  text: "Roughly 87% of system-wide dues (and 92% at corporate-owned clubs) clear via ACH direct debit from checking accounts around the 17th of each month.",
                  highlightPhrase: "87% of system-wide dues (and 92% at corporate-owned clubs) clear via ACH",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Management notes ACH drafts deliver 'less frequent expiration... and reduced exposure to subjective chargeback or dispute claims' compared to payment cards.",
                  highlightPhrase: "less frequent expiration... and reduced exposure to subjective chargeback",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
              ]}
              marginNote="Utility-grade billing plumbing!"
              x={140}
              y={176}
              width={1640}
              startFrame={-12}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep35/gym_padlock_cutout.png"
              items={[
                { label: "EXPIRATION RISK", value: "FAR LOWER THAN CARDS" },
                { label: "DISPUTE EXPOSURE", value: "CUTS CHARGEBACK CLAIMS", accent: true },
                { label: "CASH PREDICTABILITY", value: "UTILITY-LIKE RECURRING" },
              ]}
              bottom={96}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_routing_number_moat (521..913) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep35/broll/broll_01.mp4"
          playbackRate={0.85}
          mode="fullbleed"
          kicker="THE ROUTING-NUMBER MOAT · LOWER INVOLUNTARY CHURN"
          badgeText="92% CORP ACH"
          badgeSub="Checking accounts rarely expire and cut subjective disputes."
          brightness={1.12}
        >
          <BrollFloatingStatChartNBE
            title="DIRECT ACH DEBIT SHARE"
            unitLabel="FY2025 10-K"
            bars={[
              { label: "System-Wide Dues", value: 87, displayValue: "87% ACH" },
              { label: "Corporate-Owned Clubs", value: 92, displayValue: "92% ACH", isRed: true },
            ]}
            position="top-right"
            tone="ink"
            startFrame={-6}
            durationFrames={S2[0].durationFrames + 24}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <DeskCameraCanvas
            worldWidth={2040}
            worldHeight={1160}
            keyframes={[
              { frame: 0, fx: 1012, fy: 578, zoom: 1.0 },
              { frame: Math.round(S2[1].durationFrames * 0.5), fx: 1020, fy: 580, zoom: 1.028 },
              { frame: S2[1].durationFrames, fx: 1028, fy: 582, zoom: 1.014 },
            ]}
          >
            <GraphPaperDesk surface="cream">
              <div style={{ position: "absolute", left: 60, top: 40, width: 1920, height: 1080 }}>
                <SafeKicker label="THE SILENT PLUMBING LEDGER · ACH DRAFT TO 7% POS AUTO-DEDUCTION" tone="red" left={96} />
                <div
                  style={{
                    position: "absolute",
                    left: 96,
                    top: 194,
                    width: 1724,
                    height: 584,
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr 1fr",
                    gap: 24,
                  }}
                >
                  <div
                    style={{
                      backgroundColor: NBE_COLORS.receipt,
                      border: `2.5px solid ${NBE_COLORS.ink}`,
                      borderTop: `9px solid ${NBE_COLORS.ink}`,
                      padding: "24px 26px",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      boxShadow: "0 20px 40px rgba(17,17,17,0.12)",
                    }}
                  >
                    <div>
                      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.3 }}>
                        STEP 1 · CHECKING ACCOUNT PULL
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12 }}>
                        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 72, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 0.96 }}>
                          87% ACH
                        </div>
                        <Img
                          src={staticFile("media/nbe/card_cutout.png")}
                          style={{ width: 104, height: 92, objectFit: "contain", filter: "drop-shadow(0 8px 14px rgba(17,17,17,0.2))" }}
                        />
                      </div>
                      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 10 }}>
                        92% AT CORP CLUBS · NEAR 17TH
                      </div>
                      <div style={{ marginTop: 22, padding: "14px 16px", backgroundColor: "#F2EFE7", borderLeft: `4px solid ${NBE_COLORS.ink}`, display: "flex", flexDirection: "column", gap: 6 }}>
                        <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 12, fontWeight: 800, color: NBE_COLORS.muted }}>RAIL COMPARISON</span>
                        <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 28, fontWeight: 700, color: NBE_COLORS.ink }}>ROUTING # &gt; 3-YR PLASTIC CARD</span>
                      </div>
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.3, borderTop: "1.5px dashed rgba(17,17,17,0.18)", paddingTop: 16 }}>
                      Member bank routing numbers do not expire every three years like debit cards — keeping drafts live.
                    </div>
                  </div>

                  <div
                    style={{
                      backgroundColor: NBE_COLORS.receipt,
                      border: `2.5px solid ${NBE_COLORS.red}`,
                      borderTop: `9px solid ${NBE_COLORS.red}`,
                      padding: "24px 26px",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      boxShadow: "0 20px 40px rgba(17,17,17,0.14)",
                    }}
                  >
                    <div>
                      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.3 }}>
                        STEP 2 · POS AUTO-DEDUCTION
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12 }}>
                        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 72, fontWeight: 700, color: NBE_COLORS.red, lineHeight: 0.96 }}>
                          7.0% CUT
                        </div>
                        <Img
                          src={staticFile("media/nbe/tollgate_booth_cutout.png")}
                          style={{ width: 104, height: 92, objectFit: "contain", filter: "drop-shadow(0 8px 14px rgba(17,17,17,0.2))" }}
                        />
                      </div>
                      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red, marginTop: 10 }}>
                        SLICED BEFORE FRANCHISEE PAYOUT
                      </div>
                      <div style={{ marginTop: 22, padding: "14px 16px", backgroundColor: "rgba(215,38,30,0.08)", borderLeft: `4px solid ${NBE_COLORS.red}`, display: "flex", flexDirection: "column", gap: 6 }}>
                        <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 12, fontWeight: 800, color: NBE_COLORS.red }}>FY25 AUDITED ROYALTY POOL</span>
                        <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 28, fontWeight: 700, color: NBE_COLORS.ink }}>$314.6M ROYALTY · 6.7% AVG</span>
                      </div>
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.3, borderTop: "1.5px dashed rgba(215,38,30,0.28)", paddingTop: 16 }}>
                      The central billing processor deducts corporate&apos;s royalty and ad-fund fees automatically before clubs receive net cash.
                    </div>
                  </div>

                  <div
                    style={{
                      backgroundColor: NBE_COLORS.receipt,
                      border: `2.5px solid ${NBE_COLORS.ink}`,
                      borderTop: `9px solid ${NBE_COLORS.ink}`,
                      padding: "24px 26px",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      boxShadow: "0 20px 40px rgba(17,17,17,0.12)",
                    }}
                  >
                    <div>
                      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.3 }}>
                        STEP 3 · LOWER DISPUTE FRICTION
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12 }}>
                        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 72, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 0.96 }}>
                          $5.3B FLOW
                        </div>
                        <Img
                          src={staticFile("media/nbe/rubber_stamp_cutout.png")}
                          style={{ width: 104, height: 92, objectFit: "contain", filter: "drop-shadow(0 8px 14px rgba(17,17,17,0.2))" }}
                        />
                      </div>
                      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 10 }}>
                        FEWER SUBJECTIVE CHARGEBACKS
                      </div>
                      <div style={{ marginTop: 22, padding: "14px 16px", backgroundColor: "#F2EFE7", borderLeft: `4px solid ${NBE_COLORS.ink}`, display: "flex", flexDirection: "column", gap: 6 }}>
                        <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 12, fontWeight: 800, color: NBE_COLORS.muted }}>10-K ITEM 1 DISCLOSURE</span>
                        <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 28, fontWeight: 700, color: NBE_COLORS.ink }}>UTILITY-GRADE BILLING FLOAT</span>
                      </div>
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.3, borderTop: "1.5px dashed rgba(17,17,17,0.18)", paddingTop: 16 }}>
                      Direct checking rails shield recurring dues from casual card disputes — stabilizing franchise royalties for HQ.
                    </div>
                  </div>
                </div>

                <LowerLedgerAnchor
                  cutoutSrc="media/nbe/cash_brick_cutout.png"
                  items={[
                    { label: "DIRECT BANK ACH", value: "87% SYSTEM · 92% CORP" },
                    { label: "NEW U.S. ROYALTY", value: "7.0% AUTO-DEDUCTED", accent: true },
                    { label: "SYSTEM BILLINGS", value: "$5.3 BILLION (FY25)", accent: true },
                  ]}
                  bottom={100}
                />
              </div>
            </GraphPaperDesk>
          </DeskCameraCanvas>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 3: b03_asset_light_franchise (913..1492) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep35/broll/broll_02.mp4"
            playbackRate={0.85}
            mode="fullbleed"
            kicker="ASSET-LIGHT FOOTPRINT · SOMEBODY ELSE PAYS THE LEASE"
            badgeText="89.9% FRANCHISED"
            badgeSub="2,604 of 2,896 clubs run on franchisees' leases and payroll."
            brightness={0.98}
          >
            <BrollStickerPopupNBE
              stickerSrc="media/nbe/tollgate_booth_cutout.png"
              label="ONLY 292 CORP CLUBS"
              sublabel="86 outside owner groups!"
              position="top-right"
              stickerSize={188}
              startFrame={-6}
              durationFrames={S3[0].durationFrames + 24}
              seed={3543}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <ForensicMapCanvas
          surface="cream"
          center={[-96.5, 38.6]}
          scale={1140}
          eyebrow="FY2025 SEC FORM 10-K · 2,896 CLUBS ACROSS THE SYSTEM"
          title="89.9% FRANCHISED (2,604) VS. 10.1% CORP (292)"
          pins={[
            {
              name: "HAMPTON, NH (HQ)",
              lon: -70.84,
              lat: 42.94,
              tag: "7% ROYALTY HQ",
              isRed: true,
              revealFrame: 0,
              labelSide: "left",
            },
            {
              name: "MIDWEST GROUPS",
              lon: -87.63,
              lat: 41.88,
              tag: "2,604 FRANCHISED",
              isRed: false,
              revealFrame: 0,
              labelSide: "top",
            },
            {
              name: "TEXAS / SUNBELT",
              lon: -96.8,
              lat: 32.78,
              tag: "89.9% OUTSIDE CAPEX",
              isRed: true,
              revealFrame: 0,
              labelSide: "bottom",
            },
            {
              name: "WEST COAST SCALE",
              lon: -118.24,
              lat: 34.05,
              tag: "20.8M SYSTEM MEMBERS",
              isRed: false,
              revealFrame: 0,
              labelSide: "left",
            },
          ]}
          arcs={[
            {
              from: [-118.24, 34.05],
              to: [-70.84, 42.94],
              label: "7% POS ROYALTY",
              startFrame: 4,
              durationFrames: 24,
            },
            {
              from: [-96.8, 32.78],
              to: [-70.84, 42.94],
              label: "87% BANK ACH",
              labelDy: 16,
              startFrame: 12,
              durationFrames: 24,
            },
          ]}
        >
          <LowerLedgerAnchor
            cutoutSrc="media/nbe/tollgate_booth_cutout.png"
            items={[
              { label: "FRANCHISED CLUBS", value: "2,604 (89.9%)", accent: true },
              { label: "CORPORATE CLUBS", value: "292 (10.1%)" },
              { label: "OWNER SCALE", value: "86 GROUPS (98% ≥3 CLUBS)" },
            ]}
            bottom={96}
          />
        </ForensicMapCanvas>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep35/broll/broll_03.mp4"
          playbackRate={0.85}
          mode="fullbleed"
          kicker="OUTSIDE CAPITAL · FRANCHISEES CARRY RENT, DEBT & STAFF"
          badgeText="2,604 FRANCHISED"
          badgeSub="Outside owners fund suburban leases, buildouts, and local staff."
          brightness={1.12}
        >
          <BrollFloatingStatChartNBE
            title="CLUB OWNERSHIP FOOTPRINT"
            unitLabel="DEC 31, 2025"
            bars={[
              { label: "Franchised Clubs (89.9%)", value: 2604, displayValue: "2,604", isRed: true },
              { label: "Corporate Clubs (10.1%)", value: 292, displayValue: "292" },
            ]}
            position="top-right"
            tone="ink"
            startFrame={-6}
            durationFrames={S3[2].durationFrames + 24}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3544}>
            <SafeKicker label="ASSET-LIGHT BALANCE SHEET · WHO FUNDS THE SUBURBAN REAL ESTATE" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 204,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "stretch",
                gap: 40,
              }}
            >
              <HeroMetricCard tag="TOTAL NETWORK (FY25)" sub="2,962 clubs by Q3 '26!" accent="light" width={510} startFrame={-12}>
                2,896
              </HeroMetricCard>
              <HeroMetricCard tag="FRANCHISED SHARE" sub="2,604 outside-funded clubs!" accent="red" width={510} startFrame={-12}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={8}>
                  89.9%
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="CORPORATE STAFF" sub="Lean HQ + 292 corp clubs!" accent="ink" width={510} startFrame={-12}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={12}>
                  4,393
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/tollgate_booth_cutout.png"
              tag="OUTSIDE LEASE & CONSTRUCTION DEBT"
              caption="86 multi-club franchise groups (98% in ≥3-club groups) sign the 12-year leases and carry local payroll."
              left={88}
              bottom={246}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/ep35/gym_treadmill_cutout.png"
              tag="HEADQUARTERS STAYS LEAN"
              caption="Corporate runs just 4,393 staff across HQ and 292 owned clubs — while collecting royalties on all 2,604 franchised boxes."
              right={88}
              bottom={246}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/cash_brick_cutout.png"
              items={[
                { label: "FRANCHISEE SHARE", value: "89.9% OF SYSTEM" },
                { label: "CORPORATE SHARE", value: "10.1% (292 CLUBS)" },
                { label: "PIPELINE (FY25 / Q3 '26)", value: "~750 / >650 NEW CLUBS", accent: true },
              ]}
              bottom={96}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_seventy_two_percent_toll (1492..2252) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep35/broll/broll_04.mp4"
            playbackRate={0.85}
            mode="fullbleed"
            kicker="THE HIGHWAY TOLLBOOTH · 7% ROYALTY DEDUCTED AT THE POS"
            badgeText="71.9% EBITDA MARGIN"
            badgeSub="Franchise EBITDA hits 71.9% — and 88.4% ex-pass-through ad funds."
            brightness={1.14}
          >
            <BrollStickerPopupNBE
              stickerSrc="media/nbe/rubber_stamp_cutout.png"
              label="AUTO-DEDUCTED AT POS"
              sublabel="Zero floors mopped!"
              position="top-right"
              stickerSize={188}
              startFrame={-6}
              durationFrames={S4[0].durationFrames + 24}
              seed={3545}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3546}>
            <SafeKicker label="THE FRANCHISE FEE SPLIT · 7% ROYALTY OFF GROSS MONTHLY DUES" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 184 }}>
              <FranchiseFeeSplitCard
                filingTag="PLNT FY2025 SEC FORM 10-K · NOTE 19 SEGMENT ECONOMICS"
                folioHeader="MONTHLY MEMBER ACH DRAFT"
                folioPrice="$19.51"
                folioSub="Avg dues + $49/yr fee"
                folioLines={[
                  { label: "FY25 System Billings", value: "$5.3B" },
                  { label: "Direct Checking ACH", value: "~87%" },
                  { label: "New U.S. Royalty Rate", value: "7.0%" },
                ]}
                cardTopLeft="ACH · MID-MONTH"
                cardTopRight="POS SPLIT"
                cardBottomLabel="AUTO-DEDUCTED FIRST"
                franchisorTitle="PLNT FRANCHISE SEGMENT"
                franchisorBadge="FIRST CUT AT POS"
                franchisorHeadline="71.9%"
                franchisorRows={[
                  { label: "Franchise Segment Rev", value: "$468.0M", accent: true },
                  { label: "Franchise Seg. EBITDA", value: "$336.6M", accent: true },
                  { label: "Ex-NAF Pass-Through", value: "88.4%", accent: true },
                ]}
                ownerTitle="LOCAL CLUB OPERATOR"
                ownerBadge="PAYS RENT & PAYROLL"
                ownerHeadline="37.8%"
                ownerRows={[
                  { label: "Corp Club Seg. EBITDA", value: "37.8%" },
                  { label: "Mature 4-Wall Margin", value: "42.7%" },
                  { label: "Lease, Utilities & Staff", value: "100% Local" },
                ]}
                stampLabel="88.4% EX-NAF TOLL"
                footerCaption="POS auto-deducts 7% royalty before owners see net deposits."
                startFrame={-12}
                stampFrame={14}
                width={1744}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/tollgate_booth_cutout.png"
              items={[
                { label: "ROYALTY + PLACEMENT", value: "$380.1M HIGH-MARGIN" },
                { label: "PASS-THROUGH NAF", value: "$87.0M (2%→3% IN '26)" },
                { label: "FRANCHISE EBITDA", value: "71.9% (88.4% EX-NAF)", accent: true },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3547}>
            <SafeKicker label="PLNT 3-SEGMENT PROFITABILITY · FY2025 SEC FORM 10-K NOTE 19" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 176 }}>
              <EditorialBarChart
                title="FRANCHISE TOLLBOOTH CRUSHES *PHYSICAL CLUBS*"
                subtitle="Audited FY2025 Planet Fitness Segment EBITDA margins — Franchise clears 71.9% headline and 88.4% excluding pass-through NAF"
                rows={[
                  { label: "Franchise (Ex-NAF)", value: 88.4, displayValue: "88.4%", isRed: true, note: "$336.6M EBITDA ex-$87M pass-through ads" },
                  { label: "Franchise Segment", value: 71.9, displayValue: "71.9%", isRed: true, note: "$468.0M rev (35.4% of PLNT sales)" },
                  { label: "Corporate Clubs", value: 37.8, displayValue: "37.8%", note: "$546.1M rev · $206.3M EBITDA (292 clubs)" },
                  { label: "Equipment Segment", value: 30.5, displayValue: "30.5%", note: "$310.1M rev · $94.5M EBITDA (31.2% GM)" },
                ]}
                maxValue={96}
                surface="ink"
                framed={false}
                width={1744}
                height={580}
                startFrame={-12}
                rowStaggerFrames={5}
                barDurationFrames={14}
                seed={3547}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/rubber_stamp_cutout.png"
              items={[
                { label: "AVG ROYALTY RATE", value: "6.7% (7.0% ON NEW)" },
                { label: "FRANCHISE EBITDA", value: "$336.6M (52.8% OF SEG)", accent: true },
                { label: "CONSOLIDATED ADJ.", value: "$551.6M (41.7% MARGIN)" },
              ]}
              bottom={96}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={3548}>
              <SafeKicker label="THE TOLLBOOTH VERDICT · COLLECT THE CUT WITHOUT MOPPING A FLOOR" tone="ink" />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 204,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "stretch",
                  gap: 40,
                }}
              >
                <HeroMetricCard tag="NEW U.S. ROYALTY" sub="Auto-deducted at POS!" accent="light" width={510} startFrame={-12}>
                  7.0%
                </HeroMetricCard>
                <HeroMetricCard tag="FRANCHISE EBITDA" sub="$336.6M on $468.0M rev!" accent="ink" width={510} startFrame={-12}>
                  <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                    71.9%
                  </RedPenWrap>
                </HeroMetricCard>
                <HeroMetricCard tag="EX-NAF MARGIN" sub="Pure tollbooth economics!" accent="light" width={510} startFrame={-12}>
                  <RedPenWrap mode="circle" padY={10} color={NBE_COLORS.red} startFrame={12}>
                    88.4%
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/nbe/tollgate_booth_cutout.png"
                tag="FIRST IN LINE AT THE REGISTER"
                caption="87% ACH bank drafts flow through one central processor that slices corporate's 7% royalty before owners get paid."
                left={88}
                bottom={246}
                width={844}
              />
              <CutoutSpecimenStrip
                src="media/ep35/gym_treadmill_cutout.png"
                tag="NEXT · MANDATORY TREADMILL REFRESHES"
                caption="If empty gyms never wear out machines, why did corporate book $310.1M in equipment sales? Open the franchise contract."
                right={88}
                bottom={246}
                width={844}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/cash_brick_cutout.png"
                items={[
                  { label: "DIRECT BANK ACH", value: "87% SYSTEM (92% CORP)" },
                  { label: "FRANCHISE TOLL", value: "71.9% / 88.4% EX-NAF", accent: true },
                  { label: "NEXT CHAPTER", value: "$310.1M GEAR MANDATE", accent: true },
                ]}
                bottom={96}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
    </AbsoluteFill>
  );
};
