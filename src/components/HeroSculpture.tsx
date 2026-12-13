import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Center, Environment, Lightformer } from "@react-three/drei";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface PetalSpec {
  length: number;
  maxWidth: number;
  thickness: number;
  cup: number;
}

interface TierConfig {
  id: string;
  count: number;
  radius: number;
  basePitch: number;
  yOffset: number;
  phaseOffset: number;
  breathWeight: number;
  spec: PetalSpec;
}

const LOTUS_TIERS: TierConfig[] = [
  {
    id: "outer",
    count: 15,
    radius: 0.34,
    basePitch: 0.98,
    yOffset: -0.06,
    phaseOffset: 0,
    breathWeight: 1.0,
    spec: { length: 1.46, maxWidth: 0.44, thickness: 0.085, cup: 0.22 },
  },
  {
    id: "middle",
    count: 11,
    radius: 0.25,
    basePitch: 0.68,
    yOffset: 0.02,
    phaseOffset: Math.PI / 11,
    breathWeight: 0.88,
    spec: { length: 1.22, maxWidth: 0.38, thickness: 0.075, cup: 0.25 },
  },
  {
    id: "inner",
    count: 9,
    radius: 0.16,
    basePitch: 0.36,
    yOffset: 0.09,
    phaseOffset: Math.PI / 18,
    breathWeight: 0.72,
    spec: { length: 0.96, maxWidth: 0.31, thickness: 0.065, cup: 0.27 },
  },
];

/**
 * Generates a faceted, diamond-tapered origami lotus petal with beveled side
 * chamfers and a central spine ridge so studio rim lights catch every edge.
 */
function createFacetedPetalGeometry({
  length,
  maxWidth,
  thickness,
  cup,
}: PetalSpec): THREE.BufferGeometry {
  const rings = 7;
  const positions: number[] = [];
  const indices: number[] = [];

  const profileWidth = (v: number) => {
    if (v <= 0) return 0.14 * maxWidth;
    if (v >= 1) return 0;
    const swell = Math.sin(Math.pow(v, 0.72) * Math.PI);
    const pointTaper = Math.pow(1 - v, 0.42);
    return maxWidth * (0.14 * (1 - v) + 0.96 * swell * pointTaper);
  };

  const ringStride = 8;
  for (let r = 0; r <= rings; r++) {
    const v = r / rings;
    const y = v * length;
    const w = profileWidth(v);
    const zCup = -cup * Math.pow(v, 1.65);
    const t = thickness * (1 - 0.82 * Math.pow(v, 1.35));
    const ridgeFront = t * 0.72;
    const shoulderZ = t * 0.28;
    const backZ = -t * 0.32;
    const ridgeBack = -t * 0.58;
    const shoulderX = w * 0.68;

    const ringVerts: [number, number, number][] = [
      [0, y, zCup + ridgeFront],
      [shoulderX, y, zCup + shoulderZ],
      [w, y, zCup],
      [shoulderX, y, zCup + backZ],
      [0, y, zCup + ridgeBack],
      [-shoulderX, y, zCup + backZ],
      [-w, y, zCup],
      [-shoulderX, y, zCup + shoulderZ],
    ];

    for (const [vx, vy, vz] of ringVerts) {
      positions.push(vx, vy, vz);
    }
  }

  for (let r = 0; r < rings; r++) {
    const rowA = r * ringStride;
    const rowB = (r + 1) * ringStride;
    for (let s = 0; s < ringStride; s++) {
      const next = (s + 1) % ringStride;
      const a = rowA + s;
      const b = rowA + next;
      const c = rowB + next;
      const d = rowB + s;
      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  // Base cap (outward normal -Y)
  const baseCenterIdx = positions.length / 3;
  positions.push(0, 0, 0);
  for (let s = 0; s < ringStride; s++) {
    const next = (s + 1) % ringStride;
    indices.push(baseCenterIdx, next, s);
  }

  const indexed = new THREE.BufferGeometry();
  indexed.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3)
  );
  indexed.setIndex(indices);

  // Non-indexed conversion gives crisp planar normals for architectural facets
  const faceted = indexed.toNonIndexed();
  indexed.dispose();
  faceted.computeVertexNormals();
  return faceted;
}

