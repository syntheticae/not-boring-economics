import React, { useEffect, useMemo } from "react";
import { Edges } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { NBE_COLORS, NBE_FONTS } from "../../design/tokens";

export type HotellingCornerDioramaMode = "hard_corner_cluster" | "lease_siphon";

export interface HotellingCornerDioramaProps {
  width?: number;
  height?: number;
  mode?: HotellingCornerDioramaMode;
  title?: string;
  subtitle?: string;
  startFrame?: number;
  sweepDurationFrames?: number;
  zoomScale?: number;
  showCallouts?: boolean;
}

const TARGET_CLUSTER: [number, number, number] = [0.0, 2.15, 0.0];
const TARGET_SIPHON: [number, number, number] = [0.0, 2.35, 0.0];
const GROUP_OFFSET: [number, number, number] = [0, -0.5, 0];
const CARD_W = 286;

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

function computeCamera(localFrame: number, totalFrames: number, mode: HotellingCornerDioramaMode) {
  const t = Math.max(0, Math.min(1, localFrame / Math.max(1, totalFrames)));
  const s1 = Easing.out(Easing.cubic)(Math.min(1, t / 0.45));
  const s2 = Easing.inOut(Easing.sin)(Math.max(0, (t - 0.45) / 0.55));
  if (mode === "lease_siphon") {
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
    ctx.font = "800 27px monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(topText, 256, 66, 444);
    const mainPx = mainText.length >= 9 ? 62 : mainText.length >= 7 ? 72 : 82;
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

/** Architectural 3D Corner Pharmacy Building with parapet cross & awning. */
const CornerPharmacy3D: React.FC<{
  position: [number, number, number];
  wallColor: string;
  height: number;
}> = ({ position, wallColor, height }) => (
  <group position={position}>
    <mesh position={[0, height / 2, 0]} castShadow receiveShadow>
      <boxGeometry args={[2.35, height, 2.05]} />
      <meshStandardMaterial color={wallColor} roughness={0.44} />
      <Edges color="#111111" threshold={15} />
    </mesh>
    {/* Crisp White Storefront Window Band & Awning */}
    <mesh position={[0, height * 0.42, 1.05]} castShadow>
      <boxGeometry args={[1.75, 0.82, 0.08]} />
      <meshStandardMaterial color="#FDFDFB" roughness={0.28} />
      <Edges color="#111111" threshold={15} />
    </mesh>
    <mesh position={[0, height * 0.68, 1.15]} castShadow>
      <boxGeometry args={[1.95, 0.18, 0.36]} />
      <meshStandardMaterial color="#FFFFFF" roughness={0.35} />
      <Edges color="#111111" threshold={15} />
    </mesh>
    {/* White Parapet Cross Emblem */}
    <mesh position={[0, height + 0.28, 0.88]} castShadow>
      <boxGeometry args={[0.56, 0.18, 0.14]} />
      <meshStandardMaterial color="#FFFFFF" roughness={0.32} />
      <Edges color="#111111" threshold={15} />
    </mesh>
    <mesh position={[0, height + 0.28, 0.88]} castShadow>
      <boxGeometry args={[0.18, 0.56, 0.14]} />
      <meshStandardMaterial color="#FFFFFF" roughness={0.32} />
      <Edges color="#111111" threshold={15} />
    </mesh>
  </group>
);

const HardCornerClusterScene: React.FC<{ localFrame: number; fps: number }> = ({ localFrame, fps }) => {
  const grow = spring({ frame: localFrame, fps, config: { damping: 16, stiffness: 115 } });
  const storeH = 1.35 + grow * 1.35; // 2.70

  const texCorner = useMemo(() => makePlaqueTexture("SAME HARD CORNER", "20-YR NNN", "#D7261E", "#FFFFFF", "#FFFFFF"), []);
  const texEmptyL = useMemo(() => makePlaqueTexture("WEST SUBURB", "0 STORES", "#FDFDFB", "#111111", "#111111"), []);
  const texEmptyR = useMemo(() => makePlaqueTexture("EAST SUBURB", "0 STORES", "#FDFDFB", "#111111", "#111111"), []);

  useEffect(
    () => () => {
      texCorner.dispose();
      texEmptyL.dispose();
      texEmptyR.dispose();
    },
    [texCorner, texEmptyL, texEmptyR],
  );

  return (
    <group>
      {/* Bright Daylight 4-Way Suburban Roadway Pad */}
      <mesh position={[0, 0.05, 0.35]} receiveShadow>
        <boxGeometry args={[10.8, 0.1, 1.35]} />
        <meshStandardMaterial color="#DBD8CF" roughness={0.6} />
        <Edges color="#111111" threshold={15} />
      </mesh>
      <mesh position={[0, 0.06, 0.35]} receiveShadow>
        <boxGeometry args={[1.45, 0.11, 5.6]} />
        <meshStandardMaterial color="#DBD8CF" roughness={0.6} />
        <Edges color="#111111" threshold={15} />
      </mesh>

      {/* Center Jammed Twin Corner Pharmacies (Red vs Slate-Blue shoulder-to-shoulder) */}
      <CornerPharmacy3D position={[-1.35, 0.1, -1.15]} wallColor="#D7261E" height={storeH} />
      <CornerPharmacy3D position={[1.35, 0.1, -1.15]} wallColor="#1F3A60" height={storeH} />

      {/* Elevated Plaque over Jammed Twin Corner (raised high above both roofs) */}
      <mesh position={[0, storeH + 0.85, -1.35]} castShadow>
        <boxGeometry args={[0.22, 1.18, 0.22]} />
        <meshStandardMaterial color="#18181B" roughness={0.42} />
      </mesh>
      <mesh position={[0, storeH + 1.82, -1.35]} castShadow>
        <boxGeometry args={[2.55, 1.0, 0.18]} />
        <meshStandardMaterial color="#FFFFFF" map={texCorner} roughness={0.42} />
        <Edges color="#111111" threshold={15} />
      </mesh>

      {/* Left Vacant Neighborhood Pad */}
      <group position={[-4.55, 0.1, 1.45]}>
        <mesh position={[0, 0.18, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.25, 0.36, 1.75]} />
          <meshStandardMaterial color="#F3F0E8" roughness={0.5} />
          <Edges color="#111111" threshold={15} />
        </mesh>
        <mesh position={[0, 0.98, 0]} castShadow>
          <boxGeometry args={[2.0, 0.86, 0.16]} />
          <meshStandardMaterial color="#FFFFFF" map={texEmptyL} roughness={0.42} />
          <Edges color="#111111" threshold={15} />
        </mesh>
      </group>

      {/* Right Stranded Neighborhood Pad */}
      <group position={[4.55, 0.1, 1.45]}>
        <mesh position={[0, 0.18, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.25, 0.36, 1.75]} />
          <meshStandardMaterial color="#F3F0E8" roughness={0.5} />
          <Edges color="#111111" threshold={15} />
        </mesh>
        <mesh position={[0, 0.98, 0]} castShadow>
          <boxGeometry args={[2.05, 0.86, 0.16]} />
          <meshStandardMaterial color="#FFFFFF" map={texEmptyR} roughness={0.42} />
          <Edges color="#111111" threshold={15} />
        </mesh>
      </group>
    </group>
  );
};

const LeaseSiphonScene: React.FC<{ localFrame: number; fps: number }> = ({ localFrame, fps }) => {
  const grow = spring({ frame: localFrame, fps, config: { damping: 16, stiffness: 115 } });
  const cvsH = 1.4 + grow * 1.3; // 2.70
  const wbaH = 1.5 + grow * 1.45; // 2.95
  const rentH = 1.65 + grow * 1.95; // 3.60

  const texCvs = useMemo(() => makePlaqueTexture("CVS 10-K LEASES", "$15.38B", "#D7261E", "#FFFFFF", "#FFFFFF"), []);
  const texWba = useMemo(() => makePlaqueTexture("WBA 10-K LEASES", "$21.66B", "#1F3A60", "#FFFFFF", "#FFFFFF"), []);
  const texRent = useMemo(() => makePlaqueTexture("ANNUAL LEASE BILL", "$5.87B/YR", "#18181B", "#FFFFFF", "#D7261E"), []);

  useEffect(
    () => () => {
      texCvs.dispose();
      texWba.dispose();
      texRent.dispose();
    },
    [texCvs, texWba, texRent],
  );

  return (
    <group>
      {/* Left: CVS Storefront & Lease Pillar */}
      <group position={[-4.1, 0, 0.55]}>
        <CornerPharmacy3D position={[0, 0, 0]} wallColor="#D7261E" height={cvsH} />
        <mesh position={[0, cvsH + 1.05, -0.15]} castShadow>
          <boxGeometry args={[2.1, 0.9, 0.18]} />
          <meshStandardMaterial color="#FFFFFF" map={texCvs} roughness={0.42} />
          <Edges color="#111111" threshold={15} />
        </mesh>
      </group>

      {/* Center-Back: Walgreens Storefront & Lease Pillar */}
      <group position={[-1.05, 0, -2.55]}>
        <CornerPharmacy3D position={[0, 0, 0]} wallColor="#1F3A60" height={wbaH} />
        <mesh position={[0, wbaH + 1.05, -0.15]} castShadow>
          <boxGeometry args={[2.1, 0.9, 0.18]} />
          <meshStandardMaterial color="#FFFFFF" map={texWba} roughness={0.42} />
          <Edges color="#111111" threshold={15} />
        </mesh>
      </group>

      {/* Right: Towering Fixed-Lease Obligation Vault (elevated pedestal post well above GoldCoinStream) */}
      <group position={[3.95, 0, 0.45]}>
        <mesh position={[0, rentH / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.65, rentH, 2.25]} />
          <meshStandardMaterial color="#EAE7DF" roughness={0.44} />
          <Edges color="#111111" threshold={15} />
        </mesh>
        <mesh position={[0, rentH * 0.5, 1.15]} castShadow>
          <boxGeometry args={[1.95, rentH * 0.72, 0.1]} />
          <meshStandardMaterial color="#D7261E" roughness={0.38} />
          <Edges color="#111111" threshold={15} />
        </mesh>
        <mesh position={[0, rentH + 0.46, -0.15]} castShadow>
          <boxGeometry args={[0.24, 0.92, 0.24]} />
          <meshStandardMaterial color="#18181B" roughness={0.42} />
        </mesh>
        <mesh position={[0, rentH + 1.34, -0.15]} castShadow>
          <boxGeometry args={[2.35, 0.96, 0.18]} />
          <meshStandardMaterial color="#FFFFFF" map={texRent} roughness={0.42} />
          <Edges color="#111111" threshold={15} />
        </mesh>
      </group>

      {/* Twin Gold Coin Streams draining into mid-body of Rent Vault cleanly in front of / behind buildings */}
      <GoldCoinStream
        from={[-2.95, cvsH * 0.62, 1.55]}
        ctrl={[0.35, 2.55, 2.45]}
        to={[2.7, rentH * 0.56, 1.15]}
        frame={localFrame}
        count={6}
        speed={0.016}
      />
      <GoldCoinStream
        from={[0.1, wbaH * 0.65, -2.1]}
        ctrl={[2.15, 3.05, -0.95]}
        to={[2.85, rentH * 0.66, -0.2]}
        frame={localFrame + 14}
        count={6}
        speed={0.015}
      />
    </group>
  );
};

export const HotellingCornerDiorama: React.FC<HotellingCornerDioramaProps> = ({
  width = 1920,
  height = 1080,
  mode = "hard_corner_cluster",
  title =
    mode === "lease_siphon"
      ? "HOW 20-YEAR CORNER LEASES SIPHON $5.87B A YEAR FROM CVS & WALGREENS"
      : "INSIDE AMERICA'S 4-WAY HARD-CORNER PHARMACY CLUSTER TRAP",
  subtitle =
    mode === "lease_siphon"
      ? "SEC FORM 10-K / 10-Q (ASC 842) · $37.0B COMBINED LEASE LIABILITIES · 3,570+ SHUTTERED STORES"
      : "HOTELLING (1929) SPATIAL DUOPOLY · TWIN SIGNALIZED CORNERS · OUTER NEIGHBORHOODS LEFT EMPTY",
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
  const target = mode === "lease_siphon" ? TARGET_SIPHON : TARGET_CLUSTER;
  const yaw = interpolate(localFrame, [0, sweepDurationFrames], [-0.1, 0.11], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const calloutPins = useMemo(() => {
    if (!showCallouts || isCompact) return [];
    if (mode === "lease_siphon") {
      return [
        { pt: [-5.15, 4.18, 0.4] as [number, number, number], label: "CVS FY25 10-K LEASES", value: "$15.38B · $2.40B/YR", accent: false, lineRed: true, dx: -330, dy: -74 },
        { pt: [-1.05, 4.46, -2.7] as [number, number, number], label: "WBA 10-K / 10-Q LEASES", value: "$21.66B · $3.47B/YR", accent: false, lineRed: false, dx: -148, dy: -104 },
        { pt: [5.12, 5.38, 0.3] as [number, number, number], label: "LOCKED LEASE DRAIN", value: "$37.0B OBLIGATIONS", accent: true, lineRed: true, dx: 76, dy: -66 },
      ];
    }
    return [
      { pt: [-5.55, 0.65, 1.55] as [number, number, number], label: "OUTER RESIDENTIAL MILES", value: "0 PHARMACIES NEARBY", accent: false, lineRed: false, dx: -290, dy: 58 },
      { pt: [0.0, 5.05, -1.35] as [number, number, number], label: "SIGNALIZED HARD CORNER", value: "TWIN 20-YR LEASES", accent: true, lineRed: true, dx: -142, dy: -94 },
      { pt: [5.58, 0.65, 1.55] as [number, number, number], label: "HOTELLING PENALTY", value: "2.0× SHOPPER DRIVE", accent: false, lineRed: true, dx: 48, dy: 58 },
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
    mode === "lease_siphon"
      ? [
          { tag: "CVS + WBA LEASES", val: "$37.0B DEBT", accent: false },
          { tag: "ANNUAL RENT BILL", val: "$5.87B / YR", accent: true },
        ]
      : [
          { tag: "MARKET SHARE", val: "STILL 50 / 50", accent: false },
          { tag: "TRAVEL PENALTY", val: "2.0× DRIVE", accent: true },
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
          {mode === "lease_siphon" ? (
            <LeaseSiphonScene localFrame={localFrame} fps={fps} />
          ) : (
            <HardCornerClusterScene localFrame={localFrame} fps={fps} />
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
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: isCompact ? 27 : 34, fontWeight: 700, color: NBE_COLORS.ink, letterSpacing: 0.4, lineHeight: 1.0 }}>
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
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 12, fontWeight: 800, letterSpacing: 1.4, color: "rgba(255,255,255,0.85)" }}>{b.tag}</div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 32, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.02, marginTop: 2 }}>{b.val}</div>
            </div>
          ))}
        </div>
      )}

      {projected.length > 0 && (
        <svg width={width} height={height} style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 18 }}>
          {projected.map((p) => {
            const bx = Math.max(88, Math.min(width - CARD_W - 88, p.x + p.dx));
            const by = Math.max(228, Math.min(height - 135, p.y + p.dy));
            const anchorX = p.dx < 0 ? bx + CARD_W : bx;
            const anchorY = by + 28;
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
        const by = Math.max(228, Math.min(height - 135, p.y + p.dy));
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
