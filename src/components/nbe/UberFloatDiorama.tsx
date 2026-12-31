import React, { useEffect, useMemo } from "react";
import { Edges } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { NBE_COLORS, NBE_FONTS } from "../../design/tokens";

export type UberFloatDioramaMode = "fare_siphon" | "cash_flywheel";

export interface UberFloatDioramaProps {
  width?: number;
  height?: number;
  mode?: UberFloatDioramaMode;
  title?: string;
  subtitle?: string;
  startFrame?: number;
  sweepDurationFrames?: number;
  zoomScale?: number;
  showCallouts?: boolean;
}

const TARGET_SIPHON: [number, number, number] = [0.0, 2.35, 0.0];
const TARGET_FLYWHEEL: [number, number, number] = [0.0, 2.45, 0.0];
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

function computeCamera(localFrame: number, totalFrames: number, mode: UberFloatDioramaMode) {
  const t = Math.max(0, Math.min(1, localFrame / Math.max(1, totalFrames)));
  const s1 = Easing.out(Easing.cubic)(Math.min(1, t / 0.45));
  const s2 = Easing.inOut(Easing.sin)(Math.max(0, (t - 0.45) / 0.55));
  if (mode === "cash_flywheel") {
    return {
      pos: [
        interpolate(s1, [0, 1], [13.6, 12.2]) + interpolate(s2, [0, 1], [0, -0.9]),
        interpolate(s1, [0, 1], [9.4, 8.6]) + interpolate(s2, [0, 1], [0, -0.35]),
        interpolate(s1, [0, 1], [16.4, 15.0]) + interpolate(s2, [0, 1], [0, -0.8]),
      ] as [number, number, number],
      zoom: interpolate(s1, [0, 1], [70, 76]) + interpolate(s2, [0, 1], [0, 3]),
    };
  }
  return {
    pos: [
      interpolate(s1, [0, 1], [13.4, 12.1]) + interpolate(s2, [0, 1], [0, -0.85]),
      interpolate(s1, [0, 1], [9.2, 8.4]) + interpolate(s2, [0, 1], [0, -0.35]),
      interpolate(s1, [0, 1], [16.2, 14.9]) + interpolate(s2, [0, 1], [0, -0.75]),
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
    ctx.font = "800 32px monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(topText, 256, 66);
    ctx.font = "900 98px sans-serif";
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

/** Architectural Brushed-Steel Safe Wheel mounted on the Captive Insurance Vault face. */
const VaultWheel3D: React.FC<{ position: [number, number, number]; angle: number }> = ({ position, angle }) => (
  <group position={position}>
    <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
      <cylinderGeometry args={[0.78, 0.78, 0.16, 28]} />
      <meshStandardMaterial color="#D8DCE2" metalness={0.35} roughness={0.32} />
      <Edges color="#111111" threshold={15} />
    </mesh>
    <group position={[0, 0, 0.13]} rotation={[0, 0, angle]}>
      {[0, Math.PI / 3, (2 * Math.PI) / 3].map((rot, idx) => (
        <mesh key={idx} rotation={[0, 0, rot]}>
          <boxGeometry args={[0.11, 1.32, 0.08]} />
          <meshStandardMaterial color="#18181B" roughness={0.35} />
        </mesh>
      ))}
    </group>
    <mesh position={[0, 0, 0.18]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.18, 0.18, 0.12, 18]} />
      <meshStandardMaterial color="#D7261E" roughness={0.35} />
      <Edges color="#111111" threshold={15} />
    </mesh>
  </group>
);

/** Stylized Architectural Executive Sedan Silhouette on Dispatch Gate Plinth (0 Uber Cars Owned). */
const ExecutiveSedanSculpture: React.FC<{ position: [number, number, number] }> = ({ position }) => (
  <group position={position}>
    {/* Lower chassis */}
    <mesh position={[0, 0.36, 0]} castShadow receiveShadow>
      <boxGeometry args={[2.35, 0.48, 1.12]} />
      <meshStandardMaterial color="#1C1E22" roughness={0.34} metalness={0.18} />
      <Edges color="#FDFDFB" threshold={15} />
    </mesh>
    {/* Cabin greenhouse */}
    <mesh position={[-0.08, 0.76, 0]} castShadow>
      <boxGeometry args={[1.28, 0.42, 0.96]} />
      <meshStandardMaterial color="#2C3038" roughness={0.3} metalness={0.15} />
      <Edges color="#FDFDFB" threshold={15} />
    </mesh>
    {/* Rooftop Rideshare Beacon */}
    <mesh position={[0.05, 1.03, 0]} castShadow>
      <boxGeometry args={[0.42, 0.14, 0.24]} />
      <meshStandardMaterial color="#FDFDFB" emissive="#FFFFFF" emissiveIntensity={0.25} roughness={0.25} />
      <Edges color="#111111" threshold={15} />
    </mesh>
    {/* Four wheels */}
    {(
      [
        [-0.72, 0.2, 0.56],
        [0.72, 0.2, 0.56],
        [-0.72, 0.2, -0.56],
        [0.72, 0.2, -0.56],
      ] as Array<[number, number, number]>
    ).map((wp, idx) => (
      <mesh key={idx} position={wp} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.22, 0.22, 0.14, 18]} />
        <meshStandardMaterial color="#111111" roughness={0.5} />
      </mesh>
    ))}
  </group>
);