interface LotusBloomProps {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollProgressRef: React.MutableRefObject<number>;
  isStacked: boolean;
}

function StamenCluster({
  material,
}: {
  material: THREE.MeshStandardMaterial;
}) {
  const shaftRef = useRef<THREE.InstancedMesh>(null);
  const antherRef = useRef<THREE.InstancedMesh>(null);

  const { shaftGeo, antherGeo, collarGeo, pistilGeo, pistilCrownGeo, transforms } =
    useMemo(() => {
      const sGeo = new THREE.CylinderGeometry(0.013, 0.009, 0.36, 6);
      const aGeo = new THREE.OctahedronGeometry(0.028, 0);
      const cGeo = new THREE.TorusGeometry(0.16, 0.018, 6, 18);
      const pGeo = new THREE.CylinderGeometry(0.105, 0.055, 0.28, 10);
      const pcGeo = new THREE.ConeGeometry(0.105, 0.11, 10);

      const items: { pos: THREE.Vector3; quat: THREE.Quaternion; scaleY: number }[] = [];
      const up = new THREE.Vector3(0, 1, 0);

      const rings = [
        { count: 10, radius: 0.145, tilt: 0.18, yBase: 0.18, scaleY: 0.92 },
        { count: 16, radius: 0.22, tilt: 0.34, yBase: 0.15, scaleY: 1.05 },
      ];

      rings.forEach((ring, rIdx) => {
        for (let i = 0; i < ring.count; i++) {
          const angle = (i / ring.count) * Math.PI * 2 + rIdx * 0.2;
          const dir = new THREE.Vector3(
            Math.sin(ring.tilt) * Math.cos(angle),
            Math.cos(ring.tilt),
            Math.sin(ring.tilt) * Math.sin(angle)
          ).normalize();
          const quat = new THREE.Quaternion().setFromUnitVectors(up, dir);
          const pos = new THREE.Vector3(
            Math.cos(angle) * ring.radius,
            ring.yBase,
            Math.sin(angle) * ring.radius
          );
          items.push({ pos, quat, scaleY: ring.scaleY });
        }
      });

      return {
        shaftGeo: sGeo,
        antherGeo: aGeo,
        collarGeo: cGeo,
        pistilGeo: pGeo,
        pistilCrownGeo: pcGeo,
        transforms: items,
      };
    }, []);

  useLayoutEffect(() => {
    const dummy = new THREE.Object3D();
    const tipOffset = new THREE.Vector3();

    transforms.forEach((item, idx) => {
      dummy.position.copy(item.pos);
      dummy.quaternion.copy(item.quat);
      dummy.scale.set(1, item.scaleY, 1);
      dummy.updateMatrix();
      shaftRef.current?.setMatrixAt(idx, dummy.matrix);

      tipOffset.set(0, 0.19 * item.scaleY, 0).applyQuaternion(item.quat);
      dummy.position.copy(item.pos).add(tipOffset);
      dummy.scale.set(0.85, 1.45, 0.85);
      dummy.updateMatrix();
      antherRef.current?.setMatrixAt(idx, dummy.matrix);
    });

    if (shaftRef.current) shaftRef.current.instanceMatrix.needsUpdate = true;
    if (antherRef.current) antherRef.current.instanceMatrix.needsUpdate = true;
  }, [transforms]);

  useEffect(() => {
    return () => {
      shaftGeo.dispose();
      antherGeo.dispose();
      collarGeo.dispose();
      pistilGeo.dispose();
      pistilCrownGeo.dispose();
    };
  }, [shaftGeo, antherGeo, collarGeo, pistilGeo, pistilCrownGeo]);

  return (
    <group>
      {/* Central faceted pistil */}
      <mesh
        geometry={pistilGeo}
        material={material}
        position={[0, 0.14, 0]}
      />
      <mesh
        geometry={pistilCrownGeo}
        material={material}
        position={[0, 0.335, 0]}
      />
      {/* Beveled collar cradling the stamen rings */}
      <mesh
        geometry={collarGeo}
        material={material}
        position={[0, 0.03, 0]}
        rotation={[Math.PI / 2, 0, 0]}
      />
      {/* Radial vertical beveled stamen rods */}
      <instancedMesh
        ref={shaftRef}
        args={[shaftGeo, material, transforms.length]}
      />
      <instancedMesh
        ref={antherRef}
        args={[antherGeo, material, transforms.length]}
      />
    </group>
  );
}

