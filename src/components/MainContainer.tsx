import { lazy, Suspense, useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import About from "./About";
import Contact from "./Contact";
import Cursor from "./Cursor";
import Landing from "./Landing";
import { setProgress } from "./Loading";
import Navbar from "./Navbar";
import Work from "./Work";
import { useLoading } from "../context/LoadingProvider";
import { setAllTimeline } from "./utils/GsapScroll";
import setSplitText from "./utils/splitText";

let techStackModule: Promise<typeof import("./TechStack")> | undefined;
const loadTechStack = () => {
  techStackModule ??= import("./TechStack");
  return techStackModule;
};
const TechStack = lazy(loadTechStack);

const TechStackPlaceholder = () => (
  <section className="techstack" id="techstack">
    <div className="techstack-header">
      <span className="mono-label">02 // CORE TECHNOLOGIES</span>
      <span className="techstack-hint">MOVE POINTER TO INTERACT</span>
    </div>
    <div className="techstack-stage">
      <div className="techstack-bg-title" aria-hidden="true">
        <h2>
          TECH
          <br />
          STACK
        </h2>
      </div>
    </div>
  </section>
);

const MainContainer = () => {
  const { isLoading, setLoading } = useLoading();

  useEffect(() => {
    setLoading(0);
    const progress = setProgress((value) => setLoading(value));
    setAllTimeline();

    let cancelled = false;
    let maxTimer = 0;
    let settleTimer = 0;

    // Preload and mount TechStack behind the preloader so WebGL/Rapier never stutters mid-scroll
    const maxWait = new Promise<void>((resolve) => {
      maxTimer = window.setTimeout(resolve, 900);
    });
    Promise.race([
      loadTechStack().catch(() => undefined),
      maxWait,
    ]).then(() => {
      if (cancelled) return;
      settleTimer = window.setTimeout(() => {
        if (!cancelled) progress.loaded();
      }, 240);
    });

    return () => {
      cancelled = true;
      window.clearTimeout(maxTimer);
      window.clearTimeout(settleTimer);
      progress.cancel();
    };
  }, [setLoading]);

  // Refresh ScrollTrigger while preloader covers screen (or on width resize) so Hero entrance has zero mid-tween reflow
  useEffect(() => {
    let rafId = 0;
    let lastWidth = window.innerWidth;

    const scheduleRefresh = () => {
      window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    };

    if (isLoading) {
      let active = true;
      const preloaderTimer = window.setTimeout(scheduleRefresh, 280);
      if (document.fonts) {
        document.fonts.ready.then(() => {
          if (active) scheduleRefresh();
        });
      }
      return () => {
        active = false;
        window.cancelAnimationFrame(rafId);
        window.clearTimeout(preloaderTimer);
      };
    }

    let fontActive = true;
    if (document.fonts && document.fonts.status !== "loaded") {
      document.fonts.ready.then(() => {
        if (fontActive) scheduleRefresh();
      });
    }

    const resizeHandler = () => {
      if (window.innerWidth === lastWidth) return;
      lastWidth = window.innerWidth;
      setSplitText();
      scheduleRefresh();
    };
    window.addEventListener("resize", resizeHandler);

    return () => {
      fontActive = false;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resizeHandler);
    };
  }, [isLoading]);

  return (
    <div className="container-main">
      <Cursor />
      <Navbar />
      <Landing />
      <About />
      <Suspense fallback={<TechStackPlaceholder />}>
        <TechStack />
      </Suspense>
      <Work />
      <Contact />
    </div>
  );
};

export default MainContainer;
