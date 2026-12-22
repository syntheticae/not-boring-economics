import React, { useMemo } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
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
      const bob = Math.sin(t * Math.PI * 6 + i) * 0.06;
      const fade = Math.min(1, t * 5, (1 - t) * 5);
      arr.push({
        pos: new THREE.Vector3(pos.x, pos.y + bob, pos.z),
        rotY: frame * 0.08 + i * 0.7,
        rotZ: Math.PI / 2,
        scale: 0.45 + 0.55 * fade,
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
        >
          <cylinderGeometry args={[radius, radius, radius * 0.28, 12]} />
          <meshStandardMaterial color={color} roughness={0.28} metalness={0.62} />
        </mesh>
      ))}
    </group>
  );
};

const WarehouseScene: React.FC<{ frame: number; orbitAmplitude: number }> = ({
  frame,
  orbitAmplitude,
}) => {
  const yaw = Math.sin(frame / 95) * orbitAmplitude;

  // Deterministic shelf box stack positions
  const shelfRows = [-2.2, -0.6, 1.0];
  const shelfCols = [-2.6, -1.3, 0.0, 1.3];

  const mainStreamPts: [number, number, number][] = useMemo(
    () => [
      [1.8, 0.55, 2.2],
      [0.4, 2.3, 1.4],
      [-2.1, 3.6, 0.2],
      [-4.1, 3.5, -1.2],
    ],
    [],
  );
  const tricklePts: [number, number, number][] = useMemo(
    () => [
      [-0.4, 1.25, -1.1],
      [1.4, 2.35, -1.4],
      [3.4, 3.1, -1.6],
      [4.2, 2.95, -1.6],
    ],
    [],
  );

  const mainLine = useMemo(() => {
    const c = new THREE.CatmullRomCurve3(mainStreamPts.map((p) => new THREE.Vector3(...p)));
    return new THREE.TubeGeometry(c, 32, 0.035, 6, false);
  }, [mainStreamPts]);

  const trickleLine = useMemo(() => {
    const c = new THREE.CatmullRomCurve3(tricklePts.map((p) => new THREE.Vector3(...p)));
    return new THREE.TubeGeometry(c, 24, 0.02, 6, false);
  }, [tricklePts]);

  return (
    <group rotation={[0, yaw, 0]} position={[0, -0.3, 0]}>
      {/* Soft matte studio lighting — NO HDRI, NO ContactShadows, NO bloom */}
      <ambientLight intensity={0.92} color="#F7F6F2" />
      <directionalLight position={[8, 13, 9]} intensity={1.1} color="#FFF8EC" />
      <directionalLight position={[-9, 6, -6]} intensity={0.42} color="#D8E2EE" />

      {/* Ground slab */}
      <mesh position={[0, -0.35, 0]}>
        <boxGeometry args={[8.8, 0.7, 7.2]} />
        <meshStandardMaterial color={NBE_COLORS.dioramaSlab} roughness={0.95} />
      </mesh>
      {/* Interior floor */}
      <mesh position={[0, 0.02, 0]}>
        <boxGeometry args={[8.2, 0.08, 6.6]} />
        <meshStandardMaterial color={NBE_COLORS.dioramaFloor} roughness={0.92} />
      </mesh>

      {/* Cutaway back + left walls (dollhouse style) */}
      <mesh position={[0, 1.35, -3.25]}>
        <boxGeometry args={[8.2, 2.6, 0.18]} />
        <meshStandardMaterial color={NBE_COLORS.dioramaWall} roughness={0.9} />
      </mesh>
      <mesh position={[-4.05, 1.35, 0]}>
        <boxGeometry args={[0.18, 2.6, 6.6]} />
        <meshStandardMaterial color={NBE_COLORS.dioramaWall} roughness={0.9} />
      </mesh>

      {/* Bulk pallet shelves */}
      {shelfRows.map((rz, rIdx) => (
        <group key={rIdx} position={[-0.7, 0, rz]}>
          {/* Rack frame */}
          <mesh position={[0, 0.9, 0]}>
            <boxGeometry args={[5.4, 0.08, 0.85]} />
            <meshStandardMaterial color={NBE_COLORS.dioramaShelf} roughness={0.85} />
          </mesh>
          <mesh position={[0, 1.7, 0]}>
            <boxGeometry args={[5.4, 0.08, 0.85]} />
            <meshStandardMaterial color={NBE_COLORS.dioramaShelf} roughness={0.85} />
          </mesh>
          {shelfCols.map((cx, cIdx) => {
            const alt = (rIdx + cIdx) % 2 === 0;
            const h1 = 0.55 + ((rIdx * 3 + cIdx) % 3) * 0.12;
            const h2 = 0.45 + ((rIdx + cIdx * 2) % 3) * 0.1;
            return (
              <group key={cIdx} position={[cx + 0.65, 0, 0]}>
                <mesh position={[0, 0.08 + h1 / 2, 0]}>
                  <boxGeometry args={[0.92, h1, 0.66]} />
                  <meshStandardMaterial
                    color={alt ? NBE_COLORS.dioramaBox : NBE_COLORS.dioramaBoxAlt}
                    roughness={0.88}
                  />
                </mesh>
                <mesh position={[0, 0.95 + h2 / 2, 0]}>
                  <boxGeometry args={[0.82, h2, 0.62]} />
                  <meshStandardMaterial
                    color={!alt ? NBE_COLORS.dioramaBox : "#C9BCA6"}
                    roughness={0.88}
                  />
                </mesh>
              </group>
            );
          })}
        </group>
      ))}

      {/* Checkout lanes (front-right) */}
      {[1.1, 2.0, 2.9].map((cx, i) => (
        <group key={i} position={[cx, 0, 2.2]}>
          <mesh position={[0, 0.34, 0]}>
            <boxGeometry args={[0.42, 0.64, 1.35]} />
            <meshStandardMaterial color={NBE_COLORS.dioramaCheckout} roughness={0.78} />
          </mesh>
          <mesh position={[0, 0.72, -0.35]}>
            <boxGeometry args={[0.26, 0.16, 0.24]} />
            <meshStandardMaterial color="#2A2A2A" roughness={0.5} />
          </mesh>
        </group>
      ))}

      {/* Floating Membership Vault (left-high) */}
      <group position={[-4.2, 3.25, -1.2]}>
        <mesh position={[0, -0.68, 0]}>
          <boxGeometry args={[2.1, 0.22, 2.1]} />
          <meshStandardMaterial color={NBE_COLORS.dioramaWall} roughness={0.88} />
        </mesh>
        <mesh position={[0, 0.12, 0]}>
          <boxGeometry args={[1.45, 1.35, 1.35]} />
          <meshStandardMaterial color="#B9B9B2" roughness={0.42} metalness={0.35} />
        </mesh>
        {/* Vault wheel handle */}
        <mesh position={[0.74, 0.14, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.38, 0.38, 0.08, 18]} />
          <meshStandardMaterial color={NBE_COLORS.dioramaGold} roughness={0.32} metalness={0.68} />
        </mesh>
      </group>

      {/* Tiny Product Margin tray (right-high) */}
      <group position={[4.2, 2.75, -1.6]}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[1.15, 0.16, 1.15]} />
          <meshStandardMaterial color={NBE_COLORS.dioramaWall} roughness={0.88} />
        </mesh>
        <mesh position={[0, 0.2, 0]}>
          <cylinderGeometry args={[0.2, 0.2, 0.28, 14]} />
          <meshStandardMaterial color={NBE_COLORS.dioramaGold} roughness={0.3} metalness={0.65} />
        </mesh>
      </group>

      {/* Guide arcs */}
      <mesh geometry={mainLine}>
        <meshBasicMaterial color={NBE_COLORS.dioramaGold} transparent opacity={0.42} />
      </mesh>
      <mesh geometry={trickleLine}>
        <meshBasicMaterial color={NBE_COLORS.muted} transparent opacity={0.32} />
      </mesh>

      {/* Abundant gold coin stream -> MEMBERSHIP VAULT */}
      <CoinStream
        points={mainStreamPts}
        count={28}
        speed={0.014}
        radius={0.18}
        frame={frame}
        color={NBE_COLORS.dioramaGoldBright}
      />
      {/* Sparse coin trickle -> PRODUCT MARGIN */}
      <CoinStream
        points={tricklePts}
        count={5}
        speed={0.009}
        radius={0.12}
        frame={frame}
        color={NBE_COLORS.dioramaGold}
      />
    </group>
  );
};

