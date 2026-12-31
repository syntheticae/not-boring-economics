import React, { useEffect, useMemo } from "react";
import { Edges } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import {
  DioramaEditorialLayer,
  type DioramaEditorialLayerProps,
} from "../../../components/nbe/DioramaEditorialLayer";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";

export type ExchangeDioramaMode = "bubble_collapse" | "margin_drain";

export interface SouthSeaExchangeDioramaProps {
  width?: number;
  height?: number;
  mode?: ExchangeDioramaMode;
  title?: string;
  subtitle?: string;
  startFrame?: number;
  sweepDurationFrames?: number;
  zoomScale?: number;
  showCallouts?: boolean;
  showLedgerGrid?: boolean;
  editorialLayer?: Omit<DioramaEditorialLayerProps, "width" | "height" | "localFrame">;
}

const TARGET_CENTER: [number, number, number] = [0.0, 1.35, 0.0];

const BrightStudioSetup3D: React.FC<{ exposure?: number; envIntensity?: number }> = ({
  exposure = 1.38,
  envIntensity = 1.04,
}) => {
  const { gl, scene } = useThree();
  const envTex = useMemo(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const rt = pmrem.fromScene(new RoomEnvironment(), 0.04);
    pmrem.dispose();
    return rt.texture;
  }, [gl]);

  useEffect(() => {
    gl.outputColorSpace = THREE.SRGBColorSpace;
    gl.toneMapping = THREE.ACESFilmicToneMapping;
    gl.toneMappingExposure = exposure;
    gl.shadowMap.enabled = true;
    gl.shadowMap.type = THREE.PCFSoftShadowMap;
    scene.environment = envTex;
    scene.environmentIntensity = envIntensity;
    return () => {
      if (scene.environment === envTex) scene.environment = null;
      envTex.dispose();
    };
  }, [gl, scene, envTex, exposure, envIntensity]);

  return null;
};

function computeCamera(localFrame: number, totalFrames: number, mode: ExchangeDioramaMode) {
  const t = Math.max(0, Math.min(1, localFrame / Math.max(1, totalFrames)));
  const s1 = Easing.out(Easing.cubic)(Math.min(1, t / 0.35));
  const s2 = Easing.inOut(Easing.sin)(Math.max(0, Math.min(1, (t - 0.35) / 0.35)));
  const s3 = Easing.inOut(Easing.cubic)(Math.max(0, (t - 0.7) / 0.3));
  if (mode === "margin_drain") {
    return {
      pos: [
        interpolate(s1, [0, 1], [10.8, 8.6]) + interpolate(s2, [0, 1], [0, -1.2]) + interpolate(s3, [0, 1], [0, 0.5]),
        interpolate(s1, [0, 1], [9.4, 8.4]) + interpolate(s2, [0, 1], [0, -0.3]) + interpolate(s3, [0, 1], [0, 0.2]),
        interpolate(s1, [0, 1], [14.4, 12.6]) + interpolate(s2, [0, 1], [0, -0.5]) + interpolate(s3, [0, 1], [0, 0.4]),
      ] as [number, number, number],
      zoom: interpolate(s1, [0, 1], [54, 60]) + interpolate(s2, [0, 1], [0, 2.4]) + interpolate(s3, [0, 1], [0, -1.0]),
    };
  }
  return {
    pos: [
      interpolate(s1, [0, 1], [11.6, 9.2]) + interpolate(s2, [0, 1], [0, -1.6]) + interpolate(s3, [0, 1], [0, 0.7]),
      interpolate(s1, [0, 1], [9.6, 8.5]) + interpolate(s2, [0, 1], [0, -0.35]) + interpolate(s3, [0, 1], [0, 0.25]),
      interpolate(s1, [0, 1], [14.8, 12.6]) + interpolate(s2, [0, 1], [0, -0.6]) + interpolate(s3, [0, 1], [0, 0.5]),
    ] as [number, number, number],
    zoom: interpolate(s1, [0, 1], [52, 58]) + interpolate(s2, [0, 1], [0, 2.8]) + interpolate(s3, [0, 1], [0, -1.0]),
  };
}

