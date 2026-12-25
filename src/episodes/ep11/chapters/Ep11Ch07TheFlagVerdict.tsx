import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { DeskCameraCanvas } from "../../../components/nbe/DeskCameraCanvas";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  antiFreezeMotion,
  ContrastPenTag,
  DarkLedgerGrid,
  HeroMetricCard,
  SafeKicker,
} from "../components/ep11Ui";
import { FranchiseFeeSplitCard } from "../components/FranchiseFeeSplitCard";
import { buildBeatSfx, getBeat, getEp11Chapter, sliceSubShots } from "./chapterHelpers";

const CH07 = getEp11Chapter("ch07");
const B1 = getBeat(CH07, "core_takeaway");
const B2 = getBeat(CH07, "two_games_lesson");
const B3 = getBeat(CH07, "closing_tease");

const S1 = sliceSubShots(B1, 145); // [117, 117, 117, 116, 116]
const S2 = sliceSubShots(B2, 145); // [137, 136, 136, 136, 136]
const S3 = sliceSubShots(B3, 145); // [145, 145, 145, 144, 144, 144]

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations:
 * B1: S1[0](117) + S1[3](116) = 233
 * B2: S2[0](137) + S2[3](136) = 273
 * B3: S3[0](145) + S3[3](144) = 289
 * Total = 795f (37.3% of 2131f).
 */
export const brollDurationFrames = 795;

const MotionHold: React.FC<{ seed: number; children: React.ReactNode }> = ({ seed, children }) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{ transform: antiFreezeMotion(frame, seed) }}>{children}</AbsoluteFill>;
};

