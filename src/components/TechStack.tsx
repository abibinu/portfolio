import * as THREE from "three";
import { createElement, useRef, useMemo, useState, useEffect } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import {
  BallCollider,
  Physics,
  RigidBody,
  RapierRigidBody,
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

const baseUrl = import.meta.env.BASE_URL;

interface TechBadgeSpec {
  id: string;
  icon: IconType;
  color: string;
}

const RESUME_TECH_STACK: TechBadgeSpec[] = [
  { id: "csharp", icon: SiCsharp, color: "#9B4F96" },
  { id: "dotnet", icon: SiDotnet, color: "#7A5AF8" },
  { id: "yarp", icon: FaNetworkWired, color: "#E5E5E0" },
  { id: "react", icon: SiReact, color: "#61DAFB" },
  { id: "python", icon: SiPython, color: "#4B8BBE" },
  { id: "django", icon: SiDjango, color: "#44B78B" },
  { id: "express", icon: SiExpress, color: "#F4F4F2" },
  { id: "nodejs", icon: SiNodedotjs, color: "#5FA04E" },
  { id: "javascript", icon: SiJavascript, color: "#F7DF1E" },
  { id: "flutter", icon: SiFlutter, color: "#54C5F8" },
  { id: "dart", icon: SiDart, color: "#2BB7F6" },
  { id: "postgresql", icon: SiPostgresql, color: "#4A90E2" },
  { id: "mongodb", icon: SiMongodb, color: "#47A248" },
  { id: "sqlserver", icon: SiMicrosoftsqlserver, color: "#E13C39" },
  { id: "sqlite", icon: SiSqlite, color: "#58B4E8" },
  { id: "aws", icon: SiAmazonwebservices, color: "#FF9900" },
  { id: "docker", icon: SiDocker, color: "#2496ED" },
  { id: "git", icon: SiGit, color: "#F05032" },
  { id: "github", icon: SiGithub, color: "#F4F4F2" },
];

interface ThemedTexturePair {
  map: THREE.CanvasTexture;
  emissiveMap: THREE.CanvasTexture;
}

function loadSvgImage(
  Icon: IconType,
  hexColor: string,
  size: number
): Promise<HTMLImageElement> {
  const rawSvg = renderToStaticMarkup(
    createElement(Icon, { size, color: hexColor })
  );
  const coloredSvg = rawSvg
    .replace(/fill="currentColor"/g, `fill="${hexColor}"`)
    .replace(/stroke="currentColor"/g, `stroke="${hexColor}"`);

  const blob = new Blob([coloredSvg], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);

  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = (err) => {
      URL.revokeObjectURL(url);
      reject(err);
    };
    img.src = url;
  });
}

function drawMedallionBase(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  ringColor: string,
  isGlowPass: boolean
) {
  ctx.save();
  ctx.translate(cx, cy);

  ctx.beginPath();
  ctx.arc(0, 0, 64, 0, Math.PI * 2);
  ctx.strokeStyle = isGlowPass ? ringColor : "rgba(244, 244, 242, 0.2)";
  ctx.globalAlpha = isGlowPass ? 0.32 : 1;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.globalAlpha = 1;
  ctx.beginPath();
  ctx.arc(0, 0, 58, 0, Math.PI * 2);
  ctx.fillStyle = isGlowPass ? "#050507" : "#101013";
  ctx.fill();

  ctx.restore();
}

function createProceduralTechTexture(spec: TechBadgeSpec): ThemedTexturePair {
  const width = 512;
  const height = 256;
  const iconSize = 72;

  const colorCanvas = document.createElement("canvas");
  colorCanvas.width = width;
  colorCanvas.height = height;
  const colorCtx = colorCanvas.getContext("2d")!;

  const glowCanvas = document.createElement("canvas");
  glowCanvas.width = width;
  glowCanvas.height = height;
  const glowCtx = glowCanvas.getContext("2d")!;

  const paintBase = () => {
    const bgGrad = colorCtx.createLinearGradient(0, 0, 0, height);
    bgGrad.addColorStop(0, "#1d1d21");
    bgGrad.addColorStop(0.5, "#151518");
    bgGrad.addColorStop(1, "#1c1c20");
    colorCtx.fillStyle = bgGrad;
    colorCtx.fillRect(0, 0, width, height);

    colorCtx.strokeStyle = "rgba(244, 244, 242, 0.045)";
    colorCtx.lineWidth = 1;
    for (let y = 16; y < height; y += 16) {
      colorCtx.beginPath();
      colorCtx.moveTo(0, y);
      colorCtx.lineTo(width, y);
      colorCtx.stroke();
    }

    colorCtx.strokeStyle = "rgba(229, 229, 224, 0.14)";
    colorCtx.lineWidth = 1.5;
    colorCtx.beginPath();
    colorCtx.moveTo(0, height / 2);
    colorCtx.lineTo(width, height / 2);
    colorCtx.stroke();

    drawMedallionBase(colorCtx, 128, 128, spec.color, false);
    drawMedallionBase(colorCtx, 384, 128, spec.color, false);

    glowCtx.fillStyle = "#000000";
    glowCtx.fillRect(0, 0, width, height);
    drawMedallionBase(glowCtx, 128, 128, spec.color, true);
    drawMedallionBase(glowCtx, 384, 128, spec.color, true);
  };

  paintBase();

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 2;
  map.needsUpdate = true;

  const emissiveMap = new THREE.CanvasTexture(glowCanvas);
  emissiveMap.colorSpace = THREE.SRGBColorSpace;
  emissiveMap.anisotropy = 2;
  emissiveMap.needsUpdate = true;

  loadSvgImage(spec.icon, spec.color, iconSize)
    .then((iconImg) => {
      const half = iconSize / 2;
      colorCtx.drawImage(iconImg, 128 - half, 128 - half, iconSize, iconSize);
      colorCtx.drawImage(iconImg, 384 - half, 128 - half, iconSize, iconSize);

      glowCtx.drawImage(iconImg, 128 - half, 128 - half, iconSize, iconSize);
      glowCtx.drawImage(iconImg, 384 - half, 128 - half, iconSize, iconSize);

      map.needsUpdate = true;
      emissiveMap.needsUpdate = true;
    })
    .catch(() => {
      // Base medallion remains rendered if SVG rasterization fails
    });

  return { map, emissiveMap };
}

