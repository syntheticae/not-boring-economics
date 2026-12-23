import React, { useEffect, useMemo } from "react";
import { Edges } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { NBE_COLORS, NBE_FONTS } from "../../design/tokens";

export type BaumolSplitDioramaMode = "factory_vs_chair" | "workforce_shift";

export interface BaumolSplitDioramaProps {
  width?: number;
  height?: number;
  mode?: BaumolSplitDioramaMode;
  title?: string;
  subtitle?: string;
  startFrame?: number;
  sweepDurationFrames?: number;
  zoomScale?: number;
  showCallouts?: boolean;
}

const TARGET_FACTORY: [number, number, number] = [0.0, 1.05, 0.0];
const TARGET_WORKFORCE: [number, number, number] = [0.0, 1.15, 0.0];
const GROUP_OFFSET: [number, number, number] = [0, -0.25, 0];

/** Bright Daylight Studio IBL + ACESFilmic + PCFSoftShadowMap (anti-murk standard, luma >= 215). */
const SceneRendererSetup3D: React.FC<{ exposure?: number; envIntensity?: number }> = ({
  exposure = 1.16,
  envIntensity = 0.8,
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

function computeCamera(localFrame: number, totalFrames: number, mode: BaumolSplitDioramaMode) {
  const t = Math.max(0, Math.min(1, localFrame / Math.max(1, totalFrames)));
  const s1 = Easing.out(Easing.cubic)(Math.min(1, t / 0.45));
  const s2 = Easing.inOut(Easing.sin)(Math.max(0, (t - 0.45) / 0.55));
  if (mode === "workforce_shift") {
    return {
      pos: [
        interpolate(s1, [0, 1], [12.8, 11.4]) + interpolate(s2, [0, 1], [0, -1.1]),
        interpolate(s1, [0, 1], [8.8, 7.8]) + interpolate(s2, [0, 1], [0, -0.4]),
        interpolate(s1, [0, 1], [15.8, 14.4]) + interpolate(s2, [0, 1], [0, -0.9]),
      ] as [number, number, number],
      zoom: interpolate(s1, [0, 1], [82, 90]) + interpolate(s2, [0, 1], [0, 5]),
    };
  }
  return {
    pos: [
      interpolate(s1, [0, 1], [13.2, 11.8]) + interpolate(s2, [0, 1], [0, -1.3]),
      interpolate(s1, [0, 1], [9.2, 8.2]) + interpolate(s2, [0, 1], [0, -0.5]),
      interpolate(s1, [0, 1], [15.6, 14.2]) + interpolate(s2, [0, 1], [0, -0.9]),
    ] as [number, number, number],
    zoom: interpolate(s1, [0, 1], [80, 88]) + interpolate(s2, [0, 1], [0, 5]),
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

/** Studio-gold coin arc flowing from progressive factory -> shared wages -> stagnant barber chair. */
const CoinStream: React.FC<{
  pts: Array<[number, number, number]>;
  count?: number;
  speed?: number;
  radius?: number;
}> = ({ pts, count = 6, speed = 0.012, radius = 0.2 }) => {
  const frame = useCurrentFrame();
  const curve = useMemo(
    () => new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))),
    [pts],
  );
  return (
    <group>
      {Array.from({ length: count }).map((_, i) => {
        const u = ((frame * speed + i / count) % 1 + 1) % 1;
        const p = curve.getPoint(u);
        return (
          <mesh key={i} position={[p.x, p.y, p.z]} rotation={[Math.PI / 2, frame * 0.08 + i, 0]} castShadow>
            <cylinderGeometry args={[radius, radius, 0.09, 20]} />
            <meshStandardMaterial
              color="#F5B800"
              metalness={0.36}
              roughness={0.28}
              emissive="#7A5600"
              emissiveIntensity={0.32}
            />
            <Edges color="#8E6800" threshold={25} />
          </mesh>
        );
      })}
    </group>
  );
};

function createBarberPoleTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#FAF9F5";
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.save();
    const stripeW = 46;
    const period = 256;
    for (let x = -512; x < 1024; x += period) {
      ctx.fillStyle = NBE_COLORS.red;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + stripeW, 0);
      ctx.lineTo(x + stripeW + 512, 512);
      ctx.lineTo(x + 512, 512);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "#26548C";
      ctx.beginPath();
      ctx.moveTo(x + period / 2, 0);
      ctx.lineTo(x + period / 2 + stripeW, 0);
      ctx.lineTo(x + period / 2 + stripeW + 512, 512);
      ctx.lineTo(x + period / 2 + 512, 512);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.repeat.set(1, 2);
  tex.needsUpdate = true;
  return tex;
}

