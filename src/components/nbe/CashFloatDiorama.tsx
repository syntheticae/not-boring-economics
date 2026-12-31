import React, { useEffect, useMemo } from "react";
import { Edges } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { NBE_COLORS, NBE_FONTS } from "../../design/tokens";

export interface CashFloatDioramaProps {
  width?: number;
  height?: number;
  startFrame?: number;
  sweepDurationFrames?: number;
  /** Optional orthographic zoom multiplier (e.g. ~0.58 for 1080px-wide 9:16 portrait frames) */
  zoomScale?: number;
  /** Toggle 16:9 SVG leader overlays (set false inside custom 9:16 stages) */
  showLabels?: boolean;
}

const TARGET: [number, number, number] = [0, 0.9, 0];
const GROUP_OFFSET: [number, number, number] = [0, -0.2, 0];

const SceneRendererSetup3D: React.FC<{ exposure?: number; envIntensity?: number }> = ({
  exposure = 1.12,
  envIntensity = 0.72,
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

function computeCam(localFrame: number, totalFrames: number) {
  const t = Math.max(0, Math.min(1, localFrame / Math.max(1, totalFrames)));
  const s1 = Easing.out(Easing.cubic)(Math.min(1, t / 0.45));
  const s2 = Easing.inOut(Easing.sin)(Math.max(0, (t - 0.45) / 0.55));
  return {
    pos: [
      interpolate(s1, [0, 1], [14.2, 12.8]) + interpolate(s2, [0, 1], [0, -1.6]),
      interpolate(s1, [0, 1], [11.0, 9.8]) + interpolate(s2, [0, 1], [0, -0.8]),
      interpolate(s1, [0, 1], [14.2, 13.0]) + interpolate(s2, [0, 1], [0, -0.8]),
    ] as [number, number, number],
    zoom: interpolate(s1, [0, 1], [78, 88]) + interpolate(s2, [0, 1], [0, 7]),
  };
}

const CamSync: React.FC<{ pos: [number, number, number]; zoom: number }> = ({ pos, zoom }) => {
  const { camera } = useThree();
  camera.position.set(pos[0], pos[1], pos[2]);
  camera.zoom = zoom;
  camera.lookAt(TARGET[0], TARGET[1], TARGET[2]);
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
) {
  const v = new THREE.Vector3(...pt);
  v.applyAxisAngle(new THREE.Vector3(0, 1, 0), yaw);
  v.add(new THREE.Vector3(...GROUP_OFFSET));
  const cam = new THREE.OrthographicCamera(-w / 2, w / 2, h / 2, -h / 2, 0.1, 100);
  cam.position.set(...camPos);
  cam.zoom = zoom;
  cam.lookAt(...TARGET);
  cam.updateProjectionMatrix();
  cam.updateMatrixWorld();
  v.project(cam);
  return { x: (v.x * 0.5 + 0.5) * w, y: (-v.y * 0.5 + 0.5) * h };
}

const FloatCoins: React.FC<{ frame: number }> = ({ frame }) => {
  const pts: [number, number, number][] = useMemo(
    () => [
      [-0.2, 1.55, 0.2],
      [1.4, 2.55, -0.2],
      [3.0, 3.05, -0.5],
      [4.2, 2.8, -0.6],
    ],
    [],
  );
  const curve = useMemo(() => new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), [pts]);
  const guide = useMemo(() => new THREE.TubeGeometry(curve, 32, 0.045, 8, false), [curve]);

  return (
    <group>
      <mesh geometry={guide}>
        <meshStandardMaterial color={NBE_COLORS.dioramaGold} roughness={0.3} transparent opacity={0.62} />
      </mesh>
      {Array.from({ length: 24 }, (_, i) => {
        const t = ((frame * 0.018 + i / 24) % 1 + 1) % 1;
        const p = curve.getPointAt(t);
        const s = 0.5 + 0.5 * Math.min(1, t * 5, (1 - t) * 5);
        return (
          <mesh key={i} position={[p.x, p.y + Math.sin(t * 14 + i) * 0.05, p.z]} rotation={[0, frame * 0.08 + i * 0.6, Math.PI / 2]} scale={s} castShadow>
            <cylinderGeometry args={[0.18, 0.18, 0.055, 16]} />
            <meshStandardMaterial color={NBE_COLORS.dioramaGoldBright} roughness={0.2} metalness={0.78} emissive="#D99B00" emissiveIntensity={0.2} />
            <Edges threshold={25} color="#8C6200" />
          </mesh>
        );
      })}
    </group>
  );
};

const CashFloatScene: React.FC<{ frame: number; yaw: number; camPos: [number, number, number]; zoom: number }> = ({
  frame,
  yaw,
  camPos,
  zoom,
}) => {
  const pulse = 1 + Math.sin(frame / 9) * 0.045;
  const apFill = 0.35 + 0.55 * ((Math.sin(frame / 28) + 1) * 0.5);
  return (
    <>
      <SceneRendererSetup3D exposure={1.12} envIntensity={0.72} />
      <CamSync pos={camPos} zoom={zoom} />
      <hemisphereLight args={["#FFFFFF", "#E6ECF2", 1.15]} />
      <directionalLight position={[10, 16, 12]} intensity={1.75} color="#FFF9EE" castShadow shadow-mapSize={[2048, 2048]} />
      <directionalLight position={[-10, 8, -8]} intensity={0.78} color="#DCE9F8" />
      <directionalLight position={[0, 6, -12]} intensity={0.55} color="#FFFFFF" />

      <group rotation={[0, yaw, 0]} position={GROUP_OFFSET}>
        {/* Studio Base Slab */}
        <mesh position={[0, -0.35, 0]} receiveShadow>
          <boxGeometry args={[10.4, 0.7, 5.4]} />
          <meshStandardMaterial color={NBE_COLORS.dioramaSlab} roughness={0.82} />
          <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
        </mesh>
        <mesh position={[0, 0.02, 0]} receiveShadow>
          <boxGeometry args={[9.9, 0.08, 4.9]} />
          <meshStandardMaterial color={NBE_COLORS.dioramaFloor} roughness={0.7} />
          <Edges threshold={15} color="#CBD5E1" />
        </mesh>
        {/* Safety yellow connecting lane */}
        <mesh position={[0, 0.065, 0.2]} receiveShadow>
          <boxGeometry args={[8.4, 0.015, 0.22]} />
          <meshStandardMaterial color="#F5B800" roughness={0.6} />
        </mesh>

        {/* NODE 1 (LEFT): Supplier Dock + Truck Trailer (30.1d DPO) */}
        <group position={[-3.4, 0, 0.3]}>
          <mesh position={[0, 0.35, 0]} castShadow receiveShadow>
            <boxGeometry args={[2.1, 0.65, 2.5]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.65} />
            <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
          </mesh>
          {/* White trailer box */}
          <mesh position={[-0.25, 1.25, -0.25]} castShadow receiveShadow>
            <boxGeometry args={[1.4, 1.15, 1.9]} />
            <meshStandardMaterial color="#F8FAFC" roughness={0.42} />
            <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
          </mesh>
          {/* Signal Red cab accent stripe */}
          <mesh position={[0.46, 1.25, -0.25]}>
            <boxGeometry args={[0.04, 0.25, 1.82]} />
            <meshStandardMaterial color={NBE_COLORS.red} roughness={0.45} />
          </mesh>
          {/* Slow supplier invoice progress bar */}
          <mesh position={[0, 0.72, 1.05]}>
            <boxGeometry args={[1.7, 0.16, 0.14]} />
            <meshStandardMaterial color="#E2E8F0" roughness={0.5} />
            <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
          </mesh>
          <mesh position={[-0.85 + apFill * 0.85, 0.73, 1.14]}>
            <boxGeometry args={[Math.max(0.1, apFill * 1.68), 0.12, 0.04]} />
            <meshStandardMaterial color="#2C4A6E" roughness={0.4} />
          </mesh>
        </group>

        {/* NODE 2 (CENTER): Fast-Turning Bulk Pallets (27.6d DIO) */}
        <group position={[-0.2, 0, 0.2]}>
          {[-0.85, 0.0, 0.85].map((px, i) => (
            <group key={i} position={[px, 0, (i % 2 === 0 ? -0.55 : 0.45)]}>
              <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
                <boxGeometry args={[0.72, 0.16, 0.72]} />
                <meshStandardMaterial color="#C89F6C" roughness={0.78} />
                <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
              </mesh>
              <mesh position={[0, 0.64, 0]} castShadow receiveShadow>
                <boxGeometry args={[0.68, 0.84, 0.68]} />
                <meshStandardMaterial color={i % 2 === 0 ? NBE_COLORS.dioramaBox : NBE_COLORS.dioramaBoxAlt} roughness={0.68} />
                <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
              </mesh>
              <mesh position={[0, 1.28, 0]} castShadow receiveShadow>
                <boxGeometry args={[0.58, 0.44, 0.58]} />
                <meshStandardMaterial color="#F1DEC2" roughness={0.72} />
                <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
              </mesh>
            </group>
          ))}
        </group>

        {/* NODE 3 (RIGHT HIGH): Cash + Deferred Membership Fees Vault (~$4.5B Float) */}
        <group position={[4.1, 2.35, -0.6]}>
          <mesh position={[0, -0.68, 0]} castShadow receiveShadow>
            <boxGeometry args={[2.1, 0.24, 2.1]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.62} />
            <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
          </mesh>
          <mesh position={[0, -0.53, 0]} rotation={[Math.PI / 2, 0, 0]} scale={pulse}>
            <torusGeometry args={[1.0, 0.055, 12, 36]} />
            <meshStandardMaterial color={NBE_COLORS.red} emissive={NBE_COLORS.red} emissiveIntensity={0.32} roughness={0.32} />
          </mesh>
          <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.48, 1.38, 1.38]} />
            <meshStandardMaterial color="#CBD5E1" roughness={0.28} metalness={0.55} />
            <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
          </mesh>
          <mesh position={[0, 0.14, 0.7]}>
            <boxGeometry args={[1.08, 0.96, 0.04]} />
            <meshStandardMaterial color="#F8FAFC" roughness={0.3} metalness={0.35} />
            <Edges threshold={15} color={NBE_COLORS.red} />
          </mesh>
          <mesh position={[-0.77, 0.14, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.4, 0.4, 0.1, 24]} />
            <meshStandardMaterial color={NBE_COLORS.dioramaGoldBright} roughness={0.18} metalness={0.8} emissive="#D99B00" emissiveIntensity={0.18} />
            <Edges threshold={25} color="#785000" />
          </mesh>
        </group>

        <FloatCoins frame={frame} />
      </group>
    </>
  );
};

