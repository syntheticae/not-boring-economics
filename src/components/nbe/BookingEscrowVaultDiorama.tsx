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

export type EscrowDioramaMode = "full_machine" | "vault_focus";

export interface BookingEscrowVaultDioramaProps {
  width?: number;
  height?: number;
  mode?: EscrowDioramaMode;
  title?: string;
  subtitle?: string;
  startFrame?: number;
  sweepDurationFrames?: number;
  zoomScale?: number;
  showCallouts?: boolean;
  showLedgerGrid?: boolean;
  editorialLayer?: Omit<DioramaEditorialLayerProps, "width" | "height" | "localFrame">;
}

const TARGET_CENTER: [number, number, number] = [0.0, 1.38, 0.0];

const BrightStudioSetup3D: React.FC<{ exposure?: number; envIntensity?: number }> = ({
  exposure = 1.46,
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

function computeCamera(localFrame: number, totalFrames: number, mode: EscrowDioramaMode) {
  const t = Math.max(0, Math.min(1, localFrame / Math.max(1, totalFrames)));
  const s1 = Easing.out(Easing.cubic)(Math.min(1, t / 0.36));
  const s2 = Easing.inOut(Easing.sin)(Math.max(0, Math.min(1, (t - 0.36) / 0.34)));
  const s3 = Easing.inOut(Easing.cubic)(Math.max(0, (t - 0.7) / 0.3));

  if (mode === "vault_focus") {
    return {
      pos: [
        interpolate(s1, [0, 1], [10.2, 8.6]) + interpolate(s2, [0, 1], [0, -1.1]) + interpolate(s3, [0, 1], [0, 0.4]),
        interpolate(s1, [0, 1], [9.1, 8.2]) + interpolate(s2, [0, 1], [0, -0.2]) + interpolate(s3, [0, 1], [0, 0.15]),
        interpolate(s1, [0, 1], [13.9, 12.2]) + interpolate(s2, [0, 1], [0, -0.4]) + interpolate(s3, [0, 1], [0, 0.3]),
      ] as [number, number, number],
      zoom: interpolate(s1, [0, 1], [67, 74]) + interpolate(s2, [0, 1], [0, 2.2]) + interpolate(s3, [0, 1], [0, -0.8]),
    };
  }

  return {
    pos: [
      interpolate(s1, [0, 1], [11.4, 9.1]) + interpolate(s2, [0, 1], [0, -1.4]) + interpolate(s3, [0, 1], [0, 0.6]),
      interpolate(s1, [0, 1], [9.4, 8.4]) + interpolate(s2, [0, 1], [0, -0.3]) + interpolate(s3, [0, 1], [0, 0.2]),
      interpolate(s1, [0, 1], [14.6, 12.6]) + interpolate(s2, [0, 1], [0, -0.5]) + interpolate(s3, [0, 1], [0, 0.4]),
    ] as [number, number, number],
    zoom: interpolate(s1, [0, 1], [65, 73]) + interpolate(s2, [0, 1], [0, 2.5]) + interpolate(s3, [0, 1], [0, -0.9]),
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
    const mainPx = mainText.length >= 12 ? 46 : 58;
    ctx.font = `900 ${mainPx}px sans-serif`;
    ctx.fillText(mainText, 256, 166, 456);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/** 3D Metallic Gold Coin Flow Arc (strictly 3D coins per NBE visual firewall). */
const FloatCoinArc3D: React.FC<{
  from: [number, number, number];
  ctrl: [number, number, number];
  to: [number, number, number];
  frame: number;
  count?: number;
  speed?: number;
}> = ({ from, ctrl, to, frame, count = 5, speed = 0.011 }) => {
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
          <cylinderGeometry args={[0.21, 0.21, 0.08, 20]} />
          <meshStandardMaterial color="#F2C14E" metalness={0.46} roughness={0.24} />
          <Edges color="#111111" threshold={30} />
        </mesh>
      ))}
    </group>
  );
};

