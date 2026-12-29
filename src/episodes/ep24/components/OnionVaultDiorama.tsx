import React, { useEffect, useMemo } from "react";
import { Edges } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { DioramaEditorialLayer, type DioramaEditorialLayerProps } from "../../../components/nbe/DioramaEditorialLayer";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";

export type OnionVaultDioramaMode = "chicago_squeeze" | "recondition_loop";

export interface OnionVaultDioramaProps {
  width?: number;
  height?: number;
  mode?: OnionVaultDioramaMode;
  title?: string;
  subtitle?: string;
  startFrame?: number;
  sweepDurationFrames?: number;
  zoomScale?: number;
  showCallouts?: boolean;
  showLedgerGrid?: boolean;
  editorialLayer?: Omit<DioramaEditorialLayerProps, "width" | "height" | "localFrame">;
}

const TARGET_CENTER: [number, number, number] = [0.0, 1.75, 0.0];
const GROUP_OFFSET: [number, number, number] = [0, -0.45, 0];

const SceneRendererSetup3D: React.FC<{ exposure?: number; envIntensity?: number }> = ({
  exposure = 1.24,
  envIntensity = 0.92,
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

function computeCamera(localFrame: number, totalFrames: number, mode: OnionVaultDioramaMode) {
  const t = Math.max(0, Math.min(1, localFrame / Math.max(1, totalFrames)));
  const s1 = Easing.out(Easing.cubic)(Math.min(1, t / 0.35));
  const s2 = Easing.inOut(Easing.sin)(Math.max(0, Math.min(1, (t - 0.35) / 0.35)));
  const s3 = Easing.inOut(Easing.cubic)(Math.max(0, (t - 0.70) / 0.30));
  if (mode === "recondition_loop") {
    return {
      pos: [
        interpolate(s1, [0, 1], [13.6, 11.4]) + interpolate(s2, [0, 1], [0, -1.7]) + interpolate(s3, [0, 1], [0, 0.9]),
        interpolate(s1, [0, 1], [9.4, 8.2]) + interpolate(s2, [0, 1], [0, -0.45]) + interpolate(s3, [0, 1], [0, 0.35]),
        interpolate(s1, [0, 1], [16.4, 14.2]) + interpolate(s2, [0, 1], [0, -1.0]) + interpolate(s3, [0, 1], [0, 0.7]),
      ] as [number, number, number],
      zoom: interpolate(s1, [0, 1], [64, 72]) + interpolate(s2, [0, 1], [0, 4]) + interpolate(s3, [0, 1], [0, -2]),
    };
  }
  return {
    pos: [
      interpolate(s1, [0, 1], [14.2, 11.8]) + interpolate(s2, [0, 1], [0, -1.8]) + interpolate(s3, [0, 1], [0, 1.0]),
      interpolate(s1, [0, 1], [9.6, 8.2]) + interpolate(s2, [0, 1], [0, -0.55]) + interpolate(s3, [0, 1], [0, 0.4]),
      interpolate(s1, [0, 1], [16.8, 14.4]) + interpolate(s2, [0, 1], [0, -1.1]) + interpolate(s3, [0, 1], [0, 0.75]),
    ] as [number, number, number],
    zoom: interpolate(s1, [0, 1], [63, 72]) + interpolate(s2, [0, 1], [0, 4]) + interpolate(s3, [0, 1], [0, -2]),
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
    ctx.font = "800 30px monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(topText, 256, 62, 456);
    const mainPx = mainText.length >= 13 ? 52 : mainText.length >= 9 ? 64 : 80;
    ctx.font = `900 ${mainPx}px sans-serif`;
    ctx.fillText(mainText, 256, 164, 456);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/** Continuous Studio Gold 3D settlement coins arcing from CME Pit to the Short-Seller Vault. */
const SettlementCoinArc: React.FC<{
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
      const rotY = frame * 0.1 + i * 1.1;
      return (
        <mesh key={i} position={[x, y, z]} rotation={[Math.PI / 2, rotY, 0.25]} castShadow>
          <cylinderGeometry args={[0.26, 0.26, 0.09, 20]} />
          <meshStandardMaterial color="#E6AE24" roughness={0.26} metalness={0.82} />
        </mesh>
      );
    })}
  </group>
);

/** Continuous animated freight boxcars shuttling along the Chicago <-> Iowa / CME rail siding. */
const FreightBoxcarLoop: React.FC<{ frame: number; mode: OnionVaultDioramaMode }> = ({ frame, mode }) => {
  const cars = [0, 1, 2];
  return (
    <group>
      {cars.map((idx) => {
        const phase = (frame * 0.011 + idx / cars.length) % 1;
        // Outbound track at z=+1.35, Return loop track at z=-1.35 in recondition_loop
        const isReturn = mode === "recondition_loop" && idx % 2 === 1;
        const x = isReturn
          ? interpolate(phase, [0, 1], [3.3, -3.3])
          : interpolate(phase, [0, 1], [-3.3, 3.3]);
        const z = isReturn ? -1.25 : 1.25;
        const bob = Math.abs(Math.sin(frame * 0.24 + idx * 1.4)) * 0.035;
        const bodyColor = isReturn ? "#D7261E" : "#343942";
        return (
          <group key={idx} position={[x, 0.54 + bob, z]}>
            {/* Railcar chassis */}
            <mesh castShadow receiveShadow>
              <boxGeometry args={[1.38, 0.62, 0.64]} />
              <meshStandardMaterial color={bodyColor} roughness={0.42} metalness={0.18} />
              <Edges color="#111111" />
            </mesh>
            {/* Burlap onion sack load peeking above open gondola / roof hatch */}
            {[-0.36, 0, 0.36].map((ox, oi) => (
              <mesh key={oi} position={[ox, 0.42, 0]} castShadow>
                <sphereGeometry args={[0.17, 12, 10]} />
                <meshStandardMaterial color={isReturn ? "#E2A83B" : "#C89545"} roughness={0.62} metalness={0.05} />
              </mesh>
            ))}
            {/* Steel wheelsets */}
            {[-0.45, 0.45].map((wx, wi) => (
              <mesh key={wi} position={[wx, -0.34, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.13, 0.13, 0.72, 12]} />
                <meshStandardMaterial color="#181A1F" roughness={0.35} metalness={0.6} />
              </mesh>
            ))}
          </group>
        );
      })}
    </group>
  );
};

/** Continuous tumbling white pit order tickets bursting around the CME pit during the 10-cent crash. */
const PitOrderTickets: React.FC<{ frame: number }> = ({ frame }) => (
  <group position={[3.1, 2.2, 0]}>
    {[0, 1, 2, 3].map((i) => {
      const t = (frame * 0.017 + i * 0.25) % 1;
      const angle = i * 1.57 + t * 2.2;
      const radius = 0.55 + Math.sin(t * Math.PI) * 1.15;
      const y = 0.4 + Math.sin(t * Math.PI) * 1.65;
      return (
        <mesh
          key={i}
          position={[Math.cos(angle) * radius, y, Math.sin(angle) * radius]}
          rotation={[t * 2.5, angle, t * 1.8]}
          castShadow
        >
          <boxGeometry args={[0.42, 0.05, 0.28]} />
          <meshStandardMaterial color={i % 2 === 0 ? "#FDFDFB" : "#D7261E"} roughness={0.48} metalness={0.04} />
          <Edges color="#111111" />
        </mesh>
      );
    })}
  </group>
);

const OnionVaultScene: React.FC<{
  mode: OnionVaultDioramaMode;
  localFrame: number;
  sweepFrames: number;
  zoomScale: number;
  fps: number;
}> = ({ mode, localFrame, sweepFrames, zoomScale, fps }) => {
  const cam = computeCamera(localFrame, sweepFrames, mode);
  const vaultP = spring({ frame: localFrame, fps, config: { damping: 14, stiffness: 170, mass: 0.85 } });
  const pitP = spring({ frame: Math.max(0, localFrame - 8), fps, config: { damping: 14, stiffness: 175, mass: 0.85 } });

  const clampBob = Math.sin(localFrame * 0.075) * 0.15;
  const clampRot = Math.sin(localFrame * 0.032) * 0.28;

  const leftPlaque = useMemo(
    () =>
      makePlaqueTexture(
        "CHICAGO COLD STORAGE",
        mode === "recondition_loop" ? "RE-SHIPPING HUB" : "98% LOCKED · 1,000 CARS",
        "#F5F3EE",
        "#111111",
        "#D7261E",
      ),
    [mode],
  );
  const rightPlaque = useMemo(
    () =>
      makePlaqueTexture(
        mode === "recondition_loop" ? "IOWA REPACK SIDING" : "CME MARCH PIT",
        mode === "recondition_loop" ? "60 OUT -> 25 BACK" : "10¢ LOW (-91%)",
        "#181A1F",
        "#FFFFFF",
        "#D7261E",
      ),
    [mode],
  );

  useEffect(
    () => () => {
      leftPlaque.dispose();
      rightPlaque.dispose();
    },
    [leftPlaque, rightPlaque],
  );

  return (
    <>
      <color attach="background" args={["#F5F3EE"]} />
      <SceneRendererSetup3D exposure={1.24} envIntensity={0.92} />
      <CamSync pos={cam.pos} zoom={cam.zoom * zoomScale} target={TARGET_CENTER} />

      {/* Bright Studio Three-Point Lighting Rig (guaranteed mean_luma >= 180) */}
      <hemisphereLight args={["#FFFDF9", "#DDD6C7", 1.18]} />
      <directionalLight
        position={[11, 18, 12]}
        intensity={1.55}
        color="#FFF9F0"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-11}
        shadow-camera-right={11}
        shadow-camera-top={11}
        shadow-camera-bottom={-11}
        shadow-bias={-0.0004}
      />
      <directionalLight position={[-10, 9, -8]} intensity={0.62} color="#F7F3EA" />

      <group position={GROUP_OFFSET}>
        {/* Ground shadow receiver on warm cream studio table */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
          <planeGeometry args={[36, 36]} />
          <shadowMaterial opacity={0.14} />
        </mesh>

        {/* Twin Steel Railroad Siding Connecting Left Vault <-> Right Pit/Iowa */}
        {[-1.25, 1.25].map((rz, rzi) => (
          <group key={rzi} position={[0, 0.08, rz]}>
            <mesh receiveShadow>
              <boxGeometry args={[8.4, 0.08, 0.72]} />
              <meshStandardMaterial color="#D8D1C3" roughness={0.85} />
              <Edges color="#1A1A1A" />
            </mesh>
            {[-0.22, 0.22].map((railOff, roi) => (
              <mesh key={roi} position={[0, 0.07, railOff]}>
                <boxGeometry args={[8.3, 0.06, 0.06]} />
                <meshStandardMaterial color="#252932" roughness={0.35} metalness={0.65} />
              </mesh>
            ))}
          </group>
        ))}

        {/* LEFT PLATFORM — Chicago Cold-Storage Onion Vault (98% Deliverable Lock) */}
        <group position={[-3.2, 0, 0]} scale={[1, Math.max(0.05, vaultP), 1]}>
          {/* Concrete Foundation */}
          <mesh position={[0, 0.35, 0]} castShadow receiveShadow>
            <boxGeometry args={[4.1, 0.7, 3.7]} />
            <meshStandardMaterial color="#E6E1D5" roughness={0.62} metalness={0.05} />
            <Edges color="#1A1A1A" />
          </mesh>
          {/* Archival White Cold-Storage Shed Body */}
          <mesh position={[0, 1.65, -0.1]} castShadow receiveShadow>
            <boxGeometry args={[3.2, 1.9, 2.3]} />
            <meshStandardMaterial color="#F8F7F2" roughness={0.44} metalness={0.05} />
            <Edges color="#181A1F" />
          </mesh>
          {/* Signal Red Heavy Roof Cap */}
          <mesh position={[0, 2.82, -0.1]} castShadow>
            <boxGeometry args={[3.45, 0.44, 2.55]} />
            <meshStandardMaterial color="#D7261E" roughness={0.34} metalness={0.14} />
            <Edges color="#111111" />
          </mesh>
          {/* Twin Vault Loading Bay Doors */}
          {[-0.78, 0.78].map((dx, di) => (
            <mesh key={di} position={[dx, 1.38, 1.08]}>
              <boxGeometry args={[1.08, 1.24, 0.08]} />
              <meshStandardMaterial color="#252932" roughness={0.32} metalness={0.38} />
              <Edges color="#111111" />
            </mesh>
          ))}
          {/* Stacked Burlap Onion Sack Pallets on Front Dock */}
          {[-1.1, -0.55, 0, 0.55, 1.1].map((px, pi) => (
            <mesh key={pi} position={[px, 0.92, 1.48]} castShadow>
              <boxGeometry args={[0.42, 0.34, 0.34]} />
              <meshStandardMaterial color={pi % 2 === 0 ? "#D89E3E" : "#C68831"} roughness={0.68} />
              <Edges color="#1A1A1A" />
            </mesh>
          ))}
          {/* Floating Iron/Brass Padlock Crown Above Vault */}
          <group position={[0, 3.65 + clampBob, -0.1]} rotation={[0, clampRot, 0]}>
            <mesh position={[0, 0.42, 0]} castShadow>
              <torusGeometry args={[0.38, 0.1, 14, 24, Math.PI]} />
              <meshStandardMaterial color="#343942" roughness={0.28} metalness={0.78} />
            </mesh>
            <mesh position={[0, 0.05, 0]} castShadow>
              <boxGeometry args={[0.92, 0.72, 0.34]} />
              <meshStandardMaterial color="#E6AE24" roughness={0.25} metalness={0.82} />
              <Edges color="#111111" />
            </mesh>
          </group>
          {/* Front Plaque */}
          <mesh position={[0, 0.36, 1.88]}>
            <planeGeometry args={[2.95, 0.62]} />
            <meshBasicMaterial map={leftPlaque} />
          </mesh>
        </group>

        {/* CENTER SIGNAL-RED CHOKEPOINT GATE ARCH */}
        <group position={[0, 0, 0]}>
          <mesh position={[0, 0.25, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.25, 0.42, 1.35]} />
            <meshStandardMaterial color="#D7261E" roughness={0.35} metalness={0.14} />
            <Edges color="#111111" />
          </mesh>
          <mesh position={[0, 1.48, 0]} castShadow>
            <boxGeometry args={[0.34, 2.2, 0.34]} />
            <meshStandardMaterial color="#D7261E" roughness={0.34} metalness={0.18} />
            <Edges color="#111111" />
          </mesh>
          <mesh position={[0, 2.66, 0]} castShadow>
            <boxGeometry args={[1.6, 0.32, 0.42]} />
            <meshStandardMaterial color="#181A1F" roughness={0.38} metalness={0.25} />
            <Edges color="#D7261E" />
          </mesh>
        </group>

        {/* RIGHT PLATFORM — CME Octagonal Trading Pit (or Iowa Repack Facility) */}
        <group position={[3.2, 0, 0]} scale={[1, Math.max(0.05, pitP), 1]}>
          {/* Heavy Obsidian Exchange Base */}
          <mesh position={[0, 0.4, 0]} castShadow receiveShadow>
            <boxGeometry args={[4.0, 0.8, 3.7]} />
            <meshStandardMaterial color="#1E2128" roughness={0.44} metalness={0.18} />
            <Edges color="#111111" />
          </mesh>
          {mode === "recondition_loop" ? (
            <>
              {/* Iowa Cleaning & Repacking Shed */}
              <mesh position={[0, 1.55, -0.1]} castShadow receiveShadow>
                <boxGeometry args={[2.95, 1.55, 2.2]} />
                <meshStandardMaterial color="#F2EFE8" roughness={0.48} metalness={0.06} />
                <Edges color="#181A1F" />
              </mesh>
              <mesh position={[0, 2.52, -0.1]} castShadow>
                <boxGeometry args={[3.2, 0.38, 2.45]} />
                <meshStandardMaterial color="#343942" roughness={0.38} metalness={0.22} />
                <Edges color="#D7261E" />
              </mesh>
            </>
          ) : (
            <>
              {/* Stepped Octagonal CME Onion Trading Pit */}
              <mesh position={[0, 1.08, -0.05]} castShadow receiveShadow>
                <cylinderGeometry args={[1.55, 1.72, 0.56, 8]} />
                <meshStandardMaterial color="#2C313B" roughness={0.42} metalness={0.22} />
                <Edges color="#D7261E" />
              </mesh>
              <mesh position={[0, 1.52, -0.05]} castShadow receiveShadow>
                <cylinderGeometry args={[1.18, 1.32, 0.34, 8]} />
                <meshStandardMaterial color="#D7261E" roughness={0.34} metalness={0.16} />
                <Edges color="#111111" />
              </mesh>
              {/* Central Brass Price Ticker Column */}
              <mesh position={[0, 2.52, -0.05]} castShadow>
                <cylinderGeometry args={[0.24, 0.28, 1.75, 12]} />
                <meshStandardMaterial color="#181A1F" roughness={0.35} metalness={0.32} />
                <Edges color="#D7261E" />
              </mesh>
              {/* Stacked 3D Gold Short-Profit Coins on Ticker Crown */}
              {[-0.45, 0, 0.45].map((cx, ci) => (
                <mesh key={ci} position={[cx, 3.6 + ci * 0.12, -0.05]} castShadow>
                  <cylinderGeometry args={[0.32, 0.32, 0.28 + ci * 0.18, 20]} />
                  <meshStandardMaterial color="#E6AE24" roughness={0.25} metalness={0.82} />
                </mesh>
              ))}
            </>
          )}
          {/* Front Plaque */}
          <mesh position={[0, 0.42, 1.88]}>
            <planeGeometry args={[2.95, 0.64]} />
            <meshBasicMaterial map={rightPlaque} />
          </mesh>
        </group>

        {/* Continuous Kinetic 3D Motion: Freight Boxcar Loop + Gold Settlement Coin Arc + Pit Tickets */}
        <FreightBoxcarLoop frame={localFrame} mode={mode} />
        <SettlementCoinArc
          from={[3.0, 3.1, -0.05]}
          ctrl={[0.0, 5.15, 0.55]}
          to={[-3.0, 3.2, -0.1]}
          frame={localFrame}
          count={6}
          speed={0.015}
        />
        {mode === "chicago_squeeze" && <PitOrderTickets frame={localFrame} />}
      </group>
    </>
  );
};

export const OnionVaultDiorama: React.FC<OnionVaultDioramaProps> = ({
  width = 1920,
  height = 1080,
  mode = "chicago_squeeze",
  title = "CHICAGO'S SINGLE-CITY DELIVERY CHOKEPOINT",
  subtitle = "USDA CEA DOCKET 72 · 98% COLD STORAGE LOCK -> IOWA REPACK FLOOD",
  startFrame = 0,
  sweepDurationFrames = 480,
  zoomScale = 1.0,
  showCallouts = true,
  showLedgerGrid = true,
  editorialLayer,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - startFrame);
  const isVertical = height > width;

  return (
    <div style={{ position: "relative", width, height, backgroundColor: NBE_COLORS.paper, overflow: "hidden" }}>
      <ThreeCanvas
        width={width}
        height={height}
        orthographic
        camera={{ position: [14.2, 9.6, 16.8], zoom: 63 * zoomScale, near: 0.1, far: 200 }}
        shadows
      >
        <OnionVaultScene
          mode={mode}
          localFrame={localFrame}
          sweepFrames={sweepDurationFrames}
          zoomScale={zoomScale}
          fps={fps}
        />
      </ThreeCanvas>

      {/* Top Editorial Banner */}
      {showCallouts && (
        <div
          style={{
            position: "absolute",
            top: isVertical ? 265 : 64,
            left: isVertical ? 68 : 78,
            maxWidth: isVertical ? width - 250 : 940,
            backgroundColor: "rgba(253,253,251,0.94)",
            border: `3px solid ${NBE_COLORS.ink}`,
            borderLeft: `9px solid ${NBE_COLORS.red}`,
            padding: isVertical ? "12px 18px" : "14px 22px",
            boxShadow: "0 14px 32px rgba(17,17,17,0.14)",
            zIndex: 18,
          }}
        >
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: isVertical ? 12 : 14, fontWeight: 800, letterSpacing: 1.8, color: NBE_COLORS.red }}>
            {subtitle}
          </div>
          <div style={{ fontFamily: NBE_FONTS.serif, fontSize: isVertical ? 28 : 34, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 1.08, marginTop: 4 }}>
            {title}
          </div>
        </div>
      )}

      {/* Kinetic 3D Editorial Stage Overlay (v5.2/v5.3) */}
      {editorialLayer ? (
        <DioramaEditorialLayer
          width={width}
          height={height}
          localFrame={localFrame}
          showLedgerGrid={editorialLayer.showLedgerGrid ?? showLedgerGrid}
          {...editorialLayer}
        />
      ) : null}
    </div>
  );
};
