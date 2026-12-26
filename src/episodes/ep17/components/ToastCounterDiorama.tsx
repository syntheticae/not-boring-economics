import React, { useEffect, useMemo } from "react";
import { Edges } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";

export type ToastCounterDioramaMode = "counter_siphon" | "daily_loan_skim";

export interface ToastCounterDioramaProps {
  width?: number;
  height?: number;
  mode?: ToastCounterDioramaMode;
  title?: string;
  subtitle?: string;
  startFrame?: number;
  sweepDurationFrames?: number;
  zoomScale?: number;
  showCallouts?: boolean;
}

const TARGET_COUNTER: [number, number, number] = [0.0, 2.25, 0.0];
const TARGET_LOAN: [number, number, number] = [0.0, 2.3, 0.0];
const GROUP_OFFSET: [number, number, number] = [0, -0.5, 0];
const CARD_W = 290;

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

function computeCamera(localFrame: number, totalFrames: number, mode: ToastCounterDioramaMode) {
  const t = Math.max(0, Math.min(1, localFrame / Math.max(1, totalFrames)));
  const s1 = Easing.out(Easing.cubic)(Math.min(1, t / 0.45));
  const s2 = Easing.inOut(Easing.sin)(Math.max(0, (t - 0.45) / 0.55));
  if (mode === "daily_loan_skim") {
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
      interpolate(s1, [0, 1], [9.2, 8.4]) + interpolate(s2, [0, 1], [0, -0.35]),
      interpolate(s1, [0, 1], [16.1, 14.8]) + interpolate(s2, [0, 1], [0, -0.75]),
    ] as [number, number, number],
    zoom: interpolate(s1, [0, 1], [71, 77]) + interpolate(s2, [0, 1], [0, 3]),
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
    const mainPx = mainText.length >= 9 ? 60 : mainText.length >= 7 ? 70 : 80;
    ctx.font = `900 ${mainPx}px sans-serif`;
    ctx.fillText(mainText, 256, 162, 440);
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
            <cylinderGeometry args={[0.25, 0.25, 0.08, 18]} />
            <meshStandardMaterial color="#FFD43B" emissive="#E0A800" emissiveIntensity={0.32} metalness={0.5} roughness={0.28} />
          </mesh>
        );
      })}
    </group>
  );
};

/** 3D Cafe Countertop + Swivel Matte-Black POS Tip Terminal. */
const CafeCounterPos3D: React.FC<{
  position: [number, number, number];
  counterH: number;
  swivelAngle: number;
}> = ({ position, counterH, swivelAngle }) => (
  <group position={position}>
    {/* Bright Studio Oak Counter Base */}
    <mesh position={[0, counterH / 2, 0]} castShadow receiveShadow>
      <boxGeometry args={[2.65, counterH, 2.05]} />
      <meshStandardMaterial color="#EAE3D2" roughness={0.44} />
      <Edges color="#111111" threshold={15} />
    </mesh>
    {/* Top Butcher-Block Slab */}
    <mesh position={[0, counterH + 0.12, 0]} castShadow receiveShadow>
      <boxGeometry args={[2.85, 0.24, 2.22]} />
      <meshStandardMaterial color="#D9C7A8" roughness={0.38} />
      <Edges color="#111111" threshold={15} />
    </mesh>
    {/* Swiveling POS Pedestal & Matte-Black Tablet */}
    <group position={[0.15, counterH + 0.24, 0.1]} rotation={[0, swivelAngle, 0]}>
      <mesh position={[0, 0.28, 0]} castShadow>
        <cylinderGeometry args={[0.26, 0.34, 0.56, 18]} />
        <meshStandardMaterial color="#23252A" roughness={0.38} />
        <Edges color="#111111" threshold={15} />
      </mesh>
      <mesh position={[0, 0.78, 0.08]} rotation={[-0.36, 0, 0]} castShadow>
        <boxGeometry args={[1.38, 0.92, 0.12]} />
        <meshStandardMaterial color="#18181B" roughness={0.35} />
        <Edges color="#111111" threshold={15} />
      </mesh>
      {/* Glowing Signal Red 25% Tip Tile Face */}
      <mesh position={[0, 0.79, 0.15]} rotation={[-0.36, 0, 0]}>
        <boxGeometry args={[1.16, 0.68, 0.03]} />
        <meshStandardMaterial color="#D7261E" roughness={0.28} />
        <Edges color="#FFFFFF" threshold={15} />
      </mesh>
    </group>
    {/* Iced Coffee Cup Prop on Counter */}
    <mesh position={[-0.85, counterH + 0.56, 0.35]} castShadow>
      <cylinderGeometry args={[0.24, 0.19, 0.64, 16]} />
      <meshStandardMaterial color="#FDFDFB" roughness={0.28} />
      <Edges color="#111111" threshold={15} />
    </mesh>
  </group>
);

