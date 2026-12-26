import React, { useEffect, useMemo } from "react";
import { Edges } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";

export type PositionalCoastDioramaMode = "scarcity_funnel" | "dividend_recycle";

export interface PositionalCoastDioramaProps {
  width?: number;
  height?: number;
  mode?: PositionalCoastDioramaMode;
  title?: string;
  subtitle?: string;
  startFrame?: number;
  sweepDurationFrames?: number;
  zoomScale?: number;
  showCallouts?: boolean;
}

const TARGET_FUNNEL: [number, number, number] = [0.0, 2.2, 0.0];
const TARGET_DIVIDEND: [number, number, number] = [0.0, 2.25, 0.0];
const GROUP_OFFSET: [number, number, number] = [0, -0.5, 0];
const CARD_W = 296;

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

function computeCamera(localFrame: number, totalFrames: number, mode: PositionalCoastDioramaMode) {
  const t = Math.max(0, Math.min(1, localFrame / Math.max(1, totalFrames)));
  const s1 = Easing.out(Easing.cubic)(Math.min(1, t / 0.45));
  const s2 = Easing.inOut(Easing.sin)(Math.max(0, (t - 0.45) / 0.55));
  if (mode === "dividend_recycle") {
    return {
      pos: [
        interpolate(s1, [0, 1], [13.6, 12.2]) + interpolate(s2, [0, 1], [0, -0.85]),
        interpolate(s1, [0, 1], [9.4, 8.6]) + interpolate(s2, [0, 1], [0, -0.35]),
        interpolate(s1, [0, 1], [16.4, 15.0]) + interpolate(s2, [0, 1], [0, -0.75]),
      ] as [number, number, number],
      zoom: interpolate(s1, [0, 1], [69, 75]) + interpolate(s2, [0, 1], [0, 3]),
    };
  }
  return {
    pos: [
      interpolate(s1, [0, 1], [13.4, 12.1]) + interpolate(s2, [0, 1], [0, -0.85]),
      interpolate(s1, [0, 1], [9.3, 8.5]) + interpolate(s2, [0, 1], [0, -0.35]),
      interpolate(s1, [0, 1], [16.2, 14.9]) + interpolate(s2, [0, 1], [0, -0.75]),
    ] as [number, number, number],
    zoom: interpolate(s1, [0, 1], [70, 76]) + interpolate(s2, [0, 1], [0, 3]),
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
    const mainPx = mainText.length >= 9 ? 58 : mainText.length >= 7 ? 68 : 78;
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
            <cylinderGeometry args={[0.24, 0.24, 0.08, 18]} />
            <meshStandardMaterial color="#FFD43B" emissive="#E0A800" emissiveIntensity={0.32} metalness={0.5} roughness={0.28} />
          </mesh>
        );
      })}
    </group>
  );
};

/** Sunlit Architectural Malibu Beach Villa on Sand + Turquoise Surf Plinth. */
const MalibuBeachVilla3D: React.FC<{
  position: [number, number, number];
  scaleH: number;
}> = ({ position, scaleH }) => (
  <group position={position}>
    {/* Golden Sand Plinth */}
    <mesh position={[-0.25, 0.2, 0]} castShadow receiveShadow>
      <boxGeometry args={[2.55, 0.4, 2.35]} />
      <meshStandardMaterial color="#EFE3C8" roughness={0.55} />
      <Edges color="#111111" threshold={15} />
    </mesh>
    {/* Pacific Turquoise Surf Strip */}
    <mesh position={[1.18, 0.16, 0]} castShadow receiveShadow>
      <boxGeometry args={[0.82, 0.32, 2.35]} />
      <meshStandardMaterial color="#A9DCE8" roughness={0.28} />
      <Edges color="#111111" threshold={15} />
    </mesh>
    {/* Cedar Stilts & Sunlit Deck */}
    <mesh position={[-0.22, 0.56, 0]} castShadow receiveShadow>
      <boxGeometry args={[2.25, 0.22, 1.95]} />
      <meshStandardMaterial color="#D8C09B" roughness={0.42} />
      <Edges color="#111111" threshold={15} />
    </mesh>
    {/* Crisp White Modernist Villa Pavilion */}
    <mesh position={[-0.42, 0.67 + (1.35 * scaleH) / 2, 0]} castShadow receiveShadow>
      <boxGeometry args={[1.65, 1.35 * scaleH, 1.58]} />
      <meshStandardMaterial color="#FDFDFB" roughness={0.32} />
      <Edges color="#111111" threshold={15} />
    </mesh>
    {/* Ocean-Facing Panoramic Glass Window */}
    <mesh position={[0.42, 0.68 + 0.68 * scaleH, 0]}>
      <boxGeometry args={[0.06, 0.92 * scaleH, 1.28]} />
      <meshStandardMaterial color="#7EC4D8" roughness={0.18} />
      <Edges color="#111111" threshold={15} />
    </mesh>
    {/* Cantilevered Charcoal Roof Slab */}
    <mesh position={[-0.28, 0.67 + 1.35 * scaleH + 0.1, 0]} castShadow>
      <boxGeometry args={[2.05, 0.18, 1.82]} />
      <meshStandardMaterial color="#23262D" roughness={0.38} />
      <Edges color="#111111" threshold={15} />
    </mesh>
  </group>
);