/** Architectural Miniature Host Villa (Cream Plaster + Signal Red or Matte Charcoal Roof) */
const HostHouse3D: React.FC<{
  position: [number, number, number];
  width?: number;
  height?: number;
  depth?: number;
  roofColor?: string;
}> = ({ position, width = 0.96, height = 0.88, depth = 0.92, roofColor = "#D7261E" }) => {
  return (
    <group position={position}>
      {/* Main walls */}
      <mesh position={[0, height / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[width, height, depth]} />
        <meshStandardMaterial color="#FAF8F2" roughness={0.62} />
        <Edges color="#111111" threshold={25} />
      </mesh>
      {/* Warm architectural gable roof prism */}
      <mesh position={[0, height + 0.34, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[width * 0.78, 0.7, 4]} />
        <meshStandardMaterial color={roofColor} roughness={0.46} />
        <Edges color="#111111" threshold={25} />
      </mesh>
      {/* Front door */}
      <mesh position={[0, 0.22, depth / 2 + 0.02]}>
        <boxGeometry args={[0.22, 0.42, 0.04]} />
        <meshStandardMaterial color="#1D2026" roughness={0.4} />
      </mesh>
      {/* Two sunlit windows */}
      <mesh position={[-width * 0.26, height * 0.62, depth / 2 + 0.02]}>
        <boxGeometry args={[0.2, 0.2, 0.04]} />
        <meshStandardMaterial color="#E6E1D6" roughness={0.35} />
        <Edges color="#111111" threshold={25} />
      </mesh>
      <mesh position={[width * 0.26, height * 0.62, depth / 2 + 0.02]}>
        <boxGeometry args={[0.2, 0.2, 0.04]} />
        <meshStandardMaterial color="#E6E1D6" roughness={0.35} />
        <Edges color="#111111" threshold={25} />
      </mesh>
    </group>
  );
};

const EscrowVaultScene: React.FC<{
  localFrame: number;
  totalFrames: number;
  mode: EscrowDioramaMode;
  zoomScale: number;
}> = ({ localFrame, totalFrames, mode, zoomScale }) => {
  const cam = computeCamera(localFrame, totalFrames, mode);

  const hostsPlaque = useMemo(
    () => makePlaqueTexture("HOST-OWNED HOMES", "$33M CAPEX", "#FAFAF7", "#111111", "#111111"),
    [],
  );
  const vaultPlaque = useMemo(
    () => makePlaqueTexture("SEGREGATED FLOAT", "$12.22B PEAK", "#D7261E", "#FAFAF7", "#111111"),
    [],
  );
  const fcfPlaque = useMemo(
    () => makePlaqueTexture("ABNB vs MARRIOTT", "$4.61B FCF", "#181B22", "#FAFAF7", "#D7261E"),
    [],
  );

  useEffect(() => {
    return () => {
      hostsPlaque.dispose();
      vaultPlaque.dispose();
      fcfPlaque.dispose();
    };
  }, [hostsPlaque, vaultPlaque, fcfPlaque]);

  // Continuous kinetic mechanics across the single B2 hold
  const dialRotZ = localFrame * 0.032;
  const vaultPulseH = 1.62 + 0.28 * Math.sin(localFrame * 0.038);
  const abnbFcfH = interpolate(localFrame, [0, 34], [1.2, 2.55], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const marriottFcfH = interpolate(localFrame, [0, 34], [0.85, 1.44], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <>
      <color attach="background" args={["#FAFAF7"]} />
      <BrightStudioSetup3D />
      <CamSync pos={cam.pos} zoom={cam.zoom * zoomScale} target={TARGET_CENTER} />

      {/* Bright high-key editorial studio lighting (guaranteed mean_luma >= 200) */}
      <hemisphereLight args={["#FFFFFF", "#EFECE2", 1.35]} />
      <directionalLight
        position={[11, 16, 12]}
        intensity={1.75}
        color="#FFFDF8"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
        shadow-bias={-0.0004}
      />
      <directionalLight position={[-10, 9, -8]} intensity={0.72} color="#F6F3EA" />

      {/* Grounded Matte Cream Studio Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <planeGeometry args={[60, 60]} />
        <meshStandardMaterial color="#F6F4EC" roughness={0.92} />
      </mesh>

      {/* Main Architectural Stage Plinth */}
      <mesh position={[0, 0.03, 0]} receiveShadow>
        <boxGeometry args={[11.2, 0.14, 5.2]} />
        <meshStandardMaterial color="#ECE9DF" roughness={0.85} />
        <Edges color="#111111" threshold={25} />
      </mesh>

      {/* =========================================================
          LEFT PLATFORM: 9M+ HOST-OWNED HOMES ($33M ABNB CAPEX)
          ========================================================= */}
      <group position={[-3.35, 0.1, 0.05]}>
        <mesh position={[0, 0.15, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.5, 0.3, 3.6]} />
          <meshStandardMaterial color="#FAFAF7" roughness={0.76} />
          <Edges color="#111111" threshold={25} />
        </mesh>

        {/* Three miniature vacation homes funded by hosts, not Airbnb */}
        <HostHouse3D position={[-0.95, 0.3, -0.45]} width={0.98} height={0.95} depth={0.92} roofColor="#D7261E" />
        <HostHouse3D position={[0.12, 0.3, 0.25]} width={1.06} height={1.12} depth={0.98} roofColor="#262930" />
        <HostHouse3D position={[1.08, 0.3, -0.5]} width={0.88} height={0.82} depth={0.84} roofColor="#D7261E" />

        {/* Miniature metallic key lockbox post */}
        <mesh position={[-0.88, 0.65, 0.96]} castShadow>
          <boxGeometry args={[0.34, 0.44, 0.24]} />
          <meshStandardMaterial color="#2A2D34" metalness={0.5} roughness={0.32} />
          <Edges color="#111111" threshold={25} />
        </mesh>

        {/* Front Plaque */}
        <mesh position={[0, 0.68, 1.92]} castShadow>
          <boxGeometry args={[2.76, 0.96, 0.1]} />
          <meshStandardMaterial map={hostsPlaque} roughness={0.36} />
          <Edges color="#111111" threshold={25} />
        </mesh>
      </group>

      {/* =========================================================
          CENTER HUB: SEGREGATED ESCROW VAULT ($12.22B PEAK FLOAT)
          ========================================================= */}
      <group position={[0.0, 0.1, -0.15]}>
        {/* Heavy brushed-steel vault base */}
        <mesh position={[0, 0.22, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.45, 0.44, 2.45]} />
          <meshStandardMaterial color="#D5D8DC" metalness={0.38} roughness={0.38} />
          <Edges color="#111111" threshold={25} />
        </mesh>

        {/* Vault core steel cylinder */}
        <mesh position={[0, 0.44 + vaultPulseH / 2, -0.1]} castShadow receiveShadow>
          <cylinderGeometry args={[0.92, 0.96, vaultPulseH, 28]} />
          <meshStandardMaterial color="#E8EAED" metalness={0.32} roughness={0.36} />
          <Edges color="#111111" threshold={32} />
        </mesh>

        {/* Crimson peak seasonal band around vault */}
        <mesh position={[0, 0.44 + vaultPulseH - 0.18, -0.1]} castShadow>
          <cylinderGeometry args={[0.96, 0.96, 0.28, 28]} />
          <meshStandardMaterial color="#D7261E" roughness={0.38} />
          <Edges color="#111111" threshold={32} />
        </mesh>

        {/* Rotating Bank Vault Combination Wheel on front face */}
        <group position={[0, 1.25, 0.92]} rotation={[0, 0, dialRotZ]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.52, 0.52, 0.14, 24]} />
            <meshStandardMaterial color="#2A2D34" metalness={0.55} roughness={0.28} />
            <Edges color="#FAFAF7" threshold={30} />
          </mesh>
          {/* Cross spokes */}
          <mesh position={[0, 0, 0.08]}>
            <boxGeometry args={[0.88, 0.1, 0.07]} />
            <meshStandardMaterial color="#D7261E" roughness={0.35} />
          </mesh>
          <mesh position={[0, 0, 0.08]}>
            <boxGeometry args={[0.1, 0.88, 0.07]} />
            <meshStandardMaterial color="#FAFAF7" roughness={0.35} />
          </mesh>
        </group>

        {/* Front Plaque */}
        <mesh position={[0, 0.56, 1.48]} castShadow>
          <boxGeometry args={[2.28, 0.84, 0.1]} />
          <meshStandardMaterial map={vaultPlaque} roughness={0.36} />
          <Edges color="#111111" threshold={25} />
        </mesh>
      </group>

      {/* =========================================================
          RIGHT PLATFORM: ZERO-HOTEL FCF CROWN ($4.61B vs MAR $2.61B)
          ========================================================= */}
      <group position={[3.35, 0.1, 0.05]}>
        <mesh position={[0, 0.15, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.5, 0.3, 3.6]} />
          <meshStandardMaterial color="#FAFAF7" roughness={0.76} />
          <Edges color="#111111" threshold={25} />
        </mesh>

        {/* Airbnb Hero Crimson FCF Tower ($4.61B, 38% FCF margin) */}
        <mesh position={[-0.78, 0.3 + abnbFcfH / 2, -0.1]} castShadow receiveShadow>
          <boxGeometry args={[1.05, abnbFcfH, 1.05]} />
          <meshStandardMaterial color="#D7261E" roughness={0.42} />
          <Edges color="#111111" threshold={25} />
        </mesh>

        {/* Marriott Slate Hotel Tower ($2.61B FCF + $604M CapEx counterweight) */}
        <mesh position={[0.78, 0.3 + marriottFcfH / 2, -0.1]} castShadow receiveShadow>
          <boxGeometry args={[1.05, marriottFcfH, 1.05]} />
          <meshStandardMaterial color="#2C3038" roughness={0.48} />
          <Edges color="#111111" threshold={25} />
        </mesh>

        {/* Heavy Debt & CapEx Counterweight Block beside Marriott */}
        <mesh position={[0.78, 0.52, 0.86]} castShadow>
          <boxGeometry args={[0.92, 0.44, 0.46]} />
          <meshStandardMaterial color="#555A64" metalness={0.35} roughness={0.42} />
          <Edges color="#111111" threshold={25} />
        </mesh>

        {/* Front Plaque */}
        <mesh position={[0, 0.68, 1.92]} castShadow>
          <boxGeometry args={[2.76, 0.96, 0.1]} />
          <meshStandardMaterial map={fcfPlaque} roughness={0.36} />
          <Edges color="#111111" threshold={25} />
        </mesh>
      </group>

      {/* 3D Metallic Gold Coin Streams: Guest Bookings -> Escrow Vault -> Airbnb FCF Crown */}
      <FloatCoinArc3D
        from={[-2.4, 2.05, 0.1]}
        ctrl={[-1.25, 3.35, -0.2]}
        to={[-0.25, 2.25, -0.15]}
        frame={localFrame}
        count={5}
        speed={0.012}
      />
      <FloatCoinArc3D
        from={[0.35, 2.25, -0.15]}
        ctrl={[1.45, 3.55, -0.2]}
        to={[2.55, 2.95, -0.05]}
        frame={localFrame + 17}
        count={5}
        speed={0.011}
      />
    </>
  );
};

export const BookingEscrowVaultDiorama: React.FC<BookingEscrowVaultDioramaProps> = ({
  width = 1920,
  height = 1080,
  mode = "full_machine",
  title = "Zero-Hotel Cash Architecture: Host Real Estate → $12.22B Escrow Vault → $4.61B FCF",
  subtitle = "Airbnb FY2025 10-K: $33M CapEx (0.27% rev) & $107M Net PP&E vs. Marriott $604M CapEx & $2.61B FCF (+77% Lead)",
  startFrame = 0,
  sweepDurationFrames = 420,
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
        camera={{ position: [11.4, 9.4, 14.6], zoom: 52 * zoomScale, near: 0.1, far: 140 }}
        style={{ position: "absolute", inset: 0 }}
      >
        <EscrowVaultScene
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
              maxWidth: W < 1200 ? W - 120 : 1200,
            }}
          >
            <div
              style={{
                fontFamily: NBE_FONTS.serif,
                fontSize: W < 1200 ? 25 : 32,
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
                fontSize: W < 1200 ? 13.5 : 14,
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