const FactoryVsChairScene: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const slideOffset = (localFrame * 0.025) % 1.25;
  const poleSpin = localFrame * 0.06;
  const poleTex = useMemo(() => createBarberPoleTexture(), []);
  useEffect(() => () => poleTex.dispose(), [poleTex]);
  const tvWave = useMemo<Array<[number, number, number]>>(
    () => [
      [-1.7, 1.75, 0.0],
      [-0.55, 3.05, 0.3],
      [0.55, 2.95, 0.35],
      [1.42, 2.15, 0.25],
    ],
    [],
  );

  return (
    <group>
      {/* Left Plinth: Progressive TV Factory */}
      <group position={[-2.6, 0, 0]}>
        <mesh position={[0, 0.22, 0]} receiveShadow castShadow>
          <boxGeometry args={[3.4, 0.44, 3.0]} />
          <meshStandardMaterial color="#EAE7DF" roughness={0.85} metalness={0.05} />
          <Edges color="#111111" />
        </mesh>
        {/* Conveyor Track */}
        <mesh position={[0, 0.56, 0]} receiveShadow castShadow>
          <boxGeometry args={[2.9, 0.24, 1.15]} />
          <meshStandardMaterial color="#2D3136" roughness={0.62} metalness={0.2} />
          <Edges color="#111111" />
        </mesh>
        {/* Steel Gantry Arch */}
        <mesh position={[-0.25, 1.55, -0.78]} castShadow>
          <boxGeometry args={[0.26, 2.1, 0.26]} />
          <meshStandardMaterial color="#B9BDC2" roughness={0.35} metalness={0.45} />
          <Edges color="#111111" />
        </mesh>
        <mesh position={[-0.25, 1.55, 0.78]} castShadow>
          <boxGeometry args={[0.26, 2.1, 0.26]} />
          <meshStandardMaterial color="#B9BDC2" roughness={0.35} metalness={0.45} />
          <Edges color="#111111" />
        </mesh>
        <mesh position={[-0.25, 2.55, 0]} castShadow>
          <boxGeometry args={[0.32, 0.28, 1.9]} />
          <meshStandardMaterial color="#D9D7D0" roughness={0.42} metalness={0.25} />
          <Edges color="#111111" />
        </mesh>
        {/* Sliding Flatscreen TVs */}
        {[-0.95, 0.2, 1.3].map((baseX, idx) => {
          const tx = -1.15 + (((baseX + slideOffset) % 2.4) + 2.4) % 2.4;
          return (
            <group key={idx} position={[tx, 1.08, 0]}>
              <mesh castShadow>
                <boxGeometry args={[0.14, 0.72, 1.08]} />
                <meshStandardMaterial color="#181A1F" roughness={0.4} metalness={0.2} />
                <Edges color="#111111" />
              </mesh>
              <mesh position={[0.075, 0, 0]}>
                <boxGeometry args={[0.02, 0.6, 0.96]} />
                <meshStandardMaterial color="#DCE6EE" roughness={0.25} metalness={0.05} />
              </mesh>
            </group>
          );
        })}
      </group>

      {/* Right Plinth: Stagnant Barbershop Chair & Weighted Pole */}
      <group position={[2.6, 0, 0]}>
        <mesh position={[0, 0.22, 0]} receiveShadow castShadow>
          <boxGeometry args={[3.4, 0.44, 3.0]} />
          <meshStandardMaterial color="#F2EFE8" roughness={0.82} metalness={0.05} />
          <Edges color="#111111" />
        </mesh>
        {/* Barber Chair Pedestal & Seat */}
        <mesh position={[-0.35, 0.62, 0.15]} castShadow>
          <cylinderGeometry args={[0.56, 0.62, 0.14, 24]} />
          <meshStandardMaterial color="#BFC4CA" roughness={0.32} metalness={0.55} />
          <Edges color="#111111" />
        </mesh>
        <mesh position={[-0.35, 0.92, 0.15]} castShadow>
          <cylinderGeometry args={[0.18, 0.22, 0.52, 18]} />
          <meshStandardMaterial color="#A8AEB5" roughness={0.3} metalness={0.62} />
        </mesh>
        <mesh position={[-0.35, 1.24, 0.15]} castShadow>
          <boxGeometry args={[0.92, 0.24, 0.9]} />
          <meshStandardMaterial color={NBE_COLORS.red} roughness={0.52} metalness={0.06} />
          <Edges color="#111111" />
        </mesh>
        <mesh position={[-0.72, 1.72, 0.15]} rotation={[0, 0, 0.12]} castShadow>
          <boxGeometry args={[0.2, 0.88, 0.86]} />
          <meshStandardMaterial color={NBE_COLORS.red} roughness={0.52} metalness={0.06} />
          <Edges color="#111111" />
        </mesh>

        {/* Barber Pole w/ Solid Flat Weighted Pedestal Base */}
        <group position={[0.95, 0.44, -0.55]}>
          <mesh position={[0, 0.12, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.42, 0.46, 0.24, 24]} />
            <meshStandardMaterial color="#23252A" roughness={0.48} metalness={0.35} />
            <Edges color="#111111" />
          </mesh>
          <group rotation={[0, poleSpin, 0]}>
            <mesh position={[0, 1.25, 0]} castShadow>
              <cylinderGeometry args={[0.22, 0.22, 2.0, 32]} />
              <meshStandardMaterial map={poleTex} roughness={0.32} metalness={0.08} />
              <Edges color="#111111" />
            </mesh>
          </group>
          <mesh position={[0, 2.34, 0]} castShadow>
            <sphereGeometry args={[0.24, 20, 14]} />
            <meshStandardMaterial color="#D6DBE0" roughness={0.22} metalness={0.68} />
            <Edges color="#111111" />
          </mesh>
        </group>
      </group>

      {/* Shared Labor Market Wage-Pull Coin Arc (Studio Gold ONLY inside 3D!) */}
      <CoinStream pts={tvWave} count={6} speed={0.011} radius={0.21} />
    </group>
  );
};

