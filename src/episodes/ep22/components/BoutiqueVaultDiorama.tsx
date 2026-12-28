import React, { useEffect, useMemo } from "react";
import { Edges } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { DioramaEditorialLayer, type DioramaEditorialLayerProps } from "../../../components/nbe/DioramaEditorialLayer";

export type BoutiqueVaultDioramaMode = "allocation_wall" | "cpo_vault";

export interface BoutiqueVaultDioramaProps {
  width?: number;
  height?: number;
  mode?: BoutiqueVaultDioramaMode;
  title?: string;
  subtitle?: string;
  startFrame?: number;
  sweepDurationFrames?: number;
  zoomScale?: number;
  showCallouts?: boolean;
  showLedgerGrid?: boolean;
  editorialLayer?: Omit<DioramaEditorialLayerProps, "width" | "height" | "localFrame">;
}

const TARGET_WALL: [number, number, number] = [0.0, 1.95, 0.0];
const TARGET_CPO: [number, number, number] = [0.0, 2.0, 0.0];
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

function computeCamera(localFrame: number, totalFrames: number, mode: BoutiqueVaultDioramaMode) {
  const t = Math.max(0, Math.min(1, localFrame / Math.max(1, totalFrames)));
  const s1 = Easing.out(Easing.cubic)(Math.min(1, t / 0.35));
  const s2 = Easing.inOut(Easing.sin)(Math.max(0, Math.min(1, (t - 0.35) / 0.35)));
  const s3 = Easing.inOut(Easing.cubic)(Math.max(0, (t - 0.70) / 0.30));
  if (mode === "cpo_vault") {
    return {
      pos: [
        interpolate(s1, [0, 1], [13.5, 11.4]) + interpolate(s2, [0, 1], [0, -1.5]) + interpolate(s3, [0, 1], [0, 0.9]),
        interpolate(s1, [0, 1], [9.4, 8.2]) + interpolate(s2, [0, 1], [0, -0.5]) + interpolate(s3, [0, 1], [0, 0.35]),
        interpolate(s1, [0, 1], [16.4, 14.2]) + interpolate(s2, [0, 1], [0, -1.0]) + interpolate(s3, [0, 1], [0, 0.7]),
      ] as [number, number, number],
      zoom: interpolate(s1, [0, 1], [66, 75]) + interpolate(s2, [0, 1], [0, 4]) + interpolate(s3, [0, 1], [0, -2]),
    };
  }
  return {
    pos: [
      interpolate(s1, [0, 1], [14.0, 11.6]) + interpolate(s2, [0, 1], [0, -1.8]) + interpolate(s3, [0, 1], [0, 1.0]),
      interpolate(s1, [0, 1], [9.6, 8.3]) + interpolate(s2, [0, 1], [0, -0.55]) + interpolate(s3, [0, 1], [0, 0.4]),
      interpolate(s1, [0, 1], [16.8, 14.6]) + interpolate(s2, [0, 1], [0, -1.1]) + interpolate(s3, [0, 1], [0, 0.75]),
    ] as [number, number, number],
    zoom: interpolate(s1, [0, 1], [64, 73]) + interpolate(s2, [0, 1], [0, 4]) + interpolate(s3, [0, 1], [0, -2]),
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

/** 3D Watch Box & Wax-Seal Courier Stream gliding continuously from Boutique -> Swiss Service -> RCPO Vault. */
const CertifiedBoxStream: React.FC<{
  from: [number, number, number];
  ctrl: [number, number, number];
  to: [number, number, number];
  frame: number;
  count?: number;
  speed?: number;
}> = ({ from, ctrl, to, frame, count = 4, speed = 0.013 }) => {
  const items = useMemo(() => Array.from({ length: count }, (_, i) => i), [count]);
  return (
    <group>
      {items.map((i) => {
        const u = (frame * speed + i / count) % 1;
        const inv = 1 - u;
        const x = inv * inv * from[0] + 2 * inv * u * ctrl[0] + u * u * to[0];
        const y = inv * inv * from[1] + 2 * inv * u * ctrl[1] + u * u * to[1];
        const z = inv * inv * from[2] + 2 * inv * u * ctrl[2] + u * u * to[2];
        const sealed = u > 0.45;
        return (
          <group key={i} position={[x, y, z]} rotation={[0, frame * 0.035 + i * 1.1, 0]}>
            {/* Cream/Emerald Luxury Watch Case */}
            <mesh castShadow>
              <boxGeometry args={[0.48, 0.34, 0.42]} />
              <meshStandardMaterial color={sealed ? "#194A32" : "#FFFFFF"} roughness={0.36} metalness={0.1} />
              <Edges color="#181A1F" />
            </mesh>
            {/* Wax-Seal Red Ribbon once certified past midpoint */}
            <mesh position={[0, 0.19, 0]}>
              <cylinderGeometry args={[0.13, 0.13, 0.05, 16]} />
              <meshStandardMaterial color={sealed ? "#D7261E" : "#B8B5AA"} roughness={0.38} metalness={0.18} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};

/** Continuous 3D Gold Profit Coin Stack (gold token strictly permitted on 3D coins inside IsoDiorama!). */
const ProfitCoinStream: React.FC<{ center: [number, number, number]; frame: number; count?: number }> = ({
  center,
  frame,
  count = 6,
}) => {
  const coins = useMemo(() => Array.from({ length: count }, (_, i) => i), [count]);
  return (
    <group position={center}>
      {coins.map((i) => {
        const cycle = (frame * 0.025 + i / count) % 1;
        const angle = i * 1.05 + frame * 0.03;
        const r = 0.28 + (i % 2) * 0.18;
        const y = 0.2 + cycle * 1.45;
        const op = cycle < 0.15 ? cycle / 0.15 : cycle > 0.85 ? (1 - cycle) / 0.15 : 1;
        return (
          <mesh
            key={i}
            position={[Math.cos(angle) * r, y, Math.sin(angle) * r]}
            rotation={[Math.PI / 2, frame * 0.06 + i, 0]}
            scale={[op, op, op]}
            castShadow
          >
            <cylinderGeometry args={[0.17, 0.17, 0.055, 20]} />
            <meshStandardMaterial color="#F5B800" roughness={0.26} metalness={0.68} />
            <Edges color="#8C6200" />
          </mesh>
        );
      })}
    </group>
  );
};

/** Mode 1 (Ch05): Flagship Boutique Exhibition Showcase -> Bucherer Control Gate -> Official RCPO Vault. */
const AllocationWallScene: React.FC<{ localFrame: number; fps: number }> = ({ localFrame, fps }) => {
  const enter = spring({ frame: localFrame, fps, config: { damping: 16, stiffness: 118, mass: 0.9 } });
  const spinY = localFrame * 0.04;
  const gateLift = Math.sin(localFrame * 0.045) * 0.14;
  const sealBounce = Math.abs(Math.sin(localFrame * 0.07)) * 0.26;

  const leftPlaque = useMemo(
    () => makePlaqueTexture("BUCHERER · 100+ DOORS", "EXHIBITION", "#FFFFFF", "#181A1F", "#D7261E"),
    [],
  );
  const centerPlaque = useMemo(
    () => makePlaqueTexture("SWISS FACTORY AUDIT", "2-YR RCPO", "#194A32", "#FFFFFF", "#FFFFFF"),
    [],
  );
  const rightPlaque = useMemo(
    () => makePlaqueTexture("OFFICIAL RESALE VAULT", "+23–30%", "#D7261E", "#FFFFFF", "#181A1F"),
    [],
  );

  useEffect(() => {
    return () => {
      leftPlaque.dispose();
      centerPlaque.dispose();
      rightPlaque.dispose();
    };
  }, [leftPlaque, centerPlaque, rightPlaque]);

  return (
    <group scale={[enter, enter, enter]}>
      {/* Warm Ivory Architectural Plinth Base with Crisp Crimson Perimeter Rim */}
      <mesh position={[0, 0.18, 0]} receiveShadow castShadow>
        <boxGeometry args={[10.4, 0.36, 5.2]} />
        <meshStandardMaterial color="#EAE6DC" roughness={0.62} metalness={0.04} />
        <Edges color="#181A1F" />
      </mesh>
      <mesh position={[0, 0.375, 0]} receiveShadow>
        <boxGeometry args={[10.15, 0.05, 4.95]} />
        <meshStandardMaterial color="#F7F5EE" roughness={0.55} />
        <Edges color="#D7261E" />
      </mesh>
      <mesh position={[0, 0.05, 0]}>
        <boxGeometry args={[10.52, 0.1, 5.32]} />
        <meshStandardMaterial color="#D7261E" roughness={0.48} />
      </mesh>

      {/* LEFT: Flagship Boutique Glass Showcase ("Exhibition Only") */}
      <group position={[-3.35, 0.38, 0.15]}>
        <mesh position={[0, 0.95, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.3, 1.9, 2.3]} />
          <meshStandardMaterial color="#FAF8F2" roughness={0.42} metalness={0.05} />
          <Edges color="#181A1F" />
        </mesh>
        {/* Emerald Velvet Cushion Pedestal */}
        <mesh position={[0, 2.02, 0]} castShadow>
          <boxGeometry args={[1.65, 0.24, 1.65]} />
          <meshStandardMaterial color="#194A32" roughness={0.72} />
          <Edges color="#111111" />
        </mesh>
        {/* Revolving Steel Watch Sculpture */}
        <group position={[0, 2.62, 0]} rotation={[0.25, spinY, 0]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.52, 0.52, 0.22, 28]} />
            <meshStandardMaterial color="#D6DAE0" roughness={0.22} metalness={0.78} />
            <Edges color="#181A1F" />
          </mesh>
          <mesh position={[0, 0.12, 0]}>
            <cylinderGeometry args={[0.42, 0.42, 0.04, 24]} />
            <meshStandardMaterial color="#181A1F" roughness={0.3} metalness={0.35} />
          </mesh>
          <mesh position={[0, 0.13, 0]}>
            <torusGeometry args={[0.46, 0.06, 12, 28]} />
            <meshStandardMaterial color="#194A32" roughness={0.35} metalness={0.45} />
          </mesh>
        </group>
        {/* Clear Protective Glass Vitrine Frame */}
        <mesh position={[0, 2.65, 0]}>
          <boxGeometry args={[1.95, 1.48, 1.95]} />
          <meshStandardMaterial color="#FFFFFF" transparent opacity={0.18} roughness={0.12} metalness={0.1} />
          <Edges color="#181A1F" />
        </mesh>
        {/* Front Plaque */}
        <mesh position={[0, 1.0, 1.2]}>
          <planeGeometry args={[1.96, 0.98]} />
          <meshBasicMaterial map={leftPlaque} />
        </mesh>
      </group>

      {/* CENTER: Bucherer Control Arch & Crimson VIP Velvet Barrier */}
      <group position={[0, 0.38, -0.15]}>
        {/* Left & Right Stanchion Pillars */}
        <mesh position={[-1.05, 1.5, 0]} castShadow>
          <boxGeometry args={[0.42, 3.0, 0.42]} />
          <meshStandardMaterial color="#252932" roughness={0.38} metalness={0.35} />
          <Edges color="#111111" />
        </mesh>
        <mesh position={[1.05, 1.5, 0]} castShadow>
          <boxGeometry args={[0.42, 3.0, 0.42]} />
          <meshStandardMaterial color="#252932" roughness={0.38} metalness={0.35} />
          <Edges color="#111111" />
        </mesh>
        {/* Top Arch Lintel */}
        <mesh position={[0, 3.22, 0]} castShadow>
          <boxGeometry args={[2.75, 0.56, 0.72]} />
          <meshStandardMaterial color="#194A32" roughness={0.45} />
          <Edges color="#111111" />
        </mesh>
        {/* Kinetic Stamping Press Head (descending seal verification) */}
        <mesh position={[0, 2.42 - sealBounce, 0]} castShadow>
          <cylinderGeometry args={[0.38, 0.42, 0.35, 24]} />
          <meshStandardMaterial color="#D7261E" roughness={0.35} metalness={0.22} />
          <Edges color="#181A1F" />
        </mesh>
        {/* Crimson VIP Velvet Rope Barrier */}
        <mesh position={[0, 0.92 + gateLift, 0.95]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.09, 0.09, 2.1, 16]} />
          <meshStandardMaterial color="#D7261E" roughness={0.55} />
        </mesh>
        <mesh position={[0, 3.22, 0.44]}>
          <planeGeometry args={[1.95, 0.96]} />
          <meshBasicMaterial map={centerPlaque} />
        </mesh>
      </group>

      {/* RIGHT: Official RCPO Certified Steel Vault + Dealer Profit Coin Stream */}
      <group position={[3.35, 0.38, 0.15]}>
        <mesh position={[0, 1.25, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.45, 2.5, 2.35]} />
          <meshStandardMaterial color="#20242C" roughness={0.36} metalness={0.32} />
          <Edges color="#F5F3EC" />
        </mesh>
        {/* Brushed Steel Vault Dial Wheel (rotating continuously) */}
        <group position={[0, 1.92, 1.22]} rotation={[0, 0, -localFrame * 0.05]}>
          <mesh>
            <torusGeometry args={[0.42, 0.075, 12, 24]} />
            <meshStandardMaterial color="#E4E7EC" roughness={0.22} metalness={0.82} />
          </mesh>
          <mesh>
            <boxGeometry args={[0.82, 0.08, 0.08]} />
            <meshStandardMaterial color="#D7261E" roughness={0.35} />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <boxGeometry args={[0.82, 0.08, 0.08]} />
            <meshStandardMaterial color="#D7261E" roughness={0.35} />
          </mesh>
        </group>
        {/* Vault Plaque */}
        <mesh position={[0, 0.72, 1.22]}>
          <planeGeometry args={[2.0, 0.98]} />
          <meshBasicMaterial map={rightPlaque} />
        </mesh>
        {/* Rising 3D Gold Dealer-Profit Coins atop the Vault */}
        <ProfitCoinStream center={[0, 2.48, 0]} frame={localFrame} count={6} />
      </group>

      {/* Continuous Arcing Certified Watch Boxes Flowing Cleanly Above Glass Cube & Lintel */}
      <CertifiedBoxStream
        from={[-2.05, 3.68, 0.2]}
        ctrl={[0.0, 5.25, -0.15]}
        to={[2.95, 3.15, 0.2]}
        frame={localFrame}
        count={4}
        speed={0.012}
      />
    </group>
  );
};

/** Mode 2 (Short2 9:16): Gray Market Tray ($15K) vs Official Swiss RCPO Certified Vault (+30% Trust Markup). */
const CpoVaultScene: React.FC<{ localFrame: number; fps: number }> = ({ localFrame, fps }) => {
  const enter = spring({ frame: localFrame, fps, config: { damping: 15, stiffness: 125, mass: 0.88 } });
  const leftPlaque = useMemo(
    () => makePlaqueTexture("OPEN GRAY MARKET", "$15,000", "#FFFFFF", "#181A1F", "#181A1F"),
    [],
  );
  const rightPlaque = useMemo(
    () => makePlaqueTexture("OFFICIAL RCPO SEAL", "+30% EXTRA", "#D7261E", "#FFFFFF", "#181A1F"),
    [],
  );

  useEffect(() => {
    return () => {
      leftPlaque.dispose();
      rightPlaque.dispose();
    };
  }, [leftPlaque, rightPlaque]);

  return (
    <group scale={[enter, enter, enter]}>
      <mesh position={[0, 0.18, 0]} receiveShadow castShadow>
        <boxGeometry args={[8.6, 0.36, 4.8]} />
        <meshStandardMaterial color="#EDEAE0" roughness={0.62} />
        <Edges color="#181A1F" />
      </mesh>

      {/* Left: Uncertified Gray Market Pedestal */}
      <group position={[-2.4, 0.38, 0.1]}>
        <mesh position={[0, 0.82, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.3, 1.64, 2.2]} />
          <meshStandardMaterial color="#F7F5EE" roughness={0.48} />
          <Edges color="#181A1F" />
        </mesh>
        <mesh position={[0, 0.85, 1.14]}>
          <planeGeometry args={[1.95, 0.96]} />
          <meshBasicMaterial map={leftPlaque} />
        </mesh>
        {/* Plain Unsealed Watch Box */}
        <mesh position={[0, 1.92, 0]} rotation={[0, localFrame * 0.025, 0]} castShadow>
          <boxGeometry args={[0.92, 0.56, 0.82]} />
          <meshStandardMaterial color="#D5D2C8" roughness={0.55} />
          <Edges color="#181A1F" />
        </mesh>
      </group>

      {/* Right: Certified Official Boutique Vault */}
      <group position={[2.4, 0.38, 0.1]}>
        <mesh position={[0, 1.25, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.5, 2.5, 2.3]} />
          <meshStandardMaterial color="#194A32" roughness={0.42} />
          <Edges color="#111111" />
        </mesh>
        <mesh position={[0, 1.0, 1.2]}>
          <planeGeometry args={[2.05, 1.0]} />
          <meshBasicMaterial map={rightPlaque} />
        </mesh>
        {/* Floating Official Wax Seal Disc + Rising 3D Profit Coins */}
        <mesh position={[0, 2.85 + Math.sin(localFrame * 0.08) * 0.12, 0]} rotation={[Math.PI / 2, localFrame * 0.05, 0]} castShadow>
          <cylinderGeometry args={[0.56, 0.56, 0.14, 24]} />
          <meshStandardMaterial color="#D7261E" roughness={0.32} metalness={0.22} />
          <Edges color="#181A1F" />
        </mesh>
        <ProfitCoinStream center={[0, 2.55, 0]} frame={localFrame} count={5} />
      </group>

      {/* Gliding Certified Watch Boxes Crossing Gray -> RCPO Vault */}
      <CertifiedBoxStream
        from={[-2.2, 2.55, 0.1]}
        ctrl={[0.0, 4.35, -0.2]}
        to={[2.2, 3.05, 0.1]}
        frame={localFrame}
        count={4}
        speed={0.015}
      />
    </group>
  );
};

export const BoutiqueVaultDiorama: React.FC<BoutiqueVaultDioramaProps> = ({
  width = 1920,
  height = 1080,
  mode = "allocation_wall",
  title,
  subtitle,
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

  const target = mode === "cpo_vault" ? TARGET_CPO : TARGET_WALL;
  const cam = computeCamera(localFrame, sweepDurationFrames, mode);
  const effZoom = cam.zoom * zoomScale * (isVertical ? 0.96 : 1.0);
  const yaw = interpolate(localFrame, [0, Math.max(1, sweepDurationFrames)], [-0.09, 0.09], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const resolvedTitle =
    title ?? (mode === "cpo_vault" ? "OFFICIAL TRUST MARKUP: +23% TO +30%" : "BUCHERER + CERTIFIED PRE-OWNED VAULT");
  const resolvedSubtitle =
    subtitle ??
    (mode === "cpo_vault"
      ? "BUYERS PAY THOUSANDS EXTRA FOR SWISS AUTHENTICATION & WAX SEAL"
      : "100+ DIRECT SHOWROOMS · 2-YEAR RCPO RULE · 100% DEALER RETAIL PROFIT");

  const bottomCards =
    mode === "cpo_vault"
      ? [
          { label: "GRAY MARKET", value: "$15,000", accent: false, reveal: 6 },
          { label: "RCPO PREMIUM", value: "+23%–30%", accent: true, reveal: 18 },
        ]
      : [
          { label: "BUCHERER TAKEOVER", value: "100+ STORES", accent: false, reveal: 8 },
          { label: "RCPO ELIGIBILITY", value: "2+ YRS OLD", accent: false, reveal: 22 },
          { label: "DEALER PROFIT KEEP", value: "100% KEPT", accent: true, reveal: 36 },
        ];

  return (
    <div style={{ position: "relative", width, height, backgroundColor: "#F7F5EE", overflow: "hidden" }}>
      <ThreeCanvas
        width={width}
        height={height}
        orthographic
        camera={{ position: cam.pos, zoom: effZoom, near: 0.1, far: 100 }}
        shadows
        style={{ width, height, backgroundColor: "#F7F5EE" }}
      >
        <color attach="background" args={["#F7F5EE"]} />
        <SceneRendererSetup3D exposure={1.24} envIntensity={0.92} />
        <CamSync pos={cam.pos} zoom={effZoom} target={target} />

        <ambientLight intensity={0.78} color="#FFFFFF" />
        <hemisphereLight args={["#FFFFFF", "#E8E4DA", 0.72]} />
        <directionalLight
          position={[9, 16, 11]}
          intensity={1.55}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
          shadow-camera-left={-12}
          shadow-camera-right={12}
          shadow-camera-top={12}
          shadow-camera-bottom={-12}
          shadow-bias={-0.0004}
        />

        {/* Seamless Bright Shadow-Catcher Floor (mean luma >= 215) */}
        <mesh position={[0, -0.46, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[160, 160]} />
          <shadowMaterial transparent opacity={0.14} />
        </mesh>

        <group position={GROUP_OFFSET} rotation={[0, yaw, 0]}>
          {mode === "cpo_vault" ? (
            <CpoVaultScene localFrame={localFrame} fps={fps} />
          ) : (
            <AllocationWallScene localFrame={localFrame} fps={fps} />
          )}
        </group>
      </ThreeCanvas>

      {/* Reusable v5.2 Editorial Overlay Stage */}
      {(showLedgerGrid || editorialLayer) && (
        <DioramaEditorialLayer
          width={width}
          height={height}
          localFrame={localFrame}
          showLedgerGrid={editorialLayer?.showLedgerGrid ?? showLedgerGrid}
          notes={editorialLayer?.notes}
          markers={editorialLayer?.markers}
          stickers={editorialLayer?.stickers}
          miniChart={editorialLayer?.miniChart}
          stamp={editorialLayer?.stamp}
        />
      )}

      {/* Top Editorial Header Banner */}
      <div
        style={{
          position: "absolute",
          left: isVertical ? 84 : 74,
          top: isVertical ? 334 : 52,
          right: isVertical ? 204 : 74,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            display: "inline-block",
            backgroundColor: NBE_COLORS.red,
            color: "#FFFFFF",
            fontFamily: NBE_FONTS.mono,
            fontSize: isVertical ? 14 : 16,
            fontWeight: 800,
            letterSpacing: 1.8,
            padding: "5px 14px",
          }}
        >
          3D LUXURY SUPPLY-CHAIN MODEL
        </div>
        <div
          style={{
            fontFamily: NBE_FONTS.condensed,
            fontSize: isVertical ? 52 : 62,
            fontWeight: 700,
            color: NBE_COLORS.ink,
            lineHeight: 1.0,
            marginTop: 10,
          }}
        >
          {resolvedTitle}
        </div>
        <div
          style={{
            fontFamily: NBE_FONTS.body,
            fontSize: isVertical ? 19 : 23,
            fontWeight: 600,
            color: NBE_COLORS.muted,
            marginTop: 6,
          }}
        >
          {resolvedSubtitle}
        </div>
      </div>

      {/* Bottom Data Callout Dock (strictly clear of 9:16 captions) */}
      {showCallouts && (
        <div
          style={{
            position: "absolute",
            left: isVertical ? 84 : 74,
            right: isVertical ? 204 : 74,
            bottom: isVertical ? 450 : 62,
            display: "flex",
            justifyContent: "space-between",
            gap: 18,
            pointerEvents: "none",
          }}
        >
          {bottomCards.map((c, idx) => {
            const pOp = interpolate(localFrame, [c.reveal, c.reveal + 12], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const pY = interpolate(localFrame, [c.reveal, c.reveal + 14], [14, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.out(Easing.cubic),
            });
            return (
              <div
                key={idx}
                style={{
                  flex: 1,
                  backgroundColor: c.accent ? NBE_COLORS.ink : "#FFFFFF",
                  border: `2.5px solid ${c.accent ? NBE_COLORS.red : NBE_COLORS.ink}`,
                  borderLeft: `8px solid ${c.accent ? NBE_COLORS.red : NBE_COLORS.ink}`,
                  padding: isVertical ? "10px 12px" : "12px 18px",
                  boxShadow: "0 12px 24px rgba(17,17,17,0.14)",
                  opacity: pOp,
                  transform: `translateY(${pY.toFixed(1)}px)`,
                }}
              >
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: isVertical ? 11 : 12.5,
                    fontWeight: 800,
                    letterSpacing: 1.3,
                    color: c.accent ? NBE_COLORS.red : NBE_COLORS.muted,
                  }}
                >
                  {c.label}
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: isVertical ? 28 : 38,
                    fontWeight: 700,
                    color: c.accent ? "#FFFFFF" : NBE_COLORS.ink,
                    lineHeight: 1.05,
                    marginTop: 2,
                  }}
                >
                  {c.value}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
