import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useInView } from 'framer-motion';
import {
  Text3D,
  Center,
  Float,
  Html,
  RoundedBox,
  Environment,
  MeshTransmissionMaterial,
} from '@react-three/drei';
import { SiReact, SiNodedotjs, SiPython, SiMongodb, SiTailwindcss } from 'react-icons/si';
import { FaBrain } from 'react-icons/fa';
import * as THREE from 'three';

const TECH_LIST = [
  { name: 'React', Icon: SiReact, color: '#61dafb' },
  { name: 'Node.js', Icon: SiNodedotjs, color: '#339933' },
  { name: 'Python', Icon: SiPython, color: '#3776ab' },
  { name: 'MongoDB', Icon: SiMongodb, color: '#47a248' },
  { name: 'Tailwind', Icon: SiTailwindcss, color: '#06b6d4' },
  { name: 'AI / ML', Icon: FaBrain, color: '#5f7161' },
];

const ORBIT_X = 2.0;
const ORBIT_Z = 1.5;
const ORBIT_Y_TILT = 0.4;

const TechCard = ({ name, Icon, color, position, index }) => {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.position.y =
        position[1] + Math.sin(clock.elapsedTime * 0.5 + index * 1.05) * 0.08;
    }
  });
  return (
    <group ref={ref} position={position}>
      <Html transform distanceFactor={5} pointerEvents="none" zIndexRange={[0, 0]}>
        <div className="flex items-center gap-1.5 px-2.5 py-1.5 bg-white/90 dark:bg-gray-900/90 border border-gray-200/50 dark:border-gray-700/50 shadow-[0_2px_16px_rgba(0,0,0,0.08)] rounded-xl select-none backdrop-blur-sm hover:shadow-[0_4px_20px_rgba(95,113,97,0.15)] transition-shadow duration-300">
          <Icon style={{ color, fontSize: 11, flexShrink: 0 }} />
          <span className="text-[9px] font-semibold text-gray-600 dark:text-gray-300 tracking-wide font-inter leading-none">
            {name}
          </span>
        </div>
      </Html>
    </group>
  );
};

const GlassCore = () => {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = clock.elapsedTime * 0.14;
      ref.current.rotation.x = Math.sin(clock.elapsedTime * 0.09) * 0.05;
    }
  });
  return (
    <group ref={ref}>
      <RoundedBox args={[1.35, 1.35, 1.35]} radius={0.07} smoothness={6}>
        <MeshTransmissionMaterial
          backside
          samples={8}
          resolution={512}
          transmission={1}
          roughness={0.015}
          thickness={1.0}
          ior={1.6}
          chromaticAberration={0.06}
          anisotropy={0.35}
          distortion={0.18}
          distortionScale={0.35}
          temporalDistortion={0.06}
          color="#eef4ee"
          attenuationDistance={1.2}
          attenuationColor="#c8dcc8"
        />
      </RoundedBox>
      <Center>
        <Text3D
          font="/fonts/helvetiker_regular.typeface.json"
          size={0.34}
          height={0.09}
          bevelEnabled
          bevelThickness={0.008}
          bevelSize={0.005}
          bevelSegments={4}
        >
          {'</>'}
          <meshPhysicalMaterial
            color="#3d4f3e"
            roughness={0.15}
            metalness={0.92}
            clearcoat={1}
            clearcoatRoughness={0.04}
            emissive="#2a3d2b"
            emissiveIntensity={0.12}
          />
        </Text3D>
      </Center>
    </group>
  );
};

const OrbitalRings = () => (
  <group>
    <mesh rotation={[Math.PI / 2.4, 0.1, 0]}>
      <torusGeometry args={[1.85, 0.005, 8, 140]} />
      <meshBasicMaterial color="#5f7161" transparent opacity={0.22} />
    </mesh>
    <mesh rotation={[Math.PI / 2.0, -0.18, 0.08]}>
      <torusGeometry args={[2.2, 0.004, 8, 140]} />
      <meshBasicMaterial color="#5f7161" transparent opacity={0.12} />
    </mesh>
    {/* Third subtle ring for premium depth */}
    <mesh rotation={[Math.PI / 1.8, 0.3, -0.15]}>
      <torusGeometry args={[2.5, 0.003, 6, 120]} />
      <meshBasicMaterial color="#5f7161" transparent opacity={0.06} />
    </mesh>
  </group>
);

const FloatingShadow = () => (
  <group position={[0, -1.0, 0]}>
    <mesh rotation={[-Math.PI / 2, 0, 0]}>
      <circleGeometry args={[0.85, 48]} />
      <meshBasicMaterial color="#3d4f3e" transparent opacity={0.08} />
    </mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
      <ringGeometry args={[0.85, 1.4, 48]} />
      <meshBasicMaterial color="#3d4f3e" transparent opacity={0.03} />
    </mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
      <ringGeometry args={[1.38, 1.4, 64]} />
      <meshBasicMaterial color="#5f7161" transparent opacity={0.14} />
    </mesh>
    <Html position={[0, -0.35, 0]} center pointerEvents="none" zIndexRange={[0, 0]}>
      <p className="px-2.5 py-1 bg-white/80 dark:bg-gray-900/80 border border-gray-200/30 dark:border-gray-700/30 rounded-full text-[8px] font-semibold text-[#5f7161] dark:text-[#8faa90] tracking-[0.18em] uppercase whitespace-nowrap font-inter backdrop-blur-sm">
        Full Stack · AI / ML · Craftsmanship
      </p>
    </Html>
  </group>
);

