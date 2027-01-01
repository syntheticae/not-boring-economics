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

export type CampusDioramaMode = "cost_disease" | "loan_loop";

export interface CampusTuitionScaleDioramaProps {
  width?: number;
  height?: number;
  mode?: CampusDioramaMode;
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
  exposure = 1.44,
  envIntensity = 1.1,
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

function computeCamera(localFrame: number, totalFrames: number, mode: CampusDioramaMode) {
  const t = Math.max(0, Math.min(1, localFrame / Math.max(1, totalFrames)));
  const s1 = Easing.out(Easing.cubic)(Math.min(1, t / 0.35));
  const s2 = Easing.inOut(Easing.sin)(Math.max(0, Math.min(1, (t - 0.35) / 0.35)));
  const s3 = Easing.inOut(Easing.cubic)(Math.max(0, (t - 0.7) / 0.3));
  if (mode === "loan_loop") {
    return {
      pos: [
        interpolate(s1, [0, 1], [10.4, 8.7]) + interpolate(s2, [0, 1], [0, -1.0]) + interpolate(s3, [0, 1], [0, 0.35]),
        interpolate(s1, [0, 1], [9.2, 8.4]) + interpolate(s2, [0, 1], [0, -0.25]) + interpolate(s3, [0, 1], [0, 0.2]),
        interpolate(s1, [0, 1], [14.2, 12.6]) + interpolate(s2, [0, 1], [0, -0.4]) + interpolate(s3, [0, 1], [0, 0.3]),
      ] as [number, number, number],
      zoom: interpolate(s1, [0, 1], [66, 73]) + interpolate(s2, [0, 1], [0, 2.4]) + interpolate(s3, [0, 1], [0, -0.9]),
    };
  }
  return {
    pos: [
      interpolate(s1, [0, 1], [11.0, 8.8]) + interpolate(s2, [0, 1], [0, -1.3]) + interpolate(s3, [0, 1], [0, 0.5]),
      interpolate(s1, [0, 1], [9.3, 8.35]) + interpolate(s2, [0, 1], [0, -0.3]) + interpolate(s3, [0, 1], [0, 0.2]),
      interpolate(s1, [0, 1], [14.6, 12.5]) + interpolate(s2, [0, 1], [0, -0.5]) + interpolate(s3, [0, 1], [0, 0.35]),
    ] as [number, number, number],
    zoom: interpolate(s1, [0, 1], [66, 74]) + interpolate(s2, [0, 1], [0, 2.6]) + interpolate(s3, [0, 1], [0, -1.0]),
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
    const mainPx = mainText.length >= 11 ? 50 : 62;
    ctx.font = `900 ${mainPx}px sans-serif`;
    ctx.fillText(mainText, 256, 166, 456);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/** 3D Metallic Gold Loan-Credit Coin Flow Arc (strictly 3D coins per NBE visual firewall). */
const CreditCoinArc3D: React.FC<{
  from: [number, number, number];
  ctrl: [number, number, number];
  to: [number, number, number];
  frame: number;
  count?: number;
  speed?: number;
}> = ({ from, ctrl, to, frame, count = 6, speed = 0.011 }) => {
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
          <cylinderGeometry args={[0.22, 0.22, 0.08, 20]} />
          <meshStandardMaterial color="#F2C14E" metalness={0.44} roughness={0.24} />
          <Edges color="#111111" threshold={30} />
        </mesh>
      ))}
    </group>
  );
};

/** Classical Architectural Lecture Hall (Flat Baumol Classroom Productivity) */
const LectureHall3D: React.FC<{ position: [number, number, number] }> = ({ position }) => (
  <group position={position}>
    {/* Stone steps & plinth */}
    <mesh position={[0, 0.16, 0]} castShadow receiveShadow>
      <boxGeometry args={[2.55, 0.32, 2.2]} />
      <meshStandardMaterial color="#EAE5DA" roughness={0.78} />
      <Edges color="#111111" threshold={25} />
    </mesh>
    {/* Brick / limestone hall body */}
    <mesh position={[0, 0.88, -0.15]} castShadow receiveShadow>
      <boxGeometry args={[2.2, 1.16, 1.55]} />
      <meshStandardMaterial color="#F4EFE4" roughness={0.68} />
      <Edges color="#111111" threshold={25} />
    </mesh>
    {/* Four classical limestone columns */}
    {[-0.84, -0.28, 0.28, 0.84].map((cx, idx) => (
      <mesh key={idx} position={[cx, 0.88, 0.78]} castShadow>
        <cylinderGeometry args={[0.1, 0.11, 1.12, 14]} />
        <meshStandardMaterial color="#FAFAF7" roughness={0.55} />
        <Edges color="#111111" threshold={28} />
      </mesh>
    ))}
    {/* Classical entablature & triangular pediment roof */}
    <mesh position={[0, 1.52, 0.05]} castShadow>
      <boxGeometry args={[2.46, 0.18, 1.98]} />
      <meshStandardMaterial color="#181B22" roughness={0.44} />
      <Edges color="#111111" threshold={25} />
    </mesh>
    <mesh position={[0, 1.92, 0.05]} rotation={[0, Math.PI / 4, 0]} castShadow>
      <coneGeometry args={[1.62, 0.68, 4]} />
      <meshStandardMaterial color="#D7261E" roughness={0.42} />
      <Edges color="#111111" threshold={25} />
    </mesh>
  </group>
);

