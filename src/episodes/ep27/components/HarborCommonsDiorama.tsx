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

export type HarborCommonsMode = "perimeter_yield" | "open_vs_defended";

export interface HarborCommonsDioramaProps {
  width?: number;
  height?: number;
  mode?: HarborCommonsMode;
  title?: string;
  subtitle?: string;
  startFrame?: number;
  sweepDurationFrames?: number;
  zoomScale?: number;
  showCallouts?: boolean;
  showLedgerGrid?: boolean;
  editorialLayer?: Omit<DioramaEditorialLayerProps, "width" | "height" | "localFrame">;
}

const TARGET_CENTER: [number, number, number] = [0.0, 1.05, 0.0];
const GROUP_OFFSET: [number, number, number] = [0, -0.35, 0];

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

function computeCamera(localFrame: number, totalFrames: number, mode: HarborCommonsMode) {
  const t = Math.max(0, Math.min(1, localFrame / Math.max(1, totalFrames)));
  const s1 = Easing.out(Easing.cubic)(Math.min(1, t / 0.34));
  const s2 = Easing.inOut(Easing.sin)(Math.max(0, Math.min(1, (t - 0.34) / 0.36)));
  const s3 = Easing.inOut(Easing.cubic)(Math.max(0, (t - 0.7) / 0.3));
  if (mode === "open_vs_defended") {
    return {
      pos: [
        interpolate(s1, [0, 1], [13.2, 10.6]) + interpolate(s2, [0, 1], [0, -1.8]) + interpolate(s3, [0, 1], [0, 1.1]),
        interpolate(s1, [0, 1], [9.4, 8.2]) + interpolate(s2, [0, 1], [0, -0.4]) + interpolate(s3, [0, 1], [0, 0.3]),
        interpolate(s1, [0, 1], [15.4, 13.4]) + interpolate(s2, [0, 1], [0, -0.9]) + interpolate(s3, [0, 1], [0, 0.7]),
      ] as [number, number, number],
      zoom: interpolate(s1, [0, 1], [60, 67]) + interpolate(s2, [0, 1], [0, 4.0]) + interpolate(s3, [0, 1], [0, -1.8]),
    };
  }
  return {
    pos: [
      interpolate(s1, [0, 1], [13.8, 11.2]) + interpolate(s2, [0, 1], [0, -2.0]) + interpolate(s3, [0, 1], [0, 1.0]),
      interpolate(s1, [0, 1], [9.6, 8.3]) + interpolate(s2, [0, 1], [0, -0.45]) + interpolate(s3, [0, 1], [0, 0.3]),
      interpolate(s1, [0, 1], [16.0, 13.8]) + interpolate(s2, [0, 1], [0, -1.1]) + interpolate(s3, [0, 1], [0, 0.65]),
    ] as [number, number, number],
    zoom: interpolate(s1, [0, 1], [59, 66]) + interpolate(s2, [0, 1], [0, 4.2]) + interpolate(s3, [0, 1], [0, -1.5]),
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
    ctx.fillText(topText, 256, 66, 456);
    const mainPx = mainText.length >= 11 ? 56 : 74;
    ctx.font = `900 ${mainPx}px sans-serif`;
    ctx.fillText(mainText, 256, 166, 456);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/** 3D Studio Gold coin yield arc strictly cleared above wharf & plaques. */
const YieldCoinArc: React.FC<{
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
          <cylinderGeometry args={[0.22, 0.22, 0.075, 18]} />
          <meshStandardMaterial
            color="#F5B800"
            emissive="#A67400"
            emissiveIntensity={0.42}
            roughness={0.3}
            metalness={0.35}
          />
        </mesh>
      );
    })}
  </group>
);

/** Wooden lobster trap model with slatted cage, ballast, and bobbing haul motion. */
const LobsterTrap3D: React.FC<{
  position: [number, number, number];
  rotationY?: number;
  color: string;
  frame: number;
  phaseOffset: number;
  haulAmp: number;
}> = ({ position, rotationY = 0, color, frame, phaseOffset, haulAmp }) => {
  const lift = Math.max(0, Math.sin(frame * 0.065 + phaseOffset)) * haulAmp;
  const tilt = Math.sin(frame * 0.05 + phaseOffset) * 0.06;
  return (
    <group position={[position[0], position[1] + lift, position[2]]} rotation={[tilt, rotationY, 0]}>
      {/* Main cedar cage */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[1.05, 0.56, 0.68]} />
        <meshStandardMaterial color={color} roughness={0.72} metalness={0.05} />
        <Edges color="#22201E" threshold={15} />
      </mesh>
      {/* Top slat rail */}
      <mesh position={[0, 0.31, 0]} castShadow>
        <boxGeometry args={[0.98, 0.08, 0.56]} />
        <meshStandardMaterial color="#E8E4DA" roughness={0.65} />
        <Edges color="#22201E" threshold={15} />
      </mesh>
      {/* Vertical tether rope up to surface buoy */}
      <mesh position={[0, 0.95 - lift * 0.4, 0]}>
        <cylinderGeometry args={[0.025, 0.025, 1.35, 8]} />
        <meshStandardMaterial color="#F2EFE7" roughness={0.85} />
      </mesh>
    </group>
  );
};