const WorkforceShiftScene: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const grow = Easing.out(Easing.cubic)(Math.min(1, localFrame / 26));
  const h1953Mfg = Math.max(0.18, 1.6 * grow);
  const h1953Svc = Math.max(0.18, 3.4 * grow);
  const hNowMfg = Math.max(0.18, 0.42 * grow);
  const hNowSvc = Math.max(0.18, 4.4 * grow);

  const flowPts = useMemo<Array<[number, number, number]>>(
    () => [
      [-0.42, 3.35, 0.35],
      [0.82, 4.32, 0.35],
      [2.00, 4.68, 0.35],
    ],
    [],
  );

  return (
    <group>
      {/* Base slab */}
      <mesh position={[0, 0.14, 0]} receiveShadow castShadow>
        <boxGeometry args={[8.4, 0.28, 3.8]} />
        <meshStandardMaterial color="#ECEAE2" roughness={0.86} metalness={0.04} />
        <Edges color="#111111" />
      </mesh>

      {/* 1953 Cluster */}
      <group position={[-2.1, 0.28, 0]}>
        <mesh position={[-0.78, h1953Mfg / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.25, h1953Mfg, 1.35]} />
          <meshStandardMaterial color="#3A3F47" roughness={0.62} metalness={0.12} />
          <Edges color="#111111" />
        </mesh>
        <mesh position={[0.78, h1953Svc / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.25, h1953Svc, 1.35]} />
          <meshStandardMaterial color="#CFCBC0" roughness={0.72} metalness={0.06} />
          <Edges color="#111111" />
        </mesh>
      </group>

      {/* Modern Cluster */}
      <group position={[2.1, 0.28, 0]}>
        <mesh position={[-0.78, hNowMfg / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.25, hNowMfg, 1.35]} />
          <meshStandardMaterial color="#3A3F47" roughness={0.62} metalness={0.12} />
          <Edges color="#111111" />
        </mesh>
        <mesh position={[0.78, hNowSvc / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.25, hNowSvc, 1.35]} />
          <meshStandardMaterial color={NBE_COLORS.red} roughness={0.5} metalness={0.06} />
          <Edges color="#111111" />
        </mesh>
      </group>

      <CoinStream pts={flowPts} count={5} speed={0.013} radius={0.18} />
    </group>
  );
};

