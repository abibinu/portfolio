import {
  Component,
  createElement,
  ReactNode,
  RefObject,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useLoading } from "../context/LoadingProvider";
import { Environment, Lightformer } from "@react-three/drei";
import {
  BallCollider,
  Physics,
  RapierRigidBody,
  RigidBody,
} from "@react-three/rapier";
import type { IconType } from "react-icons";
import {
  SiAmazonwebservices,
  SiCsharp,
  SiDart,
  SiDjango,
  SiDocker,
  SiDotnet,
  SiExpress,
  SiFlutter,
  SiGit,
  SiGithub,
  SiJavascript,
  SiMicrosoftsqlserver,
  SiMongodb,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiSqlite,
} from "react-icons/si";
import { FaNetworkWired } from "react-icons/fa6";

interface StackSpec {
  id: string;
  label: string;
  icon: IconType;
  color: string;
}

const TECH_STACK_ITEMS: StackSpec[] = [
  { id: "csharp", label: "C#", icon: SiCsharp, color: "#9B4F96" },
  { id: "dotnet", label: ".NET 10", icon: SiDotnet, color: "#7A5AF8" },
  { id: "yarp", label: "YARP Proxy", icon: FaNetworkWired, color: "#E5E5E0" },
  { id: "react", label: "React.js", icon: SiReact, color: "#61DAFB" },
  { id: "python", label: "Python", icon: SiPython, color: "#4B8BBE" },
  { id: "django", label: "Django", icon: SiDjango, color: "#44B78B" },
  { id: "express", label: "Express.js", icon: SiExpress, color: "#F4F4F2" },
  { id: "nodejs", label: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
  { id: "javascript", label: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { id: "flutter", label: "Flutter", icon: SiFlutter, color: "#54C5F8" },
  { id: "dart", label: "Dart", icon: SiDart, color: "#2BB7F6" },
  { id: "postgresql", label: "PostgreSQL", icon: SiPostgresql, color: "#4A90E2" },
  { id: "mongodb", label: "MongoDB", icon: SiMongodb, color: "#47A248" },
  { id: "sqlserver", label: "SQL Server", icon: SiMicrosoftsqlserver, color: "#E13C39" },
  { id: "sqlite", label: "SQLite", icon: SiSqlite, color: "#58B4E8" },
  { id: "aws", label: "AWS", icon: SiAmazonwebservices, color: "#FF9900" },
  { id: "docker", label: "Docker", icon: SiDocker, color: "#2496ED" },
  { id: "git", label: "Git", icon: SiGit, color: "#F05032" },
  { id: "github", label: "GitHub", icon: SiGithub, color: "#F4F4F2" },
];

interface ProceduralTexturePair {
  map: THREE.CanvasTexture;
  emissiveMap: THREE.CanvasTexture;
}

interface ParsedIconPaths {
  vbWidth: number;
  vbHeight: number;
  paths: Path2D[];
}

function extractIconPaths(Icon: IconType): ParsedIconPaths {
  const markup = renderToStaticMarkup(createElement(Icon));
  const vbMatch = markup.match(/viewBox="([^"]+)"/);
  const vbParts = vbMatch ? vbMatch[1].trim().split(/\s+/).map(Number) : [0, 0, 24, 24];
  const vbWidth = vbParts[2] || 24;
  const vbHeight = vbParts[3] || 24;

  const paths: Path2D[] = [];
  const pathRegex = /<path[^>]*\sd="([^"]+)"/g;
  let match: RegExpExecArray | null;
  while ((match = pathRegex.exec(markup)) !== null) {
    paths.push(new Path2D(match[1]));
  }
  return { vbWidth, vbHeight, paths };
}

function drawIconMedallion(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  parsed: ParsedIconPaths,
  color: string,
  isEmissive: boolean
) {
  ctx.save();
  ctx.translate(cx, cy);

  // Subtle ceramic bezel ring
  ctx.beginPath();
  ctx.arc(0, 0, 74, 0, Math.PI * 2);
  ctx.strokeStyle = color;
  ctx.globalAlpha = isEmissive ? 0.34 : 0.45;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Inner matte recess
  ctx.globalAlpha = 1;
  ctx.beginPath();
  ctx.arc(0, 0, 67, 0, Math.PI * 2);
  ctx.fillStyle = isEmissive ? "#050505" : "#101012";
  ctx.fill();

  // Vector brand icon drawn synchronously via Path2D
  const targetSize = 76;
  const scale = targetSize / Math.max(parsed.vbWidth, parsed.vbHeight);
  const drawW = parsed.vbWidth * scale;
  const drawH = parsed.vbHeight * scale;

  ctx.translate(-drawW / 2, -drawH / 2);
  ctx.scale(scale, scale);
  ctx.fillStyle = color;
  ctx.globalAlpha = isEmissive ? 0.92 : 1;
  for (const p of parsed.paths) {
    ctx.fill(p);
  }

  ctx.restore();
}