const sphereGeometry = new THREE.SphereGeometry(1, 20, 20);

const spheres = RESUME_TECH_STACK.map((_, i) => ({
  scale: [0.92, 1.12, 0.98, 1.16, 1.04][i % 5],
  materialIndex: i,
}));

type SphereProps = {
  scale: number;
  r?: typeof THREE.MathUtils.randFloatSpread;
  material: THREE.MeshStandardMaterial;
  isActive: boolean;
};

function SphereGeo({
  scale,
  r = THREE.MathUtils.randFloatSpread,
  material,
  isActive,
}: SphereProps) {
  const api = useRef<RapierRigidBody | null>(null);
  const impulseVec = useMemo(() => new THREE.Vector3(), []);

  useFrame((_state, delta) => {
    if (!isActive || !api.current) return;
    const dt = Math.min(0.05, delta);
    const pos = api.current.translation();
    impulseVec
      .set(pos.x, pos.y, pos.z)
      .normalize()
      .multiplyScalar(-1)
      .set(
        impulseVec.x * 50 * dt * scale,
        impulseVec.y * 140 * dt * scale,
        impulseVec.z * 50 * dt * scale
      );

    api.current.applyImpulse(impulseVec, true);
  });

  return (
    <RigidBody
      linearDamping={0.75}
      angularDamping={0.18}
      friction={0.2}
      position={[r(16), r(14) - 18, r(14) - 8]}
      ref={api}
      colliders={false}
    >
      <BallCollider args={[scale]} />
      <mesh
        scale={scale}
        geometry={sphereGeometry}
        material={material}
        rotation={[0.15, 0.8, 0.1]}
      />
    </RigidBody>
  );
}

type PointerProps = {
  isActive: boolean;
};

function Pointer({ isActive }: PointerProps) {
  const ref = useRef<RapierRigidBody>(null);
  const targetVec = useMemo(() => new THREE.Vector3(), []);
  const desiredVec = useMemo(() => new THREE.Vector3(), []);

  useFrame(({ pointer, viewport }) => {
    if (!isActive || !ref.current) return;
    desiredVec.set(
      (pointer.x * viewport.width) / 2,
      (pointer.y * viewport.height) / 2,
      0
    );
    targetVec.lerp(desiredVec, 0.2);
    ref.current.setNextKinematicTranslation(targetVec);
  });

  return (
    <RigidBody
      position={[100, 100, 100]}
      type="kinematicPosition"
      colliders={false}
      ref={ref}
    >
      <BallCollider args={[2]} />
    </RigidBody>
  );
}

const TechStack = () => {
  const containerRef = useRef<HTMLElement>(null);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsActive(entry.isIntersecting);
        });
      },
      { rootMargin: "300px 0px", threshold: 0.01 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
    };
  }, []);

  const { materials, texturePairs } = useMemo(() => {
    const pairs = RESUME_TECH_STACK.map((spec) =>
      createProceduralTechTexture(spec)
    );
    const mats = pairs.map(
      ({ map, emissiveMap }) =>
        new THREE.MeshStandardMaterial({
          map,
          emissive: "#ffffff",
          emissiveMap,
          emissiveIntensity: 0.45,
          metalness: 0.3,
          roughness: 0.5,
          envMapIntensity: 0.95,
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
    <section className="techstack" id="techstack" ref={containerRef}>
      <div className="techstack-header">
        <span className="mono-label">03 // CORE TECHNOLOGIES</span>
        <span className="techstack-hint">MOVE POINTER TO INTERACT</span>
      </div>

      <div className="techstack-bg-title" aria-hidden="true">
        <h2>
          TECH
          <br />
          STACK
        </h2>
      </div>

      <Canvas
        frameloop={isActive ? "always" : "demand"}
        dpr={[1, 1.25]}
        gl={{
          alpha: true,
          stencil: false,
          depth: true,
          antialias: true,
          powerPreference: "high-performance",
        }}
        camera={{ position: [0, 0, 20], fov: 32.5, near: 1, far: 100 }}
        onCreated={(state) => {
          state.gl.toneMappingExposure = 1.25;
          state.gl.setClearColor(0x000000, 0);
        }}
        className="tech-canvas"
      >
        <ambientLight intensity={0.38} color="#F4F4F2" />
        <directionalLight position={[6, 16, 12]} intensity={1.7} color="#F4F4F2" />
        <directionalLight position={[14, 10, -14]} intensity={2.6} color="#F4F4F2" />
        <directionalLight position={[-14, -6, -12]} intensity={2.2} color="#E5E5E0" />
        <Physics gravity={[0, 0, 0]} paused={!isActive}>
          <Pointer isActive={isActive} />
          {spheres.map((props, i) => (
            <SphereGeo
              key={i}
              scale={props.scale}
              material={materials[props.materialIndex]}
              isActive={isActive}
            />
          ))}
        </Physics>
        <Environment
          files={`${baseUrl}models/char_enviorment.hdr`}
          environmentIntensity={0.7}
          environmentRotation={[0, 4, 2]}
        />
      </Canvas>
    </section>
  );
};

export default TechStack;