const CamSync: React.FC<{ pos: [number, number, number]; zoom: number; target: [number, number, number] }> = ({
  pos,
  zoom,
  target,
}) => {
  const { camera } = useThree();
  camera.position.set(pos[0], pos[1], pos[2]);
  camera.zoom = zoom;
  camera.lookAt(target[0], target[1], target[2]);
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
  return null;
};

function makePlaqueTexture(topText: string, mainText: string, bg: string, fg: string, border: string): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 512, 256);
    ctx.strokeStyle = border;
    ctx.lineWidth = 14;
    ctx.strokeRect(10, 10, 492, 236);
    ctx.fillStyle = fg;
    ctx.font = "800 28px monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(topText, 256, 72, 456);
    const mainPx = mainText.length >= 11 ? 52 : 64;
    ctx.font = `900 ${mainPx}px sans-serif`;
    ctx.fillText(mainText, 256, 166, 456);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/** Gleaming 3D Gold Sovereign Coins (strictly 3D coins per NBE visual firewall). */
const GoldGuineaStack3D: React.FC<{ position: [number, number, number]; count: number; frame: number; phase?: number }> = ({
  position,
  count,
  frame,
  phase = 0,
}) => (
  <group position={position}>
    {Array.from({ length: count }).map((_, i) => {
      const bob = Math.sin(frame * 0.09 + phase + i * 0.32) * 0.014;
      return (
        <mesh key={i} position={[0, 0.12 + i * 0.15 + bob, 0]} castShadow>
          <cylinderGeometry args={[0.34, 0.34, 0.11, 20]} />
          <meshStandardMaterial
            color="#F5B800"
            emissive="#A67400"
            emissiveIntensity={0.42}
            roughness={0.28}
            metalness={0.35}
          />
          <Edges color="#7D5600" threshold={25} />
        </mesh>
      );
    })}
  </group>
);

/** High-clearance arcing 3D gold coins draining out of Exchange Alley into margin liquidation. */
const LiquidityDrainArc3D: React.FC<{
  from: [number, number, number];
  ctrl: [number, number, number];
  to: [number, number, number];
  frame: number;
  count?: number;
  speed?: number;
}> = ({ from, ctrl, to, frame, count = 6, speed = 0.013 }) => (
  <group>
    {Array.from({ length: count }).map((_, i) => {
      const rawT = (frame * speed + i / count) % 1;
      const omt = 1 - rawT;
      const x = omt * omt * from[0] + 2 * omt * rawT * ctrl[0] + rawT * rawT * to[0];
      const y = omt * omt * from[1] + 2 * omt * rawT * ctrl[1] + rawT * rawT * to[1];
      const z = omt * omt * from[2] + 2 * omt * rawT * ctrl[2] + rawT * rawT * to[2];
      return (
        <mesh key={i} position={[x, y, z]} rotation={[Math.PI / 2, frame * 0.08 + i, 0]} castShadow>
          <cylinderGeometry args={[0.24, 0.24, 0.09, 18]} />
          <meshStandardMaterial color="#F5B800" emissive="#A67400" emissiveIntensity={0.42} roughness={0.26} metalness={0.36} />
        </mesh>
      );
    })}
  </group>
);