function createMatteCeramicTexture(spec: StackSpec): ProceduralTexturePair {
  const width = 512;
  const height = 256;
  const parsed = extractIconPaths(spec.icon);

  const colorCanvas = document.createElement("canvas");
  colorCanvas.width = width;
  colorCanvas.height = height;
  const colorCtx = colorCanvas.getContext("2d")!;

  const glowCanvas = document.createElement("canvas");
  glowCanvas.width = width;
  glowCanvas.height = height;
  const glowCtx = glowCanvas.getContext("2d")!;

  // #141414 matte-ceramic surface with subtle tonal banding
  const grad = colorCtx.createLinearGradient(0, 0, 0, height);
  grad.addColorStop(0, "#1c1c1e");
  grad.addColorStop(0.5, "#141414");
  grad.addColorStop(1, "#19191b");
  colorCtx.fillStyle = grad;
  colorCtx.fillRect(0, 0, width, height);

  // Subtle ceramic lathe grooves
  colorCtx.strokeStyle = "rgba(244, 244, 242, 0.04)";
  colorCtx.lineWidth = 1;
  for (let y = 16; y < height; y += 16) {
    colorCtx.beginPath();
    colorCtx.moveTo(0, y);
    colorCtx.lineTo(width, y);
    colorCtx.stroke();
  }

  // Equatorial hairline
  colorCtx.strokeStyle = "rgba(244, 244, 242, 0.12)";
  colorCtx.lineWidth = 1.5;
  colorCtx.beginPath();
  colorCtx.moveTo(0, height / 2);
  colorCtx.lineTo(width, height / 2);
  colorCtx.stroke();

  drawIconMedallion(colorCtx, 128, 128, parsed, spec.color, false);
  drawIconMedallion(colorCtx, 384, 128, parsed, spec.color, false);

  glowCtx.fillStyle = "#000000";
  glowCtx.fillRect(0, 0, width, height);
  drawIconMedallion(glowCtx, 128, 128, parsed, spec.color, true);
  drawIconMedallion(glowCtx, 384, 128, parsed, spec.color, true);

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 2;
  map.needsUpdate = true;

  const emissiveMap = new THREE.CanvasTexture(glowCanvas);
  emissiveMap.colorSpace = THREE.SRGBColorSpace;
  emissiveMap.anisotropy = 2;
  emissiveMap.needsUpdate = true;

  return { map, emissiveMap };
}

const sphereGeometry = new THREE.SphereGeometry(1, 20, 20);

const spheres = TECH_STACK_ITEMS.map((_, i) => ({
  scale: [0.92, 1.08, 0.96, 1.12, 1.0][i % 5],
  materialIndex: i,
}));

type SphereProps = {
  scale: number;
  material: THREE.MeshStandardMaterial;
  isActive: boolean;
  isCompact: boolean;
};