const ScarcityFunnelScene: React.FC<{ localFrame: number; fps: number }> = ({ localFrame, fps }) => {
  const grow = spring({ frame: localFrame, fps, config: { damping: 16, stiffness: 115 } });
  const facH = 1.2 + grow * 0.95; // 2.15
  const gateH = 1.3 + grow * 1.15; // 2.45
  const villaScale = 0.65 + grow * 0.35;
  const armSwing = Math.sin(localFrame * 0.07) * 0.25;

  const texFactory = useMemo(() => makePlaqueTexture("ROBOT FACTORY", "$0.00 COST", "#1F3A60", "#FFFFFF", "#FFFFFF"), []);
  const texQueue = useMemo(() => makePlaqueTexture("WAITLIST GATE", "21.0 YRS", "#D7261E", "#FFFFFF", "#FFFFFF"), []);
  const texVilla = useMemo(() => makePlaqueTexture("BEACHFRONT LOT", "1 IN 3,000", "#18181B", "#FFFFFF", "#D7261E"), []);

  useEffect(
    () => () => {
      texFactory.dispose();
      texQueue.dispose();
      texVilla.dispose();
    },
    [texFactory, texQueue, texVilla],
  );

  return (
    <group>
      {/* Left: Automated $0 Marginal-Cost Abundance Factory */}
      <group position={[-4.25, 0, 0.65]}>
        <mesh position={[0, facH / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.55, facH, 2.05]} />
          <meshStandardMaterial color="#F2F1EC" roughness={0.42} />
          <Edges color="#111111" threshold={15} />
        </mesh>
        <mesh position={[0, facH + 0.12, 0]} castShadow>
          <boxGeometry args={[2.72, 0.22, 2.2]} />
          <meshStandardMaterial color="#1F3A60" roughness={0.38} />
          <Edges color="#111111" threshold={15} />
        </mesh>
        {/* Robotic Assembly Arm on Roof */}
        <group position={[0.45, facH + 0.24, 0.35]} rotation={[0, armSwing, 0]}>
          <mesh position={[0, 0.32, 0]} castShadow>
            <cylinderGeometry args={[0.16, 0.22, 0.64, 16]} />
            <meshStandardMaterial color="#23262D" roughness={0.36} />
            <Edges color="#111111" threshold={15} />
          </mesh>
          <mesh position={[0.28, 0.62, 0]} rotation={[0, 0, -0.45]} castShadow>
            <boxGeometry args={[0.72, 0.16, 0.16]} />
            <meshStandardMaterial color="#D7261E" roughness={0.32} />
            <Edges color="#111111" threshold={15} />
          </mesh>
        </group>
        {/* Elevated Plaque Post */}
        <mesh position={[-0.2, facH + 0.85, -0.35]} castShadow>
          <boxGeometry args={[0.2, 1.15, 0.2]} />
          <meshStandardMaterial color="#18181B" roughness={0.42} />
        </mesh>
        <mesh position={[-0.2, facH + 1.82, -0.35]} castShadow>
          <boxGeometry args={[2.3, 0.94, 0.18]} />
          <meshStandardMaterial color="#FFFFFF" map={texFactory} roughness={0.4} />
          <Edges color="#111111" threshold={15} />
        </mesh>
      </group>

      {/* Center: Positional Bottleneck Funnel & Queue Gate (#999 / 21-Yr Wait) */}
      <group position={[-0.35, 0, -0.55]}>
        {/* Funnel Base Platform */}
        <mesh position={[0, 0.18, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.75, 0.36, 2.25]} />
          <meshStandardMaterial color="#EAE6DC" roughness={0.48} />
          <Edges color="#111111" threshold={15} />
        </mesh>
        {/* Twin Queue Gate Pillars */}
        <mesh position={[-0.82, 0.36 + gateH / 2, 0.2]} castShadow>
          <boxGeometry args={[0.38, gateH, 0.38]} />
          <meshStandardMaterial color="#23262D" roughness={0.38} />
          <Edges color="#111111" threshold={15} />
        </mesh>
        <mesh position={[0.82, 0.36 + gateH / 2, 0.2]} castShadow>
          <boxGeometry args={[0.38, gateH, 0.38]} />
          <meshStandardMaterial color="#23262D" roughness={0.38} />
          <Edges color="#111111" threshold={15} />
        </mesh>
        {/* Signal Red Velvet Barrier Beam */}
        <mesh position={[0, 0.36 + gateH * 0.48, 0.2]} castShadow>
          <boxGeometry args={[1.64, 0.28, 0.22]} />
          <meshStandardMaterial color="#D7261E" roughness={0.3} />
          <Edges color="#FFFFFF" threshold={15} />
        </mesh>
        {/* Top Arch Crossbar */}
        <mesh position={[0, 0.36 + gateH + 0.14, 0.2]} castShadow>
          <boxGeometry args={[2.18, 0.28, 0.46]} />
          <meshStandardMaterial color="#D7261E" roughness={0.3} />
          <Edges color="#111111" threshold={15} />
        </mesh>
        {/* Elevated Plaque Post */}
        <mesh position={[0, 0.36 + gateH + 0.78, -0.15]} castShadow>
          <boxGeometry args={[0.2, 1.0, 0.2]} />
          <meshStandardMaterial color="#18181B" roughness={0.42} />
        </mesh>
        <mesh position={[0, 0.36 + gateH + 1.66, -0.15]} castShadow>
          <boxGeometry args={[2.3, 0.94, 0.18]} />
          <meshStandardMaterial color="#FFFFFF" map={texQueue} roughness={0.4} />
          <Edges color="#111111" threshold={15} />
        </mesh>
      </group>

      {/* Floor Flow Conduits */}
      <mesh position={[-2.3, 0.08, 0.05]} rotation={[0, 0.26, 0]} receiveShadow>
        <boxGeometry args={[2.1, 0.14, 0.44]} />
        <meshStandardMaterial color="#1F3A60" roughness={0.45} />
        <Edges color="#111111" threshold={15} />
      </mesh>
      <mesh position={[1.75, 0.08, -0.05]} rotation={[0, -0.24, 0]} receiveShadow>
        <boxGeometry args={[2.1, 0.14, 0.26]} />
        <meshStandardMaterial color="#D7261E" roughness={0.38} />
        <Edges color="#111111" threshold={15} />
      </mesh>

      {/* Right: Fixed Malibu Oceanfront Villa */}
      <group position={[3.85, 0, 0.55]}>
        <MalibuBeachVilla3D position={[0, 0, 0]} scaleH={villaScale} />
        <mesh position={[-0.35, 2.25 + 0.55, -0.35]} castShadow>
          <boxGeometry args={[0.2, 1.1, 0.2]} />
          <meshStandardMaterial color="#18181B" roughness={0.42} />
        </mesh>
        <mesh position={[-0.35, 2.25 + 1.48, -0.35]} castShadow>
          <boxGeometry args={[2.35, 0.94, 0.18]} />
          <meshStandardMaterial color="#FFFFFF" map={texVilla} roughness={0.4} />
          <Edges color="#111111" threshold={15} />
        </mesh>
      </group>
    </group>
  );
};