/** Classical Marble Exchange Column rising with South Sea share valuation. */
const BubblePillar3D: React.FC<{
  position: [number, number, number];
  height: number;
  isCrimsonCap?: boolean;
}> = ({ position, height, isCrimsonCap = false }) => (
  <group position={position}>
    {/* Plinth base */}
    <mesh position={[0, 0.12, 0]} castShadow receiveShadow>
      <boxGeometry args={[0.78, 0.24, 0.78]} />
      <meshStandardMaterial color="#E2DDD2" roughness={0.62} />
      <Edges color="#111111" threshold={25} />
    </mesh>
    {/* Marble shaft */}
    <mesh position={[0, 0.24 + height / 2, 0]} castShadow receiveShadow>
      <boxGeometry args={[0.62, height, 0.62]} />
      <meshStandardMaterial color={isCrimsonCap ? "#FAFAF7" : "#F3F0E8"} roughness={0.42} />
      <Edges color="#111111" threshold={25} />
    </mesh>
    {/* Capital crown */}
    <mesh position={[0, 0.24 + height + 0.1, 0]} castShadow>
      <boxGeometry args={[0.82, 0.2, 0.82]} />
      <meshStandardMaterial color={isCrimsonCap ? "#D7261E" : "#252932"} roughness={0.35} />
      <Edges color="#111111" threshold={25} />
    </mesh>
  </group>
);

