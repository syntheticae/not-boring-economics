import React, { useEffect, useMemo } from "react";
import { Edges } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { NBE_COLORS, NBE_FONTS } from "../../design/tokens";

export interface IsoDioramaProps {
  width?: number;
  height?: number;
  vaultLabel?: string;
  marginLabel?: string;
  checkoutLabel?: string;
  shelvesLabel?: string;
  showLabels?: boolean;
  startFrame?: number;
  /** Gentle camera yaw drift in radians */
  orbitAmplitude?: number;
  /** Total duration of this beat for 2-stage dynamic camera sweep */
  sweepDurationFrames?: number;
  /** Optional orthographic zoom multiplier (e.g. ~0.58 for 1080px-wide 9:16 portrait frames) */
  zoomScale?: number;
}

const TARGET: [number, number, number] = [0, 1.1, 0];
const GROUP_OFFSET: [number, number, number] = [0, -0.25, 0];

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
function computeIsoCamera(localFrame: number, totalFrames: number) {
  const t = Math.max(0, Math.min(1, localFrame / Math.max(1, totalFrames)));
  // Stage 1 (0 -> 0.45): crisp establishing pull-in; Stage 2 (0.45 -> 1.0): subtle hero push toward vault + coin river
  const s1 = Easing.out(Easing.cubic)(Math.min(1, t / 0.45));
  const s2 = Easing.inOut(Easing.sin)(Math.max(0, (t - 0.45) / 0.55));

  const px = interpolate(s1, [0, 1], [13.8, 12.6]) + interpolate(s2, [0, 1], [0, -1.8]);
  const py = interpolate(s1, [0, 1], [11.2, 10.0]) + interpolate(s2, [0, 1], [0, -1.2]);
  const pz = interpolate(s1, [0, 1], [13.8, 12.8]) + interpolate(s2, [0, 1], [0, -0.6]);
  const zoom = interpolate(s1, [0, 1], [82, 92]) + interpolate(s2, [0, 1], [0, 8]);

  return { pos: [px, py, pz] as [number, number, number], zoom };
}

/** Sync ThreeCanvas orthographic camera deterministically on every frame. */
const CameraRigSync: React.FC<{ pos: [number, number, number]; zoom: number }> = ({ pos, zoom }) => {
  const { camera } = useThree();
  camera.position.set(pos[0], pos[1], pos[2]);
  camera.zoom = zoom;
  camera.lookAt(TARGET[0], TARGET[1], TARGET[2]);
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
  return null;
};

/** Project a group-local 3D anchor exactly onto 2D screen pixels (0% miss rate!). */
function projectLocalToScreen(
  localPt: [number, number, number],
  yaw: number,
  camPos: [number, number, number],
  zoom: number,
  width: number,
  height: number,
): { x: number; y: number } {
  const v = new THREE.Vector3(...localPt);
  v.applyAxisAngle(new THREE.Vector3(0, 1, 0), yaw);
  v.add(new THREE.Vector3(...GROUP_OFFSET));

  const cam = new THREE.OrthographicCamera(-width / 2, width / 2, height / 2, -height / 2, 0.1, 100);
  cam.position.set(...camPos);
  cam.zoom = zoom;
  cam.lookAt(...TARGET);
  cam.updateProjectionMatrix();
  cam.updateMatrixWorld();

  v.project(cam);
  return {
    x: (v.x * 0.5 + 0.5) * width,
    y: (-v.y * 0.5 + 0.5) * height,
  };
}

const CoinStream: React.FC<{
  points: [number, number, number][];
  count: number;
  speed: number;
  radius: number;
  frame: number;
  color: string;
}> = ({ points, count, speed, radius, frame, color }) => {
  const curve = useMemo(
    () => new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p))),
    [points],
  );
  const positions = useMemo(() => {
    const arr: { pos: THREE.Vector3; rotY: number; rotZ: number; scale: number }[] = [];
    for (let i = 0; i < count; i++) {
      const t = ((frame * speed + i / count) % 1 + 1) % 1;
      const pos = curve.getPointAt(t);
      const bob = Math.sin(t * Math.PI * 6 + i) * 0.055;
      const fade = Math.min(1, t * 5, (1 - t) * 5);
      arr.push({
        pos: new THREE.Vector3(pos.x, pos.y + bob, pos.z),
        rotY: frame * 0.09 + i * 0.65,
        rotZ: Math.PI / 2,
        scale: 0.48 + 0.52 * fade,
      });
    }
    return arr;
  }, [curve, count, speed, frame]);

  return (
    <group>
      {positions.map((c, i) => (
        <mesh
          key={i}
          position={[c.pos.x, c.pos.y, c.pos.z]}
          rotation={[0, c.rotY, c.rotZ]}
          scale={c.scale}
          castShadow
        >
          <cylinderGeometry args={[radius, radius, radius * 0.3, 18]} />
          <meshStandardMaterial
            color={color}
            roughness={0.2}
            metalness={0.78}
            emissive="#D99B00"
            emissiveIntensity={0.2}
          />
          <Edges threshold={25} color="#8C6200" />
        </mesh>
      ))}
    </group>
  );
};

