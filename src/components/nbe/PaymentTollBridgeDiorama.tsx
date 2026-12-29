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

export type BridgeDioramaMode = "toll_span" | "scale_surge";

export interface PaymentTollBridgeDioramaProps {
  width?: number;
  height?: number;
  mode?: BridgeDioramaMode;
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

const SceneRendererSetup3D: React.FC<{ exposure?: number; envIntensity?: number }> = ({
  exposure = 1.28,
  envIntensity = 0.96,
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

function computeCamera(localFrame: number, totalFrames: number, mode: BridgeDioramaMode) {
  const t = Math.max(0, Math.min(1, localFrame / Math.max(1, totalFrames)));
  const s1 = Easing.out(Easing.cubic)(Math.min(1, t / 0.34));
  const s2 = Easing.inOut(Easing.sin)(Math.max(0, Math.min(1, (t - 0.34) / 0.36)));
  const s3 = Easing.inOut(Easing.cubic)(Math.max(0, (t - 0.7) / 0.3));
  if (mode === "scale_surge") {
    return {
      pos: [
        interpolate(s1, [0, 1], [11.8, 9.2]) + interpolate(s2, [0, 1], [0, -2.2]) + interpolate(s3, [0, 1], [0, 1.0]),
        interpolate(s1, [0, 1], [9.2, 8.0]) + interpolate(s2, [0, 1], [0, -0.35]) + interpolate(s3, [0, 1], [0, 0.3]),
        interpolate(s1, [0, 1], [14.8, 12.6]) + interpolate(s2, [0, 1], [0, -0.7]) + interpolate(s3, [0, 1], [0, 0.6]),
      ] as [number, number, number],
      zoom: interpolate(s1, [0, 1], [60, 67]) + interpolate(s2, [0, 1], [0, 4.0]) + interpolate(s3, [0, 1], [0, -1.6]),
    };
  }
  return {
    pos: [
      interpolate(s1, [0, 1], [12.8, 10.2]) + interpolate(s2, [0, 1], [0, -2.1]) + interpolate(s3, [0, 1], [0, 1.1]),
      interpolate(s1, [0, 1], [9.6, 8.4]) + interpolate(s2, [0, 1], [0, -0.4]) + interpolate(s3, [0, 1], [0, 0.25]),
      interpolate(s1, [0, 1], [15.4, 13.4]) + interpolate(s2, [0, 1], [0, -0.8]) + interpolate(s3, [0, 1], [0, 0.7]),
    ] as [number, number, number],
    zoom: interpolate(s1, [0, 1], [57, 64]) + interpolate(s2, [0, 1], [0, 3.8]) + interpolate(s3, [0, 1], [0, -1.4]),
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
    const mainPx = mainText.length >= 11 ? 52 : 68;
    ctx.font = `900 ${mainPx}px sans-serif`;
    ctx.fillText(mainText, 256, 166, 456);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/** 3D Gold Toll Coin Arc rising cleanly above the bridge span into the Toll Vault (strictly 3D gold coins). */
const TollCoinArc: React.FC<{
  from: [number, number, number];
  ctrl: [number, number, number];
  to: [number, number, number];
  frame: number;
  count?: number;
  speed?: number;
}> = ({ from, ctrl, to, frame, count = 6, speed = 0.017 }) => (
  <group>
    {Array.from({ length: count }).map((_, i) => {
      const rawT = (frame * speed + i / count) % 1;
      const omt = 1 - rawT;
      const x = omt * omt * from[0] + 2 * omt * rawT * ctrl[0] + rawT * rawT * to[0];
      const y = omt * omt * from[1] + 2 * omt * rawT * ctrl[1] + rawT * rawT * to[1];
      const z = omt * omt * from[2] + 2 * omt * rawT * ctrl[2] + rawT * rawT * to[2];
      const rotY = frame * 0.14 + i * 1.1;
      return (
        <mesh key={i} position={[x, y, z]} rotation={[Math.PI / 2, rotY, 0.2]} castShadow>
          <cylinderGeometry args={[0.21, 0.21, 0.075, 18]} />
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

/** Miniature payment card packets gliding across the elevated VisaNet bridge. */
const PaymentCardPackets: React.FC<{ frame: number; count?: number; speed?: number }> = ({
  frame,
  count = 4,
  speed = 0.012,
}) => (
  <group>
    {Array.from({ length: count }).map((_, i) => {
      const t = (frame * speed + i / count) % 1;
      const x = interpolate(t, [0, 1], [-4.2, 4.2]);
      const hoverY = 1.24 + Math.sin(frame * 0.14 + i * 1.7) * 0.04;
      const zLane = i % 2 === 0 ? -0.35 : 0.35;
      return (
        <group key={i} position={[x, hoverY, zLane]}>
          <mesh castShadow>
            <boxGeometry args={[0.78, 0.12, 0.48]} />
            <meshStandardMaterial color="#1B2A4A" roughness={0.38} metalness={0.18} />
            <Edges color="#111111" threshold={15} />
          </mesh>
          <mesh position={[-0.18, 0.07, 0.0]}>
            <boxGeometry args={[0.16, 0.02, 0.14]} />
            <meshStandardMaterial color="#F5B800" roughness={0.3} metalness={0.35} />
          </mesh>
        </group>
      );
    })}
  </group>
);

const TollBridgeSceneContent: React.FC<{
  localFrame: number;
  totalFrames: number;
  mode: BridgeDioramaMode;
}> = ({ localFrame, totalFrames, mode }) => {
  const cam = computeCamera(localFrame, totalFrames, mode);

  const bankPlaque = useMemo(
    () => makePlaqueTexture("ISSUING BANK", "100% LOAN RISK", "#FAFAF7", "#111111", "#D7261E"),
    []
  );
  const bridgePlaque = useMemo(
    () => makePlaqueTexture("VISANET RAIL", "61.2% MARGIN", "#111111", "#FAFAF7", "#D7261E"),
    []
  );
  const merchantPlaque = useMemo(
    () => makePlaqueTexture("400M+ STORES", "MERCHANT TAP", "#FAFAF7", "#111111", "#111111"),
    []
  );

  useEffect(() => {
    return () => {
      bankPlaque.dispose();
      bridgePlaque.dispose();
      merchantPlaque.dispose();
    };
  }, [bankPlaque, bridgePlaque, merchantPlaque]);

  const gateAngle = 0.08 + Math.max(0, Math.sin(localFrame * 0.09)) * 0.58;
  const riskPulse = 1 + Math.sin(localFrame * 0.11) * 0.04;

  return (
    <>
      <color attach="background" args={["#F6F4EC"]} />
      <SceneRendererSetup3D exposure={1.26} envIntensity={0.95} />
      <CamSync pos={cam.pos} zoom={cam.zoom} target={TARGET_CENTER} />

      <ambientLight intensity={1.15} color="#FFFDF7" />
      <directionalLight position={[10, 16, 12]} intensity={1.35} color="#FFFDF8" castShadow />
      <directionalLight position={[-10, 11, -8]} intensity={0.62} color="#F5F3EC" />

      <group position={[0, -0.35, 0]}>
        {/* Bright Studio Floor Base Slab */}
        <mesh position={[0, -0.18, 0]} receiveShadow>
          <boxGeometry args={[18, 0.36, 12]} />
          <meshStandardMaterial color="#F2EFE6" roughness={0.9} />
        </mesh>

        {/* Soft Pale Neutral Architectural Channel Beneath Bridge (NO cyanotype blue!) */}
        <mesh position={[0, 0.01, 0]} receiveShadow>
          <boxGeometry args={[5.4, 0.08, 9.4]} />
          <meshStandardMaterial color="#E2E1DC" roughness={0.75} />
          <Edges color="#C7C5BE" threshold={15} />
        </mesh>

        {/* LEFT BANK: Issuing Bank + Heavy Credit-Risk Blocks */}
        <group position={[-4.9, 0, 0]}>
          <mesh position={[0, 0.25, 0]} receiveShadow castShadow>
            <boxGeometry args={[3.4, 0.5, 4.4]} />
            <meshStandardMaterial color="#EAE6DC" roughness={0.85} />
            <Edges color="#111111" threshold={15} />
          </mesh>
          <mesh position={[0, 1.35, -0.4]} castShadow receiveShadow>
            <boxGeometry args={[2.6, 1.7, 2.6]} />
            <meshStandardMaterial color="#F7F5EE" roughness={0.78} />
            <Edges color="#111111" threshold={15} />
          </mesh>
          {/* Bank Classical Columns */}
          {[-0.85, -0.28, 0.28, 0.85].map((cx) => (
            <mesh key={cx} position={[cx, 1.3, 1.0]} castShadow>
              <cylinderGeometry args={[0.12, 0.13, 1.6, 12]} />
              <meshStandardMaterial color="#FAF8F2" roughness={0.7} />
            </mesh>
          ))}
          {/* Bank Roof Cap */}
          <mesh position={[0, 2.35, -0.15]} castShadow>
            <boxGeometry args={[2.9, 0.28, 3.1]} />
            <meshStandardMaterial color="#252830" roughness={0.6} />
            <Edges color="#111111" threshold={15} />
          </mesh>
          {/* Bank Plaque */}
          <mesh position={[0, 3.05, -0.15]}>
            <boxGeometry args={[2.5, 1.1, 0.12]} />
            <meshStandardMaterial map={bankPlaque} roughness={0.5} />
          </mesh>
          {/* Red Credit-Loss Weight Stacks (trapped on bank side!) */}
          {[0, 1, 2].map((lvl) => (
            <mesh
              key={lvl}
              position={[-1.0 + lvl * 0.12, 0.72 + lvl * 0.36, 1.62]}
              scale={[riskPulse, 1, riskPulse]}
              castShadow
            >
              <boxGeometry args={[0.88, 0.3, 0.65]} />
              <meshStandardMaterial color="#D7261E" roughness={0.45} />
              <Edges color="#111111" threshold={15} />
            </mesh>
          ))}
        </group>

        {/* CENTER SPAN: Elevated VisaNet Toll Bridge + Barrier + Zero-Loan Vault */}
        <group position={[0, 0, 0]}>
          {/* Bridge Deck */}
          <mesh position={[0, 0.96, 0]} castShadow receiveShadow>
            <boxGeometry args={[9.0, 0.26, 2.1]} />
            <meshStandardMaterial color="#FAFAF7" roughness={0.68} />
            <Edges color="#111111" threshold={15} />
          </mesh>
          {/* Twin Bridge Support Piers */}
          {[-2.2, 2.2].map((px) => (
            <mesh key={px} position={[px, 0.44, 0]} castShadow>
              <boxGeometry args={[0.52, 0.88, 1.8]} />
              <meshStandardMaterial color="#CFCBC2" roughness={0.8} />
              <Edges color="#111111" threshold={15} />
            </mesh>
          ))}
          {/* Center Toll Booth Gate Arch */}
          <mesh position={[0, 1.75, -0.95]} castShadow>
            <boxGeometry args={[0.42, 1.45, 0.36]} />
            <meshStandardMaterial color="#181B22" roughness={0.5} />
            <Edges color="#111111" threshold={15} />
          </mesh>
          <mesh position={[0, 1.75, 0.95]} castShadow>
            <boxGeometry args={[0.42, 1.45, 0.36]} />
            <meshStandardMaterial color="#181B22" roughness={0.5} />
            <Edges color="#111111" threshold={15} />
          </mesh>
          <mesh position={[0, 2.52, 0]} castShadow>
            <boxGeometry args={[0.62, 0.32, 2.3]} />
            <meshStandardMaterial color="#D7261E" roughness={0.42} />
            <Edges color="#111111" threshold={15} />
          </mesh>
          {/* Animated Swinging Toll Barrier Arm */}
          <group position={[0.25, 1.42, 0.88]} rotation={[gateAngle, 0, 0]}>
            <mesh position={[0, 0, -0.82]} castShadow>
              <boxGeometry args={[0.1, 0.12, 1.65]} />
              <meshStandardMaterial color="#D7261E" roughness={0.35} />
              <Edges color="#FAFAF7" threshold={15} />
            </mesh>
          </group>
          {/* Elevated VisaNet Plaque above Toll Arch */}
          <mesh position={[0, 3.25, -0.15]}>
            <boxGeometry args={[2.5, 1.05, 0.12]} />
            <meshStandardMaterial map={bridgePlaque} roughness={0.48} />
          </mesh>

          {/* Compact Matte-Ink Zero-Debt Toll Vault behind center span */}
          <group position={[0, 0.72, -2.55]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[2.1, 1.44, 1.6]} />
              <meshStandardMaterial color="#1F242E" roughness={0.5} />
              <Edges color="#111111" threshold={15} />
            </mesh>
            <mesh position={[0, 0.78, 0]}>
              <boxGeometry args={[1.7, 0.14, 1.2]} />
              <meshStandardMaterial color="#D7261E" roughness={0.42} />
            </mesh>
          </group>

          {/* Flowing Payment Cards + Gleaming 3D Gold Toll Coin Arcs */}
          <PaymentCardPackets frame={localFrame} count={mode === "scale_surge" ? 5 : 4} speed={mode === "scale_surge" ? 0.015 : 0.011} />
          <TollCoinArc
            from={[0.0, 2.75, 0.1]}
            ctrl={[0.0, 4.45, -1.25]}
            to={[0.0, 1.65, -2.45]}
            frame={localFrame}
            count={mode === "scale_surge" ? 7 : 5}
            speed={mode === "scale_surge" ? 0.019 : 0.015}
          />
        </group>

        {/* RIGHT BANK: Bright Merchant Shopfront + NFC Tap Pylon */}
        <group position={[4.9, 0, 0]}>
          <mesh position={[0, 0.25, 0]} receiveShadow castShadow>
            <boxGeometry args={[3.4, 0.5, 4.4]} />
            <meshStandardMaterial color="#EAE6DC" roughness={0.85} />
            <Edges color="#111111" threshold={15} />
          </mesh>
          <mesh position={[0, 1.25, -0.35]} castShadow receiveShadow>
            <boxGeometry args={[2.45, 1.5, 2.4]} />
            <meshStandardMaterial color="#FAF8F2" roughness={0.8} />
            <Edges color="#111111" threshold={15} />
          </mesh>
          {/* Red-and-Cream Storefront Awning */}
          <mesh position={[0, 1.78, 1.02]} rotation={[0.25, 0, 0]} castShadow>
            <boxGeometry args={[2.55, 0.18, 0.78]} />
            <meshStandardMaterial color="#D7261E" roughness={0.5} />
            <Edges color="#111111" threshold={15} />
          </mesh>
          {/* Merchant Plaque */}
          <mesh position={[0, 2.85, -0.25]}>
            <boxGeometry args={[2.4, 1.02, 0.12]} />
            <meshStandardMaterial map={merchantPlaque} roughness={0.5} />
          </mesh>
        </group>
      </group>
    </>
  );
};

export const PaymentTollBridgeDiorama: React.FC<PaymentTollBridgeDioramaProps> = ({
  width = 1920,
  height = 1080,
  mode = "toll_span",
  title = "THE $15.3T FOUR-PARTY TOLL BRIDGE",
  subtitle = "BANKS HOLD DEFAULT RISK · VISANET COLLECTS PENNIES PER TAP",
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
          camera={{ position: [12.8, 9.6, 15.4], zoom: 57, near: 0.1, far: 120 }}
        >
          <TollBridgeSceneContent localFrame={localFrame} totalFrames={totalFrames} mode={mode} />
        </ThreeCanvas>
      </div>

      {showCallouts && (
        <div
          style={{
            position: "absolute",
            top: 46,
            left: 64,
            background: "rgba(250,250,247,0.94)",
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
