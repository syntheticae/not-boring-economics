import React, { useEffect, useMemo } from "react";
import { Edges } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { NBE_COLORS, NBE_FONTS } from "../../design/tokens";

export type PubClearingDioramaMode = "vault_vs_pub" | "clearing_mountain";

export interface PubClearingDioramaProps {
  width?: number;
  height?: number;
  mode?: PubClearingDioramaMode;
  title?: string;
  subtitle?: string;
  startFrame?: number;
  sweepDurationFrames?: number;
  zoomScale?: number;
  showCallouts?: boolean;
}

const TARGET_VAULT: [number, number, number] = [0.0, 1.35, 0.0];
const TARGET_MOUNTAIN: [number, number, number] = [0.0, 1.7, 0.0];
const GROUP_OFFSET: [number, number, number] = [0, -0.35, 0];

/** Bright Daylight Studio IBL + ACESFilmic + PCFSoftShadowMap (anti-murk standard, luma >= 210). */
const SceneRendererSetup3D: React.FC<{ exposure?: number; envIntensity?: number }> = ({
  exposure = 1.16,
  envIntensity = 0.82,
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

function computeCamera(localFrame: number, totalFrames: number, mode: PubClearingDioramaMode) {
  const t = Math.max(0, Math.min(1, localFrame / Math.max(1, totalFrames)));
  const s1 = Easing.out(Easing.cubic)(Math.min(1, t / 0.45));
  const s2 = Easing.inOut(Easing.sin)(Math.max(0, (t - 0.45) / 0.55));
  if (mode === "clearing_mountain") {
    return {
      pos: [
        interpolate(s1, [0, 1], [13.2, 11.9]) + interpolate(s2, [0, 1], [0, -1.2]),
        interpolate(s1, [0, 1], [9.6, 8.6]) + interpolate(s2, [0, 1], [0, -0.4]),
        interpolate(s1, [0, 1], [16.2, 14.8]) + interpolate(s2, [0, 1], [0, -1.0]),
      ] as [number, number, number],
      zoom: interpolate(s1, [0, 1], [76, 84]) + interpolate(s2, [0, 1], [0, 4]),
    };
  }
  return {
    pos: [
      interpolate(s1, [0, 1], [13.0, 11.6]) + interpolate(s2, [0, 1], [0, -1.2]),
      interpolate(s1, [0, 1], [8.8, 7.9]) + interpolate(s2, [0, 1], [0, -0.4]),
      interpolate(s1, [0, 1], [15.4, 14.1]) + interpolate(s2, [0, 1], [0, -0.9]),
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

/** Studio-gold coin arc cleared strictly >= maxBarTop + 0.60 so zero mesh clipping occurs. */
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
              emissiveIntensity={0.3}
            />
            <Edges color="#8E6800" threshold={25} />
          </mesh>
        );
      })}
    </group>
  );
};

