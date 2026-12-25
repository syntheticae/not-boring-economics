import React, { useEffect, useMemo } from "react";
import { Edges } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { NBE_COLORS, NBE_FONTS } from "../../design/tokens";

export type PlanoRealDioramaMode = "dual_clock" | "vault_swap";

export interface PlanoRealDioramaProps {
  width?: number;
  height?: number;
  mode?: PlanoRealDioramaMode;
  title?: string;
  subtitle?: string;
  startFrame?: number;
  sweepDurationFrames?: number;
  zoomScale?: number;
  showCallouts?: boolean;
}

const TARGET_DUAL: [number, number, number] = [0.0, 2.35, 0.0];
const TARGET_VAULT: [number, number, number] = [0.0, 2.45, 0.0];
const GROUP_OFFSET: [number, number, number] = [0, -0.5, 0];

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

function computeCamera(localFrame: number, totalFrames: number, mode: PlanoRealDioramaMode) {
  const t = Math.max(0, Math.min(1, localFrame / Math.max(1, totalFrames)));
  const s1 = Easing.out(Easing.cubic)(Math.min(1, t / 0.45));
  const s2 = Easing.inOut(Easing.sin)(Math.max(0, (t - 0.45) / 0.55));
  if (mode === "vault_swap") {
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
    ctx.font = "800 34px monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(topText, 256, 66);
    ctx.font = "900 104px sans-serif";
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
}> = ({ from, ctrl, to, frame, count = 6, speed = 0.015 }) => {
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

/** 3D Architectural Clock Face with rotating hand (fast chaotic left vs calm anchor right). */
const ClockDial3D: React.FC<{
  position: [number, number, number];
  handAngle: number;
  rimColor: string;
}> = ({ position, handAngle, rimColor }) => (
  <group position={position}>
    <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
      <cylinderGeometry args={[0.88, 0.88, 0.18, 28]} />
      <meshStandardMaterial color={rimColor} roughness={0.4} />
      <Edges color="#111111" threshold={15} />
    </mesh>
    <mesh position={[0, 0, 0.1]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.74, 0.74, 0.04, 28]} />
      <meshStandardMaterial color="#FDFDFB" roughness={0.5} />
    </mesh>
    <group position={[0, 0, 0.14]} rotation={[0, 0, -handAngle]}>
      <mesh position={[0, 0.28, 0]}>
        <boxGeometry args={[0.09, 0.56, 0.05]} />
        <meshStandardMaterial color="#D7261E" roughness={0.35} />
      </mesh>
    </group>
    <mesh position={[0, 0, 0.17]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.09, 0.09, 0.06, 16]} />
      <meshStandardMaterial color="#111111" roughness={0.4} />
    </mesh>
  </group>
);