const DividendRecycleScene: React.FC<{ localFrame: number; fps: number }> = ({ localFrame, fps }) => {
  const grow = spring({ frame: localFrame, fps, config: { damping: 16, stiffness: 115 } });
  const vaultH = 1.6 + grow * 1.45; // 3.05
  const homeH = 0.95 + grow * 0.45; // 1.40

  const texLease = useMemo(() => makePlaqueTexture("VICKREY LEASE", "100% LAND RENT", "#D7261E", "#FFFFFF", "#FFFFFF"), []);
  const texCommons = useMemo(() => makePlaqueTexture("COMMONS FUND", "EQUAL DIVIDEND", "#18181B", "#FFFFFF", "#D7261E"), []);
  const texCitizens = useMemo(() => makePlaqueTexture("2,999 FAMILIES", "PAID DIRECTLY", "#1F3A60", "#FFFFFF", "#FFFFFF"), []);

  useEffect(
    () => () => {
      texLease.dispose();
      texCommons.dispose();
      texCitizens.dispose();
    },
    [texLease, texCommons, texCitizens],
  );

  return (
    <group>
      {/* Right: Auctioned Malibu Oceanfront Lease Villa */}
      <group position={[3.85, 0, 0.55]}>
        <MalibuBeachVilla3D position={[0, 0, 0]} scaleH={0.7 + grow * 0.3} />
        <mesh position={[-0.35, 2.85, -0.35]} castShadow>
          <boxGeometry args={[0.2, 1.15, 0.2]} />
          <meshStandardMaterial color="#18181B" roughness={0.42} />
        </mesh>
        <mesh position={[-0.35, 3.82, -0.35]} castShadow>
          <boxGeometry args={[2.4, 0.94, 0.18]} />
          <meshStandardMaterial color="#FFFFFF" map={texLease} roughness={0.4} />
          <Edges color="#111111" threshold={15} />
        </mesh>
      </group>

      {/* Center-Back: Georgist Commons Dividend Vault */}
      <group position={[-0.25, 0, -1.75]}>
        <mesh position={[0, vaultH / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.55, vaultH, 2.05]} />
          <meshStandardMaterial color="#20232A" roughness={0.4} />
          <Edges color="#111111" threshold={15} />
        </mesh>
        <mesh position={[0, vaultH * 0.52, 1.05]} castShadow>
          <boxGeometry args={[1.75, 0.85, 0.08]} />
          <meshStandardMaterial color="#D7261E" roughness={0.3} />
          <Edges color="#FFFFFF" threshold={15} />
        </mesh>
        {/* High Pedestal Post well above GoldCoinStream arcs */}
        <mesh position={[0, vaultH + 0.65, -0.25]} castShadow>
          <boxGeometry args={[0.2, 1.3, 0.2]} />
          <meshStandardMaterial color="#18181B" roughness={0.42} />
        </mesh>
        <mesh position={[0, vaultH + 1.68, -0.25]} castShadow>
          <boxGeometry args={[2.4, 0.94, 0.18]} />
          <meshStandardMaterial color="#FFFFFF" map={texCommons} roughness={0.4} />
          <Edges color="#111111" threshold={15} />
        </mesh>
      </group>

      {/* Left: Citizen Dividend Homes Cluster (2,999 Inland Households Paid Back) */}
      <group position={[-4.2, 0, 0.7]}>
        <mesh position={[0, 0.16, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.85, 0.32, 2.45]} />
          <meshStandardMaterial color="#EAE6DC" roughness={0.48} />
          <Edges color="#111111" threshold={15} />
        </mesh>
        {([-0.75, 0.75] as const).map((ox, idx) => (
          <group key={idx} position={[ox, 0.32, idx === 0 ? -0.35 : 0.4]}>
            <mesh position={[0, homeH / 2, 0]} castShadow receiveShadow>
              <boxGeometry args={[1.08, homeH, 1.08]} />
              <meshStandardMaterial color="#FDFDFB" roughness={0.34} />
              <Edges color="#111111" threshold={15} />
            </mesh>
            <mesh position={[0, homeH + 0.14, 0]} castShadow>
              <boxGeometry args={[1.22, 0.24, 1.22]} />
              <meshStandardMaterial color="#1F3A60" roughness={0.38} />
              <Edges color="#111111" threshold={15} />
            </mesh>
          </group>
        ))}
        <mesh position={[0, 0.32 + homeH + 0.85, -0.55]} castShadow>
          <boxGeometry args={[0.2, 1.25, 0.2]} />
          <meshStandardMaterial color="#18181B" roughness={0.42} />
        </mesh>
        <mesh position={[0, 0.32 + homeH + 1.85, -0.55]} castShadow>
          <boxGeometry args={[2.4, 0.94, 0.18]} />
          <meshStandardMaterial color="#FFFFFF" map={texCitizens} roughness={0.4} />
          <Edges color="#111111" threshold={15} />
        </mesh>
      </group>

      {/* Studio Gold Coin Arcs: Beach Lease -> Commons Vault -> Citizen Homes */}
      <GoldCoinStream
        from={[3.2, 1.75, 0.35]}
        ctrl={[1.65, 3.35, -0.7]}
        to={[0.55, 2.05, -1.45]}
        frame={localFrame}
        count={6}
        speed={0.017}
      />
      <GoldCoinStream
        from={[-0.95, 2.0, -1.35]}
        ctrl={[-2.35, 3.25, -0.45]}
        to={[-3.65, 1.65, 0.35]}
        frame={localFrame + 14}
        count={6}
        speed={0.017}
      />
      <GoldCoinStream
        from={[-0.85, 1.75, -1.15]}
        ctrl={[-2.25, 2.75, 0.1]}
        to={[-3.45, 1.55, 1.05]}
        frame={localFrame + 29}
        count={5}
        speed={0.016}
      />
    </group>
  );
};

