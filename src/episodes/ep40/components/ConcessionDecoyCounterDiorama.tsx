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

export type ConcessionDioramaMode = "dual_ladder" | "decoy_focus";

export interface ConcessionDecoyCounterDioramaProps {
  width?: number;
  height?: number;
  mode?: ConcessionDioramaMode;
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
  exposure = 1.44,
  envIntensity = 1.1,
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

function computeCamera(localFrame: number, totalFrames: number, mode: ConcessionDioramaMode) {
  const t = Math.max(0, Math.min(1, localFrame / Math.max(1, totalFrames)));
  const s1 = Easing.out(Easing.cubic)(Math.min(1, t / 0.36));
  const s2 = Easing.inOut(Easing.sin)(Math.max(0, Math.min(1, (t - 0.36) / 0.34)));
  const s3 = Easing.inOut(Easing.cubic)(Math.max(0, (t - 0.7) / 0.3));

  if (mode === "decoy_focus") {
    return {
      pos: [
        interpolate(s1, [0, 1], [10.4, 8.7]) + interpolate(s2, [0, 1], [0, -1.2]) + interpolate(s3, [0, 1], [0, 0.45]),
        interpolate(s1, [0, 1], [9.2, 8.3]) + interpolate(s2, [0, 1], [0, -0.25]) + interpolate(s3, [0, 1], [0, 0.2]),
        interpolate(s1, [0, 1], [14.1, 12.5]) + interpolate(s2, [0, 1], [0, -0.45]) + interpolate(s3, [0, 1], [0, 0.35]),
      ] as [number, number, number],
      zoom: interpolate(s1, [0, 1], [67, 74]) + interpolate(s2, [0, 1], [0, 2.5]) + interpolate(s3, [0, 1], [0, -1.0]),
    };
  }

  return {
    pos: [
      interpolate(s1, [0, 1], [11.4, 9.0]) + interpolate(s2, [0, 1], [0, -1.45]) + interpolate(s3, [0, 1], [0, 0.65]),
      interpolate(s1, [0, 1], [9.5, 8.4]) + interpolate(s2, [0, 1], [0, -0.3]) + interpolate(s3, [0, 1], [0, 0.25]),
      interpolate(s1, [0, 1], [14.6, 12.5]) + interpolate(s2, [0, 1], [0, -0.5]) + interpolate(s3, [0, 1], [0, 0.4]),
    ] as [number, number, number],
    zoom: interpolate(s1, [0, 1], [66, 74]) + interpolate(s2, [0, 1], [0, 2.6]) + interpolate(s3, [0, 1], [0, -1.0]),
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
    const mainPx = mainText.length >= 12 ? 46 : 58;
    ctx.font = `900 ${mainPx}px sans-serif`;
    ctx.fillText(mainText, 256, 166, 456);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/** 3D Metallic Gold Profit Coin Flow Arc (strictly 3D coins per NBE visual firewall). */
const ProfitCoinArc3D: React.FC<{
  from: [number, number, number];
  ctrl: [number, number, number];
  to: [number, number, number];
  frame: number;
  count?: number;
  speed?: number;
}> = ({ from, ctrl, to, frame, count = 5, speed = 0.011 }) => {
  const tokens = Array.from({ length: count }, (_, i) => {
    const t = ((frame * speed + i / count) % 1 + 1) % 1;
    const inv = 1 - t;
    const x = inv * inv * from[0] + 2 * inv * t * ctrl[0] + t * t * to[0];
    const y = inv * inv * from[1] + 2 * inv * t * ctrl[1] + t * t * to[1];
    const z = inv * inv * from[2] + 2 * inv * t * ctrl[2] + t * t * to[2];
    const rotY = frame * 0.075 + i * 1.15;
    return { x, y, z, rotY };
  });

  return (
    <group>
      {tokens.map((tok, idx) => (
        <mesh key={idx} position={[tok.x, tok.y, tok.z]} rotation={[Math.PI / 2, tok.rotY, 0]} castShadow>
          <cylinderGeometry args={[0.22, 0.22, 0.08, 20]} />
          <meshStandardMaterial color="#F2C14E" metalness={0.44} roughness={0.24} />
          <Edges color="#111111" threshold={30} />
        </mesh>
      ))}
    </group>
  );
};

/** Architectural 3D Popcorn Tub with Striped Rim & Crown Clusters */
const PopcornTub3D: React.FC<{
  position: [number, number, number];
  bottomR: number;
  topR: number;
  height: number;
  scaleY?: number;
  isHeroCrimson?: boolean;
  isCrushedDecoy?: boolean;
}> = ({
  position,
  bottomR,
  topR,
  height,
  scaleY = 1,
  isHeroCrimson = false,
  isCrushedDecoy = false,
}) => {
  const kernelOffsets: [number, number, number, number][] = [
    [0, 0.08, 0, 0.22],
    [0.18, 0.04, 0.12, 0.17],
    [-0.18, 0.05, 0.11, 0.16],
    [0.14, 0.03, -0.15, 0.16],
    [-0.15, 0.04, -0.14, 0.17],
  ];

  return (
    <group position={position} scale={[1, scaleY, 1]}>
      <mesh position={[0, height / 2, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[topR, bottomR, height, 16]} />
        <meshStandardMaterial
          color={isHeroCrimson ? "#D7261E" : isCrushedDecoy ? "#D5CFC3" : "#F3EFE6"}
          roughness={0.48}
        />
        <Edges color="#111111" threshold={22} />
      </mesh>
      {/* Top Rim Collar */}
      <mesh position={[0, height + 0.03, 0]} castShadow>
        <cylinderGeometry args={[topR + 0.04, topR + 0.03, 0.06, 16]} />
        <meshStandardMaterial color="#FAFAF7" roughness={0.4} />
        <Edges color="#111111" threshold={25} />
      </mesh>
      {/* Golden 3D Popcorn Clusters (warm ivory-butter sculptural spheres) */}
      {kernelOffsets.map(([kx, ky, kz, kr], idx) => (
        <mesh
          key={idx}
          position={[kx * (topR / 0.42), height + ky, kz * (topR / 0.42)]}
          castShadow
        >
          <dodecahedronGeometry args={[kr * (topR / 0.42), 0]} />
          <meshStandardMaterial color="#F4DF9E" roughness={0.58} />
          <Edges color="#111111" threshold={32} />
        </mesh>
      ))}
    </group>
  );
};

/** Stepped Retail Pedestal for Compromise Ladder */
const SteppedTierPedestal3D: React.FC<{
  position: [number, number, number];
  height: number;
  width?: number;
  isWinnerMiddle?: boolean;
  isFlagshipAnchor?: boolean;
}> = ({ position, height, width = 0.72, isWinnerMiddle = false, isFlagshipAnchor = false }) => {
  const h = Math.max(0.35, height);
  return (
    <group position={position}>
      <mesh position={[0, h / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[width, h, width]} />
        <meshStandardMaterial
          color={isWinnerMiddle ? "#D7261E" : isFlagshipAnchor ? "#22252C" : "#EAE5DA"}
          roughness={0.42}
        />
        <Edges color="#111111" threshold={24} />
      </mesh>
      <mesh position={[0, h + 0.06, 0]} castShadow>
        <boxGeometry args={[width + 0.08, 0.11, width + 0.08]} />
        <meshStandardMaterial color={isWinnerMiddle ? "#FAFAF7" : "#D7261E"} roughness={0.35} />
        <Edges color="#111111" threshold={24} />
      </mesh>
    </group>
  );
};

const ConcessionDualLadderScene: React.FC<{
  localFrame: number;
  totalFrames: number;
  mode: ConcessionDioramaMode;
  zoomScale: number;
}> = ({ localFrame, totalFrames, mode, zoomScale }) => {
  const cam = computeCamera(localFrame, totalFrames, mode);

  const decoyPlaque = useMemo(
    () => makePlaqueTexture("ENGINE A: DECOY TRAP", "PUSHES → TOP", "#FAFAF7", "#D7261E", "#111111"),
    [],
  );
  const registerPlaque = useMemo(
    () => makePlaqueTexture("SNACK GROSS MARGIN", "80.4% GM", "#111111", "#FAFAF7", "#D7261E"),
    [],
  );
  const compromisePlaque = useMemo(
    () => makePlaqueTexture("ENGINE B: COMPROMISE", "57% PICK MID", "#FAFAF7", "#111111", "#D7261E"),
    [],
  );

  useEffect(() => {
    return () => {
      decoyPlaque.dispose();
      registerPlaque.dispose();
      compromisePlaque.dispose();
    };
  }, [decoyPlaque, registerPlaque, compromisePlaque]);

  // Continuous mid-beat 3D animations (guarantees lively kinetic stage across entire hold)
  const stampCycle = 0.5 + 0.5 * Math.sin(localFrame * 0.085);
  const pressHeadY = 1.48 + stampCycle * 0.42;
  const decoySquashY = 0.74 + stampCycle * 0.18;
  const heroLift = interpolate(localFrame, [0, 95], [0.72, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const middleCompromiseH = 1.25 + heroLift * 0.95 + Math.sin(localFrame * 0.05) * 0.06;

  return (
    <>
      <color attach="background" args={["#FAFAF7"]} />
      <BrightStudioSetup3D exposure={1.44} envIntensity={1.1} />
      <CamSync pos={cam.pos} zoom={cam.zoom * zoomScale} target={TARGET_CENTER} />

      {/* Bright Editorial Studio Lighting Rig (guarantees luma >= 210) */}
      <ambientLight intensity={1.22} color="#FFFFFF" />
      <hemisphereLight args={["#FFFFFF", "#F4F0E6", 0.94]} />
      <directionalLight
        position={[9.5, 15.0, 11.0]}
        intensity={1.68}
        color="#FFFDF8"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={1}
        shadow-camera-far={42}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />
      <directionalLight position={[-8.0, 9.0, 7.0]} intensity={0.74} color="#FFFFFF" />

      {/* Warm Cream Architectural Base Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <planeGeometry args={[36, 36]} />
        <meshStandardMaterial color="#F7F5EE" roughness={0.88} />
      </mesh>

      {/* Main Studio Desk Plinth */}
      <mesh position={[0, 0.03, 0.1]} receiveShadow>
        <boxGeometry args={[10.8, 0.08, 5.4]} />
        <meshStandardMaterial color="#EFECE2" roughness={0.8} />
        <Edges color="#111111" threshold={25} />
      </mesh>

      {/* =========================================================
          LEFT PLATFORM: ENGINE A — ASYMMETRIC DECOY COUNTER
          ========================================================= */}
      <group position={[-3.05, 0.07, 0.1]}>
        <mesh position={[0, 0.15, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.7, 0.3, 3.7]} />
          <meshStandardMaterial color="#FAFAF7" roughness={0.76} />
          <Edges color="#111111" threshold={25} />
        </mesh>

        {/* Concession Menu Backboard */}
        <mesh position={[0, 1.45, -1.25]} castShadow receiveShadow>
          <boxGeometry args={[3.2, 2.2, 0.24]} />
          <meshStandardMaterial color="#F2EFE6" roughness={0.48} />
          <Edges color="#111111" threshold={25} />
        </mesh>
        <mesh position={[0, 2.42, -1.18]} castShadow>
          <boxGeometry args={[3.24, 0.24, 0.3]} />
          <meshStandardMaterial color="#D7261E" roughness={0.38} />
          <Edges color="#111111" threshold={25} />
        </mesh>

        {/* Small ($3), Crushed Medium Decoy ($7), Towering Large Target ($7.50) */}
        <PopcornTub3D position={[-1.05, 0.3, 0.32]} bottomR={0.25} topR={0.33} height={0.76} />
        <PopcornTub3D
          position={[-0.02, 0.3, 0.32]}
          bottomR={0.31}
          topR={0.41}
          height={1.12}
          scaleY={decoySquashY}
          isCrushedDecoy
        />
        <PopcornTub3D
          position={[1.06, 0.3, 0.36]}
          bottomR={0.38}
          topR={0.54}
          height={1.68 * heroLift}
          isHeroCrimson
        />

        {/* Reciprocating Brushed-Steel Decoy Stamp Press Over Middle Tub */}
        <group position={[-0.02, pressHeadY, 0.32]}>
          <mesh position={[0, 0.62, 0]} castShadow>
            <cylinderGeometry args={[0.1, 0.1, 1.15, 16]} />
            <meshStandardMaterial color="#BFC3CA" metalness={0.58} roughness={0.26} />
            <Edges color="#111111" threshold={30} />
          </mesh>
          <mesh position={[0, 0.05, 0]} castShadow>
            <boxGeometry args={[0.76, 0.16, 0.76]} />
            <meshStandardMaterial color="#2A2D34" metalness={0.48} roughness={0.32} />
            <Edges color="#111111" threshold={25} />
          </mesh>
        </group>

        {/* Front Plaque */}
        <mesh position={[0, 0.72, 1.96]} castShadow>
          <boxGeometry args={[2.86, 1.02, 0.1]} />
          <meshStandardMaterial map={decoyPlaque} roughness={0.36} />
          <Edges color="#111111" threshold={25} />
        </mesh>
      </group>

      {/* =========================================================
          CENTER HUB: MULTIPLEX CONCESSION REGISTER (80.4% GM)
          ========================================================= */}
      <group position={[0.0, 0.07, -0.25]}>
        <mesh position={[0, 0.56, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.68, 1.12, 1.72]} />
          <meshStandardMaterial color="#F2EFE6" roughness={0.52} />
          <Edges color="#111111" threshold={25} />
        </mesh>
        <mesh position={[0, 1.24, -0.15]} castShadow>
          <boxGeometry args={[1.32, 0.42, 0.92]} />
          <meshStandardMaterial color="#1D2026" roughness={0.36} />
          <Edges color="#FAFAF7" threshold={25} />
        </mesh>
        <mesh position={[0, 0.66, 0.94]} castShadow>
          <boxGeometry args={[1.56, 0.86, 0.09]} />
          <meshStandardMaterial map={registerPlaque} roughness={0.36} />
          <Edges color="#111111" threshold={25} />
        </mesh>
      </group>

      {/* =========================================================
          RIGHT PLATFORM: ENGINE B — COMPROMISE LADDER
          ========================================================= */}
      <group position={[3.05, 0.07, 0.1]}>
        <mesh position={[0, 0.15, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.7, 0.3, 3.7]} />
          <meshStandardMaterial color="#FAFAF7" roughness={0.76} />
          <Edges color="#111111" threshold={25} />
        </mesh>

        {/* Retail Shelf Back Wall */}
        <mesh position={[0, 1.45, -1.25]} castShadow receiveShadow>
          <boxGeometry args={[3.2, 2.2, 0.24]} />
          <meshStandardMaterial color="#F2EFE6" roughness={0.48} />
          <Edges color="#111111" threshold={25} />
        </mesh>

        {/* Entry ($170), Safe Middle Winner ($240 -> 57%), Extreme Top Flagship ($470) */}
        <SteppedTierPedestal3D position={[-1.02, 0.3, 0.36]} height={0.86} />
        <SteppedTierPedestal3D
          position={[0.0, 0.3, 0.36]}
          height={middleCompromiseH}
          width={0.82}
          isWinnerMiddle
        />
        <SteppedTierPedestal3D
          position={[1.04, 0.3, 0.36]}
          height={1.65}
          width={0.68}
          isFlagshipAnchor
        />

        {/* Front Plaque */}
        <mesh position={[0, 0.72, 1.96]} castShadow>
          <boxGeometry args={[2.86, 1.02, 0.1]} />
          <meshStandardMaterial map={compromisePlaque} roughness={0.36} />
          <Edges color="#111111" threshold={25} />
        </mesh>
      </group>

      {/* 3D Metallic Gold Profit Coin Arcs Feeding Multiplex Register */}
      <ProfitCoinArc3D
        from={[-2.0, 2.45, 0.2]}
        ctrl={[-1.0, 3.65, -0.2]}
        to={[-0.25, 1.58, -0.2]}
        frame={localFrame}
        count={4}
        speed={0.012}
      />
      <ProfitCoinArc3D
        from={[3.05, 2.55, 0.2]}
        ctrl={[1.45, 3.65, -0.2]}
        to={[0.25, 1.58, -0.2]}
        frame={localFrame + 19}
        count={4}
        speed={0.011}
      />
    </>
  );
};

export const ConcessionDecoyCounterDiorama: React.FC<ConcessionDecoyCounterDioramaProps> = ({
  width = 1920,
  height = 1080,
  mode = "dual_ladder",
  title = "Two 3-Tier Pricing Engines: Decoy Ceiling Push vs. Compromise Center Pull",
  subtitle = "Asymmetric Dominance Vaults Buyers to Top Tub · Flagship Anchors Herd 57% to Middle Shelf (Simonson & Tversky 1992)",
  startFrame = 0,
  sweepDurationFrames = 540,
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
        camera={{ position: [11.4, 9.5, 14.6], zoom: 52 * zoomScale, near: 0.1, far: 140 }}
        style={{ position: "absolute", inset: 0 }}
      >
        <ConcessionDualLadderScene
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
              maxWidth: W < 1200 ? W - 120 : 1140,
            }}
          >
            <div
              style={{
                fontFamily: NBE_FONTS.serif,
                fontSize: W < 1200 ? 26 : 33,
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
                fontSize: W < 1200 ? 13.5 : 14,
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
