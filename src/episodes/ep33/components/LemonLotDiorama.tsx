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

export type LemonDioramaMode = "curb_split" | "cpo_recovery";

export interface LemonLotDioramaProps {
  width?: number;
  height?: number;
  mode?: LemonDioramaMode;
  title?: string;
  subtitle?: string;
  startFrame?: number;
  sweepDurationFrames?: number;
  zoomScale?: number;
  showCallouts?: boolean;
  showLedgerGrid?: boolean;
  editorialLayer?: Omit<DioramaEditorialLayerProps, "width" | "height" | "localFrame">;
}

const TARGET_CENTER: [number, number, number] = [0.0, 1.0, 0.1];

const BrightStudioSetup3D: React.FC<{ exposure?: number; envIntensity?: number }> = ({
  exposure = 1.34,
  envIntensity = 1.0,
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

function computeCamera(localFrame: number, totalFrames: number, mode: LemonDioramaMode) {
  const t = Math.max(0, Math.min(1, localFrame / Math.max(1, totalFrames)));
  const s1 = Easing.out(Easing.cubic)(Math.min(1, t / 0.35));
  const s2 = Easing.inOut(Easing.sin)(Math.max(0, Math.min(1, (t - 0.35) / 0.35)));
  const s3 = Easing.inOut(Easing.cubic)(Math.max(0, (t - 0.7) / 0.3));
  if (mode === "cpo_recovery") {
    return {
      pos: [
        interpolate(s1, [0, 1], [10.6, 8.2]) + interpolate(s2, [0, 1], [0, -1.6]) + interpolate(s3, [0, 1], [0, 0.8]),
        interpolate(s1, [0, 1], [9.2, 8.1]) + interpolate(s2, [0, 1], [0, -0.3]) + interpolate(s3, [0, 1], [0, 0.25]),
        interpolate(s1, [0, 1], [14.2, 12.2]) + interpolate(s2, [0, 1], [0, -0.5]) + interpolate(s3, [0, 1], [0, 0.45]),
      ] as [number, number, number],
      zoom: interpolate(s1, [0, 1], [57, 63]) + interpolate(s2, [0, 1], [0, 3.0]) + interpolate(s3, [0, 1], [0, -1.0]),
    };
  }
  return {
    pos: [
      interpolate(s1, [0, 1], [11.8, 9.2]) + interpolate(s2, [0, 1], [0, -1.8]) + interpolate(s3, [0, 1], [0, 0.85]),
      interpolate(s1, [0, 1], [9.5, 8.4]) + interpolate(s2, [0, 1], [0, -0.35]) + interpolate(s3, [0, 1], [0, 0.25]),
      interpolate(s1, [0, 1], [14.8, 12.6]) + interpolate(s2, [0, 1], [0, -0.65]) + interpolate(s3, [0, 1], [0, 0.55]),
    ] as [number, number, number],
    zoom: interpolate(s1, [0, 1], [55, 62]) + interpolate(s2, [0, 1], [0, 3.2]) + interpolate(s3, [0, 1], [0, -1.0]),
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
    ctx.fillText(topText, 256, 72, 456);
    const mainPx = mainText.length >= 11 ? 52 : 66;
    ctx.font = `900 ${mainPx}px sans-serif`;
    ctx.fillText(mainText, 256, 166, 456);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/** Crisp architectural studio sedan (peach metallic silver or lemon-hooded private unit). */
const StudioSedan3D: React.FC<{
  position: [number, number, number];
  rotationY?: number;
  bodyColor: string;
  hoodColor?: string;
}> = ({ position, rotationY = 0, bodyColor, hoodColor }) => (
  <group position={position} rotation={[0, rotationY, 0]}>
    {/* Lower Chassis */}
    <mesh position={[0, 0.34, 0]} castShadow receiveShadow>
      <boxGeometry args={[1.66, 0.36, 0.82]} />
      <meshStandardMaterial color={bodyColor} roughness={0.32} metalness={0.22} />
      <Edges color="#111111" threshold={18} />
    </mesh>
    {/* Distinct Hood Panel (allows lemon-yellow highlight on hidden-defect cars) */}
    <mesh position={[0.48, 0.53, 0]} castShadow>
      <boxGeometry args={[0.64, 0.05, 0.76]} />
      <meshStandardMaterial color={hoodColor ?? bodyColor} roughness={0.35} metalness={0.14} />
      <Edges color="#111111" threshold={18} />
    </mesh>
    {/* Cabin Roof */}
    <mesh position={[-0.14, 0.68, 0]} castShadow>
      <boxGeometry args={[0.88, 0.34, 0.72]} />
      <meshStandardMaterial color={bodyColor} roughness={0.32} metalness={0.22} />
      <Edges color="#111111" threshold={18} />
    </mesh>
    {/* Windshield & Rear Glass */}
    <mesh position={[-0.14, 0.68, 0]} castShadow>
      <boxGeometry args={[0.91, 0.24, 0.66]} />
      <meshStandardMaterial color="#272D38" roughness={0.18} metalness={0.35} />
    </mesh>
    {/* Four Wheels */}
    {[-0.5, 0.5].map((wx, idx) =>
      [-0.41, 0.41].map((wz, j) => (
        <mesh key={`${idx}-${j}`} position={[wx, 0.16, wz]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.16, 0.16, 0.1, 16]} />
          <meshStandardMaterial color="#1B1F26" roughness={0.65} />
        </mesh>
      ))
    )}
  </group>
);

/** Stacked 3D Gold Value Coins (strictly 3D coins). */
const GoldCoinStack: React.FC<{ position: [number, number, number]; count: number; frame: number; phase?: number }> = ({
  position,
  count,
  frame,
  phase = 0,
}) => (
  <group position={position}>
    {Array.from({ length: count }).map((_, i) => {
      const bob = Math.sin(frame * 0.1 + phase + i * 0.35) * 0.014;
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

/** High-clearance arcing 3D coins (routed cleanly away from plaques!). */
const CoinFlowArc: React.FC<{
  from: [number, number, number];
  ctrl: [number, number, number];
  to: [number, number, number];
  frame: number;
  count?: number;
  speed?: number;
  color?: string;
  emissive?: string;
}> = ({ from, ctrl, to, frame, count = 6, speed = 0.015, color = "#F5B800", emissive = "#A67400" }) => (
  <group>
    {Array.from({ length: count }).map((_, i) => {
      const rawT = (frame * speed + i / count) % 1;
      const omt = 1 - rawT;
      const x = omt * omt * from[0] + 2 * omt * rawT * ctrl[0] + rawT * rawT * to[0];
      const y = omt * omt * from[1] + 2 * omt * rawT * ctrl[1] + rawT * rawT * to[1];
      const z = omt * omt * from[2] + 2 * omt * rawT * ctrl[2] + rawT * rawT * to[2];
      const rotY = frame * 0.15 + i * 1.1;
      return (
        <mesh key={i} position={[x, y, z]} rotation={[Math.PI / 2, rotY, 0.14]} castShadow>
          <cylinderGeometry args={[0.2, 0.2, 0.075, 18]} />
          <meshStandardMaterial
            color={color}
            emissive={emissive}
            emissiveIntensity={0.42}
            roughness={0.28}
            metalness={0.35}
          />
        </mesh>
      );
    })}
  </group>
);

const LemonLotStageScene: React.FC<{
  localFrame: number;
  totalFrames: number;
  mode: LemonDioramaMode;
  zoomScale: number;
}> = ({ localFrame, totalFrames, mode, zoomScale }) => {
  const cam = computeCamera(localFrame, totalFrames, mode);

  const dealerPlaque = useMemo(
    () => makePlaqueTexture("DEALER LOT", "83.3% CLEAN", "#FAFAF7", "#111111", "#111111"),
    []
  );
  const privatePlaque = useMemo(
    () => makePlaqueTexture("PRIVATE SALE", "52.7% CLEAN", "#D7261E", "#FFFFFF", "#111111"),
    []
  );
  useEffect(() => {
    return () => {
      dealerPlaque.dispose();
      privatePlaque.dispose();
    };
  }, [dealerPlaque, privatePlaque]);

  const car1T = (localFrame * 0.0062) % 1;
  const car1X = interpolate(car1T, [0, 1], [-1.35, 1.85]);
  const beaconPulse = 0.55 + 0.18 * Math.sin(localFrame * 0.18);

  return (
    <>
      <color attach="background" args={["#FAFAF7"]} />
      <BrightStudioSetup3D exposure={1.34} envIntensity={1.0} />
      <CamSync pos={cam.pos} zoom={cam.zoom * zoomScale} target={TARGET_CENTER} />

      <hemisphereLight args={["#FFFFFF", "#F0ECE2", 1.18]} />
      <directionalLight
        position={[11, 18, 12]}
        intensity={1.55}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={1}
        shadow-camera-far={42}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
        shadow-bias={-0.0005}
      />
      <directionalLight position={[-10, 11, -8]} intensity={0.62} color="#FFFDF8" />

      {/* Bright Editorial Floor Plinth */}
      <mesh position={[0, -0.08, 0]} receiveShadow>
        <boxGeometry args={[16.2, 0.16, 11.2]} />
        <meshStandardMaterial color="#F5F2EA" roughness={0.85} />
      </mesh>

      {/* Exit Apron Driveway across the 10-Foot Curb */}
      <mesh position={[0.25, 0.02, 0.1]} receiveShadow>
        <boxGeometry args={[5.8, 0.04, 2.35]} />
        <meshStandardMaterial color="#3B404B" roughness={0.82} />
      </mesh>
      {/* Bold Signal Red 10-Foot Curb Divider Strip */}
      <mesh position={[0.1, 0.055, 0.1]} castShadow>
        <boxGeometry args={[0.22, 0.07, 2.48]} />
        <meshStandardMaterial color="#D7261E" roughness={0.42} />
        <Edges color="#111111" threshold={18} />
      </mesh>

      {/* LEFT: Franchised Dealership Showroom Pavilion (83.3% Clean) */}
      <group position={[-4.0, 0, -0.15]}>
        <mesh position={[0, 1.05, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.2, 2.1, 3.1]} />
          <meshStandardMaterial color="#F8F6F0" roughness={0.42} />
          <Edges color="#111111" threshold={18} />
        </mesh>
        {/* Showroom Wide Glass Window Front */}
        <mesh position={[0.1, 0.88, 1.56]}>
          <boxGeometry args={[2.55, 1.25, 0.04]} />
          <meshStandardMaterial color="#2C3340" roughness={0.2} metalness={0.3} />
        </mesh>
        {/* Crisp Red Showroom Roof Trim */}
        <mesh position={[0, 2.12, 0]} castShadow>
          <boxGeometry args={[3.36, 0.22, 3.26]} />
          <meshStandardMaterial color="#D7261E" roughness={0.4} />
          <Edges color="#111111" threshold={18} />
        </mesh>
        {/* Showroom Display Peach Sedan on Pad */}
        <StudioSedan3D position={[0.15, 0.04, 2.2]} rotationY={0.2} bodyColor="#E2E5E9" />
        {/* Raised Dealer Plaque */}
        <mesh position={[-0.25, 3.12, -0.1]} rotation={[0, 0.3, 0]}>
          <boxGeometry args={[2.15, 1.06, 0.08]} />
          <meshStandardMaterial map={dealerPlaque} roughness={0.4} />
          <Edges color="#111111" threshold={18} />
        </mesh>
      </group>

      {/* Tall 3D Gold Full-Price Stack on Showroom Side */}
      <GoldCoinStack position={[-5.95, 0.02, 0.4]} count={8} frame={localFrame} phase={0.3} />

      {/* CENTER: Brand-New Silver Sedan Rolling Across 10-Foot Curb */}
      <StudioSedan3D position={[car1X, 0.04, -0.35]} bodyColor="#DCE0E5" />

      {/* Front-Center Signal Red Uncertainty Discount Trough */}
      <group position={[0.2, 0.04, 2.35]}>
        <mesh position={[0, 0.24, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.65, 0.48, 1.15]} />
          <meshStandardMaterial color="#D7261E" roughness={0.45} />
          <Edges color="#111111" threshold={18} />
        </mesh>
        <GoldCoinStack position={[-0.3, 0.42, 0]} count={3} frame={localFrame} phase={1.2} />
        <GoldCoinStack position={[0.32, 0.42, 0]} count={2} frame={localFrame} phase={2.1} />
      </group>

      {/* RIGHT: Private Classifieds Used Lot (52.7% Defect-Free) */}
      <group position={[4.05, 0, -0.15]}>
        <mesh position={[0, 0.08, 0]} receiveShadow>
          <boxGeometry args={[3.4, 0.16, 3.6]} />
          <meshStandardMaterial color="#E5E1D6" roughness={0.72} />
          <Edges color="#111111" threshold={18} />
        </mesh>
        {/* Two Used Cars: One Silver Peach + One Yellow-Hooded Lemon */}
        <StudioSedan3D position={[-0.1, 0.16, -0.85]} rotationY={-0.18} bodyColor="#D2D6DC" />
        <StudioSedan3D position={[0.05, 0.16, 0.92]} rotationY={0.14} bodyColor="#C8CCD2" hoodColor="#F2C94C" />
        {/* Pulsing Red Defect Indicator Pin Above Lemon Hood */}
        <mesh position={[0.52, 1.35 + beaconPulse * 0.15, 0.92]} castShadow>
          <octahedronGeometry args={[0.22, 0]} />
          <meshStandardMaterial color="#D7261E" emissive="#8C1610" emissiveIntensity={0.35} roughness={0.35} />
          <Edges color="#111111" threshold={18} />
        </mesh>
        {/* Raised Private Sale Plaque (Positioned cleanly behind cars, away from coin arc) */}
        <mesh position={[0.2, 2.55, -1.15]} rotation={[0, -0.24, 0]}>
          <boxGeometry args={[2.15, 1.06, 0.08]} />
          <meshStandardMaterial map={privatePlaque} roughness={0.4} />
          <Edges color="#111111" threshold={18} />
        </mesh>
      </group>

      {/* Smaller 3D Gold Resale Stack on Private Lot */}
      <GoldCoinStack position={[5.65, 0.02, 0.55]} count={4} frame={localFrame} phase={1.7} />

      {/* FOREGROUND ARC: 3D Gold Coins Leaking Off Curb-Crossing Sedan into Uncertainty Trough */}
      <CoinFlowArc
        from={[-0.3, 1.15, 0.25]}
        ctrl={[0.0, 2.85, 1.45]}
        to={[0.2, 1.05, 2.3]}
        frame={localFrame}
        count={6}
        speed={0.016}
      />

      {/* HIGH-CLEARANCE CPO TRUST ARC: Signal Red Discs Bridging Private Lot Back Toward Certified Showroom */}
      <CoinFlowArc
        from={[3.2, 1.9, 1.45]}
        ctrl={[0.2, 4.95, 1.85]}
        to={[-2.5, 2.35, 1.25]}
        frame={localFrame}
        count={5}
        speed={0.012}
        color="#D7261E"
        emissive="#8C1610"
      />
    </>
  );
};

export const LemonLotDiorama: React.FC<LemonLotDioramaProps> = ({
  width = 1920,
  height = 1080,
  mode = "curb_split",
  title = "10-FT CURB · 83.3% DEALER VS 52.7% PRIVATE",
  subtitle = "EMONS & SHELDON (2009) · 5,333 SWISS INSPECTIONS + AKERLOF CURB DROP",
  startFrame = 0,
  sweepDurationFrames = 560,
  zoomScale = 1.0,
  showCallouts = true,
  showLedgerGrid = true,
  editorialLayer,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - startFrame);
  const fadeIn = interpolate(localFrame, [0, 8], [0.88, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div style={{ position: "relative", width, height, backgroundColor: "#FAFAF7", overflow: "hidden", opacity: fadeIn }}>
      <ThreeCanvas
        width={width}
        height={height}
        orthographic
        shadows
        dpr={1}
        gl={{ antialias: true, alpha: false, preserveDrawingBuffer: true }}
        camera={{ position: [11.8, 9.5, 14.8], zoom: 55 * zoomScale, near: 0.1, far: 120 }}
      >
        <LemonLotStageScene
          localFrame={localFrame}
          totalFrames={Math.max(120, sweepDurationFrames || fps * 18)}
          mode={mode}
          zoomScale={zoomScale}
        />
      </ThreeCanvas>

      {editorialLayer && (
        <DioramaEditorialLayer
          width={width}
          height={height}
          localFrame={localFrame}
          showLedgerGrid={showLedgerGrid}
          {...editorialLayer}
        />
      )}

      {showCallouts && !editorialLayer && (
        <div
          style={{
            position: "absolute",
            left: 56,
            top: 44,
            backgroundColor: "rgba(250,250,247,0.92)",
            border: `2px solid ${NBE_COLORS.ink}`,
            borderRadius: 6,
            padding: "10px 18px",
          }}
        >
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 900, color: NBE_COLORS.red, letterSpacing: "0.08em" }}>
            {title}
          </div>
          <div style={{ fontFamily: NBE_FONTS.body, fontSize: 15, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 2 }}>
            {subtitle}
          </div>
        </div>
      )}
    </div>
  );
};
