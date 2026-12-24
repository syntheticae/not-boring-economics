import React, { useEffect, useMemo } from "react";
import { Edges } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { NBE_COLORS, NBE_FONTS } from "../../design/tokens";

export type DemurrageVelocityDioramaMode = "hoard_vs_spend" | "overheat_ceiling";

export interface DemurrageVelocityDioramaProps {
  width?: number;
  height?: number;
  mode?: DemurrageVelocityDioramaMode;
  title?: string;
  subtitle?: string;
  startFrame?: number;
  sweepDurationFrames?: number;
  zoomScale?: number;
  showCallouts?: boolean;
}

const TARGET_HOARD: [number, number, number] = [0.0, 2.25, 0.0];
const TARGET_OVERHEAT: [number, number, number] = [0.0, 2.45, 0.0];
const GROUP_OFFSET: [number, number, number] = [0, -0.5, 0];

/** Bright Daylight Studio IBL + ACESFilmic + PCFSoftShadowMap (anti-murk standard, luma >= 210). */
const SceneRendererSetup3D: React.FC<{ exposure?: number; envIntensity?: number }> = ({
  exposure = 1.2,
  envIntensity = 0.88,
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
  mode: DemurrageVelocityDioramaMode,
) {
  const t = Math.max(0, Math.min(1, localFrame / Math.max(1, totalFrames)));
  const s1 = Easing.out(Easing.cubic)(Math.min(1, t / 0.45));
  const s2 = Easing.inOut(Easing.sin)(Math.max(0, (t - 0.45) / 0.55));
  if (mode === "overheat_ceiling") {
    return {
      pos: [
        interpolate(s1, [0, 1], [13.4, 12.2]) + interpolate(s2, [0, 1], [0, -0.85]),
        interpolate(s1, [0, 1], [9.4, 8.6]) + interpolate(s2, [0, 1], [0, -0.35]),
        interpolate(s1, [0, 1], [16.2, 15.0]) + interpolate(s2, [0, 1], [0, -0.75]),
      ] as [number, number, number],
      zoom: interpolate(s1, [0, 1], [72, 78]) + interpolate(s2, [0, 1], [0, 3]),
    };
  }
  return {
    pos: [
      interpolate(s1, [0, 1], [13.6, 12.4]) + interpolate(s2, [0, 1], [0, -0.9]),
      interpolate(s1, [0, 1], [9.2, 8.4]) + interpolate(s2, [0, 1], [0, -0.35]),
      interpolate(s1, [0, 1], [16.4, 15.2]) + interpolate(s2, [0, 1], [0, -0.8]),
    ] as [number, number, number],
    zoom: interpolate(s1, [0, 1], [72, 78]) + interpolate(s2, [0, 1], [0, 3]),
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

/** Studio-gold coin ring circulating briskly above the town square (gold ONLY inside 3D coins). */
const VelocityCoinLoop: React.FC<{
  center: [number, number, number];
  radiusX: number;
  radiusZ: number;
  y: number;
  count?: number;
  speed?: number;
}> = ({ center, radiusX, radiusZ, y, count = 9, speed = 0.045 }) => {
  const frame = useCurrentFrame();
  return (
    <group>
      {Array.from({ length: count }).map((_, i) => {
        const ang = frame * speed + (i / count) * Math.PI * 2;
        const x = center[0] + Math.cos(ang) * radiusX;
        const z = center[2] + Math.sin(ang) * radiusZ;
        const bob = Math.sin(ang * 2 + frame * 0.08) * 0.14;
        return (
          <mesh
            key={i}
            position={[x, y + bob, z]}
            rotation={[Math.PI / 2, ang + frame * 0.07, 0]}
            castShadow
          >
            <cylinderGeometry args={[0.24, 0.24, 0.09, 20]} />
            <meshStandardMaterial
              color={NBE_COLORS.dioramaGold}
              metalness={0.36}
              roughness={0.26}
              emissive="#7A5600"
              emissiveIntensity={0.26}
            />
            <Edges color="#8E6800" threshold={25} />
          </mesh>
        );
      })}
    </group>
  );
};

/** Small crisp architectural town shop/workshop block with pitched roof. */
const TownBlock: React.FC<{
  position: [number, number, number];
  width?: number;
  height?: number;
  depth?: number;
  wallColor?: string;
  roofColor?: string;
}> = ({
  position,
  width = 1.45,
  height = 1.55,
  depth = 1.35,
  wallColor = "#F2EFE7",
  roofColor = "#D7261E",
}) => (
  <group position={position}>
    <mesh position={[0, height / 2, 0]} castShadow receiveShadow>
      <boxGeometry args={[width, height, depth]} />
      <meshStandardMaterial color={wallColor} roughness={0.62} metalness={0.05} />
      <Edges color="#3A3A3A" threshold={20} />
    </mesh>
    <mesh position={[0, height + 0.34, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
      <coneGeometry args={[width * 0.78, 0.68, 4]} />
      <meshStandardMaterial color={roofColor} roughness={0.55} metalness={0.08} />
      <Edges color="#222222" threshold={20} />
    </mesh>
  </group>
);

const HoardVsSpendScene: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const pulse = 1 + Math.sin(localFrame * 0.08) * 0.03;

  return (
    <group>
      {/* Left Plinth: 0% Cash Hoarded Vault (Idle, Velocity ~ 1x) */}
      <group position={[-3.3, 0, 0]}>
        <mesh position={[0, 0.22, 0]} receiveShadow castShadow>
          <boxGeometry args={[4.2, 0.44, 4.2]} />
          <meshStandardMaterial color="#E6E4DD" roughness={0.75} metalness={0.05} />
          <Edges color="#5A5A5A" threshold={20} />
        </mesh>
        {/* Heavy Idle Vault Box */}
        <mesh position={[0, 1.55, -0.25]} castShadow receiveShadow>
          <boxGeometry args={[2.5, 2.2, 2.2]} />
          <meshStandardMaterial color="#7C8691" roughness={0.52} metalness={0.18} />
          <Edges color="#2A2F36" threshold={20} />
        </mesh>
        {/* Vault Circular Door Plate */}
        <mesh position={[0, 1.55, 0.9]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.68, 0.68, 0.14, 24]} />
          <meshStandardMaterial color="#4D5661" roughness={0.44} metalness={0.25} />
          <Edges color="#1D2126" threshold={20} />
        </mesh>
        {/* Static Trapped Green Banknote Stacks */}
        {[-0.62, 0.62].map((bx, i) => (
          <mesh key={i} position={[bx, 0.72, 1.38]} castShadow>
            <boxGeometry args={[0.88, 0.52, 0.56]} />
            <meshStandardMaterial color="#5E856A" roughness={0.65} metalness={0.04} />
            <Edges color="#263B2C" threshold={20} />
          </mesh>
        ))}
      </group>

      {/* Center Archival Divider Bar */}
      <mesh position={[0, 0.42, 0]} castShadow>
        <boxGeometry args={[0.14, 0.84, 4.6]} />
        <meshStandardMaterial color={NBE_COLORS.red} roughness={0.45} metalness={0.05} />
        <Edges color="#6B100C" threshold={20} />
      </mesh>

      {/* Right Plinth: -1%/mo Stamp Scrip Velocity Flywheel (9-10x) */}
      <group position={[3.3, 0, 0]}>
        <mesh position={[0, 0.22, 0]} receiveShadow castShadow>
          <boxGeometry args={[4.8, 0.44, 4.6]} />
          <meshStandardMaterial color="#EFECE3" roughness={0.72} metalness={0.04} />
          <Edges color="#444444" threshold={20} />
        </mesh>

        {/* Circular Crimson Velocity Track */}
        <mesh position={[0, 0.48, 0]} rotation={[Math.PI / 2, 0, 0]} receiveShadow>
          <torusGeometry args={[1.62, 0.11, 14, 48]} />
          <meshStandardMaterial color={NBE_COLORS.red} roughness={0.42} metalness={0.06} />
        </mesh>

        {/* Three Active Town Economy Nodes (Bakery, Workshop, Town Hall) */}
        <TownBlock position={[-1.45, 0.44, -1.1]} width={1.25} height={1.45} depth={1.15} wallColor="#FAF8F2" roofColor="#D7261E" />
        <TownBlock position={[1.45, 0.44, -1.1]} width={1.25} height={1.75} depth={1.15} wallColor="#F4F1E8" roofColor="#2D4A36" />
        <TownBlock position={[0, 0.44, 1.38]} width={1.45} height={1.55} depth={1.15} wallColor="#FFFFFF" roofColor="#D7261E" />

        {/* Central Rotating Stamp-Scrip Beacon */}
        <mesh position={[0, 1.35, 0]} scale={[pulse, pulse, pulse]} castShadow>
          <boxGeometry args={[0.72, 1.12, 0.72]} />
          <meshStandardMaterial color="#D7261E" roughness={0.38} metalness={0.08} />
          <Edges color="#FFFFFF" threshold={20} />
        </mesh>

        {/* Fast Kinetic Studio Gold Coin Ring */}
        <VelocityCoinLoop center={[0, 0, 0]} radiusX={1.62} radiusZ={1.55} y={2.55} count={9} speed={0.05} />
      </group>
    </group>
  );
};

const OverheatCeilingScene: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const heatWave = interpolate(Math.sin(localFrame * 0.065), [-1, 1], [0.85, 1.15]);

  return (
    <group>
      {/* Shared Daylight Pedestal */}
      <mesh position={[0, 0.22, 0]} receiveShadow castShadow>
        <boxGeometry args={[10.4, 0.44, 4.8]} />
        <meshStandardMaterial color="#EAE7DF" roughness={0.74} metalness={0.04} />
        <Edges color="#4A4A4A" threshold={20} />
      </mesh>

      {/* Left Side: Fixed Full-Capacity Output Factories (Q = Capped) */}
      <group position={[-2.6, 0.44, 0]}>
        {[-1.3, 0, 1.3].map((fx, i) => (
          <group key={i} position={[fx, 0, -0.35]}>
            <mesh position={[0, 1.05, 0]} castShadow receiveShadow>
              <boxGeometry args={[1.0, 2.1, 1.4]} />
              <meshStandardMaterial color="#D8D5CC" roughness={0.62} metalness={0.08} />
              <Edges color="#2C2C2C" threshold={20} />
            </mesh>
            {/* Smokestack */}
            <mesh position={[0.25, 2.35, -0.25]} castShadow>
              <cylinderGeometry args={[0.14, 0.18, 0.7, 16]} />
              <meshStandardMaterial color="#58616B" roughness={0.55} metalness={0.12} />
              <Edges color="#222222" threshold={20} />
            </mesh>
          </group>
        ))}
        {/* Hard Horizontal Capacity Ceiling Bar */}
        <mesh position={[0, 2.82, -0.35]} castShadow>
          <boxGeometry args={[4.1, 0.18, 1.75]} />
          <meshStandardMaterial color="#222222" roughness={0.48} metalness={0.15} />
          <Edges color="#FFFFFF" threshold={20} />
        </mesh>
      </group>

      {/* Right Side: Surging Crimson Price-Pressure Columns (P ↑↑) */}
      <group position={[2.6, 0.44, 0]}>
        {[
          { x: -1.35, h: 2.0 * heatWave },
          { x: 0, h: 3.1 * heatWave },
          { x: 1.35, h: 4.15 * heatWave },
        ].map((bar, i) => (
          <mesh key={i} position={[bar.x, bar.h / 2, 0]} castShadow>
            <boxGeometry args={[0.98, bar.h, 1.25]} />
            <meshStandardMaterial
              color={i === 2 ? NBE_COLORS.red : i === 1 ? "#E04A42" : "#EA7670"}
              roughness={0.42}
              metalness={0.06}
            />
            <Edges color="#5E100C" threshold={20} />
          </mesh>
        ))}
        {/* Hyper-fast Coins Flooding into Price Bars */}
        <VelocityCoinLoop center={[0, 0, 0]} radiusX={1.85} radiusZ={1.3} y={4.65} count={8} speed={0.068} />
      </group>
    </group>
  );
};

export const DemurrageVelocityDiorama: React.FC<DemurrageVelocityDioramaProps> = ({
  width = 1920,
  height = 1080,
  mode = "hoard_vs_spend",
  title,
  subtitle,
  startFrame = 0,
  sweepDurationFrames = 210,
  zoomScale = 1,
  showCallouts = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - startFrame);

  const cam = computeCamera(localFrame, sweepDurationFrames, mode);
  const zoom = cam.zoom * zoomScale;
  const target = mode === "overheat_ceiling" ? TARGET_OVERHEAT : TARGET_HOARD;
  const yaw = interpolate(Math.sin(localFrame * 0.016), [-1, 1], [-0.075, 0.075]);

  const callouts = useMemo(() => {
    if (!showCallouts) return [];
    const pts: Array<{ pt: [number, number, number]; label: string; sub: string; accent?: boolean }> =
      mode === "overheat_ceiling"
        ? [
            { pt: [-2.6, 3.35, -0.35], label: "OUTPUT Q: CAPPED", sub: "100% full employment" },
            { pt: [2.6, 5.55, 0.0], label: "PRICES P: SURGING", sub: "M × V↑ bids up prices", accent: true },
          ]
        : [
            { pt: [-3.3, 3.05, 0.0], label: "0% CASH VAULT", sub: "Hoarded · V ≈ 1×" },
            { pt: [3.3, 3.35, 0.0], label: "-1%/MO STAMP SCRIP", sub: "Spent fast · V = 9–10×", accent: true },
          ];
    return pts.map((c) => {
      const p = projectLocal(c.pt, yaw, cam.pos, zoom, width, height, target);
      return { ...c, x: p.x, y: p.y };
    });
  }, [showCallouts, mode, yaw, cam.pos, zoom, width, height, target]);

  const titleEnter = spring({
    frame: localFrame,
    fps,
    config: { damping: 16, stiffness: 200 },
  });

  return (
    <div
      style={{
        width,
        height,
        position: "relative",
        backgroundColor: NBE_COLORS.paper,
        overflow: "hidden",
      }}
    >
      <ThreeCanvas
        width={width}
        height={height}
        orthographic
        shadows
        camera={{ position: cam.pos, zoom, near: 0.1, far: 100 }}
        style={{ backgroundColor: NBE_COLORS.paper }}
      >
        <color attach="background" args={[NBE_COLORS.paper]} />
        <SceneRendererSetup3D exposure={1.2} envIntensity={0.88} />
        <CamSync pos={cam.pos} zoom={zoom} target={target} />

        {/* Bright Studio Daylight Lighting Rig */}
        <ambientLight intensity={0.78} color="#FFFDF7" />
        <directionalLight
          position={[11, 18, 12]}
          intensity={1.55}
          color="#FFFDF8"
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <directionalLight position={[-10, 10, -8]} intensity={0.62} color="#EAF2FF" />

        {/* Subtle Bright Archival Studio Floor */}
        <mesh position={[0, -0.52, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[140, 140]} />
          <meshStandardMaterial color={NBE_COLORS.paper} roughness={0.95} metalness={0.0} />
        </mesh>

        <group position={GROUP_OFFSET} rotation={[0, yaw, 0]}>
          {mode === "overheat_ceiling" ? (
            <OverheatCeilingScene localFrame={localFrame} />
          ) : (
            <HoardVsSpendScene localFrame={localFrame} />
          )}
        </group>
      </ThreeCanvas>

      {/* Clean Top Studio Header (top: 10 for generous 3D silhouette headroom) */}
      {title ? (
        <div
          style={{
            position: "absolute",
            top: 10,
            left: 56,
            right: 56,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            pointerEvents: "none",
            opacity: Math.min(1, titleEnter * 1.6),
            transform: `translateY(${((1 - titleEnter) * 14).toFixed(1)}px)`,
          }}
        >
          <div
            style={{
              backgroundColor: "rgba(253,253,251,0.95)",
              border: `2.5px solid ${NBE_COLORS.ink}`,
              borderLeft: `8px solid ${NBE_COLORS.red}`,
              padding: "10px 20px",
              boxShadow: "0 10px 24px rgba(17,17,17,0.12)",
            }}
          >
            <div
              style={{
                fontFamily: NBE_FONTS.serif,
                fontSize: width < 1200 ? 30 : 36,
                fontWeight: 900,
                color: NBE_COLORS.ink,
                lineHeight: 1.04,
              }}
            >
              {title}
            </div>
            {subtitle ? (
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: width < 1200 ? 13 : 15,
                  fontWeight: 700,
                  letterSpacing: 1.4,
                  color: NBE_COLORS.red,
                  marginTop: 4,
                }}
              >
                {subtitle}
              </div>
            ) : null}
          </div>
        </div>
      ) : null}

      {/* Deterministic Projected Callout Pins */}
      {callouts.map((c, idx) => {
        const clampedX = Math.max(190, Math.min(width - 190, c.x));
        const clampedY = Math.max(135, Math.min(height - 150, c.y - 42));
        return (
          <div
            key={idx}
            style={{
              position: "absolute",
              left: clampedX,
              top: clampedY,
              transform: "translate(-50%, -100%)",
              backgroundColor: c.accent ? NBE_COLORS.red : "rgba(17,17,17,0.92)",
              color: "#FFFFFF",
              border: `2px solid ${c.accent ? "#FFFFFF" : NBE_COLORS.red}`,
              padding: "8px 16px",
              boxShadow: "0 12px 26px rgba(17,17,17,0.22)",
              pointerEvents: "none",
              whiteSpace: "nowrap",
              zIndex: 20,
            }}
          >
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: width < 1200 ? 14 : 16,
                fontWeight: 800,
                letterSpacing: 1.3,
              }}
            >
              {c.label}
            </div>
            <div
              style={{
                fontFamily: NBE_FONTS.hand,
                fontSize: width < 1200 ? 24 : 28,
                fontWeight: 700,
                lineHeight: 1,
                color: c.accent ? "#FFFFFF" : "#F3D3CF",
                marginTop: 2,
              }}
            >
              {c.sub}
            </div>
          </div>
        );
      })}
    </div>
  );
};
