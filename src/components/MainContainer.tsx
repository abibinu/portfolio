import { lazy, Suspense, useEffect, useRef, useState } from "react";
import type { RefObject } from "react";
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

const TechStackPlaceholder = ({
  sectionRef,
}: {
  sectionRef: RefObject<HTMLElement>;
}) => (
  <section className="techstack" id="techstack" ref={sectionRef}>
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

const DeferredTechStack = ({ isLoading }: { isLoading: boolean }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    if (!isLoading) return;
    void loadTechStack().catch((error: unknown) => {
      console.error("Failed to preload the tech stack", error);
    });
  }, [isLoading]);

  useEffect(() => {
    if (isLoading || shouldLoad) return;

    const section = sectionRef.current;
    let idleId = 0;
    const win = window as Window & {
      requestIdleCallback?: (
        callback: () => void,
        options?: { timeout: number }
      ) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    const timerId = window.setTimeout(() => {
      if (win.requestIdleCallback) {
        idleId = win.requestIdleCallback(() => setShouldLoad(true), {
          timeout: 1200,
        });
      } else {
        setShouldLoad(true);
      }
    }, 2000);

    const observer =
      section && "IntersectionObserver" in window
        ? new IntersectionObserver(
            ([entry]) => {
              if (entry.isIntersecting) {
                setShouldLoad(true);
                observer?.disconnect();
              }
            },
            { rootMargin: "1800px 0px" }
          )
        : null;

    if (section && observer) {
      observer.observe(section);
    }

    return () => {
      window.clearTimeout(timerId);
      if (idleId && win.cancelIdleCallback) {
        win.cancelIdleCallback(idleId);
      }
      observer?.disconnect();
    };
  }, [isLoading, shouldLoad]);

  if (shouldLoad) {
    return (
      <Suspense fallback={<TechStackPlaceholder sectionRef={sectionRef} />}>
        <TechStack />
      </Suspense>
    );
  }

  return <TechStackPlaceholder sectionRef={sectionRef} />;
};

const MainContainer = () => {
  const { isLoading, setLoading } = useLoading();

  useEffect(() => {
    setLoading(0);
    const progress = setProgress((value) => setLoading(value));
    const timer = window.setTimeout(() => {
      progress.loaded();
    }, 180);
    setAllTimeline();

    return () => {
      window.clearTimeout(timer);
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
      <DeferredTechStack isLoading={isLoading} />
      <Work />
      <Contact />
    </div>
  );
};

export default MainContainer;
