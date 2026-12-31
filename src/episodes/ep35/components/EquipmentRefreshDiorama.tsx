import React, { useEffect, useMemo } from "react";
import { Edges } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import {
  DioramaEditorialLayer,
  type DioramaEditorialLayerProps,
} from "../../../components/nbe/DioramaEditorialLayer";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";

export type EquipmentDioramaMode = "refresh_cycle" | "hq_margin";

export interface EquipmentRefreshDioramaProps {
  width?: number;
  height?: number;
  mode?: EquipmentDioramaMode;
  title?: string;
  subtitle?: string;
  startFrame?: number;
  sweepDurationFrames?: number;
  zoomScale?: number;
  showCallouts?: boolean;
  showLedgerGrid?: boolean;
  editorialLayer?: Omit<DioramaEditorialLayerProps, "width" | "height" | "localFrame">;
}

const TARGET_CENTER: [number, number, number] = [0.0, 1.15, 0.0];

const BrightStudioSetup3D: React.FC<{ exposure?: number; envIntensity?: number }> = ({
  exposure = 1.36,
  envIntensity = 1.02,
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

function computeCamera(localFrame: number, totalFrames: number, mode: EquipmentDioramaMode) {
  const t = Math.max(0, Math.min(1, localFrame / Math.max(1, totalFrames)));
  const s1 = Easing.out(Easing.cubic)(Math.min(1, t / 0.35));
  const s2 = Easing.inOut(Easing.sin)(Math.max(0, Math.min(1, (t - 0.35) / 0.35)));
  const s3 = Easing.inOut(Easing.cubic)(Math.max(0, (t - 0.7) / 0.3));
  if (mode === "hq_margin") {
    return {
      pos: [
        interpolate(s1, [0, 1], [10.8, 8.8]) + interpolate(s2, [0, 1], [0, -1.3]) + interpolate(s3, [0, 1], [0, 0.6]),
        interpolate(s1, [0, 1], [9.2, 8.2]) + interpolate(s2, [0, 1], [0, -0.3]) + interpolate(s3, [0, 1], [0, 0.2]),
        interpolate(s1, [0, 1], [14.2, 12.4]) + interpolate(s2, [0, 1], [0, -0.5]) + interpolate(s3, [0, 1], [0, 0.4]),
      ] as [number, number, number],
      zoom: interpolate(s1, [0, 1], [56, 62]) + interpolate(s2, [0, 1], [0, 2.5]) + interpolate(s3, [0, 1], [0, -1.0]),
    };
  }
  return {
    pos: [
      interpolate(s1, [0, 1], [11.6, 9.2]) + interpolate(s2, [0, 1], [0, -1.6]) + interpolate(s3, [0, 1], [0, 0.8]),
      interpolate(s1, [0, 1], [9.5, 8.4]) + interpolate(s2, [0, 1], [0, -0.35]) + interpolate(s3, [0, 1], [0, 0.25]),
      interpolate(s1, [0, 1], [14.8, 12.6]) + interpolate(s2, [0, 1], [0, -0.6]) + interpolate(s3, [0, 1], [0, 0.5]),
    ] as [number, number, number],
    zoom: interpolate(s1, [0, 1], [54, 60]) + interpolate(s2, [0, 1], [0, 3.0]) + interpolate(s3, [0, 1], [0, -1.0]),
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
    ctx.font = "800 28px monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(topText, 256, 72, 456);
    const mainPx = mainText.length >= 11 ? 52 : 64;
    ctx.font = `900 ${mainPx}px sans-serif`;
    ctx.fillText(mainText, 256, 166, 456);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/** Articulated 3D Commercial Gym Treadmill (strictly matte charcoal/silver/crimson — zero cyanotype blue). */
const TreadmillUnit3D: React.FC<{
  position: [number, number, number];
  rotationY?: number;
  scale?: number;
  accentColor?: string;
  beltOffset?: number;
}> = ({ position, rotationY = 0, scale = 1, accentColor = "#D7261E", beltOffset = 0 }) => (
  <group position={position} rotation={[0, rotationY, 0]} scale={[scale, scale, scale]}>
    {/* Base deck */}
    <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
      <boxGeometry args={[1.65, 0.18, 0.78]} />
      <meshStandardMaterial color="#2A2D34" roughness={0.42} metalness={0.35} />
      <Edges color="#111111" threshold={24} />
    </mesh>
    {/* Running belt with subtle moving tread bars */}
    <mesh position={[0.04, 0.24, 0]} receiveShadow>
      <boxGeometry args={[1.38, 0.03, 0.56]} />
      <meshStandardMaterial color="#17191E" roughness={0.78} metalness={0.08} />
    </mesh>
    {[-0.45, -0.15, 0.15, 0.45].map((bx, i) => {
      const shifted = (((bx + beltOffset + 0.6) % 1.2) + 1.2) % 1.2 - 0.6;
      return (
        <mesh key={i} position={[shifted, 0.26, 0]}>
          <boxGeometry args={[0.05, 0.012, 0.52]} />
          <meshStandardMaterial color="#585D66" roughness={0.6} />
        </mesh>
      );
    })}
    {/* Motor hood front */}
    <mesh position={[-0.66, 0.28, 0]} castShadow receiveShadow>
      <boxGeometry args={[0.38, 0.24, 0.72]} />
      <meshStandardMaterial color="#D8D6D0" roughness={0.34} metalness={0.28} />
      <Edges color="#111111" threshold={24} />
    </mesh>
    {/* Twin uprights */}
    <mesh position={[-0.62, 0.84, -0.31]} rotation={[0, 0, -0.14]} castShadow>
      <boxGeometry args={[0.11, 1.12, 0.09]} />
      <meshStandardMaterial color="#3A3E47" roughness={0.35} metalness={0.45} />
      <Edges color="#111111" threshold={24} />
    </mesh>
    <mesh position={[-0.62, 0.84, 0.31]} rotation={[0, 0, -0.14]} castShadow>
      <boxGeometry args={[0.11, 1.12, 0.09]} />
      <meshStandardMaterial color="#3A3E47" roughness={0.35} metalness={0.45} />
      <Edges color="#111111" threshold={24} />
    </mesh>
    {/* Console head */}
    <mesh position={[-0.54, 1.38, 0]} rotation={[0, 0, -0.45]} castShadow>
      <boxGeometry args={[0.14, 0.44, 0.72]} />
      <meshStandardMaterial color="#23262D" roughness={0.38} metalness={0.3} />
      <Edges color="#111111" threshold={24} />
    </mesh>
    {/* Accent telemetry bar on console */}
    <mesh position={[-0.46, 1.42, 0]} rotation={[0, 0, -0.45]}>
      <boxGeometry args={[0.02, 0.14, 0.56]} />
      <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={0.28} roughness={0.3} />
    </mesh>
  </group>
);

/** Gleaming 3D Gold Margin Coins (strictly 3D coins per NBE firewall). */
const GoldCoinStack: React.FC<{ position: [number, number, number]; count: number; frame: number; phase?: number }> = ({
  position,
  count,
  frame,
  phase = 0,
}) => (
  <group position={position}>
    {Array.from({ length: count }).map((_, i) => {
      const bob = Math.sin(frame * 0.1 + phase + i * 0.35) * 0.015;
      return (
        <mesh key={i} position={[0, 0.12 + i * 0.15 + bob, 0]} castShadow>
          <cylinderGeometry args={[0.36, 0.36, 0.11, 20]} />
          <meshStandardMaterial
            color="#F5B800"
            emissive="#A67400"
            emissiveIntensity={0.42}
            roughness={0.28}
            metalness={0.35}
          />
          <Edges color="#7D5600" threshold={25} />
        </mesh>
      );
    })}
  </group>
);

/** High-clearance arcing 3D coin conduit routed well above architectural plaques. */
const CoinFlowArc: React.FC<{
  from: [number, number, number];
  ctrl: [number, number, number];
  to: [number, number, number];
  frame: number;
  count?: number;
  speed?: number;
}> = ({ from, ctrl, to, frame, count = 6, speed = 0.014 }) => (
  <group>
    {Array.from({ length: count }).map((_, i) => {
      const rawT = (frame * speed + i / count) % 1;
      const omt = 1 - rawT;
      const x = omt * omt * from[0] + 2 * omt * rawT * ctrl[0] + rawT * rawT * to[0];
      const y = omt * omt * from[1] + 2 * omt * rawT * ctrl[1] + rawT * rawT * to[1];
      const z = omt * omt * from[2] + 2 * omt * rawT * ctrl[2] + rawT * rawT * to[2];
      return (
        <mesh key={i} position={[x, y, z]} rotation={[Math.PI / 2, frame * 0.08 + i, 0]} castShadow>
          <cylinderGeometry args={[0.24, 0.24, 0.09, 18]} />
          <meshStandardMaterial color="#F5B800" emissive="#A67400" emissiveIntensity={0.42} roughness={0.26} metalness={0.36} />
        </mesh>
      );
    })}
  </group>
);

const EquipmentRefreshScene: React.FC<{
  localFrame: number;
  totalFrames: number;
  mode: EquipmentDioramaMode;
  zoomScale: number;
}> = ({ localFrame, totalFrames, mode, zoomScale }) => {
  const cam = computeCamera(localFrame, totalFrames, mode);

  const floorPlaque = useMemo(
    () => makePlaqueTexture("2,604 FRANCHISES", "5-9 YR CYCLE", "#FAFAF7", "#111111", "#111111"),
    []
  );
  const hqPlaque = useMemo(
    () => makePlaqueTexture("PLNT EQUIPMENT", "$310.1M SALES", "#D7261E", "#FFFFFF", "#111111"),
    []
  );

  useEffect(() => {
    return () => {
      floorPlaque.dispose();
      hqPlaque.dispose();
    };
  }, [floorPlaque, hqPlaque]);

  // Continuous shipping dolly carrying fresh replacement treadmill from HQ (right) -> Franchise Floor (left)
  const shipT = (localFrame * 0.0062) % 1;
  const dollyX = interpolate(shipT, [0, 1], [1.95, -1.85]);
  const beltSlide = localFrame * 0.012;
  const clockAngle = -localFrame * 0.055;

  return (
    <>
      <color attach="background" args={["#FAFAF7"]} />
      <BrightStudioSetup3D exposure={1.36} envIntensity={1.02} />
      <CamSync pos={cam.pos} zoom={cam.zoom * zoomScale} target={TARGET_CENTER} />

      <hemisphereLight args={["#FFFFFF", "#F2EFE7", 1.24]} />
      <directionalLight
        position={[11, 18, 12]}
        intensity={1.55}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={1}
        shadow-camera-far={42}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
        shadow-bias={-0.0005}
      />
      <directionalLight position={[-10, 11, -8]} intensity={0.68} color="#FFFDF8" />

      {/* Bright Editorial Floor Base */}
      <mesh position={[0, -0.08, 0]} receiveShadow>
        <boxGeometry args={[18, 0.16, 13]} />
        <meshStandardMaterial color="#F6F3EC" roughness={0.86} metalness={0.02} />
      </mesh>

      {/* LEFT PLATFORM: Franchisee Club Floor (Empty Treadmill Row) */}
      <group position={[-3.35, 0, 0.15]}>
        <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.9, 0.28, 4.4]} />
          <meshStandardMaterial color="#EAE6DC" roughness={0.68} metalness={0.06} />
          <Edges color="#111111" threshold={25} />
        </mesh>
        {/* 3 Empty Commercial Treadmills lined along the club floor */}
        <TreadmillUnit3D position={[-0.55, 0.28, -1.2]} scale={0.92} accentColor="#8E939E" beltOffset={beltSlide} />
        <TreadmillUnit3D position={[-0.55, 0.28, 0.1]} scale={0.92} accentColor="#8E939E" beltOffset={beltSlide + 0.3} />
        <TreadmillUnit3D position={[-0.55, 0.28, 1.38]} scale={0.92} accentColor="#D7261E" beltOffset={beltSlide + 0.6} />

        {/* Architectural Replacement Clock Tower (5-9 Yr Mandatory Timer) */}
        <group position={[1.25, 0.28, -1.45]}>
          <mesh position={[0, 0.9, 0]} castShadow>
            <boxGeometry args={[0.38, 1.8, 0.38]} />
            <meshStandardMaterial color="#FAFAF7" roughness={0.4} />
            <Edges color="#111111" threshold={25} />
          </mesh>
          <mesh position={[0, 1.85, 0.21]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.42, 0.42, 0.12, 24]} />
            <meshStandardMaterial color="#D7261E" roughness={0.32} />
            <Edges color="#111111" threshold={25} />
          </mesh>
          {/* Rotating clock hand */}
          <group position={[0, 1.85, 0.29]} rotation={[0, 0, clockAngle]}>
            <mesh position={[0, 0.14, 0]}>
              <boxGeometry args={[0.06, 0.3, 0.04]} />
              <meshStandardMaterial color="#FFFFFF" roughness={0.25} />
            </mesh>
          </group>
        </group>

        {/* Front Left Architectural Plaque */}
        <mesh position={[0, 0.72, 2.24]} castShadow>
          <boxGeometry args={[2.55, 1.05, 0.1]} />
          <meshStandardMaterial map={floorPlaque} roughness={0.35} />
          <Edges color="#111111" threshold={25} />
        </mesh>
      </group>

      {/* CENTER CONVEYOR BRIDGE: Mandatory New-Equipment Delivery Rail */}
      <group position={[0, 0.12, 0.8]}>
        <mesh position={[0, 0.06, 0]} receiveShadow castShadow>
          <boxGeometry args={[4.4, 0.12, 1.35]} />
          <meshStandardMaterial color="#D5D2CA" roughness={0.45} metalness={0.25} />
          <Edges color="#111111" threshold={25} />
        </mesh>
        {/* Sliding Crimson Delivery Pallet + Fresh Branded Treadmill */}
        <group position={[dollyX, 0.16, 0]}>
          <mesh position={[0, 0.06, 0]} castShadow>
            <boxGeometry args={[1.42, 0.12, 0.92]} />
            <meshStandardMaterial color="#D7261E" roughness={0.36} metalness={0.12} />
            <Edges color="#111111" threshold={25} />
          </mesh>
          <TreadmillUnit3D position={[0.05, 0.12, 0]} scale={0.72} accentColor="#D7261E" beltOffset={0} />
        </group>
      </group>

      {/* RIGHT PLATFORM: Planet Fitness HQ Captive Equipment Hub */}
      <group position={[3.35, 0, -0.05]}>
        <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.7, 0.28, 4.4]} />
          <meshStandardMaterial color="#EAE6DC" roughness={0.68} metalness={0.06} />
          <Edges color="#111111" threshold={25} />
        </mesh>
        {/* Architectural Warehouse Hub Block */}
        <mesh position={[0.35, 1.25, -0.75]} castShadow receiveShadow>
          <boxGeometry args={[2.45, 1.95, 1.95]} />
          <meshStandardMaterial color="#F7F5EE" roughness={0.38} metalness={0.08} />
          <Edges color="#111111" threshold={25} />
        </mesh>
        {/* Crimson Editorial Roof Cap */}
        <mesh position={[0.35, 2.34, -0.75]} castShadow>
          <boxGeometry args={[2.58, 0.24, 2.08]} />
          <meshStandardMaterial color="#D7261E" roughness={0.35} metalness={0.1} />
          <Edges color="#111111" threshold={25} />
        </mesh>
        {/* Gleaming 3D Gold Margin Coin Stacks (31.2% Gross Margin / $94.5M Seg. EBITDA) */}
        <GoldCoinStack position={[-0.95, 0.28, 0.85]} count={8} frame={localFrame} phase={0.2} />
        <GoldCoinStack position={[0.0, 0.28, 0.95]} count={6} frame={localFrame} phase={1.4} />
        <GoldCoinStack position={[0.92, 0.28, 0.78]} count={5} frame={localFrame} phase={2.5} />

        {/* Front Right Architectural Plaque */}
        <mesh position={[0, 0.72, 2.24]} castShadow>
          <boxGeometry args={[2.55, 1.05, 0.1]} />
          <meshStandardMaterial map={hqPlaque} roughness={0.35} />
          <Edges color="#111111" threshold={25} />
        </mesh>
      </group>

      {/* High-Clearance 3D Gold Cash Flow Arc (Franchise Floor -> PLNT HQ Hub, routed at z=-0.95 well behind front plaques!) */}
      <CoinFlowArc
        from={[-2.1, 1.9, -0.85]}
        ctrl={[0.0, 4.35, -1.25]}
        to={[2.5, 2.45, -0.65]}
        frame={localFrame}
        count={6}
        speed={0.014}
      />
    </>
  );
};