function SphereGeo({ scale, material, isActive, isCompact }: SphereProps) {
  const api = useRef<RapierRigidBody | null>(null);
  const impulseVec = useMemo(() => new THREE.Vector3(), []);
  const effectiveScale = isCompact ? scale * 0.78 : scale;

  const initialPos = useMemo<[number, number, number]>(() => {
    const spreadX = isCompact ? 6 : 14;
    const spreadY = isCompact ? 10 : 12;
    return [
      THREE.MathUtils.randFloatSpread(spreadX),
      THREE.MathUtils.randFloatSpread(spreadY) - 10,
      THREE.MathUtils.randFloatSpread(8) - 4,
    ];
  }, [isCompact]);

  useFrame((_state, delta) => {
    if (!isActive || !api.current) return;
    const dt = Math.min(0.05, delta);
    const pos = api.current.translation();

    // Rescue any ball displaced far outside the viewport
    const distSq = pos.x * pos.x + pos.y * pos.y + pos.z * pos.z;
    if (distSq > 900) {
      api.current.setTranslation({ x: 0, y: -5, z: 0 }, true);
      api.current.setLinvel({ x: 0, y: 2, z: 0 }, true);
      return;
    }

    // Cap linear velocity so sudden tap depenetration never launches balls into orbit
    const vel = api.current.linvel();
    const maxSpeed = isCompact ? 10.5 : 18;
    const speedSq = vel.x * vel.x + vel.y * vel.y + vel.z * vel.z;
    if (speedSq > maxSpeed * maxSpeed) {
      const ratio = maxSpeed / Math.sqrt(speedSq);
      api.current.setLinvel(
        { x: vel.x * ratio, y: vel.y * ratio, z: vel.z * ratio },
        true
      );
    }

    const pullX = isCompact ? 62 : 46;
    const pullY = isCompact ? 68 : 62;
    const pullZ = 48;

    // Distance-scaled centering pull keeps spheres inside mobile & desktop bounds
    const radialScale = 1 + Math.min(2.5, Math.sqrt(distSq) * 0.14);
    impulseVec
      .set(pos.x, pos.y, pos.z)
      .normalize()
      .multiplyScalar(-1)
      .set(
        impulseVec.x * pullX * radialScale * dt * effectiveScale,
        impulseVec.y * pullY * radialScale * dt * effectiveScale,
        impulseVec.z * pullZ * radialScale * dt * effectiveScale
      );

    api.current.applyImpulse(impulseVec, true);
  });

  return (
    <RigidBody
      linearDamping={0.75}
      angularDamping={0.18}
      friction={0.2}
      position={initialPos}
      ref={api}
      colliders={false}
    >
      <BallCollider args={[effectiveScale]} />
      <mesh
        scale={effectiveScale}
        geometry={sphereGeometry}
        material={material}
        rotation={[0.15, 0.8, 0.1]}
      />
    </RigidBody>
  );
}

type PointerProps = {
  isActive: boolean;
  isCompact: boolean;
  canvasRef: RefObject<HTMLDivElement>;
};

/** Keeps ball pixel size constant while extending vertical WebGL frustum bleed. */
function ResponsiveCamera({
  baseFov,
  stageRef,
}: {
  baseFov: number;
  stageRef: RefObject<HTMLDivElement>;
}) {
  const { camera, size } = useThree();

  useLayoutEffect(() => {
    if (!(camera instanceof THREE.PerspectiveCamera)) return;
    const stageHeight = stageRef.current?.clientHeight || size.height;
    const ratio = Math.max(1, size.height / Math.max(1, stageHeight));
    const baseHalfRad = THREE.MathUtils.degToRad(baseFov / 2);
    camera.fov =
      2 * THREE.MathUtils.radToDeg(Math.atan(Math.tan(baseHalfRad) * ratio));
    camera.aspect = size.width / Math.max(1, size.height);
    camera.updateProjectionMatrix();
  }, [camera, size.width, size.height, baseFov, stageRef]);

  return null;
}