/** Rising Administrative & Payroll Cost Tower (Non-Instructional Staff & Sticker Escalator) */
const CostStackPillar3D: React.FC<{
  position: [number, number, number];
  height: number;
  width?: number;
  bodyColor?: string;
  isCrimson?: boolean;
}> = ({ position, height, width = 0.74, bodyColor = "#EAE5DA", isCrimson = false }) => {
  const h = Math.max(0.32, height);
  return (
    <group position={position}>
      <mesh position={[0, h / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[width, h, width]} />
        <meshStandardMaterial color={isCrimson ? "#D7261E" : bodyColor} roughness={0.4} />
        <Edges color="#111111" threshold={25} />
      </mesh>
      <mesh position={[0, h + 0.07, 0]} castShadow>
        <boxGeometry args={[width + 0.08, 0.14, width + 0.08]} />
        <meshStandardMaterial color={isCrimson ? "#111111" : "#D7261E"} roughness={0.34} />
        <Edges color="#111111" threshold={25} />
      </mesh>
    </group>
  );
};

const CampusScaleScene: React.FC<{
  localFrame: number;
  totalFrames: number;
  mode: CampusDioramaMode;
  zoomScale: number;
}> = ({ localFrame, totalFrames, mode, zoomScale }) => {
  const cam = computeCamera(localFrame, totalFrames, mode);

  const hallPlaque = useMemo(
    () => makePlaqueTexture("BAUMOL LECTURE HALL", "80% LABOR COST", "#FAFAF7", "#111111", "#D7261E"),
    [],
  );
  const scalePlaque = useMemo(
    () => makePlaqueTexture("STAFF PER ADMIN", "-40% (IPEDS)", "#111111", "#FAFAF7", "#D7261E"),
    [],
  );
  const towerPlaque = useMemo(
    () => makePlaqueTexture("REAL 4-YR TUITION", "3.00x (1980-24)", "#FAFAF7", "#D7261E", "#111111"),
    [],
  );

  useEffect(() => {
    return () => {
      hallPlaque.dispose();
      scalePlaque.dispose();
      towerPlaque.dispose();
    };
  }, [hallPlaque, scalePlaque, towerPlaque]);

  const growProg = interpolate(localFrame, [10, 120], [0.32, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const pulse = Math.sin(localFrame * 0.045) * 0.08;
  // Tilted mechanical scale beam tipping steadily toward rising admin/tuition stack
  const beamTilt = -0.14 - growProg * 0.14 + Math.sin(localFrame * 0.05) * 0.025;

  const facultyH = 0.72 + growProg * 0.18;
  const adminH = 0.95 + growProg * 1.48 + pulse * 0.5;
  const tuitionH = 1.15 + growProg * 2.15 + pulse;

  return (
    <>
      <color attach="background" args={["#FAFAF7"]} />
      <BrightStudioSetup3D exposure={1.44} envIntensity={1.1} />
      <CamSync pos={cam.pos} zoom={cam.zoom * zoomScale} target={TARGET_CENTER} />

      {/* Bright Editorial Studio Lighting Rig (guarantees luma >= 210) */}
      <ambientLight intensity={1.22} color="#FFFFFF" />
      <hemisphereLight args={["#FFFFFF", "#F3EFE4", 0.95]} />
      <directionalLight
        position={[11, 18, 12]}
        intensity={1.58}
        color="#FFFDF8"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-9}
        shadow-camera-right={9}
        shadow-camera-top={9}
        shadow-camera-bottom={-9}
      />
      <directionalLight position={[-10, 12, -8]} intensity={0.65} color="#FAF6EC" />

      {/* Seamless Warm-Cream Studio Cyclorama Floor */}
      <mesh position={[0, -0.02, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[48, 48]} />
        <meshStandardMaterial color="#F7F5EE" roughness={0.92} />
      </mesh>

      {/* LEFT PLATFORM: FIXED-PRODUCTIVITY LECTURE HALL (1980 = 2026) */}
      <group position={[-3.05, 0.06, 0.15]}>
        <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.5, 0.28, 3.6]} />
          <meshStandardMaterial color="#FAFAF7" roughness={0.78} />
          <Edges color="#111111" threshold={25} />
        </mesh>

        <LectureHall3D position={[0, 0.28, -0.1]} />

        <mesh position={[0, 0.72, 1.92]} castShadow>
          <boxGeometry args={[2.68, 1.02, 0.1]} />
          <meshStandardMaterial map={hallPlaque} roughness={0.36} />
          <Edges color="#111111" threshold={25} />
        </mesh>
      </group>

      {/* CENTER FULCRUM: CAMPUS PAYROLL & COST-DISEASE BALANCE BEAM */}
      <group position={[0.05, 0.06, -0.15]}>
        <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.3, 0.28, 2.8]} />
          <meshStandardMaterial color="#EAE5DA" roughness={0.72} />
          <Edges color="#111111" threshold={25} />
        </mesh>
        {/* Central iron fulcrum column */}
        <mesh position={[0, 1.15, -0.15]} castShadow>
          <cylinderGeometry args={[0.16, 0.26, 1.85, 16]} />
          <meshStandardMaterial color="#181B22" roughness={0.42} />
          <Edges color="#111111" threshold={25} />
        </mesh>
        {/* Tipping Balance Beam */}
        <group position={[0, 2.02, -0.15]} rotation={[0, 0, beamTilt]}>
          <mesh castShadow>
            <boxGeometry args={[3.25, 0.16, 0.24]} />
            <meshStandardMaterial color="#D7261E" roughness={0.34} />
            <Edges color="#111111" threshold={25} />
          </mesh>
          {/* Left pan (flat faculty pay) */}
          <mesh position={[-1.42, -0.26, 0]} castShadow>
            <cylinderGeometry args={[0.42, 0.36, 0.14, 18]} />
            <meshStandardMaterial color="#FAFAF7" roughness={0.5} />
            <Edges color="#111111" threshold={25} />
          </mesh>
          {/* Right pan (heavy admin + compliance overhead) */}
          <mesh position={[1.42, -0.26, 0]} castShadow>
            <cylinderGeometry args={[0.48, 0.42, 0.18, 18]} />
            <meshStandardMaterial color="#181B22" roughness={0.42} />
            <Edges color="#111111" threshold={25} />
          </mesh>
        </group>

        <mesh position={[0, 0.72, 1.56]} castShadow>
          <boxGeometry args={[2.22, 0.94, 0.1]} />
          <meshStandardMaterial map={scalePlaque} roughness={0.36} />
          <Edges color="#111111" threshold={25} />
        </mesh>
      </group>

      {/* RIGHT PLATFORM: RISING NON-INSTRUCTIONAL STAFF & 3.00x TUITION ESCALATOR */}
      <group position={[3.05, 0.06, 0.15]}>
        <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.55, 0.28, 3.6]} />
          <meshStandardMaterial color="#FAFAF7" roughness={0.78} />
          <Edges color="#111111" threshold={25} />
        </mesh>

        {/* Three rising cost pillars: Faculty Pay (~0.6%/yr), Non-Instructional Staff (25%), Real Tuition (3.00x) */}
        <CostStackPillar3D position={[-1.02, 0.28, -0.15]} height={facultyH} width={0.72} bodyColor="#DCD6C8" />
        <CostStackPillar3D position={[0.02, 0.28, -0.15]} height={adminH} width={0.76} bodyColor="#24272E" />
        <CostStackPillar3D position={[1.06, 0.28, -0.15]} height={tuitionH} width={0.82} isCrimson />

        <mesh position={[0, 0.72, 1.92]} castShadow>
          <boxGeometry args={[2.68, 1.02, 0.1]} />
          <meshStandardMaterial map={towerPlaque} roughness={0.36} />
          <Edges color="#111111" threshold={25} />
        </mesh>
      </group>

      {/* 3D Metallic Gold Loan-Credit Coin Flow Arc */}
      <CreditCoinArc3D
        from={[-2.2, 3.0, -0.7]}
        ctrl={[0.05, 4.55, -1.05]}
        to={[2.7, 3.55, -0.65]}
        frame={localFrame}
        count={6}
        speed={0.011}
      />
    </>
  );
};

export const CampusTuitionScaleDiorama: React.FC<CampusTuitionScaleDioramaProps> = ({
  width = 1920,
  height = 1080,
  mode = "cost_disease",
  title = "Baumol's Cost Disease & Campus Payroll Bloat",
  subtitle = "80% Labor Budgets · Staff/Admin Ratio -40% (IPEDS) · Non-Instructional Professionals Reach 25% of Payroll",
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
        camera={{ position: [11.0, 9.3, 14.6], zoom: 52 * zoomScale, near: 0.1, far: 140 }}
        style={{ position: "absolute", inset: 0 }}
      >
        <CampusScaleScene
          localFrame={localFrame}
          totalFrames={sweepDurationFrames}
          mode={mode}
          zoomScale={zoomScale}
        />
      </ThreeCanvas>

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
              maxWidth: W < 1200 ? W - 120 : 1080,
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
