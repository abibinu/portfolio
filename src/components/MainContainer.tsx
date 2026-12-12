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

const TechStack = lazy(() => import("./TechStack"));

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

  // Refresh ScrollTrigger once after fonts load, preloader exits, and horizontal viewport resizes
  useEffect(() => {
    if (isLoading) return;

    let rafId = 0;
    let lastWidth = window.innerWidth;

    const scheduleRefresh = () => {
      window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    };

    scheduleRefresh();
    const settleTimer = window.setTimeout(scheduleRefresh, 400);

    if (document.fonts) {
      document.fonts.ready.then(scheduleRefresh);
    }

    const resizeHandler = () => {
      if (window.innerWidth === lastWidth) return;
      lastWidth = window.innerWidth;
      setSplitText();
      scheduleRefresh();
    };
    window.addEventListener("resize", resizeHandler);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(settleTimer);
      window.removeEventListener("resize", resizeHandler);
    };
  }, [isLoading]);

  return (
    <div className="container-main">
      <Cursor />
      <Navbar />
      <Landing />
      <About />
      <Suspense fallback={null}>
        <TechStack />
      </Suspense>
      <Work />
      <Contact />
    </div>
  );
};

export default MainContainer;