/**
 * Isometric 3D cutaway warehouse diorama (Three.js, orthographic, dpr=1, zero postprocessing).
 * Labels are rendered as crisp HTML/SVG overlays (never 3D text).
 */
export const IsoDiorama: React.FC<IsoDioramaProps> = ({
  width = 1920,
  height = 1080,
  vaultLabel = "MEMBERSHIP FEES  ·  $5.32B",
  marginLabel = "RAZOR-THIN MARGIN",
  checkoutLabel = "CHECKOUT",
  shelvesLabel = "BULK SHELVES",
  showLabels = true,
  startFrame = 0,
  orbitAmplitude = 0.08,
}) => {
  const frame = useCurrentFrame();
  const { width: vw, height: vh } = useVideoConfig();
  const localFrame = Math.max(0, frame - startFrame);

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        backgroundColor: NBE_COLORS.dioramaBg,
        overflow: "hidden",
      }}
    >
      <ThreeCanvas
        width={width || vw}
        height={height || vh}
        orthographic
        dpr={1}
        camera={{
          position: [13, 10.5, 13],
          zoom: 88,
          near: 0.1,
          far: 100,
        }}
        gl={{ antialias: true, preserveDrawingBuffer: true }}
      >
        <color attach="background" args={[NBE_COLORS.dioramaBg]} />
        <WarehouseScene frame={localFrame} orbitAmplitude={orbitAmplitude} />
      </ThreeCanvas>

      {/* Clean crisp HTML overlay callouts (never baked 3D text!) */}
      {showLabels && (
        <>
          <svg
            width={width}
            height={height}
            viewBox={`0 0 ${width} ${height}`}
            style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
          >
            {/* Vault cube (top-left) */}
            <line x1={692} y1={148} x2={590} y2={132} stroke={NBE_COLORS.ink} strokeWidth={2.5} />
            <circle cx={692} cy={148} r={5} fill={NBE_COLORS.red} />

            {/* Retail margin coin tray (right-mid) */}
            <line x1={1366} y1={408} x2={1555} y2={225} stroke={NBE_COLORS.muted} strokeWidth={2} />
            <circle cx={1366} cy={408} r={4.5} fill={NBE_COLORS.muted} />

            {/* Checkout lanes (front-center dark grey registers) */}
            <line x1={1055} y1={748} x2={1320} y2={822} stroke={NBE_COLORS.ink} strokeWidth={2} />
            <circle cx={1055} cy={748} r={4.5} fill={NBE_COLORS.ink} />

            {/* Bulk pallet shelves */}
            <line x1={740} y1={520} x2={470} y2={748} stroke={NBE_COLORS.ink} strokeWidth={2} />
            <circle cx={740} cy={520} r={4.5} fill={NBE_COLORS.ink} />
          </svg>

          {/* MEMBERSHIP callout */}
          <div
            style={{
              position: "absolute",
              left: 72,
              top: 100,
              fontFamily: NBE_FONTS.mono,
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: 1.5,
              color: NBE_COLORS.red,
              backgroundColor: NBE_COLORS.receipt,
              padding: "10px 18px",
              border: `2px solid ${NBE_COLORS.red}`,
              boxShadow: "0 10px 22px rgba(17,17,17,0.10)",
            }}
          >
            {vaultLabel}
          </div>

          {/* MARGIN callout */}
          <div
            style={{
              position: "absolute",
              right: 84,
              top: 168,
              fontFamily: NBE_FONTS.mono,
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: 1.2,
              color: NBE_COLORS.muted,
              backgroundColor: NBE_COLORS.receipt,
              padding: "8px 14px",
              border: `1.5px solid ${NBE_COLORS.ruleStrong}`,
            }}
          >
            {marginLabel}
          </div>

          {/* CHECKOUT callout */}
          <div
            style={{
              position: "absolute",
              left: 1326,
              top: 808,
              fontFamily: NBE_FONTS.mono,
              fontSize: 17,
              fontWeight: 700,
              letterSpacing: 1.4,
              color: NBE_COLORS.ink,
            }}
          >
            {checkoutLabel}
          </div>

          {/* SHELVES callout */}
          <div
            style={{
              position: "absolute",
              left: 240,
              top: 752,
              fontFamily: NBE_FONTS.mono,
              fontSize: 17,
              fontWeight: 700,
              letterSpacing: 1.4,
              color: NBE_COLORS.ink,
            }}
          >
            {shelvesLabel}
          </div>
        </>
      )}
    </div>
  );
};
