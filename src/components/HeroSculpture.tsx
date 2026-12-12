import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface SculptureMeshProps {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollProgressRef: React.MutableRefObject<number>;
}

function SculptureMesh({ pointerRef, scrollProgressRef }: SculptureMeshProps) {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const smoothedScroll = useRef(0);

  const geometry = useMemo(() => {
    const geo = new THREE.TorusKnotGeometry(0.95, 0.31, 220, 44, 2, 3);
    const pos = geo.attributes.position;
    const norm = geo.attributes.normal;
    const vertex = new THREE.Vector3();
    const normal = new THREE.Vector3();

    for (let i = 0; i < pos.count; i++) {
      vertex.fromBufferAttribute(pos, i);
      normal.fromBufferAttribute(norm, i);

      // Smooth multi-harmonic organic surface modulation
      const waveA =
        Math.sin(vertex.x * 2.4 + vertex.y * 1.9) *
        Math.cos(vertex.z * 2.1);
      const waveB = Math.sin(vertex.z * 3.7 - vertex.x * 1.6) * 0.5;
      const displacement = (waveA + waveB) * 0.045;

      vertex.addScaledVector(normal, displacement);
      pos.setXYZ(i, vertex.x, vertex.y, vertex.z);
    }

    pos.needsUpdate = true;
    geo.computeVertexNormals();
    return geo;
  }, []);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame((state, delta) => {
    if (!groupRef.current || !meshRef.current) return;
    const clampedDelta = Math.min(delta, 0.05);

    smoothedScroll.current = THREE.MathUtils.damp(
      smoothedScroll.current,
      scrollProgressRef.current,
      6,
      clampedDelta
    );

    const scroll = smoothedScroll.current;

    // Subtle damped pointer-follow tilt
    const targetTiltX = -pointerRef.current.y * 0.22 + scroll * 0.35;
    const targetTiltY = pointerRef.current.x * 0.28 + scroll * 0.85;

    groupRef.current.rotation.x = THREE.MathUtils.damp(
      groupRef.current.rotation.x,
      targetTiltX,
      4.5,
      clampedDelta
    );
    groupRef.current.rotation.y = THREE.MathUtils.damp(
      groupRef.current.rotation.y,
      targetTiltY,
      4.5,
      clampedDelta
    );

    // Smooth scroll scale & vertical drift
    const scale = 1 - scroll * 0.26;
    groupRef.current.scale.setScalar(scale);
    groupRef.current.position.y = scroll * 0.38;

    // Slow continuous studio turntable rotation
    const t = state.clock.getElapsedTime();
    meshRef.current.rotation.z = t * 0.14;
    meshRef.current.rotation.x = Math.sin(t * 0.25) * 0.08;
  });

  return (
    <group ref={groupRef}>
      <mesh ref={meshRef} geometry={geometry}>
        <meshPhysicalMaterial
          color="#161618"
          metalness={0.75}
          roughness={0.32}
          clearcoat={0.4}
          clearcoatRoughness={0.32}
          envMapIntensity={1.45}
        />
      </mesh>
    </group>
  );
}

function HeroCameraRig({ isStacked }: { isStacked: boolean }) {
  const { camera, size } = useThree();

  useLayoutEffect(() => {
    if (!(camera instanceof THREE.PerspectiveCamera)) return;
    camera.position.z = isStacked ? 5.9 : 4.9;
    camera.fov = isStacked ? 44 : 38;
    camera.aspect = size.width / Math.max(1, size.height);
    camera.updateProjectionMatrix();
  }, [camera, isStacked, size.width, size.height]);

  return null;
}

const HeroSculpture = () => {
  const stageRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const scrollProgressRef = useRef(0);
  const [isVisible, setIsVisible] = useState(true);
  const [isStacked, setIsStacked] = useState<boolean>(
    typeof window !== "undefined" ? window.innerWidth < 1024 : false
  );

  useEffect(() => {
    const onResize = () => {
      setIsStacked(window.innerWidth < 1024);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    const stageEl = stageRef.current;
    const observer = stageEl
      ? new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              setIsVisible(entry.isIntersecting);
            });
          },
          { rootMargin: "200px 0px" }
        )
      : null;

    if (stageEl && observer) {
      observer.observe(stageEl);
    }

    const onPointerMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const trigger = ScrollTrigger.create({
      trigger: ".landing-section",
      start: "top top",
      end: "bottom top",
      scrub: true,
      onUpdate: (self) => {
        scrollProgressRef.current = self.progress;
      },
    });

    return () => {
      observer?.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      trigger.kill();
    };
  }, []);

  return (
    <div className="hero-sculpture-stage" ref={stageRef} aria-hidden="true">
      <Canvas
        frameloop={isVisible ? "always" : "never"}
        dpr={[1, 1.5]}
        camera={{
          position: [0, 0, isStacked ? 5.9 : 4.9],
          fov: isStacked ? 44 : 38,
          near: 0.1,
          far: 50,
        }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        onCreated={({ gl }) => {
          gl.setClearColor("#000000", 0);
        }}
        className="hero-sculpture-canvas"
      >
        <HeroCameraRig isStacked={isStacked} />
        <ambientLight intensity={0.22} color="#F4F4F2" />
        <directionalLight
          position={[4, 5, 4]}
          intensity={2.35}
          color="#F4F4F2"
        />
        <directionalLight
          position={[-5, -2, -4]}
          intensity={2.15}
          color="#E5E5E0"
        />
        <directionalLight
          position={[0, 6, -5]}
          intensity={1.9}
          color="#F4F4F2"
        />
        <SculptureMesh
          pointerRef={pointerRef}
          scrollProgressRef={scrollProgressRef}
        />
        <Environment resolution={128}>
          <Lightformer
            form="rect"
            intensity={3.0}
            color="#F4F4F2"
            position={[0, 5, 3]}
            rotation={[Math.PI / 2.5, 0, 0]}
            scale={[8, 3, 1]}
          />
          <Lightformer
            form="rect"
            intensity={4.0}
            color="#E5E5E0"
            position={[-6, 1, -2]}
            rotation={[0, Math.PI / 2.2, 0]}
            scale={[6, 2.5, 1]}
          />
          <Lightformer
            form="rect"
            intensity={2.4}
            color="#F4F4F2"
            position={[6, -1, 1]}
            rotation={[0, -Math.PI / 2.2, 0]}
            scale={[5, 2, 1]}
          />
          <Lightformer
            form="ring"
            intensity={0.9}
            color="#8A8A8E"
            position={[0, -5, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
            scale={[6, 6, 1]}
          />
        </Environment>
      </Canvas>
    </div>
  );
};

export default HeroSculpture;