const CounterSiphonScene: React.FC<{ localFrame: number; fps: number }> = ({ localFrame, fps }) => {
  const grow = spring({ frame: localFrame, fps, config: { damping: 16, stiffness: 115 } });
  const counterH = 1.15 + grow * 0.85; // 2.00
  const railH = 1.35 + grow * 1.35; // 2.70
  const vaultH = 1.65 + grow * 1.95; // 3.60
  const swivel = Math.sin(localFrame * 0.05) * 0.18;

  const texBait = useMemo(() => makePlaqueTexture("HARDWARE BAIT", "-$220M/YR", "#D7261E", "#FFFFFF", "#FFFFFF"), []);
  const texBanks = useMemo(() => makePlaqueTexture("CARD RAIL COST", "$1.99 / $100", "#1F3A60", "#FFFFFF", "#FFFFFF"), []);
  const texVault = useMemo(() => makePlaqueTexture("TOAST VAULT GP", "$1.82B / YR", "#18181B", "#FFFFFF", "#D7261E"), []);

  useEffect(
    () => () => {
      texBait.dispose();
      texBanks.dispose();
      texVault.dispose();
    },
    [texBait, texBanks, texVault],
  );

  return (
    <group>
      {/* Left: Subsidized Cafe POS Countertop */}
      <group position={[-4.15, 0, 0.65]}>
        <CafeCounterPos3D position={[0, 0, 0]} counterH={counterH} swivelAngle={swivel} />
        <mesh position={[0, counterH + 1.55, -0.35]} castShadow>
          <boxGeometry args={[0.2, 0.88, 0.2]} />
          <meshStandardMaterial color="#18181B" roughness={0.42} />
        </mesh>
        <mesh position={[0, counterH + 2.32, -0.35]} castShadow>
          <boxGeometry args={[2.25, 0.92, 0.18]} />
          <meshStandardMaterial color="#FFFFFF" map={texBait} roughness={0.42} />
          <Edges color="#111111" threshold={15} />
        </mesh>
      </group>

      {/* Center-Back: Card Issuers & Visa/MC Interchange Pillar */}
      <group position={[-0.85, 0, -2.55]}>
        <mesh position={[0, railH / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.35, railH, 1.95]} />
          <meshStandardMaterial color="#1F3A60" roughness={0.44} />
          <Edges color="#111111" threshold={15} />
        </mesh>
        <mesh position={[0, railH * 0.5, 1.0]} castShadow>
          <boxGeometry args={[1.65, 0.78, 0.08]} />
          <meshStandardMaterial color="#FDFDFB" roughness={0.3} />
          <Edges color="#111111" threshold={15} />
        </mesh>
        <mesh position={[0, railH + 0.45, -0.1]} castShadow>
          <boxGeometry args={[0.2, 0.9, 0.2]} />
          <meshStandardMaterial color="#18181B" roughness={0.42} />
        </mesh>
        <mesh position={[0, railH + 1.28, -0.1]} castShadow>
          <boxGeometry args={[2.25, 0.92, 0.18]} />
          <meshStandardMaterial color="#FFFFFF" map={texBanks} roughness={0.42} />
          <Edges color="#111111" threshold={15} />
        </mesh>
      </group>

      {/* Right: Toast Recurring Profit Vault ($1,146M Fintech GP + $672M SaaS GP) */}
      <group position={[4.0, 0, 0.45]}>
        <mesh position={[0, vaultH / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.7, vaultH, 2.25]} />
          <meshStandardMaterial color="#EAE7DF" roughness={0.44} />
          <Edges color="#111111" threshold={15} />
        </mesh>
        <mesh position={[0, vaultH * 0.5, 1.15]} castShadow>
          <boxGeometry args={[1.95, vaultH * 0.72, 0.1]} />
          <meshStandardMaterial color="#D7261E" roughness={0.38} />
          <Edges color="#111111" threshold={15} />
        </mesh>
        <mesh position={[0, vaultH + 0.48, -0.15]} castShadow>
          <boxGeometry args={[0.24, 0.96, 0.24]} />
          <meshStandardMaterial color="#18181B" roughness={0.42} />
        </mesh>
        <mesh position={[0, vaultH + 1.38, -0.15]} castShadow>
          <boxGeometry args={[2.4, 0.96, 0.18]} />
          <meshStandardMaterial color="#FFFFFF" map={texVault} roughness={0.42} />
          <Edges color="#111111" threshold={15} />
        </mesh>
      </group>

      {/* Stream 1: Interchange & Network Pass-Through ($1.99 / $100) */}
      <GoldCoinStream
        from={[-3.0, counterH + 0.65, 0.2]}
        ctrl={[-2.1, 3.05, -1.2]}
        to={[-1.1, railH * 0.62, -1.55]}
        frame={localFrame}
        count={5}
        speed={0.016}
      />
      {/* Stream 2: Net Fintech Spread ($0.59 / $100) + 71.8% GM SaaS Fees into Toast Vault */}
      <GoldCoinStream
        from={[-2.85, counterH + 0.62, 1.35]}
        ctrl={[0.45, 2.85, 2.35]}
        to={[2.7, vaultH * 0.56, 1.15]}
        frame={localFrame + 11}
        count={7}
        speed={0.017}
      />
    </group>
  );
};

