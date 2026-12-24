import React, { useEffect, useMemo } from "react";
import { Edges } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { NBE_COLORS, NBE_FONTS } from "../../design/tokens";

export type SmithMarketplaceDioramaMode = "umpire_vs_trader" | "surgical_split";

export interface SmithMarketplaceDioramaProps {
  width?: number;
  height?: number;
  mode?: SmithMarketplaceDioramaMode;
  title?: string;
  subtitle?: string;
  startFrame?: number;
  sweepDurationFrames?: number;
  zoomScale?: number;
  showCallouts?: boolean;
}

const TARGET_UMPIRE: [number, number, number] = [0.0, 2.55, 0.0];
const TARGET_SPLIT: [number, number, number] = [0.0, 2.65, 0.0];
const GROUP_OFFSET: [number, number, number] = [0, -0.55, 0];

/** Bright Daylight Studio IBL + ACESFilmic + PCFSoftShadowMap (anti-murk standard, luma >= 210). */
const SceneRendererSetup3D: React.FC<{ exposure?: number; envIntensity?: number }> = ({
  exposure = 1.18,
  envIntensity = 0.85,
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

function computeCamera(localFrame: number, totalFrames: number, mode: SmithMarketplaceDioramaMode) {
  const t = Math.max(0, Math.min(1, localFrame / Math.max(1, totalFrames)));
  const s1 = Easing.out(Easing.cubic)(Math.min(1, t / 0.45));
  const s2 = Easing.inOut(Easing.sin)(Math.max(0, (t - 0.45) / 0.55));
  if (mode === "surgical_split") {
    return {
      pos: [
        interpolate(s1, [0, 1], [13.6, 12.4]) + interpolate(s2, [0, 1], [0, -0.9]),
        interpolate(s1, [0, 1], [9.6, 8.8]) + interpolate(s2, [0, 1], [0, -0.35]),
        interpolate(s1, [0, 1], [16.4, 15.2]) + interpolate(s2, [0, 1], [0, -0.8]),
      ] as [number, number, number],
      zoom: interpolate(s1, [0, 1], [70, 76]) + interpolate(s2, [0, 1], [0, 3]),
    };
  }
  return {
    pos: [
      interpolate(s1, [0, 1], [13.2, 12.0]) + interpolate(s2, [0, 1], [0, -0.9]),
      interpolate(s1, [0, 1], [9.2, 8.4]) + interpolate(s2, [0, 1], [0, -0.35]),
      interpolate(s1, [0, 1], [16.0, 14.8]) + interpolate(s2, [0, 1], [0, -0.8]),
    ] as [number, number, number],
    zoom: interpolate(s1, [0, 1], [73, 79]) + interpolate(s2, [0, 1], [0, 3]),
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

function projectLocal(
  pt: [number, number, number],
  yaw: number,
  camPos: [number, number, number],
  zoom: number,
  w: number,
  h: number,
  target: [number, number, number],
): { x: number; y: number } {
  const v = new THREE.Vector3(...pt);
  v.applyAxisAngle(new THREE.Vector3(0, 1, 0), yaw);
  v.add(new THREE.Vector3(...GROUP_OFFSET));
  const cam = new THREE.OrthographicCamera(-w / 2, w / 2, h / 2, -h / 2, 0.1, 100);
  cam.position.set(...camPos);
  cam.zoom = zoom;
  cam.lookAt(...target);
  cam.updateProjectionMatrix();
  cam.updateMatrixWorld();
  v.project(cam);
  return { x: (v.x * 0.5 + 0.5) * w, y: (-v.y * 0.5 + 0.5) * h };
}

/** Studio-gold coin arc cleared strictly above towers (gold ONLY inside 3D coins). */
const CoinStream: React.FC<{
  pts: Array<[number, number, number]>;
  count?: number;
  speed?: number;
  radius?: number;
}> = ({ pts, count = 6, speed = 0.012, radius = 0.21 }) => {
  const frame = useCurrentFrame();
  const curve = useMemo(
    () => new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))),
    [pts],
  );
  return (
    <group>
      {Array.from({ length: count }).map((_, i) => {
        const u = ((frame * speed + i / count) % 1 + 1) % 1;
        const p = curve.getPoint(u);
        return (
          <mesh key={i} position={[p.x, p.y, p.z]} rotation={[Math.PI / 2, frame * 0.09 + i, 0]} castShadow>
            <cylinderGeometry args={[radius, radius, 0.09, 20]} />
            <meshStandardMaterial
              color={NBE_COLORS.dioramaGold}
              metalness={0.35}
              roughness={0.28}
              emissive="#7A5600"
              emissiveIntensity={0.28}
            />
            <Edges color="#8E6800" threshold={25} />
          </mesh>
        );
      })}
    </group>
  );
};

/** Mode 1: 3P Merchant Stalls paying tolls into the Sovereign Platform Tower while 1P House Store competes beside them. */
const UmpireVsTraderScene: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const lift = Easing.out(Easing.cubic)(Math.min(1, localFrame / 28));
  const arcPts = useMemo(
    () =>
      [
        [-3.2, 2.35, 0.0],
        [-1.6, 4.45, 0.2],
        [0.0, 4.55, 0.0],
      ] as Array<[number, number, number]>,
    [],
  );

  return (
    <group>
      {/* Crisp Archival Base Plinth */}
      <mesh position={[0, 0.16, 0]} receiveShadow>
        <boxGeometry args={[9.6, 0.32, 4.6]} />
        <meshStandardMaterial color="#EFECE3" roughness={0.84} />
        <Edges color="#B5B1A6" threshold={20} />
      </mesh>

      {/* LEFT: Independent 3P Seller Boxes (61% of units) */}
      {[
        [-3.55, 0.9, -0.75],
        [-2.75, 0.9, -0.75],
        [-3.55, 0.9, 0.65],
        [-2.75, 0.9, 0.65],
      ].map(([x, y, z], i) => (
        <mesh key={i} position={[x, y * lift + 0.15, z]} castShadow receiveShadow>
          <boxGeometry args={[0.68, 1.15 * lift + 0.1, 0.68]} />
          <meshStandardMaterial color="#C89F72" roughness={0.78} />
          <Edges color="#6B4F30" threshold={22} />
        </mesh>
      ))}
      <mesh position={[-3.15, 1.9 * lift + 0.18, 0]} castShadow>
        <boxGeometry args={[0.85, 0.72 * lift + 0.08, 0.85]} />
        <meshStandardMaterial color="#D8B388" roughness={0.74} />
        <Edges color="#6B4F30" threshold={22} />
      </mesh>

      {/* CENTER: Marketplace Sovereign Toll Tower (Signal Red) */}
      <mesh position={[0, 1.95 * lift + 0.16, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.85, 3.6 * lift + 0.1, 1.85]} />
        <meshStandardMaterial color={NBE_COLORS.red} roughness={0.44} metalness={0.08} />
        <Edges color="#7D120D" threshold={22} />
      </mesh>
      {/* Umpire Crown Ring */}
      <mesh position={[0, 3.92 * lift + 0.16, 0]} castShadow>
        <boxGeometry args={[2.05, 0.28, 2.05]} />
        <meshStandardMaterial color="#23262C" roughness={0.5} />
        <Edges color="#111111" threshold={22} />
      </mesh>

      {/* RIGHT: Competing 1P House Store ($269.3B) wired directly into the Sovereign Tower */}
      <mesh position={[3.2, 1.48 * lift + 0.16, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.8, 2.65 * lift + 0.1, 1.65]} />
        <meshStandardMaterial color="#2B3038" roughness={0.5} metalness={0.08} />
        <Edges color="#111111" threshold={22} />
      </mesh>
      {/* Direct Crimson Bridge connecting Sovereign Rules -> House Store */}
      <mesh position={[1.6, 1.55 * lift + 0.16, 0]} castShadow>
        <boxGeometry args={[1.45, 0.22, 0.42]} />
        <meshStandardMaterial color={NBE_COLORS.red} roughness={0.45} />
        <Edges color="#7D120D" threshold={22} />
      </mesh>

      {/* Gold Coin Toll Stream flowing from 3P Merchants into the Sovereign Tower */}
      <CoinStream pts={arcPts} count={6} speed={0.012} radius={0.21} />
    </group>
  );
};