/** Mode 1: Fare Siphon — $193.5B Gross Bookings splits 73.1% to earners while siphoning $12.5B-$13.7B into Captive Vault. */
const FareSiphonScene: React.FC<{ localFrame: number; fps: number }> = ({ localFrame, fps }) => {
  const grow = spring({ frame: localFrame, fps, config: { damping: 16, stiffness: 115 } });
  const vaultH = 1.4 + grow * 1.95; // climbs to 3.35

  const texGate = useMemo(() => makePlaqueTexture("GROSS BOOKINGS", "$193.5B", "#18181B", "#FFFFFF", "#D7261E"), []);
  const texEarners = useMemo(() => makePlaqueTexture("73.1% EARNERS", "$141.4B", "#FDFDFB", "#111111", "#111111"), []);
  const texVault = useMemo(() => makePlaqueTexture("CAPTIVE VAULT", "$12.5B", "#D7261E", "#FFFFFF", "#FFFFFF"), []);

  useEffect(() => {
    return () => {
      texGate.dispose();
      texEarners.dispose();
      texVault.dispose();
    };
  }, [texGate, texEarners, texVault]);

  return (
    <group>
      {/* Left: Asset-Light Dispatch Plinth + Driver-Owned Sedan (Uber PP&E only 3.1%) */}
      <group position={[-4.1, 0, 0.55]}>
        <mesh position={[0, 0.65, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.1, 1.3, 2.2]} />
          <meshStandardMaterial color="#F2EFE8" roughness={0.48} />
          <Edges color="#111111" threshold={15} />
        </mesh>
        <ExecutiveSedanSculpture position={[0, 1.3, 0.1]} />
        <mesh position={[0, 2.95, -0.35]} castShadow>
          <boxGeometry args={[2.1, 0.92, 0.18]} />
          <meshStandardMaterial color="#FFFFFF" map={texGate} roughness={0.42} />
          <Edges color="#111111" threshold={15} />
        </mesh>
      </group>

      {/* Center-Back: 73.1% Pass-Through Pedestal ($141.4B to Drivers & Merchants) */}
      <group position={[-1.25, 0, -3.15]}>
        <mesh position={[0, 1.35, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.55, 2.7, 1.85]} />
          <meshStandardMaterial color="#E5E1D7" roughness={0.5} />
          <Edges color="#111111" threshold={15} />
        </mesh>
        <mesh position={[0, 3.28, 0.25]} castShadow>
          <boxGeometry args={[2.1, 0.9, 0.18]} />
          <meshStandardMaterial color="#FFFFFF" map={texEarners} roughness={0.42} />
          <Edges color="#111111" threshold={15} />
        </mesh>
      </group>

      {/* Right: Monumental Captive Insurance Reserve Vault ($12.46B -> $13.71B + $11.42B Restricted Bonds) */}
      <group position={[3.85, 0, 0.55]}>
        {/* Brushed Steel Outer Safe Housing */}
        <mesh position={[0, vaultH / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.95, vaultH, 2.45]} />
          <meshStandardMaterial color="#EAECF0" metalness={0.18} roughness={0.38} />
          <Edges color="#111111" threshold={15} />
        </mesh>
        {/* Signal Red Reserve Core Pillar emerging on top */}
        <mesh position={[-0.55, vaultH + 0.36, -0.15]} castShadow>
          <boxGeometry args={[1.35, 0.72, 1.55]} />
          <meshStandardMaterial color="#D7261E" roughness={0.38} />
          <Edges color="#111111" threshold={15} />
        </mesh>
        {/* Restricted Bond Yield Stack beside core */}
        <mesh position={[0.72, vaultH + 0.26, -0.15]} castShadow>
          <boxGeometry args={[1.05, 0.52, 1.55]} />
          <meshStandardMaterial color="#18181B" roughness={0.4} />
          <Edges color="#FDFDFB" threshold={15} />
        </mesh>
        <VaultWheel3D position={[0, Math.max(1.1, vaultH * 0.52), 1.26]} angle={localFrame * 0.035} />
        <mesh position={[0, vaultH + 1.26, -0.15]} castShadow>
          <boxGeometry args={[2.15, 0.94, 0.18]} />
          <meshStandardMaterial color="#FFFFFF" map={texVault} roughness={0.42} />
          <Edges color="#111111" threshold={15} />
        </mesh>
      </group>

      {/* Signal Red Siphon Conduit Beam along floor */}
      <mesh position={[-0.15, 0.22, 0.65]} castShadow receiveShadow>
        <boxGeometry args={[5.0, 0.22, 0.38]} />
        <meshStandardMaterial color="#D7261E" roughness={0.4} />
        <Edges color="#111111" threshold={15} />
      </mesh>

      {/* Coin Stream A: 73.1% Pass-Through to Drivers & Merchants (raised apex clears pedestal cleanly) */}
      <GoldCoinStream
        from={[-2.9, 2.05, 0.1]}
        ctrl={[-2.05, 4.45, -1.45]}
        to={[-1.25, 3.05, -2.15]}
        frame={localFrame}
        count={6}
        speed={0.017}
      />

      {/* Coin Stream B: Commercial Auto Insurance Siphon into Captive Vault */}
      <GoldCoinStream
        from={[-2.6, 1.75, 0.7]}
        ctrl={[0.55, 3.45, 1.25]}
        to={[3.35, vaultH + 0.35, 0.65]}
        frame={localFrame}
        count={7}
        speed={0.014}
      />
    </group>
  );
};

