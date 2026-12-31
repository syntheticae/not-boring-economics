import React, { useEffect, useMemo } from "react";
import { Edges } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { NBE_COLORS, NBE_FONTS } from "../../design/tokens";

export type AlphabetCashDioramaMode = "furnace_vs_waymo" | "debt_vs_backlog";

export interface AlphabetCashDioramaProps {
  width?: number;
  height?: number;
  mode?: AlphabetCashDioramaMode;
  title?: string;
  subtitle?: string;
  startFrame?: number;
  sweepDurationFrames?: number;
  zoomScale?: number;
  showCallouts?: boolean;
}

const TARGET_FURNACE: [number, number, number] = [0.0, 1.75, 0.0];
const TARGET_BACKLOG: [number, number, number] = [0.0, 2.35, 0.0];
const GROUP_OFFSET: [number, number, number] = [0, -0.45, 0];

/** Bright Daylight Studio IBL + ACESFilmic + PCFSoftShadowMap (anti-murk standard, luma >= 210). */
const SceneRendererSetup3D: React.FC<{ exposure?: number; envIntensity?: number }> = ({
  exposure = 1.18,
  envIntensity = 0.85,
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

function computeCamera(localFrame: number, totalFrames: number, mode: AlphabetCashDioramaMode) {
  const t = Math.max(0, Math.min(1, localFrame / Math.max(1, totalFrames)));
  const s1 = Easing.out(Easing.cubic)(Math.min(1, t / 0.45));
  const s2 = Easing.inOut(Easing.sin)(Math.max(0, (t - 0.45) / 0.55));
  if (mode === "debt_vs_backlog") {
    return {
      pos: [
        interpolate(s1, [0, 1], [13.8, 12.6]) + interpolate(s2, [0, 1], [0, -1.0]),
        interpolate(s1, [0, 1], [10.0, 9.2]) + interpolate(s2, [0, 1], [0, -0.4]),
        interpolate(s1, [0, 1], [16.8, 15.6]) + interpolate(s2, [0, 1], [0, -0.8]),
      ] as [number, number, number],
      zoom: interpolate(s1, [0, 1], [67, 73]) + interpolate(s2, [0, 1], [0, 3]),
    };
  }
  return {
    pos: [
      interpolate(s1, [0, 1], [13.2, 12.0]) + interpolate(s2, [0, 1], [0, -1.0]),
      interpolate(s1, [0, 1], [9.2, 8.3]) + interpolate(s2, [0, 1], [0, -0.4]),
      interpolate(s1, [0, 1], [16.0, 14.8]) + interpolate(s2, [0, 1], [0, -0.8]),
    ] as [number, number, number],
    zoom: interpolate(s1, [0, 1], [74, 81]) + interpolate(s2, [0, 1], [0, 3]),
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

/** Studio-gold coin arc strictly cleared >= maxTowerTop + 0.65 (gold ONLY inside 3D coins). */
const CoinStream: React.FC<{
  pts: Array<[number, number, number]>;
  count?: number;
  speed?: number;
  radius?: number;
}> = ({ pts, count = 6, speed = 0.012, radius = 0.21 }) => {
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
          <mesh key={i} position={[p.x, p.y, p.z]} rotation={[Math.PI / 2, frame * 0.09 + i, 0]} castShadow>
            <cylinderGeometry args={[radius, radius, 0.09, 20]} />
            <meshStandardMaterial
              color={NBE_COLORS.dioramaGold}
              metalness={0.35}
              roughness={0.28}
              emissive="#7A5600"
              emissiveIntensity={0.28}
            />
            <Edges color="#8E6800" threshold={25} />
          </mesh>
        );
      })}
    </group>
  );
};