export const PositionalCoastDiorama: React.FC<PositionalCoastDioramaProps> = ({
  width = 1920,
  height = 1080,
  mode = "scarcity_funnel",
  title,
  subtitle,
  startFrame = 0,
  sweepDurationFrames = 260,
  zoomScale,
  showCallouts = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - startFrame);
  const isCompact = width < 1200;

  const target = mode === "dividend_recycle" ? TARGET_DIVIDEND : TARGET_FUNNEL;
  const cam = computeCamera(localFrame, sweepDurationFrames, mode);
  const effZoom = cam.zoom * (zoomScale ?? (isCompact ? 0.6 : 1.0));
  const yaw = interpolate(localFrame, [0, Math.max(1, sweepDurationFrames)], [-0.07, 0.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const resolvedTitle =
    title ??
    (mode === "dividend_recycle"
      ? "GEORGIST LEASE AUCTION & EQUAL CITIZEN DIVIDEND LOOP"
      : "ZERO-COST FACTORY ABUNDANCE vs. FIXED COASTAL BOTTLENECK");
  const resolvedSub =
    subtitle ??
    (mode === "dividend_recycle"
      ? "GEORGE (1879) · VICKREY (1961) · SINGAPORE 90% STATE LAND · ALASKA $91.9B FUND"
      : "134M U.S. HOUSEHOLDS · 45,000 SANDY OCEANFRONT LOTS · 21.0-YR STOCKHOLM QUEUE");

  const compactBadges =
    mode === "dividend_recycle"
      ? [
          { tag: "VICKREY LEASE", val: "100% RENT", accent: true },
          { tag: "2,999 FAMILIES", val: "PAID BACK", accent: false },
        ]
      : [
          { tag: "ROBOT GOODS", val: "$0.00 MC", accent: false },
          { tag: "BEACHFRONT", val: "1 IN 3,000", accent: true },
        ];

  const rawAnchors = useMemo(() => {
    if (!showCallouts || isCompact) return [];
    if (mode === "dividend_recycle") {
      return [
        {
          pt: [-5.1, 2.0, 0.7] as [number, number, number],
          dx: -336,
          dy: -42,
          label: "CITIZEN COMMONS DIVIDEND",
          value: "2,999 PAID BACK",
          accent: false,
          lineRed: false,
        },
        {
          pt: [-0.25, 5.22, -2.0] as [number, number, number],
          dx: -148,
          dy: -84,
          label: "ALASKA / SINGAPORE PROOF",
          value: "$91.9B · 90% LAND",
          accent: false,
          lineRed: true,
        },
        {
          pt: [4.55, 2.22, 0.55] as [number, number, number],
          dx: 56,
          dy: -36,
          label: "OPEN VICKREY LEASE BID",
          value: "100% RECYCLED",
          accent: true,
          lineRed: true,
        },
      ];
    }
    return [
      {
        pt: [-5.55, 2.32, 0.65] as [number, number, number],
        dx: -336,
        dy: -42,
        label: "ELASTIC FACTORY GOODS",
        value: "$0.00 MARGINAL",
        accent: false,
        lineRed: false,
      },
      {
        pt: [-0.35, 4.96, -0.7] as [number, number, number],
        dx: -148,
        dy: -84,
        label: "STOCKHOLM INNERSTADEN",
        value: "21.0 YR QUEUE",
        accent: true,
        lineRed: true,
      },
      {
        pt: [4.55, 2.22, 0.55] as [number, number, number],
        dx: 56,
        dy: -36,
        label: "NOAA / CENSUS SHORELINE",
        value: "45K LOTS (0.034%)",
        accent: false,
        lineRed: true,
      },
    ];
  }, [showCallouts, isCompact, mode]);

  const projected = rawAnchors.map((a) => {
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
          {mode === "dividend_recycle" ? (
            <DividendRecycleScene localFrame={localFrame} fps={fps} />
          ) : (
            <ScarcityFunnelScene localFrame={localFrame} fps={fps} />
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
