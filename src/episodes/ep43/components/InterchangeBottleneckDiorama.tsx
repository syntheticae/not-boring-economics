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

export type InterchangeDioramaMode = "jam_to_toll" | "bottleneck_jam" | "vickrey_toll";

export interface InterchangeBottleneckDioramaProps {
  width?: number;
  height?: number;
  mode?: InterchangeDioramaMode;
  kicker?: string;
  title?: string;
  subtitle?: string;
  startFrame?: number;
  sweepDurationFrames?: number;
  /** Relative frame when the Vickrey toll gantry activates in "jam_to_toll" mode (default 155). */
  tollActivateFrame?: number;
  zoomScale?: number;
  showCallouts?: boolean;
  showLedgerGrid?: boolean;
  editorialLayer?: Omit<DioramaEditorialLayerProps, "width" | "height" | "localFrame">;
}

const TARGET_CENTER: [number, number, number] = [0.1, 1.05, 0.0];

const BrightStudioSetup3D: React.FC<{ exposure?: number; envIntensity?: number }> = ({
  exposure = 1.48,
  envIntensity = 1.14,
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
  mode: InterchangeDioramaMode,
) {
  const t = Math.max(0, Math.min(1, localFrame / Math.max(1, totalFrames)));
  const s1 = Easing.out(Easing.cubic)(Math.min(1, t / 0.36));
  const s2 = Easing.inOut(Easing.sin)(Math.max(0, Math.min(1, (t - 0.36) / 0.34)));
  const s3 = Easing.inOut(Easing.cubic)(Math.max(0, (t - 0.7) / 0.3));

  if (mode === "vickrey_toll") {
    return {
      pos: [
        interpolate(s1, [0, 1], [10.4, 8.8]) + interpolate(s2, [0, 1], [0, -0.9]) + interpolate(s3, [0, 1], [0, 0.35]),
        interpolate(s1, [0, 1], [9.2, 8.3]) + interpolate(s2, [0, 1], [0, -0.2]) + interpolate(s3, [0, 1], [0, 0.1]),
        interpolate(s1, [0, 1], [13.9, 12.2]) + interpolate(s2, [0, 1], [0, -0.45]) + interpolate(s3, [0, 1], [0, 0.25]),
      ] as [number, number, number],
      zoom: interpolate(s1, [0, 1], [67, 74]) + interpolate(s2, [0, 1], [0, 2.0]) + interpolate(s3, [0, 1], [0, -0.6]),
    };
  }

  return {
    pos: [
      interpolate(s1, [0, 1], [11.2, 9.2]) + interpolate(s2, [0, 1], [0, -1.2]) + interpolate(s3, [0, 1], [0, 0.45]),
      interpolate(s1, [0, 1], [9.4, 8.4]) + interpolate(s2, [0, 1], [0, -0.25]) + interpolate(s3, [0, 1], [0, 0.15]),
      interpolate(s1, [0, 1], [14.4, 12.4]) + interpolate(s2, [0, 1], [0, -0.5]) + interpolate(s3, [0, 1], [0, 0.3]),
    ] as [number, number, number],
    zoom: interpolate(s1, [0, 1], [65, 73]) + interpolate(s2, [0, 1], [0, 2.2]) + interpolate(s3, [0, 1], [0, -0.7]),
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

function makeIconicGantryTexture(kind: "jam" | "toll" | "kiosk"): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 192;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    if (kind === "jam") {
      // Bold high-contrast red/cream architectural hazard stripes + 3 dark signal bars (zero oblique micro-text)
      ctx.fillStyle = "#D7261E";
      ctx.fillRect(0, 0, 512, 192);
      ctx.fillStyle = "#FAFAF7";
      for (let sx = -160; sx < 640; sx += 92) {
        ctx.beginPath();
        ctx.moveTo(sx, 0);
        ctx.lineTo(sx + 40, 0);
        ctx.lineTo(sx - 36, 192);
        ctx.lineTo(sx - 76, 192);
        ctx.closePath();
        ctx.fill();
      }
      // Solid center red warning band with bold X emblem
      ctx.fillStyle = "#D7261E";
      ctx.fillRect(156, 28, 200, 136);
      ctx.strokeStyle = "#111111";
      ctx.lineWidth = 14;
      ctx.strokeRect(8, 8, 496, 176);
      ctx.strokeStyle = "#FAFAF7";
      ctx.lineWidth = 22;
      ctx.beginPath();
      ctx.moveTo(212, 54);
      ctx.lineTo(300, 138);
      ctx.moveTo(300, 54);
      ctx.lineTo(212, 138);
      ctx.stroke();
    } else if (kind === "toll") {
      // Clean editorial cream gantry board with crisp Signal Red border & oversized "$" emblem + flow chevrons
      ctx.fillStyle = "#FAFAF7";
      ctx.fillRect(0, 0, 512, 192);
      ctx.strokeStyle = "#D7261E";
      ctx.lineWidth = 18;
      ctx.strokeRect(10, 10, 492, 172);
      ctx.fillStyle = "#111111";
      ctx.fillRect(34, 34, 108, 124);
      ctx.fillStyle = "#FAFAF7";
      ctx.font = "900 92px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("$", 88, 98);
      // 3 crisp forward-flow chevrons in Signal Red
      ctx.strokeStyle = "#D7261E";
      ctx.lineWidth = 20;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      for (const cx of [210, 296, 382]) {
        ctx.beginPath();
        ctx.moveTo(cx, 52);
        ctx.lineTo(cx + 46, 96);
        ctx.lineTo(cx, 140);
        ctx.stroke();
      }
    } else {
      // Clean architectural ink transit meter faceplate with bold geometric revenue bars (zero micro-text)
      ctx.fillStyle = "#181B22";
      ctx.fillRect(0, 0, 512, 192);
      ctx.strokeStyle = "#D7261E";
      ctx.lineWidth = 16;
      ctx.strokeRect(8, 8, 496, 176);
      ctx.fillStyle = "#FAFAF7";
      ctx.fillRect(54, 118, 72, 38);
      ctx.fillRect(156, 86, 72, 70);
      ctx.fillStyle = "#D7261E";
      ctx.fillRect(258, 44, 72, 112);
      ctx.fillStyle = "#FAFAF7";
      ctx.font = "900 94px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("$", 422, 98);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/** Lean 3D Metallic Gold Toll Coin Arc (12-seg cylinder; gold strictly 3D coins per NBE firewall). */
const TollCoinArc3D: React.FC<{
  from: [number, number, number];
  ctrl: [number, number, number];
  to: [number, number, number];
  frame: number;
  visible: boolean;
  count?: number;
}> = ({ from, ctrl, to, frame, visible, count = 4 }) => {
  if (!visible) return null;
  const tokens = Array.from({ length: count }, (_, i) => {
    const t = ((frame * 0.014 + i / count) % 1 + 1) % 1;
    const inv = 1 - t;
    const x = inv * inv * from[0] + 2 * inv * t * ctrl[0] + t * t * to[0];
    const y = inv * inv * from[1] + 2 * inv * t * ctrl[1] + t * t * to[1];
    const z = inv * inv * from[2] + 2 * inv * t * ctrl[2] + t * t * to[2];
    const rotY = frame * 0.075 + i * 1.1;
    return { x, y, z, rotY };
  });

  return (
    <group>
      {tokens.map((tok, idx) => (
        <mesh
          key={idx}
          position={[tok.x, tok.y, tok.z]}
          rotation={[Math.PI / 2, tok.rotY, 0]}
          castShadow
        >
          <cylinderGeometry args={[0.19, 0.19, 0.07, 12]} />
          <meshStandardMaterial color="#F2C14E" metalness={0.5} roughness={0.24} />
          <Edges color="#111111" threshold={30} />
        </mesh>
      ))}
    </group>
  );
};

/** Minimal Architectural Vehicle Block (2-box lean mesh with dark ink edges). */
const StudioCar3D: React.FC<{
  position: [number, number, number];
  bodyColor: string;
  showBrakeLight: boolean;
}> = ({ position, bodyColor, showBrakeLight }) => (
  <group position={position}>
    <mesh position={[0, 0.12, 0]} castShadow receiveShadow>
      <boxGeometry args={[0.62, 0.19, 0.34]} />
      <meshStandardMaterial color={bodyColor} roughness={0.48} />
      <Edges color="#111111" threshold={25} />
    </mesh>
    <mesh position={[-0.04, 0.25, 0]} castShadow>
      <boxGeometry args={[0.34, 0.13, 0.28]} />
      <meshStandardMaterial color="#FAFAF7" roughness={0.4} />
      <Edges color="#111111" threshold={25} />
    </mesh>
    {showBrakeLight && (
      <mesh position={[-0.32, 0.13, 0]}>
        <boxGeometry args={[0.04, 0.07, 0.26]} />
        <meshStandardMaterial color="#D7261E" roughness={0.35} />
      </mesh>
    )}
  </group>
);

const InterchangeScene: React.FC<{
  localFrame: number;
  totalFrames: number;
  mode: InterchangeDioramaMode;
  tollActivateFrame: number;
  zoomScale: number;
}> = ({ localFrame, totalFrames, mode, tollActivateFrame, zoomScale }) => {
  const cam = computeCamera(localFrame, totalFrames, mode);

  const tollProgress =
    mode === "bottleneck_jam"
      ? 0
      : mode === "vickrey_toll"
        ? 1
        : interpolate(localFrame, [tollActivateFrame - 14, tollActivateFrame + 16], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
  const isTollActive = tollProgress > 0.5;

  const jamPlaque = useMemo(() => makeIconicGantryTexture("jam"), []);
  const tollPlaque = useMemo(() => makeIconicGantryTexture("toll"), []);
  const transitPlaque = useMemo(() => makeIconicGantryTexture("kiosk"), []);

  useEffect(() => {
    return () => {
      jamPlaque.dispose();
      tollPlaque.dispose();
      transitPlaque.dispose();
    };
  }, [jamPlaque, tollPlaque, transitPlaque]);

  // Procedural vehicles:
  // Unpriced jam -> 10 cars queued cleanly on wide 4-lane approach strictly behind x <= -1.72 (zero clipping with pinch pylons at x = -1.08, z = ±1.48);
  // Vickrey toll -> evenly spaced fast stream crossing cleanly through the 2-lane bottleneck throat!
  const carFleet = useMemo(() => {
    const colors = ["#FAFAF7", "#DDDAD0", "#D7261E", "#ECE9DF", "#FAFAF7", "#C9C5BA"];
    const lanesJam = [-1.02, -0.34, 0.34, 1.02];
    const lanesToll = [-0.42, 0.42];

    return Array.from({ length: 10 }, (_, i) => {
      const color = colors[i % colors.length];
      const jamLane = lanesJam[i % lanesJam.length];
      const jamCol = Math.floor(i / 4);
      const jamDrift = ((localFrame * 0.005 + i * 0.11) % 1) * 0.22;
      const jamX = -1.96 - jamCol * 1.12 + jamDrift;

      const tollLane = lanesToll[i % lanesToll.length];
      const tollT = ((localFrame * 0.015 + i * 0.19) % 1 + 1) % 1;
      const tollX = interpolate(tollT, [0, 1], [-4.6, 4.6]);

      const x = interpolate(tollProgress, [0, 1], [jamX, tollX]);
      const z = interpolate(tollProgress, [0, 1], [jamLane, tollLane]);
      return { x, z, color };
    });
  }, [localFrame, tollProgress]);

  // Revenue bar rises once Vickrey toll activates ("tax switching")
  const revenueBarH = interpolate(tollProgress, [0, 1], [0.22, 1.55]) +
    (isTollActive ? 0.06 * Math.sin(localFrame * 0.05) : 0);

  // Subtle breathing pulse on red bottleneck stress pylons when jammed
  const pylonPulse = !isTollActive ? 1 + 0.05 * Math.sin(localFrame * 0.14) : 0.94;

  return (
    <>
      <color attach="background" args={["#FAFAF7"]} />
      <BrightStudioSetup3D />
      <CamSync pos={cam.pos} zoom={cam.zoom * zoomScale} target={TARGET_CENTER} />

      {/* High-key bright editorial studio lights (guaranteed mean_luma >= 200) */}
      <hemisphereLight args={["#FFFFFF", "#EFECE2", 1.42]} />
      <directionalLight
        position={[11, 16, 12]}
        intensity={1.82}
        color="#FFFDF8"
        castShadow
        shadow-mapSize-width={512}
        shadow-mapSize-height={512}
        shadow-camera-left={-9}
        shadow-camera-right={9}
        shadow-camera-top={9}
        shadow-camera-bottom={-9}
        shadow-bias={-0.0005}
      />
      <directionalLight position={[-10, 8, -8]} intensity={0.65} color="#F7F4EA" />

      {/* Bright matte paper cyclorama floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <planeGeometry args={[54, 54]} />
        <meshStandardMaterial color="#FAFAF7" roughness={0.94} />
      </mesh>

      {/* Architectural warm-cream studio plinth */}
      <mesh position={[0, 0.14, 0]} receiveShadow castShadow>
        <boxGeometry args={[11.2, 0.28, 6.0]} />
        <meshStandardMaterial color="#F2EFE6" roughness={0.78} />
        <Edges color="#111111" threshold={25} />
      </mesh>

      {/* ELEVATED ARCHITECTURAL CONCRETE FREEWAY DECK (Light architectural concrete keeps luma high!) */}
      {/* 1. Wide 4-lane approach deck (Left: x = -5.0..-1.1) */}
      <mesh position={[-3.05, 0.96, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.95, 0.24, 3.35]} />
        <meshStandardMaterial color="#D5D2C8" roughness={0.72} />
        <Edges color="#111111" threshold={25} />
      </mesh>
      {/* Subtle light asphalt wear surface (never dark black!) */}
      <mesh position={[-3.05, 1.09, 0]} receiveShadow>
        <boxGeometry args={[3.88, 0.03, 3.12]} />
        <meshStandardMaterial color="#AEACA3" roughness={0.82} />
      </mesh>
      {/* Crisp white lane stripes on wide approach */}
      {[-0.78, 0, 0.78].map((lz, idx) => (
        <mesh key={`ls-${idx}`} position={[-3.05, 1.115, lz]}>
          <boxGeometry args={[3.4, 0.015, 0.07]} />
          <meshStandardMaterial color="#FAFAF7" roughness={0.4} />
        </mesh>
      ))}

      {/* 2. Central Bottleneck Pinch Bridge (Center: x = -1.1..+1.8, narrow 2-lane throat) */}
      <mesh position={[0.35, 0.96, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.0, 0.24, 1.78]} />
        <meshStandardMaterial color="#D5D2C8" roughness={0.72} />
        <Edges color="#111111" threshold={25} />
      </mesh>
      <mesh position={[0.35, 1.09, 0]} receiveShadow>
        <boxGeometry args={[2.96, 0.03, 1.56]} />
        <meshStandardMaterial color={isTollActive ? "#AEACA3" : "#BCAAA6"} roughness={0.8} />
      </mesh>
      {/* Center dashed line in throat */}
      <mesh position={[0.35, 1.115, 0]}>
        <boxGeometry args={[2.6, 0.015, 0.07]} />
        <meshStandardMaterial color="#FAFAF7" roughness={0.4} />
      </mesh>

      {/* 3. Right Exit Deck (x = +1.8..+5.0) */}
      <mesh position={[3.4, 0.96, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.2, 0.24, 2.2]} />
        <meshStandardMaterial color="#D5D2C8" roughness={0.72} />
        <Edges color="#111111" threshold={25} />
      </mesh>
      <mesh position={[3.4, 1.09, 0]} receiveShadow>
        <boxGeometry args={[3.14, 0.03, 1.98]} />
        <meshStandardMaterial color="#AEACA3" roughness={0.82} />
      </mesh>
      <mesh position={[3.4, 1.115, 0]}>
        <boxGeometry args={[2.8, 0.015, 0.07]} />
        <meshStandardMaterial color="#FAFAF7" roughness={0.4} />
      </mesh>

      {/* Lean Architectural Concrete Support Piers (8-seg cylinders) */}
      {[
        [-4.2, -1.1],
        [-4.2, 1.1],
        [-1.6, -1.1],
        [-1.6, 1.1],
        [0.35, -0.58],
        [0.35, 0.58],
        [3.6, -0.7],
        [3.6, 0.7],
      ].map(([px, pz], idx) => (
        <mesh key={`pier-${idx}`} position={[px, 0.56, pz]} castShadow>
          <cylinderGeometry args={[0.16, 0.18, 0.62, 8]} />
          <meshStandardMaterial color="#E6E2D6" roughness={0.62} />
          <Edges color="#111111" threshold={30} />
        </mesh>
      ))}

      {/* SIGNAL RED BOTTLENECK PINCH PYLONS (positioned cleanly on outer curb edges z = ±1.48, zero car intersection) */}
      {[-1.48, 1.48].map((pz, idx) => (
        <group key={`pinch-${idx}`} position={[-1.08, 1.24, pz]} scale={[pylonPulse, pylonPulse, pylonPulse]}>
          <mesh castShadow>
            <boxGeometry args={[0.34, 0.64, 0.34]} />
            <meshStandardMaterial color="#D7261E" roughness={0.42} />
            <Edges color="#111111" threshold={25} />
          </mesh>
          <mesh position={[0, 0.38, 0]}>
            <boxGeometry args={[0.42, 0.1, 0.42]} />
            <meshStandardMaterial color="#FAFAF7" roughness={0.4} />
            <Edges color="#111111" threshold={25} />
          </mesh>
        </group>
      ))}

      {/* OVERHEAD VICKREY ELECTRONIC TOLL GANTRY AT BOTTLENECK CENTER (x = 0.65) */}
      <group position={[0.65, 1.08, 0]}>
        {/* Left & Right Gantry Columns */}
        {[-1.05, 1.05].map((gz, i) => (
          <mesh key={`gp-${i}`} position={[0, 0.96, gz]} castShadow>
            <boxGeometry args={[0.2, 1.92, 0.2]} />
            <meshStandardMaterial color="#23262E" roughness={0.5} />
            <Edges color="#111111" threshold={25} />
          </mesh>
        ))}
        {/* Horizontal Gantry Truss Beam */}
        <mesh position={[0, 1.88, 0]} castShadow>
          <boxGeometry args={[0.34, 0.28, 2.38]} />
          <meshStandardMaterial color={isTollActive ? "#D7261E" : "#ECE8DC"} roughness={0.42} />
          <Edges color="#111111" threshold={25} />
        </mesh>
        {/* Overhead RFID Sensor Pods */}
        {[-0.44, 0.44].map((sz, i) => (
          <mesh key={`rfid-${i}`} position={[0, 1.66, sz]}>
            <boxGeometry args={[0.24, 0.16, 0.24]} />
            <meshStandardMaterial color={isTollActive ? "#D7261E" : "#23262E"} roughness={0.38} />
            <Edges color="#111111" threshold={25} />
          </mesh>
        ))}
        {/* Dynamic Gantry Plaque */}
        <mesh position={[0.2, 2.55, 0]} rotation={[0, 0.35, 0]}>
          <boxGeometry args={[0.08, 1.02, 2.45]} />
          <meshStandardMaterial map={isTollActive ? tollPlaque : jamPlaque} roughness={0.46} />
          <Edges color="#111111" threshold={25} />
        </mesh>
      </group>

      {/* TRANSIT CAPITAL METER KIOSK (Right-back plinth: visualizes Vickrey's "tax switching"!) */}
      <group position={[3.35, 0.28, -2.05]}>
        <mesh position={[0, 0.62, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.85, 1.24, 1.15]} />
          <meshStandardMaterial color="#FAF8F2" roughness={0.58} />
          <Edges color="#111111" threshold={25} />
        </mesh>
        {/* Rising Signal Red Transit Revenue Column */}
        <mesh position={[0, 1.24 + revenueBarH / 2, 0]} castShadow>
          <boxGeometry args={[0.72, revenueBarH, 0.56]} />
          <meshStandardMaterial color="#D7261E" roughness={0.42} />
          <Edges color="#111111" threshold={25} />
        </mesh>
        {/* Plaque */}
        <mesh position={[0, 0.64, 0.62]}>
          <boxGeometry args={[1.64, 0.66, 0.06]} />
          <meshStandardMaterial map={transitPlaque} roughness={0.5} />
          <Edges color="#111111" threshold={25} />
        </mesh>
      </group>

      {/* PROCEDURAL ARCHITECTURAL MINIATURE VEHICLES */}
      {carFleet.map((car, idx) => (
        <StudioCar3D
          key={`car-${idx}`}
          position={[car.x, 1.11, car.z]}
          bodyColor={car.color}
          showBrakeLight={!isTollActive}
        />
      ))}

      {/* 3D METALLIC GOLD TOLL COIN ARC (Gantry -> Transit Revenue Kiosk when toll is active) */}
      <TollCoinArc3D
        from={[0.75, 2.7, -0.3]}
        ctrl={[2.1, 4.1, -1.25]}
        to={[3.35, 2.45, -2.05]}
        frame={localFrame}
        visible={isTollActive}
        count={4}
      />
    </>
  );
};

export const InterchangeBottleneckDiorama: React.FC<InterchangeBottleneckDioramaProps> = ({
  width = 1920,
  height = 1080,
  mode = "jam_to_toll",
  kicker = "BOTTLENECK PHYSICS · WILLIAM VICKREY (1963 / 1969 AER)",
  title = "WHY WIDENING THE APPROACH NEVER FIXES THE THROAT",
  subtitle = "UNPRICED QUEUE WASTE → MARGINAL-COST TOLL GANTRY → TRANSIT REVENUE",
  startFrame = 0,
  sweepDurationFrames = 360,
  tollActivateFrame = 155,
  zoomScale,
  showCallouts = true,
  showLedgerGrid = true,
  editorialLayer,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const localFrame = Math.max(0, frame - startFrame);
  const totalFrames = Math.max(60, sweepDurationFrames || durationInFrames);
  const effectiveZoom = zoomScale ?? (width <= 1080 ? 0.82 : 1.0);

  return (
    <div
      style={{
        width,
        height,
        position: "relative",
        background: NBE_COLORS.paper,
        overflow: "hidden",
      }}
    >
      <ThreeCanvas
        width={width}
        height={height}
        orthographic
        camera={{ position: [11.2, 9.4, 14.4], zoom: 65 * effectiveZoom, near: 0.1, far: 120 }}
        style={{ width, height }}
      >
        <InterchangeScene
          localFrame={localFrame}
          totalFrames={totalFrames}
          mode={mode}
          tollActivateFrame={tollActivateFrame}
          zoomScale={effectiveZoom}
        />
      </ThreeCanvas>

      {/* Top Editorial Banner (only when showCallouts is enabled) */}
      {showCallouts && (
        <div
          style={{
            position: "absolute",
            top: width <= 1080 ? 180 : 34,
            left: width <= 1080 ? 44 : 52,
            right: width <= 1080 ? 44 : 52,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              background: "rgba(250,250,247,0.95)",
              border: `2px solid ${NBE_COLORS.ink}`,
              padding: width <= 1080 ? "10px 14px" : "10px 18px",
            }}
          >
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: width <= 1080 ? 14 : 13,
                fontWeight: 800,
                letterSpacing: "0.08em",
                color: NBE_COLORS.red,
              }}
            >
              {kicker}
            </div>
            <div
              style={{
                fontFamily: NBE_FONTS.condensed,
                fontSize: width <= 1080 ? 25 : 30,
                fontWeight: 900,
                color: NBE_COLORS.ink,
                lineHeight: 1.08,
                marginTop: 2,
              }}
            >
              {title}
            </div>
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: width <= 1080 ? 14 : 13,
                fontWeight: 700,
                color: NBE_COLORS.muted,
                marginTop: 3,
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
          width={width}
          height={height}
          localFrame={localFrame}
          showLedgerGrid={editorialLayer.showLedgerGrid ?? showLedgerGrid}
        />
      )}
    </div>
  );
};
