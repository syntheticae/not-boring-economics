import React, { useEffect, useMemo } from "react";
import { Edges } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";

export type StatelessMintDioramaMode = "print_floor" | "mobile_vault";

export interface StatelessMintDioramaProps {
  width?: number;
  height?: number;
  mode?: StatelessMintDioramaMode;
  title?: string;
  subtitle?: string;
  startFrame?: number;
  sweepDurationFrames?: number;
  zoomScale?: number;
  showCallouts?: boolean;
}

const TARGET_PRINT: [number, number, number] = [0.0, 2.2, 0.0];
const TARGET_MOBILE: [number, number, number] = [0.0, 2.25, 0.0];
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

function computeCamera(localFrame: number, totalFrames: number, mode: StatelessMintDioramaMode) {
  const t = Math.max(0, Math.min(1, localFrame / Math.max(1, totalFrames)));
  const s1 = Easing.out(Easing.cubic)(Math.min(1, t / 0.45));
  const s2 = Easing.inOut(Easing.sin)(Math.max(0, (t - 0.45) / 0.55));
  if (mode === "mobile_vault") {
    return {
      pos: [
        interpolate(s1, [0, 1], [13.5, 12.1]) + interpolate(s2, [0, 1], [0, -0.85]),
        interpolate(s1, [0, 1], [9.4, 8.6]) + interpolate(s2, [0, 1], [0, -0.35]),
        interpolate(s1, [0, 1], [16.3, 14.9]) + interpolate(s2, [0, 1], [0, -0.75]),
      ] as [number, number, number],
      zoom: interpolate(s1, [0, 1], [69, 75]) + interpolate(s2, [0, 1], [0, 3]),
    };
  }
  return {
    pos: [
      interpolate(s1, [0, 1], [13.4, 12.0]) + interpolate(s2, [0, 1], [0, -0.85]),
      interpolate(s1, [0, 1], [9.3, 8.5]) + interpolate(s2, [0, 1], [0, -0.35]),
      interpolate(s1, [0, 1], [16.2, 14.8]) + interpolate(s2, [0, 1], [0, -0.75]),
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

/** Studio Gold coins ONLY — streaming along quadratic arc inside bright studio 3D diorama. */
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

/** Mode 1: Commercial Offset Printing Press -> 1,000 SOS Note Stacks -> Hard $0.03 Cost Floor Gate. */
const PrintFloorScene: React.FC<{ localFrame: number; fps: number }> = ({ localFrame, fps }) => {
  const enter = spring({ frame: localFrame, fps, config: { damping: 16, stiffness: 120, mass: 0.9 } });
  const rollerSpin = localFrame * 0.09;
  const priceDrop = interpolate(localFrame, [0, 90], [1.0, 0.15], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const pressPlaque = useMemo(
    () => makePlaqueTexture("PRIVATE PRESSES", "481B SOS", "#181A1F", "#FFFFFF", "#D7261E"),
    [],
  );
  const floorPlaque = useMemo(
    () => makePlaqueTexture("PRINT COST FLOOR", "$0.03 LOCK", "#D7261E", "#FFFFFF", "#181A1F"),
    [],
  );

  useEffect(() => {
    return () => {
      pressPlaque.dispose();
      floorPlaque.dispose();
    };
  }, [pressPlaque, floorPlaque]);

  return (
    <group>
      {/* Left Plinth: Bright Studio Printing Press */}
      <group position={[-4.2, 0, 0.4]}>
        <mesh position={[0, 0.18, 0]} castShadow receiveShadow>
          <boxGeometry args={[4.4, 0.36, 3.6]} />
          <meshStandardMaterial color="#F2EFE8" roughness={0.78} metalness={0.05} />
          <Edges color="#2A2D34" />
        </mesh>
        {/* Main Steel Press Frame */}
        <mesh position={[0, 1.35 * enter, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.4, 2.0 * enter, 2.2]} />
          <meshStandardMaterial color="#D8DDE3" roughness={0.42} metalness={0.35} />
          <Edges color="#1C2026" />
        </mesh>
        {/* Signal Red Press Header Beam */}
        <mesh position={[0, 2.45 * enter, 0]} castShadow>
          <boxGeometry args={[3.55, 0.28, 2.32]} />
          <meshStandardMaterial color="#D7261E" roughness={0.5} metalness={0.08} />
          <Edges color="#111111" />
        </mesh>
        {/* Dual Rotating Offset Ink Rollers */}
        {[-0.65, 0.65].map((rx, idx) => (
          <mesh key={idx} position={[rx, 1.45 * enter, 1.18]} rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.38, 0.38, 0.45, 20]} />
            <meshStandardMaterial color={idx === 0 ? "#2A2E37" : "#D7261E"} roughness={0.35} metalness={0.4} />
            <Edges color="#111111" />
          </mesh>
        ))}
        {/* Rotating Drum Axle */}
        <mesh position={[0, 1.5 * enter, 0]} rotation={[Math.PI / 2, rollerSpin, 0]} castShadow>
          <cylinderGeometry args={[0.48, 0.48, 2.45, 20]} />
          <meshStandardMaterial color="#4C525E" roughness={0.32} metalness={0.5} />
        </mesh>
        {/* Elevated Un-Tinted Press Plaque (strictly above coins) */}
        <mesh position={[0, 3.95, 0.2]} castShadow>
          <boxGeometry args={[2.55, 1.25, 0.14]} />
          <meshStandardMaterial color="#FFFFFF" map={pressPlaque} roughness={0.55} />
          <Edges color="#111111" />
        </mesh>
      </group>

      {/* Center Conveyor Bridge + 1,000-Shilling Banknote Stacks */}
      <group position={[0, 0, 0.2]}>
        <mesh position={[0, 0.26, 0]} castShadow receiveShadow>
          <boxGeometry args={[4.4, 0.26, 1.8]} />
          <meshStandardMaterial color="#EAE7DF" roughness={0.8} metalness={0.04} />
          <Edges color="#2A2D34" />
        </mesh>
        {/* 3 Banknote Bricks Sliding Across Floor */}
        {[-1.15, 0.0, 1.15].map((bx, i) => {
          const h = (0.72 + i * 0.24) * enter;
          return (
            <group key={i} position={[bx, 0.4 + h / 2, 0]}>
              <mesh castShadow receiveShadow>
                <boxGeometry args={[0.92, h, 0.56]} />
                <meshStandardMaterial color="#DFDACB" roughness={0.82} metalness={0.02} />
                <Edges color="#3C3932" />
              </mesh>
              {/* Crimson Twine Currency Strap */}
              <mesh castShadow>
                <boxGeometry args={[0.24, h + 0.04, 0.6]} />
                <meshStandardMaterial color="#D7261E" roughness={0.62} />
              </mesh>
            </group>
          );
        })}
      </group>

      {/* Right Plinth: Hard $0.03 Physical Cost Floor Scale & Stop Gate */}
      <group position={[4.2, 0, -0.1]}>
        <mesh position={[0, 0.18, 0]} castShadow receiveShadow>
          <boxGeometry args={[4.3, 0.36, 3.6]} />
          <meshStandardMaterial color="#F2EFE8" roughness={0.78} metalness={0.05} />
          <Edges color="#2A2D34" />
        </mesh>
        {/* Hard Signal Red $0.03 Floor Slab */}
        <mesh position={[0, 0.52, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.5, 0.32, 2.7]} />
          <meshStandardMaterial color="#D7261E" roughness={0.5} metalness={0.08} />
          <Edges color="#111111" />
        </mesh>
        {/* Falling Market Value Column ($0.30 -> $0.03) Landing on Red Floor */}
        <mesh position={[-0.75, 0.68 + (0.45 + 1.85 * priceDrop) / 2, 0.1]} castShadow receiveShadow>
          <boxGeometry args={[1.15, 0.45 + 1.85 * priceDrop, 1.15]} />
          <meshStandardMaterial color="#252932" roughness={0.52} metalness={0.18} />
          <Edges color="#FFFFFF" />
        </mesh>
        {/* Fixed $0.03 Cotton/Ink Reference Block */}
        <mesh position={[0.85, 0.92, 0.1]} castShadow receiveShadow>
          <boxGeometry args={[1.15, 0.48, 1.15]} />
          <meshStandardMaterial color="#EFECE3" roughness={0.7} metalness={0.05} />
          <Edges color="#D7261E" />
        </mesh>
        {/* Elevated Un-Tinted Floor Plaque */}
        <mesh position={[0, 3.95, 0.2]} castShadow>
          <boxGeometry args={[2.55, 1.25, 0.14]} />
          <meshStandardMaterial color="#FFFFFF" map={floorPlaque} roughness={0.55} />
          <Edges color="#111111" />
        </mesh>
      </group>

      {/* Studio Gold Coin Stream arching from Press -> Exchange Floor */}
      <GoldCoinStream
        from={[-2.4, 2.3, 0.4]}
        ctrl={[0.0, 3.1, 0.3]}
        to={[2.6, 1.6, 0.0]}
        frame={localFrame}
        count={6}
        speed={0.015}
      />
    </group>
  );
};

/** Mode 2: Diaspora Hawala Relay Tower -> $20 Keypad Phone Digital Dollar Vault (155M tx/mo). */
const MobileVaultScene: React.FC<{ localFrame: number; fps: number }> = ({ localFrame, fps }) => {
  const enter = spring({ frame: localFrame, fps, config: { damping: 16, stiffness: 120, mass: 0.9 } });
  const pulse = 1 + Math.sin(localFrame * 0.12) * 0.08;

  const hawalaPlaque = useMemo(
    () => makePlaqueTexture("HAWALA CORRIDORS", "$1.7B / YR", "#181A1F", "#FFFFFF", "#D7261E"),
    [],
  );
  const phonePlaque = useMemo(
    () => makePlaqueTexture("MOBILE DOLLAR VAULT", "73% ADULTS", "#D7261E", "#FFFFFF", "#181A1F"),
    [],
  );

  useEffect(() => {
    return () => {
      hawalaPlaque.dispose();
      phonePlaque.dispose();
    };
  }, [hawalaPlaque, phonePlaque]);

  return (
    <group>
      {/* Left Plinth: Telecom Relay Tower & Hawala Hub */}
      <group position={[-4.1, 0, 0.3]}>
        <mesh position={[0, 0.18, 0]} castShadow receiveShadow>
          <boxGeometry args={[4.1, 0.36, 3.4]} />
          <meshStandardMaterial color="#F2EFE8" roughness={0.78} metalness={0.05} />
          <Edges color="#2A2D34" />
        </mesh>
        {/* Base Station Box */}
        <mesh position={[0, 0.85 * enter, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.2, 1.0 * enter, 1.8]} />
          <meshStandardMaterial color="#E2E5EA" roughness={0.5} metalness={0.2} />
          <Edges color="#181A1F" />
        </mesh>
        {/* Tall Clean Mast */}
        <mesh position={[0, 2.0 * enter, 0]} castShadow>
          <cylinderGeometry args={[0.14, 0.28, 2.3 * enter, 12]} />
          <meshStandardMaterial color="#2C303A" roughness={0.4} metalness={0.45} />
        </mesh>
        {/* Signal Red Beacon Crown */}
        <mesh position={[0, 3.2 * enter, 0]} scale={[pulse, pulse, pulse]} castShadow>
          <sphereGeometry args={[0.28, 16, 16]} />
          <meshStandardMaterial color="#D7261E" emissive="#D7261E" emissiveIntensity={0.28} roughness={0.35} />
        </mesh>
        {/* Elevated Un-Tinted Plaque */}
        <mesh position={[0, 4.35, 0.2]} castShadow>
          <boxGeometry args={[2.55, 1.25, 0.14]} />
          <meshStandardMaterial color="#FFFFFF" map={hawalaPlaque} roughness={0.55} />
          <Edges color="#111111" />
        </mesh>
      </group>

      {/* Center Mini Cash Brick Retired Below Signal Arc */}
      <group position={[0, 0, 0.3]}>
        <mesh position={[0, 0.22, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.5, 0.22, 1.7]} />
          <meshStandardMaterial color="#EAE7DF" roughness={0.82} />
          <Edges color="#2A2D34" />
        </mesh>
        <mesh position={[0, 0.56, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.35, 0.46, 0.78]} />
          <meshStandardMaterial color="#D8D2C2" roughness={0.84} />
          <Edges color="#4A463E" />
        </mesh>
        <mesh position={[0, 0.56, 0]} castShadow>
          <boxGeometry args={[0.3, 0.5, 0.82]} />
          <meshStandardMaterial color="#D7261E" roughness={0.6} />
        </mesh>
      </group>

      {/* Right Plinth: Architectural $20 Keypad Phone Digital Vault */}
      <group position={[4.1, 0, -0.1]}>
        <mesh position={[0, 0.18, 0]} castShadow receiveShadow>
          <boxGeometry args={[4.2, 0.36, 3.5]} />
          <meshStandardMaterial color="#F2EFE8" roughness={0.78} metalness={0.05} />
          <Edges color="#2A2D34" />
        </mesh>
        {/* Upright Matte-Ink Keypad Phone Body */}
        <group position={[0, 1.75 * enter, 0]} rotation={[0, -0.25, 0]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[1.55, 2.75 * enter, 0.42]} />
            <meshStandardMaterial color="#232730" roughness={0.44} metalness={0.28} />
            <Edges color="#FFFFFF" />
          </mesh>
          {/* Bright Archival Screen Showing USD Vault */}
          <mesh position={[0, 0.65 * enter, 0.23]} castShadow>
            <boxGeometry args={[1.18, 0.96 * enter, 0.05]} />
            <meshStandardMaterial color="#FAFAF7" emissive="#FFFFFF" emissiveIntensity={0.22} roughness={0.4} />
            <Edges color="#D7261E" />
          </mesh>
          {/* Signal Red Confirm Key */}
          <mesh position={[0, 0.02 * enter, 0.24]} castShadow>
            <boxGeometry args={[0.64, 0.24, 0.06]} />
            <meshStandardMaterial color="#D7261E" roughness={0.45} />
          </mesh>
          {/* Tactile Keypad Rows */}
          {[-0.36, -0.68, -1.0].map((ky, r) =>
            [-0.4, 0, 0.4].map((kx, c) => (
              <mesh key={`${r}-${c}`} position={[kx, ky * enter, 0.24]} castShadow>
                <boxGeometry args={[0.28, 0.2, 0.06]} />
                <meshStandardMaterial color="#E6E4DD" roughness={0.55} />
              </mesh>
            )),
          )}
        </group>
        {/* Elevated Un-Tinted Vault Plaque */}
        <mesh position={[0, 4.35, 0.2]} castShadow>
          <boxGeometry args={[2.55, 1.25, 0.14]} />
          <meshStandardMaterial color="#FFFFFF" map={phonePlaque} roughness={0.55} />
          <Edges color="#111111" />
        </mesh>
      </group>

      {/* Studio Gold Dollar Coins flowing from Hawala Relay -> Keypad Phone Vault */}
      <GoldCoinStream
        from={[-2.8, 2.6, 0.3]}
        ctrl={[0.0, 3.45, 0.2]}
        to={[2.9, 2.25, 0.0]}
        frame={localFrame}
        count={7}
        speed={0.017}
      />
    </group>
  );
};

export const StatelessMintDiorama: React.FC<StatelessMintDioramaProps> = ({
  width = 1920,
  height = 1080,
  mode = "print_floor",
  title,
  subtitle,
  startFrame = 0,
  sweepDurationFrames = 260,
  zoomScale = 1,
  showCallouts = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - startFrame);
  const isCompact = width < 1200;
  const target = mode === "mobile_vault" ? TARGET_MOBILE : TARGET_PRINT;
  const cam = computeCamera(localFrame, sweepDurationFrames, mode);
  const effZoom = cam.zoom * zoomScale * (isCompact ? 0.62 : 1.0);
  const yaw = Math.sin(localFrame * 0.012) * 0.08;

  const resolvedTitle =
    title ?? (mode === "mobile_vault" ? "HAWALA + KEYPAD MOBILE DOLLAR VAULT" : "OVERSEAS PRESSES VS. $0.03 PRINT FLOOR");
  const resolvedSub =
    subtitle ??
    (mode === "mobile_vault"
      ? "$1.7B/YR DIASPORA USD · 155M TX/MO · $2.7B/MO (WORLD BANK)"
      : "481B CLONED NOTES · $0.30 -> $0.03 FLOOR · $0 PROFIT LOCK");

  const compactBadges =
    mode === "mobile_vault"
      ? [
          { tag: "MOBILE USERS", val: "73% ADULTS", accent: true },
          { tag: "MONTHLY VOLUME", val: "$2.7B / MO", accent: false },
        ]
      : [
          { tag: "CLONES PRINTED", val: "481B SOS", accent: false },
          { tag: "HARD COST FLOOR", val: "$0.03 / NOTE", accent: true },
        ];

  const calloutAnchors =
    !showCallouts || isCompact
      ? []
      : mode === "mobile_vault"
        ? [
            { pt: [-4.1, 1.5, 0.3] as [number, number, number], dx: -360, dy: 125, label: "DIASPORA HAWALA RAIL", value: "DAHABSHIIL · 23% GDP", accent: false, lineRed: false },
            { pt: [0.0, 0.7, 0.3] as [number, number, number], dx: -148, dy: 160, label: "RETIRED CASH BRICK", value: "3,000 NOTES / $100", accent: false, lineRed: false },
            { pt: [4.1, 1.8, -0.1] as [number, number, number], dx: 120, dy: 105, label: "KEYPAD DOLLAR VAULT", value: "155M TX / MO", accent: true, lineRed: true },
          ]
        : [
            { pt: [-4.2, 1.6, 0.4] as [number, number, number], dx: -360, dy: 125, label: "OVERSEAS PRESSES", value: "165B OTTAWA (1996)", accent: false, lineRed: false },
            { pt: [0.0, 0.8, 0.2] as [number, number, number], dx: -148, dy: 160, label: "CROWD-CAPPED NOTE", value: "1,000 SOS MAX", accent: false, lineRed: false },
            { pt: [4.2, 1.2, -0.1] as [number, number, number], dx: 120, dy: 105, label: "PRINT COST FLOOR", value: "$0.03 = $0 PROFIT", accent: true, lineRed: true },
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
          {mode === "mobile_vault" ? (
            <MobileVaultScene localFrame={localFrame} fps={fps} />
          ) : (
            <PrintFloorScene localFrame={localFrame} fps={fps} />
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