const SouthSeaExchangeScene: React.FC<{
  localFrame: number;
  totalFrames: number;
  mode: ExchangeDioramaMode;
  zoomScale: number;
}> = ({ localFrame, totalFrames, mode, zoomScale }) => {
  const cam = computeCamera(localFrame, totalFrames, mode);

  const peakPlaque = useMemo(
    () => makePlaqueTexture("EXCHANGE ALLEY · JUN 25", "£1,050 PEAK", "#FAFAF7", "#111111", "#111111"),
    []
  );
  const crashPlaque = useMemo(
    () => makePlaqueTexture("DEC 1720 LIQUIDATION", "£124 (-88%)", "#D7261E", "#FFFFFF", "#111111"),
    []
  );

  useEffect(() => {
    return () => {
      peakPlaque.dispose();
      crashPlaque.dispose();
    };
  }, [peakPlaque, crashPlaque]);

  // Continuous margin-call liquidation crate sliding from Exchange Alley (left) down to Bank Collapse (right)
  const slideT = (localFrame * 0.0068) % 1;
  const crateX = interpolate(slideT, [0, 1], [-1.75, 1.85]);
  const crateY = interpolate(slideT, [0, 1], [1.15, 0.22]);
  const scaleTilt = Math.sin(localFrame * 0.045) * 0.12 - 0.22;

  return (
    <>
      <color attach="background" args={["#FAFAF7"]} />
      <BrightStudioSetup3D exposure={1.38} envIntensity={1.04} />
      <CamSync pos={cam.pos} zoom={cam.zoom * zoomScale} target={TARGET_CENTER} />

      <hemisphereLight args={["#FFFFFF", "#F2EFE7", 1.26]} />
      <directionalLight
        position={[11, 18, 12]}
        intensity={1.58}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={1}
        shadow-camera-far={42}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
        shadow-bias={-0.0005}
      />
      <directionalLight position={[-10, 11, -8]} intensity={0.7} color="#FFFDF8" />

      {/* Bright Editorial Floor Cyclorama Base */}
      <mesh position={[0, -0.08, 0]} receiveShadow>
        <boxGeometry args={[18, 0.16, 13]} />
        <meshStandardMaterial color="#F6F3EC" roughness={0.86} metalness={0.02} />
      </mesh>

      {/* LEFT PLATFORM: 1720 Exchange Alley Stepped Bubble Columns */}
      <group position={[-3.35, 0, 0.1]}>
        <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
          <boxGeometry args={[4.1, 0.28, 4.4]} />
          <meshStandardMaterial color="#EAE6DC" roughness={0.68} metalness={0.05} />
          <Edges color="#111111" threshold={25} />
        </mesh>

        {/* 4 Stepped Share-Price Pillars (£128 -> £350 -> £700 -> £1,050) */}
        <BubblePillar3D position={[-1.35, 0.28, -0.8]} height={0.55} />
        <BubblePillar3D position={[-0.45, 0.28, -0.8]} height={1.25} />
        <BubblePillar3D position={[0.45, 0.28, -0.8]} height={2.15} isCrimsonCap />
        <BubblePillar3D position={[1.35, 0.28, -0.8]} height={3.05} isCrimsonCap />

        {/* 3D Gold Sovereign Coin Stacks representing £11M self-collateralized loans */}
        <GoldGuineaStack3D position={[-1.1, 0.28, 0.95]} count={4} frame={localFrame} phase={0.2} />
        <GoldGuineaStack3D position={[-0.1, 0.28, 0.95]} count={7} frame={localFrame} phase={1.3} />
        <GoldGuineaStack3D position={[0.95, 0.28, 0.85]} count={9} frame={localFrame} phase={2.4} />

        {/* Front Left Architectural Plaque */}
        <mesh position={[0, 0.72, 2.24]} castShadow>
          <boxGeometry args={[2.65, 1.05, 0.1]} />
          <meshStandardMaterial map={peakPlaque} roughness={0.35} />
          <Edges color="#111111" threshold={25} />
        </mesh>
      </group>

      {/* CENTER SLOPED LIQUIDATION CHUTE: Margin-Call Cliff */}
      <group position={[0, 0.2, 0.6]}>
        <mesh position={[0, 0.48, 0]} rotation={[0, 0, -0.24]} receiveShadow castShadow>
          <boxGeometry args={[4.2, 0.14, 1.25]} />
          <meshStandardMaterial color="#D5D2CA" roughness={0.48} metalness={0.2} />
          <Edges color="#111111" threshold={25} />
        </mesh>
        {/* Sliding Crimson Share Certificate Liquidation Block */}
        <group position={[crateX, crateY, 0]} rotation={[0, 0, -0.24]}>
          <mesh position={[0, 0.22, 0]} castShadow>
            <boxGeometry args={[1.05, 0.42, 0.78]} />
            <meshStandardMaterial color="#D7261E" roughness={0.36} metalness={0.1} />
            <Edges color="#111111" threshold={25} />
          </mesh>
          <mesh position={[0, 0.46, 0]} castShadow>
            <boxGeometry args={[0.82, 0.08, 0.58]} />
            <meshStandardMaterial color="#FAFAF7" roughness={0.5} />
            <Edges color="#111111" threshold={25} />
          </mesh>
        </group>
      </group>

      {/* RIGHT PLATFORM: Sword Blade Bank Failure & -88% Collapse */}
      <group position={[3.35, 0, -0.05]}>
        <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.9, 0.28, 4.4]} />
          <meshStandardMaterial color="#EAE6DC" roughness={0.68} metalness={0.05} />
          <Edges color="#111111" threshold={25} />
        </mesh>

        {/* Classical Bank Ledger Vault Block with Crimson Roof */}
        <mesh position={[0.3, 1.15, -0.75]} castShadow receiveShadow>
          <boxGeometry args={[2.55, 1.75, 1.85]} />
          <meshStandardMaterial color="#F7F5EE" roughness={0.4} metalness={0.06} />
          <Edges color="#111111" threshold={25} />
        </mesh>
        <mesh position={[0.3, 2.15, -0.75]} castShadow>
          <boxGeometry args={[2.7, 0.26, 2.0]} />
          <meshStandardMaterial color="#D7261E" roughness={0.35} metalness={0.1} />
          <Edges color="#111111" threshold={25} />
        </mesh>

        {/* Tilted 3D Balance Beam symbolizing broken credit & Royal Mint assay */}
        <group position={[-0.45, 0.82, 0.85]}>
          <mesh position={[0, -0.22, 0]} castShadow>
            <cylinderGeometry args={[0.1, 0.16, 0.65, 16]} />
            <meshStandardMaterial color="#252932" roughness={0.38} metalness={0.45} />
          </mesh>
          <group position={[0, 0.16, 0]} rotation={[0, 0, scaleTilt]}>
            <mesh castShadow>
              <boxGeometry args={[1.9, 0.09, 0.14]} />
              <meshStandardMaterial color="#D7261E" roughness={0.34} />
              <Edges color="#111111" threshold={25} />
            </mesh>
          </group>
        </group>

        {/* Collapsed Low December Share Pillar (£124) */}
        <BubblePillar3D position={[0.95, 0.28, 0.85]} height={0.48} isCrimsonCap />

        {/* Front Right Architectural Plaque */}
        <mesh position={[0, 0.72, 2.24]} castShadow>
          <boxGeometry args={[2.65, 1.05, 0.1]} />
          <meshStandardMaterial map={crashPlaque} roughness={0.35} />
          <Edges color="#111111" threshold={25} />
        </mesh>
      </group>

      {/* High-Clearance 3D Gold Margin-Call Drain Arc (routed behind plaques at z=-1.05) */}
      <LiquidityDrainArc3D
        from={[-2.0, 3.55, -0.85]}
        ctrl={[0.0, 4.75, -1.2]}
        to={[2.65, 2.35, -0.75]}
        frame={localFrame}
        count={6}
        speed={0.013}
      />
    </>
  );
};

