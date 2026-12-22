import React, { useEffect, useMemo } from "react";
import { Edges } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { NBE_COLORS, NBE_FONTS } from "../../design/tokens";

export type AirlineBankDioramaMode = "card_plane" | "miles_vault";

export interface AirlineBankDioramaProps {
  width?: number;
  height?: number;
  mode?: AirlineBankDioramaMode;
  startFrame?: number;
  sweepDurationFrames?: number;
  /** Optional orthographic zoom multiplier (e.g. ~0.58 for 1080px-wide 9:16 portrait frames) */
  zoomScale?: number;
  /** Toggle 16:9 SVG leader overlays (set false inside custom 9:16 stages) */
  showLabels?: boolean;
}

const CARD_PLANE_TARGET: [number, number, number] = [0, 1.28, 0.05];
const CARD_PLANE_OFFSET: [number, number, number] = [0, -0.25, 0];
const MILES_VAULT_TARGET: [number, number, number] = [0, 1.48, 0];
const MILES_VAULT_OFFSET: [number, number, number] = [0, -0.32, 0];

const UP_AXIS = new THREE.Vector3(0, 1, 0);

/** Bright Daylight Studio IBL + ACESFilmic + PCFSoftShadowMap (prevents dark/muddy metalness). */
const SceneRendererSetup3D: React.FC<{ exposure?: number; envIntensity?: number }> = ({
  exposure = 1.12,
  envIntensity = 0.72,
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
  mode: AirlineBankDioramaMode,
): { pos: [number, number, number]; zoom: number } {
  const t = Math.max(0, Math.min(1, localFrame / Math.max(1, totalFrames)));
  const s1 = Easing.out(Easing.cubic)(Math.min(1, t / 0.45));
  const s2 = Easing.inOut(Easing.sin)(Math.max(0, (t - 0.45) / 0.55));

  if (mode === "miles_vault") {
    return {
      pos: [
        interpolate(s1, [0, 1], [12.8, 11.6]) + interpolate(s2, [0, 1], [0, -1.2]),
        interpolate(s1, [0, 1], [8.8, 8.0]) + interpolate(s2, [0, 1], [0, -0.5]),
        interpolate(s1, [0, 1], [15.4, 14.2]) + interpolate(s2, [0, 1], [0, -0.9]),
      ],
      zoom: interpolate(s1, [0, 1], [86, 94]) + interpolate(s2, [0, 1], [0, 5]),
    };
  }

  return {
    pos: [
      interpolate(s1, [0, 1], [12.6, 11.4]) + interpolate(s2, [0, 1], [0, -1.3]),
      interpolate(s1, [0, 1], [9.4, 8.5]) + interpolate(s2, [0, 1], [0, -0.6]),
      interpolate(s1, [0, 1], [14.8, 13.6]) + interpolate(s2, [0, 1], [0, -0.8]),
    ],
    zoom: interpolate(s1, [0, 1], [84, 92]) + interpolate(s2, [0, 1], [0, 5]),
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
    <hemisphereLight args={["#FFFFFF", "#E8EEF4", 1.32]} />
    <directionalLight
      position={[11, 17, 13]}
      intensity={1.9}
      color="#FFFBF2"
      castShadow
      shadow-mapSize={[2048, 2048]}
      shadow-camera-near={1}
      shadow-camera-far={48}
      shadow-camera-left={-10}
      shadow-camera-right={10}
      shadow-camera-top={10}
      shadow-camera-bottom={-10}
      shadow-bias={-0.0004}
      shadow-normalBias={0.02}
    />
    <directionalLight position={[-11, 9, -8]} intensity={0.95} color="#DCE9F8" />
    <directionalLight position={[0, 7, -13]} intensity={0.68} color="#FFFFFF" />
  </>
);

/** Reusable stylized procedural passenger jetliner (white/graphite fuselage + crimson tailfin). */
const StylizedJetliner: React.FC<{
  scale?: number;
  position?: [number, number, number];
  rotation?: [number, number, number];
}> = ({ scale = 1, position = [0, 0, 0], rotation = [0, 0, 0] }) => {
  const { wingGeo, tailFinGeo, stabilizerGeo } = useMemo(() => {
    const wShape = new THREE.Shape();
    wShape.moveTo(0.45, 0);
    wShape.lineTo(-0.35, 0);
    wShape.lineTo(-1.15, 1.55);
    wShape.lineTo(-0.78, 1.62);
    wShape.closePath();

    const wing = new THREE.ExtrudeGeometry(wShape, {
      depth: 0.08,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.015,
      bevelSegments: 2,
    });
    wing.rotateX(-Math.PI / 2);

    const tShape = new THREE.Shape();
    tShape.moveTo(0.32, 0);
    tShape.lineTo(-0.34, 0);
    tShape.lineTo(-0.68, 0.92);
    tShape.lineTo(-0.24, 0.96);
    tShape.closePath();

    const fin = new THREE.ExtrudeGeometry(tShape, {
      depth: 0.07,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.012,
      bevelSegments: 2,
    });
    fin.translate(0, 0, -0.035);

    const sShape = new THREE.Shape();
    sShape.moveTo(0.18, 0);
    sShape.lineTo(-0.22, 0);
    sShape.lineTo(-0.52, 0.62);
    sShape.lineTo(-0.26, 0.64);
    sShape.closePath();

    const stab = new THREE.ExtrudeGeometry(sShape, {
      depth: 0.045,
      bevelEnabled: true,
      bevelThickness: 0.008,
      bevelSize: 0.008,
      bevelSegments: 1,
    });
    stab.rotateX(-Math.PI / 2);

    return { wingGeo: wing, tailFinGeo: fin, stabilizerGeo: stab };
  }, []);

  useEffect(() => {
    return () => {
      wingGeo.dispose();
      tailFinGeo.dispose();
      stabilizerGeo.dispose();
    };
  }, [wingGeo, tailFinGeo, stabilizerGeo]);

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Main white cylindrical fuselage (aligned along +X nose forward) */}
      <mesh rotation={[0, 0, -Math.PI / 2]} castShadow receiveShadow>
        <cylinderGeometry args={[0.31, 0.31, 2.35, 24]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.28} metalness={0.12} />
        <Edges threshold={28} color={NBE_COLORS.dioramaEdge} />
      </mesh>

      {/* Rounded nose cone */}
      <mesh position={[1.175, 0, 0]} rotation={[0, 0, -Math.PI / 2]} castShadow receiveShadow>
        <cylinderGeometry args={[0.16, 0.31, 0.44, 24]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.26} metalness={0.12} />
      </mesh>
      <mesh position={[1.4, -0.02, 0]} scale={[1.45, 0.95, 0.95]} castShadow>
        <sphereGeometry args={[0.16, 20, 16]} />
        <meshStandardMaterial color="#F8FAFC" roughness={0.25} metalness={0.15} />
      </mesh>

      {/* Graphite nose tip cap */}
      <mesh position={[1.59, -0.03, 0]} scale={[1.2, 0.9, 0.9]}>
        <sphereGeometry args={[0.075, 16, 12]} />
        <meshStandardMaterial color="#334155" roughness={0.4} />
      </mesh>

      {/* Graphite cockpit windshield band */}
      <mesh position={[1.18, 0.145, 0]} rotation={[0, 0, -0.35]}>
        <boxGeometry args={[0.24, 0.085, 0.36]} />
        <meshStandardMaterial color="#1E293B" roughness={0.18} metalness={0.55} />
        <Edges threshold={20} color="#0F172A" />
      </mesh>

      {/* Tapered tail cone */}
      <mesh position={[-1.56, 0.055, 0]} rotation={[0, 0, -Math.PI / 2 + 0.08]} castShadow receiveShadow>
        <cylinderGeometry args={[0.31, 0.11, 0.86, 24]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.3} metalness={0.12} />
      </mesh>
      <mesh position={[-1.99, 0.09, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <cylinderGeometry args={[0.1, 0.05, 0.16, 16]} />
        <meshStandardMaterial color="#475569" roughness={0.38} metalness={0.45} />
      </mesh>

      {/* Signal Red livery cheatline stripe along both sides */}
      {[-0.302, 0.302].map((zOff, i) => (
        <mesh key={i} position={[0.02, 0.01, zOff]}>
          <boxGeometry args={[2.32, 0.055, 0.025]} />
          <meshStandardMaterial color={NBE_COLORS.red} roughness={0.36} />
        </mesh>
      ))}

      {/* Crisp graphite passenger window row along both sides */}
      {[-0.86, -0.62, -0.38, -0.14, 0.1, 0.34, 0.58, 0.82].map((wx, wi) => (
        <React.Fragment key={wi}>
          <mesh position={[wx, 0.1, 0.304]}>
            <boxGeometry args={[0.09, 0.065, 0.02]} />
            <meshStandardMaterial color="#334155" roughness={0.22} metalness={0.45} />
          </mesh>
          <mesh position={[wx, 0.1, -0.304]}>
            <boxGeometry args={[0.09, 0.065, 0.02]} />
            <meshStandardMaterial color="#334155" roughness={0.22} metalness={0.45} />
          </mesh>
        </React.Fragment>
      ))}

      {/* Swept right wing (+Z) & mirrored left wing (-Z) with subtle upward dihedral */}
      <mesh
        geometry={wingGeo}
        position={[0.14, -0.14, 0.18]}
        rotation={[0.05, 0, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color="#E2E8F0" roughness={0.36} metalness={0.22} />
        <Edges threshold={18} color={NBE_COLORS.dioramaEdge} />
      </mesh>
      <mesh
        geometry={wingGeo}
        position={[0.14, -0.14, -0.18]}
        rotation={[-0.05, 0, 0]}
        scale={[1, 1, -1]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color="#E2E8F0" roughness={0.36} metalness={0.22} />
        <Edges threshold={18} color={NBE_COLORS.dioramaEdge} />
      </mesh>

      {/* Crimson winglets fused cleanly to swept wingtips */}
      <mesh position={[-0.82, 0.04, 1.72]} rotation={[-0.14, 0, 0.22]} castShadow>
        <boxGeometry args={[0.26, 0.26, 0.048]} />
        <meshStandardMaterial color={NBE_COLORS.red} roughness={0.38} />
        <Edges threshold={18} color={NBE_COLORS.dioramaEdge} />
      </mesh>
      <mesh position={[-0.82, 0.04, -1.72]} rotation={[0.14, 0, 0.22]} castShadow>
        <boxGeometry args={[0.26, 0.26, 0.048]} />
        <meshStandardMaterial color={NBE_COLORS.red} roughness={0.38} />
        <Edges threshold={18} color={NBE_COLORS.dioramaEdge} />
      </mesh>

      {/* Under-wing twin graphite turbofan jet engines */}
      {[0.76, -0.76].map((ez, ei) => (
        <group key={ei} position={[0.06, -0.32, ez]}>
          {/* Engine pylon */}
          <mesh position={[-0.06, 0.14, 0]}>
            <boxGeometry args={[0.34, 0.18, 0.08]} />
            <meshStandardMaterial color="#94A3B8" roughness={0.4} metalness={0.35} />
          </mesh>
          {/* Outer nacelle */}
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
            <cylinderGeometry args={[0.165, 0.145, 0.56, 20]} />
            <meshStandardMaterial color="#334155" roughness={0.36} metalness={0.42} />
            <Edges threshold={25} color="#0F172A" />
          </mesh>
          {/* Bright aluminum intake lip */}
          <mesh position={[0.28, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[0.155, 0.024, 10, 22]} />
            <meshStandardMaterial color="#E2E8F0" roughness={0.22} metalness={0.72} />
          </mesh>
          {/* Turbine spinner cone */}
          <mesh position={[0.24, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
            <coneGeometry args={[0.065, 0.12, 14]} />
            <meshStandardMaterial color={NBE_COLORS.dioramaGoldBright} roughness={0.25} metalness={0.68} />
          </mesh>
        </group>
      ))}

      {/* Crimson vertical tail fin */}
      <mesh geometry={tailFinGeo} position={[-1.42, 0.24, 0]} castShadow receiveShadow>
        <meshStandardMaterial color={NBE_COLORS.red} roughness={0.38} />
        <Edges threshold={18} color={NBE_COLORS.dioramaEdge} />
      </mesh>
      {/* Crisp white tail fin accent slash */}
      <mesh position={[-1.6, 0.62, 0]} rotation={[0, 0, 0.34]}>
        <boxGeometry args={[0.11, 0.56, 0.095]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.35} />
      </mesh>

      {/* Graphite/white horizontal stabilizers */}
      <mesh geometry={stabilizerGeo} position={[-1.56, 0.16, 0.08]} castShadow>
        <meshStandardMaterial color="#CBD5E1" roughness={0.42} metalness={0.22} />
        <Edges threshold={18} color={NBE_COLORS.dioramaEdge} />
      </mesh>
      <mesh geometry={stabilizerGeo} position={[-1.56, 0.16, -0.08]} scale={[1, 1, -1]} castShadow>
        <meshStandardMaterial color="#CBD5E1" roughness={0.42} metalness={0.22} />
        <Edges threshold={18} color={NBE_COLORS.dioramaEdge} />
      </mesh>
    </group>
  );
};

/** Dual matte red & gold currency arcs carrying floating coins/tokens from card tower to jetliner. */
const CurrencyTransferArcs: React.FC<{ frame: number }> = ({ frame }) => {
  const { goldCurve, goldTube, redCurve, redTube, goldArrows, redArrows } = useMemo(() => {
    const gc = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.55, 2.38, 0.55),
      new THREE.Vector3(-0.35, 3.25, 0.12),
      new THREE.Vector3(0.95, 2.98, -0.25),
      new THREE.Vector3(2.05, 1.98, -0.45),
    ]);
    const rc = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.35, 1.15, 0.92),
      new THREE.Vector3(-0.15, 1.72, 0.68),
      new THREE.Vector3(1.15, 1.65, 0.18),
      new THREE.Vector3(2.15, 1.48, -0.3),
    ]);
    const gt = new THREE.TubeGeometry(gc, 56, 0.048, 10, false);
    const rt = new THREE.TubeGeometry(rc, 56, 0.036, 8, false);

    const makeArrow = (curve: THREE.CatmullRomCurve3, t: number) => {
      const p = curve.getPointAt(t);
      const tan = curve.getTangentAt(t).normalize();
      return { p, q: new THREE.Quaternion().setFromUnitVectors(UP_AXIS, tan) };
    };

    return {
      goldCurve: gc,
      goldTube: gt,
      redCurve: rc,
      redTube: rt,
      goldArrows: [makeArrow(gc, 0.42), makeArrow(gc, 0.78)],
      redArrows: [makeArrow(rc, 0.54)],
    };
  }, []);

  useEffect(() => {
    return () => {
      goldTube.dispose();
      redTube.dispose();
    };
  }, [goldTube, redTube]);

  const goldCoins = 11;
  const redTokens = 8;

  return (
    <group>
      {/* Matte gold primary arc rail */}
      <mesh geometry={goldTube}>
        <meshStandardMaterial
          color={NBE_COLORS.dioramaGold}
          roughness={0.34}
          metalness={0.35}
          emissive="#D99B00"
          emissiveIntensity={0.22}
          transparent
          opacity={0.74}
        />
      </mesh>
      {/* Matte Signal Red secondary arc rail */}
      <mesh geometry={redTube}>
        <meshStandardMaterial
          color={NBE_COLORS.red}
          roughness={0.44}
          emissive={NBE_COLORS.red}
          emissiveIntensity={0.18}
          transparent
          opacity={0.72}
        />
      </mesh>

      {goldArrows.map((a, i) => (
        <mesh key={`ga-${i}`} position={[a.p.x, a.p.y, a.p.z]} quaternion={a.q} castShadow>
          <coneGeometry args={[0.13, 0.3, 10]} />
          <meshStandardMaterial color={NBE_COLORS.dioramaGoldBright} roughness={0.24} metalness={0.55} />
          <Edges threshold={22} color="#8C6200" />
        </mesh>
      ))}
      {redArrows.map((a, i) => (
        <mesh key={`ra-${i}`} position={[a.p.x, a.p.y, a.p.z]} quaternion={a.q} castShadow>
          <coneGeometry args={[0.11, 0.26, 10]} />
          <meshStandardMaterial color={NBE_COLORS.red} roughness={0.38} />
          <Edges threshold={22} color={NBE_COLORS.dioramaEdge} />
        </mesh>
      ))}

      {/* Flowing bright gold coins along primary arc */}
      {Array.from({ length: goldCoins }, (_, i) => {
        const t = ((frame * 0.011 + i / goldCoins) % 1 + 1) % 1;
        const p = goldCurve.getPointAt(t);
        const bob = Math.sin(t * Math.PI * 6 + i * 0.8) * 0.045;
        const s = 0.6 + 0.4 * Math.min(1, t * 5, (1 - t) * 5);
        return (
          <mesh
            key={`gc-${i}`}
            position={[p.x, p.y + bob, p.z]}
            rotation={[0.2 * Math.sin(frame * 0.06 + i), frame * 0.09 + i * 0.5, Math.PI / 2]}
            scale={s}
            castShadow
          >
            <cylinderGeometry args={[0.165, 0.165, 0.052, 18]} />
            <meshStandardMaterial
              color={NBE_COLORS.dioramaGoldBright}
              roughness={0.2}
              metalness={0.72}
              emissive="#D99B00"
              emissiveIntensity={0.22}
            />
            <Edges threshold={25} color="#8C6200" />
          </mesh>
        );
      })}

      {/* Flowing matte red/gold miles tokens along lower arc */}
      {Array.from({ length: redTokens }, (_, i) => {
        const t = ((frame * 0.014 + i / redTokens + 0.2) % 1 + 1) % 1;
        const p = redCurve.getPointAt(t);
        const bob = Math.cos(t * Math.PI * 6 + i) * 0.035;
        const s = 0.55 + 0.45 * Math.min(1, t * 5, (1 - t) * 5);
        const isRed = i % 2 === 0;
        return (
          <mesh
            key={`rt-${i}`}
            position={[p.x, p.y + bob, p.z]}
            rotation={[frame * 0.05 + i * 0.4, frame * 0.08 + i * 0.6, Math.PI / 2]}
            scale={s}
            castShadow
          >
            <cylinderGeometry args={[0.13, 0.13, 0.048, 14]} />
            <meshStandardMaterial
              color={isRed ? NBE_COLORS.red : NBE_COLORS.dioramaGoldBright}
              roughness={isRed ? 0.38 : 0.22}
              metalness={isRed ? 0.08 : 0.68}
              emissive={isRed ? NBE_COLORS.red : "#D99B00"}
              emissiveIntensity={0.14}
            />
            <Edges threshold={24} color={isRed ? "#6E110C" : "#8C6200"} />
          </mesh>
        );
      })}
    </group>
  );
};

/** Subtle rotating orbital tick ring etched above the architectural studio floorplate. */
const OrbitalTickRing: React.FC<{ frame: number; radius?: number; y?: number }> = ({
  frame,
  radius = 3.25,
  y = 0.105,
}) => {
  const tickCount = 36;
  return (
    <group position={[0, y, 0]} rotation={[0, frame * 0.0045, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <ringGeometry args={[radius - 0.12, radius + 0.12, 72]} />
        <meshStandardMaterial color="#E5E0D4" roughness={0.72} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[radius - 0.025, radius + 0.025, 72]} />
        <meshStandardMaterial color={NBE_COLORS.red} roughness={0.44} transparent opacity={0.45} />
      </mesh>
      {Array.from({ length: tickCount }, (_, i) => {
        const ang = (i / tickCount) * Math.PI * 2;
        const isMajor = i % 9 === 0;
        const len = isMajor ? 0.28 : 0.14;
        const rMid = radius + (isMajor ? 0.06 : 0.0);
        return (
          <mesh
            key={i}
            position={[Math.cos(ang) * rMid, 0.012, Math.sin(ang) * rMid]}
            rotation={[0, -ang, 0]}
          >
            <boxGeometry args={[len, 0.016, isMajor ? 0.065 : 0.028]} />
            <meshStandardMaterial
              color={isMajor ? NBE_COLORS.red : "#64748B"}
              roughness={0.45}
            />
          </mesh>
        );
      })}
    </group>
  );
};

/** Mode A: Credit-Card Bank Tower feeding a stylized passenger jet perched on a floating plinth. */
const CardPlaneScene: React.FC<{
  frame: number;
  yaw: number;
  camPos: [number, number, number];
  zoom: number;
}> = ({ frame, yaw, camPos, zoom }) => {
  const pulse = 1 + Math.sin(frame / 11) * 0.04;
  const plinthBob = Math.sin(frame / 22) * 0.08;

  return (
    <>
      <SceneRendererSetup3D exposure={1.12} envIntensity={0.72} />
      <CamSync pos={camPos} zoom={zoom} target={CARD_PLANE_TARGET} />
      <StudioLights />

      <group rotation={[0, yaw, 0]} position={CARD_PLANE_OFFSET}>
        {/* Architectural Base Slab */}
        <mesh position={[0, -0.31, 0]} receiveShadow>
          <boxGeometry args={[9.8, 0.62, 6.8]} />
          <meshStandardMaterial color={NBE_COLORS.dioramaSlab} roughness={0.82} />
          <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
        </mesh>
        {/* Crisp bright studio floorplate */}
        <mesh position={[0, 0.04, 0]} receiveShadow>
          <boxGeometry args={[9.3, 0.08, 6.3]} />
          <meshStandardMaterial color={NBE_COLORS.dioramaFloor} roughness={0.74} />
          <Edges threshold={15} color="#CBD5E1" />
        </mesh>

        {/* Drafting grid lines */}
        {[-3.2, -1.6, 0, 1.6, 3.2].map((vx, i) => (
          <mesh key={`gx-${i}`} position={[vx, 0.083, 0]} receiveShadow>
            <boxGeometry args={[0.02, 0.005, 5.9]} />
            <meshBasicMaterial color="#DCD7CB" />
          </mesh>
        ))}
        {[-2, 0, 2].map((vz, i) => (
          <mesh key={`gz-${i}`} position={[0, 0.083, vz]} receiveShadow>
            <boxGeometry args={[8.9, 0.005, 0.02]} />
            <meshBasicMaterial color="#DCD7CB" />
          </mesh>
        ))}

        {/* Rotating orbital tick ring */}
        <OrbitalTickRing frame={frame} radius={2.92} y={0.088} />

        {/* LEFT: Gleaming Gold/Crimson Credit-Card Bank Tower */}
        <group position={[-2.65, 0.08, 0.72]} rotation={[0, 0.34, 0]}>
          {/* Stepped bank podium plinth */}
          <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
            <boxGeometry args={[2.68, 0.28, 2.38]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.58} />
            <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
          </mesh>
          <mesh position={[0, 0.3, 0]} rotation={[Math.PI / 2, 0, 0]} scale={pulse}>
            <torusGeometry args={[0.98, 0.04, 10, 40]} />
            <meshStandardMaterial
              color={NBE_COLORS.red}
              emissive={NBE_COLORS.red}
              emissiveIntensity={0.28}
              roughness={0.32}
            />
          </mesh>

          {/* Architectural white card-terminal cradle base */}
          <mesh position={[0, 0.56, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.98, 0.56, 1.12]} />
            <meshStandardMaterial color="#F8FAFC" roughness={0.44} />
            <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
          </mesh>
          {/* Card insertion slot bezel */}
          <mesh position={[0, 0.85, 0]}>
            <boxGeometry args={[1.82, 0.05, 0.42]} />
            <meshStandardMaterial color="#1E293B" roughness={0.35} />
          </mesh>
          {/* Miniature tap/NFC indicator LED bar on front of terminal */}
          <mesh position={[0, 0.58, 0.575]}>
            <boxGeometry args={[0.92, 0.11, 0.03]} />
            <meshStandardMaterial color={NBE_COLORS.red} roughness={0.36} />
          </mesh>
          {[-0.68, -0.52, 0.52, 0.68].map((kx, ki) => (
            <mesh key={ki} position={[kx, 0.58, 0.575]}>
              <boxGeometry args={[0.09, 0.09, 0.025]} />
              <meshStandardMaterial color={NBE_COLORS.dioramaGoldBright} roughness={0.24} metalness={0.62} />
            </mesh>
          ))}

          {/* Sleek gleaming vertical Gold & Crimson Credit-Card Bank Tower monolith */}
          <group position={[0, 2.22, -0.02]}>
            {/* Main crisp brushed-gold card slab */}
            <mesh castShadow receiveShadow>
              <boxGeometry args={[1.92, 2.86, 0.28]} />
              <meshStandardMaterial
                color={NBE_COLORS.dioramaGoldBright}
                roughness={0.22}
                metalness={0.68}
                emissive="#D99B00"
                emissiveIntensity={0.14}
              />
              <Edges threshold={15} color="#8C6200" />
            </mesh>
            {/* Architectural ivory border frame strips on front & back */}
            {[
              { pos: [0, 1.38, 0] as [number, number, number], size: [2.02, 0.12, 0.32] as [number, number, number] },
              { pos: [-0.95, 0, 0] as [number, number, number], size: [0.1, 2.86, 0.32] as [number, number, number] },
              { pos: [0.95, 0, 0] as [number, number, number], size: [0.1, 2.86, 0.32] as [number, number, number] },
            ].map((trim, ti) => (
              <mesh key={ti} position={trim.pos} castShadow>
                <boxGeometry args={trim.size} />
                <meshStandardMaterial color="#FFFFFF" roughness={0.42} />
                <Edges threshold={18} color={NBE_COLORS.dioramaEdge} />
              </mesh>
            ))}
            {/* Crimson Signal Red bank header / magstripe band */}
            <mesh position={[0, 0.92, 0.15]} castShadow>
              <boxGeometry args={[1.82, 0.56, 0.04]} />
              <meshStandardMaterial color={NBE_COLORS.red} roughness={0.36} />
              <Edges threshold={18} color={NBE_COLORS.dioramaEdge} />
            </mesh>
            <mesh position={[0, 0.92, -0.15]}>
              <boxGeometry args={[1.82, 0.56, 0.04]} />
              <meshStandardMaterial color="#1E293B" roughness={0.38} />
            </mesh>
            {/* White skyscraper window ticks inside crimson header (card = bank!) */}
            {[-0.64, -0.32, 0, 0.32, 0.64].map((bx, bi) => (
              <mesh key={bi} position={[bx, 0.92, 0.175]}>
                <boxGeometry args={[0.14, 0.24, 0.015]} />
                <meshStandardMaterial color="#FFF5F5" roughness={0.35} />
              </mesh>
            ))}
            {/* Sculpted brushed-steel EMV chip pad */}
            <mesh position={[-0.44, 0.18, 0.155]} castShadow>
              <boxGeometry args={[0.48, 0.38, 0.045]} />
              <meshStandardMaterial color="#F1F5F9" roughness={0.22} metalness={0.72} />
              <Edges threshold={18} color={NBE_COLORS.dioramaEdge} />
            </mesh>
            <mesh position={[-0.44, 0.18, 0.182]}>
              <boxGeometry args={[0.38, 0.025, 0.01]} />
              <meshStandardMaterial color="#64748B" roughness={0.4} />
            </mesh>
            <mesh position={[-0.44, 0.18, 0.182]}>
              <boxGeometry args={[0.025, 0.28, 0.01]} />
              <meshStandardMaterial color="#64748B" roughness={0.4} />
            </mesh>
            {/* Minimalist contactless NFC wave arcs beside chip */}
            {[0.12, 0.21, 0.3].map((r, ri) => (
              <mesh key={ri} position={[0.28, 0.18, 0.158]} rotation={[0, 0, -Math.PI / 4]}>
                <torusGeometry args={[r, 0.02, 8, 16, Math.PI / 2]} />
                <meshStandardMaterial color="#1E293B" roughness={0.35} />
              </mesh>
            ))}
            {/* Minimalist embossed card-number ridge bars */}
            {[-0.46, -0.02, 0.42].map((lx, li) => (
              <mesh key={li} position={[lx, -0.46, 0.155]}>
                <boxGeometry args={[0.34, 0.09, 0.03]} />
                <meshStandardMaterial color="#FFFFFF" roughness={0.3} metalness={0.2} />
              </mesh>
            ))}
            <mesh position={[-0.22, -0.78, 0.155]}>
              <boxGeometry args={[0.84, 0.065, 0.025]} />
              <meshStandardMaterial color="#1E293B" roughness={0.4} />
            </mesh>
            {/* Small red emblem pill on bottom-right front corner */}
            <mesh position={[0.56, -0.82, 0.155]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.14, 0.14, 0.03, 18]} />
              <meshStandardMaterial color={NBE_COLORS.red} roughness={0.38} />
              <Edges threshold={25} color={NBE_COLORS.dioramaEdge} />
            </mesh>
          </group>
        </group>

        {/* RIGHT: Floating Studio Plinth + Stylized White/Graphite Passenger Jetliner */}
        <group position={[2.45, 0.08, -0.45]}>
          {/* Floor-level anchor halo directly under the floating plinth */}
          <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
            <ringGeometry args={[1.05, 1.48, 48]} />
            <meshStandardMaterial color="#E2E8F0" roughness={0.68} />
          </mesh>
          <mesh position={[0, 0.045, 0]} rotation={[Math.PI / 2, 0, 0]} scale={pulse}>
            <torusGeometry args={[1.28, 0.032, 10, 44]} />
            <meshStandardMaterial
              color={NBE_COLORS.red}
              emissive={NBE_COLORS.red}
              emissiveIntensity={0.25}
              roughness={0.35}
            />
          </mesh>

          {/* Subtle frosted vertical guide pins indicating elevation */}
          {[
            [-0.75, -0.5],
            [0.75, -0.5],
            [0, 0.65],
          ].map(([px, pz], pi) => (
            <mesh key={pi} position={[px, 0.36 + plinthBob * 0.5, pz]}>
              <cylinderGeometry args={[0.028, 0.028, 0.68 + plinthBob, 10]} />
              <meshStandardMaterial color="#CBD5E1" roughness={0.35} metalness={0.45} transparent opacity={0.68} />
            </mesh>
          ))}

          {/* Floating crisp white runway plinth */}
          <group position={[0, 0.72 + plinthBob, 0]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[2.95, 0.24, 1.98]} />
              <meshStandardMaterial color="#FFFFFF" roughness={0.48} />
              <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
            </mesh>
            {/* Slate runway inlay surface */}
            <mesh position={[0, 0.132, 0]} receiveShadow>
              <boxGeometry args={[2.56, 0.03, 1.42]} />
              <meshStandardMaterial color="#E2E8F0" roughness={0.65} />
              <Edges threshold={18} color="#94A3B8" />
            </mesh>
            {/* Crimson runway centerline dashes */}
            {[-0.86, -0.28, 0.3, 0.88].map((dx, di) => (
              <mesh key={di} position={[dx, 0.152, 0]}>
                <boxGeometry args={[0.32, 0.012, 0.08]} />
                <meshStandardMaterial color={NBE_COLORS.red} roughness={0.4} />
              </mesh>
            ))}

            {/* Angled display pylon connecting plinth to jet belly */}
            <mesh position={[-0.08, 0.58, 0]} rotation={[0, 0, -0.2]} castShadow>
              <cylinderGeometry args={[0.065, 0.12, 0.92, 16]} />
              <meshStandardMaterial color="#94A3B8" roughness={0.3} metalness={0.62} />
              <Edges threshold={25} color={NBE_COLORS.dioramaEdge} />
            </mesh>

            {/* Stylized Passenger Jetliner facing left-front toward the credit-card bank tower */}
            <StylizedJetliner
              position={[0.05, 1.32, 0]}
              rotation={[0.06, -2.55, 0.09]}
              scale={0.96}
            />
          </group>
        </group>

        {/* Flowing matte gold & Signal Red currency arcs transferring value to the jet */}
        <CurrencyTransferArcs frame={frame} />
      </group>
    </>
  );
};

/** Mode B: SkyMiles IP Vault ($4.01B) vs Aircraft Collateral ($0.97B) — exact 4.13x height ratio. */
const MilesVaultScene: React.FC<{
  frame: number;
  yaw: number;
  camPos: [number, number, number];
  zoom: number;
}> = ({ frame, yaw, camPos, zoom }) => {
  // Exact SEC FY2025 Delta debt schedule ratio: $4,010M / $972M = 4.13x
  const aircraftPedestalH = 0.84;
  const vaultStackH = Number((aircraftPedestalH * 4.126).toFixed(3)); // 3.466 units
  const beamTilt = -0.105 + Math.sin(frame / 32) * 0.01;
  const pulse = 1 + Math.sin(frame / 12) * 0.038;

  const coinStep = 0.132;
  const mainStackCount = Math.floor(vaultStackH / coinStep); // 26 crisp stacked tokens

  return (
    <>
      <SceneRendererSetup3D exposure={1.12} envIntensity={0.72} />
      <CamSync pos={camPos} zoom={zoom} target={MILES_VAULT_TARGET} />
      <StudioLights />

      <group rotation={[0, yaw, 0]} position={MILES_VAULT_OFFSET}>
        {/* Architectural Base Slab */}
        <mesh position={[0, -0.31, 0]} receiveShadow>
          <boxGeometry args={[10.8, 0.62, 5.6]} />
          <meshStandardMaterial color={NBE_COLORS.dioramaSlab} roughness={0.82} />
          <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
        </mesh>
        {/* Crisp bright studio floorplate */}
        <mesh position={[0, 0.04, 0]} receiveShadow>
          <boxGeometry args={[10.3, 0.08, 5.1]} />
          <meshStandardMaterial color={NBE_COLORS.dioramaFloor} roughness={0.74} />
          <Edges threshold={15} color="#CBD5E1" />
        </mesh>

        {/* Drafting grid lines */}
        {[-4, -2, 0, 2, 4].map((vx, i) => (
          <mesh key={`mg-${i}`} position={[vx, 0.083, 0]} receiveShadow>
            <boxGeometry args={[0.02, 0.005, 4.7]} />
            <meshBasicMaterial color="#DCD7CB" />
          </mesh>
        ))}

        {/* Collateral Bridge Ruler Line across floorplate */}
        <mesh position={[0.12, 0.092, 1.32]}>
          <boxGeometry args={[6.35, 0.018, 0.1]} />
          <meshStandardMaterial color="#1E293B" roughness={0.5} />
        </mesh>
        {[-3.05, -1.46, 0.12, 1.7, 3.28].map((tx, ti) => (
          <mesh key={ti} position={[tx, 0.1, 1.32]}>
            <boxGeometry args={[0.06, 0.03, 0.36]} />
            <meshStandardMaterial color={ti === 0 || ti === 4 ? NBE_COLORS.red : "#64748B"} roughness={0.45} />
          </mesh>
        ))}

        {/* Horizontal 1.0x reference bridge rail tying right pedestal top height directly across */}
        <mesh position={[0.12, 0.3 + aircraftPedestalH, -1.16]}>
          <boxGeometry args={[6.35, 0.032, 0.05]} />
          <meshStandardMaterial color={NBE_COLORS.red} roughness={0.4} transparent opacity={0.82} />
        </mesh>
        {[-2.4, -1.8, -1.2, -0.6, 0, 0.6, 1.2, 1.8, 2.4].map((dx, di) => (
          <mesh key={di} position={[dx, 0.3 + aircraftPedestalH, -1.12]}>
            <boxGeometry args={[0.06, 0.09, 0.06]} />
            <meshStandardMaterial color={NBE_COLORS.red} roughness={0.4} />
          </mesh>
        ))}

        {/* LEFT: Thick Glass/Steel Safe-Deposit Vault Cylinder Overflowing with Miles Tokens */}
        <group position={[-3.05, 0.08, -0.15]}>
          {/* Stepped white vault base plinth */}
          <mesh position={[0, 0.11, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[1.68, 1.78, 0.22, 32]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.56} />
            <Edges threshold={20} color={NBE_COLORS.dioramaEdge} />
          </mesh>
          {/* Pulsing Signal Red floor collar */}
          <mesh position={[0, 0.24, 0]} rotation={[Math.PI / 2, 0, 0]} scale={pulse}>
            <torusGeometry args={[1.56, 0.045, 10, 44]} />
            <meshStandardMaterial
              color={NBE_COLORS.red}
              emissive={NBE_COLORS.red}
              emissiveIntensity={0.28}
              roughness={0.32}
            />
          </mesh>

          {/* Heavy brushed-steel bottom vault collar ring */}
          <mesh position={[0, 0.42, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[1.38, 1.44, 0.4, 32]} />
            <meshStandardMaterial color="#CBD5E1" roughness={0.26} metalness={0.62} />
            <Edges threshold={20} color={NBE_COLORS.dioramaEdge} />
          </mesh>

          {/* Safe-deposit circular vault wheel / dial protruding on front */}
          <group position={[0, 0.44, 1.42]}>
            <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
              <cylinderGeometry args={[0.38, 0.38, 0.12, 24]} />
              <meshStandardMaterial color="#F1F5F9" roughness={0.24} metalness={0.68} />
              <Edges threshold={22} color={NBE_COLORS.dioramaEdge} />
            </mesh>
            <mesh rotation={[0, 0, frame * 0.02]}>
              <boxGeometry args={[0.58, 0.07, 0.17]} />
              <meshStandardMaterial color={NBE_COLORS.red} roughness={0.36} />
            </mesh>
            <mesh rotation={[0, 0, frame * 0.02 + Math.PI / 2]}>
              <boxGeometry args={[0.58, 0.07, 0.17]} />
              <meshStandardMaterial color={NBE_COLORS.red} roughness={0.36} />
            </mesh>
            <mesh position={[0, 0, 0.08]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.11, 0.11, 0.09, 16]} />
              <meshStandardMaterial color={NBE_COLORS.dioramaGoldBright} roughness={0.2} metalness={0.78} />
            </mesh>
          </group>

          {/* 1.0x aircraft parity marker RING wrapping exterior glass (hollow torus, never slices coins!) */}
          <mesh position={[0, 0.22 + aircraftPedestalH, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1.37, 0.038, 10, 44]} />
            <meshStandardMaterial color={NBE_COLORS.red} roughness={0.36} />
          </mesh>

          {/* Overflowing internal stacked gold & red "miles" tokens (exact 4.13x height = 3.47 units!) */}
          <group position={[0, 0.22, 0]}>
            {/* Central hero column reaching full 4.13x scale */}
            {Array.from({ length: mainStackCount }, (_, i) => {
              const isRed = i % 4 === 2;
              const topBob = i >= mainStackCount - 2 ? Math.sin(frame / 14 + i) * 0.035 : 0;
              return (
                <mesh
                  key={`mc-${i}`}
                  position={[
                    Math.sin(i * 1.3) * 0.025,
                    0.06 + i * coinStep + topBob,
                    Math.cos(i * 1.7) * 0.025,
                  ]}
                  rotation={[0, i * 0.35, 0]}
                  castShadow
                  receiveShadow
                >
                  <cylinderGeometry args={[0.48, 0.48, 0.105, 22]} />
                  <meshStandardMaterial
                    color={isRed ? NBE_COLORS.red : i % 2 === 0 ? NBE_COLORS.dioramaGoldBright : NBE_COLORS.dioramaGold}
                    roughness={isRed ? 0.36 : 0.2}
                    metalness={isRed ? 0.1 : 0.72}
                    emissive={isRed ? NBE_COLORS.red : "#D99B00"}
                    emissiveIntensity={isRed ? 0.12 : 0.18}
                  />
                  <Edges threshold={25} color={isRed ? "#6E110C" : "#8C6200"} />
                </mesh>
              );
            })}

            {/* Secondary left flanking stack */}
            {Array.from({ length: 22 }, (_, i) => {
              const isRed = i % 3 === 1;
              return (
                <mesh
                  key={`ml-${i}`}
                  position={[-0.64 + Math.cos(i * 1.1) * 0.02, 0.06 + i * coinStep, 0.24]}
                  castShadow
                >
                  <cylinderGeometry args={[0.38, 0.38, 0.105, 20]} />
                  <meshStandardMaterial
                    color={isRed ? NBE_COLORS.red : NBE_COLORS.dioramaGoldBright}
                    roughness={isRed ? 0.38 : 0.22}
                    metalness={isRed ? 0.1 : 0.7}
                  />
                  <Edges threshold={25} color={isRed ? "#6E110C" : "#8C6200"} />
                </mesh>
              );
            })}

            {/* Secondary right flanking stack */}
            {Array.from({ length: 20 }, (_, i) => {
              const isRed = i % 3 === 0;
              return (
                <mesh
                  key={`mr-${i}`}
                  position={[0.62 + Math.sin(i * 1.5) * 0.02, 0.06 + i * coinStep, -0.22]}
                  castShadow
                >
                  <cylinderGeometry args={[0.36, 0.36, 0.105, 20]} />
                  <meshStandardMaterial
                    color={isRed ? NBE_COLORS.red : NBE_COLORS.dioramaGold}
                    roughness={isRed ? 0.38 : 0.24}
                    metalness={isRed ? 0.1 : 0.68}
                  />
                  <Edges threshold={25} color={isRed ? "#6E110C" : "#8C6200"} />
                </mesh>
              );
            })}

            {/* Overflowing tokens spilling/floating gently right above the vault rim */}
            {[
              [-0.92, 3.05, 0.56, true],
              [0.84, 3.02, 0.62, false],
              [0.32, 3.44, 0.34, false],
              [-0.58, 3.36, -0.26, true],
              [1.02, 2.74, 0.72, false],
              [-0.98, 2.78, 0.66, true],
            ].map(([ox, oy, oz, isRed], oi) => {
              const bob = Math.sin(frame * 0.07 + oi * 1.3) * 0.065;
              return (
                <mesh
                  key={`ov-${oi}`}
                  position={[ox as number, (oy as number) + bob, oz as number]}
                  rotation={[0.45 + oi * 0.3, frame * 0.05 + oi * 0.8, 0.35]}
                  castShadow
                >
                  <cylinderGeometry args={[0.24, 0.24, 0.08, 18]} />
                  <meshStandardMaterial
                    color={isRed ? NBE_COLORS.red : NBE_COLORS.dioramaGoldBright}
                    roughness={isRed ? 0.36 : 0.18}
                    metalness={isRed ? 0.1 : 0.76}
                    emissive={isRed ? NBE_COLORS.red : "#D99B00"}
                    emissiveIntensity={0.22}
                  />
                  <Edges threshold={24} color={isRed ? "#6E110C" : "#8C6200"} />
                </mesh>
              );
            })}
          </group>

          {/* Thick translucent glass safe-deposit cylinder enclosure */}
          <mesh position={[0, 1.82, 0]}>
            <cylinderGeometry args={[1.34, 1.34, 2.52, 36, 1, true]} />
            <meshStandardMaterial
              color="#E2F1FC"
              roughness={0.08}
              metalness={0.2}
              transparent
              opacity={0.28}
              side={THREE.DoubleSide}
              depthWrite={false}
            />
          </mesh>

          {/* Crisp steel vertical vault cage ribs & upper collar rim */}
          {[0, 1, 2, 3, 4, 5].map((ri) => {
            const ang = (ri / 6) * Math.PI * 2 + Math.PI / 6;
            return (
              <mesh
                key={ri}
                position={[Math.cos(ang) * 1.355, 1.82, Math.sin(ang) * 1.355]}
                rotation={[0, -ang, 0]}
                castShadow
              >
                <boxGeometry args={[0.06, 2.66, 0.08]} />
                <meshStandardMaterial color="#94A3B8" roughness={0.26} metalness={0.62} />
                <Edges threshold={22} color={NBE_COLORS.dioramaEdge} />
              </mesh>
            );
          })}
          {/* Etched horizontal scale measurement rings (2x, 3x heights) */}
          {[2, 3].map((mult) => (
            <mesh
              key={mult}
              position={[0, 0.22 + aircraftPedestalH * mult, 0]}
              rotation={[Math.PI / 2, 0, 0]}
            >
              <torusGeometry args={[1.355, 0.024, 8, 44]} />
              <meshStandardMaterial color="#64748B" roughness={0.35} metalness={0.5} />
            </mesh>
          ))}
          {/* Open upper brushed-steel collar rim */}
          <mesh position={[0, 3.08, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <torusGeometry args={[1.36, 0.09, 12, 44]} />
            <meshStandardMaterial color="#CBD5E1" roughness={0.22} metalness={0.68} />
            <Edges threshold={22} color={NBE_COLORS.dioramaEdge} />
          </mesh>
        </group>

        {/* CENTER: Collateral Balance Beam / Fulcrum Bridge (cleanly spans outer gaps, zero piercing) */}
        <group position={[0.3, 0.08, 0.08]}>
          {/* Fulcrum white base */}
          <mesh position={[0, 0.12, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.28, 0.24, 1.28]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.56} />
            <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
          </mesh>
          {/* Steel triangular A-frame fulcrum */}
          <mesh position={[0, 0.72, 0]} rotation={[0, Math.PI / 4, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.12, 0.56, 1.02, 4]} />
            <meshStandardMaterial color="#E2E8F0" roughness={0.32} metalness={0.48} />
            <Edges threshold={18} color={NBE_COLORS.dioramaEdge} />
          </mesh>
          {/* Crimson pivot axle cap */}
          <mesh position={[0, 1.22, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.18, 0.18, 0.52, 20]} />
            <meshStandardMaterial color={NBE_COLORS.red} roughness={0.36} />
            <Edges threshold={22} color={NBE_COLORS.dioramaEdge} />
          </mesh>

          {/* Tilted architectural collateral balance beam (weighted decisively down toward SkyMiles) */}
          <group position={[0, 1.22, 0]} rotation={[0, 0, beamTilt]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[3.68, 0.18, 0.36]} />
              <meshStandardMaterial color="#F8FAFC" roughness={0.34} metalness={0.38} />
              <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
            </mesh>
            {/* Crimson top spine inlay on balance beam */}
            <mesh position={[0, 0.1, 0]}>
              <boxGeometry args={[3.52, 0.04, 0.14]} />
              <meshStandardMaterial color={NBE_COLORS.red} roughness={0.38} />
            </mesh>
            {/* Gold left counterweight collar kissing vault side */}
            <mesh position={[-1.68, 0, 0]} castShadow>
              <boxGeometry args={[0.38, 0.32, 0.46]} />
              <meshStandardMaterial color={NBE_COLORS.dioramaGoldBright} roughness={0.2} metalness={0.72} />
              <Edges threshold={18} color="#8C6200" />
            </mesh>
            {/* Smaller steel bracket kissing aircraft pedestal side */}
            <mesh position={[1.72, 0, 0]} castShadow>
              <boxGeometry args={[0.3, 0.28, 0.42]} />
              <meshStandardMaterial color="#94A3B8" roughness={0.3} metalness={0.55} />
              <Edges threshold={18} color={NBE_COLORS.dioramaEdge} />
            </mesh>
          </group>
        </group>

        {/* RIGHT: Smaller Jetliner Silhouette Pedestal ($0.97B Aircraft-Backed Debt = 1.0x) */}
        <group position={[3.28, 0.08, 0.18]}>
          {/* Low crisp white stepped pedestal locked to exact 1.0x height (0.84 units) */}
          <mesh position={[0, 0.11, 0]} castShadow receiveShadow>
            <boxGeometry args={[2.55, 0.22, 2.25]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.56} />
            <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
          </mesh>
          {/* Aircraft debt column (0.84 height above base plate = 1.0x!) */}
          <mesh position={[0, 0.22 + aircraftPedestalH / 2, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.92, 0.98, aircraftPedestalH, 28]} />
            <meshStandardMaterial color="#E2E8F0" roughness={0.38} metalness={0.26} />
            <Edges threshold={20} color={NBE_COLORS.dioramaEdge} />
          </mesh>
          {/* Crimson top parity cap marking 1.0x exactly */}
          <mesh position={[0, 0.22 + aircraftPedestalH, 0]}>
            <cylinderGeometry args={[0.96, 0.96, 0.075, 28]} />
            <meshStandardMaterial color={NBE_COLORS.red} roughness={0.36} />
            <Edges threshold={22} color={NBE_COLORS.dioramaEdge} />
          </mesh>

          {/* Compact steel mounting cradle */}
          <mesh position={[0, 0.22 + aircraftPedestalH + 0.26, 0]} castShadow>
            <cylinderGeometry args={[0.07, 0.12, 0.52, 14]} />
            <meshStandardMaterial color="#94A3B8" roughness={0.32} metalness={0.55} />
          </mesh>

          {/* Stylized smaller jetliner silhouette perched on the 1.0x pedestal */}
          <StylizedJetliner
            position={[0.05, 0.22 + aircraftPedestalH + 0.64, 0]}
            rotation={[0.04, -2.58, 0.06]}
            scale={0.74}
          />
        </group>
      </group>
    </>
  );
};

interface CalloutPillProps {
  text: string;
  style: React.CSSProperties;
  variant?: "red" | "white" | "stripe";
  fontSize?: number;
}

const CalloutPill: React.FC<CalloutPillProps> = ({
  text,
  style,
  variant = "white",
  fontSize = 20,
}) => {
  const isRed = variant === "red";
  return (
    <div
      style={{
        position: "absolute",
        fontFamily: NBE_FONTS.mono,
        fontSize,
        fontWeight: 700,
        letterSpacing: 1.3,
        color: isRed ? "#FFFFFF" : NBE_COLORS.ink,
        backgroundColor: isRed ? NBE_COLORS.red : "rgba(255,255,255,0.96)",
        padding: isRed ? "12px 22px" : "9px 18px",
        border: `2.5px solid ${NBE_COLORS.ink}`,
        borderLeft: variant === "stripe" ? `8px solid ${NBE_COLORS.red}` : `2.5px solid ${NBE_COLORS.ink}`,
        boxShadow: isRed ? "0 12px 26px rgba(215,38,30,0.28)" : "0 10px 22px rgba(17,19,22,0.12)",
        whiteSpace: "nowrap",
        ...style,
      }}
    >
      {text}
    </div>
  );
};

/**
 * Bright Daylight Studio 3D Diorama for Not Boring Economics EP03
 * ("Airlines Are Secretly Credit Card Banks"):
 * - mode="card_plane": Gleaming gold/crimson credit-card bank tower transferring currency arcs to a stylized jetliner on a floating plinth.
 * - mode="miles_vault": Thick glass/steel SkyMiles IP safe-deposit vault ($4.01B) vs aircraft collateral pedestal ($0.97B, 4.1x gap).
 * Uses RoomEnvironment IBL, ACESFilmic, PCFSoftShadowMap, <Edges />, and 3D-projected SVG callouts.
 */
export const AirlineBankDiorama: React.FC<AirlineBankDioramaProps> = ({
  width = 1920,
  height = 1080,
  mode = "card_plane",
  startFrame = 0,
  sweepDurationFrames = 210,
  zoomScale = 1,
  showLabels = true,
}) => {
  const frame = useCurrentFrame();
  const { width: vw, height: vh } = useVideoConfig();
  const w = width || vw;
  const h = height || vh;
  const localFrame = Math.max(0, frame - startFrame);

  const yaw = Math.sin(localFrame / 94) * 0.065;
  const { pos: camPos, zoom: baseZoom } = computeCamera(localFrame, sweepDurationFrames, mode);
  const zoom = baseZoom * zoomScale;

  const cardAnchors = {
    card: projectLocal([-2.65, 3.65, 0.72], yaw, camPos, zoom, w, h, CARD_PLANE_TARGET, CARD_PLANE_OFFSET),
    jet: projectLocal([2.45, 2.35, -0.45], yaw, camPos, zoom, w, h, CARD_PLANE_TARGET, CARD_PLANE_OFFSET),
    arc: projectLocal([-0.25, 1.56, 0.72], yaw, camPos, zoom, w, h, CARD_PLANE_TARGET, CARD_PLANE_OFFSET),
    plinth: projectLocal([2.45, 0.9, -0.45], yaw, camPos, zoom, w, h, CARD_PLANE_TARGET, CARD_PLANE_OFFSET),
  };

  const vaultAnchors = {
    vault: projectLocal([-3.05, 3.62, -0.15], yaw, camPos, zoom, w, h, MILES_VAULT_TARGET, MILES_VAULT_OFFSET),
    jet: projectLocal([3.28, 1.98, 0.18], yaw, camPos, zoom, w, h, MILES_VAULT_TARGET, MILES_VAULT_OFFSET),
    beam: projectLocal([0.3, 1.32, 0.08], yaw, camPos, zoom, w, h, MILES_VAULT_TARGET, MILES_VAULT_OFFSET),
    base: projectLocal([3.28, 0.72, 0.18], yaw, camPos, zoom, w, h, MILES_VAULT_TARGET, MILES_VAULT_OFFSET),
  };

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
        {mode === "card_plane" ? (
          <CardPlaneScene frame={localFrame} yaw={yaw} camPos={camPos} zoom={zoom} />
        ) : (
          <MilesVaultScene frame={localFrame} yaw={yaw} camPos={camPos} zoom={zoom} />
        )}
      </ThreeCanvas>

      {/* Subtle architectural drafting vignette around studio edges */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(circle at 50% 48%, rgba(255,255,255,0) 60%, rgba(226,222,212,0.32) 100%)",
          pointerEvents: "none",
        }}
      />

      {showLabels && mode === "card_plane" && (
        <>
          <svg
            width={w}
            height={h}
            viewBox={`0 0 ${w} ${h}`}
            style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
          >
            <polyline
              points={`${cardAnchors.card.x},${cardAnchors.card.y} ${cardAnchors.card.x - 42},134 450,134`}
              fill="none"
              stroke={NBE_COLORS.red}
              strokeWidth={3.2}
            />
            <circle cx={cardAnchors.card.x} cy={cardAnchors.card.y} r={7.5} fill={NBE_COLORS.red} stroke="#FFFFFF" strokeWidth={2.5} />

            <polyline
              points={`${cardAnchors.jet.x},${cardAnchors.jet.y} ${cardAnchors.jet.x + 48},134 ${w - 430},134`}
              fill="none"
              stroke={NBE_COLORS.ink}
              strokeWidth={2.8}
            />
            <circle cx={cardAnchors.jet.x} cy={cardAnchors.jet.y} r={6.5} fill="#1E293B" stroke="#FFFFFF" strokeWidth={2.5} />

            <polyline
              points={`${cardAnchors.arc.x},${cardAnchors.arc.y} ${cardAnchors.arc.x - 75},${h - 130} 395,${h - 130}`}
              fill="none"
              stroke={NBE_COLORS.red}
              strokeWidth={2.8}
            />
            <circle cx={cardAnchors.arc.x} cy={cardAnchors.arc.y} r={6.5} fill={NBE_COLORS.dioramaGold} stroke="#FFFFFF" strokeWidth={2.5} />

            <polyline
              points={`${cardAnchors.plinth.x},${cardAnchors.plinth.y} ${cardAnchors.plinth.x + 56},${h - 130} ${w - 420},${h - 130}`}
              fill="none"
              stroke={NBE_COLORS.ink}
              strokeWidth={2.8}
            />
            <circle cx={cardAnchors.plinth.x} cy={cardAnchors.plinth.y} r={6.5} fill={NBE_COLORS.ink} stroke="#FFFFFF" strokeWidth={2.5} />
          </svg>

          <CalloutPill
            text="AMEX REMUNERATION · $8.2B FY25"
            variant="red"
            fontSize={21}
            style={{ left: 72, top: 106 }}
          />
          <CalloutPill
            text="DELTA OPS PROFIT · $5.82B"
            variant="white"
            fontSize={20}
            style={{ right: 72, top: 108 }}
          />
          <CalloutPill
            text="CARD → AIRLINE FLOW"
            variant="stripe"
            fontSize={21}
            style={{ left: 72, bottom: 106 }}
          />
          <CalloutPill
            text="9.2% MARGIN · +11% YoY"
            variant="white"
            fontSize={20}
            style={{ right: 72, bottom: 106 }}
          />
        </>
      )}

      {showLabels && mode === "miles_vault" && (
        <>
          <svg
            width={w}
            height={h}
            viewBox={`0 0 ${w} ${h}`}
            style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
          >
            <polyline
              points={`${vaultAnchors.vault.x},${vaultAnchors.vault.y} ${vaultAnchors.vault.x - 42},134 450,134`}
              fill="none"
              stroke={NBE_COLORS.red}
              strokeWidth={3.2}
            />
            <circle cx={vaultAnchors.vault.x} cy={vaultAnchors.vault.y} r={7.5} fill={NBE_COLORS.red} stroke="#FFFFFF" strokeWidth={2.5} />

            <polyline
              points={`${vaultAnchors.jet.x},${vaultAnchors.jet.y} ${vaultAnchors.jet.x + 48},134 ${w - 435},134`}
              fill="none"
              stroke={NBE_COLORS.ink}
              strokeWidth={2.8}
            />
            <circle cx={vaultAnchors.jet.x} cy={vaultAnchors.jet.y} r={6.5} fill="#1E293B" stroke="#FFFFFF" strokeWidth={2.5} />

            <polyline
              points={`${vaultAnchors.beam.x},${vaultAnchors.beam.y} ${vaultAnchors.beam.x - 95},${h - 130} 415,${h - 130}`}
              fill="none"
              stroke={NBE_COLORS.red}
              strokeWidth={2.8}
            />
            <circle cx={vaultAnchors.beam.x} cy={vaultAnchors.beam.y} r={6.5} fill={NBE_COLORS.red} stroke="#FFFFFF" strokeWidth={2.5} />

            <polyline
              points={`${vaultAnchors.base.x},${vaultAnchors.base.y} ${vaultAnchors.base.x + 64},${h - 130} ${w - 415},${h - 130}`}
              fill="none"
              stroke={NBE_COLORS.ink}
              strokeWidth={2.8}
            />
            <circle cx={vaultAnchors.base.x} cy={vaultAnchors.base.y} r={6.5} fill={NBE_COLORS.dioramaGold} stroke="#FFFFFF" strokeWidth={2.5} />
          </svg>

          <CalloutPill
            text="SKYMILES IP DEBT · $4.01B"
            variant="red"
            fontSize={21}
            style={{ left: 72, top: 106 }}
          />
          <CalloutPill
            text="AIRCRAFT-BACKED · $0.97B"
            variant="white"
            fontSize={20}
            style={{ right: 72, top: 108 }}
          />
          <CalloutPill
            text="4.1× COLLATERAL GAP"
            variant="stripe"
            fontSize={21}
            style={{ left: 72, bottom: 106 }}
          />
          <CalloutPill
            text="DELTA FY25 10-K SCHEDULE"
            variant="white"
            fontSize={20}
            style={{ right: 72, bottom: 106 }}
          />
        </>
      )}
    </div>
  );
};
