# AGENTS.md — Portfolio Design & Engineering Constitution

## 1. Core Objective
Transform this React + Three.js repository into a bespoke, high-contrast editorial developer portfolio hosted on GitHub Pages. Combine studio-grade typography and dark/light layout rhythm with the existing 3D physics-driven tech stack engine.

## 2. Visual & Color System (Strict)
Do NOT improvise colors. Use only these tokens:
- **Primary Dark Canvas:** `#000000` (AMOLED Pitch Black)
- **Elevated Dark Surface:** `#0D0D0D` (Deep Obsidian)
- **Primary Light Canvas:** `#F4F4F2` (Warm Alabaster — used for high-contrast Services/Capabilities & Contact sections)
- **Primary Text (on Dark):** `#F4F4F2`
- **Muted Text (on Dark):** `#8A8A8E`
- **Primary Text (on Light):** `#0A0A0A`
- **Subtle Borders / Hairlines:** `rgba(255, 255, 255, 0.10)` on dark, `rgba(10, 10, 10, 0.12)` on light
- **Accent:** Single restrained warm-silver or off-white pill highlight (`#E5E5E0`). No neon accents.

## 3. Typography
- **Display / Headings:** Ultra-bold geometric grotesque (`Syne`, `Clash Display`, or `Space Grotesk` at 700–800 weight), tight letter-spacing (`-0.04em`), tight line-height (`0.92`–`1.0`).
- **Body:** Clean neo-grotesque (`Plus Jakarta Sans` or `DM Sans`), generous line-height (`1.6`).
- **Technical Metadata / Index Numbers (`01`, `02`, `03`):** Monospace (`JetBrains Mono`), uppercase, wide tracking (`0.08em`).

## 4. Banned Patterns (Zero Tolerance)
- NO neon purple, cyan, or rainbow gradients.
- NO generic glassmorphism (`backdrop-blur` glowing cards) or bento-box template clichés.
- NO default shiny plastic Three.js materials (`roughness < 0.2` without intentional metallic/clearcoat tuning).
- NO leftover template author names, avatars, social links, or placeholder copy.
- NO horizontal arrow carousels for projects (use sticky stacked full-width cards).
- NO unrequested UI libraries (do not install MUI, Chakra, or Ant Design).

## 5. 3D & WebGL Engineering Rules
- **Preserve the Working Physics Engine:** Keep the existing React Three Fiber + physics tech stack balls intact; only refactor textures, materials, lighting, and container framing.
- **Materiality:** Tune 3D ball materials toward matte-ceramic or brushed anodized metal (`roughness: 0.45–0.65`, subtle `metalness: 0.15–0.35`, soft studio environment lighting).
- **Performance Budget:** Cap canvas `dpr={[1, 1.5]}`. Avoid expensive real-time shadows where baked/environment lighting suffices. Ensure smooth 60 FPS on integrated GPUs and clean touch/scroll behavior on mobile.
- **GitHub Pages Asset Safety:** NEVER hardcode root-relative paths like `/models/...` or `/images/...`. Always prefix static assets with `import.meta.env.BASE_URL` so GitHub Pages subpath deployments never 404.

## 6. Motion & Layout Rhythm
- Smooth inertial scroll via `lenis` synced with `gsap` ScrollTrigger.
- Alternate **Dark → Light → Dark → Light** sections to create editorial contrast.
- Project showcase MUST use full-width sticky stacked cards (`position: sticky`) with index numbers (`01`, `02`, `03`), role/stack metadata, and a clean `LIVE PROJECT` / `GITHUB` pill CTA.