/** Mode 1: Dual-Clock Virtual Currency Engine — runaway crimson CR$ tower vs rock-steady URV balance beam. */
const DualClockScene: React.FC<{ localFrame: number; fps: number }> = ({ localFrame, fps }) => {
  const grow = spring({ frame: localFrame, fps, config: { damping: 16, stiffness: 115 } });
  const hTier1 = 0.75;
  const hTier2 = 0.85 + grow * 0.65;
  const hTier3 = 0.95 + grow * 1.35;
  const hTier4 = 1.05 + grow * 2.15; // climbs to 3.20

  const texCr = useMemo(() => makePlaqueTexture("CRUZEIRO REAL", "2,750", "#D7261E", "#FFFFFF", "#FFFFFF"), []);
  const texUrv = useMemo(() => makePlaqueTexture("VIRTUAL RULER", "1.00 URV", "#FDFDFB", "#111111", "#111111"), []);
  const texUsd = useMemo(() => makePlaqueTexture("BCB DAILY ANCHOR", "1:1 USD", "#18181B", "#FFFFFF", "#D7261E"), []);

  useEffect(() => {
    return () => {
      texCr.dispose();
      texUrv.dispose();
      texUsd.dispose();
    };
  }, [texCr, texUrv, texUsd]);

  return (
    <group>
      {/* Left: Runaway Escalating Cruzeiro Real Staircase (648 -> 931 -> 1,324 -> 2,750) */}
      <group position={[-3.45, 0, 0.45]}>
        <mesh position={[-1.4, hTier1 / 2, 0.75]} castShadow receiveShadow>
          <boxGeometry args={[0.85, hTier1, 0.85]} />
          <meshStandardMaterial color="#E2DDD3" roughness={0.5} />
          <Edges color="#111111" threshold={15} />
        </mesh>
        <mesh position={[-0.45, hTier2 / 2, 0.4]} castShadow receiveShadow>
          <boxGeometry args={[0.92, hTier2, 0.92]} />
          <meshStandardMaterial color="#C8554F" roughness={0.45} />
          <Edges color="#111111" threshold={15} />
        </mesh>
        <mesh position={[0.55, hTier3 / 2, 0.05]} castShadow receiveShadow>
          <boxGeometry args={[1.05, hTier3, 1.05]} />
          <meshStandardMaterial color="#D7261E" roughness={0.42} />
          <Edges color="#111111" threshold={15} />
        </mesh>
        <mesh position={[1.55, hTier4 / 2, -0.25]} castShadow receiveShadow>
          <boxGeometry args={[1.38, hTier4, 1.38]} />
          <meshStandardMaterial color="#D7261E" roughness={0.38} />
          <Edges color="#111111" threshold={15} />
        </mesh>
        {/* Pure #FFFFFF un-tinted CanvasTexture plaque */}
        <mesh position={[1.55, hTier4 + 0.56, -0.25]} castShadow>
          <boxGeometry args={[1.65, 0.82, 0.16]} />
          <meshStandardMaterial color="#FFFFFF" map={texCr} roughness={0.42} />
          <Edges color="#111111" threshold={15} />
        </mesh>
        {/* Fast spinning red inflation clock */}
        <ClockDial3D position={[-0.45, hTier2 + 1.05, 0.5]} handAngle={localFrame * 0.16} rimColor="#D7261E" />
      </group>

      {/* Right: Calm Rock-Steady Virtual URV Balance Beam Plinth (ZERO bills, flat 1.00) */}
      <group position={[3.85, 0, 0.55]}>
        <mesh position={[0, 0.95, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.55, 1.9, 1.85]} />
          <meshStandardMaterial color="#F3F2EC" roughness={0.48} />
          <Edges color="#111111" threshold={15} />
        </mesh>
        {/* Horizontal level balance beam syncing Wages, Rent & Groceries */}
        <mesh position={[0, 2.08, 0]} castShadow>
          <boxGeometry args={[3.15, 0.24, 0.56]} />
          <meshStandardMaterial color="#23252A" roughness={0.42} />
          <Edges color="#888C94" threshold={15} />
        </mesh>
        {/* Three synchronized contract weight blocks resting evenly on beam */}
        {[-1.1, 0, 1.1].map((bx) => (
          <mesh key={bx} position={[bx, 2.48, 0]} castShadow>
            <boxGeometry args={[0.62, 0.52, 0.52]} />
            <meshStandardMaterial color="#FDFDFB" roughness={0.45} />
            <Edges color="#111111" threshold={15} />
          </mesh>
        ))}
        {/* Pure #FFFFFF un-tinted URV Plaque */}
        <mesh position={[0, 3.24, 0]} castShadow>
          <boxGeometry args={[1.85, 0.9, 0.16]} />
          <meshStandardMaterial color="#FFFFFF" map={texUrv} roughness={0.42} />
          <Edges color="#111111" threshold={15} />
        </mesh>
        {/* Calm steady dark-ink clock */}
        <ClockDial3D position={[1.95, 1.45, 0.55]} handAngle={0.42} rimColor="#18181B" />
      </group>

      {/* Rear Center-Left: Banco Central Anchor Vault (1:1 USD) — raised cleanly above foreground URV cubes */}
      <group position={[-0.95, 0, -3.2]}>
        <mesh position={[0, 1.65, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.4, 3.3, 1.8]} />
          <meshStandardMaterial color="#1A1B1E" roughness={0.42} />
          <Edges color="#787B82" threshold={15} />
        </mesh>
        <mesh position={[0, 2.95, 0.92]}>
          <boxGeometry args={[3.15, 0.3, 0.06]} />
          <meshStandardMaterial color="#D7261E" roughness={0.4} />
        </mesh>
        <mesh position={[0, 1.92, 0.94]}>
          <boxGeometry args={[2.1, 1.0, 0.08]} />
          <meshStandardMaterial color="#FFFFFF" map={texUsd} roughness={0.42} />
        </mesh>
      </group>

      {/* Studio Gold FX Reserve Coins arching cleanly to left beam edge, zero overlap with URV plaque */}
      <GoldCoinStream
        from={[-0.25, 3.35, -2.8]}
        ctrl={[1.15, 4.75, -1.35]}
        to={[2.65, 2.65, 0.35]}
        frame={localFrame}
        count={6}
        speed={0.016}
      />
    </group>
  );
};