function KineticObsidianLotus({
  pointerRef,
  scrollProgressRef,
  isStacked,
}: LotusBloomProps) {
  const tiltGroupRef = useRef<THREE.Group>(null);
  const turntableRef = useRef<THREE.Group>(null);
  const petalPivotRefs = useRef<(THREE.Group | null)[]>([]);
  const smoothedScroll = useRef(0);

  const { petalGeometries, petalMaterial, stamenMaterial, petalEntries } =
    useMemo(() => {
      const geos = LOTUS_TIERS.map((tier) =>
        createFacetedPetalGeometry(tier.spec)
      );

      const pMat = new THREE.MeshPhysicalMaterial({
        color: "#121212",
        roughness: 0.36,
        metalness: 0.42,
        clearcoat: 0.5,
        clearcoatRoughness: 0.22,
        sheen: 0.4,
        sheenColor: new THREE.Color("#4A4A4D"),
        envMapIntensity: 1.65,
      });

      const sMat = new THREE.MeshStandardMaterial({
        color: "#8A8A8E",
        metalness: 0.92,
        roughness: 0.18,
        envMapIntensity: 1.5,
      });

      const entries: {
        key: string;
        tierIndex: number;
        angle: number;
        radius: number;
        basePitch: number;
        yOffset: number;
        breathWeight: number;
      }[] = [];

      LOTUS_TIERS.forEach((tier, tierIndex) => {
        for (let i = 0; i < tier.count; i++) {
          const angle = (i / tier.count) * Math.PI * 2 + tier.phaseOffset;
          entries.push({
            key: `${tier.id}-${i}`,
            tierIndex,
            angle,
            radius: tier.radius,
            basePitch: tier.basePitch,
            yOffset: tier.yOffset,
            breathWeight: tier.breathWeight,
          });
        }
      });

      return {
        petalGeometries: geos,
        petalMaterial: pMat,
        stamenMaterial: sMat,
        petalEntries: entries,
      };
    }, []);

  useEffect(() => {
    return () => {
      petalGeometries.forEach((geo) => geo.dispose());
      petalMaterial.dispose();
      stamenMaterial.dispose();
    };
  }, [petalGeometries, petalMaterial, stamenMaterial]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    smoothedScroll.current = THREE.MathUtils.lerp(
      smoothedScroll.current,
      scrollProgressRef.current,
      1 - Math.exp(-6 * dt)
    );
    const scroll = smoothedScroll.current;

    if (tiltGroupRef.current) {
      // Base pitch tilts bloom gently toward viewer so concentric tiers & stamens read cleanly
      const targetX = 0.42 - pointerRef.current.y * 0.2 + scroll * 0.34;
      const targetY = pointerRef.current.x * 0.26 + scroll * 0.55;
      const lerpAlpha = 1 - Math.exp(-3.8 * dt);

      tiltGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        tiltGroupRef.current.rotation.x,
        targetX,
        lerpAlpha
      );
      tiltGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        tiltGroupRef.current.rotation.y,
        targetY,
        lerpAlpha
      );

      const scale = (isStacked ? 2.6 : 1.1) * (1 - scroll * 0.24);
      tiltGroupRef.current.scale.setScalar(scale);
      tiltGroupRef.current.position.y = scroll * 0.34;
    }

    if (turntableRef.current) {
      turntableRef.current.rotation.y += 0.035 * dt;
    }

    const breath = Math.sin(t * 0.7) * 0.03;
    for (let i = 0; i < petalEntries.length; i++) {
      const pivot = petalPivotRefs.current[i];
      if (!pivot) continue;
      const entry = petalEntries[i];
      pivot.rotation.x = entry.basePitch + breath * entry.breathWeight;
    }
  });

  return (
    <group
      ref={tiltGroupRef}
      rotation={[0.42, 0, 0]}
      scale={isStacked ? 2.6 : 1.1}
    >
      <Center>
        <group ref={turntableRef}>
          {petalEntries.map((entry, idx) => (
            <group
              key={entry.key}
              rotation={[0, entry.angle, 0]}
              position={[0, entry.yOffset, 0]}
            >
              <group
                ref={(el) => {
                  petalPivotRefs.current[idx] = el;
                }}
                position={[0, 0, entry.radius]}
                rotation={[entry.basePitch, 0, 0]}
              >
                <mesh
                  geometry={petalGeometries[entry.tierIndex]}
                  material={petalMaterial}
                />
              </group>
            </group>
          ))}
          <StamenCluster material={stamenMaterial} />
        </group>
      </Center>
    </group>
  );
}