export const SouthSeaExchangeDiorama: React.FC<SouthSeaExchangeDioramaProps> = ({
  width = 1920,
  height = 1080,
  mode = "bubble_collapse",
  title = "1720 Exchange Alley Margin-Call Collapse",
  subtitle = "South Sea Stock £1,050 Peak (Jun 25) → Sword Blade Bank Fails (Sept 24) → £124 December Floor (-88%)",
  startFrame = 0,
  sweepDurationFrames = 560,
  zoomScale = 1,
  showCallouts = true,
  showLedgerGrid = true,
  editorialLayer,
}) => {
  const frame = useCurrentFrame();
  const { width: cfgW, height: cfgH } = useVideoConfig();
  const W = width ?? cfgW;
  const H = height ?? cfgH;
  const localFrame = Math.max(0, frame - startFrame);

  return (
    <div style={{ position: "relative", width: W, height: H, backgroundColor: NBE_COLORS.paper, overflow: "hidden" }}>
      <ThreeCanvas
        orthographic
        width={W}
        height={H}
        shadows
        camera={{ position: [11.6, 9.6, 14.8], zoom: 52 * zoomScale, near: 0.1, far: 140 }}
        style={{ position: "absolute", inset: 0 }}
      >
        <SouthSeaExchangeScene
          localFrame={localFrame}
          totalFrames={sweepDurationFrames}
          mode={mode}
          zoomScale={zoomScale}
        />
      </ThreeCanvas>

      {/* Editorial Header Plate */}
      {showCallouts && (
        <div
          style={{
            position: "absolute",
            top: 42,
            left: 56,
            right: 56,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              backgroundColor: "rgba(250,250,247,0.94)",
              borderLeft: `6px solid ${NBE_COLORS.red}`,
              borderTop: `1.5px solid ${NBE_COLORS.ink}`,
              borderRight: `1.5px solid ${NBE_COLORS.ink}`,
              borderBottom: `1.5px solid ${NBE_COLORS.ink}`,
              padding: "10px 18px",
              maxWidth: W < 1200 ? W - 120 : 980,
            }}
          >
            <div
              style={{
                fontFamily: NBE_FONTS.serif,
                fontSize: W < 1200 ? 28 : 34,
                fontWeight: 900,
                color: NBE_COLORS.ink,
                lineHeight: 1.08,
              }}
            >
              {title}
            </div>
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: W < 1200 ? 13 : 14,
                fontWeight: 700,
                color: NBE_COLORS.muted,
                marginTop: 4,
              }}
            >
              {subtitle}
            </div>
          </div>
        </div>
      )}

      {editorialLayer && (
        <DioramaEditorialLayer
          {...editorialLayer}
          width={W}
          height={H}
          localFrame={localFrame}
          showLedgerGrid={editorialLayer.showLedgerGrid ?? showLedgerGrid}
        />
      )}
    </div>
  );
};