const DepthParticles = () => {
  const { fg, bg } = useMemo(() => {
    const s = (n, k) => {
      const a = Math.sin(n * 127.1 + k * 311.7) * 43758.5453;
      return a - Math.floor(a);
    };
    const fg = Array.from({ length: 14 }, (_, i) => ({
      pos: [(s(i, 0) - 0.5) * 4.8, (s(i, 1) - 0.5) * 3.6, s(i, 2) * 2.0 + 0.8],
      size: s(i, 3) * 0.024 + 0.012,
    }));
    const bg = Array.from({ length: 24 }, (_, i) => ({
      pos: [(s(i, 4) - 0.5) * 5.4, (s(i, 5) - 0.5) * 4.2, -(s(i, 6) * 2.8 + 1.2)],
      size: s(i, 7) * 0.014 + 0.007,
    }));
    return { fg, bg };
  }, []);

  const sphereGeoBg = useMemo(() => new THREE.SphereGeometry(1, 5, 5), []);
  const sphereGeoFg = useMemo(() => new THREE.SphereGeometry(1, 6, 6), []);
  const matBg = useMemo(
    () => new THREE.MeshBasicMaterial({ color: '#5f7161', transparent: true, opacity: 0.12 }),
    []
  );
  const matFg = useMemo(
    () => new THREE.MeshBasicMaterial({ color: '#5f7161', transparent: true, opacity: 0.28 }),
    []
  );

  return (
    <group>
      {bg.map((p, i) => (
        <mesh
          key={'bg' + i}
          position={p.pos}
          scale={p.size}
          geometry={sphereGeoBg}
          material={matBg}
        />
      ))}
      {fg.map((p, i) => (
        <mesh
          key={'fg' + i}
          position={p.pos}
          scale={p.size}
          geometry={sphereGeoFg}
          material={matFg}
        />
      ))}
    </group>
  );
};

// ── Ambient glow ring (rendered in 3D space) ──────────────────────────────
const GlowRing = () => (
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.95, 0]}>
    <ringGeometry args={[1.6, 1.65, 64]} />
    <meshBasicMaterial color="#5f7161" transparent opacity={0.06} side={THREE.DoubleSide} />
  </mesh>
);

const Scene = () => {
  const masterRef = useRef();
  const floatRef = useRef();

  const techCards = useMemo(
    () =>
      TECH_LIST.map(({ name, Icon, color }, i) => {
        const theta = Math.PI / 2 + (i * Math.PI * 2) / TECH_LIST.length;
        return {
          name,
          Icon,
          color,
          position: [
            ORBIT_X * Math.cos(theta),
            ORBIT_Y_TILT * Math.sin(theta),
            ORBIT_Z * Math.sin(theta),
          ],
        };
      }),
    []
  );

  useFrame(({ clock, pointer }) => {
    // Enhanced floating animation
    if (floatRef.current) {
      floatRef.current.position.y = Math.sin(clock.elapsedTime * 0.28) * 0.12;
    }
    // Enhanced mouse tracking — 2.5× more sensitive with buttery smooth lerp
    if (masterRef.current) {
      masterRef.current.rotation.y += (pointer.x * 0.35 - masterRef.current.rotation.y) * 0.06;
      masterRef.current.rotation.x += (-pointer.y * 0.25 - masterRef.current.rotation.x) * 0.06;
    }
  });

  return (
    <group ref={masterRef}>
      <Float speed={0.5} rotationIntensity={0.06} floatIntensity={0.1}>
        <group ref={floatRef}>
          <GlassCore />
          <OrbitalRings />
          {techCards.map((c, i) => (
            <TechCard key={c.name} {...c} index={i} />
          ))}
        </group>
      </Float>
      <FloatingShadow />
      <GlowRing />
      <DepthParticles />
    </group>
  );
};

const ThreeDText = () => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { margin: '200px' });

  return (
    <div ref={containerRef} style={{ width: '100%', height: '100%' }}>
      <Canvas
        frameloop={isInView ? 'always' : 'never'}
        camera={{ position: [0, 0.3, 6], fov: 48, near: 0.1, far: 50 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ width: '100%', height: '100%' }}
      >
        <Environment preset="city" />
        <directionalLight position={[4, 8, 4]} intensity={1.4} color="#fff8f0" />
        <directionalLight position={[-4, -3, -4]} intensity={0.35} color="#d0e8d8" />
        <pointLight position={[-3, 4, -2]} intensity={0.7} color="#6b8f6e" />
        <pointLight position={[3, -2, 3]} intensity={0.3} color="#8faa90" />
        <ambientLight intensity={0.6} color="#faf8f4" />
        <Scene />
      </Canvas>
    </div>
  );
};

export default ThreeDText;
