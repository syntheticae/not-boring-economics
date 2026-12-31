import React, { useEffect, useMemo } from "react";
import { Edges } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { NBE_COLORS, NBE_FONTS } from "../../design/tokens";

export type PrimeTollDioramaMode = "box_toll" | "capex_vault";

export interface PrimeTollDioramaProps {
  width?: number;
  height?: number;
  mode?: PrimeTollDioramaMode;
  /** Optional editorial header text rendered cleanly above the callout row. */
  title?: string;
  /** Optional concise subtitle beneath title (e.g., filing source tag). */
  subtitle?: string;
  /** Frame offset for local camera sweep and loop animations. */
  startFrame?: number;
  sweepDurationFrames?: number;
  /** Additional orthographic zoom multiplier on top of automatic container scaling. */
  zoomScale?: number;
  /** Toggle 3D-projected SVG leader callouts (default true; set false for tight 9:16 cards). */
  showCallouts?: boolean;
}

const BOX_TOLL_TARGET: [number, number, number] = [0.05, 1.08, -0.05];
const BOX_TOLL_OFFSET: [number, number, number] = [0, -0.24, 0];
const CAPEX_VAULT_TARGET: [number, number, number] = [0.15, 1.48, -0.08];
const CAPEX_VAULT_OFFSET: [number, number, number] = [0, -0.34, 0];

const UP_AXIS = new THREE.Vector3(0, 1, 0);

