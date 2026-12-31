import React, { useEffect, useMemo } from "react";
import { Edges } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { NBE_COLORS, NBE_FONTS } from "../../design/tokens";

export type DollarAuctionDioramaMode = "bidder_trap" | "spectrum_overpay";

export interface DollarAuctionDioramaProps {
  width?: number;
  height?: number;
  mode?: DollarAuctionDioramaMode;
  title?: string;
  subtitle?: string;
  startFrame?: number;
  sweepDurationFrames?: number;
  zoomScale?: number;
  showCallouts?: boolean;
}

const TARGET_TRAP: [number, number, number] = [0.0, 2.5, 0.0];
const TARGET_SPECTRUM: [number, number, number] = [0.0, 2.95, 0.0];
const GROUP_OFFSET: [number, number, number] = [0, -0.5, 0];

/** Bright Daylight Studio IBL + ACESFilmic + PCFSoftShadowMap (anti-murk standard, luma >= 200). */
const SceneRendererSetup3D: React.FC<{ exposure?: number; envIntensity?: number }> = ({
  exposure = 1.22,
  envIntensity = 0.9,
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

function computeCamera(
  localFrame: number,
  totalFrames: number,
  mode: DollarAuctionDioramaMode,
) {
  const t = Math.max(0, Math.min(1, localFrame / Math.max(1, totalFrames)));
  const s1 = Easing.out(Easing.cubic)(Math.min(1, t / 0.45));
  const s2 = Easing.inOut(Easing.sin)(Math.max(0, (t - 0.45) / 0.55));
  if (mode === "spectrum_overpay") {
    return {
      pos: [
        interpolate(s1, [0, 1], [13.5, 12.2]) + interpolate(s2, [0, 1], [0, -0.9]),
        interpolate(s1, [0, 1], [9.5, 8.7]) + interpolate(s2, [0, 1], [0, -0.35]),
        interpolate(s1, [0, 1], [16.5, 15.1]) + interpolate(s2, [0, 1], [0, -0.8]),
      ] as [number, number, number],
      zoom: interpolate(s1, [0, 1], [70, 76]) + interpolate(s2, [0, 1], [0, 3]),
    };
  }
  return {
    pos: [
      interpolate(s1, [0, 1], [13.4, 12.1]) + interpolate(s2, [0, 1], [0, -0.85]),
      interpolate(s1, [0, 1], [9.3, 8.5]) + interpolate(s2, [0, 1], [0, -0.35]),
      interpolate(s1, [0, 1], [16.3, 15.0]) + interpolate(s2, [0, 1], [0, -0.75]),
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

function makeLabelTexture(text: string, bg: string, fg: string, border: string): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = border;
    ctx.lineWidth = 14;
    ctx.strokeRect(12, 12, 232, 232);
    ctx.fillStyle = fg;
    ctx.font = "900 112px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, 128, 134);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Animated metallic gold payment coins streaming along a quadratic arc (coins-only gold!). */
const CoinStream: React.FC<{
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

/** 3D Architectural Auction Paddle mounted atop an escalating bid column. */
const AuctionPaddle3D: React.FC<{
  position: [number, number, number];
  texture: THREE.CanvasTexture;
  bobY?: number;
}> = ({ position, texture, bobY = 0 }) => (
  <group position={[position[0], position[1] + bobY, position[2]]}>
    {/* Wooden handle */}
    <mesh position={[0, 0.45, 0]} castShadow>
      <boxGeometry args={[0.22, 0.9, 0.16]} />
      <meshStandardMaterial color="#C89B6E" roughness={0.55} />
      <Edges color="#111111" threshold={15} />
    </mesh>
    {/* Paddle head — pure #FFFFFF base so CanvasTexture renders un-tinted high-contrast numerals */}
    <mesh position={[0, 1.35, 0]} castShadow>
      <boxGeometry args={[1.28, 1.14, 0.18]} />
      <meshStandardMaterial color="#FFFFFF" map={texture} roughness={0.42} />
      <Edges color="#111111" threshold={15} />
    </mesh>
  </group>
);

/** Mode 1: Two rival bidders escalating tall crimson debt towers around a tiny fixed $1 pedestal. */
const BidderTrapScene: React.FC<{ localFrame: number; fps: number }> = ({ localFrame, fps }) => {
  const riseA = spring({ frame: localFrame, fps, config: { damping: 16, stiffness: 120 } });
  const riseB = spring({ frame: Math.max(0, localFrame - 8), fps, config: { damping: 16, stiffness: 120 } });
  const pulse = Math.sin(localFrame * 0.07) * 0.08;

  const tex42 = useMemo(() => makeLabelTexture("42", "#D7261E", "#FFFFFF", "#FFFFFF"), []);
  const tex17 = useMemo(() => makeLabelTexture("17", "#F7F4EC", "#111111", "#111111"), []);
  const texDollar = useMemo(() => makeLabelTexture("$1", "#DDE7D7", "#1C4028", "#1C4028"), []);

  useEffect(() => {
    return () => {
      tex42.dispose();
      tex17.dispose();
      texDollar.dispose();
    };
  }, [tex42, tex17, texDollar]);

  const towerH_A = 1.6 + riseA * 2.55; // $3.40 winning tower
  const towerH_B = 1.5 + riseB * 2.45; // $3.35 runner-up tower

  return (
    <group>
      {/* Center Fixed $1 Prize Pedestal — NEVER grows */}
      <group position={[0, 0, 1.3]}>
        <mesh position={[0, 0.55, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.15, 1.1, 1.55]} />
          <meshStandardMaterial color="#F2F1EB" roughness={0.5} />
          <Edges color="#111111" threshold={15} />
        </mesh>
        {/* Crisp $1 Bill Slab resting flat on pedestal */}
        <mesh position={[0, 1.16, 0]} rotation={[-Math.PI / 2, 0, 0]} castShadow>
          <planeGeometry args={[1.75, 0.92]} />
          <meshStandardMaterial map={texDollar} roughness={0.55} />
        </mesh>
      </group>

      {/* Left Escalation Tower: Bidder #42 ($3.40) */}
      <group position={[-3.3, 0, 0.2]}>
        <mesh position={[0, towerH_A / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.75, towerH_A, 1.75]} />
          <meshStandardMaterial color="#D7261E" roughness={0.42} />
          <Edges color="#111111" threshold={15} />
        </mesh>
        <AuctionPaddle3D
          position={[0, towerH_A, 0]}
          texture={tex42}
          bobY={pulse}
        />
      </group>

      {/* Right Escalation Tower: Bidder #17 ($3.35) — distinct slate charcoal with visible light edges */}
      <group position={[3.3, 0, 0.2]}>
        <mesh position={[0, towerH_B / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.75, towerH_B, 1.75]} />
          <meshStandardMaterial color="#303238" roughness={0.44} />
          <Edges color="#888C94" threshold={15} />
        </mesh>
        <AuctionPaddle3D
          position={[0, towerH_B, 0]}
          texture={tex17}
          bobY={-pulse}
        />
      </group>

      {/* Rear Auctioneer Vault receiving BOTH players' coins */}
      <group position={[0, 0, -2.9]}>
        <mesh position={[0, 1.45, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.4, 2.9, 1.9]} />
          <meshStandardMaterial color="#161618" roughness={0.42} />
          <Edges color="#6E7076" threshold={15} />
        </mesh>
        {/* Crimson ledger stripe on vault front */}
        <mesh position={[0, 2.55, 0.97]}>
          <boxGeometry args={[3.15, 0.34, 0.06]} />
          <meshStandardMaterial color="#D7261E" roughness={0.4} />
        </mesh>
      </group>

      {/* Dual Gold Coin Streams — BOTH Winner & Loser feed the Auctioneer Vault! */}
      <CoinStream
        from={[-2.9, towerH_A + 0.1, 0.0]}
        ctrl={[-1.7, towerH_A + 1.85, -1.6]}
        to={[-0.7, 2.95, -2.8]}
        frame={localFrame}
        count={6}
        speed={0.016}
      />
      <CoinStream
        from={[2.9, towerH_B + 0.1, 0.0]}
        ctrl={[1.7, towerH_B + 1.85, -1.6]}
        to={[0.7, 2.95, -2.8]}
        frame={localFrame + 18}
        count={6}
        speed={0.016}
      />
    </group>
  );
};

/** Mode 2: 2000 UK 3G £22.5B debt monolith vs 2013 4G (£2.3B) & 2021 5G (£1.38B) disciplined towers. */
const SpectrumOverpayScene: React.FC<{ localFrame: number; fps: number }> = ({ localFrame, fps }) => {
  const p = spring({ frame: localFrame, fps, config: { damping: 16, stiffness: 115 } });
  const h3G = 1.15 + p * 3.1; // towering £22.5B 3G monolith with >=70px top header clearance
  const hForecast = 0.72; // tiny £3.0B Treasury forecast plinth (labeled below!)
  const h4G = 0.56 + p * 0.42; // £2.3B 4G
  const h5G = 0.42 + p * 0.28; // £1.38B 5G

  return (
    <group>
      {/* Left: UK 3G Treasury Forecast Cap (£3.0B) */}
      <group position={[-4.5, 0, 1.3]}>
        <mesh position={[0, hForecast / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.35, hForecast, 1.35]} />
          <meshStandardMaterial color="#DCDAD2" roughness={0.55} />
          <Edges color="#111111" threshold={15} />
        </mesh>
      </group>

      <group position={[-2.1, 0, 0.1]}>
        <mesh position={[0, h3G / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.15, h3G, 2.15]} />
          <meshStandardMaterial color="#D7261E" roughness={0.4} />
          <Edges color="#111111" threshold={15} />
        </mesh>
        {/* Steel Telecom Mast atop the 3G Monolith */}
        <mesh position={[0, h3G + 0.85, 0]} castShadow>
          <cylinderGeometry args={[0.08, 0.22, 1.7, 8]} />
          <meshStandardMaterial color="#2A2A2A" metalness={0.35} roughness={0.35} />
          <Edges color="#666666" threshold={15} />
        </mesh>
        <mesh position={[0, h3G + 1.42, 0]} castShadow>
          <boxGeometry args={[0.92, 0.22, 0.22]} />
          <meshStandardMaterial color="#EAEAE4" roughness={0.4} />
          <Edges color="#111111" threshold={15} />
        </mesh>
      </group>

      {/* Right: Disciplined Post-Hangover Auctions — UK 4G (£2.3B) & UK 5G (£1.38B) */}
      <group position={[2.0, 0, 0.5]}>
        <mesh position={[0, h4G / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.65, h4G, 1.65]} />
          <meshStandardMaterial color="#32343A" roughness={0.46} />
          <Edges color="#888C94" threshold={15} />
        </mesh>
        <mesh position={[0, h4G + 0.85, 0]} castShadow>
          <cylinderGeometry args={[0.07, 0.18, 1.7, 8]} />
          <meshStandardMaterial color="#555555" roughness={0.4} />
        </mesh>
      </group>

      <group position={[4.3, 0, 0.9]}>
        <mesh position={[0, h5G / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.65, h5G, 1.65]} />
          <meshStandardMaterial color="#F2F1EB" roughness={0.5} />
          <Edges color="#111111" threshold={15} />
        </mesh>
        <mesh position={[0, h5G + 0.85, 0]} castShadow>
          <cylinderGeometry args={[0.07, 0.18, 1.7, 8]} />
          <meshStandardMaterial color="#555555" roughness={0.4} />
        </mesh>
      </group>

      {/* Rear Treasury Receiving Block */}
      <group position={[0.4, 0, -2.9]}>
        <mesh position={[0, 1.2, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.2, 2.4, 1.8]} />
          <meshStandardMaterial color="#18181B" roughness={0.44} />
          <Edges color="#6E7076" threshold={15} />
        </mesh>
        <mesh position={[0, 2.1, 0.92]}>
          <boxGeometry args={[2.9, 0.3, 0.06]} />
          <meshStandardMaterial color="#D7261E" roughness={0.4} />
        </mesh>
      </group>

      {/* Heavy Gold Coin Stream draining out of the £22.5B 3G monolith */}
      <CoinStream
        from={[-1.7, h3G + 0.2, -0.2]}
        ctrl={[-0.7, h3G + 1.35, -1.6]}
        to={[0.3, 2.45, -2.8]}
        frame={localFrame}
        count={7}
        speed={0.018}
      />
    </group>
  );
};

export const DollarAuctionDiorama: React.FC<DollarAuctionDioramaProps> = ({
  width = 1920,
  height = 1080,
  mode = "bidder_trap",
  title = "THE ALL-PAY ESCALATION ENGINE",
  subtitle = "BOTH WINNER & RUNNER-UP FEED THE AUCTIONEER",
  startFrame = 0,
  sweepDurationFrames = 420,
  zoomScale = 1,
  showCallouts = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - startFrame);
  const target = mode === "spectrum_overpay" ? TARGET_SPECTRUM : TARGET_TRAP;
  const cam = computeCamera(localFrame, sweepDurationFrames, mode);
  const effZoom = cam.zoom * zoomScale;
  const yaw = interpolate(localFrame, [0, sweepDurationFrames], [-0.14, 0.16], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const isCompact = width < 1200;
  const CARD_W = 248;

  const calloutPins = useMemo(() => {
    if (!showCallouts || isCompact) return [];
    if (mode === "spectrum_overpay") {
      return [
        {
          pt: [-3.15, 3.65, 0.1] as [number, number, number],
          label: "UK 3G (2000)",
          value: "£22.5B (7.5×)",
          accent: true,
          lineRed: true,
          dx: -340,
          dy: -30,
        },
        {
          pt: [-5.15, 0.55, 1.3] as [number, number, number],
          label: "FORECAST CAP",
          value: "£3.0B HIGH",
          accent: false,
          lineRed: false,
          dx: -305,
          dy: -24,
        },
        {
          pt: [0.4, 2.55, -2.9] as [number, number, number],
          label: "TREASURY HAUL",
          value: "150 ROUNDS",
          accent: false,
          lineRed: false,
          dx: 130,
          dy: -72,
        },
        {
          pt: [5.05, 1.15, 0.9] as [number, number, number],
          label: "UK 5G (2021)",
          value: "£1.38B (-94%)",
          accent: false,
          lineRed: true,
          dx: 92,
          dy: -20,
        },
      ];
    }
    return [
      {
        pt: [-3.92, 5.45, 0.2] as [number, number, number],
        label: "WINNER #42",
        value: "PAYS $3.40 (-$2.40)",
        accent: true,
        lineRed: true,
        dx: -335,
        dy: -26,
      },
      {
        pt: [-1.05, 0.85, 1.3] as [number, number, number],
        label: "FIXED PRIZE",
        value: "$1.00 BILL",
        accent: false,
        lineRed: false,
        dx: -395,
        dy: 46,
      },
      {
        pt: [3.92, 5.25, 0.2] as [number, number, number],
        label: "LOSER #17",
        value: "PAYS $3.35 (GETS $0)",
        accent: true,
        lineRed: true,
        dx: 105,
        dy: -26,
      },
    ];
  }, [showCallouts, isCompact, mode]);

  const projected = calloutPins.map((pin) => {
    const p2d = projectLocal(pin.pt, yaw, cam.pos, effZoom, width, height, target);
    return { ...pin, x: p2d.x, y: p2d.y };
  });

  const compactBadges =
    mode === "spectrum_overpay"
      ? [
          { tag: "UK 3G (2000)", val: "£22.5B", accent: true },
          { tag: "UK 5G (2021)", val: "£1.38B (-94%)", accent: false },
        ]
      : [
          { tag: "WINNER #42", val: "$3.40 (-$2.40)", accent: true },
          { tag: "LOSER #17", val: "$3.35 ($0)", accent: false },
        ];

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        backgroundColor: "#F5F5F0",
        overflow: "hidden",
      }}
    >
      <ThreeCanvas
        width={width}
        height={height}
        orthographic
        shadows
        dpr={[1, 1.5]}
        camera={{ position: cam.pos, zoom: effZoom, near: 0.1, far: 100 }}
        style={{ backgroundColor: "#F5F5F0" }}
      >
        <color attach="background" args={["#F5F5F0"]} />
        <SceneRendererSetup3D exposure={1.22} envIntensity={0.9} />
        <CamSync pos={cam.pos} zoom={effZoom} target={target} />

        {/* Bright Studio 3-Point Lighting Rig */}
        <ambientLight intensity={0.82} color="#FFFFFF" />
        <hemisphereLight args={["#FFFFFF", "#ECEAE3", 0.68]} />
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

        {/* Seamless Transparent Shadow Catcher Floor — ZERO horizon seam at any aspect ratio! */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.51, 0]} receiveShadow>
          <planeGeometry args={[500, 500]} />
          <shadowMaterial transparent opacity={0.14} />
        </mesh>

        <group position={GROUP_OFFSET} rotation={[0, yaw, 0]}>
          {mode === "spectrum_overpay" ? (
            <SpectrumOverpayScene localFrame={localFrame} fps={fps} />
          ) : (
            <BidderTrapScene localFrame={localFrame} fps={fps} />
          )}
        </group>
      </ThreeCanvas>

      {/* Safe-Margined 16:9 / 9:16 Header Banner (top >= 100 on 16:9, inside SAFE_9X16 on 9:16!) */}
      <div
        style={{
          position: "absolute",
          left: isCompact ? 64 : 88,
          top: isCompact ? 340 : 100,
          backgroundColor: "rgba(253,253,251,0.96)",
          border: `3px solid ${NBE_COLORS.ink}`,
          borderLeft: `9px solid ${NBE_COLORS.red}`,
          padding: isCompact ? "12px 20px" : "12px 22px",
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

      {/* Compact 9:16 Floating Data Pills cleanly below Header Banner inside SAFE_9X16 */}
      {isCompact && (
        <div
          style={{
            position: "absolute",
            left: 64,
            right: 64,
            top: 454,
            display: "flex",
            justifyContent: "space-between",
            gap: 16,
            zIndex: 20,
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

      {/* Deterministic Projected 3D->2D Callout Pins (flush border attachment, zero overshoot) */}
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
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={6}
                  fill={strokeColor}
                  stroke="#FFFFFF"
                  strokeWidth={2}
                />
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
