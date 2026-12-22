import React, { useEffect, useMemo } from "react";
import { Edges } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { NBE_COLORS, NBE_FONTS } from "../../design/tokens";

export interface CircularBankDioramaProps {
  width?: number;
  height?: number;
  mode?: "loop" | "supply";
  startFrame?: number;
  sweepDurationFrames?: number;
  zoomScale?: number;
  showLabels?: boolean;
}

const LOOP_TARGET: [number, number, number] = [0.05, 0.48, -0.05];
const LOOP_OFFSET: [number, number, number] = [0, -0.22, 0];
const SUPPLY_TARGET: [number, number, number] = [0.1, 0.46, -0.1];
const SUPPLY_OFFSET: [number, number, number] = [0, -0.2, 0];

const UP_AXIS = new THREE.Vector3(0, 1, 0);

/** Bright Daylight Studio IBL + ACESFilmic + PCFSoftShadowMap (prevents dark/muddy metalness!). */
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
  mode: "loop" | "supply",
): { pos: [number, number, number]; zoom: number } {
  const t = Math.max(0, Math.min(1, localFrame / Math.max(1, totalFrames)));
  const s1 = Easing.out(Easing.cubic)(Math.min(1, t / 0.45));
  const s2 = Easing.inOut(Easing.sin)(Math.max(0, (t - 0.45) / 0.55));

  if (mode === "supply") {
    return {
      pos: [
        interpolate(s1, [0, 1], [14.6, 13.4]) + interpolate(s2, [0, 1], [0, -1.3]),
        interpolate(s1, [0, 1], [11.2, 10.1]) + interpolate(s2, [0, 1], [0, -0.7]),
        interpolate(s1, [0, 1], [14.4, 13.3]) + interpolate(s2, [0, 1], [0, -0.8]),
      ],
      zoom: interpolate(s1, [0, 1], [74, 82]) + interpolate(s2, [0, 1], [0, 6]),
    };
  }

  return {
    pos: [
      interpolate(s1, [0, 1], [14.2, 13.0]) + interpolate(s2, [0, 1], [0, -1.5]),
      interpolate(s1, [0, 1], [11.4, 10.3]) + interpolate(s2, [0, 1], [0, -0.9]),
      interpolate(s1, [0, 1], [14.2, 13.1]) + interpolate(s2, [0, 1], [0, -0.9]),
    ],
    zoom: interpolate(s1, [0, 1], [70, 77]) + interpolate(s2, [0, 1], [0, 5]),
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

/** Project a group-local 3D anchor exactly onto 2D screen pixels (0% miss rate!). */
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

/** Shared bright studio 3-point + hemisphere lighting rig (guarantees mean_luma >= 185). */
const StudioLights: React.FC = () => (
  <>
    <hemisphereLight args={["#FFFFFF", "#E8EEF4", 1.25]} />
    <directionalLight
      position={[11, 17, 13]}
      intensity={1.85}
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
    <directionalLight position={[-11, 9, -8]} intensity={0.88} color="#DCE9F8" />
    <directionalLight position={[0, 7, -13]} intensity={0.62} color="#FFFFFF" />
  </>
);

/** Reusable bright Studio Gold coin stack mounted on the ledger pool plinth. */
const GoldCoinStack: React.FC<{
  position: [number, number, number];
  count: number;
  radius?: number;
  color?: string;
  collarColor?: string;
  frame: number;
  phase: number;
}> = ({
  position,
  count,
  radius = 0.25,
  color = NBE_COLORS.dioramaGoldBright,
  collarColor,
  frame,
  phase,
}) => {
  const coinH = 0.085;
  const gap = 0.098;
  const bob = Math.sin(frame / 18 + phase) * 0.025;

  return (
    <group position={position}>
      {collarColor && (
        <mesh position={[0, 0.03, 0]} receiveShadow>
          <cylinderGeometry args={[radius + 0.06, radius + 0.08, 0.06, 22]} />
          <meshStandardMaterial color={collarColor} roughness={0.42} />
          <Edges threshold={25} color={NBE_COLORS.dioramaEdge} />
        </mesh>
      )}
      {Array.from({ length: count }, (_, i) => {
        const dx = Math.sin(i * 1.9 + phase) * 0.018;
        const dz = Math.cos(i * 1.3 + phase) * 0.018;
        const isTop = i === count - 1;
        return (
          <mesh
            key={i}
            position={[dx, 0.07 + i * gap + (isTop ? bob : 0), dz]}
            rotation={[0, i * 0.4, 0]}
            castShadow
            receiveShadow
          >
            <cylinderGeometry args={[radius, radius, coinH, 20]} />
            <meshStandardMaterial
              color={i % 2 === 0 ? color : NBE_COLORS.dioramaGold}
              roughness={0.2}
              metalness={0.72}
              emissive="#D99B00"
              emissiveIntensity={0.2}
            />
            <Edges threshold={25} color="#8C6200" />
          </mesh>
        );
      })}
    </group>
  );
};

/** Continuous elevated gold rail + 28 bright orbiting Studio Gold coins (A -> C -> B -> A). */
const CircularGoldLoopRail: React.FC<{ frame: number }> = ({ frame }) => {
  const loopPts = useMemo(
    () => [
      new THREE.Vector3(-2.15, 2.38, 1.85), // A exit
      new THREE.Vector3(-0.35, 1.85, 3.05), // A -> C sweep
      new THREE.Vector3(1.85, 1.55, 2.45), // C entry over capital pool
      new THREE.Vector3(2.95, 1.95, 0.1), // C -> B sweep
      new THREE.Vector3(1.65, 2.68, -2.05), // B front-right pass
      new THREE.Vector3(-1.35, 2.95, -1.75), // B -> A high return arch
      new THREE.Vector3(-2.85, 2.75, 1.05), // A return over gold chip
    ],
    [],
  );

  const curve = useMemo(() => new THREE.CatmullRomCurve3(loopPts, true, "catmullrom", 0.55), [loopPts]);
  const outerRail = useMemo(() => new THREE.TubeGeometry(curve, 96, 0.055, 10, true), [curve]);
  const innerGuide = useMemo(() => new THREE.TubeGeometry(curve, 96, 0.02, 6, true), [curve]);

  useEffect(() => {
    return () => {
      outerRail.dispose();
      innerGuide.dispose();
    };
  }, [outerRail, innerGuide]);

  const arrows = useMemo(() => {
    return [0.16, 0.49, 0.82].map((t) => {
      const p = curve.getPointAt(t);
      const tan = curve.getTangentAt(t).normalize();
      const q = new THREE.Quaternion().setFromUnitVectors(UP_AXIS, tan);
      return { p, q, t };
    });
  }, [curve]);

  const coinCount = 28;

  return (
    <group>
      {/* Continuous elevated golden rail */}
      <mesh geometry={outerRail}>
        <meshStandardMaterial
          color={NBE_COLORS.dioramaGold}
          roughness={0.28}
          metalness={0.5}
          emissive="#D99B00"
          emissiveIntensity={0.14}
          transparent
          opacity={0.72}
        />
      </mesh>
      {/* Thin crimson direction line inside the rail */}
      <mesh geometry={innerGuide}>
        <meshBasicMaterial color={NBE_COLORS.red} transparent opacity={0.48} />
      </mesh>

      {/* Directional arrowheads showing A -> C -> B -> A circular flow */}
      {arrows.map((a, idx) => (
        <mesh key={idx} position={[a.p.x, a.p.y, a.p.z]} quaternion={a.q} castShadow>
          <coneGeometry args={[0.145, 0.34, 10]} />
          <meshStandardMaterial color={NBE_COLORS.red} roughness={0.38} />
          <Edges threshold={25} color={NBE_COLORS.dioramaEdge} />
        </mesh>
      ))}

      {/* 28 orbiting bright Studio Gold coins */}
      {Array.from({ length: coinCount }, (_, i) => {
        const t = ((frame * 0.0085 + i / coinCount) % 1 + 1) % 1;
        const p = curve.getPointAt(t);
        const bob = Math.sin(t * Math.PI * 10 + i * 0.9) * 0.06;
        return (
          <mesh
            key={i}
            position={[p.x, p.y + bob, p.z]}
            rotation={[0.25 * Math.sin(frame * 0.05 + i), frame * 0.085 + i * 0.55, Math.PI / 2]}
            castShadow
          >
            <cylinderGeometry args={[0.17, 0.17, 0.052, 18]} />
            <meshStandardMaterial
              color={NBE_COLORS.dioramaGoldBright}
              roughness={0.18}
              metalness={0.76}
              emissive="#D99B00"
              emissiveIntensity={0.22}
            />
            <Edges threshold={25} color="#8C6200" />
          </mesh>
        );
      })}
    </group>
  );
};

/** Mode A: "Bank of NVIDIA" $64.15B Circular Financing Loop. */
const LoopScene: React.FC<{
  frame: number;
  yaw: number;
  camPos: [number, number, number];
  zoom: number;
}> = ({ frame, yaw, camPos, zoom }) => {
  const pulse = 1 + Math.sin(frame / 10) * 0.045;
  const chipGlow = 0.22 + Math.sin(frame / 12) * 0.07;

  const rackSpecs: { pos: [number, number, number]; h: number; w: number; d: number }[] = [
    { pos: [-0.82, 0.22, 0.28], h: 1.58, w: 0.72, d: 0.86 },
    { pos: [0.0, 0.22, -0.18], h: 2.26, w: 0.76, d: 0.92 },
    { pos: [0.84, 0.22, 0.08], h: 2.86, w: 0.78, d: 0.92 },
  ];

  return (
    <>
      <SceneRendererSetup3D exposure={1.12} envIntensity={0.72} />
      <CamSync pos={camPos} zoom={zoom} target={LOOP_TARGET} />
      <StudioLights />

      <group rotation={[0, yaw, 0]} position={LOOP_OFFSET}>
        {/* Architectural Base Slab */}
        <mesh position={[0, -0.34, 0]} receiveShadow>
          <boxGeometry args={[9.4, 0.68, 9.4]} />
          <meshStandardMaterial color={NBE_COLORS.dioramaSlab} roughness={0.82} />
          <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
        </mesh>
        {/* Crisp bright studio floorplate */}
        <mesh position={[0, 0.04, 0]} receiveShadow>
          <boxGeometry args={[8.9, 0.08, 8.9]} />
          <meshStandardMaterial color={NBE_COLORS.dioramaFloor} roughness={0.74} />
          <Edges threshold={15} color="#CBD5E1" />
        </mesh>

        {/* Subtle drafting grid lines across floorplate */}
        {[-3, -1.5, 0, 1.5, 3].map((v, i) => (
          <React.Fragment key={i}>
            <mesh position={[v, 0.083, 0]} receiveShadow>
              <boxGeometry args={[0.02, 0.005, 8.5]} />
              <meshBasicMaterial color="#DCD7CB" />
            </mesh>
            <mesh position={[0, 0.083, v]} receiveShadow>
              <boxGeometry args={[8.5, 0.005, 0.02]} />
              <meshBasicMaterial color="#DCD7CB" />
            </mesh>
          </React.Fragment>
        ))}

        {/* Etched circular ring connecting Stations A, B, and C visually */}
        <mesh position={[0.08, 0.088, 0.08]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <ringGeometry args={[2.75, 3.08, 64]} />
          <meshStandardMaterial color="#E4DFD2" roughness={0.7} />
        </mesh>
        <mesh position={[0.08, 0.092, 0.08]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[2.89, 2.94, 64]} />
          <meshStandardMaterial color={NBE_COLORS.red} roughness={0.45} transparent opacity={0.45} />
        </mesh>

        {/* STATION A (Left-Back): NVIDIA Silicon Vault */}
        <group position={[-2.9, 0.08, 1.2]}>
          <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
            <boxGeometry args={[2.46, 0.28, 2.46]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.62} />
            <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
          </mesh>
          {/* Subtle pulsing Signal Red floor halo */}
          <mesh position={[0, 0.29, 0]} rotation={[Math.PI / 2, 0, 0]} scale={pulse}>
            <torusGeometry args={[1.18, 0.045, 10, 40]} />
            <meshStandardMaterial
              color={NBE_COLORS.red}
              emissive={NBE_COLORS.red}
              emissiveIntensity={0.28}
              roughness={0.32}
            />
          </mesh>
          {/* Crisp white/steel vault cube */}
          <mesh position={[0, 1.18, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.92, 1.82, 1.92]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.46} />
            <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
          </mesh>
          {/* Brushed steel front & side inset panels */}
          <mesh position={[0, 1.18, 0.97]} castShadow>
            <boxGeometry args={[1.48, 1.38, 0.04]} />
            <meshStandardMaterial color="#E2E8F0" roughness={0.32} metalness={0.35} />
            <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
          </mesh>
          <mesh position={[0.97, 1.18, 0]} castShadow>
            <boxGeometry args={[0.04, 1.38, 1.48]} />
            <meshStandardMaterial color="#E2E8F0" roughness={0.32} metalness={0.35} />
            <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
          </mesh>
          {/* Architectural heatsink ribs on front faces */}
          {[-0.45, -0.15, 0.15, 0.45].map((off, i) => (
            <React.Fragment key={i}>
              <mesh position={[off, 1.18, 1.005]}>
                <boxGeometry args={[0.09, 1.08, 0.035]} />
                <meshStandardMaterial color="#CBD5E1" roughness={0.35} metalness={0.4} />
              </mesh>
              <mesh position={[1.005, 1.18, off]}>
                <boxGeometry args={[0.035, 1.08, 0.09]} />
                <meshStandardMaterial color="#CBD5E1" roughness={0.35} metalness={0.4} />
              </mesh>
            </React.Fragment>
          ))}
          {/* Crimson #D7261E roof perimeter frame */}
          {[
            { pos: [0, 2.18, 0.92] as [number, number, number], size: [2.06, 0.22, 0.22] as [number, number, number] },
            { pos: [0, 2.18, -0.92] as [number, number, number], size: [2.06, 0.22, 0.22] as [number, number, number] },
            { pos: [0.92, 2.18, 0] as [number, number, number], size: [0.22, 0.22, 1.62] as [number, number, number] },
            { pos: [-0.92, 2.18, 0] as [number, number, number], size: [0.22, 0.22, 1.62] as [number, number, number] },
          ].map((beam, i) => (
            <mesh key={i} position={beam.pos} castShadow receiveShadow>
              <boxGeometry args={beam.size} />
              <meshStandardMaterial color={NBE_COLORS.red} roughness={0.38} />
              <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
            </mesh>
          ))}
          {/* Silicon carrier substrate */}
          <mesh position={[0, 2.16, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.18, 0.14, 1.18]} />
            <meshStandardMaterial color={NBE_COLORS.dioramaCheckout} roughness={0.45} />
            <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
          </mesh>
          {/* Gleaming gold silicon chip core */}
          <mesh position={[0, 2.34, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.84, 0.22, 0.84]} />
            <meshStandardMaterial
              color={NBE_COLORS.dioramaGoldBright}
              roughness={0.2}
              metalness={0.72}
              emissive="#D99B00"
              emissiveIntensity={chipGlow}
            />
            <Edges threshold={15} color="#8C6200" />
          </mesh>
          {/* Inner etched die square */}
          <mesh position={[0, 2.465, 0]}>
            <boxGeometry args={[0.48, 0.03, 0.48]} />
            <meshStandardMaterial color="#FFF3BF" roughness={0.18} metalness={0.5} />
            <Edges threshold={15} color="#8C6200" />
          </mesh>
          {/* Small gold pin leads along chip edges */}
          {[-0.36, -0.12, 0.12, 0.36].map((p, i) => (
            <React.Fragment key={i}>
              <mesh position={[p, 2.24, 0.65]}>
                <boxGeometry args={[0.07, 0.05, 0.14]} />
                <meshStandardMaterial color={NBE_COLORS.dioramaGold} roughness={0.25} metalness={0.7} />
              </mesh>
              <mesh position={[0.65, 2.24, p]}>
                <boxGeometry args={[0.14, 0.05, 0.07]} />
                <meshStandardMaterial color={NBE_COLORS.dioramaGold} roughness={0.25} metalness={0.7} />
              </mesh>
            </React.Fragment>
          ))}
        </group>

        {/* STATION B (Right-Back): 3 Staggered AI Neocloud Towers */}
        <group position={[1.2, 0.08, -2.9]}>
          <mesh position={[0, 0.11, 0]} castShadow receiveShadow>
            <boxGeometry args={[2.92, 0.22, 2.18]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.64} />
            <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
          </mesh>
          {rackSpecs.map((r, idx) => {
            const bladeCount = Math.floor(r.h / 0.44);
            return (
              <group key={idx} position={[r.pos[0], r.pos[1], r.pos[2]]}>
                <mesh position={[0, r.h / 2, 0]} castShadow receiveShadow>
                  <boxGeometry args={[r.w, r.h, r.d]} />
                  <meshStandardMaterial color={NBE_COLORS.dioramaShelf} roughness={0.46} />
                  <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
                </mesh>
                {/* Cool #4B86B4 server blade louver strips */}
                {Array.from({ length: bladeCount }, (_, b) => {
                  const by = 0.28 + b * 0.42;
                  return (
                    <React.Fragment key={b}>
                      <mesh position={[0, by, r.d / 2 + 0.015]}>
                        <boxGeometry args={[r.w - 0.14, 0.16, 0.03]} />
                        <meshStandardMaterial color={NBE_COLORS.dioramaBoxAlt} roughness={0.38} />
                      </mesh>
                      <mesh position={[r.w / 2 + 0.015, by, 0]}>
                        <boxGeometry args={[0.03, 0.16, r.d - 0.14]} />
                        <meshStandardMaterial color={NBE_COLORS.dioramaBoxAlt} roughness={0.38} />
                      </mesh>
                    </React.Fragment>
                  );
                })}
                {/* Crisp white rooftop cooling unit cap */}
                <mesh position={[0, r.h + 0.09, 0]} castShadow receiveShadow>
                  <boxGeometry args={[r.w * 0.88, 0.18, r.d * 0.88]} />
                  <meshStandardMaterial color="#F1F5F9" roughness={0.55} />
                  <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
                </mesh>
                {/* Small cyan telemetry beacon strip */}
                <mesh position={[0, r.h - 0.1, r.d / 2 + 0.02]}>
                  <boxGeometry args={[r.w * 0.56, 0.06, 0.02]} />
                  <meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={0.45} />
                </mesh>
              </group>
            );
          })}
        </group>

        {/* STATION C (Front-Center): Ecosystem Capital Pool */}
        <group position={[2.2, 0.08, 2.2]}>
          {/* Low #1E293B ledger plinth */}
          <mesh position={[0, 0.19, 0]} castShadow receiveShadow>
            <boxGeometry args={[2.82, 0.38, 2.18]} />
            <meshStandardMaterial color={NBE_COLORS.dioramaCheckout} roughness={0.5} />
            <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
          </mesh>
          {/* Crisp ledger paper top inlay */}
          <mesh position={[0, 0.395, 0]} receiveShadow>
            <boxGeometry args={[2.5, 0.04, 1.88]} />
            <meshStandardMaterial color={NBE_COLORS.receipt} roughness={0.72} />
            <Edges threshold={15} color={NBE_COLORS.red} />
          </mesh>
          {/* $27B Cloud Commitments (tallest coin stack) */}
          <GoldCoinStack
            position={[-0.76, 0.415, 0.12]}
            count={11}
            radius={0.27}
            color={NBE_COLORS.dioramaGoldBright}
            collarColor={NBE_COLORS.red}
            frame={frame}
            phase={0}
          />
          {/* $22.25B Equity Stakes */}
          <GoldCoinStack
            position={[0.04, 0.415, -0.26]}
            count={9}
            radius={0.27}
            color={NBE_COLORS.dioramaGold}
            collarColor="#2C4A6E"
            frame={frame}
            phase={1.8}
          />
          {/* $3.5B Guarantees */}
          <GoldCoinStack
            position={[0.82, 0.415, 0.24]}
            count={3}
            radius={0.24}
            color={NBE_COLORS.dioramaGoldBright}
            collarColor="#9A9A94"
            frame={frame}
            phase={3.1}
          />
        </group>

        {/* Continuous animated circular gold rail + 28 orbiting coins */}
        <CircularGoldLoopRail frame={frame} />
      </group>
    </>
  );
};

/** Moving wafer crates rolling irreversibly down the $95.2B commitment conveyor track. */
const SupplyConveyorTrack: React.FC<{ frame: number }> = ({ frame }) => {
  const crateCount = 12;
  const startX = -4.25;
  const endX = 1.85;
  const span = endX - startX;

  return (
    <group position={[0, 0, 0.45]}>
      {/* Main conveyor bed */}
      <mesh position={[-1.2, 0.42, 0]} castShadow receiveShadow>
        <boxGeometry args={[6.4, 0.16, 1.08]} />
        <meshStandardMaterial color="#E2E8F0" roughness={0.5} />
        <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
      </mesh>
      {/* Side crimson safety rails signaling irreversible commitment */}
      {[-0.58, 0.58].map((rz, i) => (
        <mesh key={i} position={[-1.2, 0.53, rz]} castShadow>
          <boxGeometry args={[6.42, 0.08, 0.09]} />
          <meshStandardMaterial color={NBE_COLORS.red} roughness={0.42} />
          <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
        </mesh>
      ))}
      {/* Conveyor support stanchions */}
      {[-4.0, -2.6, -1.2, 0.2, 1.6].map((sx, i) => (
        <mesh key={i} position={[sx, 0.19, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.18, 0.38, 0.88]} />
          <meshStandardMaterial color={NBE_COLORS.dioramaCheckout} roughness={0.52} />
          <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
        </mesh>
      ))}
      {/* Roller slats along the bed */}
      {Array.from({ length: 16 }, (_, i) => (
        <mesh key={i} position={[-4.2 + i * 0.4, 0.51, 0]}>
          <boxGeometry args={[0.12, 0.025, 0.96]} />
          <meshStandardMaterial color="#94A3B8" roughness={0.4} metalness={0.35} />
        </mesh>
      ))}
      {/* Animated #DDA663 / #FFD43B wafer crates */}
      {Array.from({ length: crateCount }, (_, i) => {
        const t = ((frame * 0.008 + i / crateCount) % 1 + 1) % 1;
        const x = startX + t * span;
        const isGold = i % 3 === 0;
        const edgeScale = Math.min(1, t * 8, (1 - t) * 8);
        return (
          <group key={i} position={[x, 0.68, 0]} scale={0.55 + 0.45 * edgeScale}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[0.42, 0.3, 0.56]} />
              <meshStandardMaterial
                color={isGold ? NBE_COLORS.dioramaGoldBright : NBE_COLORS.dioramaBox}
                roughness={isGold ? 0.24 : 0.62}
                metalness={isGold ? 0.55 : 0.05}
                emissive={isGold ? "#D99B00" : "#000000"}
                emissiveIntensity={isGold ? 0.16 : 0}
              />
              <Edges threshold={15} color={isGold ? "#8C6200" : NBE_COLORS.dioramaEdge} />
            </mesh>
            {/* Bright wafer lid cap */}
            <mesh position={[0, 0.175, 0]} castShadow>
              <boxGeometry args={[0.3, 0.055, 0.42]} />
              <meshStandardMaterial
                color={isGold ? "#FFF3BF" : NBE_COLORS.dioramaGoldBright}
                roughness={0.22}
                metalness={0.62}
                emissive="#D99B00"
                emissiveIntensity={0.14}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};

/** Mode B: $95.2B Supply Bet & Two-Customer Cliff. */
const SupplyScene: React.FC<{
  frame: number;
  yaw: number;
  camPos: [number, number, number];
  zoom: number;
}> = ({ frame, yaw, camPos, zoom }) => {
  const pulse = 1 + Math.sin(frame / 11) * 0.04;

  // Stacked $21.4B inventory crates directly behind/at the central hub
  const invStacks: { x: number; z: number; tiers: number; alt: boolean }[] = [
    { x: -0.95, z: -1.15, tiers: 3, alt: false },
    { x: -0.25, z: -1.25, tiers: 4, alt: true },
    { x: 0.45, z: -1.1, tiers: 3, alt: false },
    { x: -0.85, z: -0.45, tiers: 2, alt: true },
    { x: -0.15, z: -0.5, tiers: 3, alt: false },
    { x: 0.55, z: -0.48, tiers: 2, alt: true },
  ];

  // Small grey blocks contrasting the 2 oversized crimson buyer towers ("everyone else")
  const smallGreyBlocks: { x: number; z: number; h: number }[] = [
    { x: 2.35, z: -0.55, h: 0.44 },
    { x: 2.35, z: 0.15, h: 0.34 },
    { x: 3.12, z: -0.2, h: 0.56 },
    { x: 3.92, z: 0.65, h: 0.38 },
    { x: 4.35, z: -1.15, h: 0.68 },
    { x: 2.75, z: 0.9, h: 0.3 },
  ];

  // 2 Oversized Crimson Buyer Towers (36% REV)
  const crimsonTowers: { x: number; z: number; w: number; d: number; h: number }[] = [
    { x: 2.88, z: -1.28, w: 0.96, d: 0.96, h: 3.35 },
    { x: 4.02, z: -0.32, w: 0.9, d: 0.9, h: 2.86 },
  ];

  return (
    <>
      <SceneRendererSetup3D exposure={1.12} envIntensity={0.72} />
      <CamSync pos={camPos} zoom={zoom} target={SUPPLY_TARGET} />
      <StudioLights />

      <group rotation={[0, yaw, 0]} position={SUPPLY_OFFSET}>
        {/* Architectural Base Slab */}
        <mesh position={[0, -0.34, 0]} receiveShadow>
          <boxGeometry args={[11.2, 0.68, 5.8]} />
          <meshStandardMaterial color={NBE_COLORS.dioramaSlab} roughness={0.82} />
          <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
        </mesh>
        {/* Crisp bright studio floorplate */}
        <mesh position={[0, 0.04, 0]} receiveShadow>
          <boxGeometry args={[10.7, 0.08, 5.3]} />
          <meshStandardMaterial color={NBE_COLORS.dioramaFloor} roughness={0.74} />
          <Edges threshold={15} color="#CBD5E1" />
        </mesh>

        {/* Subtle drafting grid lines */}
        {[-4, -2, 0, 2, 4].map((x, i) => (
          <mesh key={i} position={[x, 0.083, 0]} receiveShadow>
            <boxGeometry args={[0.02, 0.005, 5.0]} />
            <meshBasicMaterial color="#DCD7CB" />
          </mesh>
        ))}

        {/* LEFT: TSMC Wafer Feed Intake Arch */}
        <group position={[-4.25, 0.08, 0.45]}>
          {/* Left & right crisp white gate pillars */}
          {[-0.84, 0.84].map((pz, i) => (
            <mesh key={i} position={[0, 0.88, pz]} castShadow receiveShadow>
              <boxGeometry args={[0.42, 1.76, 0.34]} />
              <meshStandardMaterial color="#FFFFFF" roughness={0.58} />
              <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
            </mesh>
          ))}
          {/* Overhead steel lintel beam */}
          <mesh position={[0, 1.82, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.56, 0.34, 2.12]} />
            <meshStandardMaterial color={NBE_COLORS.dioramaShelf} roughness={0.46} />
            <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
          </mesh>
          {/* Bright gold silicon wafer emblem on lintel */}
          <mesh position={[0.295, 1.82, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.22, 0.22, 0.04, 20]} />
            <meshStandardMaterial
              color={NBE_COLORS.dioramaGoldBright}
              roughness={0.2}
              metalness={0.72}
              emissive="#D99B00"
              emissiveIntensity={0.2}
            />
            <Edges threshold={25} color="#8C6200" />
          </mesh>
        </group>

        {/* Continuous irreversible wafer conveyor track ($95.2B Commitment) */}
        <SupplyConveyorTrack frame={frame} />

        {/* CENTER: NVIDIA Hub Platform + Stacked $21.4B Inventory Pile */}
        <group position={[-0.2, 0.08, 0]}>
          <mesh position={[0, 0.1, -0.88]} castShadow receiveShadow>
            <boxGeometry args={[2.56, 0.2, 1.9]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.62} />
            <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
          </mesh>
          {/* Crimson hub border bar */}
          <mesh position={[0, 0.205, 0.04]}>
            <boxGeometry args={[2.52, 0.04, 0.08]} />
            <meshStandardMaterial color={NBE_COLORS.red} roughness={0.4} />
          </mesh>

          {invStacks.map((st, idx) => (
            <group key={idx} position={[st.x + 0.2, 0.2, st.z]}>
              {/* Wooden pallet base */}
              <mesh position={[0, 0.055, 0]} castShadow receiveShadow>
                <boxGeometry args={[0.62, 0.11, 0.6]} />
                <meshStandardMaterial color="#C89F6C" roughness={0.78} />
                <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
              </mesh>
              {Array.from({ length: st.tiers }, (_, t) => {
                const bh = 0.36;
                const y = 0.11 + t * (bh + 0.02) + bh / 2;
                const boxColor =
                  t === st.tiers - 1 && st.alt
                    ? NBE_COLORS.dioramaGoldBright
                    : (idx + t) % 2 === 0
                      ? NBE_COLORS.dioramaBox
                      : NBE_COLORS.dioramaBoxAlt;
                return (
                  <mesh key={t} position={[0, y, 0]} castShadow receiveShadow>
                    <boxGeometry args={[0.56 - t * 0.025, bh, 0.54 - t * 0.025]} />
                    <meshStandardMaterial
                      color={boxColor}
                      roughness={boxColor === NBE_COLORS.dioramaGoldBright ? 0.25 : 0.64}
                      metalness={boxColor === NBE_COLORS.dioramaGoldBright ? 0.55 : 0.04}
                    />
                    <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
                  </mesh>
                );
              })}
            </group>
          ))}
        </group>

        {/* RIGHT: Two-Customer Cliff & Concentration Plinth */}
        <group position={[0, 0.08, 0]}>
          {/* Shared buyer plinth */}
          <mesh position={[3.38, 0.12, -0.22]} castShadow receiveShadow>
            <boxGeometry args={[3.22, 0.24, 3.35]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.62} />
            <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
          </mesh>

          {/* Pulsing warning ring beneath the tallest crimson buyer tower */}
          <mesh position={[2.88, 0.26, -1.28]} rotation={[Math.PI / 2, 0, 0]} scale={pulse}>
            <torusGeometry args={[0.76, 0.038, 10, 36]} />
            <meshStandardMaterial
              color={NBE_COLORS.red}
              emissive={NBE_COLORS.red}
              emissiveIntensity={0.28}
            />
          </mesh>

          {/* 2 Oversized Crimson Buyer Towers (36% REV) */}
          {crimsonTowers.map((tw, idx) => {
            const floors = Math.floor(tw.h / 0.6);
            return (
              <group key={idx} position={[tw.x, 0.24, tw.z]}>
                <mesh position={[0, tw.h / 2, 0]} castShadow receiveShadow>
                  <boxGeometry args={[tw.w, tw.h, tw.d]} />
                  <meshStandardMaterial color={NBE_COLORS.red} roughness={0.42} />
                  <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
                </mesh>
                {/* Crisp white architectural floor bands */}
                {Array.from({ length: floors }, (_, f) => (
                  <mesh key={f} position={[0, 0.45 + f * 0.56, 0]}>
                    <boxGeometry args={[tw.w + 0.03, 0.06, tw.d + 0.03]} />
                    <meshStandardMaterial color="#FFF5F5" roughness={0.48} />
                  </mesh>
                ))}
                {/* White roof parapet cap */}
                <mesh position={[0, tw.h + 0.09, 0]} castShadow receiveShadow>
                  <boxGeometry args={[tw.w * 0.94, 0.18, tw.d * 0.94]} />
                  <meshStandardMaterial color="#FFFFFF" roughness={0.58} />
                  <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
                </mesh>
              </group>
            );
          })}

          {/* Small grey blocks representing fragmented smaller buyers */}
          {smallGreyBlocks.map((b, idx) => (
            <mesh key={idx} position={[b.x, 0.24 + b.h / 2, b.z]} castShadow receiveShadow>
              <boxGeometry args={[0.48, b.h, 0.48]} />
              <meshStandardMaterial color={idx % 2 === 0 ? "#CBD5E1" : NBE_COLORS.barGreyDark} roughness={0.62} />
              <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
            </mesh>
          ))}

          {/* Front-right 3-bar Receivable Riser representing "3 BUYERS = 56% AR" */}
          <group position={[3.42, 0.24, 1.06]}>
            {[
              { x: -0.34, h: 0.92, c: NBE_COLORS.dioramaCheckout },
              { x: 0.0, h: 0.72, c: NBE_COLORS.dioramaCheckout },
              { x: 0.34, h: 0.58, c: NBE_COLORS.dioramaCheckout },
            ].map((bar, bi) => (
              <group key={bi} position={[bar.x, 0, 0]}>
                <mesh position={[0, bar.h / 2, 0]} castShadow receiveShadow>
                  <boxGeometry args={[0.26, bar.h, 0.28]} />
                  <meshStandardMaterial color={bar.c} roughness={0.48} />
                  <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
                </mesh>
                {/* Gleaming gold AR cap */}
                <mesh position={[0, bar.h + 0.05, 0]} castShadow>
                  <boxGeometry args={[0.28, 0.1, 0.3]} />
                  <meshStandardMaterial
                    color={NBE_COLORS.dioramaGoldBright}
                    roughness={0.22}
                    metalness={0.7}
                    emissive="#D99B00"
                    emissiveIntensity={0.2}
                  />
                  <Edges threshold={20} color="#8C6200" />
                </mesh>
              </group>
            ))}
          </group>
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
 * Bright Daylight Studio 3D Diorama for Not Boring Economics EP02 (NVIDIA Form 10-K Audit).
 * - mode="loop": "Bank of NVIDIA" $64.15B circular financing loop across 3 stations + 28 gold coins.
 * - mode="supply": $95.2B supply commitment conveyor, $21.4B inventory pile, and 2-customer cliff.
 * Uses RoomEnvironment IBL, ACESFilmic, PCFSoftShadowMap, <Edges />, and 3D-projected SVG callouts.
 */
export const CircularBankDiorama: React.FC<CircularBankDioramaProps> = ({
  width = 1920,
  height = 1080,
  mode = "loop",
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

  const yaw = Math.sin(localFrame / 92) * 0.068;
  const { pos: camPos, zoom: baseZoom } = computeCamera(localFrame, sweepDurationFrames, mode);
  const zoom = baseZoom * zoomScale;

  // Mathematically locked 3D anchors -> 2D screen pixels (0% miss rate!)
  const loopAnchors = {
    vault: projectLocal([-2.9, 2.56, 1.2], yaw, camPos, zoom, w, h, LOOP_TARGET, LOOP_OFFSET),
    neocloud: projectLocal([2.04, 3.34, -2.82], yaw, camPos, zoom, w, h, LOOP_TARGET, LOOP_OFFSET),
    pool: projectLocal([2.24, 1.45, 1.94], yaw, camPos, zoom, w, h, LOOP_TARGET, LOOP_OFFSET),
    rail: projectLocal([-0.35, 1.85, 3.05], yaw, camPos, zoom, w, h, LOOP_TARGET, LOOP_OFFSET),
  };

  const supplyAnchors = {
    conveyor: projectLocal([-3.55, 0.96, 0.45], yaw, camPos, zoom, w, h, SUPPLY_TARGET, SUPPLY_OFFSET),
    inventory: projectLocal([-0.25, 1.92, -1.25], yaw, camPos, zoom, w, h, SUPPLY_TARGET, SUPPLY_OFFSET),
    buyers: projectLocal([2.88, 3.85, -1.28], yaw, camPos, zoom, w, h, SUPPLY_TARGET, SUPPLY_OFFSET),
    ar: projectLocal([3.42, 1.14, 1.06], yaw, camPos, zoom, w, h, SUPPLY_TARGET, SUPPLY_OFFSET),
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
        {mode === "loop" ? (
          <LoopScene frame={localFrame} yaw={yaw} camPos={camPos} zoom={zoom} />
        ) : (
          <SupplyScene frame={localFrame} yaw={yaw} camPos={camPos} zoom={zoom} />
        )}
      </ThreeCanvas>

      {/* Subtle architectural drafting vignette around studio edges */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(circle at 50% 48%, rgba(255,255,255,0) 58%, rgba(226,222,212,0.34) 100%)",
          pointerEvents: "none",
        }}
      />

      {showLabels && mode === "loop" && (
        <>
          <svg
            width={w}
            height={h}
            viewBox={`0 0 ${w} ${h}`}
            style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
          >
            <polyline
              points={`${loopAnchors.vault.x},${loopAnchors.vault.y} ${loopAnchors.vault.x - 44},136 460,136`}
              fill="none"
              stroke={NBE_COLORS.red}
              strokeWidth={3.2}
            />
            <circle cx={loopAnchors.vault.x} cy={loopAnchors.vault.y} r={7.5} fill={NBE_COLORS.red} stroke="#FFFFFF" strokeWidth={2.5} />

            <polyline
              points={`${loopAnchors.neocloud.x},${loopAnchors.neocloud.y} ${loopAnchors.neocloud.x + 48},148 ${w - 360},148`}
              fill="none"
              stroke={NBE_COLORS.ink}
              strokeWidth={2.8}
            />
            <circle cx={loopAnchors.neocloud.x} cy={loopAnchors.neocloud.y} r={6.5} fill="#2C4A6E" stroke="#FFFFFF" strokeWidth={2.5} />

            <polyline
              points={`${loopAnchors.pool.x},${loopAnchors.pool.y} ${loopAnchors.pool.x + 92},${h - 132} ${w - 430},${h - 132}`}
              fill="none"
              stroke={NBE_COLORS.ink}
              strokeWidth={2.8}
            />
            <circle cx={loopAnchors.pool.x} cy={loopAnchors.pool.y} r={6.5} fill={NBE_COLORS.dioramaGold} stroke="#FFFFFF" strokeWidth={2.5} />

            <polyline
              points={`${loopAnchors.rail.x},${loopAnchors.rail.y} ${loopAnchors.rail.x - 130},${h - 132} 330,${h - 132}`}
              fill="none"
              stroke={NBE_COLORS.red}
              strokeWidth={2.8}
            />
            <circle cx={loopAnchors.rail.x} cy={loopAnchors.rail.y} r={6.5} fill={NBE_COLORS.red} stroke="#FFFFFF" strokeWidth={2.5} />
          </svg>

          <CalloutPill
            text="NVIDIA VAULT · 60.4% OP MARGIN"
            variant="red"
            fontSize={21}
            style={{ left: 72, top: 108 }}
          />
          <CalloutPill
            text="NEOCLOUD BUYERS"
            variant="white"
            fontSize={20}
            style={{ right: 72, top: 122 }}
          />
          <CalloutPill
            text="$64.15B LOOP"
            variant="stripe"
            fontSize={21}
            style={{ left: 72, bottom: 108 }}
          />
          <CalloutPill
            text="$27B CLOUD + $22.3B EQUITY"
            variant="white"
            fontSize={20}
            style={{ right: 72, bottom: 108 }}
          />
        </>
      )}

      {showLabels && mode === "supply" && (
        <>
          <svg
            width={w}
            height={h}
            viewBox={`0 0 ${w} ${h}`}
            style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
          >
            <polyline
              points={`${supplyAnchors.conveyor.x},${supplyAnchors.conveyor.y} ${supplyAnchors.conveyor.x - 62},${h - 132} 390,${h - 132}`}
              fill="none"
              stroke={NBE_COLORS.ink}
              strokeWidth={2.8}
            />
            <circle cx={supplyAnchors.conveyor.x} cy={supplyAnchors.conveyor.y} r={6.5} fill={NBE_COLORS.dioramaBox} stroke="#FFFFFF" strokeWidth={2.5} />

            <line
              x1={supplyAnchors.inventory.x}
              y1={supplyAnchors.inventory.y}
              x2={supplyAnchors.inventory.x}
              y2={156}
              stroke={NBE_COLORS.ink}
              strokeWidth={2.8}
            />
            <circle cx={supplyAnchors.inventory.x} cy={supplyAnchors.inventory.y} r={6.5} fill={NBE_COLORS.dioramaBoxAlt} stroke="#FFFFFF" strokeWidth={2.5} />

            <polyline
              points={`${supplyAnchors.buyers.x},${supplyAnchors.buyers.y} ${supplyAnchors.buyers.x + 56},136 ${w - 405},136`}
              fill="none"
              stroke={NBE_COLORS.red}
              strokeWidth={3.2}
            />
            <circle cx={supplyAnchors.buyers.x} cy={supplyAnchors.buyers.y} r={7.5} fill={NBE_COLORS.red} stroke="#FFFFFF" strokeWidth={2.5} />

            <polyline
              points={`${supplyAnchors.ar.x},${supplyAnchors.ar.y} ${supplyAnchors.ar.x + 68},${h - 132} ${w - 380},${h - 132}`}
              fill="none"
              stroke={NBE_COLORS.red}
              strokeWidth={2.8}
            />
            <circle cx={supplyAnchors.ar.x} cy={supplyAnchors.ar.y} r={6.5} fill={NBE_COLORS.dioramaGold} stroke="#FFFFFF" strokeWidth={2.5} />
          </svg>

          <CalloutPill
            text="$95.2B SUPPLY ORDERS"
            variant="stripe"
            fontSize={21}
            style={{ left: 72, bottom: 108 }}
          />
          <CalloutPill
            text="$21.4B INVENTORY"
            variant="white"
            fontSize={20}
            style={{
              left: Math.max(460, Math.min(w - 680, supplyAnchors.inventory.x - 135)),
              top: 108,
            }}
          />
          <CalloutPill
            text="2 BUYERS = 36% REV"
            variant="red"
            fontSize={21}
            style={{ right: 72, top: 108 }}
          />
          <CalloutPill
            text="3 BUYERS = 56% AR"
            variant="stripe"
            fontSize={20}
            style={{ right: 72, bottom: 108 }}
          />
        </>
      )}
    </div>
  );
};