/** Bright Daylight Studio IBL + ACESFilmic + PCFSoftShadowMap (prevents dark/muddy metalness). */
const SceneRendererSetup3D: React.FC<{ exposure?: number; envIntensity?: number }> = ({
  exposure = 1.12,
  envIntensity = 0.74,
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

/** Deterministic 2-stage orthographic camera sweep shared by R3F sync & SVG leader projection. */
function computeCamera(
  localFrame: number,
  totalFrames: number,
  mode: PrimeTollDioramaMode,
): { pos: [number, number, number]; zoom: number } {
  const t = Math.max(0, Math.min(1, localFrame / Math.max(1, totalFrames)));
  const s1 = Easing.out(Easing.cubic)(Math.min(1, t / 0.45));
  const s2 = Easing.inOut(Easing.sin)(Math.max(0, (t - 0.45) / 0.55));

  if (mode === "capex_vault") {
    return {
      pos: [
        interpolate(s1, [0, 1], [12.6, 11.4]) + interpolate(s2, [0, 1], [0, -1.2]),
        interpolate(s1, [0, 1], [8.8, 8.0]) + interpolate(s2, [0, 1], [0, -0.55]),
        interpolate(s1, [0, 1], [15.8, 14.5]) + interpolate(s2, [0, 1], [0, -0.9]),
      ],
      zoom: interpolate(s1, [0, 1], [88, 95]) + interpolate(s2, [0, 1], [0, 5]),
    };
  }

  return {
    pos: [
      interpolate(s1, [0, 1], [12.4, 11.2]) + interpolate(s2, [0, 1], [0, -1.1]),
      interpolate(s1, [0, 1], [9.2, 8.3]) + interpolate(s2, [0, 1], [0, -0.55]),
      interpolate(s1, [0, 1], [15.2, 13.9]) + interpolate(s2, [0, 1], [0, -0.85]),
    ],
    zoom: interpolate(s1, [0, 1], [90, 97]) + interpolate(s2, [0, 1], [0, 5]),
  };
}

/** Sync ThreeCanvas orthographic camera deterministically on every frame. */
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

/** Project a group-local 3D anchor exactly onto 2D screen pixels (0% miss rate). */
function projectLocal(
  pt: [number, number, number],
  yaw: number,
  camPos: [number, number, number],
  zoom: number,
  w: number,
  h: number,
  target: [number, number, number],
  groupOffset: [number, number, number],
): { x: number; y: number } {
  const v = new THREE.Vector3(...pt);
  v.applyAxisAngle(UP_AXIS, yaw);
  v.add(new THREE.Vector3(...groupOffset));

  const cam = new THREE.OrthographicCamera(-w / 2, w / 2, h / 2, -h / 2, 0.1, 100);
  cam.position.set(...camPos);
  cam.zoom = zoom;
  cam.lookAt(...target);
  cam.updateProjectionMatrix();
  cam.updateMatrixWorld();

  v.project(cam);
  return {
    x: (v.x * 0.5 + 0.5) * w,
    y: (-v.y * 0.5 + 0.5) * h,
  };
}

/** Shared bright daylight studio 3-point + hemisphere lighting rig (guarantees mean_luma >= 180). */
const StudioLights: React.FC = () => (
  <>
    <hemisphereLight args={["#FFFFFF", "#EBF0F6", 1.38]} />
    <directionalLight
      position={[11, 18, 13]}
      intensity={1.95}
      color="#FFFBF2"
      castShadow
      shadow-mapSize={[2048, 2048]}
      shadow-camera-near={1}
      shadow-camera-far={50}
      shadow-camera-left={-11}
      shadow-camera-right={11}
      shadow-camera-top={11}
      shadow-camera-bottom={-11}
      shadow-bias={-0.0004}
      shadow-normalBias={0.02}
    />
    <directionalLight position={[-11, 10, -8]} intensity={1.0} color="#DCE9F8" />
    <directionalLight position={[0, 7, -14]} intensity={0.72} color="#FFFFFF" />
  </>
);

/** Reusable unbranded corrugated kraft parcel box with tape seams and tiny red shipping tag. */
const KraftParcel: React.FC<{
  size: [number, number, number];
  position: [number, number, number];
  rotation?: [number, number, number];
  openFlaps?: boolean;
  labelSide?: "front" | "top";
}> = ({ size, position, rotation = [0, 0, 0], openFlaps = false, labelSide = "front" }) => {
  const [sx, sy, sz] = size;
  return (
    <group position={position} rotation={rotation}>
      {/* Main corrugated kraft body */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[sx, sy, sz]} />
        <meshStandardMaterial color={NBE_COLORS.dioramaBox} roughness={0.78} />
        <Edges threshold={18} color={NBE_COLORS.dioramaEdge} />
      </mesh>
      {/* Subtle corrugated seam ridge around middle */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[sx + 0.012, 0.028, sz + 0.012]} />
        <meshStandardMaterial color="#C68E4E" roughness={0.82} />
      </mesh>
      {/* Matte cream kraft packing tape strip along front & top */}
      <mesh position={[0, sy / 2 + 0.006, 0]}>
        <boxGeometry args={[sx * 0.24, 0.012, sz + 0.018]} />
        <meshStandardMaterial color="#F1DFC1" roughness={0.58} />
      </mesh>
      {!openFlaps && (
        <mesh position={[0, sy * 0.34, sz / 2 + 0.007]}>
          <boxGeometry args={[sx * 0.24, sy * 0.34, 0.012]} />
          <meshStandardMaterial color="#F1DFC1" roughness={0.58} />
        </mesh>
      )}
      {!openFlaps && (
        <mesh position={[0, sy * 0.34, -sz / 2 - 0.007]}>
          <boxGeometry args={[sx * 0.24, sy * 0.34, 0.012]} />
          <meshStandardMaterial color="#F1DFC1" roughness={0.58} />
        </mesh>
      )}
      {/* Crisp white shipping receipt patch + blank Signal Red toll tag accent */}
      {labelSide === "front" ? (
        <group position={[sx * 0.22, 0.02, sz / 2 + 0.008]}>
          <mesh>
            <boxGeometry args={[sx * 0.32, sy * 0.38, 0.012]} />
            <meshStandardMaterial color="#FDFDFB" roughness={0.52} />
            <Edges threshold={25} color="#CBD5E1" />
          </mesh>
          <mesh position={[0, sy * 0.1, 0.008]}>
            <boxGeometry args={[sx * 0.22, sy * 0.075, 0.008]} />
            <meshStandardMaterial color={NBE_COLORS.red} roughness={0.4} />
          </mesh>
          <mesh position={[0, -sy * 0.03, 0.008]}>
            <boxGeometry args={[sx * 0.24, sy * 0.04, 0.006]} />
            <meshStandardMaterial color="#334155" roughness={0.6} />
          </mesh>
          <mesh position={[-sx * 0.04, -sy * 0.1, 0.008]}>
            <boxGeometry args={[sx * 0.16, sy * 0.03, 0.006]} />
            <meshStandardMaterial color="#64748B" roughness={0.6} />
          </mesh>
        </group>
      ) : (
        <group position={[sx * 0.24, sy / 2 + 0.01, sz * 0.18]}>
          <mesh>
            <boxGeometry args={[sx * 0.28, 0.012, sz * 0.28]} />
            <meshStandardMaterial color="#FDFDFB" roughness={0.52} />
          </mesh>
          <mesh position={[0, 0.008, -sz * 0.05]}>
            <boxGeometry args={[sx * 0.2, 0.008, sz * 0.06]} />
            <meshStandardMaterial color={NBE_COLORS.red} roughness={0.4} />
          </mesh>
        </group>
      )}
      {/* Optional popped-open hero box flaps revealing clean stacked thermal receipts */}
      {openFlaps && (
        <>
          <mesh
            position={[0, sy / 2 + sz * 0.18, sz * 0.64]}
            rotation={[0.92, 0, 0]}
            castShadow
          >
            <boxGeometry args={[sx, 0.03, sz * 0.44]} />
            <meshStandardMaterial color="#E6B676" roughness={0.76} />
            <Edges threshold={18} color={NBE_COLORS.dioramaEdge} />
          </mesh>
          <mesh
            position={[0, sy / 2 + sz * 0.18, -sz * 0.64]}
            rotation={[-0.92, 0, 0]}
            castShadow
          >
            <boxGeometry args={[sx, 0.03, sz * 0.44]} />
            <meshStandardMaterial color="#E6B676" roughness={0.76} />
            <Edges threshold={18} color={NBE_COLORS.dioramaEdge} />
          </mesh>
          <mesh
            position={[-sx * 0.6, sy / 2 + sx * 0.12, 0]}
            rotation={[0, 0, 0.72]}
            castShadow
          >
            <boxGeometry args={[sx * 0.34, 0.028, sz * 0.96]} />
            <meshStandardMaterial color="#D59D5A" roughness={0.78} />
            <Edges threshold={18} color={NBE_COLORS.dioramaEdge} />
          </mesh>
          <mesh
            position={[sx * 0.6, sy / 2 + sx * 0.12, 0]}
            rotation={[0, 0, -0.72]}
            castShadow
          >
            <boxGeometry args={[sx * 0.34, 0.028, sz * 0.96]} />
            <meshStandardMaterial color="#D59D5A" roughness={0.78} />
            <Edges threshold={18} color={NBE_COLORS.dioramaEdge} />
          </mesh>
          {/* Crisp stacked ivory receipt slabs tucked neatly inside open bait box */}
          {[0, 0.08, 0.16].map((ry, ri) => (
            <mesh
              key={ri}
              position={[ri * 0.03 - 0.03, sy / 2 + 0.05 + ry, 0]}
              rotation={[0, (ri - 1) * 0.08, 0]}
              castShadow
            >
              <boxGeometry args={[sx * 0.72, 0.06, sz * 0.72]} />
              <meshStandardMaterial color={ri === 2 ? "#FFFFFF" : "#F3F1EB"} roughness={0.54} />
              <Edges threshold={20} color="#64748B" />
            </mesh>
          ))}
          {/* Tiny red receipt stripe on top sheet */}
          <mesh position={[0.02, sy / 2 + 0.245, 0.12]} rotation={[0, 0.08, 0]}>
            <boxGeometry args={[sx * 0.52, 0.012, 0.1]} />
            <meshStandardMaterial color={NBE_COLORS.red} roughness={0.38} />
          </mesh>
        </>
      )}
    </group>
  );
};

/** Stack of gleaming Studio Gold coins (#F5B800 / #FFD43B — strictly inside IsoDiorama). */
const GoldCoinStack: React.FC<{
  position: [number, number, number];
  count: number;
  radius?: number;
  stepY?: number;
  frame: number;
  bobTop?: boolean;
}> = ({ position, count, radius = 0.28, stepY = 0.088, frame, bobTop = false }) => (
  <group position={position}>
    {Array.from({ length: count }, (_, i) => {
      const topFloat = bobTop && i === count - 1 ? Math.sin(frame / 13 + position[0]) * 0.045 : 0;
      const isBright = i % 2 === 0;
      return (
        <mesh
          key={i}
          position={[
            Math.sin(i * 1.9) * 0.015,
            0.036 + i * stepY + topFloat,
            Math.cos(i * 1.4) * 0.015,
          ]}
          rotation={[0, i * 0.42, 0]}
          castShadow
          receiveShadow
        >
          <cylinderGeometry args={[radius, radius, stepY * 0.76, 20]} />
          <meshStandardMaterial
            color={isBright ? NBE_COLORS.dioramaGoldBright : NBE_COLORS.dioramaGold}
            roughness={0.21}
            metalness={0.72}
            emissive="#D99B00"
            emissiveIntensity={0.14}
          />
          <Edges threshold={26} color="#8C6200" />
        </mesh>
      );
    })}
  </group>
);

/** Curved elevated arc carrying bright Studio Gold coins from tollbooth/servers into value stacks. */
const GoldFlowArc: React.FC<{
  points: [number, number, number][];
  frame: number;
  coinCount?: number;
  speed?: number;
  railColor?: string;
  coinRadius?: number;
}> = ({
  points,
  frame,
  coinCount = 9,
  speed = 0.011,
  railColor = NBE_COLORS.red,
  coinRadius = 0.145,
}) => {
  const { curve, tube, arrow } = useMemo(() => {
    const c = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
    const t = new THREE.TubeGeometry(c, 52, 0.038, 8, false);
    const ap = c.getPointAt(0.62);
    const tan = c.getTangentAt(0.62).normalize();
    return {
      curve: c,
      tube: t,
      arrow: { p: ap, q: new THREE.Quaternion().setFromUnitVectors(UP_AXIS, tan) },
    };
  }, [points]);

  useEffect(() => {
    return () => {
      tube.dispose();
    };
  }, [tube]);

  return (
    <group>
      <mesh geometry={tube}>
        <meshStandardMaterial
          color={railColor}
          roughness={0.4}
          emissive={railColor}
          emissiveIntensity={0.16}
          transparent
          opacity={0.78}
        />
      </mesh>
      <mesh
        position={[arrow.p.x, arrow.p.y, arrow.p.z]}
        quaternion={arrow.q}
        castShadow
      >
        <coneGeometry args={[0.11, 0.25, 10]} />
        <meshStandardMaterial color={railColor} roughness={0.36} />
        <Edges threshold={22} color={NBE_COLORS.dioramaEdge} />
      </mesh>
      {Array.from({ length: coinCount }, (_, i) => {
        const u = ((frame * speed + i / coinCount) % 1 + 1) % 1;
        const p = curve.getPointAt(u);
        const bob = Math.sin(u * Math.PI * 6 + i * 0.9) * 0.035;
        const s = 0.62 + 0.38 * Math.min(1, u * 5, (1 - u) * 5);
        return (
          <mesh
            key={i}
            position={[p.x, p.y + bob, p.z]}
            rotation={[0.22 * Math.sin(frame * 0.06 + i), frame * 0.08 + i * 0.5, Math.PI / 2]}
            scale={s}
            castShadow
          >
            <cylinderGeometry args={[coinRadius, coinRadius, coinRadius * 0.34, 18]} />
            <meshStandardMaterial
              color={NBE_COLORS.dioramaGoldBright}
              roughness={0.2}
              metalness={0.74}
              emissive="#D99B00"
              emissiveIntensity={0.18}
            />
            <Edges threshold={25} color="#8C6200" />
          </mesh>
        );
      })}
    </group>
  );
};

/** Mode A: Amazon-style kraft parcel landing pad, editorial tollbooth arch, sliding conveyor, auction pillars & gold coins. */
const BoxTollScene: React.FC<{
  frame: number;
  yaw: number;
  camPos: [number, number, number];
  zoom: number;
}> = ({ frame, yaw, camPos, zoom }) => {
  const pulse = 1 + Math.sin(frame / 11) * 0.04;
  const gateTilt = -0.18 + Math.sin(frame / 17) * 0.09;
  const conveyorStart = -3.75;
  const conveyorEnd = 2.65;
  const conveyorSpan = conveyorEnd - conveyorStart;
  const parcelCount = 4;

  const arcPoints = useMemo<[number, number, number][]>(
    () => [
      [0.32, 2.78, -0.18],
      [1.22, 3.55, -0.42],
      [2.28, 3.15, -0.68],
      [2.98, 2.02, -0.58],
    ],
    [],
  );

  return (
    <>
      <SceneRendererSetup3D exposure={1.12} envIntensity={0.74} />
      <CamSync pos={camPos} zoom={zoom} target={BOX_TOLL_TARGET} />
      <StudioLights />

      <group rotation={[0, yaw, 0]} position={BOX_TOLL_OFFSET}>
        {/* Architectural base slab */}
        <mesh position={[0, -0.3, 0]} receiveShadow>
          <boxGeometry args={[10.4, 0.6, 6.8]} />
          <meshStandardMaterial color={NBE_COLORS.dioramaSlab} roughness={0.82} />
          <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
        </mesh>
        {/* Bright studio floorplate */}
        <mesh position={[0, 0.04, 0]} receiveShadow>
          <boxGeometry args={[9.9, 0.08, 6.3]} />
          <meshStandardMaterial color={NBE_COLORS.dioramaFloor} roughness={0.74} />
          <Edges threshold={15} color="#CBD5E1" />
        </mesh>

        {/* Drafting floor grid */}
        {[-3.6, -1.8, 0, 1.8, 3.6].map((vx, i) => (
          <mesh key={`bx-${i}`} position={[vx, 0.083, 0]}>
            <boxGeometry args={[0.022, 0.005, 5.9]} />
            <meshBasicMaterial color="#DCD7CB" />
          </mesh>
        ))}
        {[-2.0, 0, 2.0].map((vz, i) => (
          <mesh key={`bz-${i}`} position={[0, 0.083, vz]}>
            <boxGeometry args={[9.4, 0.005, 0.022]} />
            <meshBasicMaterial color="#DCD7CB" />
          </mesh>
        ))}

        {/* LEFT: Matte Cream/Slate Parcel Landing Pad + Hero Open Kraft Shipping Box ("THE BAIT") */}
        <group position={[-2.95, 0.08, 0.85]}>
          <mesh position={[0, 0.11, 0]} castShadow receiveShadow>
            <boxGeometry args={[2.55, 0.22, 2.55]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.54} />
            <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
          </mesh>
          {/* Slate landing-zone inlay plate */}
          <mesh position={[0, 0.23, 0]} receiveShadow>
            <boxGeometry args={[2.12, 0.03, 2.12]} />
            <meshStandardMaterial color="#E2E8F0" roughness={0.62} />
            <Edges threshold={18} color="#94A3B8" />
          </mesh>
          {/* Corner crimson landing chevrons */}
          {[
            [-0.86, -0.86],
            [0.86, -0.86],
            [-0.86, 0.86],
            [0.86, 0.86],
          ].map(([cx, cz], ci) => (
            <mesh key={ci} position={[cx, 0.25, cz]}>
              <boxGeometry args={[0.24, 0.022, 0.24]} />
              <meshStandardMaterial color={NBE_COLORS.red} roughness={0.4} />
            </mesh>
          ))}
          {/* Subtle pulsing target collar */}
          <mesh position={[0, 0.252, 0]} rotation={[Math.PI / 2, 0, 0]} scale={pulse}>
            <torusGeometry args={[0.88, 0.028, 8, 40]} />
            <meshStandardMaterial
              color={NBE_COLORS.red}
              emissive={NBE_COLORS.red}
              emissiveIntensity={0.22}
              roughness={0.36}
            />
          </mesh>
          {/* Hero opened corrugated kraft shipping box */}
          <KraftParcel
            size={[1.38, 1.05, 1.18]}
            position={[0, 0.77, 0]}
            rotation={[0, 0.28, 0]}
            openFlaps
          />
          {/* Small companion sealed box tucked on front corner */}
          <KraftParcel
            size={[0.62, 0.44, 0.56]}
            position={[-0.78, 0.46, 0.78]}
            rotation={[0, -0.22, 0]}
          />
        </group>

        {/* BACK/CENTER: Elevated Parcel Conveyor Track running Left -> Right through Tollbooth */}
        <group position={[0, 0.08, -0.18]}>
          {/* Support steel legs */}
          {[-3.2, -1.65, 1.2, 2.35].map((lx, li) => (
            <React.Fragment key={li}>
              <mesh position={[lx, 0.24, -0.52]} castShadow>
                <boxGeometry args={[0.14, 0.48, 0.14]} />
                <meshStandardMaterial color="#475569" roughness={0.4} metalness={0.35} />
                <Edges threshold={20} color={NBE_COLORS.dioramaEdge} />
              </mesh>
              <mesh position={[lx, 0.24, 0.52]} castShadow>
                <boxGeometry args={[0.14, 0.48, 0.14]} />
                <meshStandardMaterial color="#475569" roughness={0.4} metalness={0.35} />
                <Edges threshold={20} color={NBE_COLORS.dioramaEdge} />
              </mesh>
            </React.Fragment>
          ))}
          {/* Main slate conveyor bed */}
          <mesh position={[-0.55, 0.52, 0]} castShadow receiveShadow>
            <boxGeometry args={[conveyorSpan + 0.35, 0.16, 1.32]} />
            <meshStandardMaterial color="#475569" roughness={0.48} metalness={0.22} />
            <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
          </mesh>
          {/* Matte white side guide rails */}
          {[-0.64, 0.64].map((rz, ri) => (
            <mesh key={ri} position={[-0.55, 0.66, rz]} castShadow>
              <boxGeometry args={[conveyorSpan + 0.38, 0.14, 0.09]} />
              <meshStandardMaterial color="#F8FAFC" roughness={0.42} />
              <Edges threshold={18} color={NBE_COLORS.dioramaEdge} />
            </mesh>
          ))}
          {/* Animated conveyor rollers & center direction dashes */}
          {Array.from({ length: 14 }, (_, ri) => {
            const rx = conveyorStart + 0.2 + ri * 0.46;
            return (
              <mesh key={`rl-${ri}`} position={[rx, 0.61, 0]} rotation={[Math.PI / 2, -frame * 0.08, 0]}>
                <cylinderGeometry args={[0.045, 0.045, 1.16, 12]} />
                <meshStandardMaterial color="#CBD5E1" roughness={0.32} metalness={0.55} />
              </mesh>
            );
          })}
          {/* Animated sliding red chevron ticks indicating direction */}
          {Array.from({ length: 8 }, (_, ci) => {
            const u = ((frame * 0.0085 + ci / 8) % 1 + 1) % 1;
            const cx = conveyorStart + u * conveyorSpan;
            return (
              <mesh key={`cv-${ci}`} position={[cx, 0.668, 0]}>
                <boxGeometry args={[0.24, 0.015, 0.14]} />
                <meshStandardMaterial color={NBE_COLORS.red} roughness={0.38} />
              </mesh>
            );
          })}
          {/* Sliding corrugated kraft parcels moving smoothly through the tollbooth arch */}
          {Array.from({ length: parcelCount }, (_, pi) => {
            const u = ((frame * 0.0046 + pi / parcelCount) % 1 + 1) % 1;
            const px = conveyorStart + 0.18 + u * (conveyorSpan - 0.36);
            const scaleIn = Math.min(1, u * 8, (1 - u) * 8);
            const sz: [number, number, number] =
              pi % 2 === 0 ? [0.76, 0.56, 0.72] : [0.64, 0.48, 0.62];
            return (
              <group
                key={`cp-${pi}`}
                position={[px, 0.65 + (sz[1] * scaleIn) / 2, (pi % 2 === 0 ? 1 : -1) * 0.04]}
                scale={scaleIn}
              >
                <KraftParcel size={sz} position={[0, 0, 0]} labelSide="top" />
              </group>
            );
          })}
        </group>

        {/* CENTER HERO: Editorial Tollbooth Arch / Gate + Crimson Auction Indicator Pillars */}
        <group position={[-0.25, 0.08, -0.18]}>
          {/* Front & Back stepped white receipt plinth piers */}
          {[-1.08, 1.08].map((pz, pi) => (
            <group key={`pier-${pi}`} position={[0, 0, pz]}>
              <mesh position={[0, 0.16, 0]} castShadow receiveShadow>
                <boxGeometry args={[1.28, 0.32, 0.76]} />
                <meshStandardMaterial color="#FFFFFF" roughness={0.5} />
                <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
              </mesh>
              <mesh position={[0, 1.18, 0]} castShadow receiveShadow>
                <boxGeometry args={[0.92, 1.72, 0.56]} />
                <meshStandardMaterial color="#FDFDFB" roughness={0.44} />
                <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
              </mesh>
              {/* Crimson vertical auction indicator pillar inset on outer face */}
              <mesh position={[0, 1.24, pi === 1 ? 0.285 : -0.285]} castShadow>
                <boxGeometry args={[0.24, 1.48, 0.06]} />
                <meshStandardMaterial color={NBE_COLORS.red} roughness={0.36} />
                <Edges threshold={20} color="#6E110C" />
              </mesh>
              {/* Subtle etched slate booth window panel facing conveyor traffic */}
              <mesh position={[0.465, 1.42, 0]}>
                <boxGeometry args={[0.03, 0.62, 0.34]} />
                <meshStandardMaterial color="#334155" roughness={0.25} metalness={0.42} />
              </mesh>
              {/* Gold coin collector cap mounted on each pier top */}
              <mesh position={[0, 2.1, 0]} castShadow>
                <boxGeometry args={[1.08, 0.12, 0.72]} />
                <meshStandardMaterial color="#475569" roughness={0.4} metalness={0.28} />
                <Edges threshold={18} color={NBE_COLORS.dioramaEdge} />
              </mesh>
            </group>
          ))}

          {/* High cantilevered white & crimson tollbooth bridge gantry */}
          <mesh position={[0, 2.42, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.38, 0.54, 2.98]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.42} />
            <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
          </mesh>
          {/* Signal Red auction band wrapping gantry */}
          <mesh position={[0, 2.42, 0]} castShadow>
            <boxGeometry args={[1.44, 0.22, 3.04]} />
            <meshStandardMaterial color={NBE_COLORS.red} roughness={0.35} />
            <Edges threshold={18} color="#6E110C" />
          </mesh>
          {/* Roof crown & subtle pulsing auction scanner beacon */}
          <mesh position={[0, 2.75, 0]} castShadow>
            <boxGeometry args={[0.96, 0.14, 2.38]} />
            <meshStandardMaterial color="#334155" roughness={0.38} metalness={0.28} />
            <Edges threshold={18} color={NBE_COLORS.dioramaEdge} />
          </mesh>
          {[-0.86, 0, 0.86].map((bz, bi) => (
            <group key={`bk-${bi}`} position={[0, 2.94, bz]}>
              <mesh castShadow>
                <cylinderGeometry args={[0.11, 0.14, 0.24, 16]} />
                <meshStandardMaterial
                  color={bi === 1 ? NBE_COLORS.red : NBE_COLORS.dioramaGoldBright}
                  roughness={0.28}
                  metalness={bi === 1 ? 0.12 : 0.68}
                  emissive={bi === 1 ? NBE_COLORS.red : "#D99B00"}
                  emissiveIntensity={0.24}
                />
                <Edges threshold={25} color={NBE_COLORS.dioramaEdge} />
              </mesh>
            </group>
          ))}
          {/* Subtle translucent crimson scan curtain inside arch */}
          <mesh position={[0.04, 1.38, 0]}>
            <boxGeometry args={[0.04, 1.58, 1.36]} />
            <meshStandardMaterial
              color={NBE_COLORS.red}
              transparent
              opacity={0.14 + Math.sin(frame / 9) * 0.05}
              depthWrite={false}
            />
          </mesh>
          {/* Mechanical Tollgate Barrier Arm on front pier pivoting slightly */}
          <group position={[0.52, 1.2, 1.18]} rotation={[0, 0, gateTilt]}>
            <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
              <cylinderGeometry args={[0.09, 0.09, 0.24, 16]} />
              <meshStandardMaterial color={NBE_COLORS.red} roughness={0.36} />
              <Edges threshold={22} color={NBE_COLORS.dioramaEdge} />
            </mesh>
            <mesh position={[0, 0, -0.78]} rotation={[Math.PI / 2, 0, 0]} castShadow>
              <boxGeometry args={[0.075, 1.54, 0.095]} />
              <meshStandardMaterial color="#FFFFFF" roughness={0.44} />
              <Edges threshold={20} color={NBE_COLORS.dioramaEdge} />
            </mesh>
            {[-0.36, -0.74, -1.12, -1.42].map((sz, si) => (
              <mesh key={si} position={[0, 0, sz]}>
                <boxGeometry args={[0.088, 0.11, 0.14]} />
                <meshStandardMaterial color={NBE_COLORS.red} roughness={0.36} />
              </mesh>
            ))}
          </group>
        </group>

        {/* FRONT CENTER: Matte Cream/Slate Receipt Ledger Plinth (3P Seller Toll + Ads Breakdown) */}
        <group position={[-0.25, 0.08, 1.98]}>
          <mesh position={[0, 0.18, 0]} castShadow receiveShadow>
            <boxGeometry args={[2.22, 0.36, 1.18]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.52} />
            <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
          </mesh>
          {/* Tilted architectural thermal receipt tablet slab */}
          <group position={[0, 0.44, 0]} rotation={[-0.24, 0, 0]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[1.92, 0.1, 0.88]} />
              <meshStandardMaterial color="#FDFDFB" roughness={0.48} />
              <Edges threshold={18} color={NBE_COLORS.dioramaEdge} />
            </mesh>
            {/* Printed ledger bar lines (abstract forensic receipt rows, zero blurry text) */}
            {[-0.26, -0.08, 0.1, 0.28].map((rz, ri) => (
              <mesh key={ri} position={[-0.22 + (ri % 2) * 0.06, 0.056, rz]}>
                <boxGeometry args={[ri === 3 ? 1.48 : 1.02 - ri * 0.08, 0.012, 0.075]} />
                <meshStandardMaterial
                  color={ri === 3 ? NBE_COLORS.red : "#334155"}
                  roughness={0.44}
                />
              </mesh>
            ))}
            <mesh position={[0.62, 0.056, -0.26]}>
              <boxGeometry args={[0.32, 0.012, 0.075]} />
              <meshStandardMaterial color={NBE_COLORS.dioramaGold} roughness={0.3} metalness={0.6} />
            </mesh>
          </group>
        </group>

        {/* RIGHT: Stepped Vault Plinth with Ascending Crimson Ad Pillars & Stacked Studio Gold Coins */}
        <group position={[2.88, 0.08, -0.22]}>
          {/* Stepped matte cream & slate plinth */}
          <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
            <boxGeometry args={[3.1, 0.28, 3.0]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.54} />
            <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
          </mesh>
          <mesh position={[0, 0.34, 0]} castShadow receiveShadow>
            <boxGeometry args={[2.68, 0.12, 2.58]} />
            <meshStandardMaterial color="#E2E8F0" roughness={0.58} />
            <Edges threshold={18} color="#94A3B8" />
          </mesh>

          {/* Back row: 4 ascending Crimson Auction / Ad Revenue Pillars (FY23 $46.9 -> FY24 $56.2 -> FY25 $68.6 -> Q3-26 ann $78.5B) */}
          {[
            { x: -0.92, h: 1.08, col: "#CBD5E1" },
            { x: -0.32, h: 1.48, col: "#94A3B8" },
            { x: 0.28, h: 1.98, col: "#475569" },
            { x: 0.88, h: 2.56, col: NBE_COLORS.red },
          ].map((bar, bi) => (
            <group key={`ap-${bi}`} position={[bar.x, 0.4, -0.78]}>
              <mesh position={[0, bar.h / 2, 0]} castShadow receiveShadow>
                <boxGeometry args={[0.44, bar.h, 0.48]} />
                <meshStandardMaterial
                  color={bar.col}
                  roughness={bi === 3 ? 0.34 : 0.46}
                  metalness={bi === 3 ? 0.08 : 0.14}
                />
                <Edges threshold={16} color={NBE_COLORS.dioramaEdge} />
              </mesh>
              {/* Crisp white collar cap */}
              <mesh position={[0, bar.h + 0.04, 0]} castShadow>
                <boxGeometry args={[0.48, 0.08, 0.52]} />
                <meshStandardMaterial
                  color={bi === 3 ? NBE_COLORS.dioramaGoldBright : "#FFFFFF"}
                  roughness={bi === 3 ? 0.22 : 0.44}
                  metalness={bi === 3 ? 0.68 : 0.05}
                />
                <Edges threshold={18} color={bi === 3 ? "#8C6200" : NBE_COLORS.dioramaEdge} />
              </mesh>
            </group>
          ))}

          {/* Front row: Tall stacks of bright Studio Gold Coins (#F5B800 / #FFD43B) */}
          <GoldCoinStack position={[-0.78, 0.4, 0.52]} count={9} radius={0.28} frame={frame} />
          <GoldCoinStack position={[-0.08, 0.4, 0.64]} count={14} radius={0.31} frame={frame} bobTop />
          <GoldCoinStack position={[0.66, 0.4, 0.46]} count={18} radius={0.32} frame={frame} bobTop />
          {/* Extra low overflow stack tucked cleanly beside tallest column */}
          <GoldCoinStack position={[0.92, 0.4, 0.96]} count={6} radius={0.22} frame={frame} />
        </group>

        {/* Elevated Crimson Arc transferring gold toll coins from Arch into Coin Vault */}
        <GoldFlowArc points={arcPoints} frame={frame} coinCount={10} speed={0.012} />
      </group>
    </>
  );
};

/** Mode B: Monumental AWS Data-Center Server Rack Rows + Ascending $215B AI CapEx Tower Cluster + Floating Gold/Ledger Vault Plinths. */
const CapexVaultScene: React.FC<{
  frame: number;
  yaw: number;
  camPos: [number, number, number];
  zoom: number;
}> = ({ frame, yaw, camPos, zoom }) => {
  const pulse = 1 + Math.sin(frame / 12) * 0.036;
  const floatA = Math.sin(frame / 21) * 0.065;
  const floatB = Math.cos(frame / 24) * 0.065;

  // Exact SEC FY23 -> FY24 -> FY25 -> TTM Q3-26 CapEx height ratios ($52.7B -> $83.0B -> $131.8B -> $215.2B)
  const capexTowers = [
    { x: 0.62, z: -1.05, h: 0.95, color: "#CBD5E1", w: 0.66 },
    { x: 1.48, z: -1.05, h: 1.5, color: "#94A3B8", w: 0.7 },
    { x: 2.36, z: -1.05, h: 2.38, color: "#475569", w: 0.76 },
    { x: 3.36, z: -0.78, h: 3.88, color: NBE_COLORS.red, w: 0.92 },
  ];

  const conduitPoints = useMemo<[number, number, number][]>(
    () => [
      [-1.35, 2.74, -0.82],
      [0.15, 3.68, -0.96],
      [1.72, 3.92, -0.9],
      [3.04, 4.02, -0.78],
    ],
    [],
  );

  return (
    <>
      <SceneRendererSetup3D exposure={1.12} envIntensity={0.74} />
      <CamSync pos={camPos} zoom={zoom} target={CAPEX_VAULT_TARGET} />
      <StudioLights />

      <group rotation={[0, yaw, 0]} position={CAPEX_VAULT_OFFSET}>
        {/* Architectural base slab */}
        <mesh position={[0.1, -0.31, 0.1]} receiveShadow>
          <boxGeometry args={[10.8, 0.62, 6.8]} />
          <meshStandardMaterial color={NBE_COLORS.dioramaSlab} roughness={0.82} />
          <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
        </mesh>
        {/* Bright studio floorplate */}
        <mesh position={[0.1, 0.04, 0.1]} receiveShadow>
          <boxGeometry args={[10.3, 0.08, 6.3]} />
          <meshStandardMaterial color={NBE_COLORS.dioramaFloor} roughness={0.74} />
          <Edges threshold={15} color="#CBD5E1" />
        </mesh>

        {/* Drafting grid lines */}
        {[-3.8, -1.9, 0, 1.9, 3.8].map((vx, i) => (
          <mesh key={`cx-${i}`} position={[vx, 0.083, 0.1]}>
            <boxGeometry args={[0.022, 0.005, 5.9]} />
            <meshBasicMaterial color="#DCD7CB" />
          </mesh>
        ))}

        {/* Horizontal CapEx scale ruler across front-rear floor */}
        <mesh position={[2.0, 0.095, 0.4]}>
          <boxGeometry args={[3.9, 0.018, 0.08]} />
          <meshStandardMaterial color="#475569" roughness={0.48} />
        </mesh>

        {/* LEFT: Monumental Bright-Framed Data-Center Server Rack Rows (AWS AI Compute Hall) */}
        <group position={[-2.62, 0.08, -0.65]}>
          {/* Raised matte white cooling-floor plinth */}
          <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
            <boxGeometry args={[3.85, 0.28, 2.75]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.5} />
            <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
          </mesh>
          {/* Perforated cool-slate aisle grates */}
          <mesh position={[0, 0.292, 0]} receiveShadow>
            <boxGeometry args={[3.42, 0.024, 0.56]} />
            <meshStandardMaterial color="#CBD5E1" roughness={0.52} />
            <Edges threshold={20} color="#64748B" />
          </mesh>

          {/* Two parallel architectural server rack rows (3 back + 3 front) */}
          {[-0.78, 0.72].map((rz, rowIdx) =>
            [-1.16, 0, 1.16].map((rx, colIdx) => {
              const rackH = rowIdx === 0 ? 2.18 : 1.76;
              return (
                <group key={`rack-${rowIdx}-${colIdx}`} position={[rx, 0.28, rz]}>
                  {/* Crisp architectural slate/steel rack chassis (lightened for daylight studio clarity) */}
                  <mesh position={[0, rackH / 2, 0]} castShadow receiveShadow>
                    <boxGeometry args={[0.92, rackH, 0.72]} />
                    <meshStandardMaterial
                      color={rowIdx === 0 ? "#3E628A" : "#4E6178"}
                      roughness={0.38}
                      metalness={0.28}
                    />
                    <Edges threshold={16} color={NBE_COLORS.dioramaEdge} />
                  </mesh>
                  {/* Crisp white architectural side framing trim */}
                  <mesh position={[0, rackH + 0.04, 0]} castShadow>
                    <boxGeometry args={[0.98, 0.08, 0.78]} />
                    <meshStandardMaterial color="#F8FAFC" roughness={0.44} />
                    <Edges threshold={18} color={NBE_COLORS.dioramaEdge} />
                  </mesh>
                  {/* Horizontal server blade louver strips */}
                  {Array.from({ length: rowIdx === 0 ? 7 : 5 }, (_, bi) => {
                    const by = 0.28 + bi * 0.26;
                    const active = (bi + colIdx + Math.floor(frame / 10)) % 4 === 0;
                    return (
                      <React.Fragment key={bi}>
                        <mesh position={[0, by, 0.368]}>
                          <boxGeometry args={[0.74, 0.14, 0.02]} />
                          <meshStandardMaterial color="#1E293B" roughness={0.44} />
                        </mesh>
                        <mesh position={[-0.28, by, 0.384]}>
                          <boxGeometry args={[0.1, 0.045, 0.012]} />
                          <meshStandardMaterial
                            color={
                              active && bi === 4
                                ? NBE_COLORS.red
                                : active
                                  ? NBE_COLORS.dioramaGoldBright
                                  : "#93C5FD"
                            }
                            emissive={
                              active && bi === 4
                                ? NBE_COLORS.red
                                : active
                                  ? "#D99B00"
                                  : "#60A5FA"
                            }
                            emissiveIntensity={active ? 0.35 : 0.12}
                            roughness={0.3}
                          />
                        </mesh>
                        <mesh position={[0.08, by, 0.384]}>
                          <boxGeometry args={[0.42, 0.032, 0.01]} />
                          <meshStandardMaterial color="#94A3B8" roughness={0.5} />
                        </mesh>
                      </React.Fragment>
                    );
                  })}
                </group>
              );
            }),
          )}

          {/* Overhead brushed-aluminum fiber bridge uniting server rows */}
          <mesh position={[0.24, 2.58, -0.78]} castShadow>
            <boxGeometry args={[3.4, 0.12, 0.36]} />
            <meshStandardMaterial color="#E2E8F0" roughness={0.28} metalness={0.5} />
            <Edges threshold={18} color={NBE_COLORS.dioramaEdge} />
          </mesh>
        </group>

        {/* RIGHT/BACK: Ascending Crimson & Charcoal Steel AI CapEx Tower Cluster */}
        <group position={[0, 0.08, 0]}>
          {/* Stepped concrete-cream tower deck */}
          <mesh position={[2.08, 0.12, -0.82]} castShadow receiveShadow>
            <boxGeometry args={[4.15, 0.24, 2.38]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.52} />
            <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
          </mesh>

          {capexTowers.map((t, ti) => {
            const isHero = ti === capexTowers.length - 1;
            return (
              <group key={`tw-${ti}`} position={[t.x, 0.24, t.z]}>
                {/* Core steel tower shaft */}
                <mesh position={[0, t.h / 2, 0]} castShadow receiveShadow>
                  <boxGeometry args={[t.w, t.h, t.w]} />
                  <meshStandardMaterial
                    color={t.color}
                    roughness={isHero ? 0.32 : 0.42}
                    metalness={isHero ? 0.12 : 0.32}
                  />
                  <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
                </mesh>

                {/* Crisp horizontal architectural collar ribs marking $50B increments */}
                {Array.from({ length: Math.max(1, Math.floor(t.h / 0.88)) }, (_, ri) => (
                  <mesh key={ri} position={[0, 0.88 * (ri + 1), 0]}>
                    <boxGeometry args={[t.w + 0.09, 0.055, t.w + 0.09]} />
                    <meshStandardMaterial color="#F8FAFC" roughness={0.44} />
                    <Edges threshold={20} color="#64748B" />
                  </mesh>
                ))}

                {/* Hero $215.2B TTM tower extra architectural steel exo-fins & beacon ring */}
                {isHero && (
                  <>
                    {[
                      [-0.49, 0.49],
                      [0.49, 0.49],
                      [-0.49, -0.49],
                      [0.49, -0.49],
                    ].map(([fx, fz], fi) => (
                      <mesh key={fi} position={[fx, t.h / 2, fz]} castShadow>
                        <boxGeometry args={[0.1, t.h + 0.12, 0.1]} />
                        <meshStandardMaterial color="#1E293B" roughness={0.34} metalness={0.5} />
                        <Edges threshold={20} color={NBE_COLORS.dioramaEdge} />
                      </mesh>
                    ))}
                    <mesh position={[0, t.h + 0.08, 0]} castShadow>
                      <boxGeometry args={[1.08, 0.16, 1.08]} />
                      <meshStandardMaterial color="#FFFFFF" roughness={0.42} />
                      <Edges threshold={16} color={NBE_COLORS.dioramaEdge} />
                    </mesh>
                    <mesh
                      position={[0, t.h + 0.24, 0]}
                      rotation={[Math.PI / 2, 0, 0]}
                      scale={pulse}
                    >
                      <torusGeometry args={[0.42, 0.045, 10, 32]} />
                      <meshStandardMaterial
                        color={NBE_COLORS.dioramaGoldBright}
                        roughness={0.2}
                        metalness={0.76}
                        emissive="#D99B00"
                        emissiveIntensity={0.26}
                      />
                    </mesh>
                    <mesh position={[0, t.h + 0.28, 0]} castShadow>
                      <cylinderGeometry args={[0.22, 0.28, 0.24, 18]} />
                      <meshStandardMaterial
                        color={NBE_COLORS.red}
                        roughness={0.32}
                        emissive={NBE_COLORS.red}
                        emissiveIntensity={0.22}
                      />
                    </mesh>
                  </>
                )}
              </group>
            );
          })}
        </group>

        {/* FRONT-LEFT: Floating Gold-Coin Vault Plinth (AWS Operating Profit $45.6B = 57%) */}
        <group position={[-1.95, 0.08, 1.58]}>
          {/* Floor anchor ring */}
          <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.85, 1.18, 44]} />
            <meshStandardMaterial color="#E2E8F0" roughness={0.68} />
          </mesh>
          {/* Frosted vertical elevation guide pins */}
          {[
            [-0.78, -0.45],
            [0.78, -0.45],
            [0, 0.45],
          ].map(([px, pz], pi) => (
            <mesh key={pi} position={[px, 0.26 + floatA * 0.5, pz]}>
              <cylinderGeometry args={[0.028, 0.028, 0.52 + floatA, 10]} />
              <meshStandardMaterial color="#CBD5E1" roughness={0.35} metalness={0.45} transparent opacity={0.72} />
            </mesh>
          ))}
          {/* Floating white ledger plinth */}
          <group position={[0, 0.56 + floatA, 0]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[2.22, 0.22, 1.48]} />
              <meshStandardMaterial color="#FFFFFF" roughness={0.46} />
              <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
            </mesh>
            <mesh position={[0, 0.122, 0]}>
              <boxGeometry args={[1.92, 0.03, 1.18]} />
              <meshStandardMaterial color="#F3F1EB" roughness={0.6} />
              <Edges threshold={20} color="#94A3B8" />
            </mesh>
            {/* Gold profit coin stacks */}
            <GoldCoinStack position={[-0.56, 0.13, 0.05]} count={8} radius={0.26} frame={frame} />
            <GoldCoinStack position={[0.06, 0.13, -0.04]} count={11} radius={0.28} frame={frame} bobTop />
            <GoldCoinStack position={[0.62, 0.13, 0.08]} count={6} radius={0.23} frame={frame} />
          </group>
        </group>

        {/* FRONT-RIGHT: Floating Ledger Vault Plinth (Long-Term Debt $173.1B = 2.6x Jump) */}
        <group position={[2.35, 0.08, 1.92]}>
          <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.92, 1.24, 44]} />
            <meshStandardMaterial color="#E2E8F0" roughness={0.68} />
          </mesh>
          {[
            [-0.86, -0.45],
            [0.86, -0.45],
            [0, 0.48],
          ].map(([px, pz], pi) => (
            <mesh key={pi} position={[px, 0.24 + floatB * 0.5, pz]}>
              <cylinderGeometry args={[0.028, 0.028, 0.48 + floatB, 10]} />
              <meshStandardMaterial color="#CBD5E1" roughness={0.35} metalness={0.45} transparent opacity={0.72} />
            </mesh>
          ))}
          <group position={[0, 0.5 + floatB, 0]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[2.38, 0.22, 1.48]} />
              <meshStandardMaterial color="#FFFFFF" roughness={0.46} />
              <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
            </mesh>
            {/* Slate & crimson debt ledger blocks showing exact 2.64x step-up ($65.6B -> $173.1B) */}
            <mesh position={[-0.64, 0.285, -0.14]} castShadow>
              <boxGeometry args={[0.62, 0.35, 0.6]} />
              <meshStandardMaterial color="#94A3B8" roughness={0.46} />
              <Edges threshold={18} color={NBE_COLORS.dioramaEdge} />
            </mesh>
            <mesh position={[0.16, 0.572, -0.14]} castShadow>
              <boxGeometry args={[0.66, 0.924, 0.62]} />
              <meshStandardMaterial color={NBE_COLORS.red} roughness={0.34} />
              <Edges threshold={18} color="#6E110C" />
            </mesh>
            {/* Companion gold coin stack beside debt ledger */}
            <GoldCoinStack position={[0.84, 0.12, 0.22]} count={7} radius={0.21} frame={frame} bobTop />
            {/* Thin horizontal receipt bar ticks along front edge */}
            <mesh position={[-0.12, 0.132, 0.48]}>
              <boxGeometry args={[1.64, 0.015, 0.1]} />
              <meshStandardMaterial color="#1E293B" roughness={0.48} />
            </mesh>
          </group>
        </group>

        {/* Elevated Gold Cash Conduit pouring from AWS Server Hall directly into the $215B CapEx Tower */}
        <GoldFlowArc
          points={conduitPoints}
          frame={frame}
          coinCount={11}
          speed={0.0115}
          railColor={NBE_COLORS.dioramaGold}
          coinRadius={0.14}
        />
      </group>
    </>
  );
};

