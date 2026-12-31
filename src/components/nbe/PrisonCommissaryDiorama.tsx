import React, { useEffect, useMemo } from "react";
import { Edges } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { NBE_COLORS, NBE_FONTS } from "../../design/tokens";

export type PrisonCommissaryDioramaMode = "monopoly_mint" | "seigniorage_siphon";

export interface PrisonCommissaryDioramaProps {
  width?: number;
  height?: number;
  mode?: PrisonCommissaryDioramaMode;
  title?: string;
  subtitle?: string;
  startFrame?: number;
  sweepDurationFrames?: number;
  zoomScale?: number;
  showCallouts?: boolean;
}

const TARGET_MINT: [number, number, number] = [0.0, 2.25, 0.0];
const TARGET_SIPHON: [number, number, number] = [0.0, 2.35, 0.0];
const GROUP_OFFSET: [number, number, number] = [0, -0.5, 0];
const CARD_W = 286;

/** Bright Daylight Studio IBL + ACESFilmic + PCFSoftShadowMap (anti-murk standard, luma >= 210). */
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

function computeCamera(localFrame: number, totalFrames: number, mode: PrisonCommissaryDioramaMode) {
  const t = Math.max(0, Math.min(1, localFrame / Math.max(1, totalFrames)));
  const s1 = Easing.out(Easing.cubic)(Math.min(1, t / 0.45));
  const s2 = Easing.inOut(Easing.sin)(Math.max(0, (t - 0.45) / 0.55));
  if (mode === "seigniorage_siphon") {
    return {
      pos: [
        interpolate(s1, [0, 1], [13.5, 12.1]) + interpolate(s2, [0, 1], [0, -0.85]),
        interpolate(s1, [0, 1], [9.3, 8.5]) + interpolate(s2, [0, 1], [0, -0.35]),
        interpolate(s1, [0, 1], [16.3, 14.9]) + interpolate(s2, [0, 1], [0, -0.75]),
      ] as [number, number, number],
      zoom: interpolate(s1, [0, 1], [70, 76]) + interpolate(s2, [0, 1], [0, 3]),
    };
  }
  return {
    pos: [
      interpolate(s1, [0, 1], [13.3, 12.0]) + interpolate(s2, [0, 1], [0, -0.85]),
      interpolate(s1, [0, 1], [9.1, 8.35]) + interpolate(s2, [0, 1], [0, -0.35]),
      interpolate(s1, [0, 1], [16.1, 14.8]) + interpolate(s2, [0, 1], [0, -0.75]),
    ] as [number, number, number],
    zoom: interpolate(s1, [0, 1], [71, 77]) + interpolate(s2, [0, 1], [0, 3]),
  };
}

const CamSync: React.FC<{
  pos: [number, number, number];
  zoom: number;
  target: [number, number, number];
}> = ({ pos, zoom, target }) => {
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
    ctx.font = "800 31px monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(topText, 256, 66);
    ctx.font = "900 94px sans-serif";
    ctx.fillText(mainText, 256, 162);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Studio Gold coins ONLY — streaming along quadratic arc inside 3D diorama. */
const GoldCoinStream: React.FC<{
  from: [number, number, number];
  ctrl: [number, number, number];
  to: [number, number, number];
  frame: number;
  count?: number;
  speed?: number;
}> = ({ from, ctrl, to, frame, count = 6, speed = 0.016 }) => {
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
            <cylinderGeometry args={[0.26, 0.26, 0.08, 18]} />
            <meshStandardMaterial color="#FFD43B" emissive="#E0A800" emissiveIntensity={0.32} metalness={0.5} roughness={0.28} />
          </mesh>
        );
      })}
    </group>
  );
};