/** Mode 1: Locked Neoclassical Clearing Bank vs. Bright Local Pub Counter. */
const VaultVsPubScene: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const lift = Easing.out(Easing.cubic)(Math.min(1, localFrame / 28));
  const arcPts = useMemo(
    () =>
      [
        [-2.4, 3.65, 0.0],
        [-0.8, 4.45, 0.3],
        [0.8, 4.45, 0.3],
        [2.5, 3.55, 0.0],
      ] as Array<[number, number, number]>,
    [],
  );

  return (
    <group scale={[1, 0.25 + lift * 0.75, 1]}>
      {/* Bright studio plinth */}
      <mesh position={[0, 0.14, 0]} receiveShadow castShadow>
        <boxGeometry args={[8.8, 0.28, 4.0]} />
        <meshStandardMaterial color="#ECEAE2" roughness={0.86} metalness={0.04} />
        <Edges color="#111111" />
      </mesh>

      {/* Left: Locked Clearing Bank (85% frozen) */}
      <group position={[-2.4, 0.28, 0]}>
        <mesh position={[0, 0.16, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.9, 0.32, 2.5]} />
          <meshStandardMaterial color="#D6D3C9" roughness={0.8} metalness={0.04} />
          <Edges color="#111111" />
        </mesh>
        <mesh position={[0, 1.38, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.45, 2.1, 1.85]} />
          <meshStandardMaterial color="#E6E4DC" roughness={0.78} metalness={0.04} />
          <Edges color="#111111" />
        </mesh>
        {/* 4 classical pillars */}
        {[-0.95, -0.32, 0.32, 0.95].map((px) => (
          <mesh key={px} position={[px, 1.38, 1.02]} castShadow>
            <cylinderGeometry args={[0.13, 0.14, 2.1, 16]} />
            <meshStandardMaterial color="#F7F5EE" roughness={0.68} metalness={0.05} />
            <Edges color="#111111" threshold={30} />
          </mesh>
        ))}
        {/* Roof entablature + triangular pediment cap */}
        <mesh position={[0, 2.6, 0.08]} castShadow>
          <boxGeometry args={[2.85, 0.34, 2.35]} />
          <meshStandardMaterial color="#3A424B" roughness={0.62} metalness={0.1} />
          <Edges color="#111111" />
        </mesh>
        {/* Signal Red lock seal + crossbar */}
        <mesh position={[0, 1.15, 1.2]} castShadow>
          <boxGeometry args={[1.65, 0.22, 0.14]} />
          <meshStandardMaterial color={NBE_COLORS.red} roughness={0.45} metalness={0.06} />
          <Edges color="#111111" />
        </mesh>
        <mesh position={[0, 0.95, 1.32]} castShadow>
          <boxGeometry args={[0.56, 0.56, 0.24]} />
          <meshStandardMaterial color="#3A424B" roughness={0.44} metalness={0.28} />
          <Edges color="#111111" />
        </mesh>
      </group>

      {/* Center bridge arrow strip */}
      <mesh position={[0, 0.31, 0]} receiveShadow>
        <boxGeometry args={[1.8, 0.06, 0.9]} />
        <meshStandardMaterial color={NBE_COLORS.red} roughness={0.5} metalness={0.04} />
        <Edges color="#111111" />
      </mesh>

      {/* Right: Bright Oak Local Pub Counter (11,000 pubs clearing cheques) */}
      <group position={[2.45, 0.28, 0]}>
        {/* Emerald floor mat accent */}
        <mesh position={[0, 0.05, 0]} receiveShadow>
          <boxGeometry args={[2.85, 0.1, 2.45]} />
          <meshStandardMaterial color="#1F5944" roughness={0.85} metalness={0.03} />
          <Edges color="#111111" />
        </mesh>
        {/* Warm oak bar counter */}
        <mesh position={[0, 0.68, 0.1]} castShadow receiveShadow>
          <boxGeometry args={[2.45, 1.16, 1.25]} />
          <meshStandardMaterial color="#C8935A" roughness={0.68} metalness={0.04} />
          <Edges color="#111111" />
        </mesh>
        {/* Countertop lip */}
        <mesh position={[0, 1.32, 0.1]} castShadow receiveShadow>
          <boxGeometry args={[2.68, 0.14, 1.48]} />
          <meshStandardMaterial color="#DFC29B" roughness={0.58} metalness={0.04} />
          <Edges color="#111111" />
        </mesh>
        {/* Stacked endorsed cheques ledger on left side of bar */}
        {[0, 1, 2, 3, 4].map((idx) => (
          <mesh
            key={idx}
            position={[-0.55 + (idx % 2) * 0.04, 1.46 + idx * 0.14, 0.1]}
            rotation={[0, (idx - 2) * 0.06, 0]}
            castShadow
          >
            <boxGeometry args={[0.92, 0.11, 0.56]} />
            <meshStandardMaterial color={idx === 4 ? NBE_COLORS.red : "#FBF9F2"} roughness={0.65} metalness={0.02} />
            <Edges color="#111111" />
          </mesh>
        ))}
        {/* Iconic tall stout pint glass + creamy foam head */}
        <mesh position={[0.62, 1.98, 0.1]} castShadow>
          <cylinderGeometry args={[0.32, 0.25, 1.18, 20]} />
          <meshStandardMaterial color="#1F1916" roughness={0.32} metalness={0.14} />
          <Edges color="#111111" threshold={32} />
        </mesh>
        <mesh position={[0.62, 2.66, 0.1]} castShadow>
          <cylinderGeometry args={[0.33, 0.32, 0.24, 20]} />
          <meshStandardMaterial color="#F7F2E4" roughness={0.78} metalness={0.02} />
          <Edges color="#111111" threshold={32} />
        </mesh>
      </group>

      {/* Coin arc strictly above maxBarTop (2.78) + 0.60 clearance */}
      <CoinStream pts={arcPts} count={6} speed={0.014} radius={0.2} />
    </group>
  );
};

