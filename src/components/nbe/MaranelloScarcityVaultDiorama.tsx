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

export type MaranelloDioramaMode = "scarcity_engine" | "cash_fortress";

export interface MaranelloScarcityVaultDioramaProps {
  width?: number;
  height?: number;
  mode?: MaranelloDioramaMode;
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
  exposure = 1.42,
  envIntensity = 1.08,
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

function computeCamera(localFrame: number, totalFrames: number, mode: MaranelloDioramaMode) {
  const t = Math.max(0, Math.min(1, localFrame / Math.max(1, totalFrames)));
  const s1 = Easing.out(Easing.cubic)(Math.min(1, t / 0.35));
  const s2 = Easing.inOut(Easing.sin)(Math.max(0, Math.min(1, (t - 0.35) / 0.35)));
  const s3 = Easing.inOut(Easing.cubic)(Math.max(0, (t - 0.7) / 0.3));
  if (mode === "cash_fortress") {
    return {
      pos: [
        interpolate(s1, [0, 1], [10.2, 8.6]) + interpolate(s2, [0, 1], [0, -1.1]) + interpolate(s3, [0, 1], [0, 0.4]),
        interpolate(s1, [0, 1], [9.1, 8.3]) + interpolate(s2, [0, 1], [0, -0.25]) + interpolate(s3, [0, 1], [0, 0.2]),
        interpolate(s1, [0, 1], [14.0, 12.4]) + interpolate(s2, [0, 1], [0, -0.45]) + interpolate(s3, [0, 1], [0, 0.35]),
      ] as [number, number, number],
      zoom: interpolate(s1, [0, 1], [68, 75]) + interpolate(s2, [0, 1], [0, 2.5]) + interpolate(s3, [0, 1], [0, -1.0]),
    };
  }
  return {
    pos: [
      interpolate(s1, [0, 1], [11.2, 8.9]) + interpolate(s2, [0, 1], [0, -1.4]) + interpolate(s3, [0, 1], [0, 0.6]),
      interpolate(s1, [0, 1], [9.4, 8.35]) + interpolate(s2, [0, 1], [0, -0.3]) + interpolate(s3, [0, 1], [0, 0.25]),
      interpolate(s1, [0, 1], [14.5, 12.4]) + interpolate(s2, [0, 1], [0, -0.5]) + interpolate(s3, [0, 1], [0, 0.4]),
    ] as [number, number, number],
    zoom: interpolate(s1, [0, 1], [68, 76]) + interpolate(s2, [0, 1], [0, 2.8]) + interpolate(s3, [0, 1], [0, -1.1]),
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
    const mainPx = mainText.length >= 11 ? 50 : 62;
    ctx.font = `900 ${mainPx}px sans-serif`;
    ctx.fillText(mainText, 256, 166, 456);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/** 3D Metallic Gold Operating Profit Coin Flow Arc (strictly 3D coins per NBE visual firewall). */
const ProfitCoinArc3D: React.FC<{
  from: [number, number, number];
  ctrl: [number, number, number];
  to: [number, number, number];
  frame: number;
  count?: number;
  speed?: number;
}> = ({ from, ctrl, to, frame, count = 6, speed = 0.012 }) => {
  const tokens = Array.from({ length: count }, (_, i) => {
    const t = ((frame * speed + i / count) % 1 + 1) % 1;
    const inv = 1 - t;
    const x = inv * inv * from[0] + 2 * inv * t * ctrl[0] + t * t * to[0];
    const y = inv * inv * from[1] + 2 * inv * t * ctrl[1] + t * t * to[1];
    const z = inv * inv * from[2] + 2 * inv * t * ctrl[2] + t * t * to[2];
    const rotY = frame * 0.08 + i * 1.1;
    return { x, y, z, rotY };
  });

  return (
    <group>
      {tokens.map((tok, idx) => (
        <mesh key={idx} position={[tok.x, tok.y, tok.z]} rotation={[Math.PI / 2, tok.rotY, 0]} castShadow>
          <cylinderGeometry args={[0.24, 0.24, 0.085, 20]} />
          <meshStandardMaterial color="#F2C14E" metalness={0.44} roughness={0.24} />
          <Edges color="#111111" threshold={30} />
        </mesh>
      ))}
    </group>
  );
};

/** Sculptural Rosso Corsa Italian Supercar Model (clean geometric architectural craft) */
const SculpturalSupercar3D: React.FC<{ position: [number, number, number]; rotY?: number }> = ({
  position,
  rotY = 0,
}) => (
  <group position={position} rotation={[0, rotY, 0]}>
    {/* Lower aerodynamic chassis */}
    <mesh position={[0, 0.28, 0]} castShadow receiveShadow>
      <boxGeometry args={[1.95, 0.34, 0.92]} />
      <meshStandardMaterial color="#D7261E" roughness={0.26} metalness={0.18} />
      <Edges color="#111111" threshold={25} />
    </mesh>
    {/* Sloped front nose hood */}
    <mesh position={[0.68, 0.34, 0]} rotation={[0, 0, -0.18]} castShadow>
      <boxGeometry args={[0.62, 0.16, 0.86]} />
      <meshStandardMaterial color="#D7261E" roughness={0.26} metalness={0.18} />
      <Edges color="#111111" threshold={25} />
    </mesh>
    {/* Dark smoked aerodynamic glass cabin */}
    <mesh position={[-0.08, 0.58, 0]} castShadow>
      <boxGeometry args={[0.92, 0.3, 0.72]} />
      <meshStandardMaterial color="#1A1D24" roughness={0.18} metalness={0.45} />
      <Edges color="#111111" threshold={25} />
    </mesh>
    {/* Rear engine louvre deck */}
    <mesh position={[-0.64, 0.48, 0]} castShadow>
      <boxGeometry args={[0.52, 0.12, 0.74]} />
      <meshStandardMaterial color="#252830" roughness={0.42} />
      <Edges color="#111111" threshold={25} />
    </mesh>
    {/* 4 Precision Alloy Wheels */}
    {[
      [0.58, 0.18, 0.48],
      [0.58, 0.18, -0.48],
      [-0.58, 0.18, 0.48],
      [-0.58, 0.18, -0.48],
    ].map(([wx, wy, wz], idx) => (
      <mesh key={idx} position={[wx, wy, wz]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.2, 0.2, 0.14, 18]} />
        <meshStandardMaterial color="#1A1A1A" roughness={0.62} />
        <Edges color="#E6E2D8" threshold={30} />
      </mesh>
    ))}
  </group>
);

const LedgerPillar3D: React.FC<{
  position: [number, number, number];
  height: number;
  width?: number;
  bodyColor?: string;
  isCrimson?: boolean;
}> = ({ position, height, width = 0.7, bodyColor = "#EAE5DA", isCrimson = false }) => {
  const h = Math.max(0.3, height);
  return (
    <group position={[position[0], position[1], position[2]]}>
      <mesh position={[0, h / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[width, h, width]} />
        <meshStandardMaterial color={isCrimson ? "#D7261E" : bodyColor} roughness={0.42} />
        <Edges color="#111111" threshold={25} />
      </mesh>
      <mesh position={[0, h + 0.06, 0]} castShadow>
        <boxGeometry args={[width + 0.08, 0.12, width + 0.08]} />
        <meshStandardMaterial color={isCrimson ? "#111111" : "#D7261E"} roughness={0.34} />
        <Edges color="#111111" threshold={25} />
      </mesh>
    </group>
  );
};

const MaranelloVaultScene: React.FC<{
  localFrame: number;
  totalFrames: number;
  mode: MaranelloDioramaMode;
  zoomScale: number;
}> = ({ localFrame, totalFrames, mode, zoomScale }) => {
  const cam = computeCamera(localFrame, totalFrames, mode);

  const gatePlaque = useMemo(
    () => makePlaqueTexture("ANNUAL QUOTA CAP", "13,640 CARS", "#FAFAF7", "#111111", "#D7261E"),
    [],
  );
  const spreadPlaque = useMemo(
    () => makePlaqueTexture("GROSS SPREAD", "51.7% GM", "#111111", "#FAFAF7", "#D7261E"),
    [],
  );
  const vaultPlaque = useMemo(
    () => makePlaqueTexture("OPERATING PROFIT", "$174,779/CAR", "#FAFAF7", "#D7261E", "#111111"),
    [],
  );

  useEffect(() => {
    return () => {
      gatePlaque.dispose();
      spreadPlaque.dispose();
      vaultPlaque.dispose();
    };
  }, [gatePlaque, spreadPlaque, vaultPlaque]);

  // Continuous mid-beat 3D animations
  const gateDrop = 1.65 + Math.sin(localFrame * 0.055) * 0.22;
  const carRotY = Math.sin(localFrame * 0.025) * 0.28 + 0.22;
  const pressPistonY = 1.85 + Math.sin(localFrame * 0.07) * 0.34;

  const growProg = interpolate(localFrame, [10, 110], [0.35, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const sponsorH = 0.72 + growProg * 0.85;
  const fcfH = 0.9 + growProg * 1.45;
  const marginH = 1.1 + growProg * 1.95;

  return (
    <>
      <color attach="background" args={["#FAFAF7"]} />
      <BrightStudioSetup3D exposure={1.42} envIntensity={1.08} />
      <CamSync pos={cam.pos} zoom={cam.zoom * zoomScale} target={TARGET_CENTER} />

      {/* Bright Editorial Studio Lighting Rig (guarantees luma >= 195) */}
      <ambientLight intensity={1.18} color="#FFFFFF" />
      <hemisphereLight args={["#FFFFFF", "#F3EFE4", 0.92]} />
      <directionalLight
        position={[11, 18, 12]}
        intensity={1.55}
        color="#FFFDF8"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-9}
        shadow-camera-right={9}
        shadow-camera-top={9}
        shadow-camera-bottom={-9}
      />
      <directionalLight position={[-10, 12, -8]} intensity={0.62} color="#FAF6EC" />

      {/* Seamless Warm-Cream Drafting Floor */}
      <mesh position={[0, -0.02, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[48, 48]} />
        <meshStandardMaterial color="#F7F5EE" roughness={0.92} />
      </mesh>

      {/* =========================================================
          LEFT PLATFORM: MARANELLO QUOTA GATE (13,640 ANNUAL CAP)
          ========================================================= */}
      <group position={[-3.0, 0.06, 0.1]}>
        <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.7, 0.28, 3.8]} />
          <meshStandardMaterial color="#FAFAF7" roughness={0.78} />
          <Edges color="#111111" threshold={25} />
        </mesh>

        {/* Turntable Disc for Hero Supercar */}
        <mesh position={[0.25, 0.31, -0.15]} receiveShadow castShadow>
          <cylinderGeometry args={[1.38, 1.44, 0.08, 32]} />
          <meshStandardMaterial color="#ECE8DD" roughness={0.62} />
          <Edges color="#111111" threshold={30} />
        </mesh>

        {/* Sculptural Rosso Corsa Supercar */}
        <SculpturalSupercar3D position={[0.25, 0.36, -0.15]} rotY={carRotY} />

        {/* Architectural Mechanical Quota Gate Arch + Animated Barrier Bar */}
        <mesh position={[-1.35, 1.38, -0.85]} castShadow>
          <boxGeometry args={[0.22, 2.2, 0.22]} />
          <meshStandardMaterial color="#181B22" roughness={0.42} />
          <Edges color="#111111" threshold={25} />
        </mesh>
        <mesh position={[-1.35, 1.38, 0.72]} castShadow>
          <boxGeometry args={[0.22, 2.2, 0.22]} />
          <meshStandardMaterial color="#181B22" roughness={0.42} />
          <Edges color="#111111" threshold={25} />
        </mesh>
        {/* Top Arch Lintel */}
        <mesh position={[-1.35, 2.52, -0.06]} castShadow>
          <boxGeometry args={[0.3, 0.26, 1.88]} />
          <meshStandardMaterial color="#181B22" roughness={0.4} />
          <Edges color="#111111" threshold={25} />
        </mesh>
        {/* Animated Signal-Red Quota Cap Barrier */}
        <mesh position={[-1.35, gateDrop, -0.06]} castShadow>
          <boxGeometry args={[0.16, 0.28, 1.54]} />
          <meshStandardMaterial color="#D7261E" roughness={0.32} />
          <Edges color="#111111" threshold={25} />
        </mesh>

        {/* Queued 2028 Waitlist Collector Cubes Held Behind Gate */}
        {[-0.45, 0.05, 0.55].map((qz, idx) => (
          <mesh key={idx} position={[-1.66, 0.44 + (idx % 2) * 0.04, qz]} castShadow>
            <boxGeometry args={[0.24, 0.28, 0.28]} />
            <meshStandardMaterial color="#383B42" roughness={0.5} />
            <Edges color="#111111" threshold={25} />
          </mesh>
        ))}

        {/* Front Plaque */}
        <mesh position={[0, 0.72, 2.02]} castShadow>
          <boxGeometry args={[2.68, 1.05, 0.1]} />
          <meshStandardMaterial map={gatePlaque} roughness={0.36} />
          <Edges color="#111111" threshold={25} />
        </mesh>
      </group>

      {/* =========================================================
          CENTER MECHANISM: 51.7% GROSS SPREAD + €1B R&D PRESS
          ========================================================= */}
      <group position={[0.0, 0.06, -0.35]}>
        <mesh position={[0, 1.55, 0]} castShadow>
          <boxGeometry args={[0.18, 3.0, 0.18]} />
          <meshStandardMaterial color="#111111" roughness={0.42} />
        </mesh>
        <mesh position={[0, pressPistonY, 0]} castShadow>
          <boxGeometry args={[1.08, 0.38, 0.54]} />
          <meshStandardMaterial color="#D7261E" roughness={0.34} />
          <Edges color="#111111" threshold={25} />
        </mesh>
        <mesh position={[0, 0.58, 1.48]} castShadow>
          <boxGeometry args={[1.88, 0.78, 0.09]} />
          <meshStandardMaterial map={spreadPlaque} roughness={0.36} />
          <Edges color="#111111" threshold={25} />
        </mesh>
      </group>

      {/* =========================================================
          RIGHT PLATFORM: MARANELLO CASH FORTRESS (€1.54B FCF)
          ========================================================= */}
      <group position={[2.95, 0.06, 0.1]}>
        <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.7, 0.28, 3.8]} />
          <meshStandardMaterial color="#FAFAF7" roughness={0.78} />
          <Edges color="#111111" threshold={25} />
        </mesh>

        {/* Architectural Vault Back Wall (€32M Net Industrial Debt Fortress) */}
        <mesh position={[0, 1.15, -1.18]} castShadow receiveShadow>
          <boxGeometry args={[2.85, 1.8, 0.34]} />
          <meshStandardMaterial color="#F2EFE6" roughness={0.45} />
          <Edges color="#111111" threshold={25} />
        </mesh>
        {/* Brushed Steel Vault Wheel Accent */}
        <mesh position={[0, 1.25, -0.96]} rotation={[Math.PI / 2, 0, localFrame * 0.03]} castShadow>
          <cylinderGeometry args={[0.42, 0.42, 0.1, 20]} />
          <meshStandardMaterial color="#C8C4B8" metalness={0.55} roughness={0.28} />
          <Edges color="#111111" threshold={30} />
        </mesh>

        {/* 3 Rising Profit Pillars (€820M Brand / €1.54B FCF / 30.2% EBIT) */}
        <LedgerPillar3D position={[-0.86, 0.28, 0.45]} height={sponsorH} width={0.64} bodyColor="#E4DFD4" />
        <LedgerPillar3D position={[0.02, 0.28, 0.45]} height={fcfH} width={0.66} bodyColor="#D2CBC0" />
        <LedgerPillar3D position={[0.92, 0.28, 0.45]} height={marginH} width={0.76} isCrimson />

        {/* Front Plaque */}
        <mesh position={[0, 0.72, 2.02]} castShadow>
          <boxGeometry args={[2.78, 1.05, 0.1]} />
          <meshStandardMaterial map={vaultPlaque} roughness={0.36} />
          <Edges color="#111111" threshold={25} />
        </mesh>
      </group>

      {/* High-Clearance 3D Metallic Gold Profit Coin Flow Arc */}
      <ProfitCoinArc3D
        from={[-2.1, 3.25, -0.95]}
        ctrl={[0.0, 4.75, -1.25]}
        to={[2.55, 3.45, -0.85]}
        frame={localFrame}
        count={6}
        speed={0.012}
      />
    </>
  );
};

export const MaranelloScarcityVaultDiorama: React.FC<MaranelloScarcityVaultDioramaProps> = ({
  width = 1920,
  height = 1080,
  mode = "scarcity_engine",
  title = "The Maranello Margin Fortress: 13,640 Cars → €1.54B Free Cash Flow",
  subtitle = "51.7% Gross Spread · €1.0B R&D · €820M F1 & Brand · €32M Net Industrial Debt (FY25 Form 20-F)",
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
        camera={{ position: [11.2, 9.4, 14.5], zoom: 52 * zoomScale, near: 0.1, far: 140 }}
        style={{ position: "absolute", inset: 0 }}
      >
        <MaranelloVaultScene
          localFrame={localFrame}
          totalFrames={sweepDurationFrames}
          mode={mode}
          zoomScale={zoomScale}
        />
      </ThreeCanvas>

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
              backgroundColor: "rgba(250,250,247,0.95)",
              borderLeft: `6px solid ${NBE_COLORS.red}`,
              borderTop: `1.5px solid ${NBE_COLORS.ink}`,
              borderRight: `1.5px solid ${NBE_COLORS.ink}`,
              borderBottom: `1.5px solid ${NBE_COLORS.ink}`,
              padding: "10px 18px",
              maxWidth: W < 1200 ? W - 120 : 1080,
            }}
          >
            <div
              style={{
                fontFamily: NBE_FONTS.serif,
                fontSize: W < 1200 ? 27 : 34,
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
