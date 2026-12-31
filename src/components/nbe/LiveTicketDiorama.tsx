import React, { useEffect, useMemo } from "react";
import { Edges } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { NBE_COLORS, NBE_FONTS } from "../../design/tokens";

export type LiveTicketDioramaMode = "fee_split" | "float_vault";

export interface LiveTicketDioramaProps {
  width?: number;
  height?: number;
  mode?: LiveTicketDioramaMode;
  title?: string;
  subtitle?: string;
  startFrame?: number;
  sweepDurationFrames?: number;
  zoomScale?: number;
  showCallouts?: boolean;
}

const FEE_TARGET: [number, number, number] = [0.05, 1.05, 0.0];
const FLOAT_TARGET: [number, number, number] = [0.0, 1.25, 0.0];
const GROUP_OFFSET: [number, number, number] = [0, -0.25, 0];

/** Bright Daylight Studio IBL + ACESFilmic + PCFSoftShadowMap (anti-murk standard, luma >= 220). */
const SceneRendererSetup3D: React.FC<{ exposure?: number; envIntensity?: number }> = ({
  exposure = 1.15,
  envIntensity = 0.78,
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

function computeCamera(localFrame: number, totalFrames: number, mode: LiveTicketDioramaMode) {
  const t = Math.max(0, Math.min(1, localFrame / Math.max(1, totalFrames)));
  const s1 = Easing.out(Easing.cubic)(Math.min(1, t / 0.45));
  const s2 = Easing.inOut(Easing.sin)(Math.max(0, (t - 0.45) / 0.55));
  if (mode === "float_vault") {
    return {
      pos: [
        interpolate(s1, [0, 1], [12.4, 11.2]) + interpolate(s2, [0, 1], [0, -1.0]),
        interpolate(s1, [0, 1], [8.8, 7.9]) + interpolate(s2, [0, 1], [0, -0.5]),
        interpolate(s1, [0, 1], [15.4, 14.0]) + interpolate(s2, [0, 1], [0, -0.8]),
      ] as [number, number, number],
      zoom: interpolate(s1, [0, 1], [86, 94]) + interpolate(s2, [0, 1], [0, 5]),
    };
  }
  return {
    pos: [
      interpolate(s1, [0, 1], [12.8, 11.6]) + interpolate(s2, [0, 1], [0, -1.2]),
      interpolate(s1, [0, 1], [9.4, 8.4]) + interpolate(s2, [0, 1], [0, -0.5]),
      interpolate(s1, [0, 1], [15.0, 13.7]) + interpolate(s2, [0, 1], [0, -0.9]),
    ] as [number, number, number],
    zoom: interpolate(s1, [0, 1], [88, 96]) + interpolate(s2, [0, 1], [0, 4]),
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

/** Animated studio-gold coin flowing smoothly along a track (gold ONLY inside 3D!). */
const CoinStream: React.FC<{
  count: number;
  from: [number, number, number];
  to: [number, number, number];
  arcHeight?: number;
  phaseOffset?: number;
  speed?: number;
  tSec: number;
}> = ({ count, from, to, arcHeight = 0.75, phaseOffset = 0, speed = 0.36, tSec }) => {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => {
        const u = ((tSec * speed + i / count + phaseOffset) % 1 + 1) % 1;
        const x = from[0] + (to[0] - from[0]) * u;
        const z = from[2] + (to[2] - from[2]) * u;
        const y = from[1] + (to[1] - from[1]) * u + Math.sin(u * Math.PI) * arcHeight;
        return (
          <mesh key={i} position={[x, y, z]} rotation={[Math.PI / 2, u * Math.PI * 2, 0]} castShadow>
            <cylinderGeometry args={[0.17, 0.17, 0.055, 20]} />
            <meshStandardMaterial
              color={NBE_COLORS.dioramaGoldBright}
              emissive="#A67400"
              emissiveIntensity={0.22}
              metalness={0.54}
              roughness={0.28}
            />
          </mesh>
        );
      })}
    </>
  );
};

/** Bright Studio 3D Mode 1: Concert Stage (0.4%) -> Ticketmaster Gate (29.2%) & Sponsorship Tower (58.2%). */
const FeeSplitScene: React.FC<{ tSec: number; yaw: number }> = ({ tSec, yaw }) => {
  const pulse = 1 + Math.sin(tSec * 2.2) * 0.02;
  return (
    <group position={GROUP_OFFSET} rotation={[0, yaw, 0]}>
      {/* Warm architectural studio plinth */}
      <mesh position={[0, -0.14, 0]} receiveShadow>
        <boxGeometry args={[8.6, 0.28, 5.4]} />
        <meshStandardMaterial color={NBE_COLORS.dioramaFloor} roughness={0.85} metalness={0.02} />
        <Edges color={NBE_COLORS.dioramaEdge} threshold={15} />
      </mesh>
      <mesh position={[0, -0.34, 0]} receiveShadow>
        <boxGeometry args={[8.9, 0.16, 5.7]} />
        <meshStandardMaterial color={NBE_COLORS.dioramaSlab} roughness={0.9} metalness={0.02} />
        <Edges color={NBE_COLORS.dioramaEdge} threshold={15} />
      </mesh>

      {/* LEFT: Huge low-margin Concert Amphitheater ($20.86B / 0.4% GAAP OI) */}
      <group position={[-2.55, 0, 0.1]}>
        <mesh position={[0, 0.22, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.5, 0.44, 3.0]} />
          <meshStandardMaterial color="#E6E4DC" roughness={0.78} metalness={0.05} />
          <Edges color={NBE_COLORS.dioramaEdge} threshold={15} />
        </mesh>
        {/* Stepped seating tiers */}
        {[0, 1, 2].map((tier) => (
          <mesh key={tier} position={[-0.18 - tier * 0.24, 0.52 + tier * 0.22, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.9 - tier * 0.32, 0.22, 2.5 - tier * 0.22]} />
            <meshStandardMaterial color={tier === 2 ? "#D8D6CE" : "#ECEAE2"} roughness={0.82} />
            <Edges color={NBE_COLORS.dioramaEdge} threshold={15} />
          </mesh>
        ))}
        {/* Stage canopy */}
        <mesh position={[0.92, 0.92, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.42, 0.96, 2.1]} />
          <meshStandardMaterial color={NBE_COLORS.dioramaCheckout} roughness={0.5} metalness={0.25} />
          <Edges color={NBE_COLORS.dioramaEdge} threshold={15} />
        </mesh>
        <mesh position={[0.68, 1.44, 0]} castShadow>
          <boxGeometry args={[0.98, 0.12, 2.24]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.6} />
          <Edges color={NBE_COLORS.dioramaEdge} threshold={15} />
        </mesh>
      </group>

      {/* CENTER: Tall Signal Red Ticketmaster Turnstile Tower ($899M GAAP OI, 29.2%) */}
      <group position={[0.35, 0, -0.25]}>
        <mesh position={[0, 1.18 * pulse, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.55, 2.36 * pulse, 1.85]} />
          <meshStandardMaterial color={NBE_COLORS.red} roughness={0.42} metalness={0.08} />
          <Edges color={NBE_COLORS.dioramaEdge} threshold={15} />
        </mesh>
        {/* Perforated ticket slot crown */}
        <mesh position={[0, 2.48 * pulse, 0]} castShadow>
          <boxGeometry args={[1.72, 0.22, 2.02]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.55} />
          <Edges color={NBE_COLORS.dioramaEdge} threshold={15} />
        </mesh>
        {/* Turnstile walkway arch */}
        <mesh position={[-0.78, 0.45, 0.55]} castShadow>
          <boxGeometry args={[0.32, 0.9, 0.32]} />
          <meshStandardMaterial color={NBE_COLORS.dioramaCheckout} roughness={0.4} metalness={0.3} />
          <Edges color={NBE_COLORS.dioramaEdge} threshold={15} />
        </mesh>
      </group>

      {/* RIGHT: Ultra-tall Sponsorship & Advertising Billboard Monolith ($773.5M, 58.2% margin!) */}
      <group position={[2.85, 0, -0.45]}>
        <mesh position={[0, 1.62, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.22, 3.24, 1.22]} />
          <meshStandardMaterial color={NBE_COLORS.dioramaCheckout} roughness={0.4} metalness={0.28} />
          <Edges color={NBE_COLORS.dioramaEdge} threshold={15} />
        </mesh>
        {/* Bright editorial billboard cap */}
        <mesh position={[0, 2.65, 0.65]} castShadow>
          <boxGeometry args={[1.75, 0.98, 0.14]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.48} />
          <Edges color={NBE_COLORS.red} threshold={15} />
        </mesh>
        <mesh position={[0, 2.65, 0.74]}>
          <boxGeometry args={[1.25, 0.42, 0.04]} />
          <meshStandardMaterial color={NBE_COLORS.red} roughness={0.4} />
        </mesh>
      </group>

      {/* Thin flat coin flows: Concerts -> Ticketmaster -> Sponsorship + Venue Rebate loop */}
      <CoinStream count={6} from={[-1.4, 0.62, 0.25]} to={[0.25, 1.45, -0.15]} arcHeight={0.95} tSec={tSec} />
      <CoinStream count={5} from={[0.7, 1.75, -0.25]} to={[2.7, 2.25, -0.4]} arcHeight={0.85} phaseOffset={0.33} tSec={tSec} />
      <CoinStream count={4} from={[0.1, 0.45, 0.9]} to={[-1.9, 0.35, 0.95]} arcHeight={0.55} phaseOffset={0.6} speed={0.28} tSec={tSec} />
    </group>
  );
};

/** Bright Studio 3D Mode 2: $7.60B Deferred Revenue + Client AP Float Vault vs $0.46B Equity plinth. */
const FloatVaultScene: React.FC<{ tSec: number; yaw: number }> = ({ tSec, yaw }) => {
  return (
    <group position={GROUP_OFFSET} rotation={[0, yaw, 0]}>
      <mesh position={[0, -0.14, 0]} receiveShadow>
        <boxGeometry args={[8.4, 0.28, 5.2]} />
        <meshStandardMaterial color={NBE_COLORS.dioramaFloor} roughness={0.86} metalness={0.02} />
        <Edges color={NBE_COLORS.dioramaEdge} threshold={15} />
      </mesh>
      <mesh position={[0, -0.34, 0]} receiveShadow>
        <boxGeometry args={[8.7, 0.16, 5.5]} />
        <meshStandardMaterial color={NBE_COLORS.dioramaSlab} roughness={0.9} metalness={0.02} />
        <Edges color={NBE_COLORS.dioramaEdge} threshold={15} />
      </mesh>

      {/* LEFT: Advance Ticket Booth ("NOVEMBER BUYER") */}
      <group position={[-2.75, 0, 0.35]}>
        <mesh position={[0, 0.72, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.45, 1.44, 1.5]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.62} />
          <Edges color={NBE_COLORS.dioramaEdge} threshold={15} />
        </mesh>
        <mesh position={[0, 1.52, 0]} castShadow>
          <boxGeometry args={[1.64, 0.22, 1.68]} />
          <meshStandardMaterial color={NBE_COLORS.red} roughness={0.42} />
          <Edges color={NBE_COLORS.dioramaEdge} threshold={15} />
        </mesh>
      </group>

      {/* CENTER: Massive $7.60B Customer Float Vault (Deferred Rev + Client AP) */}
      <group position={[0.15, 0, -0.15]}>
        {/* Outer clear glass shell */}
        <mesh position={[0, 1.55, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.55, 3.1, 2.35]} />
          <meshStandardMaterial
            color="#FFFFFF"
            transparent
            opacity={0.28}
            roughness={0.18}
            metalness={0.1}
          />
          <Edges color={NBE_COLORS.dioramaEdge} threshold={15} />
        </mesh>
        {/* Solid Signal Red reserve stack filling ~88% of vault (Studio Gold kept strictly in coins) */}
        <mesh position={[0, 1.25, 0]} castShadow>
          <boxGeometry args={[2.15, 2.42, 1.92]} />
          <meshStandardMaterial
            color={NBE_COLORS.red}
            roughness={0.42}
            metalness={0.08}
          />
          <Edges color={NBE_COLORS.dioramaEdge} threshold={15} />
        </mesh>
        {/* Vault crimson steel cap */}
        <mesh position={[0, 3.16, 0]} castShadow>
          <boxGeometry args={[2.72, 0.22, 2.52]} />
          <meshStandardMaterial color={NBE_COLORS.red} roughness={0.42} />
          <Edges color={NBE_COLORS.dioramaEdge} threshold={15} />
        </mesh>
      </group>

      {/* RIGHT: Tiny $0.46B Stockholder Equity Block */}
      <group position={[2.85, 0, 0.5]}>
        <mesh position={[0, 0.16, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.15, 0.32, 1.15]} />
          <meshStandardMaterial color={NBE_COLORS.dioramaCheckout} roughness={0.45} metalness={0.22} />
          <Edges color={NBE_COLORS.dioramaEdge} threshold={15} />
        </mesh>
      </group>

      {/* Coin stream from advance buyers into $7.60B vault */}
      <CoinStream count={7} from={[-2.05, 1.35, 0.35]} to={[-0.25, 2.55, -0.1]} arcHeight={0.9} tSec={tSec} />
      {/* Tiny drip leaving vault -> August artist payout */}
      <CoinStream count={3} from={[1.35, 0.55, 0.1]} to={[2.7, 0.38, 0.45]} arcHeight={0.35} phaseOffset={0.5} speed={0.24} tSec={tSec} />
    </group>
  );
};

interface CalloutDef {
  pt: [number, number, number];
  dx: number;
  dy: number;
  label: string;
  value: string;
  accent?: boolean;
}

const FEE_CALLOUTS: CalloutDef[] = [
  { pt: [-2.55, 1.55, 0.1], dx: -230, dy: -82, label: "CONCERTS (82.8% REV)", value: "0.4% OI" },
  { pt: [0.35, 2.65, -0.25], dx: -20, dy: -115, label: "TICKETMASTER", value: "29.2% OI", accent: true },
  { pt: [2.85, 3.25, -0.45], dx: 115, dy: -60, label: "SPONSORSHIP", value: "58.2% OI", accent: true },
];

const FLOAT_CALLOUTS: CalloutDef[] = [
  { pt: [-2.75, 1.72, 0.35], dx: -175, dy: -75, label: "NOV TICKET BUYERS", value: "PAY NOW" },
  { pt: [0.15, 3.3, -0.15], dx: 0, dy: -98, label: "DEFERRED + CLIENT AP", value: "$7.60B FLOAT", accent: true },
  { pt: [2.85, 0.42, 0.5], dx: 120, dy: -95, label: "LIVE NATION EQUITY", value: "$0.46B" },
];

/**
 * Bright Studio 3D dual-mode diorama for Live Nation / Ticketmaster (`LYV`).
 * Mounts `RoomEnvironment` + `ACESFilmicToneMapping` + `<Edges />` + `#FAFAF7` studio backdrop.
 */
export const LiveTicketDiorama: React.FC<LiveTicketDioramaProps> = ({
  width = 1600,
  height = 820,
  mode = "fee_split",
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
  const tSec = localFrame / fps;

  const cam = computeCamera(localFrame, sweepDurationFrames, mode);
  const effZoom = cam.zoom * zoomScale * Math.min(width / 1600, height / 820);
  const target = mode === "float_vault" ? FLOAT_TARGET : FEE_TARGET;
  const yaw = Math.sin(tSec * 0.45) * 0.08;
  const callouts = mode === "float_vault" ? FLOAT_CALLOUTS : FEE_CALLOUTS;

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        backgroundColor: NBE_COLORS.dioramaBg,
        overflow: "hidden",
      }}
    >
      <ThreeCanvas
        width={width}
        height={height}
        orthographic
        shadows
        camera={{ position: cam.pos, zoom: effZoom, near: 0.1, far: 100 }}
        style={{ backgroundColor: NBE_COLORS.dioramaBg }}
      >
        <SceneRendererSetup3D />
        <color attach="background" args={[NBE_COLORS.dioramaBg]} />
        <CamSync pos={cam.pos} zoom={effZoom} target={target} />

        <hemisphereLight args={["#FFFFFF", "#E6E2D8", 1.18]} />
        <directionalLight
          position={[9, 14, 10]}
          intensity={1.75}
          color="#FFFDF8"
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <directionalLight position={[-8, 6, -6]} intensity={0.62} color="#E9F1FF" />

        {mode === "float_vault" ? (
          <FloatVaultScene tSec={tSec} yaw={yaw} />
        ) : (
          <FeeSplitScene tSec={tSec} yaw={yaw} />
        )}
      </ThreeCanvas>

      {(title || subtitle) && (
        <div
          style={{
            position: "absolute",
            left: 36,
            top: 28,
            pointerEvents: "none",
          }}
        >
          {title && (
            <div
              style={{
                fontFamily: NBE_FONTS.serif,
                fontSize: 38,
                fontWeight: 800,
                color: NBE_COLORS.ink,
                lineHeight: 1.05,
              }}
            >
              {title}
            </div>
          )}
          {subtitle && (
            <div
              style={{
                marginTop: 6,
                fontFamily: NBE_FONTS.mono,
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: 1.6,
                color: NBE_COLORS.muted,
              }}
            >
              {subtitle}
            </div>
          )}
        </div>
      )}

      {showCallouts && (
        <svg
          width={width}
          height={height}
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {callouts.map((c) => {
            const p = projectLocal(c.pt, yaw, cam.pos, effZoom, width, height, target);
            const lx = Math.max(120, Math.min(width - 120, p.x + c.dx));
            const ly = Math.max(92, Math.min(height - 70, p.y + c.dy));
            const pillW = Math.max(176, c.label.length * 8.2 + 28);
            const pillH = 56;
            const px = Math.max(18, Math.min(width - pillW - 18, lx - pillW / 2));
            const py = Math.max(18, Math.min(height - pillH - 18, ly - pillH / 2));
            return (
              <g key={c.label}>
                <line
                  x1={p.x}
                  y1={p.y}
                  x2={px + pillW / 2}
                  y2={py + pillH}
                  stroke={c.accent ? NBE_COLORS.red : NBE_COLORS.ink}
                  strokeWidth={2.5}
                  strokeDasharray="6 4"
                />
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={6}
                  fill={c.accent ? NBE_COLORS.red : NBE_COLORS.ink}
                  stroke="#FFFFFF"
                  strokeWidth={2}
                />
                <rect
                  x={px}
                  y={py}
                  width={pillW}
                  height={pillH}
                  fill={c.accent ? NBE_COLORS.red : "#FFFFFF"}
                  stroke={NBE_COLORS.ink}
                  strokeWidth={2.5}
                />
                <text
                  x={px + pillW / 2}
                  y={py + 21}
                  textAnchor="middle"
                  fill={c.accent ? "rgba(255,255,255,0.9)" : NBE_COLORS.muted}
                  fontFamily={NBE_FONTS.mono}
                  fontSize={12}
                  fontWeight={700}
                >
                  {c.label}
                </text>
                <text
                  x={px + pillW / 2}
                  y={py + 44}
                  textAnchor="middle"
                  fill={c.accent ? "#FFFFFF" : NBE_COLORS.ink}
                  fontFamily={NBE_FONTS.mono}
                  fontSize={19}
                  fontWeight={800}
                >
                  {c.value}
                </text>
              </g>
            );
          })}
        </svg>
      )}
    </div>
  );
};