/** Architectural 3D Ramen Brick Stack (scored wheat block + crimson wrapper band — zero plastic primitives). */
const RamenBrickStack3D: React.FC<{ position: [number, number, number]; count: number }> = ({ position, count }) => {
  const rows = useMemo(() => Array.from({ length: count }, (_, i) => i), [count]);
  return (
    <group position={position}>
      {rows.map((idx) => {
        const y = 0.16 + idx * 0.34;
        return (
          <group key={idx} position={[0, y, 0]} rotation={[0, (idx % 2 === 0 ? 1 : -1) * 0.04, 0]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[1.46, 0.28, 1.16]} />
              <meshStandardMaterial color="#EFE2BA" roughness={0.52} />
              <Edges color="#111111" threshold={15} />
            </mesh>
            {/* Signal Red Commissary Wrapper Belly Band */}
            <mesh castShadow>
              <boxGeometry args={[0.52, 0.30, 1.20]} />
              <meshStandardMaterial color="#D7261E" roughness={0.38} />
              <Edges color="#111111" threshold={15} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};

/** Mode 1: Monopoly Mint — One Canteen Window issues all soup bricks (20-24 bag cap) -> Yard Locker Reserve. */
const MonopolyMintScene: React.FC<{ localFrame: number; fps: number }> = ({ localFrame, fps }) => {
  const grow = spring({ frame: localFrame, fps, config: { damping: 16, stiffness: 115 } });
  const mintH = 1.45 + grow * 1.45; // 2.90
  const lockerH = 1.35 + grow * 1.75; // 3.10

  const texMint = useMemo(() => makePlaqueTexture("MONOPOLY WINDOW", "59c MINT", "#18181B", "#FFFFFF", "#D7261E"), []);
  const texCap = useMemo(() => makePlaqueTexture("BOP BAG LIMIT", "20-24 CAP", "#FDFDFB", "#111111", "#111111"), []);
  const texLocker = useMemo(() => makePlaqueTexture("LOCKER WEALTH", "20 SOUPS", "#D7261E", "#FFFFFF", "#FFFFFF"), []);

  useEffect(() => {
    return () => {
      texMint.dispose();
      texCap.dispose();
      texLocker.dispose();
    };
  }, [texMint, texCap, texLocker]);

  return (
    <group>
      {/* Left: Bright Architectural Commissary Service Counter Pavilion (YPP-safe bright institutional studio) */}
      <group position={[-4.05, 0, 0.5]}>
        <mesh position={[0, mintH / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.95, mintH, 2.25]} />
          <meshStandardMaterial color="#EAECEF" metalness={0.14} roughness={0.4} />
          <Edges color="#111111" threshold={15} />
        </mesh>
        {/* Framed Glass Service Window Awning */}
        <mesh position={[0.15, mintH * 0.62, 1.15]} castShadow>
          <boxGeometry args={[1.85, 0.92, 0.12]} />
          <meshStandardMaterial color="#FDFDFB" roughness={0.28} />
          <Edges color="#111111" threshold={15} />
        </mesh>
        <mesh position={[0.15, mintH + 0.12, 0.95]} castShadow>
          <boxGeometry args={[2.15, 0.18, 0.65]} />
          <meshStandardMaterial color="#D7261E" roughness={0.38} />
          <Edges color="#111111" threshold={15} />
        </mesh>
        <RamenBrickStack3D position={[-0.2, mintH, -0.15]} count={3} />
        <mesh position={[0, mintH + 1.56, -0.25]} castShadow>
          <boxGeometry args={[2.15, 0.92, 0.18]} />
          <meshStandardMaterial color="#FFFFFF" map={texMint} roughness={0.42} />
          <Edges color="#111111" threshold={15} />
        </mesh>
      </group>

      {/* Center-Back: Ration Gate Plinth (20-24 Soups Per Visit Supply Ceiling — wide separation from Locker stack) */}
      <group position={[-2.05, 0, -3.25]}>
        <mesh position={[0, 1.1, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.55, 2.2, 1.8]} />
          <meshStandardMaterial color="#F2EFE8" roughness={0.48} />
          <Edges color="#111111" threshold={15} />
        </mesh>
        <RamenBrickStack3D position={[0, 2.2, 0]} count={2} />
        <mesh position={[0, 3.38, 0.2]} castShadow>
          <boxGeometry args={[2.1, 0.9, 0.18]} />
          <meshStandardMaterial color="#FFFFFF" map={texCap} roughness={0.42} />
          <Edges color="#111111" threshold={15} />
        </mesh>
      </group>

      {/* Right: Bright Steel Locker Wealth Reserve (20 Soups = 7,600 kcal & 9.2x Yard Purchasing Power) */}
      <group position={[3.9, 0, 0.55]}>
        <mesh position={[0, lockerH / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.85, lockerH, 2.35]} />
          <meshStandardMaterial color="#F4F1EA" roughness={0.44} />
          <Edges color="#111111" threshold={15} />
        </mesh>
        <RamenBrickStack3D position={[-0.52, lockerH, 0.05]} count={4} />
        <RamenBrickStack3D position={[0.62, lockerH, 0.05]} count={3} />
        <mesh position={[0.05, lockerH + 1.88, -0.2]} castShadow>
          <boxGeometry args={[2.2, 0.94, 0.18]} />
          <meshStandardMaterial color="#FFFFFF" map={texLocker} roughness={0.42} />
          <Edges color="#111111" threshold={15} />
        </mesh>
      </group>

      {/* Floor Issuance Conduit */}
      <mesh position={[-0.05, 0.2, 0.65]} castShadow receiveShadow>
        <boxGeometry args={[5.1, 0.2, 0.36]} />
        <meshStandardMaterial color="#D7261E" roughness={0.4} />
        <Edges color="#111111" threshold={15} />
      </mesh>

      {/* Purchasing-Power Value Stream from Canteen Mint to Yard Locker Vault */}
      <GoldCoinStream
        from={[-2.6, mintH + 0.35, 0.55]}
        ctrl={[0.65, 4.35, 1.05]}
        to={[2.85, lockerH + 0.45, 0.55]}
        frame={localFrame}
        count={7}
        speed={0.015}
      />
    </group>
  );
};

/** Mode 2: Seigniorage Siphon — $947/yr Family Remittances vs 14c/hr Wages -> 35.6% State Site Commission. */
const SeigniorageSiphonScene: React.FC<{ localFrame: number; fps: number }> = ({ localFrame, fps }) => {
  const grow = spring({ frame: localFrame, fps, config: { damping: 16, stiffness: 115 } });
  const familyH = 1.6 + grow * 1.6; // 3.20
  const vendorH = 1.45 + grow * 1.5; // 2.95
  const stateH = 1.5 + grow * 1.9; // 3.40

  const texFamily = useMemo(() => makePlaqueTexture("FAMILY WIRES", "$947 / YR", "#18181B", "#FFFFFF", "#FFFFFF"), []);
  const texWage = useMemo(() => makePlaqueTexture("PRISON WAGE", "$0.14 / HR", "#FDFDFB", "#D7261E", "#D7261E"), []);
  const texKickback = useMemo(() => makePlaqueTexture("STATE COMMISSION", "35.6% CUT", "#D7261E", "#FFFFFF", "#FFFFFF"), []);

  useEffect(() => {
    return () => {
      texFamily.dispose();
      texWage.dispose();
      texKickback.dispose();
    };
  }, [texFamily, texWage, texKickback]);

  return (
    <group>
      {/* Left: Outside Family Remittance Pillar ($947/yr average canteen spend) */}
      <group position={[-4.1, 0, 0.4]}>
        <mesh position={[0, familyH / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.55, familyH, 2.2]} />
          <meshStandardMaterial color="#EAE6DC" roughness={0.46} />
          <Edges color="#111111" threshold={15} />
        </mesh>
        <mesh position={[0, familyH + 0.64, 0]} castShadow>
          <boxGeometry args={[2.15, 0.92, 0.18]} />
          <meshStandardMaterial color="#FFFFFF" map={texFamily} roughness={0.42} />
          <Edges color="#111111" threshold={15} />
        </mesh>
      </group>

      {/* Center Front: Microscopic $0.14/hr Captive Wage Block ($180-$660/yr vs $947/yr spend) */}
      <group position={[-0.45, 0, 1.05]}>
        <mesh position={[0, 0.25, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.0, 0.5, 1.65]} />
          <meshStandardMaterial color="#FDFDFB" roughness={0.48} />
          <Edges color="#D7261E" threshold={15} />
        </mesh>
        <mesh position={[0, 1.08, 0]} castShadow>
          <boxGeometry args={[1.9, 0.84, 0.16]} />
          <meshStandardMaterial color="#FFFFFF" map={texWage} roughness={0.42} />
          <Edges color="#111111" threshold={15} />
        </mesh>
      </group>

      {/* Right Twin Towers: Private Commissary Vendor + 35.6% State Site-Commission Siphon */}
      <group position={[3.7, 0, 0.35]}>
        <mesh position={[-0.86, vendorH / 2, -0.35]} castShadow receiveShadow>
          <boxGeometry args={[1.65, vendorH, 1.85]} />
          <meshStandardMaterial color="#ECEEF2" roughness={0.44} />
          <Edges color="#111111" threshold={15} />
        </mesh>
        <mesh position={[0.92, stateH / 2, 0.35]} castShadow receiveShadow>
          <boxGeometry args={[1.78, stateH, 1.95]} />
          <meshStandardMaterial color="#D7261E" roughness={0.38} />
          <Edges color="#111111" threshold={15} />
        </mesh>
        {/* Elevated pedestal post + high plaque so GoldCoinStream enters tower body cleanly BELOW 35.6% CUT text */}
        <mesh position={[0.35, stateH + 0.42, -0.15]} castShadow>
          <boxGeometry args={[0.24, 0.84, 0.24]} />
          <meshStandardMaterial color="#18181B" roughness={0.42} />
        </mesh>
        <mesh position={[0.35, stateH + 1.24, -0.15]} castShadow>
          <boxGeometry args={[2.28, 0.94, 0.18]} />
          <meshStandardMaterial color="#FFFFFF" map={texKickback} roughness={0.42} />
          <Edges color="#111111" threshold={15} />
        </mesh>
      </group>

      {/* Elevated Remittance-to-Commission Bridge */}
      <mesh position={[-0.3, 2.0, -0.35]} castShadow>
        <boxGeometry args={[5.4, 0.2, 0.42]} />
        <meshStandardMaterial color="#18181B" roughness={0.42} />
        <Edges color="#FDFDFB" threshold={15} />
      </mesh>

      {/* Cash Siphon Coin Stream enters mid-body of State Commission tower well below elevated 35.6% CUT plaque */}
      <GoldCoinStream
        from={[-2.85, familyH * 0.68, 0.5]}
        ctrl={[0.25, 2.95, 0.7]}
        to={[2.95, stateH * 0.66, 0.65]}
        frame={localFrame}
        count={7}
        speed={0.016}
      />
    </group>
  );
};

export const PrisonCommissaryDiorama: React.FC<PrisonCommissaryDioramaProps> = ({
  width = 1920,
  height = 1080,
  mode = "monopoly_mint",
  title =
    mode === "seigniorage_siphon"
      ? "HOW OUTSIDE FAMILY DOLLARS FEED 35.6% STATE COMMISSIONS"
      : "INSIDE THE MONOPOLY COMMISSARY CURRENCY MINT",
  subtitle =
    mode === "seigniorage_siphon"
      ? "PPI & THE APPEAL 46-STATE AUDIT · $947/YR CANTEEN SPEND · UP TO 35.6% SITE COMMISSION"
      : "BOP TRUFACS & GIBSON-LIGHT (2018) · 1 WINDOW · 20–24 BAG LIMIT · 20 SOUPS = LOCKER WEALTH",
  startFrame = 0,
  sweepDurationFrames = 180,
  zoomScale = 1,
  showCallouts = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - startFrame);
  const isCompact = width < 1200;

  const cam = computeCamera(localFrame, sweepDurationFrames, mode);
  const effZoom = cam.zoom * zoomScale * (isCompact ? 0.64 : 1);
  const target = mode === "seigniorage_siphon" ? TARGET_SIPHON : TARGET_MINT;
  const yaw = interpolate(localFrame, [0, sweepDurationFrames], [-0.11, 0.12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const calloutPins = useMemo(() => {
    if (!showCallouts || isCompact) return [];
    if (mode === "seigniorage_siphon") {
      return [
        {
          pt: [-5.15, 4.25, 0.4] as [number, number, number],
          label: "OUTSIDE FAMILY WIRES",
          value: "$947 / YR SPENT",
          accent: false,
          lineRed: false,
          dx: -330,
          dy: -72,
        },
        {
          pt: [-0.45, 0.62, 1.15] as [number, number, number],
          label: "CAPTIVE LABOR WAGE",
          value: "$0.14–$0.63 / HR",
          accent: false,
          lineRed: true,
          dx: -140,
          dy: 85,
        },
        {
          pt: [5.1, 5.04, 0.2] as [number, number, number],
          label: "FLORIDA SITE KICKBACK",
          value: "35.6% · $1.06 SOUP",
          accent: true,
          lineRed: true,
          dx: 86,
          dy: -65,
        },
      ];
    }
    return [
      {
        pt: [-5.1, 4.45, 0.25] as [number, number, number],
        label: "SOLE ISSUING WINDOW",
        value: "1 MONOPOLY MINT",
        accent: false,
        lineRed: false,
        dx: -335,
        dy: -72,
      },
      {
        pt: [-2.05, 3.82, -3.05] as [number, number, number],
        label: "TRUFACS SUPPLY CAP",
        value: "20–24 SOUPS / VISIT",
        accent: false,
        lineRed: false,
        dx: -135,
        dy: -110,
      },
      {
        pt: [4.95, 4.95, 0.4] as [number, number, number],
        label: "LOCKER BASE WEALTH",
        value: "20 SOUPS · 7,600 KCAL",
        accent: true,
        lineRed: true,
        dx: 90,
        dy: -72,
      },
    ];
  }, [mode, showCallouts, isCompact]);

  const projected = useMemo(
    () =>
      calloutPins.map((p) => {
        const xy = projectLocal(p.pt, yaw, cam.pos, effZoom, width, height, target);
        return { ...p, x: xy.x, y: xy.y };
      }),
    [calloutPins, yaw, cam.pos, effZoom, width, height, target],
  );

  const compactBadges =
    mode === "seigniorage_siphon"
      ? [
          { tag: "REGULAR WAGE", val: "$0.14 / HR", accent: false },
          { tag: "FL SITE CUT", val: "35.6% ($1.06)", accent: true },
        ]
      : [
          { tag: "CANTEEN STICKER", val: "$0.59 / SOUP", accent: false },
          { tag: "YARD POWER", val: "9.2× VALUE", accent: true },
        ];

  return (
    <div style={{ position: "relative", width, height, backgroundColor: NBE_COLORS.paper, overflow: "hidden" }}>
      <ThreeCanvas
        orthographic
        shadows
        width={width}
        height={height}
        dpr={1}
        gl={{ antialias: true, preserveDrawingBuffer: true, alpha: false }}
        style={{ backgroundColor: NBE_COLORS.paper }}
      >
        <color attach="background" args={[NBE_COLORS.paper]} />
        <SceneRendererSetup3D exposure={1.24} envIntensity={0.92} />
        <CamSync pos={cam.pos} zoom={effZoom} target={target} />

        {/* Bright Studio 3-Point Lighting Rig */}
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

        {/* Seamless Transparent Shadow Catcher Floor — ZERO horizon seam on 16:9 or 9:16 */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.51, 0]} receiveShadow>
          <planeGeometry args={[500, 500]} />
          <shadowMaterial transparent opacity={0.14} />
        </mesh>

        <group position={GROUP_OFFSET} rotation={[0, yaw, 0]}>
          {mode === "seigniorage_siphon" ? (
            <SeigniorageSiphonScene localFrame={localFrame} fps={fps} />
          ) : (
            <MonopolyMintScene localFrame={localFrame} fps={fps} />
          )}
        </group>
      </ThreeCanvas>

      {/* Safe-Margined Header Banner (top = 124 on 16:9 [well >= 96px!]; x=[76..884] strictly inside SAFE_9X16 on 9:16) */}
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
        <div
          style={{
            fontFamily: NBE_FONTS.condensed,
            fontSize: isCompact ? 27 : 34,
            fontWeight: 700,
            color: NBE_COLORS.ink,
            letterSpacing: 0.4,
            lineHeight: 1.0,
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontFamily: NBE_FONTS.mono,
            fontSize: isCompact ? 11 : 13,
            fontWeight: 800,
            color: NBE_COLORS.red,
            letterSpacing: 1.2,
            marginTop: 5,
          }}
        >
          {subtitle}
        </div>
      </div>

      {/* Compact 9:16 Data Pills strictly inside SAFE_9X16 (left: 76, width: 808 -> x=[76..884]) */}
      {isCompact && (
        <div
          style={{
            position: "absolute",
            left: 76,
            width: 808,
            top: 458,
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

      {/* Projected 3D -> 2D Callout Pins */}
      {projected.length > 0 && (
        <svg
          width={width}
          height={height}
          style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 18 }}
        >
          {projected.map((p) => {
            const bx = Math.max(88, Math.min(width - CARD_W - 88, p.x + p.dx));
            const by = Math.max(224, Math.min(height - 135, p.y + p.dy));
            const anchorX = p.dx < 0 ? bx + CARD_W : bx;
            const anchorY = by + 28;
            const strokeColor = p.lineRed ? NBE_COLORS.red : NBE_COLORS.ink;
            return (
              <g key={p.label}>
                <line
                  x1={p.x}
                  y1={p.y}
                  x2={anchorX}
                  y2={anchorY}
                  stroke={strokeColor}
                  strokeWidth={2.8}
                  strokeDasharray="6 4"
                />
                <circle cx={p.x} cy={p.y} r={6} fill={strokeColor} stroke="#FFFFFF" strokeWidth={2} />
              </g>
            );
          })}
        </svg>
      )}

      {projected.map((p) => {
        const bx = Math.max(88, Math.min(width - CARD_W - 88, p.x + p.dx));
        const by = Math.max(224, Math.min(height - 135, p.y + p.dy));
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
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: 11,
                fontWeight: 800,
                letterSpacing: 1.4,
                color: p.accent ? "rgba(255,255,255,0.88)" : NBE_COLORS.muted,
              }}
            >
              {p.label}
            </div>
            <div
              style={{
                fontFamily: NBE_FONTS.condensed,
                fontSize: 25,
                fontWeight: 700,
                color: p.accent ? "#FFFFFF" : NBE_COLORS.ink,
                lineHeight: 1.05,
                marginTop: 2,
                whiteSpace: "nowrap",
              }}
            >
              {p.value}
            </div>
          </div>
        );
      })}
    </div>
  );
};
