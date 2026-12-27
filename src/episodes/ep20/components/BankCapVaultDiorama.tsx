import React, { useEffect, useMemo } from "react";
import { Edges } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";

export type BankCapVaultDioramaMode = "cap_ceiling" | "uncapped_release";

export interface BankCapVaultDioramaProps {
  width?: number;
  height?: number;
  mode?: BankCapVaultDioramaMode;
  title?: string;
  subtitle?: string;
  startFrame?: number;
  sweepDurationFrames?: number;
  zoomScale?: number;
  showCallouts?: boolean;
}

const TARGET_CAP: [number, number, number] = [0.0, 2.15, 0.0];
const TARGET_RELEASE: [number, number, number] = [0.0, 2.35, 0.0];
const GROUP_OFFSET: [number, number, number] = [0, -0.5, 0];
const CARD_W = 304;

const SceneRendererSetup3D: React.FC<{ exposure?: number; envIntensity?: number }> = ({
  exposure = 1.24,
  envIntensity = 0.92,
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

function computeCamera(localFrame: number, totalFrames: number, mode: BankCapVaultDioramaMode) {
  const t = Math.max(0, Math.min(1, localFrame / Math.max(1, totalFrames)));
  const s1 = Easing.out(Easing.cubic)(Math.min(1, t / 0.45));
  const s2 = Easing.inOut(Easing.sin)(Math.max(0, (t - 0.45) / 0.55));
  if (mode === "uncapped_release") {
    return {
      pos: [
        interpolate(s1, [0, 1], [13.6, 12.1]) + interpolate(s2, [0, 1], [0, -0.85]),
        interpolate(s1, [0, 1], [9.5, 8.7]) + interpolate(s2, [0, 1], [0, -0.35]),
        interpolate(s1, [0, 1], [16.4, 15.0]) + interpolate(s2, [0, 1], [0, -0.75]),
      ] as [number, number, number],
      zoom: interpolate(s1, [0, 1], [68, 74]) + interpolate(s2, [0, 1], [0, 3]),
    };
  }
  return {
    pos: [
      interpolate(s1, [0, 1], [13.4, 12.0]) + interpolate(s2, [0, 1], [0, -0.85]),
      interpolate(s1, [0, 1], [9.3, 8.5]) + interpolate(s2, [0, 1], [0, -0.35]),
      interpolate(s1, [0, 1], [16.2, 14.8]) + interpolate(s2, [0, 1], [0, -0.75]),
    ] as [number, number, number],
    zoom: interpolate(s1, [0, 1], [69, 75]) + interpolate(s2, [0, 1], [0, 3]),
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

function projectLocal(
  pt: [number, number, number],
  yaw: number,
  camPos: [number, number, number],
  zoom: number,
  w: number,
  h: number,
  target: [number, number, number],
): { x: number; y: number } {
  const v = new THREE.Vector3(...pt);
  v.applyAxisAngle(new THREE.Vector3(0, 1, 0), yaw);
  v.add(new THREE.Vector3(...GROUP_OFFSET));
  const cam = new THREE.OrthographicCamera(-w / 2, w / 2, h / 2, -h / 2, 0.1, 100);
  cam.position.set(...camPos);
  cam.zoom = zoom;
  cam.lookAt(...target);
  cam.updateProjectionMatrix();
  cam.updateMatrixWorld();
  v.project(cam);
  return { x: (v.x * 0.5 + 0.5) * w, y: (-v.y * 0.5 + 0.5) * h };
}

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
    ctx.font = "800 26px monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(topText, 256, 66, 444);
    const mainPx = mainText.length >= 10 ? 54 : mainText.length >= 8 ? 64 : 76;
    ctx.font = `900 ${mainPx}px sans-serif`;
    ctx.fillText(mainText, 256, 162, 440);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Studio Gold coins ONLY — streaming along quadratic arc inside bright studio 3D diorama. */
const GoldCoinStream: React.FC<{
  from: [number, number, number];
  ctrl: [number, number, number];
  to: [number, number, number];
  frame: number;
  count?: number;
  speed?: number;
}> = ({ from, ctrl, to, frame, count = 6, speed = 0.017 }) => {
  const coins = useMemo(() => Array.from({ length: count }, (_, i) => i), [count]);
  return (
    <group>
      {coins.map((i) => {
        const u = (frame * speed + i / count) % 1;
        const inv = 1 - u;
        const x = inv * inv * from[0] + 2 * inv * u * ctrl[0] + u * u * to[0];
        const y = inv * inv * from[1] + 2 * inv * u * ctrl[1] + u * u * to[1];
        const z = inv * inv * from[2] + 2 * inv * u * ctrl[2] + u * u * to[2];
        const rotY = frame * 0.1 + i * 0.8;
        return (
          <mesh key={i} position={[x, y, z]} rotation={[Math.PI / 2, 0, rotY]} castShadow>
            <cylinderGeometry args={[0.24, 0.24, 0.08, 18]} />
            <meshStandardMaterial color="#FFD43B" emissive="#E0A800" emissiveIntensity={0.32} metalness={0.5} roughness={0.28} />
          </mesh>
        );
      })}
    </group>
  );
};

/** Mode 1: $1.95T Fed Hydraulic Cap Cage — Corporate deposits hit the red cap beam & spill to regional banks. */
const CapCeilingScene: React.FC<{ localFrame: number; fps: number }> = ({ localFrame, fps }) => {
  const enter = spring({ frame: localFrame, fps, config: { damping: 16, stiffness: 120, mass: 0.9 } });
  const pistonPulse = Math.sin(localFrame * 0.09) * 0.08;

  const capPlaque = useMemo(
    () => makePlaqueTexture("FEDERAL RESERVE CAP", "$1.95T LOCK", "#D7261E", "#FFFFFF", "#181A1F"),
    [],
  );
  const spillPlaque = useMemo(
    () => makePlaqueTexture("REGIONAL SPILLOVER", "2.2% US CASH", "#181A1F", "#FFFFFF", "#D7261E"),
    [],
  );

  useEffect(() => {
    return () => {
      capPlaque.dispose();
      spillPlaque.dispose();
    };
  }, [capPlaque, spillPlaque]);

  return (
    <group>
      {/* Left Plinth: Wells Fargo Vault Box Pinned Under Red Hydraulic Beam */}
      <group position={[-4.0, 0, 0.3]}>
        <mesh position={[0, 0.18, 0]} castShadow receiveShadow>
          <boxGeometry args={[4.6, 0.36, 3.8]} />
          <meshStandardMaterial color="#F2EFE8" roughness={0.78} metalness={0.05} />
          <Edges color="#2A2D34" />
        </mesh>
        {/* Classical Marble/Steel Bank Vault Core */}
        <mesh position={[0, 1.32 * enter, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.4, 1.9 * enter, 2.4]} />
          <meshStandardMaterial color="#E2E4E8" roughness={0.44} metalness={0.28} />
          <Edges color="#1C2026" />
        </mesh>
        {/* Steel Vault Door Wheel on Front Face */}
        <mesh position={[0, 1.32 * enter, 1.24]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.58, 0.58, 0.14, 24]} />
          <meshStandardMaterial color="#4D5460" roughness={0.32} metalness={0.55} />
          <Edges color="#111111" />
        </mesh>
        {/* Left & Right Steel Hydraulic Posts */}
        {[-1.95, 1.95].map((px, i) => (
          <mesh key={i} position={[px, 1.85 * enter, 0]} castShadow>
            <boxGeometry args={[0.34, 3.1 * enter, 0.34]} />
            <meshStandardMaterial color="#2A2E37" roughness={0.38} metalness={0.48} />
            <Edges color="#111111" />
          </mesh>
        ))}
        {/* Heavy Signal Red $1.95T Fed Hydraulic Cap Beam clamping down */}
        <mesh position={[0, 2.52 * enter + pistonPulse, 0]} castShadow>
          <boxGeometry args={[4.4, 0.42, 2.75]} />
          <meshStandardMaterial color="#D7261E" roughness={0.46} metalness={0.12} />
          <Edges color="#111111" />
        </mesh>
        {/* Elevated Un-Tinted Fed Cap Plaque */}
        <mesh position={[0, 4.1, 0.15]} castShadow>
          <boxGeometry args={[2.65, 1.28, 0.14]} />
          <meshStandardMaterial color="#FFFFFF" map={capPlaque} roughness={0.55} />
          <Edges color="#111111" />
        </mesh>
      </group>

      {/* Center Plinth: Rejected Deposit Gate + Stack of Turned-Away Cash Bricks */}
      <group position={[0.1, 0, 0.25]}>
        <mesh position={[0, 0.22, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.4, 0.26, 2.0]} />
          <meshStandardMaterial color="#EAE7DF" roughness={0.8} metalness={0.04} />
          <Edges color="#2A2D34" />
        </mesh>
        {/* Angled Red Deflector Gate */}
        <mesh position={[-0.2, 0.95 * enter, 0]} rotation={[0, 0.36, 0]} castShadow>
          <boxGeometry args={[0.24, 1.2 * enter, 1.7]} />
          <meshStandardMaterial color="#D7261E" roughness={0.48} metalness={0.1} />
          <Edges color="#111111" />
        </mesh>
        {/* Turned-away Emerald Banknote Bricks */}
        {[0.55, 1.15].map((bx, i) => (
          <mesh key={i} position={[bx, 0.56 + i * 0.26, 0.12 - i * 0.18]} castShadow>
            <boxGeometry args={[0.85, 0.3, 0.56]} />
            <meshStandardMaterial color="#588A65" roughness={0.62} metalness={0.04} />
            <Edges color="#1B3021" />
          </mesh>
        ))}
      </group>

      {/* Right Plinth: Smaller Regional Bank Catching Overflow Deposits */}
      <group position={[4.1, 0, -0.05]}>
        <mesh position={[0, 0.18, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.9, 0.36, 3.4]} />
          <meshStandardMaterial color="#F2EFE8" roughness={0.78} metalness={0.05} />
          <Edges color="#2A2D34" />
        </mesh>
        {/* Regional Bank Glass-and-Stone Building */}
        <mesh position={[0, 1.45 * enter, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.5, 2.2 * enter, 2.1]} />
          <meshStandardMaterial color="#D7DCE2" roughness={0.42} metalness={0.22} />
          <Edges color="#1C2026" />
        </mesh>
        {/* Red Warning Roof Cap (Uninsured Concentration) */}
        <mesh position={[0, 2.66 * enter, 0]} castShadow>
          <boxGeometry args={[2.68, 0.24, 2.26]} />
          <meshStandardMaterial color="#181A1F" roughness={0.5} metalness={0.18} />
          <Edges color="#111111" />
        </mesh>
        {/* Elevated Un-Tinted Regional Spillover Plaque */}
        <mesh position={[0, 4.0, 0.15]} castShadow>
          <boxGeometry args={[2.65, 1.28, 0.14]} />
          <meshStandardMaterial color="#FFFFFF" map={spillPlaque} roughness={0.55} />
          <Edges color="#111111" />
        </mesh>
      </group>

      {/* Gold Coin Overflow Arc deflecting from WFC Cap → Regional Bank */}
      <GoldCoinStream from={[-2.2, 1.8, 0.3]} ctrl={[0.4, 3.45, 0.35]} to={[3.5, 2.2, 0.0]} frame={localFrame} count={7} speed={0.017} />
    </group>
  );
};

/** Mode 2: June 3, 2025 Cap Lifted — Hydraulic beam retracts & +$323B surges into Loans ($1.03T) & Trading ($200B). */
const UncappedReleaseScene: React.FC<{ localFrame: number; fps: number }> = ({ localFrame, fps }) => {
  const enter = spring({ frame: localFrame, fps, config: { damping: 14, stiffness: 125, mass: 0.85 } });
  const liftP = interpolate(localFrame, [0, 52], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const towerGrow = 0.62 + 0.38 * liftP;

  const liftedPlaque = useMemo(
    () => makePlaqueTexture("JUNE 3, 2025 · LIFTED", "+$323B SURGE", "#D7261E", "#FFFFFF", "#181A1F"),
    [],
  );
  const marketsPlaque = useMemo(
    () => makePlaqueTexture("Q3 2026 DEPLOYMENT", "$200B TRADING", "#181A1F", "#FFFFFF", "#D7261E"),
    [],
  );

  useEffect(() => {
    return () => {
      liftedPlaque.dispose();
      marketsPlaque.dispose();
    };
  }, [liftedPlaque, marketsPlaque]);

  return (
    <group>
      {/* Left Plinth: Unshackled Wells Fargo Vault Expanding Upward ($1.93T → $2.25T) */}
      <group position={[-4.0, 0, 0.3]}>
        <mesh position={[0, 0.18, 0]} castShadow receiveShadow>
          <boxGeometry args={[4.6, 0.36, 3.8]} />
          <meshStandardMaterial color="#F2EFE8" roughness={0.78} metalness={0.05} />
          <Edges color="#2A2D34" />
        </mesh>
        {/* Rising Balance-Sheet Pillars (2024 → 2025 → Q3 2026) */}
        {[
          { x: -1.1, h: 1.9, col: "#C8CDD4" },
          { x: 0.0, h: 2.55 * towerGrow, col: "#E5E8EC" },
          { x: 1.1, h: 3.15 * towerGrow, col: "#D7261E" },
        ].map((col, idx) => (
          <mesh key={idx} position={[col.x, 0.36 + (col.h * enter) / 2, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.92, col.h * enter, 1.85]} />
            <meshStandardMaterial color={col.col} roughness={0.44} metalness={idx === 2 ? 0.14 : 0.28} />
            <Edges color="#181A1F" />
          </mesh>
        ))}
        {/* Retracted Red Cap Beam floating cleanly overhead */}
        <mesh position={[0, 3.45 + liftP * 0.45, 0]} castShadow>
          <boxGeometry args={[4.1, 0.24, 2.3]} />
          <meshStandardMaterial color="#D7261E" roughness={0.5} metalness={0.12} opacity={0.85} transparent />
          <Edges color="#111111" />
        </mesh>
        {/* Elevated Un-Tinted Lifted Plaque */}
        <mesh position={[0, 4.75, 0.15]} castShadow>
          <boxGeometry args={[2.65, 1.28, 0.14]} />
          <meshStandardMaterial color="#FFFFFF" map={liftedPlaque} roughness={0.55} />
          <Edges color="#111111" />
        </mesh>
      </group>

      {/* Center Bridge: Uncapped Deposit Channel ($1.50T Deposits) */}
      <group position={[0.1, 0, 0.25]}>
        <mesh position={[0, 0.22, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.5, 0.26, 2.0]} />
          <meshStandardMaterial color="#EAE7DF" roughness={0.8} metalness={0.04} />
          <Edges color="#2A2D34" />
        </mesh>
        {/* Three Stacked Emerald Liquidity Bricks */}
        {[-0.8, 0.0, 0.8].map((bx, i) => (
          <mesh key={i} position={[bx, 0.56 + i * 0.18 * liftP, 0]} castShadow>
            <boxGeometry args={[0.68, 0.42 + i * 0.16, 1.1]} />
            <meshStandardMaterial color="#558B64" roughness={0.58} metalness={0.05} />
            <Edges color="#1A2E20" />
          </mesh>
        ))}
      </group>

      {/* Right Plinth: Wall Street Trading & $1.03T Loan Desk */}
      <group position={[4.1, 0, -0.05]}>
        <mesh position={[0, 0.18, 0]} castShadow receiveShadow>
          <boxGeometry args={[4.1, 0.36, 3.5]} />
          <meshStandardMaterial color="#F2EFE8" roughness={0.78} metalness={0.05} />
          <Edges color="#2A2D34" />
        </mesh>
        {/* Twin Deployment Towers: Loans ($1.03T) & Trading ($200B) */}
        <mesh position={[-0.78, 1.6 * enter, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.35, 2.5 * enter, 2.1]} />
          <meshStandardMaterial color="#D8DDE3" roughness={0.4} metalness={0.32} />
          <Edges color="#1C2026" />
        </mesh>
        <mesh position={[0.82, 1.95 * enter * towerGrow, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.35, 3.1 * enter * towerGrow, 2.1]} />
          <meshStandardMaterial color="#586170" roughness={0.38} metalness={0.28} />
          <Edges color="#181A1F" />
        </mesh>
        {/* Elevated Un-Tinted Markets Plaque */}
        <mesh position={[0, 4.5, 0.15]} castShadow>
          <boxGeometry args={[2.65, 1.28, 0.14]} />
          <meshStandardMaterial color="#FFFFFF" map={marketsPlaque} roughness={0.55} />
          <Edges color="#111111" />
        </mesh>
      </group>

      {/* Unconstrained Gold Coin Streams pouring straight into Loans & Wall Street Markets */}
      <GoldCoinStream from={[-2.1, 2.0, 0.3]} ctrl={[0.4, 3.3, 0.3]} to={[3.4, 2.6, 0.0]} frame={localFrame} count={7} speed={0.019} />
    </group>
  );
};

export const BankCapVaultDiorama: React.FC<BankCapVaultDioramaProps> = ({
  width = 1920,
  height = 1080,
  mode = "cap_ceiling",
  title,
  subtitle,
  startFrame = 0,
  sweepDurationFrames = 240,
  zoomScale = 1.0,
  showCallouts = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - startFrame);
  const isCompact = width < 1300;
  const target = mode === "uncapped_release" ? TARGET_RELEASE : TARGET_CAP;
  const cam = computeCamera(localFrame, sweepDurationFrames, mode);
  const effZoom = cam.zoom * (isCompact ? 0.56 : 1.0) * zoomScale;
  const yaw = interpolate(localFrame, [0, Math.max(60, sweepDurationFrames)], [-0.07, 0.07], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.sin),
  });

  const resolvedTitle =
    title ??
    (mode === "uncapped_release"
      ? "JUNE 3, 2025: CAP LIFTED → +$323B BALANCE-SHEET BREAKOUT"
      : "2018–2025: THE $1.95T FEDERAL RESERVE BALANCE-SHEET CAGE");
  const resolvedSub =
    subtitle ??
    (mode === "uncapped_release"
      ? "WFC Q3 2026 10-Q · ASSETS $2.25T · LOANS $1.03T · TRADING $200B"
      : "AUDITED SEC 10-K · WFC FROZEN AT -1.1% · UNINSURED CASH SPILLED NEXT DOOR");

  const compactBadges =
    mode === "uncapped_release"
      ? [
          { tag: "15-MO SURGE", val: "+$323B", accent: true },
          { tag: "Q3 '26 ASSETS", val: "$2.25T", accent: false },
        ]
      : [
          { tag: "FED CEILING", val: "$1.95T", accent: true },
          { tag: "WFC 7-YR GROWTH", val: "-1.1%", accent: false },
        ];

  const calloutAnchors =
    !showCallouts || isCompact
      ? []
      : mode === "uncapped_release"
        ? [
            { pt: [-4.0, 2.2, 0.3] as [number, number, number], dx: -360, dy: 120, label: "UNSHACKLED ASSETS", value: "$1.93T → $2.25T", accent: true, lineRed: true },
            { pt: [0.1, 0.8, 0.25] as [number, number, number], dx: -150, dy: 160, label: "DEPOSIT INFLOW", value: "$1.50T TOTAL", accent: false, lineRed: false },
            { pt: [4.1, 2.2, -0.05] as [number, number, number], dx: 118, dy: 108, label: "WALL ST. MARKETS", value: "$200B TRADING", accent: false, lineRed: false },
          ]
        : [
            { pt: [-4.0, 2.5, 0.3] as [number, number, number], dx: -360, dy: 120, label: "HYDRAULIC CAP BEAM", value: "$1.95T HARD WALL", accent: true, lineRed: true },
            { pt: [0.1, 0.85, 0.25] as [number, number, number], dx: -150, dy: 160, label: "REJECTED DEPOSITS", value: "CORPORATE CASH", accent: false, lineRed: false },
            { pt: [4.1, 1.8, -0.05] as [number, number, number], dx: 118, dy: 108, label: "NEARBY REGIONALS", value: "2.2% US SHARE", accent: false, lineRed: false },
          ];

  const projected = calloutAnchors.map((a) => {
    const p = projectLocal(a.pt, yaw, cam.pos, effZoom, width, height, target);
    return { ...a, x: p.x, y: p.y };
  });

  return (
    <div style={{ position: "relative", width, height, backgroundColor: NBE_COLORS.paper, overflow: "hidden" }}>
      <ThreeCanvas
        orthographic
        width={width}
        height={height}
        dpr={1}
        gl={{ antialias: true, preserveDrawingBuffer: true, alpha: false }}
        style={{ backgroundColor: NBE_COLORS.paper }}
      >
        <color attach="background" args={[NBE_COLORS.paper]} />
        <SceneRendererSetup3D exposure={1.24} envIntensity={0.92} />
        <CamSync pos={cam.pos} zoom={effZoom} target={target} />

        <ambientLight intensity={0.86} color="#FFFFFF" />
        <hemisphereLight args={["#FFFFFF", "#ECEAE3", 0.72]} />
        <directionalLight
          position={[11, 19, 13]}
          intensity={1.34}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-camera-left={-14}
          shadow-camera-right={14}
          shadow-camera-top={14}
          shadow-camera-bottom={-14}
          shadow-bias={-0.0004}
        />
        <directionalLight position={[-10, 12, -8]} intensity={0.5} color="#F7FAFF" />

        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.51, 0]} receiveShadow>
          <planeGeometry args={[500, 500]} />
          <shadowMaterial transparent opacity={0.14} />
        </mesh>

        <group position={GROUP_OFFSET} rotation={[0, yaw, 0]}>
          {mode === "uncapped_release" ? (
            <UncappedReleaseScene localFrame={localFrame} fps={fps} />
          ) : (
            <CapCeilingScene localFrame={localFrame} fps={fps} />
          )}
        </group>
      </ThreeCanvas>

      {/* Safe-Margined Header Banner */}
      <div
        style={{
          position: "absolute",
          left: isCompact ? 76 : 88,
          top: isCompact ? 340 : 124,
          width: isCompact ? 808 : undefined,
          maxWidth: isCompact ? 808 : undefined,
          boxSizing: "border-box",
          backgroundColor: "rgba(253,253,251,0.96)",
          border: `3px solid ${NBE_COLORS.ink}`,
          borderLeft: `9px solid ${NBE_COLORS.red}`,
          padding: isCompact ? "12px 18px" : "12px 22px",
          boxShadow: "0 12px 26px rgba(17,17,17,0.14)",
          zIndex: 20,
        }}
      >
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: isCompact ? 25 : 34, fontWeight: 700, color: NBE_COLORS.ink, letterSpacing: 0.4, lineHeight: 1.0 }}>
          {resolvedTitle}
        </div>
        <div style={{ fontFamily: NBE_FONTS.mono, fontSize: isCompact ? 10.5 : 13, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.2, marginTop: 5 }}>
          {resolvedSub}
        </div>
      </div>

      {isCompact && (
        <div
          style={{
            position: "absolute",
            left: 76,
            width: 808,
            top: 460,
            display: "flex",
            justifyContent: "space-between",
            gap: 16,
            zIndex: 20,
            boxSizing: "border-box",
          }}
        >
          {compactBadges.map((b) => (
            <div
              key={b.tag}
              style={{
                flex: 1,
                backgroundColor: b.accent ? NBE_COLORS.red : NBE_COLORS.ink,
                border: `2.5px solid ${NBE_COLORS.ink}`,
                padding: "10px 16px",
                boxShadow: "0 10px 22px rgba(17,17,17,0.16)",
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 12, fontWeight: 800, letterSpacing: 1.4, color: "rgba(255,255,255,0.85)" }}>
                {b.tag}
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 32, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.02, marginTop: 2 }}>
                {b.val}
              </div>
            </div>
          ))}
        </div>
      )}

      {projected.length > 0 && (
        <svg width={width} height={height} style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 18 }}>
          {projected.map((p) => {
            const bx = Math.max(88, Math.min(width - CARD_W - 88, p.x + p.dx));
            const by = Math.max(242, Math.min(height - 135, p.y + p.dy));
            const isOverhead = Math.abs(p.dx + CARD_W / 2) < 60;
            const anchorX = isOverhead ? bx + CARD_W / 2 : p.dx < 0 ? bx + CARD_W : bx;
            const anchorY = isOverhead ? by + 56 : by + 28;
            const strokeColor = p.lineRed ? NBE_COLORS.red : NBE_COLORS.ink;
            return (
              <g key={p.label}>
                <line x1={p.x} y1={p.y} x2={anchorX} y2={anchorY} stroke={strokeColor} strokeWidth={2.8} strokeDasharray="6 4" />
                <circle cx={p.x} cy={p.y} r={6} fill={strokeColor} stroke="#FFFFFF" strokeWidth={2} />
              </g>
            );
          })}
        </svg>
      )}

      {projected.map((p) => {
        const bx = Math.max(88, Math.min(width - CARD_W - 88, p.x + p.dx));
        const by = Math.max(242, Math.min(height - 135, p.y + p.dy));
        return (
          <div
            key={p.label}
            style={{
              position: "absolute",
              left: bx,
              top: by,
              width: CARD_W,
              boxSizing: "border-box",
              backgroundColor: p.accent ? NBE_COLORS.red : "rgba(253,253,251,0.97)",
              border: `2.5px solid ${p.accent ? "#FFFFFF" : NBE_COLORS.ink}`,
              padding: "8px 14px",
              boxShadow: "0 10px 22px rgba(17,17,17,0.18)",
              zIndex: 22,
            }}
          >
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 11, fontWeight: 800, letterSpacing: 1.4, color: p.accent ? "rgba(255,255,255,0.88)" : NBE_COLORS.muted }}>
              {p.label}
            </div>
            <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 25, fontWeight: 700, color: p.accent ? "#FFFFFF" : NBE_COLORS.ink, lineHeight: 1.05, marginTop: 2, whiteSpace: "nowrap" }}>
              {p.value}
            </div>
          </div>
        );
      })}
    </div>
  );
};
