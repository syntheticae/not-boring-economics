import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { DeskCameraCanvas } from "../../../components/nbe/DeskCameraCanvas";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { EndorsedChequeChain } from "../../../components/nbe/EndorsedChequeChain";
import {
  antiFreezeMotion,
  ContrastPenTag,
  DarkLedgerGrid,
  HeroMetricCard,
  SafeKicker,
  SourceBadge,
} from "../components/ep07Ui";
import { buildBeatSfx, getBeat, getEp07Chapter, sliceSubShots } from "./chapterHelpers";

const CH04 = getEp07Chapter("ch04");
const B1 = getBeat(CH04, "cheque_chain_bet"); // 0..1292
const B2 = getBeat(CH04, "desk_mountain"); // 1292..2286
const B3 = getBeat(CH04, "dunnes_teller"); // 2286..2585

const S1 = sliceSubShots(B1, 145); // [144,144,144,144,144,143,143,143,143]
const S2 = sliceSubShots(B2, 145); // [142 x 7]
const S3 = sliceSubShots(B3, 145); // [100,100,99]

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations:
 * B1: S1[0](144) + S1[4](144) + S1[7](143) = 431
 * B2: S2[2](142) + S2[5](142) = 284
 * B3: S3[0](100) = 100
 * Total = 815f (31.5% of 2585f).
 */
export const brollDurationFrames = 815;

const MotionHold: React.FC<{ seed: number; children: React.ReactNode }> = ({ seed, children }) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{ transform: antiFreezeMotion(frame, seed) }}>{children}</AbsoluteFill>;
};