export const Ep11Ch07TheFlagVerdict: React.FC = () => {
  const sfxCues = buildBeatSfx(CH07.beats, [
    { frame: B1.startFrame + S1[2].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 20 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.32, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 12, src: "audio/sfx/seismic_impact.wav", volume: 0.34, durationFrames: 24 },
    { frame: B3.startFrame + S3[1].startFrame + 8, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.3, durationFrames: 26 },
    { frame: B3.startFrame + S3[4].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH07.voSrc}
        bgmSrc={CH07.bgmSrc}
        totalFrames={CH07.durationFrames}
        bgmIntroVol={0.2}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.22}
        silenceDips={[
          { startFrame: 553, endFrame: 571, fadeFrames: 5 },
          { startFrame: 1234, endFrame: 1252, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: core_takeaway (0..583) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep11/broll/broll_03_downtown_skyline.mp4"
            mode="fullbleed"
            kicker="FOUR AUDITED FORM 10-Ks · ONE CLOSING LEDGER"
            markerNote="The glowing hotel logo on the skyline is rarely a real-estate company."
          />
          <ContrastPenTag text="An IP tollbooth sitting cleanly on someone else's mortgage." left={88} bottom={124} fontSize={42} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <DeskCameraCanvas
          worldWidth={2600}
          worldHeight={1480}
          keyframes={[
            { frame: 0, fx: 900, fy: 640, zoom: 1.04 },
            { frame: 55, fx: 1320, fy: 680, zoom: 0.94 },
            { frame: 112, fx: 1700, fy: 700, zoom: 1.04 },
          ]}
        >
          <div style={{ position: "absolute", left: 260, top: 380, width: 580, backgroundColor: NBE_COLORS.receipt, border: `4px solid ${NBE_COLORS.red}`, borderTop: `12px solid ${NBE_COLORS.red}`, padding: "24px 28px", boxShadow: "0 20px 40px rgba(17,17,17,0.16)" }}>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.red }}>MARRIOTT (MAR)</div>
            <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 78, fontWeight: 700, color: NBE_COLORS.red, marginTop: 6 }}>59.3%</div>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 10 }}>10,241 hotels · 50 owned (0.49%)</div>
          </div>

          <div style={{ position: "absolute", left: 960, top: 340, width: 580, backgroundColor: NBE_COLORS.receipt, border: `4px solid ${NBE_COLORS.ink}`, borderTop: `12px solid ${NBE_COLORS.ink}`, padding: "24px 28px", boxShadow: "0 20px 40px rgba(17,17,17,0.16)" }}>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.muted }}>HILTON (HLT)</div>
            <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 78, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 6 }}>54.4%</div>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 10 }}>9,158 hotels · 0 wholly-owned</div>
          </div>

          <div style={{ position: "absolute", left: 1660, top: 380, width: 580, backgroundColor: "#EFECE4", border: `4px solid ${NBE_COLORS.ink}`, borderTop: `12px solid ${NBE_COLORS.ink}`, padding: "24px 28px", boxShadow: "0 20px 40px rgba(17,17,17,0.16)" }}>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.muted }}>HOST HOTELS (HST)</div>
            <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 78, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 6 }}>14.0%</div>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 10 }}>76 hotels · $10.64B real estate</div>
          </div>
        </DeskCameraCanvas>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
            <DarkLedgerGrid />
            <MotionHold seed={713}>
              <SafeKicker label="THE CORE REVELATION" tone="red" left={88} top={112} />
              <div style={{ position: "absolute", left: 100, top: 254, width: 1080 }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.74)" }}>
                  WHAT MARRIOTT ACTUALLY IS
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 122, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                  AN{" "}
                  <RedPenWrap mode="circle" startFrame={12} padX={16} padY={10} color={NBE_COLORS.red}>
                    <span style={{ color: NBE_COLORS.red }}>IP</span>
                  </RedPenWrap>{" "}
                  TOLLBOOTH
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 26 }}>
                  37 flags + booking network + $9.40B loyalty points bank.
                </div>
              </div>
              <ForensicStamp
                topLabel="AUDITED VERDICT"
                text="ZERO BRICKS"
                subLabel="99.5% owned by others"
                x={1280}
                y={316}
                width={540}
                startFrame={16}
                rotationDeg={-3}
              />
            </MotionHold>
          </AbsoluteFill>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep11/broll/broll_01_hotel_room.mp4"
          mode="split"
          side="left"
          kicker="LOOK PAST THE LOBBY MARBLE"
          markerNote="99.5% of Marriott's properties belong to outside landlords."
        >
          <SafeKicker label="THE 99.5% REALITY" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="THIRD-PARTY OWNED" sub="Across 145 countries" accent="red" width={490}>
              99.5%
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Corporate owns the keycard, not the deed!" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={715}>
            <SafeKicker label="THE THREE ASSETS MARRIOTT ACTUALLY OWNS" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="MARRIOTT'S REAL MOAT"
              subHeader="WHAT $19.24B OF INTANGIBLES BUYS"
              items={[
                { label: "1. 37 Global Hotel Brand Flags", price: "IP LICENSE" },
                { label: "2. Booking & Pricing Engine", price: "DISTRIBUTION" },
                { label: "3. Bonvoy Loyalty Points Bank", price: "$9.40B FLOAT" },
                { label: "Physical Hotel Buildings", price: "ONLY 0.49%" },
              ]}
              circleIndex={2}
              circleStartFrame={18}
              footer="SOURCE: MARRIOTT FY2025 10-K & Q3 2026 10-Q"
              x={540}
              y={180}
              width={840}
              rotationDeg={-1.0}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: two_games_lesson (583..1264) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep11/broll/broll_05_hotel_pool.mp4"
            mode="fullbleed"
            kicker="SHARPEST STRUCTURAL LAW IN MODERN ECONOMICS"
            markerNote="Two totally different industries share one single front desk."
          />
          <ContrastPenTag text="Owning concrete = 14%. Owning the flag = 59%." left={88} bottom={124} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={722}>
              <SafeKicker label="TWO INDUSTRIES · ONE FRONT DESK" tone="red" left={88} top={112} />
              <div style={{ position: "absolute", left: 140, top: 204 }}>
                <FranchiseFeeSplitCard
                  filingTag="STRUCTURAL LAW · WALLS vs. FLAG · FY2025"
                  folioHeader="ONE HOTEL FRONT DESK"
                  folioPrice="2 GAMES"
                  folioSub="Split inside the same lobby"
                  franchisorTitle="OWN THE BRAND & KEYCARD"
                  franchisorBadge="FEE TOLLBOOTH"
                  franchisorHeadline="59.3%"
                  ownerTitle="OWN THE CONCRETE WALLS"
                  ownerBadge="CYCLICAL REAL ESTATE"
                  ownerHeadline="14.0%"
                  stampLabel="4.2× MARGIN GAP"
                  footerCaption="Scales to 10,241 properties without buying a single brick."
                  startFrame={2}
                  stampFrame={26}
                  width={1640}
                />
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <DarkLedgerGrid opacity={0.75} />
          <MotionHold seed={723}>
            <SafeKicker label="THE STRUCTURAL LESSON" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 254, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.85)" }}>
                CONCRETE vs. DISTRIBUTION
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 122, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                SCALE THE SIGN. NOT THE BRICKS.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                Landlords absorb rates &amp; roofs. Corporate clips the first cut.
              </div>
            </div>
            <ForensicStamp
              topLabel="ECONOMICS LAW"
              text="ASSET-LIGHT"
              subLabel="10,241 properties · 0.49% owned"
              x={1280}
              y={316}
              width={540}
              startFrame={16}
              rotationDeg={-3}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep11/broll/broll_04_resort_towers.mp4"
          mode="split"
          side="right"
          kicker="GLOBAL SCALE WITHOUT CONSTRUCTION DEBT"
          markerNote="10,241 hotels across 145 countries."
        >
          <SafeKicker label="THE EMPIRE" tone="ink" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="MARRIOTT GLOBAL REACH" sub="145 countries & territories" accent="ink" width={490}>
              10,241
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Next time you check in, remember the 10-K!" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={725}>
            <SafeKicker label="THE HOLLOW FACADE REVEALED" tone="red" left={88} top={112} />
            <CutoutStage
              mode="peel-reveal"
              cutoutSrc="media/ep11/hotel_facade_cutout.png"
              hiddenCutoutSrc="media/ep11/hotel_keycard_cutout.png"
              cutoutWidth={520}
              revealFrame={26}
              x={88}
              y={150}
              width={1744}
              height={790}
              rotationDeg={-2}
            />
            <ContrastPenTag text="The walls belong to landlords — the keycard belongs to corporate." left={108} bottom={108} fontSize={38} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: closing_tease (1264..2131) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep11/broll/broll_07_credit_card.mp4"
            mode="fullbleed"
            kicker="NEXT TIME YOU TAP YOUR KEYCARD"
            markerNote="Remember the Form 10-K math behind that hotel sign."
          />
          <ContrastPenTag text="99.5% of the building belongs to someone else!" left={88} bottom={124} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={732}>
            <SafeKicker label="CLOSING RECEIPT · EPISODE 11 VERIFIED" tone="red" left={88} top={112} />
            <ThermalReceipt
              header="FINAL 10-K AUDIT RECEIPT"
              subHeader="MARRIOTT INTERNATIONAL (MAR)"
              items={[
                { label: "Total Hotels (Q3 2026)", price: "10,241" },
                { label: "Owned or Leased (0.49%)", price: "50 HOTELS" },
                { label: "Gross Franchise & Mgmt Fees", price: "$5.44B" },
                { label: "Ex-Reimb. Operating Margin", price: "59.3%" },
              ]}
              circleIndex={1}
              circleStartFrame={20}
              footer="ALL 4 SEC EDGAR FILING LINKS IN DESCRIPTION"
              x={540}
              y={180}
              width={840}
              rotationDeg={1.0}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={733}>
            <SafeKicker label="THE THREE THINGS CORPORATE OWNS" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 254, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.74)" }}>
                REMEMBER THE FORM 10-K MATH
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 120, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                THE SIGN. THE DATA. THE FIRST CUT.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 26 }}>
                Every dollar on your folio splits before the landlord gets paid.
              </div>
            </div>
            <ForensicStamp
              topLabel="EPISODE 11"
              text="CASE CLOSED"
              subLabel="SEC EDGAR Verified"
              x={1280}
              y={316}
              width={540}
              startFrame={16}
              rotationDeg={-3}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep11/broll/broll_08_dollar_bills.mp4"
          mode="split"
          side="left"
          kicker="COMING NEXT · GAME THEORY TRAP"
          markerNote="Why perfectly smart people pay $3 to win a $1 bill."
        >
          <SafeKicker label="NEXT EPISODE TEASE" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="THE DOLLAR AUCTION" sub="Game theory's nastiest trap" accent="red" width={490}>
              $3 FOR $1
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Leaving corporate filings for pure game theory!" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
            <DarkLedgerGrid opacity={0.75} />
            <MotionHold seed={735}>
              <SafeKicker label="UP NEXT ON NOT BORING ECONOMICS" tone="ink" left={88} top={112} />
              <div style={{ position: "absolute", left: 100, top: 254, width: 1080 }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.85)" }}>
                  GAME THEORY · ESCALATION OF COMMITMENT
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 122, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                  THE $3 DOLLAR BILL
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                  Subscribe if you like your economics with audited receipts.
                </div>
              </div>
              <ForensicStamp
                topLabel="SUBSCRIBE"
                text="WITH RECEIPTS"
                subLabel="Not Boring Economics"
                x={1280}
                y={316}
                width={540}
                startFrame={16}
                rotationDeg={-3}
              />
            </MotionHold>
          </AbsoluteFill>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={736}>
            <SafeKicker label="PRIMARY SOURCES VERIFIED · SEC EDGAR" tone="ink" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="NOT BORING ECONOMICS · EPISODE 11 SOURCES"
              filingMeta="100% AUDITED SEC EDGAR FORM 10-K / 10-Q LINKS IN DESCRIPTION"
              excerptLines={[
                { text: "Marriott International (MAR): FY2025 Form 10-K & Q3 2026 Form 10-Q (10,241 hotels, 50 owned)." },
                { text: "Host Hotels & Resorts (HST): FY2025 Form 10-K (76 hotels, $10.64B PP&E, 14.0% op margin)." },
                { text: "Hilton (HLT) & Hyatt (H): FY2025 Form 10-Ks — Subscribe for economics with receipts.", highlightPhrase: "Subscribe for economics with receipts", highlightColor: "red", highlightFrame: 16 },
              ]}
              marginNote="Educational forensic analysis — never financial advice."
              x={140}
              y={230}
              width={1620}
              rotationDeg={-0.4}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