/** Mode 1: Ad Cash Engine -> AI Server Furnace ($132B CapEx) while Waymo Pod sits detached on outside credit. */
const FurnaceVsWaymoScene: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const lift = Easing.out(Easing.cubic)(Math.min(1, localFrame / 28));
  const arcPts = useMemo(
    () =>
      [
        [-3.05, 3.25, 0.0],
        [-1.8, 4.25, 0.25],
        [-0.55, 3.85, 0.0],
      ] as Array<[number, number, number]>,
    [],
  );

  return (
    <group scale={[1, 0.25 + lift * 0.75, 1]}>
      {/* Main bright plinth under Core Google + AI Server Furnace */}
      <mesh position={[-1.45, 0.14, 0]} receiveShadow castShadow>
        <boxGeometry args={[6.1, 0.28, 3.8]} />
        <meshStandardMaterial color="#ECEAE2" roughness={0.85} metalness={0.04} />
        <Edges color="#111111" />
      </mesh>

      {/* Left: Core Google Ad Cash Tower ($127.1B OCF) */}
      <group position={[-3.05, 0.28, 0]}>
        <mesh position={[0, 1.18, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.85, 2.36, 1.85]} />
          <meshStandardMaterial color="#E6E4DC" roughness={0.72} metalness={0.05} />
          <Edges color="#111111" />
        </mesh>
        {[0.55, 1.18, 1.8].map((wy, idx) => (
          <mesh key={idx} position={[0, wy, 0.94]} castShadow>
            <boxGeometry args={[1.38, 0.28, 0.06]} />
            <meshStandardMaterial color="#2C353F" roughness={0.5} metalness={0.14} />
            <Edges color="#111111" />
          </mesh>
        ))}
      </group>

      {/* Center: Massive Industrial AI Server Furnace ($132.0B 9M CapEx) */}
      <group position={[-0.25, 0.28, 0]}>
        <mesh position={[0, 1.48, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.35, 2.96, 2.15]} />
          <meshStandardMaterial color="#22262C" roughness={0.52} metalness={0.22} />
          <Edges color="#111111" />
        </mesh>
        {/* Crimson thermal cooling fins + intake bay */}
        {[0.58, 1.15, 1.72, 2.28].map((ry, idx) => (
          <mesh key={idx} position={[0, ry, 1.1]} castShadow>
            <boxGeometry args={[1.86, 0.28, 0.08]} />
            <meshStandardMaterial color={idx === 3 ? NBE_COLORS.red : "#D9D7CE"} roughness={0.48} metalness={0.12} />
            <Edges color="#111111" />
          </mesh>
        ))}
        {/* Roof cooling exhaust drums */}
        {[-0.55, 0.55].map((cx, idx) => (
          <mesh key={idx} position={[cx, 3.12, 0]} castShadow>
            <cylinderGeometry args={[0.38, 0.42, 0.34, 20]} />
            <meshStandardMaterial color="#C87D55" roughness={0.42} metalness={0.35} />
            <Edges color="#111111" threshold={28} />
          </mesh>
        ))}
      </group>

      {/* Severed red gap markers showing NO Parent Guarantee */}
      <mesh position={[2.0, 0.14, 0]} castShadow>
        <boxGeometry args={[0.32, 0.16, 1.4]} />
        <meshStandardMaterial color={NBE_COLORS.red} roughness={0.45} metalness={0.05} />
        <Edges color="#111111" />
      </mesh>

      {/* Detached Right Island: Waymo Autonomous Robotaxi Pod ($5B SOFR+5.25% Loan) */}
      <group position={[3.45, 0.0, 0]}>
        <mesh position={[0, 0.14, 0]} receiveShadow castShadow>
          <boxGeometry args={[2.45, 0.28, 3.2]} />
          <meshStandardMaterial color="#F5F3EC" roughness={0.84} metalness={0.03} />
          <Edges color={NBE_COLORS.red} />
        </mesh>
        {/* White SUV body */}
        <mesh position={[0, 0.78, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.75, 0.66, 1.15]} />
          <meshStandardMaterial color="#FAF9F5" roughness={0.46} metalness={0.06} />
          <Edges color="#111111" />
        </mesh>
        {/* Cabin glasshouse */}
        <mesh position={[0.05, 1.28, 0]} castShadow>
          <boxGeometry args={[1.05, 0.4, 0.96]} />
          <meshStandardMaterial color="#34404D" roughness={0.35} metalness={0.22} />
          <Edges color="#111111" />
        </mesh>
        {/* Roof spinning LiDAR dome */}
        <mesh position={[0.05, 1.66, 0]} castShadow>
          <cylinderGeometry args={[0.2, 0.24, 0.32, 18]} />
          <meshStandardMaterial color={NBE_COLORS.red} roughness={0.42} metalness={0.14} />
          <Edges color="#111111" threshold={25} />
        </mesh>
        {/* 4 wheels */}
        {[-0.56, 0.56].map((wx) =>
          [-0.58, 0.58].map((wz) => (
            <mesh key={`${wx}_${wz}`} position={[wx, 0.44, wz]} rotation={[Math.PI / 2, 0, 0]} castShadow>
              <cylinderGeometry args={[0.22, 0.22, 0.14, 16]} />
              <meshStandardMaterial color="#1A1D21" roughness={0.7} metalness={0.1} />
            </mesh>
          )),
        )}
      </group>

      <CoinStream pts={arcPts} count={6} speed={0.013} />
    </group>
  );
};