/** Mode 2: Cash Flywheel — $10.10B OCF minus tiny $0.34B CapEx = $9.76B FCF -> $10.80B Buybacks. */
const CashFlywheelScene: React.FC<{ localFrame: number; fps: number }> = ({ localFrame, fps }) => {
  const grow = spring({ frame: localFrame, fps, config: { damping: 16, stiffness: 115 } });
  const ocfH = 1.6 + grow * 1.65; // 3.25
  const fcfH = 1.5 + grow * 1.68; // 3.18
  const buybackH = 1.4 + grow * 1.95; // 3.35

  const texOcf = useMemo(() => makePlaqueTexture("OPERATING CASH", "$10.10B", "#18181B", "#FFFFFF", "#FFFFFF"), []);
  const texCapex = useMemo(() => makePlaqueTexture("TINY CAPEX", "$0.34B", "#FDFDFB", "#D7261E", "#D7261E"), []);
  const texBuyback = useMemo(() => makePlaqueTexture("FCF -> BUYBACKS", "$10.80B", "#D7261E", "#FFFFFF", "#FFFFFF"), []);

  useEffect(() => {
    return () => {
      texOcf.dispose();
      texCapex.dispose();
      texBuyback.dispose();
    };
  }, [texOcf, texCapex, texBuyback]);

  return (
    <group>
      {/* Left: $10.10B Operating Cash Flow Tower */}
      <group position={[-4.15, 0, 0.4]}>
        <mesh position={[0, ocfH / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.55, ocfH, 2.2]} />
          <meshStandardMaterial color="#EAE6DC" roughness={0.46} />
          <Edges color="#111111" threshold={15} />
        </mesh>
        <mesh position={[0, ocfH + 0.62, 0]} castShadow>
          <boxGeometry args={[2.1, 0.92, 0.18]} />
          <meshStandardMaterial color="#FFFFFF" map={texOcf} roughness={0.42} />
          <Edges color="#111111" threshold={15} />
        </mesh>
      </group>

      {/* Center Front: Microscopic $0.34B CapEx Block (3.3% of OCF — Zero Passenger Cars Owned!) */}
      <group position={[-0.45, 0, 1.05]}>
        <mesh position={[0, 0.24, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.95, 0.48, 1.65]} />
          <meshStandardMaterial color="#FDFDFB" roughness={0.48} />
          <Edges color="#D7261E" threshold={15} />
        </mesh>
        <mesh position={[0, 1.05, 0]} castShadow>
          <boxGeometry args={[1.85, 0.84, 0.16]} />
          <meshStandardMaterial color="#FFFFFF" map={texCapex} roughness={0.42} />
          <Edges color="#111111" threshold={15} />
        </mesh>
      </group>

      {/* Right Twin Towers: $9.76B Free Cash Flow + $10.80B Share Buybacks (21M) */}
      <group position={[3.65, 0, 0.35]}>
        <mesh position={[-0.85, fcfH / 2, -0.35]} castShadow receiveShadow>
          <boxGeometry args={[1.65, fcfH, 1.85]} />
          <meshStandardMaterial color="#F3F0E8" roughness={0.46} />
          <Edges color="#111111" threshold={15} />
        </mesh>
        <mesh position={[0.92, buybackH / 2, 0.35]} castShadow receiveShadow>
          <boxGeometry args={[1.75, buybackH, 1.95]} />
          <meshStandardMaterial color="#D7261E" roughness={0.38} />
          <Edges color="#111111" threshold={15} />
        </mesh>
        <mesh position={[0.15, buybackH + 0.66, 0.1]} castShadow>
          <boxGeometry args={[2.25, 0.94, 0.18]} />
          <meshStandardMaterial color="#FFFFFF" map={texBuyback} roughness={0.42} />
          <Edges color="#111111" threshold={15} />
        </mesh>
      </group>

      {/* Elevated Cash Conversion Bridge */}
      <mesh position={[-0.35, 2.05, -0.35]} castShadow>
        <boxGeometry args={[5.4, 0.2, 0.42]} />
        <meshStandardMaterial color="#18181B" roughness={0.42} />
        <Edges color="#FDFDFB" threshold={15} />
      </mesh>

      {/* 96.7% Free Cash Flow Coin Stream */}
      <GoldCoinStream
        from={[-3.0, ocfH + 0.05, 0.2]}
        ctrl={[0.25, 3.95, 0.35]}
        to={[2.95, buybackH + 0.05, 0.35]}
        frame={localFrame}
        count={8}
        speed={0.016}
      />
    </group>
  );
};