const WarehouseScene: React.FC<{
  frame: number;
  yaw: number;
  camPos: [number, number, number];
  zoom: number;
}> = ({ frame, yaw, camPos, zoom }) => {
  const shelfRows = [-2.2, -0.6, 1.0];
  const shelfCols = [-2.6, -1.3, 0.0, 1.3];

  const mainStreamPts: [number, number, number][] = useMemo(
    () => [
      [1.9, 0.7, 2.2],
      [0.4, 2.35, 1.4],
      [-2.0, 3.65, 0.1],
      [-4.1, 3.55, -1.15],
    ],
    [],
  );
  const tricklePts: [number, number, number][] = useMemo(
    () => [
      [-0.35, 1.3, -1.0],
      [1.5, 2.4, -1.35],
      [3.35, 3.05, -1.55],
      [4.2, 2.9, -1.55],
    ],
    [],
  );

  const mainLine = useMemo(() => {
    const c = new THREE.CatmullRomCurve3(mainStreamPts.map((p) => new THREE.Vector3(...p)));
    return new THREE.TubeGeometry(c, 36, 0.045, 8, false);
  }, [mainStreamPts]);

  const trickleLine = useMemo(() => {
    const c = new THREE.CatmullRomCurve3(tricklePts.map((p) => new THREE.Vector3(...p)));
    return new THREE.TubeGeometry(c, 24, 0.025, 6, false);
  }, [tricklePts]);

  const ringPulse = 1 + Math.sin(frame / 10) * 0.05;

  return (
    <>
      <SceneRendererSetup3D exposure={1.12} envIntensity={0.72} />
      <CameraRigSync pos={camPos} zoom={zoom} />

      {/* Bright crisp architectural 3-point daylight studio lighting */}
      <hemisphereLight args={["#FFFFFF", "#E6ECF2", 1.1]} />
      <directionalLight
        position={[10, 16, 12]}
        intensity={1.75}
        color="#FFF9EE"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-near={1}
        shadow-camera-far={45}
        shadow-camera-left={-9}
        shadow-camera-right={9}
        shadow-camera-top={9}
        shadow-camera-bottom={-9}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
      />
      <directionalLight position={[-10, 9, -8]} intensity={0.78} color="#DCE9F8" />
      <directionalLight position={[0, 6, -12]} intensity={0.55} color="#FFFFFF" />

      <group rotation={[0, yaw, 0]} position={GROUP_OFFSET}>
        {/* Ground slab */}
        <mesh position={[0, -0.35, 0]} receiveShadow>
          <boxGeometry args={[8.8, 0.7, 7.2]} />
          <meshStandardMaterial color={NBE_COLORS.dioramaSlab} roughness={0.82} />
          <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
        </mesh>

        {/* Crisp bright polished concrete warehouse floor */}
        <mesh position={[0, 0.02, 0]} receiveShadow>
          <boxGeometry args={[8.2, 0.08, 6.6]} />
          <meshStandardMaterial color={NBE_COLORS.dioramaFloor} roughness={0.72} />
          <Edges threshold={15} color="#CBD5E1" />
        </mesh>

        {/* Painted safety yellow warehouse aisle stripes */}
        {[-1.4, 0.2, 1.8].map((z, i) => (
          <mesh key={i} position={[-0.6, 0.065, z]} receiveShadow>
            <boxGeometry args={[5.8, 0.01, 0.09]} />
            <meshStandardMaterial color="#F5B800" roughness={0.6} />
          </mesh>
        ))}

        {/* Cutaway architectural walls (crisp daylight white + crisp drafting edges) */}
        <mesh position={[0, 1.38, -3.25]} castShadow receiveShadow>
          <boxGeometry args={[8.2, 2.68, 0.18]} />
          <meshStandardMaterial color={NBE_COLORS.dioramaWall} roughness={0.78} />
          <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
        </mesh>
        <mesh position={[-4.05, 1.38, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.18, 2.68, 6.6]} />
          <meshStandardMaterial color={NBE_COLORS.dioramaWall} roughness={0.78} />
          <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
        </mesh>
        {/* Signal Red architectural Costco-nod stripe along cutaway upper wall */}
        <mesh position={[0, 2.48, -3.14]}>
          <boxGeometry args={[8.1, 0.22, 0.04]} />
          <meshStandardMaterial color={NBE_COLORS.red} roughness={0.42} />
        </mesh>
        <mesh position={[-3.94, 2.48, 0]}>
          <boxGeometry args={[0.04, 0.22, 6.5]} />
          <meshStandardMaterial color="#2C4A6E" roughness={0.42} />
        </mesh>

        {/* Bulk pallet steel shelves */}
        {shelfRows.map((rz, rIdx) => (
          <group key={rIdx} position={[-0.7, 0, rz]}>
            <mesh position={[0, 0.9, 0]} castShadow receiveShadow>
              <boxGeometry args={[5.4, 0.09, 0.85]} />
              <meshStandardMaterial color={NBE_COLORS.dioramaShelf} roughness={0.55} />
              <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
            </mesh>
            <mesh position={[0, 1.72, 0]} castShadow receiveShadow>
              <boxGeometry args={[5.4, 0.09, 0.85]} />
              <meshStandardMaterial color={NBE_COLORS.dioramaShelf} roughness={0.55} />
              <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
            </mesh>
            {/* Corner upright beams */}
            {[-2.62, 0.0, 2.62].map((bx, bi) => (
              <mesh key={bi} position={[bx, 1.0, 0]} castShadow>
                <boxGeometry args={[0.08, 1.98, 0.82]} />
                <meshStandardMaterial color="#D7261E" roughness={0.48} />
                <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
              </mesh>
            ))}
            {shelfCols.map((cx, cIdx) => {
              const alt = (rIdx + cIdx) % 2 === 0;
              const h1 = 0.56 + ((rIdx * 3 + cIdx) % 3) * 0.12;
              const h2 = 0.46 + ((rIdx + cIdx * 2) % 3) * 0.1;
              return (
                <group key={cIdx} position={[cx + 0.65, 0, 0]}>
                  <mesh position={[0, 0.08 + h1 / 2, 0]} castShadow receiveShadow>
                    <boxGeometry args={[0.92, h1, 0.66]} />
                    <meshStandardMaterial
                      color={alt ? NBE_COLORS.dioramaBox : NBE_COLORS.dioramaBoxAlt}
                      roughness={0.72}
                    />
                    <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
                  </mesh>
                  <mesh position={[0, 0.96 + h2 / 2, 0]} castShadow receiveShadow>
                    <boxGeometry args={[0.82, h2, 0.62]} />
                    <meshStandardMaterial
                      color={!alt ? NBE_COLORS.dioramaBox : "#F1DEC2"}
                      roughness={0.72}
                    />
                    <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
                  </mesh>
                </group>
              );
            })}
          </group>
        ))}

        {/* Checkout lanes (front-right crisp dark slate + green monitor accents) */}
        {[1.1, 2.0, 2.9].map((cx, i) => (
          <group key={i} position={[cx, 0, 2.2]}>
            <mesh position={[0, 0.36, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.46, 0.68, 1.38]} />
              <meshStandardMaterial color={NBE_COLORS.dioramaCheckout} roughness={0.5} />
              <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
            </mesh>
            <mesh position={[0, 0.78, -0.35]} castShadow>
              <boxGeometry args={[0.28, 0.22, 0.24]} />
              <meshStandardMaterial color="#334155" roughness={0.38} />
              <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
            </mesh>
            <mesh position={[0, 0.78, -0.22]}>
              <boxGeometry args={[0.22, 0.14, 0.02]} />
              <meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={0.45} />
            </mesh>
          </group>
        ))}

        {/* Floating Membership Vault (left-high hero anchor with Signal Red base ring) */}
        <group position={[-4.2, 3.25, -1.2]}>
          <mesh position={[0, -0.68, 0]} castShadow receiveShadow>
            <boxGeometry args={[2.18, 0.24, 2.18]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.62} />
            <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
          </mesh>
          {/* Glowing Signal Red vault platform ring */}
          <mesh position={[0, -0.53, 0]} rotation={[Math.PI / 2, 0, 0]} scale={ringPulse}>
            <torusGeometry args={[1.02, 0.055, 12, 36]} />
            <meshStandardMaterial
              color={NBE_COLORS.red}
              emissive={NBE_COLORS.red}
              emissiveIntensity={0.32}
              roughness={0.32}
            />
          </mesh>
          {/* Bright brushed steel vault cube */}
          <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.5, 1.4, 1.4]} />
            <meshStandardMaterial color="#CBD5E1" roughness={0.28} metalness={0.55} />
            <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
          </mesh>
          {/* Red front trim band */}
          <mesh position={[0, 0.14, 0.71]}>
            <boxGeometry args={[1.1, 1.0, 0.04]} />
            <meshStandardMaterial color="#F8FAFC" roughness={0.3} metalness={0.4} />
            <Edges threshold={15} color={NBE_COLORS.red} />
          </mesh>
          {/* Sparkling gold vault wheel */}
          <mesh position={[0.78, 0.14, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.42, 0.42, 0.1, 24]} />
            <meshStandardMaterial
              color={NBE_COLORS.dioramaGoldBright}
              roughness={0.18}
              metalness={0.8}
              emissive="#D99B00"
              emissiveIntensity={0.18}
            />
            <Edges threshold={25} color="#785000" />
          </mesh>
        </group>

        {/* Tiny Product Margin tray (right-high contrast) */}
        <group position={[4.2, 2.75, -1.6]}>
          <mesh position={[0, 0, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.22, 0.2, 1.22]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.68} />
            <Edges threshold={15} color={NBE_COLORS.dioramaEdge} />
          </mesh>
          <mesh position={[0, 0.24, 0]} castShadow>
            <cylinderGeometry args={[0.24, 0.24, 0.3, 18]} />
            <meshStandardMaterial
              color={NBE_COLORS.dioramaGold}
              roughness={0.22}
              metalness={0.76}
              emissive="#C68A00"
              emissiveIntensity={0.16}
            />
            <Edges threshold={25} color="#785000" />
          </mesh>
        </group>

        {/* Guide arcs */}
        <mesh geometry={mainLine}>
          <meshStandardMaterial color={NBE_COLORS.dioramaGold} roughness={0.3} transparent opacity={0.62} />
        </mesh>
        <mesh geometry={trickleLine}>
          <meshBasicMaterial color="#64748B" transparent opacity={0.45} />
        </mesh>

        {/* Abundant sparkling gold coin stream -> MEMBERSHIP VAULT */}
        <CoinStream
          points={mainStreamPts}
          count={30}
          speed={0.015}
          radius={0.19}
          frame={frame}
          color={NBE_COLORS.dioramaGoldBright}
        />
        {/* Tiny trickle -> PRODUCT MARGIN */}
        <CoinStream
          points={tricklePts}
          count={5}
          speed={0.01}
          radius={0.13}
          frame={frame}
          color={NBE_COLORS.dioramaGold}
        />
      </group>
    </>
  );
};

