import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { Theme } from '../hooks/useTheme';
import { HeroNetworkFallback } from './HeroNetworkFallback';

interface HeroNetwork3DProps {
  theme: Theme;
  reducedMotion: boolean;
}

interface NetworkSceneProps {
  theme: Theme;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}

const NODE_COUNT = 26;
const PACKET_ROUTES: Array<[number, number]> = [
  [0, 5],
  [3, 12],
  [7, 19],
  [14, 22],
  [9, 25],
];

function createFibonacciNodes(count: number, radius: number): THREE.Vector3[] {
  const pts: THREE.Vector3[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = goldenAngle * i;
    pts.push(new THREE.Vector3(Math.cos(theta) * r * radius, y * radius, Math.sin(theta) * r * radius));
  }
  return pts;
}

function NetworkScene({ theme, pointerRef }: NetworkSceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const packetMeshRefs = useRef<Array<THREE.Mesh | null>>([]);

  const primaryHex = theme === 'dark' ? '#818CF8' : '#4F46E5';
  const secondaryHex = theme === 'dark' ? '#38BDF8' : '#0284C7';
  const wireOpacity = theme === 'dark' ? 0.14 : 0.18;
  const edgeOpacity = theme === 'dark' ? 0.34 : 0.3;

  const { nodes, edgePositions } = useMemo(() => {
    const pts = createFibonacciNodes(NODE_COUNT, 1.68);
    const coords: number[] = [];
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        if (pts[i].distanceTo(pts[j]) < 1.52) {
          coords.push(pts[i].x, pts[i].y, pts[i].z, pts[j].x, pts[j].y, pts[j].z);
        }
      }
    }
    return {
      nodes: pts,
      edgePositions: new Float32Array(coords),
    };
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (groupRef.current) {
      groupRef.current.rotation.y += dt * 0.14;
      const targetX = pointerRef.current.y * 0.24;
      const targetZ = -pointerRef.current.x * 0.18;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.05);
      groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, targetZ, 0.05);
    }

    const elapsed = state.clock.elapsedTime;
    PACKET_ROUTES.forEach(([startIdx, endIdx], idx) => {
      const mesh = packetMeshRefs.current[idx];
      if (!mesh) return;
      const start = nodes[startIdx];
      const end = nodes[endIdx];
      const t = (elapsed * (0.28 + idx * 0.05) + idx * 0.21) % 1;
      mesh.position.lerpVectors(start, end, t);
    });
  });

  return (
    <>
      <ambientLight intensity={theme === 'dark' ? 0.8 : 1.1} />
      <pointLight position={[4, 4, 4]} intensity={1.1} color={primaryHex} />
      <pointLight position={[-4, -3, 2]} intensity={0.8} color={secondaryHex} />

      <group ref={groupRef}>
        {/* Abstract geodesic wireframe sphere */}
        <mesh>
          <icosahedronGeometry args={[1.66, 2]} />
          <meshBasicMaterial color={primaryHex} wireframe transparent opacity={wireOpacity} />
        </mesh>

        {/* Inner core orbital ring */}
        <mesh rotation={[Math.PI / 3, 0.4, 0]}>
          <torusGeometry args={[1.18, 0.006, 8, 64]} />
          <meshBasicMaterial color={secondaryHex} transparent opacity={0.26} />
        </mesh>

        {/* Topology connections */}
        <lineSegments>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[edgePositions, 3]} />
          </bufferGeometry>
          <lineBasicMaterial color={primaryHex} transparent opacity={edgeOpacity} />
        </lineSegments>

        {/* Network nodes */}
        {nodes.map((pos, idx) => (
          <mesh key={idx} position={pos}>
            <sphereGeometry args={[idx % 4 === 0 ? 0.048 : 0.032, 12, 12]} />
            <meshStandardMaterial
              color={idx % 3 === 0 ? secondaryHex : primaryHex}
              emissive={idx % 3 === 0 ? secondaryHex : primaryHex}
              emissiveIntensity={theme === 'dark' ? 0.55 : 0.25}
              roughness={0.35}
            />
          </mesh>
        ))}

        {/* Traveling telemetry packets */}
        {PACKET_ROUTES.map((_, idx) => (
          <mesh
            key={`packet-${idx}`}
            ref={(el) => {
              packetMeshRefs.current[idx] = el;
            }}
          >
            <sphereGeometry args={[0.042, 10, 10]} />
            <meshBasicMaterial color={secondaryHex} />
          </mesh>
        ))}
      </group>
    </>
  );
}

export default function HeroNetwork3D({ theme, reducedMotion }: HeroNetwork3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [inView, setInView] = useState(true);
  const [webglReady] = useState<boolean>(() => {
    if (typeof document === 'undefined') return false;
    try {
      const canvas = document.createElement('canvas');
      return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        setInView(entries[0]?.isIntersecting ?? true);
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (reducedMotion) {
    return <HeroNetworkFallback reason="reduced-motion" />;
  }

  if (!webglReady) {
    return <HeroNetworkFallback reason="no-webgl" />;
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerRef.current = { x: nx, y: ny };
  };

  const handlePointerLeave = () => {
    pointerRef.current = { x: 0, y: 0 };
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative h-full w-full min-w-0 overflow-hidden select-none"
      role="img"
      aria-label="Interactive 3D network sphere visualization representing computer networks and connected software systems"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5.0], fov: 42 }}
        frameloop={inView ? 'always' : 'demand'}
        gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
        style={{ background: 'transparent', width: '100%', height: '100%' }}
      >
        <NetworkScene theme={theme} pointerRef={pointerRef} />
      </Canvas>
    </div>
  );
}