const DailyLoanSkimScene: React.FC<{ localFrame: number; fps: number }> = ({ localFrame, fps }) => {
  const grow = spring({ frame: localFrame, fps, config: { damping: 16, stiffness: 115 } });
  const bankH = 1.45 + grow * 1.35; // 2.80
  const counterH = 1.15 + grow * 0.9; // 2.05
  const skimH = 1.65 + grow * 1.85; // 3.50

  const texBank = useMemo(() => makePlaqueTexture("BANK PARTNER", "UP TO $300K", "#1F3A60", "#FFFFFF", "#FFFFFF"), []);
  const texCafe = useMemo(() => makePlaqueTexture("164K COUNTERS", "LIVE SWIPES", "#FDFDFB", "#111111", "#111111"), []);
  const texSkim = useMemo(() => makePlaqueTexture("AUTO LOAN SKIM", "$1.99B CASH", "#D7261E", "#FFFFFF", "#FFFFFF"), []);

  useEffect(
    () => () => {
      texBank.dispose();
      texCafe.dispose();
      texSkim.dispose();
    },
    [texBank, texCafe, texSkim],
  );

  return (
    <group>
      {/* Left: FDIC Utah Industrial Bank Partner Pillar */}
      <group position={[-4.2, 0, 0.55]}>
        <mesh position={[0, bankH / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.4, bankH, 2.05]} />
          <meshStandardMaterial color="#1F3A60" roughness={0.44} />
          <Edges color="#111111" threshold={15} />
        </mesh>
        <mesh position={[0, bankH * 0.48, 1.05]} castShadow>
          <boxGeometry args={[1.7, 0.85, 0.08]} />
          <meshStandardMaterial color="#FDFDFB" roughness={0.3} />
          <Edges color="#111111" threshold={15} />
        </mesh>
        <mesh position={[0, bankH + 0.46, -0.1]} castShadow>
          <boxGeometry args={[0.22, 0.92, 0.22]} />
          <meshStandardMaterial color="#18181B" roughness={0.42} />
        </mesh>
        <mesh position={[0, bankH + 1.32, -0.1]} castShadow>
          <boxGeometry args={[2.3, 0.94, 0.18]} />
          <meshStandardMaterial color="#FFFFFF" map={texBank} roughness={0.42} />
          <Edges color="#111111" threshold={15} />
        </mesh>
      </group>

      {/* Center: Live Restaurant POS Counter */}
      <group position={[-0.25, 0, -0.25]}>
        <CafeCounterPos3D position={[0, 0, 0]} counterH={counterH} swivelAngle={0.14} />
        <mesh position={[0, counterH + 1.52, -0.45]} castShadow>
          <boxGeometry args={[0.2, 0.85, 0.2]} />
          <meshStandardMaterial color="#18181B" roughness={0.42} />
        </mesh>
        <mesh position={[0, counterH + 2.28, -0.45]} castShadow>
          <boxGeometry args={[2.25, 0.9, 0.18]} />
          <meshStandardMaterial color="#FFFFFF" map={texCafe} roughness={0.42} />
          <Edges color="#111111" threshold={15} />
        </mesh>
      </group>

      {/* Right: Toast Capital Auto-Holdback & Balance-Sheet Fortress */}
      <group position={[4.15, 0, 0.55]}>
        <mesh position={[0, skimH / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.65, skimH, 2.2]} />
          <meshStandardMaterial color="#EAE7DF" roughness={0.44} />
          <Edges color="#111111" threshold={15} />
        </mesh>
        <mesh position={[0, skimH * 0.5, 1.12]} castShadow>
          <boxGeometry args={[1.9, skimH * 0.7, 0.1]} />
          <meshStandardMaterial color="#D7261E" roughness={0.38} />
          <Edges color="#111111" threshold={15} />
        </mesh>
        <mesh position={[0, skimH + 0.48, -0.15]} castShadow>
          <boxGeometry args={[0.24, 0.96, 0.24]} />
          <meshStandardMaterial color="#18181B" roughness={0.42} />
        </mesh>
        <mesh position={[0, skimH + 1.38, -0.15]} castShadow>
          <boxGeometry args={[2.35, 0.96, 0.18]} />
          <meshStandardMaterial color="#FFFFFF" map={texSkim} roughness={0.42} />
          <Edges color="#111111" threshold={15} />
        </mesh>
      </group>

      {/* Next-Day Loan Wire -> Restaurant Counter */}
      <GoldCoinStream
        from={[-3.0, bankH * 0.64, 0.95]}
        ctrl={[-1.75, 2.95, 1.65]}
        to={[-1.25, counterH + 0.48, 0.35]}
        frame={localFrame}
        count={5}
        speed={0.015}
      />
      {/* Automatic Daily Card-Swipe Holdback -> Toast Capital Vault */}
      <GoldCoinStream
        from={[0.95, counterH + 0.52, 0.45]}
        ctrl={[2.45, 2.95, 1.75]}
        to={[2.9, skimH * 0.56, 1.1]}
        frame={localFrame + 10}
        count={7}
        speed={0.018}
      />
    </group>
  );
};

