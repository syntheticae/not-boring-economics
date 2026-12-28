import React, { useEffect, useMemo } from "react";
import { Edges } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { DioramaEditorialLayer, type DioramaEditorialLayerProps } from "./DioramaEditorialLayer";
import { NBE_COLORS, NBE_FONTS } from "../../design/tokens";

export type CornerLandlordDioramaMode = "lease_enforcer" | "master_sublease";

export interface CornerLandlordDioramaProps {
  width?: number;
  height?: number;
  mode?: CornerLandlordDioramaMode;
  title?: string;
  subtitle?: string;
  startFrame?: number;
  sweepDurationFrames?: number;
  zoomScale?: number;
  showCallouts?: boolean;
  showLedgerGrid?: boolean;
  editorialLayer?: Omit<DioramaEditorialLayerProps, "width" | "height" | "localFrame">;
}

const TARGET_ENFORCER: [number, number, number] = [0.0, 1.9, 0.0];
const TARGET_SUBLEASE: [number, number, number] = [0.0, 1.85, 0.0];
const GROUP_OFFSET: [number, number, number] = [0, -0.45, 0];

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

function computeCamera(localFrame: number, totalFrames: number, mode: CornerLandlordDioramaMode) {
  const t = Math.max(0, Math.min(1, localFrame / Math.max(1, totalFrames)));
  const s1 = Easing.out(Easing.cubic)(Math.min(1, t / 0.35));
  const s2 = Easing.inOut(Easing.sin)(Math.max(0, Math.min(1, (t - 0.35) / 0.35)));
  const s3 = Easing.inOut(Easing.cubic)(Math.max(0, (t - 0.70) / 0.30));
  if (mode === "master_sublease") {
    return {
      pos: [
        interpolate(s1, [0, 1], [13.4, 11.2]) + interpolate(s2, [0, 1], [0, -1.6]) + interpolate(s3, [0, 1], [0, 0.8]),
        interpolate(s1, [0, 1], [9.2, 8.0]) + interpolate(s2, [0, 1], [0, -0.45]) + interpolate(s3, [0, 1], [0, 0.35]),
        interpolate(s1, [0, 1], [16.2, 14.0]) + interpolate(s2, [0, 1], [0, -1.1]) + interpolate(s3, [0, 1], [0, 0.7]),
      ] as [number, number, number],
      zoom: interpolate(s1, [0, 1], [66, 74]) + interpolate(s2, [0, 1], [0, 4]) + interpolate(s3, [0, 1], [0, -2]),
    };
  }
  return {
    pos: [
      interpolate(s1, [0, 1], [14.2, 11.8]) + interpolate(s2, [0, 1], [0, -1.8]) + interpolate(s3, [0, 1], [0, 1.0]),
      interpolate(s1, [0, 1], [9.6, 8.2]) + interpolate(s2, [0, 1], [0, -0.55]) + interpolate(s3, [0, 1], [0, 0.4]),
      interpolate(s1, [0, 1], [16.8, 14.4]) + interpolate(s2, [0, 1], [0, -1.1]) + interpolate(s3, [0, 1], [0, 0.75]),
    ] as [number, number, number],
    zoom: interpolate(s1, [0, 1], [63, 72]) + interpolate(s2, [0, 1], [0, 4]) + interpolate(s3, [0, 1], [0, -2]),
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
    ctx.font = "800 31px monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(topText, 256, 62, 456);
    const mainPx = mainText.length >= 12 ? 54 : mainText.length >= 9 ? 66 : 82;
    ctx.font = `900 ${mainPx}px sans-serif`;
    ctx.fillText(mainText, 256, 164, 456);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Continuous 3D golden rent-coin stream arcing from the corner drive-thru into the landlord vault tower. */
const RentCoinArcStream: React.FC<{
  from: [number, number, number];
  ctrl: [number, number, number];
  to: [number, number, number];
  frame: number;
  count?: number;
  speed?: number;
}> = ({ from, ctrl, to, frame, count = 6, speed = 0.015 }) => {
  const items = useMemo(() => Array.from({ length: count }, (_, i) => i), [count]);
  return (
    <group>
      {items.map((i) => {
        const u = (frame * speed + i / count) % 1;
        const inv = 1 - u;
        const x = inv * inv * from[0] + 2 * inv * u * ctrl[0] + u * u * to[0];
        const y = inv * inv * from[1] + 2 * inv * u * ctrl[1] + u * u * to[1];
        const z = inv * inv * from[2] + 2 * inv * u * ctrl[2] + u * u * to[2];
        return (
          <mesh key={i} position={[x, y, z]} rotation={[Math.PI / 2, frame * 0.09 + i, 0]} castShadow>
            <cylinderGeometry args={[0.28, 0.28, 0.09, 20]} />
            <meshStandardMaterial color="#E6AE24" roughness={0.26} metalness={0.78} />
          </mesh>
        );
      })}
    </group>
  );
};

/** Rebounding 3D "REIT SPLIT" proposal cubes bouncing off the Signal Red 20-year lease lock barrier. */
const ReboundingProposalBlocks: React.FC<{ frame: number }> = ({ frame }) => {
  const items = useMemo(() => [0, 1, 2], []);
  return (
    <group>
      {items.map((i) => {
        const phase = ((frame * 0.014 + i * 0.33) % 1);
        const approaching = phase < 0.46;
        const t = approaching ? phase / 0.46 : (phase - 0.46) / 0.54;
        const x = approaching
          ? interpolate(t, [0, 1], [-4.8, -1.65])
          : interpolate(t, [0, 1], [-1.65, -4.4]);
        const y = approaching
          ? 1.15 + Math.sin(t * Math.PI) * 0.45
          : 1.15 + Math.sin(t * Math.PI) * 1.15;
        const z = 1.9 + (i - 1) * 0.55;
        const rot = approaching ? t * 0.6 : 0.6 + t * 2.8;
        return (
          <mesh key={i} position={[x, y, z]} rotation={[rot, rot * 0.7, 0]} castShadow>
            <boxGeometry args={[0.42, 0.42, 0.42]} />
            <meshStandardMaterial color={approaching ? "#252932" : "#D7261E"} roughness={0.4} metalness={0.14} />
            <Edges color="#111111" />
          </mesh>
        );
      })}
    </group>
  );
};

const CornerLandlordScene: React.FC<{
  mode: CornerLandlordDioramaMode;
  localFrame: number;
  sweepFrames: number;
  zoomScale: number;
  fps: number;
}> = ({ mode, localFrame, sweepFrames, zoomScale, fps }) => {
  const cam = computeCamera(localFrame, sweepFrames, mode);
  const target = mode === "master_sublease" ? TARGET_SUBLEASE : TARGET_ENFORCER;

  const baseP = spring({ frame: Math.max(0, localFrame), fps, config: { damping: 16, stiffness: 170, mass: 0.9 } });
  const vaultP = spring({ frame: Math.max(0, localFrame - 10), fps, config: { damping: 15, stiffness: 185, mass: 0.85 } });
  const keyBob = Math.sin(localFrame * 0.07) * 0.14;
  const keyRot = Math.sin(localFrame * 0.04) * 0.22;

  const leftPlaque = useMemo(
    () =>
      makePlaqueTexture(
        mode === "master_sublease" ? "MASTER TENANT" : "CORNER STORE",
        mode === "master_sublease" ? "44% LEASED" : "20-YR LEASE",
        "#FFFFFF",
        "#111111",
        "#111111",
      ),
    [mode],
  );
  const rightPlaque = useMemo(
    () =>
      makePlaqueTexture(
        mode === "master_sublease" ? "GROSS-SALES RENT" : "LANDLORD VAULT",
        mode === "master_sublease" ? "71% VARIABLE" : "$10.44B / YR",
        "#111111",
        "#FFFFFF",
        "#D7261E",
      ),
    [mode],
  );

  useEffect(() => {
    return () => {
      leftPlaque.dispose();
      rightPlaque.dispose();
    };
  }, [leftPlaque, rightPlaque]);

  return (
    <>
      <SceneRendererSetup3D exposure={1.24} envIntensity={0.92} />
      <color attach="background" args={[NBE_COLORS.paper]} />
      <CamSync pos={cam.pos} zoom={cam.zoom * zoomScale} target={target} />

      <ambientLight intensity={0.85} />
      <directionalLight
        position={[11, 18, 12]}
        intensity={1.55}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-left={-12}
        shadow-camera-right={12}
        shadow-camera-top={12}
        shadow-camera-bottom={-12}
      />
      <directionalLight position={[-9, 10, -8]} intensity={0.55} />

      {/* Seamless Shadow-Catching Studio Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.46, 0]} receiveShadow>
        <planeGeometry args={[140, 140]} />
        <shadowMaterial opacity={0.14} />
      </mesh>

      <group position={GROUP_OFFSET}>
        {/* LEFT PLATFORM — Corner Asphalt Lot + Red-Roofed Drive-Thru Restaurant */}
        <group position={[-2.9, 0, 0]} scale={[1, Math.max(0.05, baseP), 1]}>
          {/* Concrete Foundation Deed Plinth */}
          <mesh position={[0, 0.34, 0]} castShadow receiveShadow>
            <boxGeometry args={[4.4, 0.68, 3.8]} />
            <meshStandardMaterial color="#E6E1D5" roughness={0.62} metalness={0.05} />
            <Edges color="#1A1A1A" />
          </mesh>
          {/* Dark Asphalt Parking Slab */}
          <mesh position={[0, 0.74, 0]} castShadow receiveShadow>
            <boxGeometry args={[4.2, 0.14, 3.6]} />
            <meshStandardMaterial color="#34373D" roughness={0.78} metalness={0.05} />
            <Edges color="#111111" />
          </mesh>
          {/* White Fast-Food Restaurant Body */}
          <mesh position={[0, 1.48, -0.15]} castShadow receiveShadow>
            <boxGeometry args={[2.75, 1.34, 2.1]} />
            <meshStandardMaterial color="#F8F7F2" roughness={0.42} metalness={0.06} />
            <Edges color="#181A1F" />
          </mesh>
          {/* Signature Matte Crimson Mansard Roof */}
          <mesh position={[0, 2.38, -0.15]} castShadow receiveShadow>
            <boxGeometry args={[3.05, 0.52, 2.35]} />
            <meshStandardMaterial color="#D7261E" roughness={0.34} metalness={0.12} />
            <Edges color="#181A1F" />
          </mesh>
          {/* Drive-Thru Window Accent */}
          <mesh position={[0.0, 1.42, 0.92]}>
            <boxGeometry args={[1.65, 0.62, 0.06]} />
            <meshStandardMaterial color="#21252D" roughness={0.22} metalness={0.35} />
          </mesh>
          {/* Left Front Plaque */}
          <mesh position={[0, 0.38, 1.93]}>
            <planeGeometry args={[2.9, 0.62]} />
            <meshBasicMaterial map={leftPlaque} />
          </mesh>
        </group>

        {/* CENTER SIGNAL-RED LEASE GATE & FLOATING MASTER KEY */}
        <group position={[0.0, 0, 0]}>
          {/* Structural Bridge Slab */}
          <mesh position={[0, 0.34, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.55, 0.42, 1.65]} />
            <meshStandardMaterial color="#D7261E" roughness={0.35} metalness={0.14} />
            <Edges color="#111111" />
          </mesh>
          {/* Vertical Signal Red Lease Enforcement Arch */}
          <mesh position={[0, 1.95, 0]} castShadow>
            <boxGeometry args={[0.38, 2.8, 0.38]} />
            <meshStandardMaterial color="#D7261E" roughness={0.34} metalness={0.18} />
            <Edges color="#111111" />
          </mesh>
          {/* Floating Brass Landlord Key Beam */}
          <group position={[0, 3.65 + keyBob, 0]} rotation={[0, keyRot, 0]}>
            <mesh position={[-0.65, 0, 0]} castShadow>
              <torusGeometry args={[0.36, 0.11, 14, 24]} />
              <meshStandardMaterial color="#C89B3C" roughness={0.28} metalness={0.74} />
            </mesh>
            <mesh position={[0.25, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
              <cylinderGeometry args={[0.1, 0.1, 1.35, 16]} />
              <meshStandardMaterial color="#C89B3C" roughness={0.28} metalness={0.74} />
            </mesh>
            <mesh position={[0.72, -0.22, 0]} castShadow>
              <boxGeometry args={[0.28, 0.34, 0.12]} />
              <meshStandardMaterial color="#C89B3C" roughness={0.28} metalness={0.74} />
            </mesh>
          </group>
        </group>

        {/* RIGHT PLATFORM — Corporate Landlord Vault Tower (84.2% Margin Engine) */}
        <group position={[3.0, 0, 0]} scale={[1, Math.max(0.05, vaultP), 1]}>
          {/* Heavy Stone Vault Pedestal */}
          <mesh position={[0, 0.4, 0]} castShadow receiveShadow>
            <boxGeometry args={[3.9, 0.8, 3.6]} />
            <meshStandardMaterial color="#1E2128" roughness={0.44} metalness={0.18} />
            <Edges color="#111111" />
          </mesh>
          {/* Tall Obsidian Landlord Vault Monolith */}
          <mesh position={[0, 2.35, -0.15]} castShadow receiveShadow>
            <boxGeometry args={[2.8, 3.1, 2.4]} />
            <meshStandardMaterial color="#252932" roughness={0.36} metalness={0.25} />
            <Edges color="#D7261E" />
          </mesh>
          {/* Signal Red Crown Cornice */}
          <mesh position={[0, 4.02, -0.15]} castShadow>
            <boxGeometry args={[3.05, 0.3, 2.65]} />
            <meshStandardMaterial color="#D7261E" roughness={0.32} metalness={0.16} />
            <Edges color="#111111" />
          </mesh>
          {/* Stacked 3D Gold Rent Coins Atop Vault */}
          {[-0.65, 0, 0.65].map((cx, ci) => (
            <mesh key={ci} position={[cx, 4.35 + ci * 0.14, -0.15]} castShadow>
              <cylinderGeometry args={[0.38, 0.38, 0.36 + ci * 0.24, 24]} />
              <meshStandardMaterial color="#E6AE24" roughness={0.25} metalness={0.8} />
            </mesh>
          ))}
          {/* Right Vault Front Plaque */}
          <mesh position={[0, 0.42, 1.83]}>
            <planeGeometry args={[2.8, 0.64]} />
            <meshBasicMaterial map={rightPlaque} />
          </mesh>
        </group>

        {/* Continuous Kinetic 3D Physics: Golden Rent-Coin Arc + Rebounding Split Proposals */}
        <RentCoinArcStream
          from={[-2.6, 2.65, 0]}
          ctrl={[0.0, 5.1, 0.6]}
          to={[2.9, 4.3, -0.15]}
          frame={localFrame}
          count={6}
          speed={0.015}
        />
        {mode === "lease_enforcer" && <ReboundingProposalBlocks frame={localFrame} />}
      </group>
    </>
  );
};

export const CornerLandlordDiorama: React.FC<CornerLandlordDioramaProps> = ({
  width = 1920,
  height = 1080,
  mode = "lease_enforcer",
  title = "20-YEAR LEASE CONTROL OVER PRIME CORNERS",
  subtitle = "NO REIT SPLIT (NOV 2015) · CORPORATE KEEPS THE KEYS",
  startFrame = 0,
  sweepDurationFrames = 420,
  zoomScale = 1.0,
  showCallouts = true,
  showLedgerGrid = true,
  editorialLayer,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - startFrame);
  const isVertical = height > width;

  return (
    <div style={{ position: "relative", width, height, backgroundColor: NBE_COLORS.paper, overflow: "hidden" }}>
      <ThreeCanvas
        width={width}
        height={height}
        orthographic
        camera={{ position: [14.2, 9.6, 16.8], zoom: 63 * zoomScale, near: 0.1, far: 200 }}
        shadows
      >
        <CornerLandlordScene
          mode={mode}
          localFrame={localFrame}
          sweepFrames={sweepDurationFrames}
          zoomScale={zoomScale}
          fps={fps}
        />
      </ThreeCanvas>

      {/* Top Editorial Banner */}
      {showCallouts && (
        <div
          style={{
            position: "absolute",
            top: isVertical ? 265 : 64,
            left: isVertical ? 68 : 78,
            maxWidth: isVertical ? width - 250 : 940,
            backgroundColor: "rgba(253,253,251,0.94)",
            border: `3px solid ${NBE_COLORS.ink}`,
            borderLeft: `9px solid ${NBE_COLORS.red}`,
            padding: isVertical ? "12px 18px" : "14px 22px",
            boxShadow: "0 14px 32px rgba(17,17,17,0.14)",
            zIndex: 18,
          }}
        >
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: isVertical ? 12 : 14, fontWeight: 800, letterSpacing: 1.8, color: NBE_COLORS.red }}>
            {subtitle}
          </div>
          <div style={{ fontFamily: NBE_FONTS.serif, fontSize: isVertical ? 28 : 34, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 1.08, marginTop: 4 }}>
            {title}
          </div>
        </div>
      )}

      {/* Kinetic 3D Editorial Stage Overlay (v5.2/v5.3) */}
      {editorialLayer ? (
        <DioramaEditorialLayer
          width={width}
          height={height}
          localFrame={localFrame}
          showLedgerGrid={editorialLayer.showLedgerGrid ?? showLedgerGrid}
          {...editorialLayer}
        />
      ) : null}
    </div>
  );
};
