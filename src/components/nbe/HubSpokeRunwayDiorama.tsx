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
} from "./DioramaEditorialLayer";
import { NBE_COLORS, NBE_FONTS } from "../../design/tokens";

export type HubDioramaMode = "hub_split" | "late_week_surge";

export interface HubSpokeRunwayDioramaProps {
  width?: number;
  height?: number;
  mode?: HubDioramaMode;
  title?: string;
  subtitle?: string;
  startFrame?: number;
  sweepDurationFrames?: number;
  zoomScale?: number;
  showCallouts?: boolean;
  showLedgerGrid?: boolean;
  editorialLayer?: Omit<DioramaEditorialLayerProps, "width" | "height" | "localFrame">;
}

const TARGET_CENTER: [number, number, number] = [0.0, 1.0, 0.0];

const BrightStudioSetup3D: React.FC<{ exposure?: number; envIntensity?: number }> = ({
  exposure = 1.32,
  envIntensity = 0.98,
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

function computeCamera(localFrame: number, totalFrames: number, mode: HubDioramaMode) {
  const t = Math.max(0, Math.min(1, localFrame / Math.max(1, totalFrames)));
  const s1 = Easing.out(Easing.cubic)(Math.min(1, t / 0.34));
  const s2 = Easing.inOut(Easing.sin)(Math.max(0, Math.min(1, (t - 0.34) / 0.36)));
  const s3 = Easing.inOut(Easing.cubic)(Math.max(0, (t - 0.7) / 0.3));
  if (mode === "late_week_surge") {
    return {
      pos: [
        interpolate(s1, [0, 1], [11.6, 8.8]) + interpolate(s2, [0, 1], [0, -2.0]) + interpolate(s3, [0, 1], [0, 1.1]),
        interpolate(s1, [0, 1], [9.4, 8.1]) + interpolate(s2, [0, 1], [0, -0.3]) + interpolate(s3, [0, 1], [0, 0.25]),
        interpolate(s1, [0, 1], [14.8, 12.6]) + interpolate(s2, [0, 1], [0, -0.7]) + interpolate(s3, [0, 1], [0, 0.6]),
      ] as [number, number, number],
      zoom: interpolate(s1, [0, 1], [59, 66]) + interpolate(s2, [0, 1], [0, 3.6]) + interpolate(s3, [0, 1], [0, -1.4]),
    };
  }
  return {
    pos: [
      interpolate(s1, [0, 1], [12.6, 9.8]) + interpolate(s2, [0, 1], [0, -2.2]) + interpolate(s3, [0, 1], [0, 1.0]),
      interpolate(s1, [0, 1], [9.8, 8.5]) + interpolate(s2, [0, 1], [0, -0.35]) + interpolate(s3, [0, 1], [0, 0.25]),
      interpolate(s1, [0, 1], [15.4, 13.2]) + interpolate(s2, [0, 1], [0, -0.8]) + interpolate(s3, [0, 1], [0, 0.65]),
    ] as [number, number, number],
    zoom: interpolate(s1, [0, 1], [56, 63]) + interpolate(s2, [0, 1], [0, 3.8]) + interpolate(s3, [0, 1], [0, -1.2]),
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
    ctx.fillText(topText, 256, 70, 456);
    const mainPx = mainText.length >= 11 ? 52 : 68;
    ctx.font = `900 ${mainPx}px sans-serif`;
    ctx.fillText(mainText, 256, 166, 456);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/** Stylized architectural white studio passenger jet (clean geometric silhouette). */
const StudioJet: React.FC<{ position: [number, number, number]; rotationY?: number; tiltZ?: number; redTail?: boolean }> = ({
  position,
  rotationY = 0,
  tiltZ = 0,
  redTail = true,
}) => (
  <group position={position} rotation={[0, rotationY, tiltZ]}>
    {/* Fuselage */}
    <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
      <cylinderGeometry args={[0.17, 0.16, 1.55, 16]} />
      <meshStandardMaterial color="#FAFAF7" roughness={0.35} metalness={0.12} />
    </mesh>
    {/* Nose Cone */}
    <mesh position={[0.84, 0, 0]} rotation={[0, 0, -Math.PI / 2]} castShadow>
      <coneGeometry args={[0.17, 0.34, 16]} />
      <meshStandardMaterial color="#FAFAF7" roughness={0.35} />
    </mesh>
    {/* Swept Main Wings */}
    <mesh position={[0.04, -0.02, 0]} castShadow>
      <boxGeometry args={[0.38, 0.05, 1.75]} />
      <meshStandardMaterial color="#EAE6DC" roughness={0.45} />
      <Edges color="#111111" threshold={15} />
    </mesh>
    {/* Horizontal Stabilizer */}
    <mesh position={[-0.66, 0.02, 0]} castShadow>
      <boxGeometry args={[0.2, 0.04, 0.66]} />
      <meshStandardMaterial color="#EAE6DC" roughness={0.45} />
    </mesh>
    {/* Vertical Tail Fin */}
    <mesh position={[-0.66, 0.28, 0]} castShadow>
      <boxGeometry args={[0.28, 0.44, 0.06]} />
      <meshStandardMaterial color={redTail ? "#D7261E" : "#1F242E"} roughness={0.42} />
      <Edges color="#111111" threshold={15} />
    </mesh>
  </group>
);

/** Stacked 3D Gold Fare Coins (strictly 3D coins, gleaming metallic studio bounce). */
const GoldCoinStack: React.FC<{ position: [number, number, number]; count: number; frame: number; phase?: number }> = ({
  position,
  count,
  frame,
  phase = 0,
}) => (
  <group position={position}>
    {Array.from({ length: count }).map((_, i) => {
      const bob = Math.sin(frame * 0.1 + phase + i * 0.35) * 0.015;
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

/** Arcing 3D Gold Fare Coins flowing high above the fortress terminal roof. */
const FareCoinArc: React.FC<{
  from: [number, number, number];
  ctrl: [number, number, number];
  to: [number, number, number];
  frame: number;
  count?: number;
  speed?: number;
}> = ({ from, ctrl, to, frame, count = 6, speed = 0.016 }) => (
  <group>
    {Array.from({ length: count }).map((_, i) => {
      const rawT = (frame * speed + i / count) % 1;
      const omt = 1 - rawT;
      const x = omt * omt * from[0] + 2 * omt * rawT * ctrl[0] + rawT * rawT * to[0];
      const y = omt * omt * from[1] + 2 * omt * rawT * ctrl[1] + rawT * rawT * to[1];
      const z = omt * omt * from[2] + 2 * omt * rawT * ctrl[2] + rawT * rawT * to[2];
      const rotY = frame * 0.15 + i * 1.1;
      return (
        <mesh key={i} position={[x, y, z]} rotation={[Math.PI / 2, rotY, 0.18]} castShadow>
          <cylinderGeometry args={[0.21, 0.21, 0.075, 18]} />
          <meshStandardMaterial
            color="#F5B800"
            emissive="#A67400"
            emissiveIntensity={0.44}
            roughness={0.28}
            metalness={0.35}
          />
        </mesh>
      );
    })}
  </group>
);

const HubRunwaySceneContent: React.FC<{
  localFrame: number;
  totalFrames: number;
  mode: HubDioramaMode;
}> = ({ localFrame, totalFrames, mode }) => {
  const cam = computeCamera(localFrame, totalFrames, mode);

  const gnvPlaque = useMemo(
    () => makePlaqueTexture("SPOKE ORIGIN", "GNV", "#FAF8F2", "#111111", "#111111"),
    []
  );
  const cltPlaque = useMemo(
    () => makePlaqueTexture("FORTRESS ~89%", "CLT $400+", "#D7261E", "#FFFFFF", "#111111"),
    []
  );
  const nycPlaque = useMemo(
    () => makePlaqueTexture("CONTESTED", "NYC $150", "#181B22", "#FAFAF7", "#D7261E"),
    []
  );

  useEffect(() => {
    return () => {
      gnvPlaque.dispose();
      cltPlaque.dispose();
      nycPlaque.dispose();
    };
  }, [gnvPlaque, cltPlaque, nycPlaque]);

  // Animated inbound jet rolling on runway (GNV -> CLT) + outbound jet climbing to NYC
  const inboundPhase = (localFrame * 0.0085) % 1;
  const jet1X = interpolate(inboundPhase, [0, 1], [-5.2, -1.2]);
  const outboundPhase = (localFrame * 0.011 + 0.35) % 1;
  const jet2X = interpolate(outboundPhase, [0, 1], [1.4, 5.4]);
  const jet2Y = 0.62 + Math.sin(outboundPhase * Math.PI) * 1.15;
  const jet2Tilt = Math.cos(outboundPhase * Math.PI) * 0.24;
  const radarSpin = localFrame * 0.08;

  const fortressCoins = mode === "late_week_surge" ? 11 : 9;
  const spokeCoins = mode === "late_week_surge" ? 3 : 3;

  return (
    <>
      <color attach="background" args={["#F6F4EC"]} />
      <BrightStudioSetup3D />
      <CamSync pos={cam.pos} zoom={cam.zoom} target={TARGET_CENTER} />

      <ambientLight intensity={1.38} color="#FFFDF8" />
      <hemisphereLight args={["#FFFFFF", "#E6E2D6", 1.15]} />
      <directionalLight
        position={[11, 18, 12]}
        intensity={1.58}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-11}
        shadow-camera-right={11}
        shadow-camera-top={11}
        shadow-camera-bottom={-11}
      />
      <directionalLight position={[-10, 9, -8]} intensity={0.65} color="#FFF9EE" />

      {/* Bright Alabaster Architectural Ground Stage (guarantees luma >= 215!) */}
      <mesh position={[0, -0.22, 0]} receiveShadow>
        <boxGeometry args={[24, 0.44, 16]} />
        <meshStandardMaterial color="#F5F2EA" roughness={0.92} />
      </mesh>

      <group position={[0, 0, 0]}>
        {/* Main Tarmac Runway Strip across GNV -> CLT -> NYC */}
        <mesh position={[0, 0.12, 1.15]} receiveShadow castShadow>
          <boxGeometry args={[12.8, 0.24, 2.05]} />
          <meshStandardMaterial color="#2C3038" roughness={0.82} />
          <Edges color="#111111" threshold={15} />
        </mesh>
        {/* Crisp White Runway Centerline Dashes */}
        {[-5.2, -3.7, -2.2, -0.7, 0.8, 2.3, 3.8, 5.3].map((dx) => (
          <mesh key={dx} position={[dx, 0.25, 1.15]}>
            <boxGeometry args={[0.78, 0.02, 0.12]} />
            <meshStandardMaterial color="#FAFAF7" roughness={0.6} />
          </mesh>
        ))}

        {/* LEFT PAD: Origin Spoke GNV */}
        <group position={[-4.8, 0, -1.0]}>
          <mesh position={[0, 0.2, 0]} receiveShadow castShadow>
            <boxGeometry args={[2.8, 0.4, 2.4]} />
            <meshStandardMaterial color="#EAE6DC" roughness={0.85} />
            <Edges color="#111111" threshold={15} />
          </mesh>
          <mesh position={[0, 0.95, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.9, 1.1, 1.5]} />
            <meshStandardMaterial color="#FAF8F2" roughness={0.78} />
            <Edges color="#111111" threshold={15} />
          </mesh>
          <mesh position={[0, 2.05, 0]}>
            <boxGeometry args={[1.85, 0.86, 0.12]} />
            <meshStandardMaterial map={gnvPlaque} roughness={0.48} />
          </mesh>
        </group>

        {/* CENTER: Charlotte Fortress Hub Concourse + Control Tower + Tall $400+ Coin Stack */}
        <group position={[0, 0, -1.25]}>
          {/* Hub Apron Slab */}
          <mesh position={[0, 0.22, 0.2]} receiveShadow castShadow>
            <boxGeometry args={[4.4, 0.44, 3.2]} />
            <meshStandardMaterial color="#EAE6DC" roughness={0.84} />
            <Edges color="#111111" threshold={15} />
          </mesh>
          {/* Main Concourse Building */}
          <mesh position={[0, 1.1, -0.15]} castShadow receiveShadow>
            <boxGeometry args={[3.4, 1.35, 1.85]} />
            <meshStandardMaterial color="#FAFAF7" roughness={0.72} />
            <Edges color="#111111" threshold={15} />
          </mesh>
          {/* Red Fortress Roof Band */}
          <mesh position={[0, 1.85, -0.15]} castShadow>
            <boxGeometry args={[3.56, 0.22, 2.0]} />
            <meshStandardMaterial color="#D7261E" roughness={0.42} />
            <Edges color="#111111" threshold={15} />
          </mesh>
          {/* Control Tower Shaft + Signal Red Cab + Spinning Radar */}
          <group position={[-1.45, 0.44, -0.75]}>
            <mesh position={[0, 1.15, 0]} castShadow>
              <cylinderGeometry args={[0.24, 0.34, 2.3, 12]} />
              <meshStandardMaterial color="#FAF8F2" roughness={0.7} />
              <Edges color="#111111" threshold={20} />
            </mesh>
            <mesh position={[0, 2.48, 0]} castShadow>
              <cylinderGeometry args={[0.52, 0.38, 0.48, 12]} />
              <meshStandardMaterial color="#20242C" roughness={0.35} metalness={0.25} />
              <Edges color="#111111" threshold={20} />
            </mesh>
            <mesh position={[0, 2.78, 0]} castShadow>
              <cylinderGeometry args={[0.55, 0.55, 0.14, 12]} />
              <meshStandardMaterial color="#D7261E" roughness={0.4} />
            </mesh>
            <mesh position={[0, 3.02, 0]} rotation={[0, radarSpin, 0]} castShadow>
              <boxGeometry args={[0.65, 0.12, 0.1]} />
              <meshStandardMaterial color="#111111" roughness={0.4} />
            </mesh>
          </group>
          {/* Fortress Hub Plaque */}
          <mesh position={[0.25, 2.72, -0.15]}>
            <boxGeometry args={[2.55, 1.1, 0.12]} />
            <meshStandardMaterial map={cltPlaque} roughness={0.46} />
          </mesh>
          {/* TALL 3D Gold Nonstop Fare Coin Stack ($400+) */}
          <GoldCoinStack position={[1.45, 0.44, 1.15]} count={fortressCoins} frame={localFrame} phase={0} />
        </group>

        {/* RIGHT PAD: Contested Spoke Market NYC + Short $150 Coin Stack */}
        <group position={[4.85, 0, -1.0]}>
          <mesh position={[0, 0.2, 0]} receiveShadow castShadow>
            <boxGeometry args={[3.0, 0.4, 2.5]} />
            <meshStandardMaterial color="#EAE6DC" roughness={0.85} />
            <Edges color="#111111" threshold={15} />
          </mesh>
          {/* Twin Contested City Towers */}
          <mesh position={[-0.55, 1.1, -0.25]} castShadow receiveShadow>
            <boxGeometry args={[0.85, 1.45, 0.85]} />
            <meshStandardMaterial color="#FAF8F2" roughness={0.75} />
            <Edges color="#111111" threshold={15} />
          </mesh>
          <mesh position={[0.55, 0.92, -0.15]} castShadow receiveShadow>
            <boxGeometry args={[0.85, 1.1, 0.85]} />
            <meshStandardMaterial color="#E2DDD2" roughness={0.78} />
            <Edges color="#111111" threshold={15} />
          </mesh>
          <mesh position={[0, 2.38, -0.15]}>
            <boxGeometry args={[2.25, 0.98, 0.12]} />
            <meshStandardMaterial map={nycPlaque} roughness={0.48} />
          </mesh>
          {/* SHORT 3D Gold Connecting Fare Coin Stack ($150) */}
          <GoldCoinStack position={[0.1, 0.4, 0.95]} count={spokeCoins} frame={localFrame} phase={1.5} />
        </group>

        {/* Two Animated Commercial Jets on Same Network */}
        <StudioJet position={[jet1X, 0.46, 1.15]} redTail />
        <StudioJet position={[jet2X, jet2Y, 1.15]} tiltZ={jet2Tilt} redTail={false} />

        {/* Elevated 3D Gold Fare Coin Arc arching cleanly above terminal into Fortress Gate */}
        <FareCoinArc
          from={[-3.4, 1.1, 0.9]}
          ctrl={[-0.6, 4.75, -0.2]}
          to={[1.45, 2.15, -0.1]}
          frame={localFrame}
          count={mode === "late_week_surge" ? 7 : 5}
          speed={mode === "late_week_surge" ? 0.019 : 0.015}
        />
      </group>
    </>
  );
};

export const HubSpokeRunwayDiorama: React.FC<HubSpokeRunwayDioramaProps> = ({
  width = 1920,
  height = 1080,
  mode = "hub_split",
  title = "THE FORTRESS HUB RUNWAY SPLIT",
  subtitle = "SAME JET INTO CHARLOTTE · NONSTOP $400+ VS. CONTESTED NYC $150",
  startFrame = 0,
  sweepDurationFrames = 260,
  zoomScale = 1.0,
  showCallouts = true,
  showLedgerGrid = true,
  editorialLayer,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const localFrame = Math.max(0, frame - startFrame);
  const totalFrames = Math.max(120, Math.min(sweepDurationFrames, durationInFrames));

  return (
    <div style={{ width, height, position: "relative", overflow: "hidden", background: "#F6F4EC" }}>
      <div
        style={{
          width,
          height,
          transform: zoomScale !== 1 ? `scale(${zoomScale})` : undefined,
          transformOrigin: "center center",
        }}
      >
        <ThreeCanvas
          width={width}
          height={height}
          orthographic
          camera={{ position: [12.6, 9.8, 15.4], zoom: 56, near: 0.1, far: 120 }}
        >
          <HubRunwaySceneContent localFrame={localFrame} totalFrames={totalFrames} mode={mode} />
        </ThreeCanvas>
      </div>

      {showCallouts && (
        <div
          style={{
            position: "absolute",
            top: 46,
            left: 64,
            background: "rgba(250,250,247,0.95)",
            border: `2px solid ${NBE_COLORS.ink}`,
            borderLeft: `6px solid ${NBE_COLORS.red}`,
            padding: "10px 18px",
            pointerEvents: "none",
          }}
        >
          <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 24, fontWeight: 900, color: NBE_COLORS.ink }}>
            {title}
          </div>
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 700, color: NBE_COLORS.muted, marginTop: 2 }}>
            {subtitle}
          </div>
        </div>
      )}

      {editorialLayer && (
        <DioramaEditorialLayer
          width={width}
          height={height}
          localFrame={localFrame}
          showLedgerGrid={showLedgerGrid}
          {...editorialLayer}
        />
      )}
    </div>
  );
};