/** Signal-red painted Maine harbor boundary buoy rocking on subtle swell. */
const BoundaryBuoy3D: React.FC<{ z: number; frame: number; idx: number }> = ({ z, frame, idx }) => {
  const bob = Math.sin(frame * 0.09 + idx * 1.15) * 0.09;
  const sway = Math.cos(frame * 0.075 + idx * 0.9) * 0.11;
  return (
    <group position={[0, 0.68 + bob, z]} rotation={[sway, 0, sway * 0.8]}>
      {/* White buoy lower body */}
      <mesh castShadow>
        <cylinderGeometry args={[0.16, 0.11, 0.56, 14]} />
        <meshStandardMaterial color="#FAFAF7" roughness={0.55} />
        <Edges color="#22201E" threshold={25} />
      </mesh>
      {/* Signal Red stripe band */}
      <mesh position={[0, 0.05, 0]} castShadow>
        <cylinderGeometry args={[0.168, 0.168, 0.18, 14]} />
        <meshStandardMaterial color="#D7261E" roughness={0.45} />
      </mesh>
      {/* Cedar spindle stick */}
      <mesh position={[0, 0.46, 0]} castShadow>
        <cylinderGeometry args={[0.032, 0.038, 0.44, 10]} />
        <meshStandardMaterial color="#B58E63" roughness={0.75} />
      </mesh>
    </group>
  );
};

