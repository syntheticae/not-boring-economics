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

export type DoughDioramaMode = "commissary_loop" | "rebate_flywheel";

export interface DoughCommissaryDioramaProps {
  width?: number;
  height?: number;
  mode?: DoughDioramaMode;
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

function computeCamera(localFrame: number, totalFrames: number, mode: DoughDioramaMode) {
  const t = Math.max(0, Math.min(1, localFrame / Math.max(1, totalFrames)));
  const s1 = Easing.out(Easing.cubic)(Math.min(1, t / 0.35));
  const s2 = Easing.inOut(Easing.sin)(Math.max(0, Math.min(1, (t - 0.35) / 0.35)));
  const s3 = Easing.inOut(Easing.cubic)(Math.max(0, (t - 0.7) / 0.3));
  if (mode === "rebate_flywheel") {
    return {
      pos: [
        interpolate(s1, [0, 1], [10.8, 8.2]) + interpolate(s2, [0, 1], [0, -1.8]) + interpolate(s3, [0, 1], [0, 0.9]),
        interpolate(s1, [0, 1], [9.2, 8.0]) + interpolate(s2, [0, 1], [0, -0.3]) + interpolate(s3, [0, 1], [0, 0.25]),
        interpolate(s1, [0, 1], [14.4, 12.2]) + interpolate(s2, [0, 1], [0, -0.6]) + interpolate(s3, [0, 1], [0, 0.55]),
      ] as [number, number, number],
      zoom: interpolate(s1, [0, 1], [58, 65]) + interpolate(s2, [0, 1], [0, 3.2]) + interpolate(s3, [0, 1], [0, -1.2]),
    };
  }
  return {
    pos: [
      interpolate(s1, [0, 1], [12.0, 9.4]) + interpolate(s2, [0, 1], [0, -2.0]) + interpolate(s3, [0, 1], [0, 0.9]),
      interpolate(s1, [0, 1], [9.6, 8.4]) + interpolate(s2, [0, 1], [0, -0.35]) + interpolate(s3, [0, 1], [0, 0.25]),
      interpolate(s1, [0, 1], [15.0, 12.8]) + interpolate(s2, [0, 1], [0, -0.7]) + interpolate(s3, [0, 1], [0, 0.6]),
    ] as [number, number, number],
    zoom: interpolate(s1, [0, 1], [55, 62]) + interpolate(s2, [0, 1], [0, 3.5]) + interpolate(s3, [0, 1], [0, -1.1]),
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

/** Miniature studio freight truck with Signal Red accent stripe (zero brand logos). */
const StudioDeliveryTruck: React.FC<{ position: [number, number, number]; rotationY?: number }> = ({
  position,
  rotationY = 0,
}) => (
  <group position={position} rotation={[0, rotationY, 0]}>
    {/* Refrigerated White Dough Trailer */}
    <mesh position={[-0.22, 0.56, 0]} castShadow receiveShadow>
      <boxGeometry args={[1.42, 0.72, 0.68]} />
      <meshStandardMaterial color="#FAFAF7" roughness={0.38} metalness={0.08} />
      <Edges color="#111111" threshold={18} />
    </mesh>
    {/* Signal Red Side Stripe */}
    <mesh position={[-0.22, 0.58, 0.345]}>
      <boxGeometry args={[1.36, 0.14, 0.02]} />
      <meshStandardMaterial color="#D7261E" roughness={0.42} />
    </mesh>
    <mesh position={[-0.22, 0.58, -0.345]}>
      <boxGeometry args={[1.36, 0.14, 0.02]} />
      <meshStandardMaterial color="#D7261E" roughness={0.42} />
    </mesh>
    {/* Cab */}
    <mesh position={[0.72, 0.48, 0]} castShadow>
      <boxGeometry args={[0.48, 0.56, 0.62]} />
      <meshStandardMaterial color="#E6E2D8" roughness={0.4} />
      <Edges color="#111111" threshold={18} />
    </mesh>
    {/* Cab Windshield */}
    <mesh position={[0.965, 0.58, 0]}>
      <boxGeometry args={[0.02, 0.22, 0.52]} />
      <meshStandardMaterial color="#252A34" roughness={0.2} metalness={0.35} />
    </mesh>
    {/* Wheels */}
    {[-0.65, -0.35, 0.68].map((wx, idx) =>
      [-0.34, 0.34].map((wz, j) => (
        <mesh key={`${idx}-${j}`} position={[wx, 0.18, wz]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.16, 0.16, 0.1, 14]} />
          <meshStandardMaterial color="#1D2028" roughness={0.65} />
        </mesh>
      ))
    )}
  </group>
);

/** Miniature Franchised Corner Pizzeria Box Storefront. */
const FranchiseStorefront: React.FC<{ position: [number, number, number] }> = ({ position }) => (
  <group position={position}>
    {/* Compact Store Box */}
    <mesh position={[0, 0.78, 0]} castShadow receiveShadow>
      <boxGeometry args={[1.95, 1.56, 1.65]} />
      <meshStandardMaterial color="#F6F3EB" roughness={0.5} />
      <Edges color="#111111" threshold={18} />
    </mesh>
    {/* Signal Red Awning Canopy */}
    <mesh position={[0, 1.12, 0.98]} rotation={[0.25, 0, 0]} castShadow>
      <boxGeometry args={[1.76, 0.14, 0.52]} />
      <meshStandardMaterial color="#D7261E" roughness={0.42} />
      <Edges color="#111111" threshold={18} />
    </mesh>
    {/* Front Glass Door & Counter Window */}
    <mesh position={[0, 0.56, 0.835]}>
      <boxGeometry args={[1.38, 0.82, 0.04]} />
      <meshStandardMaterial color="#2A303C" roughness={0.22} metalness={0.25} />
    </mesh>
    {/* Rooftop Oven Exhaust Stack */}
    <mesh position={[-0.42, 1.72, -0.25]} castShadow>
      <cylinderGeometry args={[0.2, 0.24, 0.36, 16]} />
      <meshStandardMaterial color="#D5D8DC" roughness={0.35} metalness={0.3} />
      <Edges color="#111111" threshold={18} />
    </mesh>
  </group>
);

/** Stacked 3D Gold Royalty Coins (strictly 3D coins). */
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

/** High-clearance arcing 3D gold coins flowing well above roofs (no roof graze!). */
const CoinFlowArc: React.FC<{
  from: [number, number, number];
  ctrl: [number, number, number];
  to: [number, number, number];
  frame: number;
  count?: number;
  speed?: number;
  color?: string;
  emissive?: string;
}> = ({ from, ctrl, to, frame, count = 6, speed = 0.014, color = "#F5B800", emissive = "#A67400" }) => (
  <group>
    {Array.from({ length: count }).map((_, i) => {
      const rawT = (frame * speed + i / count) % 1;
      const omt = 1 - rawT;
      const x = omt * omt * from[0] + 2 * omt * rawT * ctrl[0] + rawT * rawT * to[0];
      const y = omt * omt * from[1] + 2 * omt * rawT * ctrl[1] + rawT * rawT * to[1];
      const z = omt * omt * from[2] + 2 * omt * rawT * ctrl[2] + rawT * rawT * to[2];
      const rotY = frame * 0.14 + i * 1.05;
      return (
        <mesh key={i} position={[x, y, z]} rotation={[Math.PI / 2, rotY, 0.16]} castShadow>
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

const CommissaryStageScene: React.FC<{ localFrame: number; totalFrames: number; mode: DoughDioramaMode; zoomScale: number }> = ({
  localFrame,
  totalFrames,
  mode,
  zoomScale,
}) => {
  const cam = computeCamera(localFrame, totalFrames, mode);

  const commissaryPlaque = useMemo(
    () => makePlaqueTexture("SUPPLY CHAIN", "30 CENTERS", "#FAFAF7", "#111111", "#111111"),
    []
  );
  const royaltyPlaque = useMemo(
    () => makePlaqueTexture("98.8% FRANCHISED", "5.5% ROYALTY", "#D7261E", "#FFFFFF", "#111111"),
    []
  );
  useEffect(() => {
    return () => {
      commissaryPlaque.dispose();
      royaltyPlaque.dispose();
    };
  }, [commissaryPlaque, royaltyPlaque]);

  // Continuous delivery truck positions moving from Commissary (x=-1.4) to Stores (x=+2.1)
  const truck1T = (localFrame * 0.0065) % 1;
  const truck2T = (localFrame * 0.0065 + 0.5) % 1;
  const truck1X = interpolate(truck1T, [0, 1], [-1.35, 1.95]);
  const truck2X = interpolate(truck2T, [0, 1], [-1.35, 1.95]);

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

      {/* Bright Editorial Floor Base */}
      <mesh position={[0, -0.08, 0]} receiveShadow>
        <boxGeometry args={[16, 0.16, 11]} />
        <meshStandardMaterial color="#F5F2EA" roughness={0.85} />
      </mesh>

      {/* Logistics Highway Strip (Charcoal Ink with Cream Center Dash) */}
      <mesh position={[0.25, 0.02, 0.1]} receiveShadow>
        <boxGeometry args={[5.8, 0.04, 2.3]} />
        <meshStandardMaterial color="#3A3F4A" roughness={0.82} />
      </mesh>
      {[-1.8, -0.6, 0.6, 1.8].map((dx, i) => (
        <mesh key={i} position={[dx, 0.045, 0.1]}>
          <boxGeometry args={[0.62, 0.01, 0.09]} />
          <meshStandardMaterial color="#FAFAF7" roughness={0.6} />
        </mesh>
      ))}

      {/* LEFT: Regional Dough Commissary Hub + Twin Flour Silos + Moving Dough Trays */}
      <group position={[-4.0, 0, -0.1]}>
        {/* Main Commissary Building */}
        <mesh position={[0, 1.18, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.1, 2.36, 3.2]} />
          <meshStandardMaterial color="#F7F5EE" roughness={0.44} />
          <Edges color="#111111" threshold={18} />
        </mesh>
        {/* Signal Red Roof Fascia Band */}
        <mesh position={[0, 2.34, 0]} castShadow>
          <boxGeometry args={[3.22, 0.24, 3.32]} />
          <meshStandardMaterial color="#D7261E" roughness={0.4} />
          <Edges color="#111111" threshold={18} />
        </mesh>
        {/* Twin Brushed-Steel Flour Silos */}
        {[-0.65, 0.45].map((sz, idx) => (
          <group key={idx} position={[-1.95, 0, sz]}>
            <mesh position={[0, 1.55, 0]} castShadow>
              <cylinderGeometry args={[0.48, 0.48, 3.1, 20]} />
              <meshStandardMaterial color="#DDE0E3" roughness={0.32} metalness={0.35} />
              <Edges color="#111111" threshold={20} />
            </mesh>
            <mesh position={[0, 3.22, 0]} castShadow>
              <coneGeometry args={[0.5, 0.36, 20]} />
              <meshStandardMaterial color="#D7261E" roughness={0.4} />
            </mesh>
          </group>
        ))}
        {/* Loading Dock Conveyor Apron w/ Moving White Raw Dough Balls in Trays */}
        <mesh position={[1.95, 0.22, 0.0]} castShadow receiveShadow>
          <boxGeometry args={[0.95, 0.44, 1.6]} />
          <meshStandardMaterial color="#D6D3CB" roughness={0.55} />
          <Edges color="#111111" threshold={18} />
        </mesh>
        {[0, 1, 2].map((i) => {
          const ct = (localFrame * 0.015 + i / 3) % 1;
          const bx = interpolate(ct, [0, 1], [1.55, 2.3]);
          return (
            <group key={i} position={[bx, 0.5, -0.35 + i * 0.35]}>
              <mesh castShadow>
                <boxGeometry args={[0.32, 0.07, 0.28]} />
                <meshStandardMaterial color="#C8CDD2" roughness={0.35} metalness={0.35} />
              </mesh>
              <mesh position={[0, 0.11, 0]} castShadow>
                <sphereGeometry args={[0.12, 14, 12]} />
                <meshStandardMaterial color="#FFFDF7" roughness={0.72} />
              </mesh>
            </group>
          );
        })}
        {/* Commissary Plaque (Raised cleanly above roof fascia) */}
        <mesh position={[0, 3.25, 0]} rotation={[0, 0.32, 0]}>
          <boxGeometry args={[2.1, 1.05, 0.08]} />
          <meshStandardMaterial map={commissaryPlaque} roughness={0.4} />
          <Edges color="#111111" threshold={18} />
        </mesh>
      </group>

      {/* CENTER: Two Refrigerated Studio Delivery Trucks */}
      <StudioDeliveryTruck position={[truck1X, 0.04, -0.45]} />
      <StudioDeliveryTruck position={[truck2X, 0.04, 0.65]} />

      {/* RIGHT: Two Franchised Corner Storefronts + Tall 3D Gold Royalty Coin Stack */}
      <FranchiseStorefront position={[3.8, 0, -1.05]} />
      <FranchiseStorefront position={[3.8, 0, 1.25]} />
      <GoldCoinStack position={[5.35, 0.02, 0.1]} count={8} frame={localFrame} phase={0.4} />
      <GoldCoinStack position={[-2.15, 0.02, 1.95]} count={4} frame={localFrame} phase={1.8} />

      {/* Royalty Plaque above Franchise Cluster */}
      <mesh position={[3.9, 2.75, 0.1]} rotation={[0, -0.22, 0]}>
        <boxGeometry args={[2.15, 1.06, 0.08]} />
        <meshStandardMaterial map={royaltyPlaque} roughness={0.4} />
        <Edges color="#111111" threshold={18} />
      </mesh>

      {/* HIGH-CLEARANCE 3D GOLD COIN ARC (Wholesale + 5.5% Royalty Flow -> Commissary/HQ) */}
      <CoinFlowArc
        from={[3.6, 2.58, -0.2]}
        ctrl={[0.0, 5.05, -0.9]}
        to={[-3.3, 3.08, -0.2]}
        frame={localFrame}
        count={7}
        speed={0.015}
      />

      {/* FRONT REBATE ARC (50% Pre-Tax Rebate Return -> Franchisees, Signal Red Discs) */}
      <CoinFlowArc
        from={[-2.5, 1.25, 1.6]}
        ctrl={[0.7, 2.95, 2.25]}
        to={[3.3, 1.35, 1.4]}
        frame={localFrame}
        count={5}
        speed={0.013}
        color="#D7261E"
        emissive="#8C1610"
      />
    </>
  );
};

export const DoughCommissaryDiorama: React.FC<DoughCommissaryDioramaProps> = ({
  width = 1920,
  height = 1080,
  mode = "commissary_loop",
  title = "30 CENTERS · 1,100+ TRUCKS · 50% REBATE LOOP",
  subtitle = "DPZ FY25 FORM 10-K — CAPTIVE SUPPLY CHAIN → $0-COGS ROYALTY FLYWHEEL",
  startFrame = 0,
  sweepDurationFrames = 600,
  zoomScale = 1.0,
  showCallouts = true,
  showLedgerGrid = true,
  editorialLayer,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - startFrame);
  const fadeIn = interpolate(localFrame, [0, 8], [0.85, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div style={{ position: "relative", width, height, backgroundColor: "#FAFAF7", overflow: "hidden", opacity: fadeIn }}>
      <ThreeCanvas
        width={width}
        height={height}
        orthographic
        shadows
        dpr={1}
        gl={{ antialias: true, alpha: false, preserveDrawingBuffer: true }}
        camera={{ position: [12, 9.6, 15], zoom: 55 * zoomScale, near: 0.1, far: 120 }}
      >
        <CommissaryStageScene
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
