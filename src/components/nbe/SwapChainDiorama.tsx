import React, { useEffect, useMemo } from "react";
import { Edges } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { NBE_COLORS, NBE_FONTS } from "../../design/tokens";
import { DioramaEditorialLayer, type DioramaEditorialLayerProps } from "./DioramaEditorialLayer";

export type SwapChainDioramaMode = "deadlock" | "domino_chain";

export interface SwapChainDioramaProps {
  width?: number;
  height?: number;
  mode?: SwapChainDioramaMode;
  title?: string;
  subtitle?: string;
  leftPlaqueTop?: string;
  leftPlaqueMain?: string;
  rightPlaqueTop?: string;
  rightPlaqueMain?: string;
  startFrame?: number;
  sweepDurationFrames?: number;
  zoomScale?: number;
  showCallouts?: boolean;
  showLedgerGrid?: boolean;
  editorialLayer?: Omit<DioramaEditorialLayerProps, "width" | "height" | "localFrame">;
}

const TARGET_DEADLOCK: [number, number, number] = [0.0, 2.05, 0.0];
const TARGET_CHAIN: [number, number, number] = [0.0, 2.15, 0.0];
const GROUP_OFFSET: [number, number, number] = [0, -0.45, 0];
const CARD_W = 298;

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

function computeCamera(localFrame: number, totalFrames: number, mode: SwapChainDioramaMode) {
  const t = Math.max(0, Math.min(1, localFrame / Math.max(1, totalFrames)));
  const s1 = Easing.out(Easing.cubic)(Math.min(1, t / 0.35));
  const s2 = Easing.inOut(Easing.sin)(Math.max(0, Math.min(1, (t - 0.35) / 0.35)));
  const s3 = Easing.inOut(Easing.cubic)(Math.max(0, (t - 0.70) / 0.30));
  if (mode === "domino_chain") {
    return {
      pos: [
        interpolate(s1, [0, 1], [13.8, 11.4]) + interpolate(s2, [0, 1], [0, -1.6]) + interpolate(s3, [0, 1], [0, 0.8]),
        interpolate(s1, [0, 1], [9.6, 8.2]) + interpolate(s2, [0, 1], [0, -0.55]) + interpolate(s3, [0, 1], [0, 0.35]),
        interpolate(s1, [0, 1], [16.8, 14.5]) + interpolate(s2, [0, 1], [0, -1.1]) + interpolate(s3, [0, 1], [0, 0.7]),
      ] as [number, number, number],
      zoom: interpolate(s1, [0, 1], [65, 74]) + interpolate(s2, [0, 1], [0, 4]) + interpolate(s3, [0, 1], [0, -2]),
    };
  }
  return {
    pos: [
      interpolate(s1, [0, 1], [13.6, 11.6]) + interpolate(s2, [0, 1], [0, -1.4]) + interpolate(s3, [0, 1], [0, 0.9]),
      interpolate(s1, [0, 1], [9.4, 8.1]) + interpolate(s2, [0, 1], [0, -0.5]) + interpolate(s3, [0, 1], [0, 0.4]),
      interpolate(s1, [0, 1], [16.5, 14.4]) + interpolate(s2, [0, 1], [0, -1.0]) + interpolate(s3, [0, 1], [0, 0.6]),
    ] as [number, number, number],
    zoom: interpolate(s1, [0, 1], [66, 75]) + interpolate(s2, [0, 1], [0, 4]) + interpolate(s3, [0, 1], [0, -3]),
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

/** Crisp white-and-crimson courier parcel cubes gliding along arcs between hospital hubs (zero gore). */
const CourierCubeStream: React.FC<{
  from: [number, number, number];
  ctrl: [number, number, number];
  to: [number, number, number];
  frame: number;
  count?: number;
  speed?: number;
}> = ({ from, ctrl, to, frame, count = 4, speed = 0.014 }) => {
  const items = useMemo(() => Array.from({ length: count }, (_, i) => i), [count]);
  return (
    <group>
      {items.map((i) => {
        const u = (frame * speed + i / count) % 1;
        const inv = 1 - u;
        const x = inv * inv * from[0] + 2 * inv * u * ctrl[0] + u * u * to[0];
        const y = inv * inv * from[1] + 2 * inv * u * ctrl[1] + u * u * to[1];
        const z = inv * inv * from[2] + 2 * inv * u * ctrl[2] + u * u * to[2];
        return (
          <group key={i} position={[x, y, z]} rotation={[0, frame * 0.04 + i, 0]}>
            <mesh castShadow>
              <boxGeometry args={[0.42, 0.3, 0.34]} />
              <meshStandardMaterial color="#FFFFFF" roughness={0.38} metalness={0.08} />
              <Edges color="#181A1F" />
            </mesh>
            <mesh position={[0, 0.16, 0]}>
              <boxGeometry args={[0.43, 0.05, 0.1]} />
              <meshStandardMaterial color="#D7261E" roughness={0.42} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};

/** Mid-beat 3D physics: attempted swap parcels launch from both households and physically rebound off the $0 barrier. */
const BlockedAttemptStream: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const cycle = 68;
  const f = Math.max(0, localFrame - 18) % cycle;
  const active = localFrame >= 18;
  if (!active) return null;

  // 0..24: approach wall, 24..34: impact recoil, 34..54: bounce back, 54..68: pause/reset
  const u =
    f < 24
      ? Easing.in(Easing.cubic)(f / 24)
      : f < 54
        ? 1 - Easing.out(Easing.cubic)((f - 24) / 30)
        : 0;
  const hitPulse = f >= 22 && f <= 38 ? Math.sin(((f - 22) / 16) * Math.PI) : 0;
  const arcY = 1.85 + Math.sin(u * Math.PI) * 0.72;
  const leftX = interpolate(u, [0, 1], [-2.75, -0.62]);
  const rightX = interpolate(u, [0, 1], [2.75, 0.62]);
  const tilt = (f >= 24 && f < 44 ? -0.32 : 0.14) * u;

  return (
    <group>
      {/* Left Pair A attempted parcel */}
      <group position={[leftX, arcY, 0.55]} rotation={[0, u * 0.4, -tilt]}>
        <mesh castShadow>
          <boxGeometry args={[0.52, 0.36, 0.42]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.36} metalness={0.08} />
          <Edges color="#181A1F" />
        </mesh>
        <mesh position={[0, 0.19, 0]}>
          <boxGeometry args={[0.54, 0.06, 0.12]} />
          <meshStandardMaterial color="#D7261E" roughness={0.4} />
        </mesh>
      </group>

      {/* Right Pair B attempted parcel */}
      <group position={[rightX, arcY, -0.05]} rotation={[0, -u * 0.4, tilt]}>
        <mesh castShadow>
          <boxGeometry args={[0.52, 0.36, 0.42]} />
          <meshStandardMaterial color="#252932" roughness={0.42} metalness={0.14} />
          <Edges color="#E8E6DF" />
        </mesh>
        <mesh position={[0, 0.19, 0]}>
          <boxGeometry args={[0.54, 0.06, 0.12]} />
          <meshStandardMaterial color="#D7261E" roughness={0.4} />
        </mesh>
      </group>

      {/* Crisp crimson impact shock-ring on the $0 barrier faces */}
      {hitPulse > 0.05 && (
        <>
          <mesh position={[-0.3, 1.95, 0.55]} rotation={[0, Math.PI / 2, 0]} scale={[0.55 + hitPulse * 0.85, 0.55 + hitPulse * 0.85, 1]}>
            <ringGeometry args={[0.28, 0.42, 24]} />
            <meshBasicMaterial color="#D7261E" transparent opacity={hitPulse * 0.85} side={THREE.DoubleSide} />
          </mesh>
          <mesh position={[0.3, 1.95, -0.05]} rotation={[0, Math.PI / 2, 0]} scale={[0.55 + hitPulse * 0.85, 0.55 + hitPulse * 0.85, 1]}>
            <ringGeometry args={[0.28, 0.42, 24]} />
            <meshBasicMaterial color="#D7261E" transparent opacity={hitPulse * 0.85} side={THREE.DoubleSide} />
          </mesh>
        </>
      )}
    </group>
  );
};

/** Mode 1: Incompatible Pairs Locked Behind a Rigid $0 Price-Ban Wall. */
const DeadlockScene: React.FC<{ localFrame: number; fps: number }> = ({ localFrame, fps }) => {
  const enter = spring({ frame: localFrame, fps, config: { damping: 16, stiffness: 120, mass: 0.9 } });
  const pulse = Math.sin(localFrame * 0.08) * 0.06;

  const leftPlaque = useMemo(
    () => makePlaqueTexture("FAMILY PAIR A", "TYPE A ✗ B", "#FFFFFF", "#181A1F", "#D7261E"),
    [],
  );
  const wallPlaque = useMemo(
    () => makePlaqueTexture("NOTA 1984 LAW", "$0 CASH BAN", "#D7261E", "#FFFFFF", "#181A1F"),
    [],
  );
  const rightPlaque = useMemo(
    () => makePlaqueTexture("FAMILY PAIR B", "TYPE B ✗ A", "#181A1F", "#FFFFFF", "#D7261E"),
    [],
  );

  useEffect(() => {
    return () => {
      leftPlaque.dispose();
      wallPlaque.dispose();
      rightPlaque.dispose();
    };
  }, [leftPlaque, wallPlaque, rightPlaque]);

  return (
    <group>
      {/* Left Pedestal: Family Pair A */}
      <group position={[-4.2, 0, 0.25]}>
        <mesh position={[0, 0.2, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.6, 0.4, 3.2]} />
          <meshStandardMaterial color="#F2EFE8" roughness={0.78} />
          <Edges color="#2A2D34" />
        </mesh>
        {/* White courier cooler block */}
        <mesh position={[0, 1.18 * enter, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.4, 1.56 * enter, 1.85]} />
          <meshStandardMaterial color="#F7F7F5" roughness={0.42} metalness={0.08} />
          <Edges color="#181A1F" />
        </mesh>
        <mesh position={[0, 1.98 * enter, 0]} castShadow>
          <boxGeometry args={[2.44, 0.14, 0.42]} />
          <meshStandardMaterial color="#D7261E" roughness={0.45} />
          <Edges color="#111111" />
        </mesh>
        <mesh position={[0, 3.55, 0.1]} castShadow>
          <boxGeometry args={[2.5, 1.2, 0.14]} />
          <meshStandardMaterial color="#FFFFFF" map={leftPlaque} roughness={0.55} />
          <Edges color="#111111" />
        </mesh>
      </group>

      {/* Center Barrier: Rigid $0 Cash Ban Wall blocking direct barter */}
      <group position={[0, 0, 0.2]}>
        <mesh position={[0, 0.16, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.6, 0.32, 4.4]} />
          <meshStandardMaterial color="#EAE7DF" roughness={0.8} />
          <Edges color="#2A2D34" />
        </mesh>
        <mesh position={[0, 1.65 * enter + pulse, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.52, 2.75 * enter, 3.8]} />
          <meshStandardMaterial color="#D7261E" roughness={0.48} metalness={0.1} />
          <Edges color="#111111" />
        </mesh>
        <mesh position={[0, 4.05, 0.1]} castShadow>
          <boxGeometry args={[2.65, 1.24, 0.14]} />
          <meshStandardMaterial color="#FFFFFF" map={wallPlaque} roughness={0.55} />
          <Edges color="#111111" />
        </mesh>
      </group>

      {/* Right Pedestal: Family Pair B */}
      <group position={[4.2, 0, 0.25]}>
        <mesh position={[0, 0.2, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.6, 0.4, 3.2]} />
          <meshStandardMaterial color="#F2EFE8" roughness={0.78} />
          <Edges color="#2A2D34" />
        </mesh>
        <mesh position={[0, 1.18 * enter, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.4, 1.56 * enter, 1.85]} />
          <meshStandardMaterial color="#252932" roughness={0.46} metalness={0.14} />
          <Edges color="#E8E6DF" />
        </mesh>
        <mesh position={[0, 1.98 * enter, 0]} castShadow>
          <boxGeometry args={[2.44, 0.14, 0.42]} />
          <meshStandardMaterial color="#D7261E" roughness={0.45} />
          <Edges color="#111111" />
        </mesh>
        <mesh position={[0, 3.55, 0.1]} castShadow>
          <boxGeometry args={[2.5, 1.2, 0.14]} />
          <meshStandardMaterial color="#FFFFFF" map={rightPlaque} roughness={0.55} />
          <Edges color="#111111" />
        </mesh>
      </group>
      {/* Mid-beat kinetic rebound parcels hitting the $0 wall */}
      <BlockedAttemptStream localFrame={localFrame} />
    </group>
  );
};

/** Mode 2: Altruistic Domino Chain Cascading Across 5 Hospital Hubs (No Simultaneous OR Ceiling). */
const DominoChainScene: React.FC<{
  localFrame: number;
  fps: number;
  leftTop: string;
  leftMain: string;
  rightTop: string;
  rightMain: string;
}> = ({ localFrame, fps, leftTop, leftMain, rightTop, rightMain }) => {
  const sparkPlaque = useMemo(
    () => makePlaqueTexture(leftTop, leftMain, "#D7261E", "#FFFFFF", "#181A1F"),
    [leftTop, leftMain],
  );
  const chainPlaque = useMemo(
    () => makePlaqueTexture(rightTop, rightMain, "#181A1F", "#FFFFFF", "#D7261E"),
    [rightTop, rightMain],
  );

  useEffect(() => {
    return () => {
      sparkPlaque.dispose();
      chainPlaque.dispose();
    };
  }, [sparkPlaque, chainPlaque]);

  const hubs: Array<{ x: number; z: number; color: string; edge: string; delay: number }> = [
    { x: -4.6, z: 0.7, color: "#D7261E", edge: "#111111", delay: 0 },
    { x: -2.3, z: 0.1, color: "#F7F7F5", edge: "#181A1F", delay: 14 },
    { x: 0.0, z: -0.35, color: "#252932", edge: "#E8E6DF", delay: 28 },
    { x: 2.3, z: 0.1, color: "#F7F7F5", edge: "#181A1F", delay: 42 },
    { x: 4.6, z: 0.7, color: "#D7261E", edge: "#111111", delay: 56 },
  ];

  return (
    <group>
      {/* Clean Studio Base Track */}
      <mesh position={[0, 0.14, 0.2]} castShadow receiveShadow>
        <boxGeometry args={[11.4, 0.28, 3.6]} />
        <meshStandardMaterial color="#F2EFE8" roughness={0.8} />
        <Edges color="#2A2D34" />
      </mesh>

      {/* 5 Cascading Domino Hub Blocks */}
      {hubs.map((hub, idx) => {
        const rise = spring({
          frame: Math.max(0, localFrame - hub.delay),
          fps,
          config: { damping: 14, stiffness: 150, mass: 0.85 },
        });
        const tilt = interpolate(localFrame, [hub.delay + 12, hub.delay + 28], [0, idx < 4 ? -0.18 : 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        });
        return (
          <group key={idx} position={[hub.x, 0.28, hub.z]} rotation={[0, 0, tilt]}>
            <mesh position={[0, 1.35 * rise, 0]} castShadow receiveShadow>
              <boxGeometry args={[1.15, 2.55 * rise, 1.75]} />
              <meshStandardMaterial color={hub.color} roughness={0.44} metalness={0.1} />
              <Edges color={hub.edge} />
            </mesh>
            {/* Top red indicator band on white/dark hub blocks */}
            {idx > 0 && idx < 4 && (
              <mesh position={[0, 2.68 * rise, 0]} castShadow>
                <boxGeometry args={[1.18, 0.14, 0.42]} />
                <meshStandardMaterial color="#D7261E" roughness={0.42} />
                <Edges color="#111111" />
              </mesh>
            )}
          </group>
        );
      })}

      {/* Gliding White-and-Crimson Courier Coolers connecting hubs */}
      <CourierCubeStream from={[-4.5, 2.4, 0.7]} ctrl={[-2.2, 4.4, 0.1]} to={[0.0, 2.4, -0.35]} frame={localFrame} count={3} />
      <CourierCubeStream from={[0.0, 2.4, -0.35]} ctrl={[2.3, 4.4, 0.1]} to={[4.5, 2.4, 0.7]} frame={localFrame + 16} count={3} />

      {/* Elevated Un-Tinted Plaques */}
      <mesh position={[-3.6, 4.5, 0.4]} castShadow>
        <boxGeometry args={[2.6, 1.22, 0.14]} />
        <meshStandardMaterial color="#FFFFFF" map={sparkPlaque} roughness={0.55} />
        <Edges color="#111111" />
      </mesh>
      <mesh position={[3.6, 4.5, 0.4]} castShadow>
        <boxGeometry args={[2.6, 1.22, 0.14]} />
        <meshStandardMaterial color="#FFFFFF" map={chainPlaque} roughness={0.55} />
        <Edges color="#111111" />
      </mesh>
    </group>
  );
};

export const SwapChainDiorama: React.FC<SwapChainDioramaProps> = ({
  width = 1920,
  height = 1080,
  mode = "deadlock",
  title,
  subtitle,
  leftPlaqueTop = "ALTRUISTIC SPARK",
  leftPlaqueMain = "1 STRANGER",
  rightPlaqueTop = "NATIONAL REGISTRY",
  rightPlaqueMain = "30-WAY CHAIN",
  startFrame = 0,
  sweepDurationFrames = 260,
  zoomScale = 1,
  showCallouts = true,
  showLedgerGrid = true,
  editorialLayer,
}) => {
  const resolvedTitle =
    title ?? (mode === "domino_chain" ? "1 SPARK → INTERSTATE DOMINO CHAIN" : "THE $0 BARTER DEADLOCK");
  const resolvedSubtitle =
    subtitle ??
    (mode === "domino_chain"
      ? "One altruistic gift links white courier coolers across state lines at $0"
      : "Mismatched blood types block direct swaps under NOTA 1984");
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - startFrame);
  const isVertical = height > width;
  const target = mode === "domino_chain" ? TARGET_CHAIN : TARGET_DEADLOCK;
  const cam = computeCamera(localFrame, sweepDurationFrames, mode);
  const effZoom = cam.zoom * zoomScale;
  const yaw = interpolate(localFrame, [0, sweepDurationFrames], [-0.08, 0.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // v5.1 Sequential narration-synced callouts (staggered reveal across 8-12s holds)
  const calloutSpecs = useMemo(
    () =>
      mode === "deadlock"
        ? [
            {
              pt: [-4.2, 1.8, 0.25] as [number, number, number],
              label: "PAIR A · BLOCKED",
              value: "TYPE A ✗ B",
              accent: false,
              reveal: 8,
            },
            {
              pt: [0.0, 2.2, 0.2] as [number, number, number],
              label: "FEDERAL STATUTE",
              value: "$0 PRICE WALL",
              accent: true,
              reveal: 48,
            },
            {
              pt: [4.2, 1.8, 0.25] as [number, number, number],
              label: "WAITLIST BACKLOG",
              value: "90,000 WAITING",
              accent: false,
              reveal: 92,
            },
          ]
        : [
            {
              pt: [-4.6, 2.2, 0.7] as [number, number, number],
              label: "NON-DIRECTED SPARK",
              value: "1 STRANGER",
              accent: true,
              reveal: 8,
            },
            {
              pt: [0.0, 2.4, -0.35] as [number, number, number],
              label: "BRIDGE DONORS",
              value: "NO OR CEILING",
              accent: false,
              reveal: 52,
            },
            {
              pt: [4.6, 2.2, 0.7] as [number, number, number],
              label: "NKR CLEARINGHOUSE",
              value: "10,000+ SWAPS",
              accent: true,
              reveal: 96,
            },
          ],
    [mode],
  );

  const projected = useMemo(
    () =>
      calloutSpecs.map((c, idx) => {
        const p = projectLocal(c.pt, yaw, cam.pos, effZoom, width, height, target);
        const slotX = isVertical
          ? 84 + idx * 255
          : idx === 0
            ? 84
            : idx === 1
              ? Math.round((width - CARD_W) / 2)
              : width - CARD_W - 84;
        const slotY = isVertical ? 1140 : height - 196;
        return { ...c, sx: p.x, sy: p.y, bx: slotX, by: slotY };
      }),
    [calloutSpecs, yaw, cam.pos, effZoom, width, height, target, isVertical],
  );

  return (
    <div style={{ position: "relative", width, height, backgroundColor: "#F7F5EE", overflow: "hidden" }}>
      <ThreeCanvas
        width={width}
        height={height}
        orthographic
        shadows="percentage"
        camera={{ position: cam.pos, zoom: effZoom, near: 0.1, far: 100 }}
        style={{ width, height, backgroundColor: "#F7F5EE" }}
      >
        <color attach="background" args={["#F7F5EE"]} />
        <SceneRendererSetup3D exposure={1.24} envIntensity={0.92} />
        <CamSync pos={cam.pos} zoom={effZoom} target={target} />

        <ambientLight intensity={0.78} color="#FFFFFF" />
        <hemisphereLight args={["#FFFFFF", "#E8E4DA", 0.72]} />
        <directionalLight
          position={[9, 16, 11]}
          intensity={1.55}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
          shadow-camera-left={-12}
          shadow-camera-right={12}
          shadow-camera-top={12}
          shadow-camera-bottom={-12}
          shadow-bias={-0.0004}
        />

        {/* Seamless Shadow-Catcher Floor (zero horizon seam, bright >= 225 studio luma) */}
        <mesh position={[0, -0.46, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[160, 160]} />
          <shadowMaterial transparent opacity={0.14} />
        </mesh>

        <group position={GROUP_OFFSET} rotation={[0, yaw, 0]}>
          {mode === "deadlock" ? (
            <DeadlockScene localFrame={localFrame} fps={fps} />
          ) : (
            <DominoChainScene
              localFrame={localFrame}
              fps={fps}
              leftTop={leftPlaqueTop}
              leftMain={leftPlaqueMain}
              rightTop={rightPlaqueTop}
              rightMain={rightPlaqueMain}
            />
          )}
        </group>
      </ThreeCanvas>

      {/* Reusable v5.2 Editorial Overlay Stage (subtle drafting grid + episode-supplied spidol/stickers/mini-chart/stamp) */}
      {(showLedgerGrid || editorialLayer) && (
        <DioramaEditorialLayer
          width={width}
          height={height}
          localFrame={localFrame}
          showLedgerGrid={editorialLayer?.showLedgerGrid ?? showLedgerGrid}
          notes={editorialLayer?.notes}
          markers={editorialLayer?.markers}
          stickers={editorialLayer?.stickers}
          miniChart={editorialLayer?.miniChart}
          stamp={editorialLayer?.stamp}
        />
      )}

      {/* Top Editorial Header Banner */}
      <div
        style={{
          position: "absolute",
          left: isVertical ? 84 : 74,
          top: isVertical ? 334 : 52,
          right: isVertical ? 204 : 74,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            display: "inline-block",
            backgroundColor: NBE_COLORS.red,
            color: "#FFFFFF",
            fontFamily: NBE_FONTS.mono,
            fontSize: isVertical ? 14 : 16,
            fontWeight: 800,
            letterSpacing: 1.8,
            padding: "5px 14px",
          }}
        >
          3D MARKET-DESIGN MODEL
        </div>
        <div
          style={{
            fontFamily: NBE_FONTS.condensed,
            fontSize: isVertical ? 54 : 62,
            fontWeight: 700,
            color: NBE_COLORS.ink,
            lineHeight: 1.0,
            marginTop: 10,
          }}
        >
          {resolvedTitle}
        </div>
        <div
          style={{
            fontFamily: NBE_FONTS.body,
            fontSize: isVertical ? 20 : 23,
            fontWeight: 600,
            color: NBE_COLORS.muted,
            marginTop: 6,
          }}
        >
          {resolvedSubtitle}
        </div>
      </div>

      {/* Sequential Narration-Synced Callout Pills (strictly clear of 9:16 captions) */}
      {showCallouts && (
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          {projected.map((p, idx) => {
            const pOp = interpolate(localFrame, [p.reveal, p.reveal + 12], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const pY = interpolate(localFrame, [p.reveal, p.reveal + 14], [14, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.out(Easing.cubic),
            });
            return (
              <div
                key={idx}
                style={{
                  position: "absolute",
                  left: p.bx,
                  top: p.by,
                  width: isVertical ? 242 : CARD_W,
                  backgroundColor: p.accent ? NBE_COLORS.ink : "#FFFFFF",
                  border: `2.5px solid ${p.accent ? NBE_COLORS.red : NBE_COLORS.ink}`,
                  borderLeft: `8px solid ${p.accent ? NBE_COLORS.red : NBE_COLORS.ink}`,
                  padding: isVertical ? "10px 12px" : "12px 16px",
                  boxSizing: "border-box",
                  boxShadow: "0 12px 24px rgba(17,17,17,0.14)",
                  opacity: pOp,
                  transform: `translateY(${pY.toFixed(1)}px)`,
                }}
              >
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: isVertical ? 11 : 12.5,
                    fontWeight: 800,
                    letterSpacing: 1.3,
                    color: p.accent ? NBE_COLORS.red : NBE_COLORS.muted,
                  }}
                >
                  {p.label}
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: isVertical ? 26 : 34,
                    fontWeight: 700,
                    color: p.accent ? "#FFFFFF" : NBE_COLORS.ink,
                    lineHeight: 1.05,
                    marginTop: 2,
                  }}
                >
                  {p.value}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
