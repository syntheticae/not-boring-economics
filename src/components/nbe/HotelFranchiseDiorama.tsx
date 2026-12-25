import React, { useEffect, useMemo } from "react";
import { Edges } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { NBE_COLORS, NBE_FONTS } from "../../design/tokens";

export type HotelFranchiseDioramaMode = "brick_vs_flag" | "bonvoy_float";

export interface HotelFranchiseDioramaProps {
  width?: number;
  height?: number;
  mode?: HotelFranchiseDioramaMode;
  title?: string;
  subtitle?: string;
  startFrame?: number;
  sweepDurationFrames?: number;
  zoomScale?: number;
  showCallouts?: boolean;
}

const TARGET_BRICK: [number, number, number] = [0.0, 2.6, 0.0];
const TARGET_BONVOY: [number, number, number] = [0.0, 2.6, 0.0];
const GROUP_OFFSET: [number, number, number] = [0, -0.5, 0];

/** Bright Daylight Studio IBL + ACESFilmic + PCFSoftShadowMap (anti-murk standard, luma >= 200). */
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
  mode: HotelFranchiseDioramaMode,
) {
  const t = Math.max(0, Math.min(1, localFrame / Math.max(1, totalFrames)));
  const s1 = Easing.out(Easing.cubic)(Math.min(1, t / 0.45));
  const s2 = Easing.inOut(Easing.sin)(Math.max(0, (t - 0.45) / 0.55));
  if (mode === "bonvoy_float") {
    return {
      pos: [
        interpolate(s1, [0, 1], [13.2, 12.1]) + interpolate(s2, [0, 1], [0, -0.85]),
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

/** Studio-gold coin stream siphoning royalties off the top (gold STRICTLY inside 3D coins). */
const RoyaltyCoinOrbit: React.FC<{
  center: [number, number, number];
  radiusX: number;
  radiusZ: number;
  y: number;
  count?: number;
  speed?: number;
}> = ({ center, radiusX, radiusZ, y, count = 8, speed = 0.048 }) => {
  const frame = useCurrentFrame();
  return (
    <group>
      {Array.from({ length: count }).map((_, i) => {
        const ang = frame * speed + (i / count) * Math.PI * 2;
        const x = center[0] + Math.cos(ang) * radiusX;
        const z = center[2] + Math.sin(ang) * radiusZ;
        const bob = Math.sin(ang * 2 + frame * 0.08) * 0.12;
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

/** Heavy solid architectural hotel tower representing the capital-heavy REIT landlord. */
const BrickHotelTower: React.FC<{ position: [number, number, number] }> = ({ position }) => (
  <group position={position}>
    {/* Heavy concrete foundation plinth */}
    <mesh position={[0, 0.22, 0]} receiveShadow castShadow>
      <boxGeometry args={[4.2, 0.44, 4.2]} />
      <meshStandardMaterial color="#DFDDD6" roughness={0.76} metalness={0.04} />
      <Edges color="#484848" threshold={20} />
    </mesh>
    {/* Solid masonry main tower */}
    <mesh position={[0, 2.05, 0]} castShadow receiveShadow>
      <boxGeometry args={[2.55, 3.22, 2.35]} />
      <meshStandardMaterial color="#9BA2A9" roughness={0.62} metalness={0.08} />
      <Edges color="#2C3036" threshold={20} />
    </mesh>
    {/* Concrete roof cornice + mechanical penthouse */}
    <mesh position={[0, 3.74, 0]} castShadow>
      <boxGeometry args={[2.76, 0.2, 2.55]} />
      <meshStandardMaterial color="#6F7780" roughness={0.58} metalness={0.1} />
      <Edges color="#222222" threshold={20} />
    </mesh>
    <mesh position={[0.45, 4.08, -0.3]} castShadow>
      <boxGeometry args={[0.95, 0.48, 0.85]} />
      <meshStandardMaterial color="#59616A" roughness={0.55} metalness={0.14} />
      <Edges color="#1E2226" threshold={20} />
    </mesh>
    {/* Crisp recessed window grid on front face */}
    {[-0.72, 0, 0.72].map((wx) =>
      [1.15, 1.95, 2.75].map((wy) => (
        <mesh key={`${wx}-${wy}`} position={[wx, wy, 1.2]}>
          <boxGeometry args={[0.42, 0.48, 0.06]} />
          <meshStandardMaterial color="#38434F" roughness={0.35} metalness={0.22} />
          <Edges color="#1B2127" threshold={20} />
        </mesh>
      )),
    )}
    {/* Entrance canopy */}
    <mesh position={[0, 0.72, 1.46]} castShadow>
      <boxGeometry args={[1.15, 0.14, 0.62]} />
      <meshStandardMaterial color="#2A2D32" roughness={0.5} metalness={0.12} />
      <Edges color="#111111" threshold={20} />
    </mesh>
  </group>
);

/** Paper-thin hollow hotel false-front propped by timber A-frame struts + red Brand Flag. */
const AssetLightFlagFacade: React.FC<{ position: [number, number, number]; localFrame: number }> = ({
  position,
  localFrame,
}) => {
  const flagWave = Math.sin(localFrame * 0.09) * 0.08;
  return (
    <group position={position}>
      {/* Clean warm studio plinth */}
      <mesh position={[0, 0.22, 0]} receiveShadow castShadow>
        <boxGeometry args={[4.6, 0.44, 4.4]} />
        <meshStandardMaterial color="#F1EFE7" roughness={0.74} metalness={0.04} />
        <Edges color="#444444" threshold={20} />
      </mesh>
      {/* Paper-thin single-plane limestone facade wall (no building behind it!) */}
      <mesh position={[0, 2.02, 0.72]} castShadow receiveShadow>
        <boxGeometry args={[3.1, 3.16, 0.18]} />
        <meshStandardMaterial color="#FAF7EE" roughness={0.58} metalness={0.04} />
        <Edges color="#2C2C2C" threshold={20} />
      </mesh>
      {/* Decorative facade windows on front */}
      {[-0.95, 0, 0.95].map((wx) =>
        [1.3, 2.45].map((wy) => (
          <mesh key={`f-${wx}-${wy}`} position={[wx, wy, 0.83]}>
            <boxGeometry args={[0.44, 0.54, 0.04]} />
            <meshStandardMaterial color="#333B44" roughness={0.36} metalness={0.18} />
          </mesh>
        )),
      )}
      {/* Raw timber A-frame bracing struts behind the hollow wall */}
      {[-1.05, 0, 1.05].map((sx, idx) => (
        <group key={`strut-${idx}`} position={[sx, 0.44, 0.62]}>
          <mesh position={[0, 1.38, -0.78]} rotation={[0.52, 0, 0]} castShadow>
            <boxGeometry args={[0.14, 3.05, 0.14]} />
            <meshStandardMaterial color="#B98755" roughness={0.74} metalness={0.02} />
            <Edges color="#5B3D1F" threshold={20} />
          </mesh>
          <mesh position={[0, 0.95, -0.58]} castShadow>
            <boxGeometry args={[0.12, 0.12, 1.15]} />
            <meshStandardMaterial color="#B98755" roughness={0.74} metalness={0.02} />
            <Edges color="#5B3D1F" threshold={20} />
          </mesh>
        </group>
      ))}
      {/* Signal Red Brand Flagpole + Banner perched cleanly atop the hollow facade */}
      <mesh position={[0, 4.18, 0.72]} castShadow>
        <cylinderGeometry args={[0.06, 0.06, 1.32, 12]} />
        <meshStandardMaterial color="#222222" roughness={0.45} metalness={0.22} />
      </mesh>
      <mesh position={[0.68, 4.46, 0.72]} rotation={[0, flagWave, 0]} castShadow>
        <boxGeometry args={[1.32, 0.62, 0.1]} />
        <meshStandardMaterial color={NBE_COLORS.red} roughness={0.38} metalness={0.06} />
        <Edges color="#FFFFFF" threshold={20} />
      </mesh>
      {/* Orbiting Studio-Gold Royalty Coins — elevated cleanly above facade windows & flagpole */}
      <RoyaltyCoinOrbit center={[0, 0, 0.1]} radiusX={1.82} radiusZ={1.55} y={3.65} count={8} speed={0.052} />
    </group>
  );
};

const BrickVsFlagScene: React.FC<{ localFrame: number }> = ({ localFrame }) => (
  <group>
    <BrickHotelTower position={[-3.35, 0, 0]} />
    {/* Signal Red Archival Divider Bar */}
    <mesh position={[0, 0.44, 0]} castShadow>
      <boxGeometry args={[0.16, 0.88, 4.7]} />
      <meshStandardMaterial color={NBE_COLORS.red} roughness={0.42} metalness={0.06} />
      <Edges color="#6B100C" threshold={20} />
    </mesh>
    <AssetLightFlagFacade position={[3.35, 0, 0]} localFrame={localFrame} />
  </group>
);

const BonvoyFloatScene: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const pulse = 1 + Math.sin(localFrame * 0.075) * 0.035;
  return (
    <group>
      {/* Broad Archival Studio Base */}
      <mesh position={[0, 0.22, 0]} receiveShadow castShadow>
        <boxGeometry args={[10.4, 0.44, 5.2]} />
        <meshStandardMaterial color="#EFECE3" roughness={0.74} metalness={0.04} />
        <Edges color="#4A4A4A" threshold={20} />
      </mesh>

      {/* Left: Three Separate Flag Tiers (Luxury / Premium / Select) */}
      <group position={[-3.0, 0.44, 0]}>
        {[
          { x: -1.1, h: 2.6, col: "#363D45" },
          { x: 0.0, h: 2.0, col: "#7A828B" },
          { x: 1.1, h: 1.5, col: "#B4B9BE" },
        ].map((t, i) => (
          <group key={i} position={[t.x, 0, 0]}>
            <mesh position={[0, t.h / 2, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.82, t.h, 1.35]} />
              <meshStandardMaterial color={t.col} roughness={0.58} metalness={0.08} />
              <Edges color="#222222" threshold={20} />
            </mesh>
            {/* Red flag cap on each tier */}
            <mesh position={[0, t.h + 0.16, 0]} castShadow>
              <boxGeometry args={[0.88, 0.22, 1.4]} />
              <meshStandardMaterial color={NBE_COLORS.red} roughness={0.4} metalness={0.06} />
              <Edges color="#FFFFFF" threshold={20} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Center: Signal Red Royalty Conduit Track */}
      <mesh position={[0, 0.56, 0]} receiveShadow>
        <boxGeometry args={[2.5, 0.24, 0.82]} />
        <meshStandardMaterial color={NBE_COLORS.red} roughness={0.42} metalness={0.06} />
        <Edges color="#5E100C" threshold={20} />
      </mesh>

      {/* Right: Central $9.40B Bonvoy Points & Credit-Card Float Vault */}
      <group position={[2.8, 0.44, 0]}>
        <mesh position={[0, 1.65, 0]} scale={[pulse, 1, pulse]} castShadow receiveShadow>
          <boxGeometry args={[2.7, 3.3, 2.3]} />
          <meshStandardMaterial color="#FAF8F2" roughness={0.55} metalness={0.05} />
          <Edges color="#222222" threshold={20} />
        </mesh>
        {/* Red Vault Header Band */}
        <mesh position={[0, 3.0, 0]} castShadow>
          <boxGeometry args={[2.84, 0.62, 2.44]} />
          <meshStandardMaterial color={NBE_COLORS.red} roughness={0.38} metalness={0.06} />
          <Edges color="#FFFFFF" threshold={20} />
        </mesh>
        {/* Co-Brand Credit Card Slab Leaning In Front (with silver EMV chip & crimson brand band) */}
        <group position={[0, 0.85, 1.56]} rotation={[-0.22, 0, 0]}>
          <mesh castShadow>
            <boxGeometry args={[1.98, 1.24, 0.14]} />
            <meshStandardMaterial color="#252A32" roughness={0.38} metalness={0.22} />
            <Edges color="#FFFFFF" threshold={20} />
          </mesh>
          {/* Crimson top-right co-brand stripe */}
          <mesh position={[0.0, 0.38, 0.08]}>
            <boxGeometry args={[1.82, 0.22, 0.03]} />
            <meshStandardMaterial color={NBE_COLORS.red} roughness={0.4} metalness={0.08} />
          </mesh>
          {/* Brushed silver EMV smart chip */}
          <mesh position={[-0.56, 0.02, 0.085]}>
            <boxGeometry args={[0.38, 0.28, 0.03]} />
            <meshStandardMaterial color="#D8DEE6" roughness={0.25} metalness={0.62} />
            <Edges color="#5A636E" threshold={20} />
          </mesh>
          {/* Subtle embossed digit bars */}
          <mesh position={[0.14, -0.32, 0.08]}>
            <boxGeometry args={[1.45, 0.11, 0.02]} />
            <meshStandardMaterial color="#8A94A0" roughness={0.45} metalness={0.3} />
          </mesh>
        </group>
        <RoyaltyCoinOrbit center={[0, 0, 0]} radiusX={2.0} radiusZ={1.65} y={3.85} count={9} speed={0.056} />
      </group>
    </group>
  );
};

export const HotelFranchiseDiorama: React.FC<HotelFranchiseDioramaProps> = ({
  width = 1920,
  height = 1080,
  mode = "brick_vs_flag",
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
  const target = mode === "bonvoy_float" ? TARGET_BONVOY : TARGET_BRICK;
  const yaw = interpolate(Math.sin(localFrame * 0.016), [-1, 1], [-0.075, 0.075]);

  const callouts = useMemo(() => {
    if (!showCallouts) return [];
    const pts: Array<{ pt: [number, number, number]; label: string; sub: string; accent?: boolean }> =
      mode === "bonvoy_float"
        ? [
            { pt: [-3.0, 3.6, 0.0], label: "37 BRAND FLAGS", sub: "10,241 hotels · $5.44B fees" },
            { pt: [2.8, 5.2, 0.0], label: "$9.40B LOYALTY FLOAT", sub: "0% upfront cash + card fees", accent: true },
          ]
        : [
            { pt: [-3.35, 4.5, 0.0], label: "LANDLORD OWNS WALLS", sub: "$10.64B PP&E · 14.0% margin" },
            { pt: [3.35, 5.15, 0.4], label: "MARRIOTT OWNS FLAG", sub: "0.49% owned · 59.3% margin", accent: true },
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

        {/* Wide 140x140 Bright Archival Studio Floor */}
        <mesh position={[0, -0.52, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[140, 140]} />
          <meshStandardMaterial color={NBE_COLORS.paper} roughness={0.95} metalness={0.0} />
        </mesh>

        <group position={GROUP_OFFSET} rotation={[0, yaw, 0]}>
          {mode === "bonvoy_float" ? (
            <BonvoyFloatScene localFrame={localFrame} />
          ) : (
            <BrickVsFlagScene localFrame={localFrame} />
          )}
        </group>
      </ThreeCanvas>

      {/* Clean Top Studio Header (>= 100px safe margin on 16:9; 12px inside embedded 9:16 box) */}
      {title ? (
        <div
          style={{
            position: "absolute",
            top: width < 1200 ? 12 : 100,
            left: width < 1200 ? 28 : 88,
            right: width < 1200 ? 28 : 88,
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
        const clampedX = Math.max(210, Math.min(width - 210, c.x));
        const clampedY = Math.max(150, Math.min(height - 150, c.y - 36));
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
