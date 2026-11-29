"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import * as THREE from "three";

const N = 34;
const TURNS = 2.6;
const H = 5.4;
const R = 1.15;

// Double hélice de billes brillantes (vert acide + argent), qui suit le curseur
function Helix() {
  const group = useRef<THREE.Group>(null);
  const a = useRef<THREE.InstancedMesh>(null);
  const b = useRef<THREE.InstancedMesh>(null);
  const rungs = useRef<THREE.InstancedMesh>(null);
  const pulse = useRef(0);

  useEffect(() => {
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const p = new THREE.Vector3();
    const s = new THREE.Vector3();
    const up = new THREE.Vector3(0, 1, 0);
    const d = new THREE.Vector3();
    for (let i = 0; i < N; i++) {
      const t = i / (N - 1);
      const ang = t * TURNS * Math.PI * 2;
      const y = (t - 0.5) * H;

      p.set(Math.cos(ang) * R, y, Math.sin(ang) * R);
      m.compose(p, q.identity(), s.set(1, 1, 1));
      a.current?.setMatrixAt(i, m);

      p.set(-Math.cos(ang) * R, y, -Math.sin(ang) * R);
      m.compose(p, q.identity(), s.set(1, 1, 1));
      b.current?.setMatrixAt(i, m);

      d.set(Math.cos(ang), 0, Math.sin(ang));
      q.setFromUnitVectors(up, d);
      p.set(0, y, 0);
      m.compose(p, q, s.set(1, R * 2, 1));
      rungs.current?.setMatrixAt(i, m);
    }
    for (const r of [a, b, rungs]) if (r.current) r.current.instanceMatrix.needsUpdate = true;
  }, []);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    pulse.current *= Math.exp(-4 * delta);
    g.rotation.y += delta * (0.35 + state.pointer.x * 0.8);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -state.pointer.y * 0.5, 3, delta);
    g.rotation.z = THREE.MathUtils.damp(g.rotation.z, 0.25, 3, delta);
    g.scale.setScalar(1 + pulse.current * 0.12);
  });

  return (
    <group ref={group} onPointerDown={() => { pulse.current = 1; }}>
      <instancedMesh ref={a} args={[undefined, undefined, N]} frustumCulled={false}>
        <sphereGeometry args={[0.2, 18, 18]} />
        <meshStandardMaterial color="#b6ff1a" roughness={0.18} metalness={0.15} emissive="#4f8f00" emissiveIntensity={0.35} />
      </instancedMesh>
      <instancedMesh ref={b} args={[undefined, undefined, N]} frustumCulled={false}>
        <sphereGeometry args={[0.2, 18, 18]} />
        <meshStandardMaterial color="#e4eaf1" roughness={0.12} metalness={0.5} emissive="#5b6775" emissiveIntensity={0.25} />
      </instancedMesh>
      <instancedMesh ref={rungs} args={[undefined, undefined, N]} frustumCulled={false}>
        <cylinderGeometry args={[0.022, 0.022, 1, 6]} />
        <meshStandardMaterial color="#9fb0a0" transparent opacity={0.8} />
      </instancedMesh>
    </group>
  );
}

export default function HelixScene() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      gl={{ antialias: false, powerPreference: "low-power" }}
      camera={{ position: [0, 0, 8.5], fov: 45 }}
      style={{ touchAction: "pan-y" }}
    >
      <ambientLight intensity={1.1} />
      <directionalLight position={[3, 4, 6]} intensity={2.6} />
      <pointLight position={[-4, -2, 4]} intensity={30} color="#b6ff1a" distance={14} />
      <Helix />
    </Canvas>
  );
}
