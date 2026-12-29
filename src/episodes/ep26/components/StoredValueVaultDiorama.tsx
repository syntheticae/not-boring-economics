import React, { useEffect, useMemo } from "react";
import { Edges } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { DioramaEditorialLayer, type DioramaEditorialLayerProps } from "../../../components/nbe/DioramaEditorialLayer";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";

export type StoredValueVaultMode = "float_conveyor" | "breakage_siphon";

export interface StoredValueVaultDioramaProps {
  width?: number;
  height?: number;
  mode?: StoredValueVaultMode;
  title?: string;
  subtitle?: string;
  startFrame?: number;
  sweepDurationFrames?: number;
  zoomScale?: number;
  showCallouts?: boolean;
  showLedgerGrid?: boolean;
  editorialLayer?: Omit<DioramaEditorialLayerProps, "width" | "height" | "localFrame">;
}

const TARGET_CENTER: [number, number, number] = [0.25, 1.35, 0.0];
const GROUP_OFFSET: [number, number, number] = [0, -0.45, 0];

const SceneRendererSetup3D: React.FC<{ exposure?: number; envIntensity?: number }> = ({
  exposure = 1.24,
  envIntensity = 0.94,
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

function computeCamera(localFrame: number, totalFrames: number, mode: StoredValueVaultMode) {
  const t = Math.max(0, Math.min(1, localFrame / Math.max(1, totalFrames)));
  const s1 = Easing.out(Easing.cubic)(Math.min(1, t / 0.34));
  const s2 = Easing.inOut(Easing.sin)(Math.max(0, Math.min(1, (t - 0.34) / 0.36)));
  const s3 = Easing.inOut(Easing.cubic)(Math.max(0, (t - 0.7) / 0.3));
  if (mode === "breakage_siphon") {
    return {
      pos: [
        interpolate(s1, [0, 1], [13.4, 11.2]) + interpolate(s2, [0, 1], [0, -1.6]) + interpolate(s3, [0, 1], [0, 0.9]),
        interpolate(s1, [0, 1], [9.1, 7.9]) + interpolate(s2, [0, 1], [0, -0.45]) + interpolate(s3, [0, 1], [0, 0.3]),
        interpolate(s1, [0, 1], [15.8, 13.6]) + interpolate(s2, [0, 1], [0, -1.0]) + interpolate(s3, [0, 1], [0, 0.65]),
      ] as [number, number, number],
      zoom: interpolate(s1, [0, 1], [63, 71]) + interpolate(s2, [0, 1], [0, 4.5]) + interpolate(s3, [0, 1], [0, -2]),
    };
  }
  return {
    pos: [
      interpolate(s1, [0, 1], [14.0, 11.5]) + interpolate(s2, [0, 1], [0, -1.8]) + interpolate(s3, [0, 1], [0, 1.0]),
      interpolate(s1, [0, 1], [9.5, 8.1]) + interpolate(s2, [0, 1], [0, -0.5]) + interpolate(s3, [0, 1], [0, 0.35]),
      interpolate(s1, [0, 1], [16.5, 14.0]) + interpolate(s2, [0, 1], [0, -1.1]) + interpolate(s3, [0, 1], [0, 0.7]),
    ] as [number, number, number],
    zoom: interpolate(s1, [0, 1], [61, 69]) + interpolate(s2, [0, 1], [0, 4.5]) + interpolate(s3, [0, 1], [0, -2]),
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
    ctx.font = "800 30px monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(topText, 256, 62, 456);
    const mainPx = mainText.length >= 11 ? 56 : 78;
    ctx.font = `900 ${mainPx}px sans-serif`;
    ctx.fillText(mainText, 256, 166, 456);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/** Gleaming 3D Studio Gold coins arcing continuously along quadratic Bezier paths (gold strictly 3D). */
const FloatCoinArc: React.FC<{
  from: [number, number, number];
  ctrl: [number, number, number];
  to: [number, number, number];
  frame: number;
  count?: number;
  speed?: number;
}> = ({ from, ctrl, to, frame, count = 6, speed = 0.015 }) => (
  <group>
    {Array.from({ length: count }).map((_, i) => {
      const rawT = (frame * speed + i / count) % 1;
      const omt = 1 - rawT;
      const x = omt * omt * from[0] + 2 * omt * rawT * ctrl[0] + rawT * rawT * to[0];
      const y = omt * omt * from[1] + 2 * omt * rawT * ctrl[1] + rawT * rawT * to[1];
      const z = omt * omt * from[2] + 2 * omt * rawT * ctrl[2] + rawT * rawT * to[2];
      const rotY = frame * 0.12 + i * 1.1;
      return (
        <mesh key={i} position={[x, y, z]} rotation={[Math.PI / 2, rotY, 0.2]} castShadow>
          <cylinderGeometry args={[0.24, 0.24, 0.08, 18]} />
          <meshStandardMaterial color="#F5B800" emissive="#A67400" emissiveIntensity={0.42} roughness={0.3} metalness={0.35} />
        </mesh>
      );
    })}
  </group>
);

/** Continuous prepaid card / mobile reload tiles gliding into the 0% vault hopper. */
const ReloadCardStream: React.FC<{ frame: number }> = ({ frame }) => {
  const cards = [0, 1, 2, 3, 4];
  return (
    <group>
      {cards.map((idx) => {
        const phase = (frame * 0.014 + idx / cards.length) % 1;
        const x = interpolate(phase, [0, 1], [-5.2, -0.75]);
        const y = 0.72 + Math.abs(Math.sin(frame * 0.16 + idx * 1.4)) * 0.07;
        const z = idx % 2 === 0 ? -0.32 : 0.32;
        return (
          <mesh key={idx} position={[x, y, z]} castShadow>
            <boxGeometry args={[0.62, 0.14, 0.42]} />
            <meshStandardMaterial color={idx % 2 === 0 ? "#1D5E43" : "#FAFAF7"} roughness={0.35} metalness={0.1} />
            <Edges color="#111111" />
          </mesh>
        );
      })}
    </group>
  );
};

/** Stylized minimalist paper coffee cup sitting atop the cafe counter. */
const MiniCoffeeCup3D: React.FC<{ position: [number, number, number]; scale?: number }> = ({ position, scale = 1 }) => (
  <group position={position} scale={scale}>
    <mesh position={[0, 0.45, 0]} castShadow>
      <cylinderGeometry args={[0.34, 0.24, 0.9, 16]} />
      <meshStandardMaterial color="#FAFAF7" roughness={0.45} />
    </mesh>
    <mesh position={[0, 0.44, 0]} castShadow>
      <cylinderGeometry args={[0.315, 0.275, 0.36, 16]} />
      <meshStandardMaterial color="#1D5E43" roughness={0.62} />
    </mesh>
    <mesh position={[0, 0.95, 0]} castShadow>
      <cylinderGeometry args={[0.37, 0.35, 0.12, 16]} />
      <meshStandardMaterial color="#FFFFFF" roughness={0.32} />
    </mesh>
  </group>
);

const VaultConveyorScene: React.FC<{
  localFrame: number;
  totalFrames: number;
  mode: StoredValueVaultMode;
}> = ({ localFrame, totalFrames, mode }) => {
  const { fps } = useVideoConfig();
  const buildP = spring({ frame: Math.max(0, localFrame), fps, config: { damping: 18, stiffness: 120 } });
  const wheelAngle = localFrame * 0.045;
  const breakageRise = interpolate(localFrame, [20, Math.max(110, totalFrames * 0.72)], [0.62, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const reservoirPulse = 1 + Math.sin(localFrame * 0.065) * 0.035;

  const appTex = useMemo(() => makePlaqueTexture("36M REWARDS", "$15.1B / YR", "#1A1B1E", "#FFFFFF", "#1D5E43"), []);
  const vaultTex = useMemo(() => makePlaqueTexture("0.00% COST", "$1.68B FLOAT", "#1D5E43", "#FFFFFF", "#111111"), []);
  const breakTex = useMemo(() => makePlaqueTexture("ZERO COGS", "$222M BREAK", "#D7261E", "#FFFFFF", "#111111"), []);

  useEffect(() => {
    return () => {
      appTex.dispose();
      vaultTex.dispose();
      breakTex.dispose();
    };
  }, [appTex, vaultTex, breakTex]);

  const cam = computeCamera(localFrame, totalFrames, mode);

  return (
    <>
      <SceneRendererSetup3D exposure={1.24} envIntensity={0.94} />
      <CamSync pos={cam.pos} zoom={cam.zoom} target={TARGET_CENTER} />
      <color attach="background" args={["#F2EFE9"]} />
      <ambientLight intensity={0.85} />
      <directionalLight
        position={[12, 18, 14]}
        intensity={1.55}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-12}
        shadow-camera-right={12}
        shadow-camera-top={12}
        shadow-camera-bottom={-12}
      />
      <directionalLight position={[-10, 8, -8]} intensity={0.55} color="#FFF8EC" />

      <group position={GROUP_OFFSET} scale={0.92 + buildP * 0.08}>
        {/* Seamless bright shadow-catcher studio floor */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
          <planeGeometry args={[140, 140]} />
          <shadowMaterial opacity={0.18} />
        </mesh>

        {/* Left: Mobile App Reload Terminal + Conveyor Track */}
        <group position={[-5.1, 0, 0]}>
          <mesh position={[0, 1.15, 0]} castShadow receiveShadow>
            <boxGeometry args={[2.0, 2.3, 2.0]} />
            <meshStandardMaterial color="#23252A" roughness={0.38} metalness={0.22} />
            <Edges color="#111111" />
          </mesh>
          <mesh position={[0, 1.5, 1.02]}>
            <planeGeometry args={[1.72, 0.86]} />
            <meshBasicMaterial map={appTex} />
          </mesh>
          {/* Conveyor deck bridging into central vault */}
          <mesh position={[2.6, 0.34, 0]} castShadow receiveShadow>
            <boxGeometry args={[3.8, 0.24, 1.3]} />
            <meshStandardMaterial color="#D9D5CA" roughness={0.55} />
            <Edges color="#111111" />
          </mesh>
        </group>

        {/* Gliding prepaid cards */}
        <ReloadCardStream frame={localFrame} />

        {/* Center Hero: Subterranean Brushed-Steel 0% Vault + Cafe Cup Counter on Top */}
        <group position={[0.1, 0, 0]}>
          {/* Steel vault plinth */}
          <mesh position={[0, 1.15, 0]} castShadow receiveShadow>
            <boxGeometry args={[3.4, 2.3, 3.0]} />
            <meshStandardMaterial color="#BFC3C8" roughness={0.34} metalness={0.42} />
            <Edges color="#111111" />
          </mesh>
          {/* Forest-green emerald trim band */}
          <mesh position={[0, 2.42, 0]} castShadow receiveShadow>
            <boxGeometry args={[3.62, 0.26, 3.22]} />
            <meshStandardMaterial color="#1D5E43" roughness={0.45} />
            <Edges color="#111111" />
          </mesh>
          {/* Inner pulsing cash stack visible at upper rim */}
          <mesh position={[0, 2.66, -0.78]} scale={[1, reservoirPulse, 1]} castShadow>
            <boxGeometry args={[1.5, 0.4, 1.05]} />
            <meshStandardMaterial color="#F5B800" emissive="#A67400" emissiveIntensity={0.32} roughness={0.3} metalness={0.35} />
            <Edges color="#8A5E00" />
          </mesh>
          {/* Cafe Cups atop the Vault Deck */}
          <MiniCoffeeCup3D position={[-0.95, 2.55, 0.72]} scale={1.15} />
          <MiniCoffeeCup3D position={[0.98, 2.55, 0.72]} scale={0.92} />

          {/* Front Vault Plaque */}
          <mesh position={[0, 1.72, 1.52]}>
            <planeGeometry args={[2.1, 0.92]} />
            <meshBasicMaterial map={vaultTex} />
          </mesh>

          {/* Continuously Rotating Mechanical Steel Vault Wheel on front lower face */}
          <group position={[0, 0.68, 1.56]} rotation={[0, 0, wheelAngle]}>
            <mesh castShadow>
              <torusGeometry args={[0.48, 0.085, 10, 24]} />
              <meshStandardMaterial color="#585D65" roughness={0.28} metalness={0.62} />
            </mesh>
            {[0, Math.PI / 3, (2 * Math.PI) / 3].map((ang, idx) => (
              <mesh key={idx} rotation={[0, 0, ang]} castShadow>
                <boxGeometry args={[0.94, 0.09, 0.09]} />
                <meshStandardMaterial color="#3A3E44" roughness={0.3} metalness={0.55} />
              </mesh>
            ))}
            <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
              <cylinderGeometry args={[0.16, 0.16, 0.16, 14]} />
              <meshStandardMaterial color="#D7261E" roughness={0.35} metalness={0.25} />
            </mesh>
          </group>
        </group>

        {/* Side Red-Valved Breakage Conduit Pipe */}
        <group position={[2.8, 1.12, 0]}>
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.24, 0.24, 2.2, 14]} />
            <meshStandardMaterial color="#D7261E" roughness={0.38} metalness={0.2} />
          </mesh>
          {/* Rotating crimson siphon valve wheel */}
          <mesh position={[0, 0.44, 0]} rotation={[0, localFrame * 0.09, 0]} castShadow>
            <torusGeometry args={[0.32, 0.06, 8, 18]} />
            <meshStandardMaterial color="#111111" roughness={0.4} metalness={0.4} />
          </mesh>
        </group>

        {/* Right: Zero-COGS Breakage Profit Stack (rises progressively) */}
        <group position={[5.05, 0, 0]}>
          <mesh position={[0, 0.3, 0]} castShadow receiveShadow>
            <boxGeometry args={[2.4, 0.6, 2.4]} />
            <meshStandardMaterial color="#FAFAF7" roughness={0.42} />
            <Edges color="#111111" />
          </mesh>
          <mesh position={[0, 0.6 + breakageRise * 1.15, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.9, breakageRise * 2.3, 1.9]} />
            <meshStandardMaterial color="#D7261E" roughness={0.36} metalness={0.14} />
            <Edges color="#111111" />
          </mesh>
          <mesh position={[0, 0.72 + breakageRise * 1.25, 0.98]}>
            <planeGeometry args={[1.68, 0.84]} />
            <meshBasicMaterial map={breakTex} />
          </mesh>
          {/* Gold profit coins perched cleanly on top of breakage column */}
          {[0, 1, 2].map((s) => (
            <mesh key={s} position={[0, 0.72 + breakageRise * 2.3 + s * 0.14, 0]} castShadow>
              <cylinderGeometry args={[0.42, 0.42, 0.1, 18]} />
              <meshStandardMaterial color="#F5B800" emissive="#A67400" emissiveIntensity={0.42} roughness={0.3} metalness={0.35} />
            </mesh>
          ))}
        </group>

        {/* Continuous 3D Gold Coin Arcs: App -> 0% Vault AND 0% Vault -> Breakage Profit */}
        <FloatCoinArc from={[-4.4, 2.3, 0.1]} ctrl={[-2.2, 4.4, -0.3]} to={[-0.2, 2.9, -0.2]} frame={localFrame} count={7} speed={0.015} />
        <FloatCoinArc
          from={[1.65, 2.62, 0.1]}
          ctrl={[3.35, mode === "breakage_siphon" ? 4.45 : 3.95, 0.2]}
          to={[5.05, 0.9 + breakageRise * 2.3, 0.0]}
          frame={localFrame}
          count={mode === "breakage_siphon" ? 7 : 5}
          speed={mode === "breakage_siphon" ? 0.019 : 0.014}
        />
      </group>
    </>
  );
};

export const StoredValueVaultDiorama: React.FC<StoredValueVaultDioramaProps> = ({
  width = 1920,
  height = 1080,
  mode = "float_conveyor",
  title,
  subtitle,
  startFrame = 0,
  sweepDurationFrames = 260,
  zoomScale = 1,
  showCallouts = true,
  showLedgerGrid = true,
  editorialLayer,
}) => {
  const frame = useCurrentFrame();
  const localFrame = Math.max(0, frame - startFrame);

  return (
    <div style={{ position: "relative", width, height, backgroundColor: "#F2EFE9", overflow: "hidden" }}>
      <div style={{ width: "100%", height: "100%", transform: `scale(${zoomScale})`, transformOrigin: "center center" }}>
        <ThreeCanvas
          width={width}
          height={height}
          shadows
          orthographic
          camera={{ position: [14, 9.5, 16.5], zoom: 61, near: 0.1, far: 120 }}
        >
          <VaultConveyorScene localFrame={localFrame} totalFrames={sweepDurationFrames} mode={mode} />
        </ThreeCanvas>
      </div>

      {/* Subtle archival ledger grid over bright studio tabletop */}
      {showLedgerGrid ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            backgroundImage:
              "linear-gradient(to right, rgba(17,17,17,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,17,17,0.05) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
      ) : null}

      {/* Optional top-left archival header card */}
      {showCallouts && title ? (
        <div
          style={{
            position: "absolute",
            left: 88,
            top: 96,
            backgroundColor: "rgba(253,253,251,0.94)",
            border: `3px solid ${NBE_COLORS.ink}`,
            borderLeft: `9px solid ${NBE_COLORS.red}`,
            padding: "12px 22px",
            boxShadow: "0 14px 28px rgba(17,17,17,0.16)",
            zIndex: 25,
          }}
        >
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, letterSpacing: 1.8, color: NBE_COLORS.red }}>
            {title}
          </div>
          {subtitle ? (
            <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 28, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 2 }}>
              {subtitle}
            </div>
          ) : null}
        </div>
      ) : null}

      {/* Timed DioramaEditorialLayer for Caveat spidol arrows, cutout stickers, mini-chart & stamp */}
      {editorialLayer ? (
        <DioramaEditorialLayer width={width} height={height} localFrame={localFrame} {...editorialLayer} />
      ) : null}
    </div>
  );
};