export const BaumolSplitDiorama: React.FC<BaumolSplitDioramaProps> = ({
  width = 1600,
  height = 760,
  mode = "factory_vs_chair",
  title,
  subtitle,
  startFrame = 0,
  sweepDurationFrames = 240,
  zoomScale = 1,
  showCallouts = true,
}) => {
  const frame = useCurrentFrame();
  useVideoConfig();
  const localFrame = Math.max(0, frame - startFrame);
  const target = mode === "workforce_shift" ? TARGET_WORKFORCE : TARGET_FACTORY;
  const { pos, zoom } = computeCamera(localFrame, sweepDurationFrames, mode);
  const effZoom = zoom * zoomScale;
  const yaw = Math.sin(localFrame * 0.014) * 0.09;

  const callouts = useMemo(() => {
    if (!showCallouts) return [];
    const items =
      mode === "workforce_shift"
        ? [
            { pt: [-3.38, 2.38, 0.25] as [number, number, number], label: "1953 MFG · ~32%", tone: "ink" as const },
            { pt: [-1.32, 4.18, 0.0] as [number, number, number], label: "1953 SVC · ~68%", tone: "ink" as const },
            { pt: [1.32, 0.05, 2.02] as [number, number, number], label: "NOW MFG · ~8%", tone: "ink" as const },
            { pt: [3.08, 5.18, 0.0] as [number, number, number], label: "NOW SVC · ~92%", tone: "red" as const },
          ]
        : [
            { pt: [-2.6, 3.05, 0] as [number, number, number], label: "FACTORY: -99.1%", tone: "ink" as const },
            { pt: [0.05, 3.35, 0.35] as [number, number, number], label: "SHARED WAGE PULL", tone: "red" as const },
            { pt: [2.75, 2.95, 0] as [number, number, number], label: "CHAIR: +345%", tone: "red" as const },
          ];
    return items.map((c) => {
      const sp = projectLocal(c.pt, yaw, pos, effZoom, width, height, target);
      return { ...c, x: sp.x, y: sp.y };
    });
  }, [showCallouts, mode, yaw, pos, effZoom, width, height, target]);

  return (
    <div style={{ position: "relative", width, height, backgroundColor: NBE_COLORS.dioramaBg, overflow: "hidden" }}>
      <ThreeCanvas
        orthographic
        shadows
        width={width}
        height={height}
        camera={{ position: pos, zoom: effZoom, near: 0.1, far: 100 }}
        style={{ backgroundColor: NBE_COLORS.dioramaBg }}
      >
        <color attach="background" args={[NBE_COLORS.dioramaBg]} />
        <SceneRendererSetup3D exposure={1.16} envIntensity={0.8} />
        <CamSync pos={pos} zoom={effZoom} target={target} />

        <hemisphereLight args={["#FFFFFF", "#E6E2D8", 1.25]} />
        <directionalLight
          position={[8, 14, 10]}
          intensity={1.55}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
          shadow-camera-left={-10}
          shadow-camera-right={10}
          shadow-camera-top={10}
          shadow-camera-bottom={-10}
          shadow-bias={-0.0005}
        />
        <directionalLight position={[-10, 6, -6]} intensity={0.6} color="#F6F8FC" />

        {/* Transparent shadow-catching studio floor so #FAFAF7 stays seamless with zero grey box */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.25, 0]} receiveShadow>
          <planeGeometry args={[60, 60]} />
          <shadowMaterial transparent opacity={0.14} />
        </mesh>

        <group position={GROUP_OFFSET} rotation={[0, yaw, 0]}>
          {mode === "workforce_shift" ? (
            <WorkforceShiftScene localFrame={localFrame} />
          ) : (
            <FactoryVsChairScene localFrame={localFrame} />
          )}
        </group>
      </ThreeCanvas>

      {(title || subtitle) && (
        <div
          style={{
            position: "absolute",
            left: 28,
            top: 22,
            backgroundColor: "rgba(253,253,251,0.92)",
            borderLeft: `6px solid ${NBE_COLORS.red}`,
            padding: "8px 16px",
            boxShadow: "0 8px 20px rgba(17,17,17,0.10)",
          }}
        >
          {title && (
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, letterSpacing: 1.6, color: NBE_COLORS.red }}>
              {title}
            </div>
          )}
          {subtitle && (
            <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 24, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 2 }}>
              {subtitle}
            </div>
          )}
        </div>
      )}

      {callouts.map((c) => {
        const left = Math.max(24, Math.min(width - 230, c.x - 95));
        const top = Math.max(24, Math.min(height - 56, c.y - 26));
        return (
          <div
            key={c.label}
            style={{
              position: "absolute",
              left,
              top,
              backgroundColor: c.tone === "red" ? NBE_COLORS.red : NBE_COLORS.ink,
              color: "#FFFFFF",
              border: "2px solid #FFFFFF",
              padding: "6px 12px",
              fontFamily: NBE_FONTS.mono,
              fontSize: 13,
              fontWeight: 800,
              letterSpacing: 1.1,
              boxShadow: "0 10px 22px rgba(17,17,17,0.22)",
              whiteSpace: "nowrap",
            }}
          >
            {c.label}
          </div>
        );
      })}
    </div>
  );
};