interface CalloutPillProps {
  text: string;
  style: React.CSSProperties;
  variant?: "red" | "white" | "stripe";
  scale: number;
}

const CalloutPill: React.FC<CalloutPillProps> = ({
  text,
  style,
  variant = "white",
  scale,
}) => {
  const isRed = variant === "red";
  const fontSize = Math.max(13, Math.round(20 * scale));
  const padV = Math.max(6, Math.round((isRed ? 11 : 9) * scale));
  const padH = Math.max(10, Math.round((isRed ? 20 : 17) * scale));
  const borderW = Math.max(1.5, 2.5 * scale);
  const stripeW = Math.max(4, 8 * scale);

  return (
    <div
      style={{
        position: "absolute",
        fontFamily: NBE_FONTS.mono,
        fontSize,
        fontWeight: 700,
        letterSpacing: 1.2 * scale,
        color: isRed ? "#FFFFFF" : NBE_COLORS.ink,
        backgroundColor: isRed ? NBE_COLORS.red : "rgba(255,255,255,0.96)",
        padding: `${padV}px ${padH}px`,
        border: `${borderW}px solid ${NBE_COLORS.ink}`,
        borderLeft: variant === "stripe" ? `${stripeW}px solid ${NBE_COLORS.red}` : `${borderW}px solid ${NBE_COLORS.ink}`,
        boxShadow: isRed
          ? `0 ${10 * scale}px ${22 * scale}px rgba(215,38,30,0.28)`
          : `0 ${8 * scale}px ${18 * scale}px rgba(17,19,22,0.12)`,
        whiteSpace: "nowrap",
        ...style,
      }}
    >
      {text}
    </div>
  );
};