export const ToastCounterDiorama: React.FC<ToastCounterDioramaProps> = ({
  width = 1920,
  height = 1080,
  mode = "counter_siphon",
  title =
    mode === "daily_loan_skim"
      ? "NOTE 4 TOAST CAPITAL: NEXT-DAY LOANS REPAID OFF EVERY CARD SWIPE"
      : "INSIDE THE 3D COUNTERTOP FLYWHEEL: -$220M BAIT → $1.82B GROSS PROFIT",
  subtitle =
    mode === "daily_loan_skim"
      ? "TOAST FY25 FORM 10-K NOTE 4 · LOANS UP TO $300K · $1.99B CASH & $0 LONG-TERM BANK DEBT"
      : "TOAST FY25 FORM 10-K · $195.1B GPV · $1.99 BANK RAIL + $0.59 TOAST SPREAD PER $100 SWIPE",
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
  const target = mode === "daily_loan_skim" ? TARGET_LOAN : TARGET_COUNTER;
  const yaw = interpolate(localFrame, [0, sweepDurationFrames], [-0.1, 0.11], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const calloutPins = useMemo(() => {
    if (!showCallouts || isCompact) return [];
    if (mode === "daily_loan_skim") {
      return [
        { pt: [-5.1, 4.35, 0.45] as [number, number, number], label: "UTAH BANK PARTNER", value: "LOANS UP TO $300K", accent: false, lineRed: false, dx: -330, dy: -72 },
        { pt: [-0.25, 4.65, -0.7] as [number, number, number], label: "REAL-TIME POS TELEMETRY", value: "WATCHES EVERY LATTE", accent: false, lineRed: true, dx: -145, dy: -104 },
        { pt: [5.15, 5.2, 0.4] as [number, number, number], label: "DAILY SWIPE HOLDBACK", value: "$608M FREE CASH FLOW", accent: true, lineRed: true, dx: 76, dy: -66 },
      ];
    }
    return [
      { pt: [-5.15, 4.55, 0.3] as [number, number, number], label: "SUBSIDIZED POS HARDWARE", value: "-$220M (-122.2% GM)", accent: false, lineRed: true, dx: -330, dy: -68 },
      { pt: [-0.85, 4.3, -2.65] as [number, number, number], label: "ISSUING BANKS + RAILS", value: "$1.99 PER $100 SWIPE", accent: false, lineRed: false, dx: -146, dy: -102 },
      { pt: [5.15, 5.3, 0.3] as [number, number, number], label: "FINTECH + SAAS HARVEST", value: "$1,818M GROSS PROFIT", accent: true, lineRed: true, dx: 76, dy: -66 },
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
    mode === "daily_loan_skim"
      ? [
          { tag: "NEXT-DAY LOAN CAP", val: "UP TO $300K", accent: false },
          { tag: "REPAYMENT RAIL", val: "DAILY SWIPE %", accent: true },
        ]
      : [
          { tag: "HARDWARE SUBSIDY", val: "-$220M / YR", accent: false },
          { tag: "RECURRING GP", val: "$1.82B (8.3×)", accent: true },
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
          {mode === "daily_loan_skim" ? (
            <DailyLoanSkimScene localFrame={localFrame} fps={fps} />
          ) : (
            <CounterSiphonScene localFrame={localFrame} fps={fps} />
          )}
        </group>
      </ThreeCanvas>

      {/* Safe-Margined Header Banner (top = 124 on 16:9; x=[76..884] inside SAFE_9X16 on 9:16) */}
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
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: isCompact ? 26 : 34, fontWeight: 700, color: NBE_COLORS.ink, letterSpacing: 0.4, lineHeight: 1.0 }}>
          {title}
        </div>
        <div style={{ fontFamily: NBE_FONTS.mono, fontSize: isCompact ? 11 : 13, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.2, marginTop: 5 }}>
          {subtitle}
        </div>
      </div>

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

      {projected.length > 0 && (
        <svg width={width} height={height} style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 18 }}>
          {projected.map((p) => {
            const bx = Math.max(88, Math.min(width - CARD_W - 88, p.x + p.dx));
            const by = Math.max(236, Math.min(height - 135, p.y + p.dy));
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
        const by = Math.max(236, Math.min(height - 135, p.y + p.dy));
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