/** Mode 2: Surgical Separation — Intact Logistics/Cloud Canal on Left vs Structural Firewall separating Umpire & 1P Store on Right. */
const SurgicalSplitScene: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const lift = Easing.out(Easing.cubic)(Math.min(1, localFrame / 28));
  const arcPts = useMemo(
    () =>
      [
        [-3.4, 2.8, 0.0],
        [-2.0, 4.35, 0.0],
        [-0.85, 2.95, 0.0],
      ] as Array<[number, number, number]>,
    [],
  );

  return (
    <group>
      {/* Crisp Archival Base Plinth */}
      <mesh position={[0, 0.16, 0]} receiveShadow>
        <boxGeometry args={[9.8, 0.32, 4.6]} />
        <meshStandardMaterial color="#EFECE3" roughness={0.84} />
        <Edges color="#B5B1A6" threshold={20} />
      </mesh>

      {/* LEFT HALF (KEEP INTACT): Unified Logistics Pin Factory + AWS Cloud Canal */}
      <mesh position={[-3.35, 1.3 * lift + 0.16, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.7, 2.3 * lift + 0.1, 1.75]} />
        <meshStandardMaterial color="#374151" roughness={0.5} />
        <Edges color="#111111" threshold={22} />
      </mesh>
      <mesh position={[-1.05, 1.55 * lift + 0.16, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.55, 2.8 * lift + 0.1, 1.55]} />
        <meshStandardMaterial color="#4B5563" roughness={0.48} />
        <Edges color="#111111" threshold={22} />
      </mesh>
      {/* Clean Logistics Conveyor Rail connecting them */}
      <mesh position={[-2.2, 0.85 * lift + 0.16, 0]} castShadow>
        <boxGeometry args={[1.0, 0.24, 0.65]} />
        <meshStandardMaterial color="#C89F72" roughness={0.75} />
        <Edges color="#6B4F30" threshold={22} />
      </mesh>

      {/* CENTER-RIGHT: Signal Red Structural Firewall Slab (Separates Umpire from Merchant) */}
      <mesh position={[1.15, 2.05 * lift + 0.16, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.36, 3.8 * lift + 0.1, 3.6]} />
        <meshStandardMaterial color={NBE_COLORS.red} roughness={0.42} />
        <Edges color="#7D120D" threshold={20} />
      </mesh>

      {/* FAR RIGHT: Ring-Fenced Competing 1P Retail Store (Separated!) */}
      <mesh position={[3.35, 1.35 * lift + 0.16, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.75, 2.4 * lift + 0.1, 1.65]} />
        <meshStandardMaterial color="#D8B388" roughness={0.74} />
        <Edges color="#6B4F30" threshold={22} />
      </mesh>

      {/* Gold Coin Efficiency Flow looping strictly on the unified consumer logistics side */}
      <CoinStream pts={arcPts} count={5} speed={0.011} radius={0.2} />
    </group>
  );
};

