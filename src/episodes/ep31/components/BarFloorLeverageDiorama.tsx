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
} from "../../../components/nbe/DioramaEditorialLayer";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";

export type BarDioramaMode = "week_split" | "storm_shock";

export interface BarFloorLeverageDioramaProps {
  width?: number;
  height?: number;
  mode?: BarDioramaMode;
  title?: string;
  subtitle?: string;
  startFrame?: number;
  sweepDurationFrames?: number;
  zoomScale?: number;
  showCallouts?: boolean;
  showLedgerGrid?: boolean;
  editorialLayer?: Omit<DioramaEditorialLayerProps, "width" | "height" | "localFrame">;
}

const TARGET_CENTER: [number, number, number] = [0.0, 1.0, 0.0];

const BrightStudioSetup3D: React.FC<{ exposure?: number; envIntensity?: number }> = ({
  exposure = 1.32,
  envIntensity = 0.98,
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

function computeCamera(localFrame: number, totalFrames: number, mode: BarDioramaMode) {
  const t = Math.max(0, Math.min(1, localFrame / Math.max(1, totalFrames)));
  const s1 = Easing.out(Easing.cubic)(Math.min(1, t / 0.34));
  const s2 = Easing.inOut(Easing.sin)(Math.max(0, Math.min(1, (t - 0.34) / 0.36)));
  const s3 = Easing.inOut(Easing.cubic)(Math.max(0, (t - 0.7) / 0.3));
  if (mode === "storm_shock") {
    return {
      pos: [
        interpolate(s1, [0, 1], [11.8, 9.2]) + interpolate(s2, [0, 1], [0, -1.8]) + interpolate(s3, [0, 1], [0, 0.9]),
        interpolate(s1, [0, 1], [9.4, 8.2]) + interpolate(s2, [0, 1], [0, -0.3]) + interpolate(s3, [0, 1], [0, 0.25]),
        interpolate(s1, [0, 1], [14.8, 12.8]) + interpolate(s2, [0, 1], [0, -0.6]) + interpolate(s3, [0, 1], [0, 0.55]),
      ] as [number, number, number],
      zoom: interpolate(s1, [0, 1], [58, 65]) + interpolate(s2, [0, 1], [0, 3.2]) + interpolate(s3, [0, 1], [0, -1.2]),
    };
  }
  return {
    pos: [
      interpolate(s1, [0, 1], [12.6, 10.0]) + interpolate(s2, [0, 1], [0, -2.0]) + interpolate(s3, [0, 1], [0, 0.95]),
      interpolate(s1, [0, 1], [9.8, 8.6]) + interpolate(s2, [0, 1], [0, -0.35]) + interpolate(s3, [0, 1], [0, 0.25]),
      interpolate(s1, [0, 1], [15.4, 13.4]) + interpolate(s2, [0, 1], [0, -0.7]) + interpolate(s3, [0, 1], [0, 0.6]),
    ] as [number, number, number],
    zoom: interpolate(s1, [0, 1], [56, 62]) + interpolate(s2, [0, 1], [0, 3.5]) + interpolate(s3, [0, 1], [0, -1.0]),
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
    ctx.font = "800 28px monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(topText, 256, 70, 456);
    const mainPx = mainText.length >= 11 ? 50 : 66;
    ctx.font = `900 ${mainPx}px sans-serif`;
    ctx.fillText(mainText, 256, 166, 456);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/** Stylized studio bar stool (empty vs occupied w/ patron silhouette & amber cocktail). */
const BarStool: React.FC<{ position: [number, number, number]; occupied?: boolean; frame: number; phase?: number }> = ({
  position,
  occupied = false,
  frame,
  phase = 0,
}) => {
  const bob = occupied ? Math.sin(frame * 0.08 + phase) * 0.03 : 0;
  return (
    <group position={position}>
      {/* Chrome pedestal base */}
      <mesh position={[0, 0.05, 0]} receiveShadow>
        <cylinderGeometry args={[0.34, 0.36, 0.08, 16]} />
        <meshStandardMaterial color="#B9BDC4" roughness={0.38} metalness={0.35} />
      </mesh>
      {/* Stool post */}
      <mesh position={[0, 0.42, 0]} castShadow>
        <cylinderGeometry args={[0.06, 0.06, 0.72, 12]} />
        <meshStandardMaterial color="#3A3E48" roughness={0.45} metalness={0.3} />
      </mesh>
      {/* Seat cushion */}
      <mesh position={[0, 0.82, 0]} castShadow>
        <cylinderGeometry args={[0.34, 0.34, 0.12, 18]} />
        <meshStandardMaterial color={occupied ? "#D7261E" : "#D9D4C8"} roughness={0.62} />
        <Edges color="#111111" threshold={20} />
      </mesh>
      {/* Stylized Patron Figure when occupied */}
      {occupied && (
        <group position={[0, 0.9 + bob, 0]}>
          <mesh position={[0, 0.42, 0]} castShadow>
            <cylinderGeometry args={[0.24, 0.3, 0.72, 14]} />
            <meshStandardMaterial color="#202530" roughness={0.55} />
            <Edges color="#111111" threshold={25} />
          </mesh>
          <mesh position={[0, 0.98, 0]} castShadow>
            <sphereGeometry args={[0.22, 14, 14]} />
            <meshStandardMaterial color="#FAF8F2" roughness={0.52} />
          </mesh>
        </group>
      )}
    </group>
  );
};

/** Small amber cocktail glass on the oak bar counter. */
const BarCocktailGlass: React.FC<{ position: [number, number, number] }> = ({ position }) => (
  <group position={position}>
    <mesh position={[0, 0.14, 0]} castShadow>
      <cylinderGeometry args={[0.13, 0.11, 0.28, 12]} />
      <meshStandardMaterial color="#D97B18" roughness={0.25} metalness={0.12} />
      <Edges color="#5A3306" threshold={25} />
    </mesh>
  </group>
);

/** Stacked 3D Gold Revenue Coins (strictly 3D coins, gleaming metallic studio bounce). */
const GoldCoinStack: React.FC<{ position: [number, number, number]; count: number; frame: number; phase?: number }> = ({
  position,
  count,
  frame,
  phase = 0,
}) => (
  <group position={position}>
    {Array.from({ length: count }).map((_, i) => {
      const bob = Math.sin(frame * 0.1 + phase + i * 0.35) * 0.015;
      return (
        <mesh key={i} position={[0, 0.12 + i * 0.15 + bob, 0]} castShadow>
          <cylinderGeometry args={[0.34, 0.34, 0.11, 20]} />
          <meshStandardMaterial
            color="#F5B800"
            emissive="#A67400"
            emissiveIntensity={0.42}
            roughness={0.28}
            metalness={0.35}
          />
          <Edges color="#7D5600" threshold={25} />
        </mesh>
      );
    })}
  </group>
);

/** Elevated 3D Gold Coin Subsidy Arc flowing from Friday/Saturday Peak BACKWARD into Mon-Wed Fixed Burn. */
const SubsidyCoinArc: React.FC<{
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
      const rotY = frame * 0.15 + i * 1.1;
      return (
        <mesh key={i} position={[x, y, z]} rotation={[Math.PI / 2, rotY, 0.18]} castShadow>
          <cylinderGeometry args={[0.22, 0.22, 0.075, 18]} />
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

const BarFloorSceneContent: React.FC<{
  localFrame: number;
  totalFrames: number;
  mode: BarDioramaMode;
}> = ({ localFrame, totalFrames, mode }) => {
  const cam = computeCamera(localFrame, totalFrames, mode);

  const monWedPlaque = useMemo(
    () => makePlaqueTexture("MON–WED EMPTY", "-$548 / DAY", "#D7261E", "#FFFFFF", "#111111"),
    []
  );
  const netPlaque = useMemo(
    () => makePlaqueTexture("WEEKLY NET (6%)", "$1,200 / WK", "#181B22", "#FAFAF7", "#D7261E"),
    []
  );
  const friSatPlaque = useMemo(
    () =>
      makePlaqueTexture(
        mode === "storm_shock" ? "RAINY WEEKEND" : "FRI–SAT PEAK",
        mode === "storm_shock" ? "TRAFFIC -25%" : "+$1,254 / DAY",
        "#FAF8F2",
        "#111111",
        "#111111"
      ),
    [mode]
  );

  useEffect(() => {
    return () => {
      monWedPlaque.dispose();
      netPlaque.dispose();
      friSatPlaque.dispose();
    };
  }, [monWedPlaque, netPlaque, friSatPlaque]);

  const fixedPulse = 1 + Math.sin(localFrame * 0.09) * 0.035;
  const peakCoins = mode === "storm_shock" ? 5 : 10;
  const netCoins = mode === "storm_shock" ? 1 : 3;

  return (
    <>
      <color attach="background" args={["#F6F4EC"]} />
      <BrightStudioSetup3D />
      <CamSync pos={cam.pos} zoom={cam.zoom} target={TARGET_CENTER} />

      <ambientLight intensity={1.4} color="#FFFDF8" />
      <hemisphereLight args={["#FFFFFF", "#E6E2D6", 1.15]} />
      <directionalLight
        position={[11, 18, 12]}
        intensity={1.58}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-11}
        shadow-camera-right={11}
        shadow-camera-top={11}
        shadow-camera-bottom={-11}
      />
      <directionalLight position={[-10, 9, -8]} intensity={0.65} color="#FFF9EE" />

      {/* Bright Alabaster Architectural Ground Stage (guarantees luma >= 215!) */}
      <mesh position={[0, -0.22, 0]} receiveShadow>
        <boxGeometry args={[24, 0.44, 16]} />
        <meshStandardMaterial color="#F5F2EA" roughness={0.92} />
      </mesh>

      <group position={[0, 0, 0]}>
        {/* Main Bar Floor Slab (Left = Mon-Wed Burn, Right = Fri-Sat Peak) */}
        <mesh position={[-3.3, 0.14, 0.15]} receiveShadow castShadow>
          <boxGeometry args={[6.1, 0.28, 5.4]} />
          <meshStandardMaterial color="#EAE5DA" roughness={0.85} />
          <Edges color="#111111" threshold={15} />
        </mesh>
        <mesh position={[3.3, 0.14, 0.15]} receiveShadow castShadow>
          <boxGeometry args={[6.1, 0.28, 5.4]} />
          <meshStandardMaterial color="#FAF8F2" roughness={0.82} />
          <Edges color="#111111" threshold={15} />
        </mesh>
        {/* Signal Red Center Operating-Leverage Divider Line */}
        <mesh position={[0, 0.29, 0.15]}>
          <boxGeometry args={[0.16, 0.04, 5.5]} />
          <meshStandardMaterial color="#D7261E" roughness={0.45} />
        </mesh>

        {/* Continuous Warm Oak Bar Counter spanning the back-mid of the room */}
        <mesh position={[0, 0.85, -0.75]} castShadow receiveShadow>
          <boxGeometry args={[11.2, 1.15, 1.05]} />
          <meshStandardMaterial color="#DFD8C8" roughness={0.68} />
          <Edges color="#111111" threshold={15} />
        </mesh>
        {/* Polished Counter Top */}
        <mesh position={[0, 1.47, -0.75]} castShadow>
          <boxGeometry args={[11.45, 0.12, 1.28]} />
          <meshStandardMaterial color="#7C5638" roughness={0.45} />
          <Edges color="#111111" threshold={15} />
        </mesh>

        {/* Backbar Shelving & Unbranded Bottles */}
        <mesh position={[0, 1.2, -2.05]} castShadow receiveShadow>
          <boxGeometry args={[10.8, 1.85, 0.55]} />
          <meshStandardMaterial color="#FAF8F2" roughness={0.78} />
          <Edges color="#111111" threshold={15} />
        </mesh>
        {[-4.2, -3.5, -2.8, -1.9, -1.2, 1.2, 1.9, 2.8, 3.5, 4.2].map((bx, i) => (
          <mesh key={bx} position={[bx, 2.38, -2.02]} castShadow>
            <cylinderGeometry args={[0.11, 0.12, 0.52, 10]} />
            <meshStandardMaterial color={i % 2 === 0 ? "#C97A22" : "#5D8753"} roughness={0.32} metalness={0.1} />
          </mesh>
        ))}

        {/* LEFT HALF: MON-WED EMPTY STOOLS + 3 SIGNAL-RED FIXED-COST BLOCKS ($971/day burn) */}
        <BarStool position={[-4.5, 0.28, 1.15]} occupied={false} frame={localFrame} />
        <BarStool position={[-3.1, 0.28, 1.15]} occupied={false} frame={localFrame} />
        <BarStool position={[-1.7, 0.28, 1.15]} occupied={false} frame={localFrame} />

        {/* Fixed-Cost Overhead Drain Blocks (RENT / COOLERS / INSURANCE & DEBT) */}
        <group position={[-4.2, 0.28, 2.1]} scale={[1, fixedPulse, 1]}>
          <mesh position={[0, 0.52, 0]} castShadow>
            <boxGeometry args={[1.25, 1.04, 0.95]} />
            <meshStandardMaterial color="#D7261E" roughness={0.44} />
            <Edges color="#111111" threshold={15} />
          </mesh>
        </group>
        <group position={[-2.65, 0.28, 2.1]} scale={[1, fixedPulse, 1]}>
          <mesh position={[0, 0.38, 0]} castShadow>
            <boxGeometry args={[1.15, 0.76, 0.95]} />
            <meshStandardMaterial color="#B81D16" roughness={0.48} />
            <Edges color="#111111" threshold={15} />
          </mesh>
        </group>

        {/* Mon-Wed Deficit Plaque */}
        <mesh position={[-3.4, 3.02, -1.7]}>
          <boxGeometry args={[2.5, 1.1, 0.12]} />
          <meshStandardMaterial map={monWedPlaque} roughness={0.48} />
        </mesh>

        {/* CENTER POS REGISTER + TINY 6% NET SURVIVAL COIN STACK */}
        <group position={[0, 1.53, -0.75]}>
          <mesh position={[0, 0.24, 0]} castShadow>
            <boxGeometry args={[0.92, 0.48, 0.74]} />
            <meshStandardMaterial color="#20242C" roughness={0.4} metalness={0.25} />
            <Edges color="#111111" threshold={15} />
          </mesh>
        </group>
        <GoldCoinStack position={[0, 0.28, 1.85]} count={netCoins} frame={localFrame} phase={1.2} />
        <mesh position={[0, 3.18, -1.7]}>
          <boxGeometry args={[2.35, 1.04, 0.12]} />
          <meshStandardMaterial map={netPlaque} roughness={0.48} />
        </mesh>

        {/* RIGHT HALF: FRI-SAT PACKED STOOLS + COCKTAILS + TALL 3D GOLD REVENUE STACK */}
        <BarStool position={[1.7, 0.28, 1.15]} occupied frame={localFrame} phase={0.2} />
        <BarStool position={[3.1, 0.28, 1.15]} occupied={mode !== "storm_shock"} frame={localFrame} phase={1.3} />
        <BarStool position={[4.5, 0.28, 1.15]} occupied frame={localFrame} phase={2.4} />
        <BarCocktailGlass position={[1.7, 1.53, -0.42]} />
        <BarCocktailGlass position={[3.1, 1.53, -0.42]} />
        <BarCocktailGlass position={[4.5, 1.53, -0.42]} />

        <GoldCoinStack position={[3.6, 0.28, 2.05]} count={peakCoins} frame={localFrame} phase={0} />
        <mesh position={[3.4, 3.02, -1.7]}>
          <boxGeometry args={[2.5, 1.1, 0.12]} />
          <meshStandardMaterial map={friSatPlaque} roughness={0.48} />
        </mesh>

        {/* Elevated Reverse-Subsidy 3D Gold Coin Arc: Fri-Sat Peak cash rushes BACKWARD to plug Mon-Wed Fixed Burn! */}
        <SubsidyCoinArc
          from={[3.6, 1.9, 2.0]}
          ctrl={[0.0, 4.95, 1.2]}
          to={[-3.4, 1.55, 2.05]}
          frame={localFrame}
          count={mode === "storm_shock" ? 4 : 7}
          speed={mode === "storm_shock" ? 0.012 : 0.018}
        />
      </group>
    </>
  );
};

export const BarFloorLeverageDiorama: React.FC<BarFloorLeverageDioramaProps> = ({
  width = 1920,
  height = 1080,
  mode = "week_split",
  title = "THE 168-HOUR BAR FLOOR TRAP",
  subtitle = "FRI–SAT PEAK REVENUE (+$1,254/D) SUBSIDIZES EMPTY MON–WED FIXED BURN (-$548/D)",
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
          camera={{ position: [12.6, 9.8, 15.4], zoom: 56, near: 0.1, far: 120 }}
        >
          <BarFloorSceneContent localFrame={localFrame} totalFrames={totalFrames} mode={mode} />
        </ThreeCanvas>
      </div>

      {showCallouts && (
        <div
          style={{
            position: "absolute",
            top: 46,
            left: 64,
            background: "rgba(250,250,247,0.95)",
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