/** Tracks window pointer coordinates relative to the oversized canvas so adjacent section links remain clickable. */
function Pointer({ isActive, isCompact, canvasRef }: PointerProps) {
  const ref = useRef<RapierRigidBody>(null);
  const { viewport } = useThree();
  const targetVec = useMemo(() => new THREE.Vector3(100, 100, 100), []);
  const desiredVec = useMemo(() => new THREE.Vector3(100, 100, 100), []);
  const stepVec = useMemo(() => new THREE.Vector3(), []);
  const pointerNdc = useRef({ x: 0, y: 0, active: false, wasActive: false });

  useEffect(() => {
    const updateFromClient = (clientX: number, clientY: number) => {
      const el = canvasRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (
        rect.width > 0 &&
        rect.height > 0 &&
        clientX >= rect.left &&
        clientX <= rect.right &&
        clientY >= rect.top &&
        clientY <= rect.bottom
      ) {
        pointerNdc.current.x = ((clientX - rect.left) / rect.width) * 2 - 1;
        pointerNdc.current.y = -(((clientY - rect.top) / rect.height) * 2 - 1);
        pointerNdc.current.active = true;
      } else {
        pointerNdc.current.active = false;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      updateFromClient(e.clientX, e.clientY);
    };

    const onPointerUp = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") {
        pointerNdc.current.active = false;
      }
    };

    const onPointerLeave = () => {
      pointerNdc.current.active = false;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("pointercancel", onPointerUp, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      document.removeEventListener("mouseleave", onPointerLeave);
    };
  }, [canvasRef]);

  useFrame(() => {
    if (!isActive || !ref.current) return;
    const state = pointerNdc.current;
    if (!state.active) {
      if (state.wasActive) {
        state.wasActive = false;
        desiredVec.set(100, 100, 100);
        targetVec.copy(desiredVec);
        // Zero-velocity teleport offscreen so release never flings nearby balls
        ref.current.setTranslation(targetVec, false);
        ref.current.setNextKinematicTranslation(targetVec);
      }
      return;
    }

    desiredVec.set(
      (state.x * viewport.width) / 2,
      (state.y * viewport.height) / 2,
      0
    );
    if (!state.wasActive) {
      targetVec.copy(desiredVec);
      state.wasActive = true;
      // Zero-velocity placement on initial tap/enter so Rapier does not compute Mach-speed impact from [100,100,100]
      ref.current.setTranslation(targetVec, true);
      ref.current.setNextKinematicTranslation(targetVec);
      return;
    }

    stepVec.subVectors(desiredVec, targetVec).multiplyScalar(0.24);
    const maxStep = isCompact ? 0.65 : 1.1;
    if (stepVec.lengthSq() > maxStep * maxStep) {
      stepVec.setLength(maxStep);
    }
    targetVec.add(stepVec);
    ref.current.setNextKinematicTranslation(targetVec);
  });

  return (
    <RigidBody
      position={[100, 100, 100]}
      type="kinematicPosition"
      colliders={false}
      ref={ref}
    >
      <BallCollider args={[isCompact ? 1.25 : 2.1]} />
    </RigidBody>
  );
}

interface ErrorBoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class TechStackErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

const TechStackFallback = () => (
  <div className="techstack-fallback">
    <span className="mono-label">CORE ENGINEERING STACK</span>
    <div className="techstack-fallback-grid">
      {TECH_STACK_ITEMS.map((item) => (
        <span key={item.id} className="techstack-fallback-pill">
          {item.label}
        </span>
      ))}
    </div>
  </div>
);

const TechStack = () => {
  const { isLoading } = useLoading();
  const containerRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasWrapperRef = useRef<HTMLDivElement>(null);
  const [shouldMountCanvas, setShouldMountCanvas] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const [contextLost, setContextLost] = useState(false);
  const [isCompact, setIsCompact] = useState<boolean>(
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const onResize = () => {
      setIsCompact(window.innerWidth < 768);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Pre-warm WebGL + Rapier WASM only after Hero entrance settles (or when scrolling down)
  useEffect(() => {
    if (isLoading || shouldMountCanvas) return;

    let idleId = 0;
    const win = window as Window & {
      requestIdleCallback?: (
        cb: () => void,
        opts?: { timeout: number }
      ) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    const timerId = window.setTimeout(() => {
      if (win.requestIdleCallback) {
        idleId = win.requestIdleCallback(() => setShouldMountCanvas(true), {
          timeout: 1500,
        });
      } else {
        setShouldMountCanvas(true);
      }
    }, 2200);

    return () => {
      window.clearTimeout(timerId);
      if (idleId && win.cancelIdleCallback) {
        win.cancelIdleCallback(idleId);
      }
    };
  }, [isLoading, shouldMountCanvas]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prewarmObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldMountCanvas(true);
        }
      },
      { rootMargin: "1000px 0px", threshold: 0.01 }
    );

    const activeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setShouldMountCanvas(true);
          }
          setIsActive(entry.isIntersecting);
        });
      },
      { rootMargin: "520px 0px", threshold: 0.01 }
    );

    prewarmObserver.observe(el);
    activeObserver.observe(el);
    return () => {
      prewarmObserver.disconnect();
      activeObserver.disconnect();
    };
  }, []);

  return (
    <section className="techstack" id="techstack" ref={containerRef}>
      <div className="techstack-header">
        <span className="mono-label">02 // CORE TECHNOLOGIES</span>
        <span className="techstack-hint">
          {isCompact ? "TAP & SCROLL TO EXPLORE" : "MOVE POINTER TO INTERACT"}
        </span>
      </div>

      <div className="techstack-stage" ref={stageRef}>
        <div className="techstack-bg-title" aria-hidden="true">
          <h2>
            TECH
            <br />
            STACK
          </h2>
        </div>

        <TechStackErrorBoundary fallback={<TechStackFallback />}>
          {contextLost ? (
            <TechStackFallback />
          ) : (
            <div className="tech-canvas-wrapper" ref={canvasWrapperRef}>
              {shouldMountCanvas && (
                <TechStackScene
                  isActive={isActive}
                  isCompact={isCompact}
                  stageRef={stageRef}
                  canvasWrapperRef={canvasWrapperRef}
                  onContextLost={() => setContextLost(true)}
                />
              )}
            </div>
          )}
        </TechStackErrorBoundary>
      </div>
    </section>
  );
};

