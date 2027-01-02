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

export type MintDioramaMode = "boomerang_loop" | "vault_glut";

export interface MintLoopArbitrageDioramaProps {
  width?: number;
  height?: number;
  mode?: MintDioramaMode;
  title?: string;
  subtitle?: string;
  startFrame?: number;
  sweepDurationFrames?: number;
  zoomScale?: number;
  showCallouts?: boolean;
  showLedgerGrid?: boolean;
  editorialLayer?: Omit<DioramaEditorialLayerProps, "width" | "height" | "localFrame">;
}

const TARGET_CENTER: [number, number, number] = [0.0, 1.32, 0.0];

const BrightStudioSetup3D: React.FC<{ exposure?: number; envIntensity?: number }> = ({
  exposure = 1.48,
  envIntensity = 1.12,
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

function computeCamera(localFrame: number, totalFrames: number, mode: MintDioramaMode) {
  const t = Math.max(0, Math.min(1, localFrame / Math.max(1, totalFrames)));
  const s1 = Easing.out(Easing.cubic)(Math.min(1, t / 0.36));
  const s2 = Easing.inOut(Easing.sin)(Math.max(0, Math.min(1, (t - 0.36) / 0.34)));
  const s3 = Easing.inOut(Easing.cubic)(Math.max(0, (t - 0.7) / 0.3));

  if (mode === "vault_glut") {
    return {
      pos: [
        interpolate(s1, [0, 1], [10.4, 8.8]) + interpolate(s2, [0, 1], [0, -1.0]) + interpolate(s3, [0, 1], [0, 0.3]),
        interpolate(s1, [0, 1], [9.0, 8.1]) + interpolate(s2, [0, 1], [0, -0.2]) + interpolate(s3, [0, 1], [0, 0.1]),
        interpolate(s1, [0, 1], [13.8, 12.1]) + interpolate(s2, [0, 1], [0, -0.4]) + interpolate(s3, [0, 1], [0, 0.25]),
      ] as [number, number, number],
      zoom: interpolate(s1, [0, 1], [67, 74]) + interpolate(s2, [0, 1], [0, 2.0]) + interpolate(s3, [0, 1], [0, -0.6]),
    };
  }

  return {
    pos: [
      interpolate(s1, [0, 1], [11.2, 9.0]) + interpolate(s2, [0, 1], [0, -1.3]) + interpolate(s3, [0, 1], [0, 0.5]),
      interpolate(s1, [0, 1], [9.3, 8.3]) + interpolate(s2, [0, 1], [0, -0.25]) + interpolate(s3, [0, 1], [0, 0.15]),
      interpolate(s1, [0, 1], [14.5, 12.5]) + interpolate(s2, [0, 1], [0, -0.5]) + interpolate(s3, [0, 1], [0, 0.35]),
    ] as [number, number, number],
    zoom: interpolate(s1, [0, 1], [65, 73]) + interpolate(s2, [0, 1], [0, 2.2]) + interpolate(s3, [0, 1], [0, -0.8]),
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

function makePlaqueTexture(
  topText: string,
  mainText: string,
  bg: string,
  fg: string,
  border: string,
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
    ctx.font = "800 28px monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(topText, 256, 72, 456);
    const mainPx = mainText.length >= 12 ? 46 : 58;
    ctx.font = `900 ${mainPx}px sans-serif`;
    ctx.fillText(mainText, 256, 166, 456);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/** Lean 3D Metallic Gold $1 Coin Arc (12 radial segments for fast <=5.5m cloud SwiftShader render). */
const BrassCoinArc3D: React.FC<{
  from: [number, number, number];
  ctrl: [number, number, number];
  to: [number, number, number];
  frame: number;
  count?: number;
  speed?: number;
}> = ({ from, ctrl, to, frame, count = 4, speed = 0.012 }) => {
  const tokens = Array.from({ length: count }, (_, i) => {
    const t = ((frame * speed + i / count) % 1 + 1) % 1;
    const inv = 1 - t;
    const x = inv * inv * from[0] + 2 * inv * t * ctrl[0] + t * t * to[0];
    const y = inv * inv * from[1] + 2 * inv * t * ctrl[1] + t * t * to[1];
    const z = inv * inv * from[2] + 2 * inv * t * ctrl[2] + t * t * to[2];
    const rotY = frame * 0.075 + i * 1.15;
    return { x, y, z, rotY };
  });

  return (
    <group>
      {tokens.map((tok, idx) => (
        <mesh key={idx} position={[tok.x, tok.y, tok.z]} rotation={[Math.PI / 2, tok.rotY, 0]} castShadow>
          <cylinderGeometry args={[0.21, 0.21, 0.08, 12]} />
          <meshStandardMaterial color="#F2C14E" metalness={0.48} roughness={0.24} />
          <Edges color="#111111" threshold={30} />
        </mesh>
      ))}
    </group>
  );
};

/** Sliding Kraft Shipping Parcel Moving Along Mint -> Porch -> Bank Conveyor */
const SlidingParcel3D: React.FC<{
  from: [number, number, number];
  to: [number, number, number];
  frame: number;
  phaseOffset?: number;
}> = ({ from, to, frame, phaseOffset = 0 }) => {
  const t = ((frame * 0.011 + phaseOffset) % 1 + 1) % 1;
  const x = from[0] + (to[0] - from[0]) * t;
  const y = from[1] + (to[1] - from[1]) * t;
  const z = from[2] + (to[2] - from[2]) * t;
  return (
    <group position={[x, y, z]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.62, 0.44, 0.52]} />
        <meshStandardMaterial color="#C8A274" roughness={0.78} />
        <Edges color="#111111" threshold={25} />
      </mesh>
      {/* Red shipping tape band */}
      <mesh position={[0, 0.225, 0]}>
        <boxGeometry args={[0.64, 0.02, 0.12]} />
        <meshStandardMaterial color="#D7261E" roughness={0.45} />
      </mesh>
    </group>
  );
};

const MintLoopScene: React.FC<{
  localFrame: number;
  totalFrames: number;
  mode: MintDioramaMode;
  zoomScale: number;
}> = ({ localFrame, totalFrames, mode, zoomScale }) => {
  const cam = computeCamera(localFrame, totalFrames, mode);

  const mintPlaque = useMemo(
    () => makePlaqueTexture("U.S. MINT DOCK", "$0 SHIPPING", "#FAFAF7", "#111111", "#111111"),
    [],
  );
  const bankPlaque = useMemo(
    () => makePlaqueTexture("LOCAL BANK DROP", "$284M LOOPED", "#D7261E", "#FAFAF7", "#111111"),
    [],
  );
  const vaultPlaque = useMemo(
    () => makePlaqueTexture("FED RESERVE VAULT", "1.4B IDLE COINS", "#181B22", "#FAFAF7", "#D7261E"),
    [],
  );

  useEffect(() => {
    return () => {
      mintPlaque.dispose();
      bankPlaque.dispose();
      vaultPlaque.dispose();
    };
  }, [mintPlaque, bankPlaque, vaultPlaque]);

  const wheelRotZ = localFrame * 0.032;
  const vaultStackRise = interpolate(localFrame, [0, 60], [0.95, 2.25], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const stackPulse = 0.08 * Math.sin(localFrame * 0.04);

  return (
    <>
      <color attach="background" args={["#FAFAF7"]} />
      <BrightStudioSetup3D />
      <CamSync pos={cam.pos} zoom={cam.zoom * zoomScale} target={TARGET_CENTER} />

      {/* Bright high-key editorial studio lighting (guaranteed mean_luma >= 200) */}
      <hemisphereLight args={["#FFFFFF", "#EFECE2", 1.38]} />
      <directionalLight
        position={[11, 16, 12]}
        intensity={1.78}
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
      <directionalLight position={[-10, 8, -8]} intensity={0.62} color="#F7F4EA" />

      {/* Bright Studio Paper Cyclorama Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <planeGeometry args={[52, 52]} />
        <meshStandardMaterial color="#FAFAF7" roughness={0.94} />
      </mesh>

      {/* Architectural Cream Base Plinth */}
      <mesh position={[0, 0.14, 0]} receiveShadow castShadow>
        <boxGeometry args={[10.8, 0.28, 5.2]} />
        <meshStandardMaterial color="#F2EFE6" roughness={0.78} />
        <Edges color="#111111" threshold={25} />
      </mesh>

      {/* Matte Conveyor Track Connecting Mint -> Bank -> Fed Vault */}
      <mesh position={[0, 0.32, 0.65]} receiveShadow>
        <boxGeometry args={[8.4, 0.08, 0.96]} />
        <meshStandardMaterial color="#23262E" roughness={0.62} />
        <Edges color="#111111" threshold={25} />
      </mesh>

      {/* STATION 1 (LEFT): U.S. Mint Direct Ship Loading Dock */}
      <group position={[-3.7, 0.28, -0.55]}>
        <mesh position={[0, 1.05, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.2, 2.1, 2.0]} />
          <meshStandardMaterial color="#FAF8F2" roughness={0.62} />
          <Edges color="#111111" threshold={25} />
        </mesh>
        {/* Red architectural pediment cap */}
        <mesh position={[0, 2.24, 0]} castShadow>
          <boxGeometry args={[2.38, 0.28, 2.18]} />
          <meshStandardMaterial color="#D7261E" roughness={0.44} />
          <Edges color="#111111" threshold={25} />
        </mesh>
        {/* Classical facade columns (lean 8-seg cylinders) */}
        {[-0.72, 0, 0.72].map((cx, i) => (
          <mesh key={i} position={[cx, 1.02, 1.04]} castShadow>
            <cylinderGeometry args={[0.11, 0.11, 1.9, 8]} />
            <meshStandardMaterial color="#ECE8DC" roughness={0.55} />
            <Edges color="#111111" threshold={30} />
          </mesh>
        ))}
        {/* Plaque */}
        <mesh position={[0, 2.95, 0.2]} rotation={[0, 0.15, 0]}>
          <boxGeometry args={[2.05, 0.98, 0.08]} />
          <meshStandardMaterial map={mintPlaque} roughness={0.5} />
          <Edges color="#111111" threshold={25} />
        </mesh>
      </group>

      {/* STATION 2 (CENTER): Local Bank Counter / Boomerang Pivot */}
      <group position={[-0.15, 0.28, -0.7]}>
        <mesh position={[0, 0.86, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.0, 1.72, 1.75]} />
          <meshStandardMaterial color="#F7F5EE" roughness={0.6} />
          <Edges color="#111111" threshold={25} />
        </mesh>
        {/* Dark slate teller awning */}
        <mesh position={[0, 1.84, 0.15]} castShadow>
          <boxGeometry args={[2.16, 0.24, 1.95]} />
          <meshStandardMaterial color="#181B22" roughness={0.48} />
          <Edges color="#111111" threshold={25} />
        </mesh>
        {/* Teller window bar */}
        <mesh position={[0, 0.88, 0.9]}>
          <boxGeometry args={[1.38, 0.56, 0.06]} />
          <meshStandardMaterial color="#E2DDD0" roughness={0.38} />
          <Edges color="#111111" threshold={25} />
        </mesh>
        {/* Plaque */}
        <mesh position={[0, 2.66, 0.15]}>
          <boxGeometry args={[2.08, 0.98, 0.08]} />
          <meshStandardMaterial map={bankPlaque} roughness={0.5} />
          <Edges color="#111111" threshold={25} />
        </mesh>
      </group>

      {/* STATION 3 (RIGHT): Fortified Federal Reserve Steel Coin Vault */}
      <group position={[3.55, 0.28, -0.45]}>
        <mesh position={[0, 1.28, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.45, 2.56, 2.25]} />
          <meshStandardMaterial color="#20242C" roughness={0.46} metalness={0.22} />
          <Edges color="#111111" threshold={25} />
        </mesh>
        {/* Rotating Crimson Vault Door Wheel */}
        <group position={[0, 1.22, 1.18]} rotation={[0, 0, wheelRotZ]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.68, 0.68, 0.12, 16]} />
            <meshStandardMaterial color="#D7261E" roughness={0.38} metalness={0.3} />
            <Edges color="#111111" threshold={25} />
          </mesh>
          <mesh>
            <boxGeometry args={[1.18, 0.12, 0.18]} />
            <meshStandardMaterial color="#FAFAF7" roughness={0.35} />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <boxGeometry args={[1.18, 0.12, 0.18]} />
            <meshStandardMaterial color="#FAFAF7" roughness={0.35} />
          </mesh>
        </group>

        {/* Rising 3D Metallic Gold $1 Coin Surplus Stacks Beside Vault (lean 12-seg cylinders) */}
        {[
          [-0.62, 1.56, vaultStackRise * 0.72],
          [0.0, 1.72, vaultStackRise + stackPulse],
          [0.62, 1.56, vaultStackRise * 0.85],
        ].map(([cx, cz, ch], idx) => (
          <mesh key={idx} position={[cx, ch / 2, cz]} castShadow>
            <cylinderGeometry args={[0.24, 0.24, ch, 12]} />
            <meshStandardMaterial color="#F2C14E" metalness={0.52} roughness={0.22} />
            <Edges color="#111111" threshold={30} />
          </mesh>
        ))}

        {/* Plaque */}
        <mesh position={[0, 3.24, 0.1]} rotation={[0, -0.14, 0]}>
          <boxGeometry args={[2.22, 1.02, 0.08]} />
          <meshStandardMaterial map={vaultPlaque} roughness={0.5} />
          <Edges color="#111111" threshold={25} />
        </mesh>
      </group>

      {/* Kinetic Sliding Kraft Coin Boxes on Conveyor */}
      <SlidingParcel3D from={[-3.5, 0.58, 0.65]} to={[-0.2, 0.58, 0.65]} frame={localFrame} phaseOffset={0.0} />
      <SlidingParcel3D from={[-3.5, 0.58, 0.65]} to={[-0.2, 0.58, 0.65]} frame={localFrame} phaseOffset={0.5} />

      {/* Kinetic 3D Gold Coin Boomerang Arcs (Mint -> Bank -> Fed Reserve Vault) */}
      <BrassCoinArc3D
        from={[-2.9, 1.8, 0.2]}
        ctrl={[-1.5, 3.45, 0.45]}
        to={[-0.2, 1.85, 0.25]}
        frame={localFrame}
        count={4}
        speed={0.013}
      />
      <BrassCoinArc3D
        from={[0.35, 1.9, 0.2]}
        ctrl={[1.85, 3.75, 0.5]}
        to={[3.1, 2.25, 0.4]}
        frame={localFrame}
        count={4}
        speed={0.014}
      />
    </>
  );
};

export const MintLoopArbitrageDiorama: React.FC<MintLoopArbitrageDioramaProps> = ({
  width = 1920,
  height = 1080,
  mode = "boomerang_loop",
  title = "THE $1 COIN BOOMERANG PIPELINE",
  subtitle = "MINT DOCK ($0 SHIP) → BANK DROP → 1.4B IDLE COINS IN FED VAULTS",
  startFrame = 0,
  sweepDurationFrames = 360,
  zoomScale = 1.0,
  showCallouts = true,
  showLedgerGrid = true,
  editorialLayer,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const localFrame = Math.max(0, frame - startFrame);
  const totalFrames = Math.max(60, sweepDurationFrames || durationInFrames);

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
        camera={{ position: [11.2, 9.3, 14.5], zoom: 65 * zoomScale, near: 0.1, far: 120 }}
        style={{ width, height }}
      >
        <MintLoopScene
          localFrame={localFrame}
          totalFrames={totalFrames}
          mode={mode}
          zoomScale={zoomScale}
        />
      </ThreeCanvas>

      {/* Top Editorial Banner (only when editorialLayer isn't rendering its own header) */}
      {showCallouts && (
        <div
          style={{
            position: "absolute",
            top: 34,
            left: 52,
            right: 52,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              background: "rgba(250,250,247,0.94)",
              border: `2px solid ${NBE_COLORS.ink}`,
              padding: "10px 18px",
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
              PHYSICAL FLOW AUDIT · FEDERAL RESERVE 2011 REPORT
            </div>
            <div
              style={{
                fontFamily: NBE_FONTS.condensed,
                fontSize: width <= 1080 ? 26 : 30,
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
                fontSize: 13,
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