/**
 * Bright Daylight Studio 3D Diorama #2: Costco Negative Working-Capital Float (~$4.5B).
 * Reuses RoomEnvironment + ACESFilmic + PCFSoftShadowMap + <Edges /> + 3D-projected SVG callouts.
 */
export const CashFloatDiorama: React.FC<CashFloatDioramaProps> = ({
  width = 1920,
  height = 1080,
  startFrame = 0,
  sweepDurationFrames = 180,
  zoomScale = 1,
  showLabels = true,
}) => {
  const frame = useCurrentFrame();
  const { width: vw, height: vh } = useVideoConfig();
  const w = width || vw;
  const h = height || vh;
  const local = Math.max(0, frame - startFrame);
  const yaw = Math.sin(local / 85) * 0.075;
  const { pos: camPos, zoom: baseZoom } = computeCam(local, sweepDurationFrames);
  const zoom = baseZoom * zoomScale;

  const ptDock = projectLocal([-3.4, 1.85, 0.3], yaw, camPos, zoom, w, h);
  const ptFloor = projectLocal([-0.2, 1.4, 0.2], yaw, camPos, zoom, w, h);
  const ptVault = projectLocal([4.1, 3.05, -0.6], yaw, camPos, zoom, w, h);

  return (
    <div style={{ position: "relative", width: w, height: h, backgroundColor: NBE_COLORS.dioramaBg, overflow: "hidden" }}>
      <ThreeCanvas
        width={w}
        height={h}
        orthographic
        shadows
        dpr={1}
        camera={{ position: camPos, zoom, near: 0.1, far: 100 }}
        gl={{ antialias: true, preserveDrawingBuffer: true }}
      >
        <color attach="background" args={[NBE_COLORS.dioramaBg]} />
        <CashFloatScene frame={local} yaw={yaw} camPos={camPos} zoom={zoom} />
      </ThreeCanvas>

      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "radial-gradient(circle at 50% 48%, rgba(255,255,255,0) 58%, rgba(226,222,212,0.34) 100%)",
          pointerEvents: "none",
        }}
      />

      {showLabels && (
        <>
          <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
            <polyline points={`${ptDock.x},${ptDock.y} ${ptDock.x - 40},152 440,152`} fill="none" stroke={NBE_COLORS.ink} strokeWidth={2.8} />
            <circle cx={ptDock.x} cy={ptDock.y} r={6.5} fill={NBE_COLORS.ink} stroke="#FFFFFF" strokeWidth={2.5} />

            <line x1={ptFloor.x} y1={ptFloor.y} x2={ptFloor.x} y2={Math.min(h - 190, ptFloor.y + 225)} stroke={NBE_COLORS.ink} strokeWidth={2.5} />
            <circle cx={ptFloor.x} cy={ptFloor.y} r={6.5} fill="#2C4A6E" stroke="#FFFFFF" strokeWidth={2.5} />

            <polyline points={`${ptVault.x},${ptVault.y} ${ptVault.x + 36},138 ${w - 450},138`} fill="none" stroke={NBE_COLORS.red} strokeWidth={3.2} />
            <circle cx={ptVault.x} cy={ptVault.y} r={7.5} fill={NBE_COLORS.red} stroke="#FFFFFF" strokeWidth={2.5} />
          </svg>

          <div
            style={{
              position: "absolute", left: 72, top: 120, fontFamily: NBE_FONTS.mono, fontSize: 21, fontWeight: 700,
              letterSpacing: 1.4, color: NBE_COLORS.ink, backgroundColor: "#FFFFFF", padding: "10px 18px",
              border: `2.5px solid ${NBE_COLORS.ink}`, boxShadow: "0 10px 22px rgba(17,19,22,0.12)",
            }}
          >
            SUPPLIER DOCK · 30.1d DPO ($19.78B AP)
          </div>

          <div
            style={{
              position: "absolute", right: 72, top: 106, fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700,
              letterSpacing: 1.4, color: "#FFFFFF", backgroundColor: NBE_COLORS.red, padding: "12px 22px",
              border: `2.5px solid ${NBE_COLORS.ink}`, boxShadow: "0 12px 26px rgba(215,38,30,0.28)",
            }}
          >
            CASH + DEFERRED VAULT · ~$4.52B FLOAT
          </div>

          <div
            style={{
              position: "absolute", left: Math.max(88, ptFloor.x - 190), top: Math.min(h - 196, ptFloor.y + 219),
              fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 1.2,
              color: NBE_COLORS.ink, backgroundColor: "rgba(255,255,255,0.96)", padding: "8px 16px",
              border: `2px solid ${NBE_COLORS.ink}`,
            }}
          >
            INVENTORY · 27.6d DIO ($18.12B)
          </div>

          <div
            style={{
              position: "absolute", left: 88, bottom: 64, fontFamily: NBE_FONTS.serif, fontSize: 44, fontWeight: 900,
              color: NBE_COLORS.ink, backgroundColor: "rgba(255,255,255,0.96)", padding: "12px 26px",
              border: `2.5px solid ${NBE_COLORS.ink}`, borderLeft: `10px solid ${NBE_COLORS.red}`,
              boxShadow: "0 14px 32px rgba(17,19,22,0.14)",
            }}
          >
            Paid in 27.6 Days — Suppliers Wait 30.1 Days
          </div>
        </>
      )}
    </div>
  );
};