interface TechStackSceneProps {
  isActive: boolean;
  isCompact: boolean;
  stageRef: RefObject<HTMLDivElement>;
  canvasWrapperRef: RefObject<HTMLDivElement>;
  onContextLost: () => void;
}

function TechStackScene({
  isActive,
  isCompact,
  stageRef,
  canvasWrapperRef,
  onContextLost,
}: TechStackSceneProps) {
  const { materials, texturePairs } = useMemo(() => {
    const pairs = TECH_STACK_ITEMS.map((spec) =>
      createMatteCeramicTexture(spec)
    );
    const mats = pairs.map(
      ({ map, emissiveMap }) =>
        new THREE.MeshStandardMaterial({
          map,
          emissive: "#ffffff",
          emissiveMap,
          emissiveIntensity: 0.42,
          metalness: 0.24,
          roughness: 0.54,
          envMapIntensity: 0.9,
        })
    );
    return { materials: mats, texturePairs: pairs };
  }, []);

  useEffect(() => {
    return () => {
      materials.forEach((mat) => mat.dispose());
      texturePairs.forEach(({ map, emissiveMap }) => {
        map.dispose();
        emissiveMap.dispose();
      });
    };
  }, [materials, texturePairs]);

  return (
    <Canvas
      frameloop={isActive ? "always" : "demand"}
      dpr={[1, 1.5]}
      gl={{
        alpha: true,
        stencil: false,
        depth: true,
        antialias: true,
        powerPreference: "high-performance",
      }}
      camera={{
        position: [0, 0, 20],
        fov: isCompact ? 42 : 32.5,
        near: 1,
        far: 100,
      }}
      onCreated={(state) => {
        state.gl.toneMappingExposure = 1.18;
        state.gl.setClearColor(0x000000, 0);
        state.gl.compile(state.scene, state.camera);
        state.invalidate();
        state.gl.domElement.addEventListener("webglcontextlost", (event) => {
          event.preventDefault();
          onContextLost();
        });
      }}
      className="tech-canvas"
    >
      <ResponsiveCamera
        baseFov={isCompact ? 42 : 32.5}
        stageRef={stageRef}
      />
      <ambientLight intensity={0.42} color="#F4F4F2" />
      <directionalLight
        position={[6, 16, 12]}
        intensity={1.65}
        color="#F4F4F2"
      />
      <directionalLight
        position={[14, 10, -14]}
        intensity={2.4}
        color="#F4F4F2"
      />
      <directionalLight
        position={[-14, -6, -12]}
        intensity={2.0}
        color="#E5E5E0"
      />
      <Physics gravity={[0, 0, 0]} paused={!isActive}>
        <Pointer
          isActive={isActive}
          isCompact={isCompact}
          canvasRef={canvasWrapperRef}
        />
        {spheres.map((props, i) => (
          <SphereGeo
            key={i}
            scale={props.scale}
            material={materials[props.materialIndex]}
            isActive={isActive}
            isCompact={isCompact}
          />
        ))}
      </Physics>
      <Environment resolution={64}>
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#F4F4F2"
          position={[0, 6, 4]}
          rotation={[Math.PI / 2.4, 0, 0]}
          scale={[12, 4, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2.8}
          color="#E5E5E0"
          position={[-8, 2, -4]}
          rotation={[0, Math.PI / 2.2, 0]}
          scale={[8, 4, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.8}
          color="#F4F4F2"
          position={[8, -2, 2]}
          rotation={[0, -Math.PI / 2.2, 0]}
          scale={[8, 3, 1]}
        />
      </Environment>
    </Canvas>
  );
}

export default TechStack;
