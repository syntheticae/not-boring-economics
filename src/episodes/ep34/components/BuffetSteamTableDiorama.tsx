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

export type BuffetDioramaMode = "steam_table_waste" | "plate_brake";

export interface BuffetSteamTableDioramaProps {
  width?: number;
  height?: number;
  mode?: BuffetDioramaMode;
  title?: string;
  subtitle?: string;
  startFrame?: number;
  sweepDurationFrames?: number;
  zoomScale?: number;
  showCallouts?: boolean;
  showLedgerGrid?: boolean;
  editorialLayer?: Omit<DioramaEditorialLayerProps, "width" | "height" | "localFrame">;
}

const TARGET_CENTER: [number, number, number] = [0.0, 1.05, 0.1];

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

function computeCamera(localFrame: number, totalFrames: number, mode: BuffetDioramaMode) {
  const t = Math.max(0, Math.min(1, localFrame / Math.max(1, totalFrames)));
  const s1 = Easing.out(Easing.cubic)(Math.min(1, t / 0.35));
  const s2 = Easing.inOut(Easing.sin)(Math.max(0, Math.min(1, (t - 0.35) / 0.35)));
  const s3 = Easing.inOut(Easing.cubic)(Math.max(0, (t - 0.7) / 0.3));
  if (mode === "plate_brake") {
    return {
      pos: [
        interpolate(s1, [0, 1], [10.4, 8.2]) + interpolate(s2, [0, 1], [0, -1.5]) + interpolate(s3, [0, 1], [0, 0.7]),
        interpolate(s1, [0, 1], [9.1, 8.0]) + interpolate(s2, [0, 1], [0, -0.3]) + interpolate(s3, [0, 1], [0, 0.25]),
        interpolate(s1, [0, 1], [14.0, 12.1]) + interpolate(s2, [0, 1], [0, -0.5]) + interpolate(s3, [0, 1], [0, 0.4]),
      ] as [number, number, number],
      zoom: interpolate(s1, [0, 1], [57, 63]) + interpolate(s2, [0, 1], [0, 3.0]) + interpolate(s3, [0, 1], [0, -1.0]),
    };
  }
  return {
    pos: [
      interpolate(s1, [0, 1], [11.6, 9.0]) + interpolate(s2, [0, 1], [0, -1.7]) + interpolate(s3, [0, 1], [0, 0.8]),
      interpolate(s1, [0, 1], [9.4, 8.3]) + interpolate(s2, [0, 1], [0, -0.35]) + interpolate(s3, [0, 1], [0, 0.25]),
      interpolate(s1, [0, 1], [14.6, 12.4]) + interpolate(s2, [0, 1], [0, -0.6]) + interpolate(s3, [0, 1], [0, 0.5]),
    ] as [number, number, number],
    zoom: interpolate(s1, [0, 1], [55, 62]) + interpolate(s2, [0, 1], [0, 3.0]) + interpolate(s3, [0, 1], [0, -1.0]),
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

/** Stacked White Ceramic Buffet Plates (visualizing plate-size brake). */
const CeramicPlateStack: React.FC<{ position: [number, number, number]; radius: number; count: number }> = ({
  position,
  radius,
  count,
}) => (
  <group position={position}>
    {Array.from({ length: count }).map((_, i) => (
      <mesh key={i} position={[0, 0.08 + i * 0.11, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[radius, radius * 0.84, 0.07, 24]} />
        <meshStandardMaterial color="#FAFAF7" roughness={0.22} metalness={0.05} />
        <Edges color="#111111" threshold={25} />
      </mesh>
    ))}
  </group>
);

/** Gleaming 3D Gold Margin Coins (strictly 3D coins per NBE firewall). */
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

/** High-clearance arcing 3D coin / loss-disc conduit routed cleanly away from plaques. */
const CoinFlowArc: React.FC<{
  from: [number, number, number];
  ctrl: [number, number, number];
  to: [number, number, number];
  frame: number;
  count?: number;
  speed?: number;
  color?: string;
  emissive?: string;
}> = ({
  from,
  ctrl,
  to,
  frame,
  count = 6,
  speed = 0.015,
  color = "#F5B800",
  emissive = "#A67400",
}) => (
  <group>
    {Array.from({ length: count }).map((_, i) => {
      const rawT = (frame * speed + i / count) % 1;
      const omt = 1 - rawT;
      const x = omt * omt * from[0] + 2 * omt * rawT * ctrl[0] + rawT * rawT * to[0];
      const y = omt * omt * from[1] + 2 * omt * rawT * ctrl[1] + rawT * rawT * to[1];
      const z = omt * omt * from[2] + 2 * omt * rawT * ctrl[2] + rawT * rawT * to[2];
      return (
        <mesh key={i} position={[x, y, z]} rotation={[Math.PI / 2, frame * 0.08 + i, 0]} castShadow>
          <cylinderGeometry args={[0.24, 0.24, 0.09, 18]} />
          <meshStandardMaterial color={color} emissive={emissive} emissiveIntensity={0.4} roughness={0.26} metalness={0.35} />
        </mesh>
      );
    })}
  </group>
);

const BuffetSteamTableScene: React.FC<{
  localFrame: number;
  totalFrames: number;
  mode: BuffetDioramaMode;
  zoomScale: number;
}> = ({ localFrame, totalFrames, mode, zoomScale }) => {
  const cam = computeCamera(localFrame, totalFrames, mode);

  const carbPlaque = useMemo(
    () => makePlaqueTexture("FRONT LINE", "CHEAP CARBS", "#FAFAF7", "#111111", "#111111"),
    []
  );
  const carvingPlaque = useMemo(
    () => makePlaqueTexture("REAR CARVING", "35% FOOD COST", "#D7261E", "#FFFFFF", "#111111"),
    []
  );

  useEffect(() => {
    return () => {
      carbPlaque.dispose();
      carvingPlaque.dispose();
    };
  }, [carbPlaque, carvingPlaque]);

  // Sliding porcelain plate gliding along the stainless buffet tray rail
  const trayT = (localFrame * 0.0058) % 1;
  const plateX = interpolate(trayT, [0, 1], [-3.6, 3.2]);
  const beaconPulse = 0.55 + 0.18 * Math.sin(localFrame * 0.18);

  return (
    <>
      <color attach="background" args={["#FAFAF7"]} />
      <BrightStudioSetup3D exposure={1.34} envIntensity={1.0} />
      <CamSync pos={cam.pos} zoom={cam.zoom * zoomScale} target={TARGET_CENTER} />

      <hemisphereLight args={["#FFFFFF", "#F0ECE2", 1.2]} />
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
      <directionalLight position={[-10, 11, -8]} intensity={0.65} color="#FFFDF8" />

      {/* Bright Editorial Floor Plinth */}
      <mesh position={[0, -0.08, 0]} receiveShadow>
        <boxGeometry args={[16.2, 0.16, 11.2]} />
        <meshStandardMaterial color="#F5F2EA" roughness={0.85} />
      </mesh>

      {/* Front Stainless Tray-Slide Rail */}
      <mesh position={[-0.2, 0.35, 1.52]} castShadow receiveShadow>
        <boxGeometry args={[8.4, 0.14, 0.58]} />
        <meshStandardMaterial color="#D6DBE0" roughness={0.28} metalness={0.55} />
        <Edges color="#111111" threshold={18} />
      </mesh>
      {/* Gliding Buffet Dinner Plate on Tray Rail */}
      <group position={[plateX, 0.48, 1.52]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.42, 0.34, 0.08, 22]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.2} />
          <Edges color="#111111" threshold={25} />
        </mesh>
        {/* Warm carb scoop + roast slice on gliding plate */}
        <mesh position={[-0.12, 0.09, 0]} castShadow>
          <sphereGeometry args={[0.14, 14, 12]} />
          <meshStandardMaterial color="#F0DFB0" roughness={0.7} />
        </mesh>
        <mesh position={[0.14, 0.07, 0.04]} castShadow>
          <boxGeometry args={[0.2, 0.07, 0.16]} />
          <meshStandardMaterial color="#9C4A3B" roughness={0.65} />
        </mesh>
      </group>

      {/* LEFT: Front-Line Steam Table (Cheap Carbs & Salad Buffer) */}
      <group position={[-3.3, 0, -0.25]}>
        {/* Stainless Counter Cabinet */}
        <mesh position={[0, 0.72, 0]} castShadow receiveShadow>
          <boxGeometry args={[4.1, 1.44, 2.35]} />
          <meshStandardMaterial color="#E6E9ED" roughness={0.32} metalness={0.35} />
          <Edges color="#111111" threshold={18} />
        </mesh>
        {/* Warm Recessed Pan 1: Mashed Potatoes / Rolls */}
        <mesh position={[-0.95, 1.48, 0]} castShadow>
          <boxGeometry args={[1.55, 0.16, 1.6]} />
          <meshStandardMaterial color="#EFE3BE" roughness={0.68} />
          <Edges color="#111111" threshold={18} />
        </mesh>
        {/* Warm Recessed Pan 2: Salad Greens */}
        <mesh position={[0.95, 1.48, 0]} castShadow>
          <boxGeometry args={[1.55, 0.16, 1.6]} />
          <meshStandardMaterial color="#6DA368" roughness={0.75} />
          <Edges color="#111111" threshold={18} />
        </mesh>
        {/* Brushed Steel Sneeze-Guard Uprights + Crisp Canopy */}
        {[-1.75, 1.75].map((ux, idx) => (
          <mesh key={idx} position={[ux, 2.02, -0.78]} castShadow>
            <boxGeometry args={[0.1, 1.15, 0.1]} />
            <meshStandardMaterial color="#B8C0C8" roughness={0.3} metalness={0.6} />
            <Edges color="#111111" threshold={18} />
          </mesh>
        ))}
        <mesh position={[0, 2.52, -0.15]} rotation={[0.24, 0, 0]}>
          <boxGeometry args={[3.9, 0.06, 1.55]} />
          <meshStandardMaterial color="#E9F0F2" transparent opacity={0.42} roughness={0.15} metalness={0.1} />
          <Edges color="#111111" threshold={25} />
        </mesh>
        {/* Compact Ceramic Plate Stack on Front End */}
        <CeramicPlateStack position={[-2.55, 0.02, 0.65]} radius={0.48} count={8} />
        {/* Raised Front-Line Plaque */}
        <mesh position={[-0.25, 3.28, -0.9]} rotation={[0, 0.25, 0]}>
          <boxGeometry args={[2.18, 1.06, 0.08]} />
          <meshStandardMaterial map={carbPlaque} roughness={0.4} />
          <Edges color="#111111" threshold={18} />
        </mesh>
      </group>

      {/* Tall 3D Gold Margin Stack at Front Carb Line */}
      <GoldCoinStack position={[-5.95, 0.02, -0.45]} count={8} frame={localFrame} phase={0.3} />

      {/* CENTER-FRONT: Signal Red 11.3% Steam-Table Waste Discard Trough */}
      <group position={[-0.1, 0.04, 2.85]}>
        <mesh position={[0, 0.34, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.95, 0.68, 1.2]} />
          <meshStandardMaterial color="#D7261E" roughness={0.42} />
          <Edges color="#111111" threshold={18} />
        </mesh>
        {/* Chrome Bin Rim */}
        <mesh position={[0, 0.7, 0]} castShadow>
          <boxGeometry args={[2.06, 0.08, 1.3]} />
          <meshStandardMaterial color="#D0D5DC" roughness={0.3} metalness={0.5} />
          <Edges color="#111111" threshold={18} />
        </mesh>
        {/* Pulsing Red Discard Beacon */}
        <mesh position={[0, 1.32 + beaconPulse * 0.14, 0]} castShadow>
          <octahedronGeometry args={[0.22, 0]} />
          <meshStandardMaterial color="#D7261E" emissive="#8C1610" emissiveIntensity={0.35} roughness={0.35} />
          <Edges color="#111111" threshold={18} />
        </mesh>
      </group>

      {/* RIGHT: Rear Carving Station (Expensive Roast Beef + Carver Brake) */}
      <group position={[3.35, 0, -0.25]}>
        {/* Stainless Base + Butcher-Block Carving Top */}
        <mesh position={[0, 0.72, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.4, 1.44, 2.45]} />
          <meshStandardMaterial color="#E6E9ED" roughness={0.32} metalness={0.35} />
          <Edges color="#111111" threshold={18} />
        </mesh>
        <mesh position={[0, 1.5, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.05, 0.16, 2.1]} />
          <meshStandardMaterial color="#C89B6E" roughness={0.62} />
          <Edges color="#111111" threshold={18} />
        </mesh>
        {/* Roast Beef Carving Joint */}
        <mesh position={[-0.25, 1.84, 0.1]} rotation={[0, 0.18, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.42, 0.42, 1.32, 20]} />
          <meshStandardMaterial color="#7C3426" roughness={0.65} />
          <Edges color="#111111" threshold={25} />
        </mesh>
        {/* Signal Red Heat-Lamp Canopy Hood */}
        <mesh position={[-0.25, 2.65, 0.1]} castShadow>
          <coneGeometry args={[0.56, 0.42, 20]} />
          <meshStandardMaterial color="#D7261E" roughness={0.38} metalness={0.25} />
          <Edges color="#111111" threshold={18} />
        </mesh>
        {/* Smaller 21cm Plate Brake Stack */}
        <CeramicPlateStack position={[1.18, 1.56, 0.52]} radius={0.38} count={6} />
        {/* Raised Carving-Cost Plaque (parked cleanly rear-right away from coin arcs) */}
        <mesh position={[0.25, 3.18, -1.05]} rotation={[0, -0.24, 0]}>
          <boxGeometry args={[2.18, 1.06, 0.08]} />
          <meshStandardMaterial map={carvingPlaque} roughness={0.4} />
          <Edges color="#111111" threshold={18} />
        </mesh>
      </group>

      {/* Shrunk 3D Gold Stack on High-Cost Protein Side */}
      <GoldCoinStack position={[5.65, 0.02, 0.25]} count={3} frame={localFrame} phase={1.7} />

      {/* HIGH-CLEARANCE 3D GOLD SUBSIDY ARC: Front Carb Surplus -> Rear Carving Station */}
      <CoinFlowArc
        from={[-2.2, 1.95, 0.3]}
        ctrl={[0.1, 4.75, 0.9]}
        to={[2.6, 2.15, 0.4]}
        frame={localFrame}
        count={6}
        speed={0.013}
      />

      {/* FOREGROUND SIGNAL RED WASTE ARC: Steam Pans -> 11.3% Discard Bin */}
      <CoinFlowArc
        from={[-1.6, 1.65, 0.6]}
        ctrl={[-0.8, 2.95, 1.95]}
        to={[-0.1, 0.95, 2.85]}
        frame={localFrame}
        count={5}
        speed={0.016}
        color="#D7261E"
        emissive="#8C1610"
      />
    </>
  );
};

export const BuffetSteamTableDiorama: React.FC<BuffetSteamTableDioramaProps> = ({
  width = 1920,
  height = 1080,
  mode = "steam_table_waste",
  title = "STEAM TABLE · 17.5% PREPARED FOOD WASTED",
  subtitle = "SILVENNOINEN ET AL. (2019) · 51 BUFFETS + KALLBEKKEN & SAELEN (2013) PLATE BRAKE",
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
        camera={{ position: [11.6, 9.4, 14.6], zoom: 55 * zoomScale, near: 0.1, far: 120 }}
      >
        <BuffetSteamTableScene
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