/**
 * Bright Daylight Studio 3D Diorama for Not Boring Economics EP04
 * ("Amazon Spent $103B on Free Shipping — and Made $80B"):
 * - mode="box_toll": Kraft shipping box landing pad, editorial tollbooth arch/gate, sliding parcel conveyor,
 *   crimson auction indicator pillars, receipt plinths & stacked Studio Gold coins.
 * - mode="capex_vault": Monumental AWS data-center server rack rows, ascending $215.2B TTM AI CapEx tower cluster
 *   (exact FY23–TTM height ratios), and floating gold-coin / debt ledger vault plinths.
 * Enforces AGENTS.md §4B: RoomEnvironment IBL, ACESFilmic, PCFSoftShadowMap (exp 1.12), <Edges />,
 * bright #FAFAF7 studio backdrop, and deterministic 3D-to-2D projected SVG leader callouts.
 */
export const PrimeTollDiorama: React.FC<PrimeTollDioramaProps> = ({
  width = 1920,
  height = 1080,
  mode = "box_toll",
  title,
  subtitle,
  startFrame = 0,
  sweepDurationFrames = 210,
  zoomScale = 1,
  showCallouts = true,
}) => {
  const frame = useCurrentFrame();
  const { width: vw, height: vh } = useVideoConfig();
  const w = width || vw;
  const h = height || vh;
  const localFrame = Math.max(0, frame - startFrame);

  // Automatic container scaling keeps 1280x720, 1920x1080, and portrait cards framed identically.
  const uiScale = Math.min(w / 1920, h / 1080);
  const yaw = Math.sin(localFrame / 96) * 0.06;
  const { pos: camPos, zoom: baseZoom } = computeCamera(localFrame, sweepDurationFrames, mode);
  const zoom = baseZoom * uiScale * zoomScale;

  const boxAnchors = {
    baitBox: projectLocal([-2.95, 1.88, 0.85], yaw, camPos, zoom, w, h, BOX_TOLL_TARGET, BOX_TOLL_OFFSET),
    adPillar: projectLocal([3.76, 3.04, -1.0], yaw, camPos, zoom, w, h, BOX_TOLL_TARGET, BOX_TOLL_OFFSET),
    receipt: projectLocal([-0.25, 0.62, 1.98], yaw, camPos, zoom, w, h, BOX_TOLL_TARGET, BOX_TOLL_OFFSET),
    coins: projectLocal([3.54, 1.92, 0.24], yaw, camPos, zoom, w, h, BOX_TOLL_TARGET, BOX_TOLL_OFFSET),
  };

  const capexAnchors = {
    servers: projectLocal([-2.62, 2.52, -0.65], yaw, camPos, zoom, w, h, CAPEX_VAULT_TARGET, CAPEX_VAULT_OFFSET),
    tower: projectLocal([3.36, 4.38, -0.78], yaw, camPos, zoom, w, h, CAPEX_VAULT_TARGET, CAPEX_VAULT_OFFSET),
    awsVault: projectLocal([-1.95, 1.38, 1.58], yaw, camPos, zoom, w, h, CAPEX_VAULT_TARGET, CAPEX_VAULT_OFFSET),
    debtVault: projectLocal([2.51, 1.24, 1.78], yaw, camPos, zoom, w, h, CAPEX_VAULT_TARGET, CAPEX_VAULT_OFFSET),
  };

  const padX = Math.round(72 * uiScale);
  const topY = Math.round((title ? 126 : 104) * uiScale);
  const bottomY = Math.round(104 * uiScale);
  const topLineY = Math.round(topY + 26 * uiScale);
  const bottomLineY = Math.round(h - bottomY - 24 * uiScale);
  const strokeMain = Math.max(1.8, 3.0 * uiScale);
  const strokeSub = Math.max(1.6, 2.6 * uiScale);
  const dotR = Math.max(4, 7 * uiScale);

  return (
    <div
      style={{
        position: "relative",
        width: w,
        height: h,
        backgroundColor: NBE_COLORS.dioramaBg,
        overflow: "hidden",
      }}
    >
      <ThreeCanvas
        width={w}
        height={h}
        orthographic
        shadows
        dpr={1}
        camera={{ position: camPos, zoom, near: 0.1, far: 100 }}
        gl={{ antialias: true, preserveDrawingBuffer: true }}
      >
        <color attach="background" args={[NBE_COLORS.dioramaBg]} />
        {mode === "box_toll" ? (
          <BoxTollScene frame={localFrame} yaw={yaw} camPos={camPos} zoom={zoom} />
        ) : (
          <CapexVaultScene frame={localFrame} yaw={yaw} camPos={camPos} zoom={zoom} />
        )}
      </ThreeCanvas>

      {/* Subtle architectural drafting vignette around bright studio perimeter */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(circle at 50% 48%, rgba(255,255,255,0) 62%, rgba(226,222,212,0.3) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Optional compact editorial title header */}
      {(title || subtitle) && (
        <div
          style={{
            position: "absolute",
            top: Math.round(28 * uiScale),
            left: 0,
            right: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            pointerEvents: "none",
          }}
        >
          {title && (
            <div
              style={{
                fontFamily: NBE_FONTS.serif,
                fontSize: Math.max(20, Math.round(34 * uiScale)),
                fontWeight: 800,
                color: NBE_COLORS.ink,
                letterSpacing: -0.4 * uiScale,
                lineHeight: 1.05,
              }}
            >
              {title}
            </div>
          )}
          {subtitle && (
            <div
              style={{
                marginTop: Math.round(5 * uiScale),
                fontFamily: NBE_FONTS.mono,
                fontSize: Math.max(10, Math.round(15 * uiScale)),
                fontWeight: 600,
                color: NBE_COLORS.muted,
                letterSpacing: 1.4 * uiScale,
                textTransform: "uppercase",
              }}
            >
              {subtitle}
            </div>
          )}
        </div>
      )}

      {showCallouts && mode === "box_toll" && (
        <>
          <svg
            width={w}
            height={h}
            viewBox={`0 0 ${w} ${h}`}
            style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
          >
            <polyline
              points={`${boxAnchors.baitBox.x},${boxAnchors.baitBox.y} ${boxAnchors.baitBox.x - 42 * uiScale},${topLineY} ${425 * uiScale},${topLineY}`}
              fill="none"
              stroke={NBE_COLORS.ink}
              strokeWidth={strokeSub}
            />
            <circle cx={boxAnchors.baitBox.x} cy={boxAnchors.baitBox.y} r={dotR} fill={NBE_COLORS.ink} stroke="#FFFFFF" strokeWidth={2} />

            <polyline
              points={`${boxAnchors.adPillar.x},${boxAnchors.adPillar.y} ${boxAnchors.adPillar.x + 38 * uiScale},${topLineY} ${w - 430 * uiScale},${topLineY}`}
              fill="none"
              stroke={NBE_COLORS.red}
              strokeWidth={strokeMain}
            />
            <circle cx={boxAnchors.adPillar.x} cy={boxAnchors.adPillar.y} r={dotR} fill={NBE_COLORS.red} stroke="#FFFFFF" strokeWidth={2} />

            <polyline
              points={`${boxAnchors.receipt.x},${boxAnchors.receipt.y} ${boxAnchors.receipt.x - 58 * uiScale},${bottomLineY} ${405 * uiScale},${bottomLineY}`}
              fill="none"
              stroke={NBE_COLORS.red}
              strokeWidth={strokeSub}
            />
            <circle cx={boxAnchors.receipt.x} cy={boxAnchors.receipt.y} r={dotR} fill={NBE_COLORS.red} stroke="#FFFFFF" strokeWidth={2} />

            <polyline
              points={`${boxAnchors.coins.x},${boxAnchors.coins.y} ${boxAnchors.coins.x + 52 * uiScale},${bottomLineY} ${w - 415 * uiScale},${bottomLineY}`}
              fill="none"
              stroke={NBE_COLORS.ink}
              strokeWidth={strokeSub}
            />
            <circle cx={boxAnchors.coins.x} cy={boxAnchors.coins.y} r={dotR} fill={NBE_COLORS.dioramaGold} stroke="#FFFFFF" strokeWidth={2} />
          </svg>

          <CalloutPill
            text="SHIPPING BAIT · $102.7B FY25"
            variant="white"
            scale={uiScale}
            style={{ left: padX, top: topY }}
          />
          <CalloutPill
            text="AD RUN-RATE · $78.5B (Q3-26)"
            variant="red"
            scale={uiScale}
            style={{ right: padX, top: topY }}
          />
          <CalloutPill
            text="3P SELLER TOLL · $172.2B FY25"
            variant="stripe"
            scale={uiScale}
            style={{ left: padX, bottom: bottomY }}
          />
          <CalloutPill
            text="OP INCOME · $80.0B (11.2%)"
            variant="white"
            scale={uiScale}
            style={{ right: padX, bottom: bottomY }}
          />
        </>
      )}

      {showCallouts && mode === "capex_vault" && (
        <>
          <svg
            width={w}
            height={h}
            viewBox={`0 0 ${w} ${h}`}
            style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
          >
            <polyline
              points={`${capexAnchors.servers.x},${capexAnchors.servers.y} ${capexAnchors.servers.x - 44 * uiScale},${topLineY} ${395 * uiScale},${topLineY}`}
              fill="none"
              stroke={NBE_COLORS.ink}
              strokeWidth={strokeSub}
            />
            <circle cx={capexAnchors.servers.x} cy={capexAnchors.servers.y} r={dotR} fill="#2C4A6E" stroke="#FFFFFF" strokeWidth={2} />

            <polyline
              points={`${capexAnchors.tower.x},${capexAnchors.tower.y} ${capexAnchors.tower.x + 36 * uiScale},${topLineY} ${w - 395 * uiScale},${topLineY}`}
              fill="none"
              stroke={NBE_COLORS.red}
              strokeWidth={strokeMain}
            />
            <circle cx={capexAnchors.tower.x} cy={capexAnchors.tower.y} r={dotR} fill={NBE_COLORS.red} stroke="#FFFFFF" strokeWidth={2} />

            <polyline
              points={`${capexAnchors.awsVault.x},${capexAnchors.awsVault.y} ${capexAnchors.awsVault.x - 62 * uiScale},${bottomLineY} ${415 * uiScale},${bottomLineY}`}
              fill="none"
              stroke={NBE_COLORS.red}
              strokeWidth={strokeSub}
            />
            <circle cx={capexAnchors.awsVault.x} cy={capexAnchors.awsVault.y} r={dotR} fill={NBE_COLORS.dioramaGold} stroke="#FFFFFF" strokeWidth={2} />

            <polyline
              points={`${capexAnchors.debtVault.x},${capexAnchors.debtVault.y} ${capexAnchors.debtVault.x + 56 * uiScale},${bottomLineY} ${w - 435 * uiScale},${bottomLineY}`}
              fill="none"
              stroke={NBE_COLORS.ink}
              strokeWidth={strokeSub}
            />
            <circle cx={capexAnchors.debtVault.x} cy={capexAnchors.debtVault.y} r={dotR} fill={NBE_COLORS.red} stroke="#FFFFFF" strokeWidth={2} />
          </svg>

          <CalloutPill
            text="AWS Q3-26 · +39.3% YoY"
            variant="white"
            scale={uiScale}
            style={{ left: padX, top: topY }}
          />
          <CalloutPill
            text="AI CAPEX TTM · $215.2B"
            variant="red"
            scale={uiScale}
            style={{ right: padX, top: topY }}
          />
          <CalloutPill
            text="AWS OP PROFIT · $45.6B (57%)"
            variant="stripe"
            scale={uiScale}
            style={{ left: padX, bottom: bottomY }}
          />
          <CalloutPill
            text="LONG-TERM DEBT · $173.1B (2.6×)"
            variant="white"
            scale={uiScale}
            style={{ right: padX, bottom: bottomY }}
          />
        </>
      )}
    </div>
  );
};