/** Mode 2: $125.1B 7-Currency Debt + $132B CapEx Paid Today vs. $560.8B Google Cloud Backlog Over Future Years. */
const DebtVsBacklogScene: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const lift = Easing.out(Easing.cubic)(Math.min(1, localFrame / 30));
  const arcPts = useMemo(
    () =>
      [
        [2.3, 4.95, 0.0],
        [0.4, 5.55, 0.25],
        [-2.2, 4.25, 0.0],
      ] as Array<[number, number, number]>,
    [],
  );

  return (
    <group scale={[1, 0.25 + lift * 0.75, 1]}>
      <mesh position={[0, 0.14, 0]} receiveShadow castShadow>
        <boxGeometry args={[8.8, 0.28, 4.0]} />
        <meshStandardMaterial color="#ECEAE2" roughness={0.86} metalness={0.04} />
        <Edges color="#111111" />
      </mesh>

      {/* Left: 7-Currency Debt Slabs ($125.1B, incl. 2126 Century Bond top slab) */}
      <group position={[-2.35, 0.28, 0]}>
        {[0, 1, 2, 3, 4, 5, 6].map((idx) => (
          <mesh key={idx} position={[(idx % 2) * 0.05, 0.22 + idx * 0.44, 0]} castShadow receiveShadow>
            <boxGeometry args={[2.3, 0.38, 1.95]} />
            <meshStandardMaterial
              color={idx === 6 ? NBE_COLORS.red : idx % 2 === 0 ? "#2A3038" : "#444C56"}
              roughness={0.55}
              metalness={0.14}
            />
            <Edges color="#111111" />
          </mesh>
        ))}
      </group>

      {/* Right: Colossal Stacked $560.8B Google Cloud Backlog Tower */}
      <group position={[2.3, 0.28, 0]}>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((idx) => (
          <mesh key={idx} position={[0, 0.26 + idx * 0.52, 0]} castShadow receiveShadow>
            <boxGeometry args={[2.45, 0.44, 2.1]} />
            <meshStandardMaterial
              color={idx >= 6 ? "#DCE4EC" : idx % 2 === 0 ? "#F7F5EE" : "#E6E3DA"}
              roughness={0.62}
              metalness={0.06}
            />
            <Edges color="#111111" />
          </mesh>
        ))}
      </group>

      <CoinStream pts={arcPts} count={6} speed={0.011} />
    </group>
  );
};

export const AlphabetCashDiorama: React.FC<AlphabetCashDioramaProps> = ({
  width = 1920,
  height = 1080,
  mode = "furnace_vs_waymo",
  title,
  subtitle,
  startFrame = 0,
  sweepDurationFrames = 240,
  zoomScale = 1.0,
  showCallouts = true,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const localFrame = Math.max(0, frame - startFrame);
  const totalFrames = Math.max(60, Math.min(sweepDurationFrames, durationInFrames));
  const target = mode === "debt_vs_backlog" ? TARGET_BACKLOG : TARGET_FURNACE;

  const { pos, zoom } = computeCamera(localFrame, totalFrames, mode);
  const effZoom = zoom * zoomScale;
  const yaw = interpolate(localFrame, [0, totalFrames], [-0.14, 0.14], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.sin),
  });

  const callouts = useMemo(() => {
    if (!showCallouts) return [];
    const items =
      mode === "debt_vs_backlog"
        ? [
            { pt: [-4.35, 2.35, 0.9] as [number, number, number], label: "$125.1B DEBT (7 FX)", tone: "red" as const },
            { pt: [0.0, 0.35, 3.05] as [number, number, number], label: "TIMING MISMATCH", tone: "ink" as const },
            { pt: [4.65, 3.25, 0.4] as [number, number, number], label: "$560.8B CLOUD BACKLOG", tone: "ink" as const },
          ]
        : [
            { pt: [-4.85, 2.05, 0.9] as [number, number, number], label: "$127.1B AD CASH", tone: "ink" as const },
            { pt: [1.55, 4.35, -0.55] as [number, number, number], label: "$132B AI FURNACE", tone: "red" as const },
            { pt: [4.45, 2.25, 0.5] as [number, number, number], label: "WAYMO: NO GUARANTEE", tone: "red" as const },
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
        <SceneRendererSetup3D exposure={1.18} envIntensity={0.85} />
        <CamSync pos={pos} zoom={effZoom} target={target} />

        <hemisphereLight args={["#FFFFFF", "#E6E2D8", 1.3]} />
        <directionalLight
          position={[8, 14, 10]}
          intensity={1.58}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
          shadow-camera-left={-10}
          shadow-camera-right={10}
          shadow-camera-top={10}
          shadow-camera-bottom={-10}
          shadow-bias={-0.0005}
        />
        <directionalLight position={[-10, 6, -6]} intensity={0.65} color="#F6F8FC" />

        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.45, 0]} receiveShadow>
          <planeGeometry args={[60, 60]} />
          <shadowMaterial transparent opacity={0.14} />
        </mesh>

        <group position={GROUP_OFFSET} rotation={[0, yaw, 0]}>
          {mode === "debt_vs_backlog" ? (
            <DebtVsBacklogScene localFrame={localFrame} />
          ) : (
            <FurnaceVsWaymoScene localFrame={localFrame} />
          )}
        </group>
      </ThreeCanvas>

      {(title || subtitle) && (
        <div
          style={{
            position: "absolute",
            left: 24,
            top: 10,
            backgroundColor: "rgba(253,253,251,0.94)",
            borderLeft: `6px solid ${NBE_COLORS.red}`,
            padding: "6px 14px",
            boxShadow: "0 8px 20px rgba(17,17,17,0.10)",
          }}
        >
          {title && (
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 12, fontWeight: 800, letterSpacing: 1.5, color: NBE_COLORS.red }}>
              {title}
            </div>
          )}
          {subtitle && (
            <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 21, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 2 }}>
              {subtitle}
            </div>
          )}
        </div>
      )}

      {callouts.map((c) => {
        const left = Math.max(24, Math.min(width - 280, c.x - 115));
        const top = Math.max(24, Math.min(height - 56, c.y - 24));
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