export const UberFloatDiorama: React.FC<UberFloatDioramaProps> = ({
  width = 1920,
  height = 1080,
  mode = "fare_siphon",
  title =
    mode === "cash_flywheel"
      ? "UBER'S 96.7% FREE CASH FLOW CONVERSION ENGINE"
      : "INSIDE UBER'S ASSET-LIGHT CAPTIVE FLOAT MACHINE",
  subtitle =
    mode === "cash_flywheel"
      ? "SEC FORM 10-K FY2025 & Q3 2026 10-Q · $10.10B OCF − $0.34B CAPEX = $9.76B FCF"
      : "SEC FORM 10-K SCHEDULE II · 0 CARS OWNED · $12.46B → $13.71B INSURANCE VAULT",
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
  const target = mode === "cash_flywheel" ? TARGET_FLYWHEEL : TARGET_SIPHON;
  const yaw = interpolate(localFrame, [0, sweepDurationFrames], [-0.11, 0.12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const calloutPins = useMemo(() => {
    if (!showCallouts || isCompact) return [];
    if (mode === "cash_flywheel") {
      return [
        {
          pt: [-5.2, 4.32, 0.4] as [number, number, number],
          label: "FY25 OPERATING CASH",
          value: "$10.10B INFLOW",
          accent: false,
          lineRed: false,
          dx: -330,
          dy: -85,
        },
        {
          pt: [-0.45, 0.62, 1.15] as [number, number, number],
          label: "ZERO-CAR CAPEX",
          value: "$336M (3.3% OCF)",
          accent: false,
          lineRed: true,
          dx: -140,
          dy: 85,
        },
        {
          pt: [4.92, 4.46, 0.45] as [number, number, number],
          label: "96.7% FCF -> BUYBACKS",
          value: "$9.76B FCF · $10.8B",
          accent: true,
          lineRed: true,
          dx: 90,
          dy: -85,
        },
      ];
    }
    return [
      {
        pt: [-5.15, 3.36, 0.2] as [number, number, number],
        label: "ASSET-LIGHT GATE",
        value: "3.1% PP&E · 0 CARS",
        accent: false,
        lineRed: false,
        dx: -335,
        dy: -85,
      },
      {
        pt: [-1.25, 3.74, -2.9] as [number, number, number],
        label: "PASS-THROUGH",
        value: "73.1% TO EARNERS",
        accent: false,
        lineRed: false,
        dx: -135,
        dy: -125,
      },
      {
        pt: [4.92, 5.02, 0.4] as [number, number, number],
        label: "CAPTIVE FLOAT VAULT",
        value: "$13.71B · $11.4B BONDS",
        accent: true,
        lineRed: true,
        dx: 90,
        dy: -80,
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
    mode === "cash_flywheel"
      ? [
          { tag: "FY25 CAPEX", val: "$336M ONLY", accent: false },
          { tag: "FREE CASH FLOW", val: "$9.76B (97%)", accent: true },
        ]
      : [
          { tag: "PP&E SHARE", val: "3.1% ASSETS", accent: false },
          { tag: "CAPTIVE VAULT", val: "$13.71B FLOAT", accent: true },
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

        {/* Seamless Transparent Shadow Catcher Floor — ZERO horizon seam on 16:9 or 9:16! */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.51, 0]} receiveShadow>
          <planeGeometry args={[500, 500]} />
          <shadowMaterial transparent opacity={0.14} />
        </mesh>

        <group position={GROUP_OFFSET} rotation={[0, yaw, 0]}>
          {mode === "cash_flywheel" ? (
            <CashFlywheelScene localFrame={localFrame} fps={fps} />
          ) : (
            <FareSiphonScene localFrame={localFrame} fps={fps} />
          )}
        </group>
      </ThreeCanvas>

      {/* Safe-Margined Header Banner (top >= 100 on 16:9; x=[76..884] strictly inside SAFE_9X16 on 9:16) */}
      <div
        style={{
          position: "absolute",
          left: isCompact ? 76 : 88,
          top: isCompact ? 340 : 100,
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
            fontSize: isCompact ? 28 : 34,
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
            fontSize: isCompact ? 11.5 : 13,
            fontWeight: 800,
            color: NBE_COLORS.red,
            letterSpacing: 1.3,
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
            top: 454,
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

      {/* Projected 3D -> 2D Callout Pins (flush border attachment, zero overshoot) */}
      {projected.length > 0 && (
        <svg
          width={width}
          height={height}
          style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 18 }}
        >
          {projected.map((p) => {
            const bx = Math.max(88, Math.min(width - CARD_W - 88, p.x + p.dx));
            const by = Math.max(196, Math.min(height - 135, p.y + p.dy));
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
        const by = Math.max(196, Math.min(height - 135, p.y + p.dy));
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