/** Mode 2: £1.83B Annual GDP vs. £5.0B Uncleared Cheques Mountain (2.7x taller). */
const ClearingMountainScene: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const grow = Easing.out(Easing.cubic)(Math.min(1, localFrame / 32));
  const hGdp = 1.65 * (0.2 + grow * 0.8);
  const hCheq = 4.45 * (0.2 + grow * 0.8);
  const arcPts = useMemo(
    () =>
      [
        [-2.2, 3.05, 0.0],
        [-0.7, 5.15, 0.8],
        [1.1, 5.65, 0.4],
        [2.2, 5.35, -0.4],
      ] as Array<[number, number, number]>,
    [],
  );

  return (
    <group>
      {/* Plinth */}
      <mesh position={[0, 0.14, 0]} receiveShadow castShadow>
        <boxGeometry args={[8.4, 0.28, 3.8]} />
        <meshStandardMaterial color="#ECEAE2" roughness={0.86} metalness={0.04} />
        <Edges color="#111111" />
      </mesh>

      {/* Left tower: £1.83B 1970 Annual GDP */}
      <mesh position={[-2.1, 0.28 + hGdp / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.95, hGdp, 1.95]} />
        <meshStandardMaterial color="#3B4754" roughness={0.62} metalness={0.08} />
        <Edges color="#111111" />
      </mesh>

      {/* Middle benchmark bar (1.0x reference line) */}
      <mesh position={[0, 0.28 + hGdp, 0]} castShadow>
        <boxGeometry args={[2.1, 0.08, 0.14]} />
        <meshStandardMaterial color="#111111" roughness={0.6} metalness={0.05} />
      </mesh>

      {/* Right tower: £5.0B Uncleared Cheque Mountain (~2.7x GDP) */}
      <group position={[2.0, 0.28, 0]}>
        {Array.from({ length: 8 }).map((_, i) => {
          const segH = hCheq / 8;
          return (
            <mesh
              key={i}
              position={[(i % 2 === 0 ? -0.05 : 0.05), segH * i + segH / 2, 0]}
              rotation={[0, (i % 3 - 1) * 0.04, 0]}
              castShadow
              receiveShadow
            >
              <boxGeometry args={[2.05, segH * 0.94, 1.85]} />
              <meshStandardMaterial
                color={i === 7 ? NBE_COLORS.red : i % 2 === 0 ? "#FBF8F0" : "#E6E0D2"}
                roughness={0.62}
                metalness={0.04}
              />
              <Edges color="#111111" />
            </mesh>
          );
        })}
      </group>

      {/* Coin arc strictly cleared above top of cheque stack */}
      <CoinStream pts={arcPts} count={6} speed={0.013} radius={0.2} />
    </group>
  );
};

export const PubClearingDiorama: React.FC<PubClearingDioramaProps> = ({
  width = 1680,
  height = 740,
  mode = "vault_vs_pub",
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
  const target = mode === "clearing_mountain" ? TARGET_MOUNTAIN : TARGET_VAULT;
  const { pos, zoom } = computeCamera(localFrame, sweepDurationFrames, mode);
  const effZoom = zoom * zoomScale;
  const yaw = Math.sin(localFrame * 0.014) * 0.085;

  const callouts = useMemo(() => {
    if (!showCallouts) return [];
    const items =
      mode === "clearing_mountain"
        ? [
            { pt: [-3.95, 1.35, 1.3] as [number, number, number], label: "1970 GDP: £1.83B", tone: "ink" as const },
            { pt: [4.1, 3.65, 0.8] as [number, number, number], label: "UNCLEARED: £5.0B (2.7x)", tone: "red" as const },
          ]
        : [
            { pt: [-4.45, 1.65, 0.9] as [number, number, number], label: "85% FROZEN VAULT", tone: "ink" as const },
            { pt: [0.35, 2.05, 0.3] as [number, number, number], label: "TRUST LOOP", tone: "red" as const },
            { pt: [3.25, 2.75, 0.4] as [number, number, number], label: "11,000 PUBS", tone: "red" as const },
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
        <SceneRendererSetup3D exposure={1.16} envIntensity={0.82} />
        <CamSync pos={pos} zoom={effZoom} target={target} />

        <hemisphereLight args={["#FFFFFF", "#E6E2D8", 1.28]} />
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
        <directionalLight position={[-10, 6, -6]} intensity={0.62} color="#F6F8FC" />

        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.35, 0]} receiveShadow>
          <planeGeometry args={[60, 60]} />
          <shadowMaterial transparent opacity={0.14} />
        </mesh>

        <group position={GROUP_OFFSET} rotation={[0, yaw, 0]}>
          {mode === "clearing_mountain" ? (
            <ClearingMountainScene localFrame={localFrame} />
          ) : (
            <VaultVsPubScene localFrame={localFrame} />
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
        const left = Math.max(24, Math.min(width - 260, c.x - 108));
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