const HarborSceneContent: React.FC<{ localFrame: number; totalFrames: number; mode: HarborCommonsMode }> = ({
  localFrame,
  totalFrames,
  mode,
}) => {
  const cam = computeCamera(localFrame, totalFrames, mode);

  const defendedPlaque = useMemo(
    () => makePlaqueTexture("ISLAND PERIMETER", "+40% INCOME", "#FAFAF7", "#111111", "#D7261E"),
    []
  );
  const openPlaque = useMemo(
    () => makePlaqueTexture("OPEN-ACCESS FRINGE", "DEPLETED", "#1A1D24", "#FAFAF7", "#D7261E"),
    []
  );
  const boundaryPlaque = useMemo(
    () => makePlaqueTexture("INFORMAL BUOY LINE", "400–800 CAP", "#D7261E", "#FAFAF7", "#FAFAF7"),
    []
  );

  useEffect(() => {
    return () => {
      defendedPlaque.dispose();
      openPlaque.dispose();
      boundaryPlaque.dispose();
    };
  }, [defendedPlaque, openPlaque, boundaryPlaque]);

  const pulseScale = 1 + Math.sin(localFrame * 0.08) * 0.03;

  return (
    <>
      <color attach="background" args={["#F3F1EA"]} />
      <SceneRendererSetup3D exposure={1.24} envIntensity={0.94} />
      <CamSync pos={cam.pos} zoom={cam.zoom} target={TARGET_CENTER} />

      <ambientLight intensity={0.92} color="#FFFDF7" />
      <directionalLight
        position={[11, 16, 10]}
        intensity={1.55}
        color="#FFF9EE"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-left={-9}
        shadow-camera-right={9}
        shadow-camera-top={9}
        shadow-camera-bottom={-9}
      />
      <directionalLight position={[-10, 8, -8]} intensity={0.55} color="#F5F3EC" />

      <group position={GROUP_OFFSET}>
        {/* Archival Alabaster Tabletop Base Plinth (zero cyanotype blue!) */}
        <mesh position={[0, -0.25, 0]} receiveShadow>
          <boxGeometry args={[12.8, 0.5, 8.6]} />
          <meshStandardMaterial color="#EAE7DE" roughness={0.82} metalness={0.02} />
          <Edges color="#B8B3A7" threshold={15} />
        </mesh>

        {/* Left Zone: Defended Harbor Floor (warm archival parchment tint) */}
        <mesh position={[-3.1, 0.03, 0]} receiveShadow>
          <boxGeometry args={[6.1, 0.06, 8.1]} />
          <meshStandardMaterial color="#F6F4ED" roughness={0.78} />
          <Edges color="#D1CCC0" threshold={15} />
        </mesh>

        {/* Right Zone: Open-Access Outer Floor (cool light sandstone-grey) */}
        <mesh position={[3.15, 0.03, 0]} receiveShadow>
          <boxGeometry args={[6.0, 0.06, 8.1]} />
          <meshStandardMaterial color="#DFDDD5" roughness={0.84} />
          <Edges color="#B8B5AC" threshold={15} />
        </mesh>

        {/* Sculpted Rocky Island Headland + Cedar Wharf (Left Back) */}
        <group position={[-4.55, 0.48, -2.2]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[2.5, 0.9, 2.7]} />
            <meshStandardMaterial color="#DCD8CC" roughness={0.86} />
            <Edges color="#22201E" threshold={15} />
          </mesh>
          {/* Red-roofed Maine Wharf Shed */}
          <mesh position={[-0.2, 0.85, -0.15]} castShadow>
            <boxGeometry args={[1.45, 0.85, 1.35]} />
            <meshStandardMaterial color="#FAFAF7" roughness={0.68} />
            <Edges color="#22201E" threshold={15} />
          </mesh>
          <mesh position={[-0.2, 1.48, -0.15]} rotation={[0, Math.PI / 4, 0]} castShadow>
            <coneGeometry args={[1.18, 0.55, 4]} />
            <meshStandardMaterial color="#D7261E" roughness={0.55} />
            <Edges color="#22201E" threshold={18} />
          </mesh>
          {/* Cedar Wharf Pier projecting forward */}
          <mesh position={[0.45, 0.14, 2.05]} castShadow receiveShadow>
            <boxGeometry args={[1.15, 0.18, 1.75]} />
            <meshStandardMaterial color="#B98B5A" roughness={0.78} />
            <Edges color="#22201E" threshold={15} />
          </mesh>
          {/* Wharf Gold Coin Yield Stack (3D gold strictly) */}
          {[0, 1, 2, 3, 4, 5].map((s) => (
            <mesh key={s} position={[0.45, 0.3 + s * 0.11, 2.35]} castShadow>
              <cylinderGeometry args={[0.34, 0.34, 0.09, 20]} />
              <meshStandardMaterial
                color="#F5B800"
                emissive="#A67400"
                emissiveIntensity={0.38}
                roughness={0.3}
                metalness={0.35}
              />
            </mesh>
          ))}
        </group>

        {/* Left Zone: 3 Disciplined Cedar Traps with Rhythmic Hauls */}
        <LobsterTrap3D position={[-2.1, 0.42, -1.35]} rotationY={0.22} color="#C39463" frame={localFrame} phaseOffset={0} haulAmp={0.55} />
        <LobsterTrap3D position={[-2.5, 0.42, 1.05]} rotationY={-0.18} color="#C39463" frame={localFrame} phaseOffset={2.1} haulAmp={0.62} />
        <LobsterTrap3D position={[-4.2, 0.42, 2.35]} rotationY={0.35} color="#C39463" frame={localFrame} phaseOffset={4.2} haulAmp={0.5} />

        {/* Gleaming 3D Gold Coin Arcs from Defended Traps -> Wharf Coin Stack (cleared high Y!) */}
        <YieldCoinArc
          from={[-2.1, 1.35, -1.35]}
          ctrl={[-3.15, 4.18, -0.55]}
          to={[-4.1, 1.45, 0.15]}
          frame={localFrame}
          count={6}
          speed={0.015}
        />
        <YieldCoinArc
          from={[-2.5, 1.35, 1.05]}
          ctrl={[-3.3, 3.98, 0.65]}
          to={[-4.1, 1.45, 0.15]}
          frame={localFrame + 18}
          count={5}
          speed={0.014}
        />

        {/* Center Signal Red Floating Buoy Boundary Line */}
        <mesh position={[0, 0.56, 0]}>
          <boxGeometry args={[0.09, 0.09, 7.6]} />
          <meshStandardMaterial color="#D7261E" roughness={0.45} />
        </mesh>
        {[-3.1, -1.55, 0, 1.55, 3.1].map((zPos, i) => (
          <BoundaryBuoy3D key={i} z={zPos} frame={localFrame} idx={i} />
        ))}

        {/* Right Zone: 5 Crowded Open-Access Traps (Sluggish Low Haul, Zero Coins) */}
        <LobsterTrap3D position={[2.0, 0.38, -2.1]} rotationY={-0.4} color="#575D66" frame={localFrame} phaseOffset={0.5} haulAmp={0.12} />
        <LobsterTrap3D position={[3.6, 0.38, -1.4]} rotationY={0.5} color="#4A5058" frame={localFrame} phaseOffset={1.6} haulAmp={0.1} />
        <LobsterTrap3D position={[2.3, 0.38, 0.15]} rotationY={0.12} color="#575D66" frame={localFrame} phaseOffset={2.8} haulAmp={0.12} />
        <LobsterTrap3D position={[3.9, 0.38, 0.95]} rotationY={-0.3} color="#4A5058" frame={localFrame} phaseOffset={3.9} haulAmp={0.11} />
        <LobsterTrap3D position={[2.7, 0.38, 2.35]} rotationY={0.28} color="#575D66" frame={localFrame} phaseOffset={5.1} haulAmp={0.1} />

        {/* Architectural Plaques */}
        <mesh position={[-3.3, 0.72, 3.55]} rotation={[-0.36, 0.15, 0]} castShadow>
          <boxGeometry args={[2.55, 1.15, 0.1]} />
          <meshStandardMaterial map={defendedPlaque} roughness={0.55} />
        </mesh>
        <mesh position={[3.25, 0.72, 3.55]} rotation={[-0.36, -0.12, 0]} castShadow>
          <boxGeometry args={[2.55, 1.15, 0.1]} />
          <meshStandardMaterial map={openPlaque} roughness={0.55} />
        </mesh>
        <mesh position={[0.0, 2.15, -3.35]} scale={[pulseScale, pulseScale, 1]} castShadow>
          <boxGeometry args={[2.4, 1.05, 0.1]} />
          <meshStandardMaterial map={boundaryPlaque} roughness={0.48} />
        </mesh>
      </group>
    </>
  );
};