export const EquipmentRefreshDiorama: React.FC<EquipmentRefreshDioramaProps> = ({
  width = 1920,
  height = 1080,
  mode = "refresh_cycle",
  title = "Mandatory 5–9 Year Equipment Replacement Engine",
  subtitle = "PLNT FY2025 Form 10-K · $310.1M Equipment Sales · 31.2% Gross Margin · 87.8% of YoY Growth From Re-Equips",
  startFrame = 0,
  sweepDurationFrames = 560,
  zoomScale = 1,
  showCallouts = true,
  showLedgerGrid = true,
  editorialLayer,
}) => {
  const frame = useCurrentFrame();
  const { width: cfgW, height: cfgH } = useVideoConfig();
  const W = width ?? cfgW;
  const H = height ?? cfgH;
  const localFrame = Math.max(0, frame - startFrame);

  return (
    <div style={{ position: "relative", width: W, height: H, backgroundColor: NBE_COLORS.paper, overflow: "hidden" }}>
      <ThreeCanvas
        orthographic
        width={W}
        height={H}
        shadows
        camera={{ position: [11.6, 9.5, 14.8], zoom: 54 * zoomScale, near: 0.1, far: 140 }}
        style={{ position: "absolute", inset: 0 }}
      >
        <EquipmentRefreshScene
          localFrame={localFrame}
          totalFrames={sweepDurationFrames}
          mode={mode}
          zoomScale={zoomScale}
        />
      </ThreeCanvas>

      {/* Editorial Header Plate */}
      {showCallouts && (
        <div
          style={{
            position: "absolute",
            top: 42,
            left: 56,
            right: 56,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              backgroundColor: "rgba(250,250,247,0.94)",
              borderLeft: `6px solid ${NBE_COLORS.red}`,
              borderTop: `1.5px solid ${NBE_COLORS.ink}`,
              borderRight: `1.5px solid ${NBE_COLORS.ink}`,
              borderBottom: `1.5px solid ${NBE_COLORS.ink}`,
              padding: "10px 18px",
              maxWidth: W < 1200 ? W - 120 : 960,
            }}
          >
            <div
              style={{
                fontFamily: NBE_FONTS.serif,
                fontSize: W < 1200 ? 28 : 34,
                fontWeight: 900,
                color: NBE_COLORS.ink,
                lineHeight: 1.08,
              }}
            >
              {title}
            </div>
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: W < 1200 ? 12 : 14,
                fontWeight: 700,
                color: NBE_COLORS.muted,
                marginTop: 4,
              }}
            >
              {subtitle}
            </div>
          </div>
        </div>
      )}

      {editorialLayer && (
        <DioramaEditorialLayer
          {...editorialLayer}
          width={W}
          height={H}
          localFrame={localFrame}
          showLedgerGrid={editorialLayer.showLedgerGrid ?? showLedgerGrid}
        />
      )}
    </div>
  );
};