function HeroCameraRig({ isStacked }: { isStacked: boolean }) {
  const { camera, size } = useThree();

  useLayoutEffect(() => {
    if (!(camera instanceof THREE.PerspectiveCamera)) return;
    camera.position.z = isStacked ? 5.9 : 5.2;
    camera.fov = isStacked ? 60 : 38;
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
        dpr={[1, 1.25]}
        camera={{
          position: [0, 0, isStacked ? 5.9 : 5.2],
          fov: isStacked ? 60 : 38,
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
          gl.toneMappingExposure = 1.15;
        }}
        className="hero-sculpture-canvas"
      >
        <HeroCameraRig isStacked={isStacked} />
        <ambientLight intensity={0.08} color="#F4F4F2" />
        <directionalLight
          position={[2.4, 4.8, 4.2]}
          intensity={1.8}
          color="#F4F4F2"
        />
        <directionalLight
          position={[-5.5, 1.8, -3.8]}
          intensity={2.2}
          color="#F4F4F2"
        />
        <directionalLight
          position={[5.5, 1.8, -3.8]}
          intensity={2.2}
          color="#F4F4F2"
        />
        <KineticObsidianLotus
          pointerRef={pointerRef}
          scrollProgressRef={scrollProgressRef}
          isStacked={isStacked}
        />
        <Environment resolution={128}>
          <Lightformer
            form="rect"
            intensity={5.0}
            color="#F4F4F2"
            position={[-6, 1.5, -3.5]}
            rotation={[0, Math.PI / 2.6, 0]}
            scale={[1.1, 10, 1]}
          />
          <Lightformer
            form="rect"
            intensity={5.0}
            color="#F4F4F2"
            position={[6, 1.5, -3.5]}
            rotation={[0, -Math.PI / 2.6, 0]}
            scale={[1.1, 10, 1]}
          />
          <Lightformer
            form="rect"
            intensity={2.6}
            color="#E5E5E0"
            position={[0, 6, -1]}
            rotation={[Math.PI / 2.2, 0, 0]}
            scale={[8, 1.5, 1]}
          />
          <Lightformer
            form="ring"
            intensity={0.75}
            color="#8A8A8E"
            position={[0, -5, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
            scale={[5, 5, 1]}
          />
        </Environment>
      </Canvas>
    </div>
  );
};

export default HeroSculpture;