export const HarborCommonsDiorama: React.FC<HarborCommonsDioramaProps> = ({
  width = 1920,
  height = 1080,
  mode = "perimeter_yield",
  title = "PERIMETER COMMONS VS. OPEN ACCESS",
  subtitle = "ISLAND TRAP CAPS (400–800) · +40% INCOME · 2× PRODUCTIVITY",
  startFrame = 0,
  sweepDurationFrames = 360,
  zoomScale = 1,
  showCallouts = true,
  showLedgerGrid = true,
  editorialLayer,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const localFrame = Math.max(0, frame - startFrame);
  const totalFrames = Math.max(120, sweepDurationFrames || durationInFrames);

  return (
    <div
      style={{
        width,
        height,
        position: "relative",
        overflow: "hidden",
        background: "#F3F1EA",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${zoomScale})`,
          transformOrigin: "50% 50%",
        }}
      >
        <ThreeCanvas
          width={width}
          height={height}
          orthographic
          shadows
          camera={{ position: [13.8, 9.6, 16.0], zoom: 59, near: 0.1, far: 140 }}
        >
          <HarborSceneContent localFrame={localFrame} totalFrames={totalFrames} mode={mode} />
        </ThreeCanvas>
      </div>

      {/* Archival Corner Header Pill */}
      {showCallouts && (
        <div
          style={{
            position: "absolute",
            top: 42,
            left: 56,
            background: "rgba(250,250,247,0.95)",
            border: `2px solid ${NBE_COLORS.ink}`,
            boxShadow: "6px 6px 0px rgba(17,17,17,0.12)",
            padding: "10px 18px",
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: 13,
              fontWeight: 800,
              letterSpacing: "0.08em",
              color: NBE_COLORS.red,
            }}
          >
            3D ECONOMIC MODEL · OSTROM COMMONS
          </div>
          <div
            style={{
              fontFamily: NBE_FONTS.serif,
              fontSize: 26,
              fontWeight: 900,
              color: NBE_COLORS.ink,
              marginTop: 2,
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: 13,
              fontWeight: 700,
              color: NBE_COLORS.muted,
              marginTop: 2,
            }}
          >
            {subtitle}
          </div>
        </div>
      )}

      {/* Reusable DioramaEditorialLayer (timed Caveat notes, roughjs markers, mini-chart, stamp) */}
      <DioramaEditorialLayer
        width={width}
        height={height}
        localFrame={localFrame}
        showLedgerGrid={showLedgerGrid}
        {...editorialLayer}
      />
    </div>
  );
};
