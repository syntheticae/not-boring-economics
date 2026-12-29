import React, { useEffect, useMemo } from "react";
import { Edges } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import {
  DioramaEditorialLayer,
  type DioramaEditorialLayerProps,
} from "./DioramaEditorialLayer";
import { NBE_COLORS, NBE_FONTS } from "../../design/tokens";

export type KioskDioramaMode = "six_kiosk_pod" | "margin_leak";

export interface SelfCheckoutKioskDioramaProps {
  width?: number;
  height?: number;
  mode?: KioskDioramaMode;
  title?: string;
  subtitle?: string;
  startFrame?: number;
  sweepDurationFrames?: number;
  zoomScale?: number;
  showCallouts?: boolean;
  showLedgerGrid?: boolean;
  editorialLayer?: Omit<DioramaEditorialLayerProps, "width" | "height" | "localFrame">;
}

const TARGET_CENTER: [number, number, number] = [0.0, 0.95, 0.0];
const GROUP_OFFSET: [number, number, number] = [0, -0.35, 0];

const SceneRendererSetup3D: React.FC<{ exposure?: number; envIntensity?: number }> = ({
  exposure = 1.26,
  envIntensity = 0.95,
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

function computeCamera(localFrame: number, totalFrames: number, mode: KioskDioramaMode) {
  const t = Math.max(0, Math.min(1, localFrame / Math.max(1, totalFrames)));
  const s1 = Easing.out(Easing.cubic)(Math.min(1, t / 0.34));
  const s2 = Easing.inOut(Easing.sin)(Math.max(0, Math.min(1, (t - 0.34) / 0.36)));
  const s3 = Easing.inOut(Easing.cubic)(Math.max(0, (t - 0.7) / 0.3));
  if (mode === "margin_leak") {
    return {
      pos: [
        interpolate(s1, [0, 1], [13.0, 10.4]) + interpolate(s2, [0, 1], [0, -1.9]) + interpolate(s3, [0, 1], [0, 1.0]),
        interpolate(s1, [0, 1], [9.4, 8.1]) + interpolate(s2, [0, 1], [0, -0.35]) + interpolate(s3, [0, 1], [0, 0.25]),
        interpolate(s1, [0, 1], [15.0, 13.0]) + interpolate(s2, [0, 1], [0, -0.8]) + interpolate(s3, [0, 1], [0, 0.65]),
      ] as [number, number, number],
      zoom: interpolate(s1, [0, 1], [61, 68]) + interpolate(s2, [0, 1], [0, 4.0]) + interpolate(s3, [0, 1], [0, -1.8]),
    };
  }
  return {
    pos: [
      interpolate(s1, [0, 1], [13.6, 11.0]) + interpolate(s2, [0, 1], [0, -2.0]) + interpolate(s3, [0, 1], [0, 1.1]),
      interpolate(s1, [0, 1], [9.6, 8.4]) + interpolate(s2, [0, 1], [0, -0.4]) + interpolate(s3, [0, 1], [0, 0.3]),
      interpolate(s1, [0, 1], [15.8, 13.6]) + interpolate(s2, [0, 1], [0, -1.0]) + interpolate(s3, [0, 1], [0, 0.7]),
    ] as [number, number, number],
    zoom: interpolate(s1, [0, 1], [58, 65]) + interpolate(s2, [0, 1], [0, 4.2]) + interpolate(s3, [0, 1], [0, -1.6]),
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

function makePlaqueTexture(
  topText: string,
  mainText: string,
  bg: string,
  fg: string,
  border: string
): THREE.CanvasTexture {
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
    ctx.fillText(topText, 256, 68, 456);
    const mainPx = mainText.length >= 11 ? 54 : 72;
    ctx.font = `900 ${mainPx}px sans-serif`;
    ctx.fillText(mainText, 256, 166, 456);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/** 3D Gold Coin Leakage Arc (strictly 3D studio gold coins, cleared high above kiosks & plaques). */
const CoinLeakArc: React.FC<{
  from: [number, number, number];
  ctrl: [number, number, number];
  to: [number, number, number];
  frame: number;
  count?: number;
  speed?: number;
}> = ({ from, ctrl, to, frame, count = 6, speed = 0.016 }) => (
  <group>
    {Array.from({ length: count }).map((_, i) => {
      const rawT = (frame * speed + i / count) % 1;
      const omt = 1 - rawT;
      const x = omt * omt * from[0] + 2 * omt * rawT * ctrl[0] + rawT * rawT * to[0];
      const y = omt * omt * from[1] + 2 * omt * rawT * ctrl[1] + rawT * rawT * to[1];
      const z = omt * omt * from[2] + 2 * omt * rawT * ctrl[2] + rawT * rawT * to[2];
      const rotY = frame * 0.13 + i * 1.05;
      return (
        <mesh key={i} position={[x, y, z]} rotation={[Math.PI / 2, rotY, 0.22]} castShadow>
          <cylinderGeometry args={[0.21, 0.21, 0.075, 18]} />
          <meshStandardMaterial
            color="#F5B800"
            emissive="#A67400"
            emissiveIntensity={0.44}
            roughness={0.28}
            metalness={0.35}
          />
        </mesh>
      );
    })}
  </group>
);

/** Individual stainless-steel self-checkout kiosk with scanner plate, screen, bagging deck & alert pole. */
const KioskStation3D: React.FC<{
  position: [number, number, number];
  frame: number;
  idx: number;
  overloaded: boolean;
}> = ({ position, frame, idx, overloaded }) => {
  const pulse = overloaded ? 0.5 + 0.5 * Math.sin(frame * 0.22 + idx * 1.4) : 0.1;
  const boxSlide = overloaded
    ? Math.sin(frame * 0.08 + idx) * 0.16
    : ((frame * 0.025 + idx * 0.33) % 1) * 0.7 - 0.35;

  return (
    <group position={position}>
      {/* Stainless-steel base pedestal */}
      <mesh position={[0, 0.42, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.25, 0.84, 0.92]} />
        <meshStandardMaterial color="#D5D9DF" roughness={0.34} metalness={0.32} />
        <Edges color="#22252A" threshold={18} />
      </mesh>
      {/* Bagging deck extension */}
      <mesh position={[0.92, 0.34, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.68, 0.68, 0.86]} />
        <meshStandardMaterial color="#E6E4DC" roughness={0.5} metalness={0.12} />
        <Edges color="#22252A" threshold={18} />
      </mesh>
      {/* Dark glass flatbed scanner strip + subtle crimson scan line */}
      <mesh position={[0, 0.85, 0]}>
        <boxGeometry args={[0.52, 0.04, 0.56]} />
        <meshStandardMaterial color="#1F242B" roughness={0.2} metalness={0.4} />
      </mesh>
      <mesh position={[0, 0.875, 0]}>
        <boxGeometry args={[0.42, 0.015, 0.045]} />
        <meshStandardMaterial
          color="#D7261E"
          emissive="#D7261E"
          emissiveIntensity={overloaded ? 0.9 + pulse * 0.6 : 0.45}
        />
      </mesh>
      {/* Upright touchscreen monitor */}
      <mesh position={[-0.28, 1.24, -0.22]} rotation={[-0.22, 0, 0]} castShadow>
        <boxGeometry args={[0.62, 0.52, 0.1]} />
        <meshStandardMaterial color="#1A1D24" roughness={0.35} />
        <Edges color="#111111" threshold={18} />
      </mesh>
      <mesh position={[-0.28, 1.24, -0.165]} rotation={[-0.22, 0, 0]}>
        <planeGeometry args={[0.52, 0.4]} />
        <meshStandardMaterial
          color={overloaded ? "#D7261E" : "#FAFAF7"}
          emissive={overloaded ? "#B01A14" : "#E8E6DF"}
          emissiveIntensity={overloaded ? 0.55 + pulse * 0.4 : 0.2}
        />
      </mesh>
      {/* Tall lane alert beacon pole */}
      <mesh position={[-0.48, 1.56, -0.34]} castShadow>
        <cylinderGeometry args={[0.032, 0.032, 1.48, 10]} />
        <meshStandardMaterial color="#9BA2AC" roughness={0.32} metalness={0.45} />
      </mesh>
      <mesh position={[-0.48, 2.34, -0.34]} castShadow>
        <cylinderGeometry args={[0.11, 0.11, 0.22, 14]} />
        <meshStandardMaterial
          color={overloaded ? "#D7261E" : "#2D7A4F"}
          emissive={overloaded ? "#D7261E" : "#1C5A37"}
          emissiveIntensity={overloaded ? 0.5 + pulse * 1.1 : 0.25}
          roughness={0.25}
        />
      </mesh>
      {/* Moving grocery parcel(s) */}
      <mesh position={[boxSlide, 1.02, 0.04]} castShadow>
        <boxGeometry args={[0.36, 0.28, 0.34]} />
        <meshStandardMaterial color={overloaded ? "#D7261E" : "#C99A6B"} roughness={0.62} />
        <Edges color="#1B1B1B" threshold={18} />
      </mesh>
      {overloaded && (
        <group position={[0.92, 0.84, 0]}>
          <mesh position={[-0.08, 0.04, 0.08]} rotation={[0, 0.2, 0.08]} castShadow>
            <boxGeometry args={[0.42, 0.32, 0.38]} />
            <meshStandardMaterial color="#B8875A" roughness={0.68} />
            <Edges color="#1B1B1B" threshold={18} />
          </mesh>
          <mesh position={[0.1, 0.34, -0.05]} rotation={[0.05, -0.25, -0.14]} castShadow>
            <boxGeometry args={[0.36, 0.28, 0.32]} />
            <meshStandardMaterial color="#D7261E" roughness={0.5} />
            <Edges color="#1B1B1B" threshold={18} />
          </mesh>
        </group>
      )}
    </group>
  );
};

const KioskPodSceneContent: React.FC<{ localFrame: number; totalFrames: number; mode: KioskDioramaMode }> = ({
  localFrame,
  totalFrames,
  mode,
}) => {
  const cam = computeCamera(localFrame, totalFrames, mode);

  const expressPlaque = useMemo(
    () => makePlaqueTexture("EXPRESS <= 10 ITEMS", "SMOOTH FLOW", "#FAFAF7", "#111111", "#22252A"),
    []
  );
  const overloadPlaque = useMemo(
    () => makePlaqueTexture("FULL CART 40+ ITEMS", "2X SHRINK LEAK", "#1A1D24", "#FAFAF7", "#D7261E"),
    []
  );

  useEffect(() => {
    return () => {
      expressPlaque.dispose();
      overloadPlaque.dispose();
    };
  }, [expressPlaque, overloadPlaque]);

  return (
    <>
      <color attach="background" args={["#F6F4EC"]} />
      <SceneRendererSetup3D exposure={1.26} envIntensity={0.95} />
      <CamSync pos={cam.pos} zoom={cam.zoom} target={TARGET_CENTER} />

      <hemisphereLight args={["#FFFFFF", "#E8E3D6", 1.38]} />
      <directionalLight
        position={[12, 18, 12]}
        intensity={1.52}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />
      <directionalLight position={[-10, 9, -8]} intensity={0.75} color="#FFFBF0" />

      <group position={GROUP_OFFSET}>
        {/* Bright archival cream supermarket tile plinth */}
        <mesh position={[0, -0.18, 0]} receiveShadow>
          <boxGeometry args={[12.8, 0.36, 9.6]} />
          <meshStandardMaterial color="#EFECE3" roughness={0.78} />
          <Edges color="#C8C3B6" threshold={20} />
        </mesh>

        {/* Left express lane floor tint */}
        <mesh position={[-3.05, 0.015, 0]} receiveShadow>
          <boxGeometry args={[5.7, 0.03, 8.6]} />
          <meshStandardMaterial color="#F7F5EE" roughness={0.82} />
        </mesh>
        {/* Right overloaded lane floor tint (subtle warm blush) */}
        <mesh position={[3.05, 0.015, 0]} receiveShadow>
          <boxGeometry args={[5.7, 0.03, 8.6]} />
          <meshStandardMaterial color="#F3E7E5" roughness={0.82} />
        </mesh>
        {/* Signal-red center floor threshold bar */}
        <mesh position={[0, 0.04, 0]}>
          <boxGeometry args={[0.16, 0.08, 8.8]} />
          <meshStandardMaterial color="#D7261E" roughness={0.4} />
        </mesh>

        {/* Left 3 Express Kiosks */}
        <KioskStation3D position={[-3.4, 0, -2.6]} frame={localFrame} idx={0} overloaded={false} />
        <KioskStation3D position={[-3.4, 0, 0.0]} frame={localFrame} idx={1} overloaded={false} />
        <KioskStation3D position={[-3.4, 0, 2.6]} frame={localFrame} idx={2} overloaded={false} />

        {/* Right 3 Overloaded Full-Cart Kiosks */}
        <KioskStation3D position={[2.6, 0, -2.6]} frame={localFrame} idx={3} overloaded />
        <KioskStation3D position={[2.6, 0, 0.0]} frame={localFrame} idx={4} overloaded />
        <KioskStation3D position={[2.6, 0, 2.6]} frame={localFrame} idx={5} overloaded />

        {/* Central Attendant Podium */}
        <group position={[0, 0, 3.6]}>
          <mesh position={[0, 0.56, 0]} castShadow>
            <boxGeometry args={[1.05, 1.12, 0.72]} />
            <meshStandardMaterial color="#232730" roughness={0.45} />
            <Edges color="#111111" threshold={18} />
          </mesh>
          <mesh position={[0, 1.18, 0]}>
            <boxGeometry args={[0.92, 0.08, 0.6]} />
            <meshStandardMaterial color="#D7261E" roughness={0.4} />
          </mesh>
        </group>

        {/* 3D Gold Coins: smooth yield on left, leaking OUT to shrink loss bin on right */}
        <CoinLeakArc
          from={[-3.1, 2.6, -1.8]}
          ctrl={[-1.6, 4.15, 0.8]}
          to={[0.0, 1.5, 3.4]}
          frame={localFrame}
          count={5}
          speed={0.014}
        />
        <CoinLeakArc
          from={[2.9, 2.65, -0.4]}
          ctrl={[4.6, 4.35, 1.4]}
          to={[5.7, 0.6, 3.1]}
          frame={localFrame}
          count={7}
          speed={0.019}
        />

        {/* Right-side red Shrink Leakage Catch Bin */}
        <mesh position={[5.7, 0.35, 3.1]} castShadow>
          <boxGeometry args={[1.0, 0.7, 1.0]} />
          <meshStandardMaterial color="#D7261E" roughness={0.45} />
          <Edges color="#1A1D24" threshold={18} />
        </mesh>

        {/* Elevated Crisp Floating Plaques (cleared above beacon poles) */}
        <mesh position={[-3.0, 3.45, -3.6]} rotation={[0, 0.28, 0]}>
          <planeGeometry args={[3.4, 1.7]} />
          <meshBasicMaterial map={expressPlaque} />
        </mesh>
        <mesh position={[2.8, 3.45, -3.6]} rotation={[0, -0.22, 0]}>
          <planeGeometry args={[3.4, 1.7]} />
          <meshBasicMaterial map={overloadPlaque} />
        </mesh>
      </group>
    </>
  );
};

export const SelfCheckoutKioskDiorama: React.FC<SelfCheckoutKioskDioramaProps> = ({
  width = 1920,
  height = 1080,
  mode = "six_kiosk_pod",
  title = "SIX-KIOSK POD FLOOR BOTTLENECK",
  subtitle = "1 ATTENDANT · 6 MACHINES · FULL CARTS BREAK THE SCALE",
  startFrame = 0,
  sweepDurationFrames = 260,
  zoomScale = 1.0,
  showCallouts = true,
  showLedgerGrid = true,
  editorialLayer,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const localFrame = Math.max(0, frame - startFrame);
  const totalFrames = Math.max(120, Math.min(sweepDurationFrames, durationInFrames));

  return (
    <div style={{ width, height, position: "relative", overflow: "hidden", background: "#F6F4EC" }}>
      <div
        style={{
          width,
          height,
          transform: zoomScale !== 1 ? `scale(${zoomScale})` : undefined,
          transformOrigin: "center center",
        }}
      >
        <ThreeCanvas
          width={width}
          height={height}
          orthographic
          camera={{ position: [13.6, 9.6, 15.8], zoom: 58, near: 0.1, far: 120 }}
        >
          <KioskPodSceneContent localFrame={localFrame} totalFrames={totalFrames} mode={mode} />
        </ThreeCanvas>
      </div>

      {showCallouts && (
        <div
          style={{
            position: "absolute",
            top: 46,
            left: 64,
            background: "rgba(250,250,247,0.94)",
            border: `2px solid ${NBE_COLORS.ink}`,
            borderLeft: `6px solid ${NBE_COLORS.red}`,
            padding: "10px 18px",
            pointerEvents: "none",
          }}
        >
          <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 24, fontWeight: 900, color: NBE_COLORS.ink }}>
            {title}
          </div>
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 700, color: NBE_COLORS.muted, marginTop: 2 }}>
            {subtitle}
          </div>
        </div>
      )}

      {editorialLayer && (
        <DioramaEditorialLayer
          width={width}
          height={height}
          localFrame={localFrame}
          showLedgerGrid={showLedgerGrid}
          {...editorialLayer}
        />
      )}
    </div>
  );
};