/** Mode 2: July 1, 1994 Vault Swap — $42.9B FX Vault + 940M Fresh Banknotes compressing 2,750:1 into R$ 1.00. */
const VaultSwapScene: React.FC<{ localFrame: number; fps: number }> = ({ localFrame, fps }) => {
  const swapP = spring({ frame: localFrame, fps, config: { damping: 15, stiffness: 105 } });
  const oldStackH = 3.55 - swapP * 1.75; // compresses from 3.55 down to 1.80
  const newRealH = 0.85 + swapP * 1.45; // rises cleanly to 2.30

  const texOld = useMemo(() => makePlaqueTexture("RETIRED JUL 1", "CR$ 2,750", "#D7261E", "#FFFFFF", "#FFFFFF"), []);
  const texReal = useMemo(() => makePlaqueTexture("BRAZILIAN REAL", "R$ 1.00", "#FDFDFB", "#111111", "#D7261E"), []);
  const texVault = useMemo(() => makePlaqueTexture("BCB FX RESERVES", "$42.9B", "#18181B", "#FFFFFF", "#D7261E"), []);

  useEffect(() => {
    return () => {
      texOld.dispose();
      texReal.dispose();
      texVault.dispose();
    };
  }, [texOld, texReal, texVault]);

  return (
    <group>
      {/* Left: Compressing Stack of Dying Cruzeiros Reais (2,750 -> retired) */}
      <group position={[-3.75, 0, 0.55]}>
        <mesh position={[0, oldStackH / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.9, oldStackH, 1.7]} />
          <meshStandardMaterial color="#D7261E" roughness={0.42} />
          <Edges color="#111111" threshold={15} />
        </mesh>
        <mesh position={[0, oldStackH + 0.56, 0]} castShadow>
          <boxGeometry args={[1.85, 0.86, 0.16]} />
          <meshStandardMaterial color="#FFFFFF" map={texOld} roughness={0.42} />
          <Edges color="#111111" threshold={15} />
        </mesh>
      </group>

      {/* Center-Rear: $42.9B Foreign Reserve War Chest Vault + Mint Pallets — 100% unobstructed */}
      <group position={[-0.65, 0, -2.95]}>
        <mesh position={[0, 1.65, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.65, 3.3, 2.0]} />
          <meshStandardMaterial color="#18181B" roughness={0.4} />
          <Edges color="#787B82" threshold={15} />
        </mesh>
        <mesh position={[0, 2.95, 1.02]}>
          <boxGeometry args={[3.35, 0.32, 0.06]} />
          <meshStandardMaterial color="#D7261E" roughness={0.4} />
        </mesh>
        <mesh position={[0, 1.68, 1.04]}>
          <boxGeometry args={[2.35, 1.08, 0.08]} />
          <meshStandardMaterial color="#FFFFFF" map={texVault} roughness={0.42} />
        </mesh>
        {/* Mint Shipment Crates in front of vault (DE / UK / FR / BR printers) */}
        {[-1.25, 0, 1.25].map((px, idx) => (
          <mesh key={px} position={[px, 0.42, 1.85]} castShadow receiveShadow>
            <boxGeometry args={[0.92, 0.84, 0.88]} />
            <meshStandardMaterial color={idx === 1 ? "#EAE8DF" : "#DCDAD0"} roughness={0.5} />
            <Edges color="#111111" threshold={15} />
          </mesh>
        ))}
      </group>

      {/* Right: Brand-New Solid Brazilian Real Pedestal (R$ 1.00) */}
      <group position={[3.85, 0, 0.65]}>
        <mesh position={[0, newRealH / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.15, newRealH, 1.85]} />
          <meshStandardMaterial color="#F4F3ED" roughness={0.44} />
          <Edges color="#111111" threshold={15} />
        </mesh>
        <mesh position={[0, newRealH + 0.62, 0]} castShadow>
          <boxGeometry args={[1.95, 0.94, 0.18]} />
          <meshStandardMaterial color="#FFFFFF" map={texReal} roughness={0.42} />
          <Edges color="#111111" threshold={15} />
        </mesh>
      </group>

      {/* Studio Gold Coin Stream flowing from $42.9B FX Vault into new R$ 1.00 */}
      <GoldCoinStream
        from={[0.3, 3.35, -2.5]}
        ctrl={[2.1, 4.55, -0.8]}
        to={[3.65, newRealH + 0.25, 0.55]}
        frame={localFrame}
        count={7}
        speed={0.017}
      />
    </group>
  );
};

