import React, { useEffect, useMemo } from "react";
import { Edges } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { DioramaEditorialLayer, type DioramaEditorialLayerProps } from "../../../components/nbe/DioramaEditorialLayer";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";

export type IslandDomainDioramaMode = "toll_concrete" | "renewal_cliff";

export interface IslandDomainDioramaProps {
  width?: number;
  height?: number;
  mode?: IslandDomainDioramaMode;
  title?: string;
  subtitle?: string;
  startFrame?: number;
  sweepDurationFrames?: number;
  zoomScale?: number;
  showCallouts?: boolean;
  showLedgerGrid?: boolean;
  editorialLayer?: Omit<DioramaEditorialLayerProps, "width" | "height" | "localFrame">;
}

const TARGET_CENTER: [number, number, number] = [0.2, 1.4, 0.0];
const GROUP_OFFSET: [number, number, number] = [0, -0.45, 0];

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

function computeCamera(localFrame: number, totalFrames: number, mode: IslandDomainDioramaMode) {
  const t = Math.max(0, Math.min(1, localFrame / Math.max(1, totalFrames)));
  const s1 = Easing.out(Easing.cubic)(Math.min(1, t / 0.34));
  const s2 = Easing.inOut(Easing.sin)(Math.max(0, Math.min(1, (t - 0.34) / 0.36)));
  const s3 = Easing.inOut(Easing.cubic)(Math.max(0, (t - 0.7) / 0.3));
  if (mode === "renewal_cliff") {
    return {
      pos: [
        interpolate(s1, [0, 1], [13.2, 11.0]) + interpolate(s2, [0, 1], [0, -1.6]) + interpolate(s3, [0, 1], [0, 0.9]),
        interpolate(s1, [0, 1], [9.2, 8.0]) + interpolate(s2, [0, 1], [0, -0.4]) + interpolate(s3, [0, 1], [0, 0.3]),
        interpolate(s1, [0, 1], [16.0, 13.8]) + interpolate(s2, [0, 1], [0, -1.0]) + interpolate(s3, [0, 1], [0, 0.6]),
      ] as [number, number, number],
      zoom: interpolate(s1, [0, 1], [62, 70]) + interpolate(s2, [0, 1], [0, 5]) + interpolate(s3, [0, 1], [0, -2]),
    };
  }
  return {
    pos: [
      interpolate(s1, [0, 1], [14.0, 11.4]) + interpolate(s2, [0, 1], [0, -1.8]) + interpolate(s3, [0, 1], [0, 1.0]),
      interpolate(s1, [0, 1], [9.5, 8.1]) + interpolate(s2, [0, 1], [0, -0.5]) + interpolate(s3, [0, 1], [0, 0.35]),
      interpolate(s1, [0, 1], [16.6, 14.0]) + interpolate(s2, [0, 1], [0, -1.1]) + interpolate(s3, [0, 1], [0, 0.7]),
    ] as [number, number, number],
    zoom: interpolate(s1, [0, 1], [61, 70]) + interpolate(s2, [0, 1], [0, 4.5]) + interpolate(s3, [0, 1], [0, -2]),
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
    const mainPx = mainText.length >= 11 ? 56 : 78;
    ctx.font = `900 ${mainPx}px sans-serif`;
    ctx.fillText(mainText, 256, 166, 456);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/** Continuous Studio Gold 3D coins arcing from Tollgate Arch into Anguilla Treasury Vault (90%) + Operator Box (10%). */
const TollCoinArc: React.FC<{
  from: [number, number, number];
  ctrl: [number, number, number];
  to: [number, number, number];
  frame: number;
  count?: number;
  speed?: number;
}> = ({ from, ctrl, to, frame, count = 6, speed = 0.016 }) => (
  <group>
    {Array.from({ length: count }).map((_, i) => {
      const rawT = (frame * speed + i / count) % 1;
      const omt = 1 - rawT;
      const x = omt * omt * from[0] + 2 * omt * rawT * ctrl[0] + rawT * rawT * to[0];
      const y = omt * omt * from[1] + 2 * omt * rawT * ctrl[1] + rawT * rawT * to[1];
      const z = omt * omt * from[2] + 2 * omt * rawT * ctrl[2] + rawT * rawT * to[2];
      const rotY = frame * 0.11 + i * 1.05;
      return (
        <mesh key={i} position={[x, y, z]} rotation={[Math.PI / 2, rotY, 0.2]} castShadow>
          <cylinderGeometry args={[0.25, 0.25, 0.085, 18]} />
          <meshStandardMaterial color="#F5B800" emissive="#A67400" emissiveIntensity={0.42} roughness={0.32} metalness={0.35} />
        </mesh>
      );
    })}
  </group>
);

/** Continuous matte-ivory domain packets gliding along the subsea cable conduit into the crimson tollgate arch. */
const DomainPacketStream: React.FC<{ frame: number; mode: IslandDomainDioramaMode }> = ({ frame, mode }) => {
  const packets = [0, 1, 2, 3, 4];
  return (
    <group>
      {packets.map((idx) => {
        const phase = (frame * 0.013 + idx / packets.length) % 1;
        // In renewal_cliff mode, every 3rd cube (~35%) drops off sideways after hitting the renewal checkpoint
        const isDropped = mode === "renewal_cliff" && idx % 3 === 0 && phase > 0.56;
        const x = isDropped
          ? interpolate(phase, [0.56, 1], [-0.4, -1.6])
          : interpolate(phase, [0, 1], [-5.2, 0.4]);
        const y = isDropped
          ? Math.max(0.28, 0.62 - Math.pow((phase - 0.56) * 2.4, 2) * 0.45)
          : 0.62 + Math.abs(Math.sin(frame * 0.18 + idx * 1.3)) * 0.06;
        const z = isDropped ? interpolate(phase, [0.56, 1], [0.0, 2.5]) : (idx % 2 === 0 ? -0.35 : 0.35);
        return (
          <mesh key={idx} position={[x, y, z]} rotation={[0, isDropped ? phase * 2.4 : 0, 0]} castShadow>
            <boxGeometry args={[0.56, 0.38, 0.56]} />
            <meshStandardMaterial color={isDropped ? "#D7261E" : "#FAFAF7"} roughness={0.36} metalness={0.08} />
            <Edges color="#111111" />
          </mesh>
        );
      })}
    </group>
  );
};

/** Stylized crisp miniature palm tree cluster (lightweight geometry for fast cloud rendering). */
const MiniPalm: React.FC<{ position: [number, number, number]; scale?: number }> = ({ position, scale = 1 }) => (
  <group position={position} scale={scale}>
    <mesh position={[0, 0.52, 0]} rotation={[0.08, 0, 0.06]} castShadow>
      <cylinderGeometry args={[0.07, 0.12, 1.05, 8]} />
      <meshStandardMaterial color="#8B6F4E" roughness={0.8} />
    </mesh>
    {[0, 1.25, 2.5, 3.75, 5.0].map((ang, i) => (
      <mesh key={i} position={[Math.cos(ang) * 0.32, 1.02, Math.sin(ang) * 0.32]} rotation={[0.45, ang, 0.25]} castShadow>
        <boxGeometry args={[0.56, 0.06, 0.22]} />
        <meshStandardMaterial color="#2D7A4E" roughness={0.65} />
      </mesh>
    ))}
  </group>
);

const IslandTollScene: React.FC<{
  localFrame: number;
  totalFrames: number;
  mode: IslandDomainDioramaMode;
}> = ({ localFrame, totalFrames, mode }) => {
  const { fps } = useVideoConfig();
  const buildP = spring({ frame: Math.max(0, localFrame), fps, config: { damping: 18, stiffness: 120 } });
  const runwayGrow = interpolate(localFrame, [24, Math.max(90, totalFrames * 0.65)], [0.55, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const vaultPulse = 1 + Math.sin(localFrame * 0.06) * 0.04;

  const dnsTex = useMemo(() => makePlaqueTexture("IDENTITY DIGITAL", "GLOBAL DNS", "#1A1B1E", "#FFFFFF", "#D7261E"), []);
  const tollTex = useMemo(() => makePlaqueTexture("$160 / 2 YRS", ".AI TOLL", "#D7261E", "#FFFFFF", "#111111"), []);
  const treasuryTex = useMemo(() => makePlaqueTexture("90% CAPTURE", "TREASURY", "#FAFAF7", "#111111", "#D7261E"), []);

  useEffect(() => {
    return () => {
      dnsTex.dispose();
      tollTex.dispose();
      treasuryTex.dispose();
    };
  }, [dnsTex, tollTex, treasuryTex]);

  const cam = computeCamera(localFrame, totalFrames, mode);

  return (
    <>
      <SceneRendererSetup3D exposure={1.24} envIntensity={0.94} />
      <CamSync pos={cam.pos} zoom={cam.zoom} target={TARGET_CENTER} />
      <color attach="background" args={["#F2EFE9"]} />
      <ambientLight intensity={0.85} />
      <directionalLight
        position={[12, 18, 14]}
        intensity={1.55}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-12}
        shadow-camera-right={12}
        shadow-camera-top={12}
        shadow-camera-bottom={-12}
      />
      <directionalLight position={[-10, 8, -8]} intensity={0.55} color="#FFF8EC" />

      <group position={GROUP_OFFSET} scale={0.92 + buildP * 0.08}>
        {/* Giant seamless bright shadow-catcher floor (zero visible floor edges!) */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
          <planeGeometry args={[140, 140]} />
          <shadowMaterial opacity={0.18} />
        </mesh>

        {/* Left: Global DNS Registrar Hub (Hurricane-Proof Cloud Network) */}
        <group position={[-5.1, 0, 0]}>
          <mesh position={[0, 1.05, 0]} castShadow receiveShadow>
            <boxGeometry args={[2.1, 2.1, 2.2]} />
            <meshStandardMaterial color="#23252A" roughness={0.38} metalness={0.25} />
            <Edges color="#111111" />
          </mesh>
          <mesh position={[0, 1.45, 1.12]}>
            <planeGeometry args={[1.76, 0.88]} />
            <meshBasicMaterial map={dnsTex} />
          </mesh>
          {/* Operator 10% side box */}
          <mesh position={[0, 0.42, 2.15]} castShadow receiveShadow>
            <boxGeometry args={[1.3, 0.84, 1.05]} />
            <meshStandardMaterial color="#383B42" roughness={0.45} />
            <Edges color="#111111" />
          </mesh>
        </group>

        {/* Subsea Fiber Conduit + Coral Causeway connecting Global DNS to Island */}
        <mesh position={[-2.2, 0.14, 0]} receiveShadow castShadow>
          <boxGeometry args={[4.4, 0.28, 1.7]} />
          <meshStandardMaterial color="#E5DFD2" roughness={0.75} />
          <Edges color="#111111" />
        </mesh>
        {[-0.35, 0.35].map((zOff, i) => (
          <mesh key={i} position={[-2.2, 0.32, zOff]} castShadow>
            <boxGeometry args={[4.6, 0.12, 0.22]} />
            <meshStandardMaterial color="#1B1D21" roughness={0.4} metalness={0.3} />
          </mesh>
        ))}

        {/* Center: Monumental Signal Red & White .AI Tollgate Arch */}
        <group position={[0.1, 0, 0]}>
          {/* Left & Right Pillars */}
          <mesh position={[0, 1.35, -1.05]} castShadow receiveShadow>
            <boxGeometry args={[0.55, 2.7, 0.55]} />
            <meshStandardMaterial color="#FAFAF7" roughness={0.35} />
            <Edges color="#111111" />
          </mesh>
          <mesh position={[0, 1.35, 1.05]} castShadow receiveShadow>
            <boxGeometry args={[0.55, 2.7, 0.55]} />
            <meshStandardMaterial color="#FAFAF7" roughness={0.35} />
            <Edges color="#111111" />
          </mesh>
          {/* Signal Red Overhead Gantry Beam */}
          <mesh position={[0, 2.85, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.85, 0.72, 2.95]} />
            <meshStandardMaterial color="#D7261E" roughness={0.32} metalness={0.08} />
            <Edges color="#111111" />
          </mesh>
          <mesh position={[0.44, 2.85, 0]} rotation={[0, Math.PI / 2, 0]}>
            <planeGeometry args={[1.95, 0.62]} />
            <meshBasicMaterial map={tollTex} />
          </mesh>
        </group>

        {/* Right: Sunlit Tabletop Coral Island Platform (Anguilla) */}
        <group position={[3.35, 0, 0]}>
          {/* Bright shallow coral sand base */}
          <mesh position={[0, 0.22, 0]} receiveShadow castShadow>
            <cylinderGeometry args={[3.15, 3.45, 0.44, 24]} />
            <meshStandardMaterial color="#F4ECDC" roughness={0.82} />
            <Edges color="#111111" />
          </mesh>
          {/* Raised interior greenery pad */}
          <mesh position={[-0.25, 0.48, -0.35]} receiveShadow castShadow>
            <cylinderGeometry args={[2.1, 2.35, 0.16, 20]} />
            <meshStandardMaterial color="#91B686" roughness={0.85} />
          </mesh>

          {/* Expanding Clayton J. Lloyd Airport Runway Strip (5,358 -> 7,000 ft) */}
          <group position={[0.1, 0.52, 1.25]}>
            <mesh scale={[runwayGrow, 1, 1]} receiveShadow castShadow>
              <boxGeometry args={[3.9, 0.12, 0.92]} />
              <meshStandardMaterial color="#303339" roughness={0.65} />
              <Edges color="#111111" />
            </mesh>
            {/* White runway centerline dashes */}
            {[-1.2, -0.4, 0.4, 1.2].map((dx, di) => (
              <mesh key={di} position={[dx * runwayGrow, 0.08, 0]}>
                <boxGeometry args={[0.42 * runwayGrow, 0.03, 0.1]} />
                <meshStandardMaterial color="#FAFAF7" />
              </mesh>
            ))}
          </group>

          {/* Rising Sovereign Treasury Vault Tower */}
          <group position={[0.45, 0.56, -0.65]} scale={[1, vaultPulse, 1]}>
            <mesh position={[0, 1.15, 0]} castShadow receiveShadow>
              <boxGeometry args={[1.95, 2.3, 1.85]} />
              <meshStandardMaterial color="#FAFAF7" roughness={0.32} />
              <Edges color="#111111" />
            </mesh>
            {/* Signal Red roof cap */}
            <mesh position={[0, 2.38, 0]} castShadow>
              <boxGeometry args={[2.12, 0.22, 2.02]} />
              <meshStandardMaterial color="#D7261E" roughness={0.34} />
              <Edges color="#111111" />
            </mesh>
            <mesh position={[0, 1.35, 0.94]}>
              <planeGeometry args={[1.65, 0.82]} />
              <meshBasicMaterial map={treasuryTex} />
            </mesh>
          </group>

          {/* Miniature palms framing island shoreline */}
          <MiniPalm position={[-1.75, 0.52, -0.9]} scale={0.9} />
          <MiniPalm position={[-1.3, 0.52, -1.65]} scale={0.78} />
          <MiniPalm position={[1.95, 0.52, -1.1]} scale={0.85} />
        </group>

        {/* Continuous Mid-Beat 3D Physics: Domain Packets + 90%/10% Gold Coin Arcs */}
        <DomainPacketStream frame={localFrame} mode={mode} />
        <TollCoinArc
          from={[0.25, 2.75, 0]}
          ctrl={[2.1, 4.75, -0.4]}
          to={[3.8, 2.95, -0.65]}
          frame={localFrame}
          count={7}
          speed={0.017}
        />
        <TollCoinArc
          from={[0.0, 2.2, 0.9]}
          ctrl={[-2.5, 3.1, 1.75]}
          to={[-5.1, 0.95, 2.15]}
          frame={localFrame}
          count={3}
          speed={0.013}
        />
      </group>
    </>
  );
};

export const IslandDomainDiorama: React.FC<IslandDomainDioramaProps> = ({
  width = 1920,
  height = 1080,
  mode = "toll_concrete",
  title,
  subtitle,
  startFrame = 0,
  sweepDurationFrames = 260,
  zoomScale = 1,
  showCallouts = true,
  showLedgerGrid = true,
  editorialLayer,
}) => {
  const frame = useCurrentFrame();
  const localFrame = Math.max(0, frame - startFrame);

  return (
    <div style={{ position: "relative", width, height, backgroundColor: "#F2EFE9", overflow: "hidden" }}>
      <div style={{ width: "100%", height: "100%", transform: `scale(${zoomScale})`, transformOrigin: "center center" }}>
        <ThreeCanvas
          width={width}
          height={height}
          shadows
          orthographic
          camera={{ position: [14, 9.5, 16.6], zoom: 62, near: 0.1, far: 120 }}
        >
          <IslandTollScene localFrame={localFrame} totalFrames={sweepDurationFrames} mode={mode} />
        </ThreeCanvas>
      </div>

      {/* Subtle architectural ledger grid over bright tabletop studio */}
      {showLedgerGrid ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            backgroundImage:
              "linear-gradient(to right, rgba(17,17,17,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,17,17,0.05) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
      ) : null}

      {/* Optional top header card */}
      {showCallouts && title ? (
        <div
          style={{
            position: "absolute",
            left: 88,
            top: 96,
            backgroundColor: "rgba(253,253,251,0.94)",
            border: `3px solid ${NBE_COLORS.ink}`,
            borderLeft: `9px solid ${NBE_COLORS.red}`,
            padding: "12px 22px",
            boxShadow: "0 14px 28px rgba(17,17,17,0.16)",
            zIndex: 25,
          }}
        >
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, letterSpacing: 1.8, color: NBE_COLORS.red }}>
            {title}
          </div>
          {subtitle ? (
            <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 28, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 2 }}>
              {subtitle}
            </div>
          ) : null}
        </div>
      ) : null}

      {/* Reusable DioramaEditorialLayer for timed Caveat spidol arrows, stickers, floating mini-chart & stamp */}
      {editorialLayer ? (
        <DioramaEditorialLayer width={width} height={height} localFrame={localFrame} {...editorialLayer} />
      ) : null}
    </div>
  );
};