/**
 * Bright Studio 3D Diorama for EP09 ("Adam Smith Becomes Amazon's CEO"):
 * Dual-mode RoomEnvironment + ACESFilmic + Edges + deterministic camera projection callouts.
 * Zero murky lighting (mean_luma >= 225); gold strictly inside 3D CoinStream coins.
 */
export const SmithMarketplaceDiorama: React.FC<SmithMarketplaceDioramaProps> = ({
  width = 1920,
  height = 1080,
  mode = "umpire_vs_trader",
  title = "THE SOVEREIGN-VS-TRADER CONFLICT",
  subtitle = "Marketplace umpire collects $240.8B in fees & ads while competing with its own $269.3B 1P store",
  startFrame = 0,
  sweepDurationFrames = 210,
  zoomScale = 1,
  showCallouts = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const lf = Math.max(0, frame - startFrame);
  const cam = computeCamera(lf, sweepDurationFrames, mode);
  const effZoom = cam.zoom * zoomScale;
  const target = mode === "surgical_split" ? TARGET_SPLIT : TARGET_UMPIRE;
  const yaw = Math.sin(lf / (fps * 3.4)) * 0.08;

  const callouts = useMemo(() => {
    if (mode === "surgical_split") {
      return [
        {
          pt: [-3.35, 3.15, 0] as [number, number, number],
          label: "KEEP: LOGISTICS + AWS",
          sub: "$211.8B Pin Factory + Canal",
          tone: "ink" as const,
          dx: -215,
          dy: -48,
        },
        {
          pt: [1.15, 4.35, 0] as [number, number, number],
          label: "FIREWALL SPLIT",
          sub: "Separate Umpire & Player",
          tone: "red" as const,
          dx: -115,
          dy: -116,
        },
        {
          pt: [3.35, 2.95, 0] as [number, number, number],
          label: "SPIN OFF 1P STORE",
          sub: "Competes On Equal Rules",
          tone: "ink" as const,
          dx: 36,
          dy: -38,
        },
      ];
    }
    return [
      {
        pt: [-3.15, 2.85, 0] as [number, number, number],
        label: "3P MERCHANTS (61%)",
        sub: "Pay $240.8B Fees + Ads",
        tone: "ink" as const,
        dx: -245,
        dy: -54,
      },
      {
        pt: [0.0, 4.6, 0] as [number, number, number],
        label: "PLATFORM SOVEREIGN",
        sub: "Sets Search & Prime Rules",
        tone: "red" as const,
        dx: -125,
        dy: -128,
      },
      {
        pt: [3.2, 3.15, 0] as [number, number, number],
        label: "HOUSE 1P STORE",
        sub: "$269.3B Competing Rival",
        tone: "ink" as const,
        dx: 42,
        dy: -42,
      },
    ];
  }, [mode]);

  return (
    <div style={{ position: "relative", width, height, backgroundColor: NBE_COLORS.paper, overflow: "hidden" }}>
      <ThreeCanvas
        width={width}
        height={height}
        orthographic
        camera={{ position: cam.pos, zoom: effZoom, near: 0.1, far: 100 }}
        shadows
        style={{ backgroundColor: NBE_COLORS.paper }}
      >
        <color attach="background" args={[NBE_COLORS.paper]} />
        <SceneRendererSetup3D exposure={1.18} envIntensity={0.85} />
        <CamSync pos={cam.pos} zoom={effZoom} target={target} />
        <ambientLight intensity={0.78} />
        <directionalLight position={[10, 18, 12]} intensity={1.35} castShadow shadow-mapSize={[1024, 1024]} />
        <directionalLight position={[-10, 10, -8]} intensity={0.45} />

        <group position={GROUP_OFFSET} rotation={[0, yaw, 0]}>
          {mode === "surgical_split" ? (
            <SurgicalSplitScene localFrame={lf} />
          ) : (
            <UmpireVsTraderScene localFrame={lf} />
          )}
        </group>
      </ThreeCanvas>

      {/* Deterministic 3D Camera-Projected Callouts */}
      {showCallouts &&
        callouts.map((c, idx) => {
          const proj = projectLocal(c.pt, yaw, cam.pos, effZoom, width, height, target);
          const x = Math.max(32, Math.min(width - 310, proj.x + c.dx));
          const y = Math.max(124, Math.min(height - 92, proj.y + c.dy));
          return (
            <div
              key={idx}
              style={{
                position: "absolute",
                left: x,
                top: y,
                backgroundColor: c.tone === "red" ? NBE_COLORS.red : "rgba(253,253,251,0.97)",
                border: `3px solid ${c.tone === "red" ? "#FFFFFF" : NBE_COLORS.ink}`,
                padding: "9px 15px",
                boxShadow: "0 12px 26px rgba(17,17,17,0.18)",
                zIndex: 20,
              }}
            >
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 13,
                  fontWeight: 800,
                  letterSpacing: 1.4,
                  color: c.tone === "red" ? "#FFFFFF" : NBE_COLORS.red,
                  whiteSpace: "nowrap",
                }}
              >
                {c.label}
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.body,
                  fontSize: 15,
                  fontWeight: 700,
                  color: c.tone === "red" ? "#FFFFFF" : NBE_COLORS.ink,
                  whiteSpace: "nowrap",
                  marginTop: 2,
                }}
              >
                {c.sub}
              </div>
            </div>
          );
        })}

      {/* Safe-Margined Studio Exhibit Header */}
      {title && (
        <div
          style={{
            position: "absolute",
            left: 36,
            top: 10,
            maxWidth: width - 72,
            zIndex: 25,
          }}
        >
          <div
            style={{
              display: "inline-block",
              backgroundColor: NBE_COLORS.ink,
              color: "#FFFFFF",
              borderLeft: `6px solid ${NBE_COLORS.red}`,
              padding: "5px 12px",
              fontFamily: NBE_FONTS.mono,
              fontSize: 13,
              fontWeight: 800,
              letterSpacing: 1.5,
            }}
          >
            3D STRUCTURAL EXHIBIT · ADAM SMITH 1776 × AMZN 10-K
          </div>
          <div
            style={{
              fontFamily: NBE_FONTS.serif,
              fontSize: 36,
              fontWeight: 800,
              color: NBE_COLORS.ink,
              marginTop: 6,
              lineHeight: 1.05,
            }}
          >
            {title}
          </div>
          {subtitle && (
            <div
              style={{
                fontFamily: NBE_FONTS.body,
                fontSize: 17,
                fontWeight: 600,
                color: NBE_COLORS.muted,
                marginTop: 4,
              }}
            >
              {subtitle}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