export const PlanoRealDiorama: React.FC<PlanoRealDioramaProps> = ({
  width = 1920,
  height = 1080,
  mode = "dual_clock",
  title = "THE VIRTUAL CURRENCY ENGINE",
  subtitle = "DYING CRUZEIROS ABSORB PANIC WHILE 1.00 URV SYNCS THE ENTIRE ECONOMY",
  startFrame = 0,
  sweepDurationFrames = 360,
  zoomScale = 1,
  showCallouts = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - startFrame);
  const target = mode === "vault_swap" ? TARGET_VAULT : TARGET_DUAL;
  const cam = computeCamera(localFrame, sweepDurationFrames, mode);
  const effZoom = cam.zoom * zoomScale;
  const yaw = interpolate(localFrame, [0, sweepDurationFrames], [-0.14, 0.16], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const isCompact = width < 1200;
  const CARD_W = 264;

  const calloutPins = useMemo(() => {
    if (!showCallouts || isCompact) return [];
    if (mode === "vault_swap") {
      return [
        {
          pt: [-4.55, 2.95, 0.55] as [number, number, number],
          label: "RETIRED PAPER",
          value: "CR$ 2,750 → 0",
          accent: true,
          lineRed: true,
          dx: -330,
          dy: -90,
        },
        {
          pt: [-0.65, 3.32, -2.95] as [number, number, number],
          label: "FX WAR CHEST",
          value: "$42.9B RESERVES",
          accent: false,
          lineRed: false,
          dx: -130,
          dy: -140,
        },
        {
          pt: [4.85, 3.25, 0.65] as [number, number, number],
          label: "JULY 1, 1994",
          value: "940M BILLS · R$ 1",
          accent: false,
          lineRed: true,
          dx: 105,
          dy: -85,
        },
      ];
    }
    return [
      {
        pt: [-2.6, 3.95, 0.2] as [number, number, number],
        label: "PAPER PAYMENT",
        value: "CR$ 648 → 2,750",
        accent: true,
        lineRed: true,
        dx: -330,
        dy: -95,
      },
      {
        pt: [-0.95, 3.32, -3.2] as [number, number, number],
        label: "CENTRAL BANK",
        value: "DAILY 1:1 USD",
        accent: false,
        lineRed: false,
        dx: -130,
        dy: -135,
      },
      {
        pt: [4.8, 3.68, 0.55] as [number, number, number],
        label: "VIRTUAL RULER",
        value: "1.00 URV FIXED",
        accent: false,
        lineRed: true,
        dx: 105,
        dy: -90,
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
    mode === "vault_swap"
      ? [
          { tag: "FX RESERVES", val: "$42.9B", accent: false },
          { tag: "NEW CASH", val: "940M BILLS", accent: true },
        ]
      : [
          { tag: "CRUZEIRO", val: "+325% JUMP", accent: true },
          { tag: "VIRTUAL URV", val: "1.00 FIXED", accent: false },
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
        <ambientLight intensity={0.85} color="#FFFFFF" />
        <hemisphereLight args={["#FFFFFF", "#ECEAE3", 0.7]} />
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
        <directionalLight position={[-10, 12, -8]} intensity={0.48} color="#F7FAFF" />

        {/* Seamless Transparent Shadow Catcher Floor — ZERO horizon seam on 16:9 or 9:16! */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.51, 0]} receiveShadow>
          <planeGeometry args={[500, 500]} />
          <shadowMaterial transparent opacity={0.14} />
        </mesh>

        <group position={GROUP_OFFSET} rotation={[0, yaw, 0]}>
          {mode === "vault_swap" ? (
            <VaultSwapScene localFrame={localFrame} fps={fps} />
          ) : (
            <DualClockScene localFrame={localFrame} fps={fps} />
          )}
        </group>
      </ThreeCanvas>

      {/* Safe-Margined Header Banner */}
      <div
        style={{
          position: "absolute",
          left: isCompact ? 64 : 88,
          top: isCompact ? 340 : 100,
          maxWidth: isCompact ? 832 : undefined,
          boxSizing: "border-box",
          backgroundColor: "rgba(253,253,251,0.96)",
          border: `3px solid ${NBE_COLORS.ink}`,
          borderLeft: `9px solid ${NBE_COLORS.red}`,
          padding: "12px 22px",
          boxShadow: "0 12px 26px rgba(17,17,17,0.14)",
          zIndex: 20,
        }}
      >
        <div
          style={{
            fontFamily: NBE_FONTS.condensed,
            fontSize: isCompact ? 30 : 34,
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
            fontSize: isCompact ? 12 : 13,
            fontWeight: 800,
            color: NBE_COLORS.red,
            letterSpacing: 1.5,
            marginTop: 5,
          }}
        >
          {subtitle}
        </div>
      </div>

      {/* Compact 9:16 Data Pills strictly inside SAFE_9X16 (left: 64, width: 832) */}
      {isCompact && (
        <div
          style={{
            position: "absolute",
            left: 64,
            width: 832,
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
                fontSize: 26,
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
