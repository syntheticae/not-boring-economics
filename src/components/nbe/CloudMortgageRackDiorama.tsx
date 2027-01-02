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

export type CloudMortgageDioramaMode = "leverage_scale" | "rack_depreciation" | "vertical_focus";

export interface CloudMortgageRackDioramaProps {
  width?: number;
  height?: number;
  mode?: CloudMortgageDioramaMode;
  kicker?: string;
  title?: string;
  subtitle?: string;
  startFrame?: number;
  sweepDurationFrames?: number;
  zoomScale?: number;
  showCallouts?: boolean;
  showLedgerGrid?: boolean;
  editorialLayer?: Omit<DioramaEditorialLayerProps, "width" | "height" | "localFrame">;
}

const TARGET_CENTER: [number, number, number] = [0.0, 1.15, 0.0];

const BrightStudioSetup3D: React.FC<{ exposure?: number; envIntensity?: number }> = ({
  exposure = 1.52,
  envIntensity = 1.18,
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

function computeCamera(
  localFrame: number,
  totalFrames: number,
  mode: CloudMortgageDioramaMode,
) {
  const t = Math.max(0, Math.min(1, localFrame / Math.max(1, totalFrames)));
  const s1 = Easing.out(Easing.cubic)(Math.min(1, t / 0.4));
  const s2 = Easing.inOut(Easing.sin)(Math.max(0, Math.min(1, (t - 0.4) / 0.6)));

  if (mode === "vertical_focus") {
    return {
      pos: [
        interpolate(s1, [0, 1], [10.8, 9.6]) + interpolate(s2, [0, 1], [0, -0.7]),
        interpolate(s1, [0, 1], [9.4, 8.8]),
        interpolate(s1, [0, 1], [14.2, 13.0]) + interpolate(s2, [0, 1], [0, -0.4]),
      ] as [number, number, number],
      zoom: interpolate(s1, [0, 1], [54, 59]),
    };
  }

  return {
    pos: [
      interpolate(s1, [0, 1], [11.6, 9.8]) + interpolate(s2, [0, 1], [0, -1.1]),
      interpolate(s1, [0, 1], [9.6, 8.7]) + interpolate(s2, [0, 1], [0, -0.2]),
      interpolate(s1, [0, 1], [14.8, 12.9]) + interpolate(s2, [0, 1], [0, -0.5]),
    ] as [number, number, number],
    zoom: interpolate(s1, [0, 1], [66, 74]) + interpolate(s2, [0, 1], [0, 1.8]),
  };
}

/**
 * Bright Studio 3D Diorama for EP44: CloudMortgageRackDiorama
 * Engineered for <= 6m SwiftShader cloud render (512px shadow map, lean 12-seg cylinders, single ThreeCanvas)
 * and luma >= 210 porcelain studio lighting (zero cyanotype blue, zero neon glow; 3D brass coins strictly in 3D).
 */
export const CloudMortgageRackDiorama: React.FC<CloudMortgageRackDioramaProps> = ({
  width = 1920,
  height = 1080,
  mode = "leverage_scale",
  kicker = "3D HARDWARE & LEASE MECHANICS",
  title = "THE CLOUD MORTGAGE SCALE",
  subtitle = "$152.8B NET PP&E (6-YR LIFE) WEIGHED AGAINST 15–19 YR LEASES & $638B RPO",
  startFrame = 0,
  sweepDurationFrames = 340,
  zoomScale = 1,
  showCallouts = true,
  showLedgerGrid = true,
  editorialLayer,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - startFrame);
  const cam = computeCamera(localFrame, sweepDurationFrames, mode);

  // Continuous kinetic physics (beam slowly tilts heavier toward the upfront debt/rack side)
  const tiltCycle = Math.sin(localFrame * 0.032) * 0.028;
  const beamTilt = 0.095 + tiltCycle; // tilts left (server racks + bond coins) down
  const fanSpin = (localFrame / Math.max(1, fps)) * 2.6;
  const pulse0 = (localFrame % 60) / 60;
  const pulse1 = ((localFrame + 30) % 60) / 60;

  // Pre-settled header fade (<= 8f)
  const headerAlpha = interpolate(localFrame, [0, 8], [0.65, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const isPortrait = height > width;

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        backgroundColor: "#F5F3EC",
        overflow: "hidden",
      }}
    >
      {/* Subtle architectural ledger drafting grid behind 3D canvas */}
      {showLedgerGrid && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(to right, rgba(17,17,17,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,17,17,0.04) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            pointerEvents: "none",
          }}
        />
      )}

      {/* Bright Studio 3D Stage (single lean ThreeCanvas, 512px shadow map, 12-seg cylinders) */}
      <ThreeCanvas
        width={width}
        height={height}
        orthographic
        shadows
        dpr={1}
        gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
        style={{ position: "absolute", inset: 0 }}
      >
        <color attach="background" args={["#F5F3EC"]} />
        <BrightStudioSetup3D exposure={1.52} envIntensity={1.18} />
        <CamSync pos={cam.pos} zoom={cam.zoom * zoomScale} target={TARGET_CENTER} />

        {/* Bright Neutral Studio Lighting */}
        <ambientLight intensity={0.82} color="#FFFDF8" />
        <hemisphereLight args={["#FFFFFF", "#E8E4D8", 0.78]} />
        <directionalLight
          position={[9, 15, 10]}
          intensity={1.55}
          color="#FFFBF2"
          castShadow
          shadow-mapSize-width={512}
          shadow-mapSize-height={512}
          shadow-camera-near={1}
          shadow-camera-far={40}
          shadow-camera-left={-9}
          shadow-camera-right={9}
          shadow-camera-top={9}
          shadow-camera-bottom={-9}
          shadow-bias={-0.0005}
        />
        <directionalLight position={[-10, 8, -6]} intensity={0.55} color="#FAFAF7" />

        {/* Porcelain Studio Floor Plane */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
          <planeGeometry args={[48, 48]} />
          <meshStandardMaterial color="#F6F4ED" roughness={0.92} metalness={0.0} />
        </mesh>

        {/* Central Architectural Plinth & Fulcrum Pedestal */}
        <group position={[0, 0, 0]}>
          {/* Wide Matte Ivory Base Slab */}
          <mesh position={[0, 0.16, 0]} castShadow receiveShadow>
            <boxGeometry args={[9.4, 0.32, 4.4]} />
            <meshStandardMaterial color="#ECE9DF" roughness={0.78} metalness={0.05} />
            <Edges threshold={15} color="#262626" />
          </mesh>

          {/* Signal Red Ledger Strip along Front Plinth */}
          <mesh position={[0, 0.16, 2.22]}>
            <boxGeometry args={[8.8, 0.08, 0.04]} />
            <meshStandardMaterial color="#D7261E" roughness={0.5} />
          </mesh>

          {/* Fulcrum Center Pillar (Matte Charcoal Anodized Steel) */}
          <mesh position={[0, 0.85, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.15, 1.1, 1.35]} />
            <meshStandardMaterial color="#252830" roughness={0.5} metalness={0.3} />
            <Edges threshold={15} color="#111111" />
          </mesh>

          {/* Pivot Axle Pin (12-seg cylinder) */}
          <mesh position={[0, 1.36, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.24, 0.24, 1.56, 12]} />
            <meshStandardMaterial color="#D7261E" roughness={0.42} metalness={0.2} />
          </mesh>

          {/* Tilting Scale Beam Group */}
          <group position={[0, 1.42, 0]} rotation={[0, 0, beamTilt]}>
            {/* Heavy Steel Balance Beam */}
            <mesh position={[0, 0, 0]} castShadow receiveShadow>
              <boxGeometry args={[7.4, 0.26, 0.86]} />
              <meshStandardMaterial color="#2C3038" roughness={0.48} metalness={0.35} />
              <Edges threshold={15} color="#111111" />
            </mesh>

            {/* Crimson Power Conduit Rail Along Front of Beam */}
            <mesh position={[0, 0.16, 0.34]}>
              <boxGeometry args={[6.4, 0.07, 0.07]} />
              <meshStandardMaterial color="#D7261E" roughness={0.4} />
            </mesh>

            {/* Kinetic Cash/Power Transfer Pucks gliding right-to-left (12-seg cylinders) */}
            {[pulse0, pulse1].map((pt, idx) => (
              <mesh key={idx} position={[interpolate(pt, [0, 1], [-2.9, 2.9]), 0.22, 0.34]} castShadow>
                <cylinderGeometry args={[0.13, 0.13, 0.12, 12]} />
                <meshStandardMaterial color={idx === 0 ? "#D7261E" : "#181B22"} roughness={0.35} />
              </mesh>
            ))}

            {/* LEFT PAN: Upfront GPU Server Racks + 3D Brass Debt Bond Counterweights */}
            <group position={[-2.65, 0.22, 0]}>
              {/* Steel Tray */}
              <mesh position={[0, 0, 0]} castShadow receiveShadow>
                <boxGeometry args={[3.0, 0.18, 2.8]} />
                <meshStandardMaterial color="#383D47" roughness={0.55} metalness={0.25} />
                <Edges threshold={15} color="#111111" />
              </mesh>

              {/* 3 Matte-Black GPU Server Rack Towers */}
              {[-0.75, 0.0, 0.75].map((rx, idx) => (
                <group key={idx} position={[rx, 1.15, -0.35]}>
                  <mesh castShadow receiveShadow>
                    <boxGeometry args={[0.62, 2.1, 1.25]} />
                    <meshStandardMaterial color="#1F232B" roughness={0.5} metalness={0.35} />
                    <Edges threshold={15} color="#101216" />
                  </mesh>
                  {/* Brushed Silver Server Blade Louvers */}
                  {[-0.65, -0.25, 0.15, 0.55].map((ly, j) => (
                    <mesh key={j} position={[0, ly, 0.64]}>
                      <boxGeometry args={[0.5, 0.16, 0.03]} />
                      <meshStandardMaterial color="#A8AEB8" roughness={0.4} metalness={0.5} />
                    </mesh>
                  ))}
                  {/* Matte Signal Red Top Cap Bar (zero neon glow) */}
                  <mesh position={[0, 1.07, 0]}>
                    <boxGeometry args={[0.62, 0.07, 1.25]} />
                    <meshStandardMaterial color="#D7261E" roughness={0.45} />
                  </mesh>
                </group>
              ))}

              {/* Cooling Chiller Fan Rotor Pair Mounted on Rack Top */}
              {[-0.45, 0.45].map((fx, idx) => (
                <group key={idx} position={[fx, 2.28, -0.35]} rotation={[0, fanSpin * (idx === 0 ? 1 : -1), 0]}>
                  <mesh castShadow>
                    <cylinderGeometry args={[0.28, 0.28, 0.08, 12]} />
                    <meshStandardMaterial color="#D0D4DA" roughness={0.45} metalness={0.4} />
                  </mesh>
                  <mesh position={[0, 0.05, 0]}>
                    <boxGeometry args={[0.48, 0.03, 0.08]} />
                    <meshStandardMaterial color="#1A1D24" roughness={0.5} />
                  </mesh>
                  <mesh position={[0, 0.05, 0]} rotation={[0, Math.PI / 2, 0]}>
                    <boxGeometry args={[0.48, 0.03, 0.08]} />
                    <meshStandardMaterial color="#1A1D24" roughness={0.5} />
                  </mesh>
                </group>
              ))}

              {/* 3D Brass/Gold Bond Debt Coin Counterweights (strictly 3D IsoDiorama coins, 12-seg cylinders) */}
              {[
                { x: -0.78, z: 0.85, count: 6 },
                { x: 0.05, z: 0.92, count: 8 },
                { x: 0.84, z: 0.82, count: 5 },
              ].map((stack, sIdx) => (
                <group key={sIdx} position={[stack.x, 0.14, stack.z]}>
                  {Array.from({ length: stack.count }).map((_, cIdx) => (
                    <mesh key={cIdx} position={[0, cIdx * 0.14, 0]} castShadow receiveShadow>
                      <cylinderGeometry args={[0.32, 0.32, 0.11, 12]} />
                      <meshStandardMaterial color="#D4A93A" roughness={0.34} metalness={0.68} />
                    </mesh>
                  ))}
                </group>
              ))}
            </group>

            {/* RIGHT PAN: Multi-Year RPO Backlog Ledger Slabs (Ivory Contracts + Red Bands) */}
            <group position={[2.65, 0.22, 0]}>
              <mesh position={[0, 0, 0]} castShadow receiveShadow>
                <boxGeometry args={[2.8, 0.18, 2.6]} />
                <meshStandardMaterial color="#383D47" roughness={0.55} metalness={0.25} />
                <Edges threshold={15} color="#111111" />
              </mesh>

              {/* Stacked Ivory RPO Contract Slabs (graduated steps representing 12m -> 60m+ conversion) */}
              {[0, 1, 2, 3, 4, 5].map((idx) => {
                const lift = idx === 5 ? Math.sin(localFrame * 0.06) * 0.05 : 0;
                return (
                  <group key={idx} position={[0, 0.24 + idx * 0.28 + lift, 0]}>
                    <mesh castShadow receiveShadow>
                      <boxGeometry args={[2.15, 0.21, 1.85]} />
                      <meshStandardMaterial color="#FAF8F2" roughness={0.82} metalness={0.02} />
                      <Edges threshold={15} color="#2B2B28" />
                    </mesh>
                    {/* Signal Red Contract Strap on top 2 slabs */}
                    {idx >= 4 && (
                      <mesh position={[0, 0.01, 0]}>
                        <boxGeometry args={[0.34, 0.23, 1.89]} />
                        <meshStandardMaterial color="#D7261E" roughness={0.45} />
                      </mesh>
                    )}
                  </group>
                );
              })}

              {/* Small Crimson Wax Seal Disc on Top Contract Slab (12-seg cylinder) */}
              <mesh position={[0.58, 1.98 + Math.sin(localFrame * 0.06) * 0.05, 0.48]} castShadow>
                <cylinderGeometry args={[0.24, 0.26, 0.08, 12]} />
                <meshStandardMaterial color="#C81E17" roughness={0.35} metalness={0.15} />
              </mesh>
            </group>
          </group>
        </group>
      </ThreeCanvas>

      {/* Clean Pre-Settled Editorial Header Strip (zero mid-fade opacity risk on sampled stills) */}
      {showCallouts && (
        <div
          style={{
            position: "absolute",
            top: isPortrait ? 38 : 42,
            left: isPortrait ? 44 : 76,
            right: isPortrait ? 44 : 76,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            pointerEvents: "none",
            opacity: headerAlpha,
          }}
        >
          <div
            style={{
              backgroundColor: "#FAFAF7",
              border: "2.5px solid #111111",
              boxShadow: "6px 6px 0 rgba(17,17,17,0.12)",
              padding: isPortrait ? "12px 18px" : "14px 22px",
              maxWidth: isPortrait ? 960 : 940,
            }}
          >
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: isPortrait ? 15 : 14,
                fontWeight: 800,
                letterSpacing: "0.1em",
                color: NBE_COLORS.red,
                marginBottom: 4,
              }}
            >
              {kicker}
            </div>
            <div
              style={{
                fontFamily: NBE_FONTS.condensed,
                fontSize: isPortrait ? 34 : 38,
                fontWeight: 900,
                lineHeight: 1.05,
                color: NBE_COLORS.ink,
              }}
            >
              {title}
            </div>
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: isPortrait ? 15 : 14,
                fontWeight: 700,
                color: "#4B4B48",
                marginTop: 5,
              }}
            >
              {subtitle}
            </div>
          </div>
        </div>
      )}

      {/* Optional Kinetic Editorial Callout Layer (spidol arrows, roughjs markers, stamp) */}
      {editorialLayer && (
        <DioramaEditorialLayer
          {...editorialLayer}
          width={width}
          height={height}
          localFrame={localFrame}
        />
      )}
    </div>
  );
};
