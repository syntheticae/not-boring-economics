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

export type JevonsDioramaMode = "coal_to_compute" | "ai_grid_surge";

export interface JevonsEngineDioramaProps {
  width?: number;
  height?: number;
  mode?: JevonsDioramaMode;
  title?: string;
  subtitle?: string;
  startFrame?: number;
  sweepDurationFrames?: number;
  zoomScale?: number;
  showCallouts?: boolean;
  showLedgerGrid?: boolean;
  editorialLayer?: Omit<DioramaEditorialLayerProps, "width" | "height" | "localFrame">;
}

const TARGET_CENTER: [number, number, number] = [0.0, 1.35, 0.0];

const BrightStudioSetup3D: React.FC<{ exposure?: number; envIntensity?: number }> = ({
  exposure = 1.4,
  envIntensity = 1.06,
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

function computeCamera(localFrame: number, totalFrames: number, mode: JevonsDioramaMode) {
  const t = Math.max(0, Math.min(1, localFrame / Math.max(1, totalFrames)));
  const s1 = Easing.out(Easing.cubic)(Math.min(1, t / 0.35));
  const s2 = Easing.inOut(Easing.sin)(Math.max(0, Math.min(1, (t - 0.35) / 0.35)));
  const s3 = Easing.inOut(Easing.cubic)(Math.max(0, (t - 0.7) / 0.3));
  if (mode === "ai_grid_surge") {
    return {
      pos: [
        interpolate(s1, [0, 1], [10.4, 8.8]) + interpolate(s2, [0, 1], [0, -1.0]) + interpolate(s3, [0, 1], [0, 0.4]),
        interpolate(s1, [0, 1], [9.2, 8.4]) + interpolate(s2, [0, 1], [0, -0.25]) + interpolate(s3, [0, 1], [0, 0.2]),
        interpolate(s1, [0, 1], [14.2, 12.6]) + interpolate(s2, [0, 1], [0, -0.45]) + interpolate(s3, [0, 1], [0, 0.35]),
      ] as [number, number, number],
      zoom: interpolate(s1, [0, 1], [68, 75]) + interpolate(s2, [0, 1], [0, 2.4]) + interpolate(s3, [0, 1], [0, -1.0]),
    };
  }
  return {
    pos: [
      interpolate(s1, [0, 1], [11.4, 9.0]) + interpolate(s2, [0, 1], [0, -1.5]) + interpolate(s3, [0, 1], [0, 0.65]),
      interpolate(s1, [0, 1], [9.5, 8.4]) + interpolate(s2, [0, 1], [0, -0.3]) + interpolate(s3, [0, 1], [0, 0.25]),
      interpolate(s1, [0, 1], [14.6, 12.5]) + interpolate(s2, [0, 1], [0, -0.55]) + interpolate(s3, [0, 1], [0, 0.45]),
    ] as [number, number, number],
    zoom: interpolate(s1, [0, 1], [68, 76]) + interpolate(s2, [0, 1], [0, 3.0]) + interpolate(s3, [0, 1], [0, -1.2]),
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
    const mainPx = mainText.length >= 11 ? 50 : 64;
    ctx.font = `900 ${mainPx}px sans-serif`;
    ctx.fillText(mainText, 256, 166, 456);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/** 3D Metallic Gold Capex / Demand Coin Flow Arc (strictly 3D coins per NBE visual firewall). */
const DemandFlowArc3D: React.FC<{
  from: [number, number, number];
  ctrl: [number, number, number];
  to: [number, number, number];
  frame: number;
  count?: number;
  speed?: number;
}> = ({ from, ctrl, to, frame, count = 6, speed = 0.012 }) => {
  const tokens = Array.from({ length: count }, (_, i) => {
    const t = ((frame * speed + i / count) % 1 + 1) % 1;
    const inv = 1 - t;
    const x = inv * inv * from[0] + 2 * inv * t * ctrl[0] + t * t * to[0];
    const y = inv * inv * from[1] + 2 * inv * t * ctrl[1] + t * t * to[1];
    const z = inv * inv * from[2] + 2 * inv * t * ctrl[2] + t * t * to[2];
    const rotY = frame * 0.08 + i * 1.1;
    return { x, y, z, rotY };
  });

  return (
    <group>
      {tokens.map((tok, idx) => (
        <mesh key={idx} position={[tok.x, tok.y, tok.z]} rotation={[Math.PI / 2, tok.rotY, 0]} castShadow>
          <cylinderGeometry args={[0.24, 0.24, 0.085, 20]} />
          <meshStandardMaterial color="#F2C14E" metalness={0.44} roughness={0.24} />
          <Edges color="#111111" threshold={30} />
        </mesh>
      ))}
    </group>
  );
};

/** 3D Stacked Wattage / Coal Block Pillar with optional crimson top cap */
const DemandPillar3D: React.FC<{
  position: [number, number, number];
  height: number;
  width?: number;
  bodyColor?: string;
  isCrimson?: boolean;
}> = ({ position, height, width = 0.72, bodyColor = "#EAE5DA", isCrimson = false }) => {
  const h = Math.max(0.28, height);
  return (
    <group position={[position[0], position[1], position[2]]}>
      <mesh position={[0, h / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[width, h, width]} />
        <meshStandardMaterial color={isCrimson ? "#D7261E" : bodyColor} roughness={0.44} />
        <Edges color="#111111" threshold={25} />
      </mesh>
      {/* Clean top highlight cap */}
      <mesh position={[0, h + 0.06, 0]} castShadow>
        <boxGeometry args={[width + 0.08, 0.12, width + 0.08]} />
        <meshStandardMaterial color={isCrimson ? "#111111" : "#D7261E"} roughness={0.36} />
        <Edges color="#111111" threshold={25} />
      </mesh>
    </group>
  );
};

const JevonsEngineScene: React.FC<{
  localFrame: number;
  totalFrames: number;
  mode: JevonsDioramaMode;
  zoomScale: number;
}> = ({ localFrame, totalFrames, mode, zoomScale }) => {
  const cam = computeCamera(localFrame, totalFrames, mode);

  const coalPlaque = useMemo(
    () => makePlaqueTexture("1865 WATT STEAM", "12× COAL ENERGY", "#FAFAF7", "#111111", "#111111"),
    [],
  );
  const aiPlaque = useMemo(
    () => makePlaqueTexture("IEA DATA CENTERS", "415 → 945 TWh", "#D7261E", "#FAFAF7", "#111111"),
    [],
  );
  const pivotPlaque = useMemo(
    () => makePlaqueTexture("UNIT COST", "-99% / -200×", "#111111", "#FAFAF7", "#D7261E"),
    [],
  );

  useEffect(() => {
    return () => {
      coalPlaque.dispose();
      aiPlaque.dispose();
      pivotPlaque.dispose();
    };
  }, [coalPlaque, aiPlaque, pivotPlaque]);

  // Continuous smooth physics progression across the 3D hold
  const progress = Easing.inOut(Easing.cubic)(Math.min(1, localFrame / Math.max(1, totalFrames * 0.72)));
  const coalPillarH = interpolate(progress, [0, 1], [0.95, 2.75]);
  const ai2024H = 1.25;
  const ai2025H = interpolate(progress, [0, 0.55, 1], [1.25, 1.72, 1.85]);
  const ai2030H = interpolate(progress, [0, 1], [1.35, 3.35]);
  const pistonY = 0.25 * Math.sin(localFrame * 0.14);
  const costPlungerY = interpolate(progress, [0, 1], [2.45, 0.92]);

  return (
    <>
      <color attach="background" args={["#F6F3EC"]} />
      <BrightStudioSetup3D />
      <CamSync pos={cam.pos} zoom={cam.zoom * zoomScale} target={TARGET_CENTER} />

      {/* Bright Daylight Editorial Studio Lighting (mean luma ~225+) */}
      <hemisphereLight args={["#FFFFFF", "#E8E2D6", 1.35]} />
      <directionalLight
        position={[11, 18, 12]}
        intensity={1.55}
        color="#FFFDF8"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-left={-12}
        shadow-camera-right={12}
        shadow-camera-top={12}
        shadow-camera-bottom={-12}
      />
      <directionalLight position={[-10, 10, -8]} intensity={0.62} color="#FAF7F0" />

      {/* Warm Bright Matte Paper Tabletop Sweep */}
      <mesh position={[0, -0.18, 0]} receiveShadow>
        <boxGeometry args={[28, 0.36, 20]} />
        <meshStandardMaterial color="#F2EEE5" roughness={0.92} />
      </mesh>

      {/* Subtle Architectural Desk Frame Rail */}
      <mesh position={[0, 0.02, 0]} receiveShadow>
        <boxGeometry args={[10.4, 0.08, 5.4]} />
        <meshStandardMaterial color="#E7E1D5" roughness={0.84} />
        <Edges color="#B8B0A0" threshold={25} />
      </mesh>

      {/* =========================================================
          LEFT PLATFORM: 1865 WATT STEAM ENGINE & COAL SURGE
          ========================================================= */}
      <group position={[-2.95, 0.06, 0.1]}>
        {/* Matte Paper Plinth */}
        <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.5, 0.28, 3.8]} />
          <meshStandardMaterial color="#FAFAF7" roughness={0.78} />
          <Edges color="#111111" threshold={25} />
        </mesh>

        {/* Victorian Brick Boiler House */}
        <mesh position={[-0.78, 1.05, -0.45]} castShadow receiveShadow>
          <boxGeometry args={[1.45, 1.54, 1.5]} />
          <meshStandardMaterial color="#C8B9A6" roughness={0.68} />
          <Edges color="#111111" threshold={25} />
        </mesh>
        {/* Boiler Roof Cap */}
        <mesh position={[-0.78, 1.9, -0.45]} castShadow>
          <boxGeometry args={[1.6, 0.18, 1.65]} />
          <meshStandardMaterial color="#2D2B2A" roughness={0.55} />
          <Edges color="#111111" threshold={25} />
        </mesh>
        {/* Brass Steam Cylinder & Reciprocating Piston */}
        <mesh position={[-0.78, 2.35 + pistonY * 0.45, -0.45]} castShadow>
          <cylinderGeometry args={[0.32, 0.36, 0.72, 16]} />
          <meshStandardMaterial color="#C69B4B" metalness={0.52} roughness={0.32} />
          <Edges color="#111111" threshold={28} />
        </mesh>

        {/* Industrial Chimney Stack + Rising Matte Steam Puffs */}
        <mesh position={[-1.32, 1.95, -1.05]} castShadow>
          <cylinderGeometry args={[0.17, 0.24, 3.3, 14]} />
          <meshStandardMaterial color="#383534" roughness={0.64} />
          <Edges color="#111111" threshold={28} />
        </mesh>
        {[0, 1, 2].map((i) => {
          const phase = ((localFrame * 0.018 + i / 3) % 1 + 1) % 1;
          const py = 3.72 + phase * 1.15;
          const px = -1.32 + phase * 0.42;
          const s = 0.24 + phase * 0.22;
          return (
            <mesh key={i} position={[px, py, -1.05]} scale={[s, s * 0.85, s]}>
              <dodecahedronGeometry args={[1, 0]} />
              <meshStandardMaterial color="#FAFAF7" roughness={0.95} transparent opacity={1 - phase * 0.65} />
            </mesh>
          );
        })}

        {/* Rising Coal Tonnage Pillars (1750s baseline -> 1865 12x surge) */}
        <DemandPillar3D position={[0.25, 0.28, 0.25]} height={0.58} width={0.64} bodyColor="#454341" />
        <DemandPillar3D position={[1.05, 0.28, 0.25]} height={coalPillarH} width={0.72} bodyColor="#242322" isCrimson />

        {/* Front Architectural Plaque */}
        <mesh position={[0, 0.72, 2.02]} castShadow>
          <boxGeometry args={[2.68, 1.05, 0.1]} />
          <meshStandardMaterial map={coalPlaque} roughness={0.36} />
          <Edges color="#111111" threshold={25} />
        </mesh>
      </group>

      {/* =========================================================
          CENTER MECHANISM: EFFICIENCY UNIT-COST PLUNGER
          ========================================================= */}
      <group position={[0.0, 0.06, -0.35]}>
        {/* Vertical Guide Frame */}
        <mesh position={[0, 1.55, 0]} castShadow>
          <boxGeometry args={[0.16, 3.0, 0.16]} />
          <meshStandardMaterial color="#111111" roughness={0.45} />
        </mesh>
        {/* Sliding Red Efficiency Plunger (falls as unit cost collapses) */}
        <mesh position={[0, costPlungerY, 0]} castShadow>
          <boxGeometry args={[1.05, 0.36, 0.52]} />
          <meshStandardMaterial color="#D7261E" roughness={0.34} />
          <Edges color="#111111" threshold={25} />
        </mesh>
        {/* Center Plaque */}
        <mesh position={[0, 0.58, 1.48]} castShadow>
          <boxGeometry args={[1.85, 0.78, 0.09]} />
          <meshStandardMaterial map={pivotPlaque} roughness={0.36} />
          <Edges color="#111111" threshold={25} />
        </mesh>
      </group>

      {/* =========================================================
          RIGHT PLATFORM: 2025-2030 AI COMPUTE & 945 TWh GRID SURGE
          ========================================================= */}
      <group position={[2.95, 0.06, 0.1]}>
        {/* Matte Paper Plinth */}
        <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.7, 0.28, 3.8]} />
          <meshStandardMaterial color="#FAFAF7" roughness={0.78} />
          <Edges color="#111111" threshold={25} />
        </mesh>

        {/* Bright Ceramic AI Server Rack Pair with Copper Heatsink Fins */}
        {[-0.95, -0.15].map((rx, idx) => (
          <group key={idx} position={[rx, 0.28, -0.82]}>
            <mesh position={[0, 1.05, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.62, 2.1, 0.85]} />
              <meshStandardMaterial color="#F5F3EC" roughness={0.42} />
              <Edges color="#111111" threshold={25} />
            </mesh>
            {/* Copper Heatsink Louvers */}
            {[0.45, 0.88, 1.32, 1.74].map((ly, li) => (
              <mesh key={li} position={[0, ly, 0.44]} castShadow>
                <boxGeometry args={[0.48, 0.14, 0.06]} />
                <meshStandardMaterial color="#C87544" metalness={0.62} roughness={0.28} />
                <Edges color="#111111" threshold={30} />
              </mesh>
            ))}
          </group>
        ))}

        {/* Rising IEA Data Center Electricity Pillars (415 -> 485 -> 945 TWh) */}
        <DemandPillar3D position={[-0.78, 0.28, 0.58]} height={ai2024H} width={0.64} bodyColor="#E4DFD4" />
        <DemandPillar3D position={[0.08, 0.28, 0.58]} height={ai2025H} width={0.64} bodyColor="#D2CBC0" />
        <DemandPillar3D position={[0.98, 0.28, 0.58]} height={ai2030H} width={0.76} isCrimson />

        {/* Front Architectural Plaque */}
        <mesh position={[0, 0.72, 2.02]} castShadow>
          <boxGeometry args={[2.78, 1.05, 0.1]} />
          <meshStandardMaterial map={aiPlaque} roughness={0.36} />
          <Edges color="#111111" threshold={25} />
        </mesh>
      </group>

      {/* High-Clearance 3D Metallic Gold Capex / Demand Rebound Arc (behind plaques at z = -1.15) */}
      <DemandFlowArc3D
        from={[-2.1, 3.3, -0.95]}
        ctrl={[0.0, 4.75, -1.25]}
        to={[2.55, 3.45, -0.85]}
        frame={localFrame}
        count={6}
        speed={0.012}
      />
    </>
  );
};

export const JevonsEngineDiorama: React.FC<JevonsEngineDioramaProps> = ({
  width = 1920,
  height = 1080,
  mode = "coal_to_compute",
  title = "The Jevons Rebound Engine: 1865 Steam to 2030 AI Grids",
  subtitle = "Unit Efficiency Jumps 10×–200× → Effective Price Plunges → Total Energy Demand Climbs (Wrigley · Stanford HAI · IEA)",
  startFrame = 0,
  sweepDurationFrames = 560,
  zoomScale = 1,
  showCallouts = true,
  showLedgerGrid = true,
  editorialLayer,
}) => {
  const frame = useCurrentFrame();
  const { width: cfgW, height: cfgH } = useVideoConfig();
  const W = width ?? cfgW;
  const H = height ?? cfgH;
  const localFrame = Math.max(0, frame - startFrame);

  return (
    <div style={{ position: "relative", width: W, height: H, backgroundColor: NBE_COLORS.paper, overflow: "hidden" }}>
      <ThreeCanvas
        orthographic
        width={W}
        height={H}
        shadows
        camera={{ position: [11.4, 9.5, 14.6], zoom: 52 * zoomScale, near: 0.1, far: 140 }}
        style={{ position: "absolute", inset: 0 }}
      >
        <JevonsEngineScene
          localFrame={localFrame}
          totalFrames={sweepDurationFrames}
          mode={mode}
          zoomScale={zoomScale}
        />
      </ThreeCanvas>

      {/* Editorial Header Plate */}
      {showCallouts && (
        <div
          style={{
            position: "absolute",
            top: 42,
            left: 56,
            right: 56,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              backgroundColor: "rgba(250,250,247,0.95)",
              borderLeft: `6px solid ${NBE_COLORS.red}`,
              borderTop: `1.5px solid ${NBE_COLORS.ink}`,
              borderRight: `1.5px solid ${NBE_COLORS.ink}`,
              borderBottom: `1.5px solid ${NBE_COLORS.ink}`,
              padding: "10px 18px",
              maxWidth: W < 1200 ? W - 120 : 1060,
            }}
          >
            <div
              style={{
                fontFamily: NBE_FONTS.serif,
                fontSize: W < 1200 ? 27 : 34,
                fontWeight: 900,
                color: NBE_COLORS.ink,
                lineHeight: 1.08,
              }}
            >
              {title}
            </div>
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: W < 1200 ? 13 : 14,
                fontWeight: 700,
                color: NBE_COLORS.muted,
                marginTop: 4,
              }}
            >
              {subtitle}
            </div>
          </div>
        </div>
      )}

      {editorialLayer && (
        <DioramaEditorialLayer
          {...editorialLayer}
          width={W}
          height={H}
          localFrame={localFrame}
          showLedgerGrid={editorialLayer.showLedgerGrid ?? showLedgerGrid}
        />
      )}
    </div>
  );
};