/**
 * Bright Daylight Studio Isometric 3D Diorama v2.
 * Includes RoomEnvironment IBL, ACESFilmic, PCFSoftShadowMap, <Edges />, 2-stage sweep,
 * and mathematically deterministic 3D-projected SVG leader lines (0% miss rate!).
 */
export const IsoDiorama: React.FC<IsoDioramaProps> = ({
  width = 1920,
  height = 1080,
  vaultLabel = "MEMBERSHIP FEES  ·  $5.32B",
  marginLabel = "RETAIL MARGIN  ·  $5.06B",
  checkoutLabel = "CHECKOUT LANES",
  shelvesLabel = "BULK WAREHOUSE SHELVES",
  showLabels = true,
  startFrame = 0,
  orbitAmplitude = 0.08,
  sweepDurationFrames = 240,
  zoomScale = 1,
}) => {
  const frame = useCurrentFrame();
  const { width: vw, height: vh } = useVideoConfig();
  const w = width || vw;
  const h = height || vh;
  const localFrame = Math.max(0, frame - startFrame);

  const yaw = Math.sin(localFrame / 95) * orbitAmplitude;
  const { pos: camPos, zoom: baseZoom } = computeIsoCamera(localFrame, sweepDurationFrames);
  const zoom = baseZoom * zoomScale;

  // Mathematically locked 3D anchor -> 2D screen dots
  const ptVault = projectLocalToScreen([-4.2, 3.85, -1.2], yaw, camPos, zoom, w, h);
  const ptMargin = projectLocalToScreen([4.2, 3.05, -1.6], yaw, camPos, zoom, w, h);
  const ptCheckout = projectLocalToScreen([2.2, 0.72, 2.2], yaw, camPos, zoom, w, h);
  const ptShelves = projectLocalToScreen([-2.4, 1.5, 1.0], yaw, camPos, zoom, w, h);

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
        <WarehouseScene frame={localFrame} yaw={yaw} camPos={camPos} zoom={zoom} />
      </ThreeCanvas>

      {/* Subtle architectural drafting grid glow around studio edges */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(circle at 50% 48%, rgba(255,255,255,0) 58%, rgba(226,222,212,0.38) 100%)",
          pointerEvents: "none",
        }}
      />

      {showLabels && (
        <>
          <svg
            width={w}
            height={h}
            viewBox={`0 0 ${w} ${h}`}
            style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
          >
            {/* Vault dot -> top-left pill */}
            <polyline
              points={`${ptVault.x},${ptVault.y} ${ptVault.x - 54},${138} ${420},${138}`}
              fill="none"
              stroke={NBE_COLORS.red}
              strokeWidth={3}
            />
            <circle cx={ptVault.x} cy={ptVault.y} r={7} fill={NBE_COLORS.red} stroke="#FFFFFF" strokeWidth={2.5} />

            {/* Margin dot -> top-right pill */}
            <polyline
              points={`${ptMargin.x},${ptMargin.y} ${ptMargin.x + 42},${162} ${w - 430},${162}`}
              fill="none"
              stroke={NBE_COLORS.ink}
              strokeWidth={2.5}
            />
            <circle cx={ptMargin.x} cy={ptMargin.y} r={6} fill={NBE_COLORS.ink} stroke="#FFFFFF" strokeWidth={2.5} />

            {/* Checkout dot -> bottom-right pill */}
            <line
              x1={ptCheckout.x}
              y1={ptCheckout.y}
              x2={Math.min(w - 280, ptCheckout.x + 210)}
              y2={Math.min(h - 140, ptCheckout.y + 84)}
              stroke={NBE_COLORS.ink}
              strokeWidth={2.5}
            />
            <circle cx={ptCheckout.x} cy={ptCheckout.y} r={6} fill={NBE_COLORS.ink} stroke="#FFFFFF" strokeWidth={2.5} />

            {/* Shelves dot -> bottom-left pill */}
            <line
              x1={ptShelves.x}
              y1={ptShelves.y}
              x2={Math.max(250, ptShelves.x - 190)}
              y2={Math.min(h - 190, ptShelves.y + 120)}
              stroke={NBE_COLORS.ink}
              strokeWidth={2.5}
            />
            <circle cx={ptShelves.x} cy={ptShelves.y} r={6} fill={NBE_COLORS.ink} stroke="#FFFFFF" strokeWidth={2.5} />
          </svg>

          {/* MEMBERSHIP pill (23px+ high contrast) */}
          <div
            style={{
              position: "absolute",
              left: 72,
              top: 106,
              fontFamily: NBE_FONTS.mono,
              fontSize: 23,
              fontWeight: 700,
              letterSpacing: 1.5,
              color: "#FFFFFF",
              backgroundColor: NBE_COLORS.red,
              padding: "12px 22px",
              border: `2.5px solid ${NBE_COLORS.ink}`,
              boxShadow: "0 12px 26px rgba(215,38,30,0.28)",
            }}
          >
            {vaultLabel}
          </div>

          {/* MARGIN pill */}
          <div
            style={{
              position: "absolute",
              right: 72,
              top: 132,
              fontFamily: NBE_FONTS.mono,
              fontSize: 21,
              fontWeight: 700,
              letterSpacing: 1.3,
              color: NBE_COLORS.ink,
              backgroundColor: "#FFFFFF",
              padding: "10px 18px",
              border: `2.5px solid ${NBE_COLORS.ink}`,
              boxShadow: "0 10px 22px rgba(17,19,22,0.12)",
            }}
          >
            {marginLabel}
          </div>

          {/* CHECKOUT pill */}
          <div
            style={{
              position: "absolute",
              left: Math.min(w - 340, ptCheckout.x + 170),
              top: Math.min(h - 155, ptCheckout.y + 72),
              fontFamily: NBE_FONTS.mono,
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: 1.2,
              color: NBE_COLORS.ink,
              backgroundColor: "rgba(255,255,255,0.96)",
              padding: "8px 16px",
              border: `2px solid ${NBE_COLORS.ink}`,
            }}
          >
            {checkoutLabel}
          </div>

          {/* SHELVES pill */}
          <div
            style={{
              position: "absolute",
              left: Math.max(72, ptShelves.x - 360),
              top: Math.min(h - 210, ptShelves.y + 108),
              fontFamily: NBE_FONTS.mono,
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: 1.2,
              color: NBE_COLORS.ink,
              backgroundColor: "rgba(255,255,255,0.96)",
              padding: "8px 16px",
              border: `2px solid ${NBE_COLORS.ink}`,
            }}
          >
            {shelvesLabel}
          </div>
        </>
      )}
    </div>
  );
};
