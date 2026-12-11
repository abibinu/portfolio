# ABI BINU — Software Developer Portfolio

High-contrast editorial developer portfolio built with React, TypeScript, Three.js (`@react-three/fiber` + `@react-three/rapier`), GSAP `ScrollTrigger`, and Lenis inertial scrolling. Designed around an AMOLED pitch-black (`#000000`) and Warm Alabaster (`#F4F4F2`) alternating section rhythm and configured for GitHub Pages deployment.

## Architecture & Highlights

- **Split Editorial Hero (`#000000`):** Left/right display lockup (`ABI BINU` & GSAP-masked rotating role headline) framing `<HeroSculpture />`—a procedural noise-modulated `TorusKnotGeometry` rendered in React Three Fiber with damped pointer tilt, `ScrollTrigger` parallax, studio `<Lightformer>` reflections, and off-screen `IntersectionObserver` pausing.
- **Capabilities & Timeline (`#F4F4F2`):** Expandable `01`–`04` technical capability rows, industrial training & academic timeline (MCA/BCA), and certifications/achievements.
- **Selected Work (`#000000` / `#0D0D0D`):** Sticky stacked project cards (`position: sticky`) with `ScrollTrigger` depth scaling covering **AegisTrader**, **Custom Lightweight API Gateway**, and **m1-ob-scalper** with architecture, challenge, outcome breakdowns, and repository links.
- **3D Physics Tech Stack (`#000000`):** Interactive Rapier rigid-body sphere cluster featuring procedurally rasterized brand icon textures (`CanvasTexture` diffuse + emissive maps) for all 19 core technologies (`C#`, `.NET 10`, `YARP`, `React`, `Python`, `Django`, `Express.js`, `Node.js`, `JavaScript`, `Flutter`, `Dart`, `PostgreSQL`, `MongoDB`, `SQL Server`, `SQLite`, `AWS`, `Docker`, `Git`, `GitHub`).
- **Contact & Footer (`#F4F4F2` → `#000000`):** Direct Resume (`public/resume.pdf`), Email, GitHub, and LinkedIn links transitioning into a graphic dark footer.

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite 5
- **3D & Physics:** Three.js, `@react-three/fiber`, `@react-three/drei`, `@react-three/rapier`
- **Motion & Scroll:** GSAP (`ScrollTrigger`), Lenis
- **Icons & UI:** `react-icons`, `react-fast-marquee`

## Getting Started

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Lint and build for production
npm run lint
npm run build

# Preview production bundle locally
npm run preview
```

## GitHub Pages Deployment

[vite.config.ts](./vite.config.ts) sets `base: "/portfolio/"`, and all static assets (HDRI environment maps, project preview images, and `resume.pdf`) use `import.meta.env.BASE_URL` so subpath deployments at `https://abibinu.github.io/portfolio/` resolve cleanly.

## Project Structure

```text
public/
  images/                  # Static image assets
  models/                  # Studio HDRI environment map
  resume.pdf               # Downloadable resume
src/
  components/
    HeroSculpture.tsx      # Procedural 3D Hero centerpiece
    Landing.tsx            # Split Hero section & rotating role headline
    Navbar.tsx             # Adaptive dark/light blurred header + Lenis setup
    About.tsx              # Positioning, Capabilities (01–04) & Timeline
    Work.tsx               # Sticky stacked flagship project cards
    TechStack.tsx          # Interactive Rapier physics tech spheres
    Contact.tsx            # Contact rows & dark graphic footer
    Loading.tsx            # Preloader overlay
  context/
    LoadingProvider.tsx    # Loading progress context
```