export const Ep07Ch04EndorsedChequeMoney: React.FC = () => {
  const sfxCues = buildBeatSfx(CH04.beats, [
    { frame: B1.startFrame + S1[1].startFrame + 36, src: "audio/sfx/sfx_card_slap.wav", volume: 0.36, durationFrames: 18 },
    { frame: B1.startFrame + S1[2].startFrame + 24, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.3, durationFrames: 18 },
    { frame: B1.startFrame + S1[3].startFrame + 30, src: "audio/sfx/sfx_card_slap.wav", volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[0].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 20 },
    { frame: B2.startFrame + S2[3].startFrame + 10, src: "audio/sfx/seismic_impact.wav", volume: 0.34, durationFrames: 22 },
    { frame: B3.startFrame + S3[1].startFrame + 10, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.3, durationFrames: 28 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH04.voSrc}
        bgmSrc={CH04.bgmSrc}
        totalFrames={CH04.durationFrames}
        bgmIntroVol={0.21}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.19}
        silenceDips={[
          { startFrame: 1254, endFrame: 1272, fadeFrames: 5 },
          { startFrame: 2248, endFrame: 2266, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: cheque_chain_bet (0..1292) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep07/broll/broll_06_fountain_pen.mp4"
          brightness={1.22}
          mode="fullbleed"
          kicker="CHAPTER 04 · ENDORSED CHEQUE MONEY"
          markerNote="One slip replaced real notes."
        />
      </Sequence>

      {/* HERO INNOVATION BET: frame 144..288 (stamp lands at local 36 -> ch04 frame 180; clean still @ 204!) */}
      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk>
          <SafeKicker label="CHAPTER 04 · ENDORSED CHEQUE CHAIN" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 150, top: 240 }}>
            <EndorsedChequeChain
              amount="£45"
              stampLabel="ENDORSED · UNCLEARED"
              startFrame={0}
              stampFrame={36}
            />
          </div>
          <SourceBadge tag="TRACK 2 ILLUSTRATION" text="Grounded in BoE Archive & Murphy (1978)" right={88} bottom={44} />
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={112}>
            <SafeKicker label="ENDORSEMENT #2 · PUB → SUPPLIER" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 150, top: 240 }}>
              <EndorsedChequeChain
                amount="£45"
                stampLabel="STILL UNCLEARED"
                startFrame={0}
                stampFrame={14}
                signatures={["J. Dempsey", "P. Kelly", "R. Walsh"]}
                footerCaption="Same £45 cheque. Three hands, zero bank."
                steps={[
                  { step: "01", role: "PUB COUNTER", party: "John Dempsey", action: "Accepts from trusted regular" },
                  { step: "02", role: "BREWERY", party: "Delivery Driver", action: "Takes signed slip for kegs" },
                  { step: "03", role: "MILLER", party: "Grain Supplier", action: "Signs again to keep trade moving" },
                ]}
              />
            </div>
            <SourceBadge tag="CORE ECON" text="Unit 10 · Multiple endorsements per slip" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={113}>
            <SafeKicker label="RUBBER-STAMP TRUST" tone="red" left={88} top={112} />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/ep07/rubber_stamp_cutout.png"
              backgroundWord="IOU"
              backgroundWordColor={NBE_COLORS.red}
              cutoutWidth={440}
              x={88}
              y={170}
              width={860}
              height={760}
              rotationDeg={-4}
            />
            <ThermalReceipt
              header="PAPER MONEY REBORN"
              subHeader="INSIDE MONEY · 1970"
              footer="MURPHY (1978)"
              framesPerLine={1}
              items={[
                { label: "Issued by Central Bank?", price: "NO" },
                { label: "Issued by Households?", price: "YES" },
                { label: "Verified by Pubs?", price: "YES" },
                { label: "Cleared before Nov 17?", price: "NO" },
              ]}
              circleIndex={1}
              circleStartFrame={16}
              x={1040}
              y={255}
              width={690}
            />
            <SourceBadge tag="MURPHY 1978" text="Endorsed cheques acted as inside money" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep07/broll/broll_07_cash_hands.mp4"
          mode="fullbleed"
          kicker="VELOCITY SUBSTITUTE"
          markerNote="Signatures moved like banknotes."
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={115}>
            <SafeKicker label="TWO DIFFERENT ESTIMATES" tone="ink" left={88} top={112} />
            <MarkerChart
              title="Mid-Strike vs. Final Backlog (£B)"
              subtitle="Transparency: contemporary vs. end-of-strike estimates"
              data={[
                { label: "BoE Mid-Strike", value: 3.0, displayValue: ">£3B" },
                { label: "Murphy Final", value: 5.0, displayValue: "~£5B", isRed: true },
              ]}
              x={88}
              y={215}
              width={1140}
              height={590}
              seed={115}
            />
            <div style={{ position: "absolute", left: 1320, top: 270 }}>
              <HeroMetricCard tag="CHEQUE COUNT" sub="Mid-dispute BoE estimate" accent="light" width={480}>
                ~10M
              </HeroMetricCard>
            </div>
            <SourceBadge tag="BoE / MURPHY" text="Mid-dispute >£3B · End of strike ~£5B" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[6].startFrame} durationInFrames={S1[6].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={116}>
            <SafeKicker label="DEFERRED SETTLEMENT" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 260, right: 100 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.08 }}>
                Every cheque was a{" "}
                <RedPenWrap mode="underline" startFrame={14} padX={8} padY={14} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>post-dated promise</span>
                </RedPenWrap>{" "}
                waiting on a locked steel door.
              </div>
            </div>
            <ForensicStamp
              topLabel="CLEARING STATUS"
              text="UNCLEARED"
              subLabel="Settled only when banks reopened"
              x={110}
              y={540}
              width={560}
              startFrame={18}
              rotationDeg={-3}
            />
            <SourceBadge tag="CBI 1971" text="Full clearing normalized early 1971" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[7].startFrame} durationInFrames={S1[7].durationFrames}>
        <SplitFootageDesk
          src="media/ep07/broll/broll_08_banknotes_overhead.mp4"
          mode="fullbleed"
          kicker="SHADOW CURRENCY"
          markerNote="Private paper outran cash."
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[8].startFrame} durationInFrames={S1[8].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={118}>
            <SafeKicker label="THE SCALE JUMP" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="PAPER MOUNTAIN SUMMARY"
              subHeader="1970 SCALE AUDIT"
              footer="WORLD BANK · BoE · MURPHY"
              framesPerLine={1}
              items={[
                { label: "Irish nominal GDP (1970)", price: "£1.83B" },
                { label: "BoE mid-strike estimate", price: ">£3.0B" },
                { label: "Murphy final backlog", price: "~£5.0B" },
                { label: "Multiple of 1970 GDP", price: "~2.7×" },
              ]}
              circleIndex={2}
              circleStartFrame={16}
              x={600}
              y={220}
              width={700}
            />
            <SourceBadge tag="WORLD BANK" text="1970: $4.40B / 2.40 = £1.83B" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: desk_mountain (1292..2286) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk>
            <DeskCameraCanvas
              worldWidth={2400}
              worldHeight={1350}
              keyframes={[
                { frame: 0, fx: 620, fy: 480, zoom: 1.0 },
                { frame: 70, fx: 1480, fy: 620, zoom: 1.18 },
                { frame: 142, fx: 1200, fy: 540, zoom: 1.04 },
              ]}
            >
              <SafeKicker label="DESK CAMERA · £5B BACKLOG" tone="red" left={220} top={140} />
              <ThermalReceipt
                header="1970 ANNUAL GDP"
                subHeader="WORLD BANK ($4.40B)"
                footer="EXCHANGE PEG £1 ≈ $2.40"
                framesPerLine={1}
                items={[
                  { label: "Ireland 1970 Output", price: "£1.83B" },
                  { label: "1969 Output", price: "£1.63B" },
                ]}
                x={220}
                y={300}
                width={580}
                rotationDeg={-2}
              />
              <div style={{ position: "absolute", left: 1080, top: 280 }}>
                <HeroMetricCard tag="UNCLEARED PAPER" sub="Murphy (1978) p. 43" accent="red" width={520}>
                  £5.0B
                </HeroMetricCard>
              </div>
              <ForensicStamp
                topLabel="BACKLOG / GDP"
                text="2.7×"
                subLabel="3.1× vs. 1969 GDP"
                x={1140}
                y={680}
                width={420}
                startFrame={20}
              />
            </DeskCameraCanvas>
            <SourceBadge tag="MURPHY 1978" text="Nearly 3× annual national output" right={88} bottom={44} />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={122}>
            <SafeKicker label="GROSS VS. NET" tone="ink" left={88} top={112} />
            <MarkerChart
              title="Gross Cheque Turnover vs. Annual GDP"
              subtitle="Same money counted each time it passed hand to hand"
              data={[
                { label: "1970 GDP", value: 1.83, displayValue: "£1.83B" },
                { label: "Gross Cheques", value: 5.0, displayValue: "£5.0B", isRed: true },
              ]}
              x={88}
              y={215}
              width={1140}
              height={590}
              seed={122}
            />
            <ContrastPenTag text="Gross flow ≠ new wealth!" left={1320} top={390} tone="red" fontSize={40} />
            <SourceBadge tag="KRUEGER 2018" text="Turnover inflates raw backlog vs. net GDP" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep07/broll/broll_08_banknotes_overhead.mp4"
          mode="split"
          side="left"
          kicker="CLEARINGHOUSE SCALE"
          markerNote="Pubs absorbed the pileup."
        >
          <SafeKicker label="MID-DISPUTE SNAPSHOT" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 270 }}>
            <HeroMetricCard tag="BoE ESTIMATE" sub="~10M uncleared cheques" accent="ink" width={480}>
              &gt;£3B
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Still counting upward..." left={88} bottom={120} tone="red" fontSize={40} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={124}>
            <SafeKicker label="NOV 17, 1970 REOPENING" tone="red" left={88} top={112} />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep07/rubber_stamp_cutout.png"
              cutoutWidth={350}
              x={160}
              y={310}
              rotationDeg={-4}
              callouts={[
                {
                  fromX: 600,
                  fromY: 280,
                  toX: 470,
                  toY: 390,
                  label: "Day 201 · Nov 17",
                  noteX: 590,
                  noteY: 225,
                  curveOffset: -24,
                  startFrame: 8,
                },
                {
                  fromX: 610,
                  fromY: 740,
                  toX: 455,
                  toY: 615,
                  label: "Clearing ran into 1971",
                  noteX: 565,
                  noteY: 755,
                  curveOffset: 24,
                  startFrame: 16,
                },
              ]}
            />
            <div style={{ position: "absolute", left: 1120, top: 270 }}>
              <HeroMetricCard tag="CHEQUES AT REOPENING" sub="Flooded banks on Day 201" accent="red" width={500}>
                10M+
              </HeroMetricCard>
            </div>
            <SourceBadge tag="BoE 2016" text="Settlement stretched into early 1971" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={125}>
            <SafeKicker label="WHO KEPT IT HONEST?" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 245, right: 100 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.08 }}>
                Every shopkeeper had one question:
                <div style={{ marginTop: 22 }}>
                  <RedPenWrap mode="underline" startFrame={16} padX={8} padY={10} color={NBE_COLORS.red}>
                    <span style={{ color: "#FFFFFF" }}>“Do I know your boss?”</span>
                  </RedPenWrap>
                </div>
              </div>
            </div>
            <ForensicStamp
              topLabel="UNDERWRITING"
              text="EMPLOYER CHECK"
              subLabel="Every counter checked your workplace"
              x={110}
              y={540}
              width={580}
              startFrame={14}
            />
            <SourceBadge tag="BoE ARCHIVE" text="Real-world stories from Dublin stores" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep07/broll/broll_06_fountain_pen.mp4"
          brightness={1.22}
          mode="fullbleed"
          kicker="SIGNATURE LEDGERS"
          markerNote="No PIN codes — just ink."
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={127}>
            <SafeKicker label="DOCUMENTED ANECDOTE" tone="ink" left={88} top={112} />
            <ForensicStamp
              topLabel="DUNNES STORES · DUBLIN"
              text="3 FLIGHTS UP"
              subLabel="Accounts office doubled as teller"
              x={620}
              y={310}
              width={680}
              startFrame={10}
            />
            <SourceBadge tag="BoE ARCHIVE" text="Norman & Zimmerman (2016) Dunnes note" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: dunnes_teller (2286..2585) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep07/broll/broll_07_cash_hands.mp4"
          mode="fullbleed"
          kicker="REAL ARCHIVE CASE"
          markerNote="Trading salary slips for cash."
          badgeText="£45 CHEQUE"
          badgeSub="Teacher at Dunnes Stores"
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={132}>
            <SafeKicker label="DUNNES STORES ARCHIVE" tone="red" left={88} top={112} />
            <ThermalReceipt
              header="TEACHER SALARY EXCHANGE"
              subHeader="DUNNES STORES ACCOUNTS OFFICE"
              footer="NORMAN & ZIMMERMAN (2016)"
              framesPerLine={1}
              items={[
                { label: "Location", price: "3 flights up" },
                { label: "Customer", price: "School teacher" },
                { label: "Item presented", price: "Monthly cheque" },
                { label: "Face value", price: "£45" },
                { label: "Bank branch used", price: "NONE" },
              ]}
              circleIndex={3}
              circleStartFrame={14}
              x={600}
              y={210}
              width={700}
            />
            <SourceBadge tag="BoE ARCHIVE" text="Norman & Zimmerman (2016)" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={133}>
            <SafeKicker label="NEXT · BRIGHT STUDIO 3D" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 240, right: 100 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 62, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.08 }}>
                Now compare the vault vs. the pub counter —
                <div style={{ marginTop: 22 }}>
                  <RedPenWrap mode="underline" startFrame={12} padX={8} padY={14} color={NBE_COLORS.red}>
                    and watch GDP stay green.
                  </RedPenWrap>
                </div>
              </div>
            </div>
            <ForensicStamp
              topLabel="NEXT · CHAPTER 05"
              text="3D MODEL"
              subLabel="Vault vs. Pub + 1968–1971 GDP"
              x={110}
              y={545}
              width={560}
              startFrame={14}
              rotationDeg={-2.4}
            />
            <div style={{ position: "absolute", left: 1240, top: 515 }}>
              <HeroMetricCard tag="1970 REAL GDP" sub="Positive despite lockout" accent="red" width={480}>
                +2.66%
              </HeroMetricCard>
            </div>
            <SourceBadge tag="CH04 → CH05" text="PubClearingDiorama 3D + 1968–1971 GDP" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
