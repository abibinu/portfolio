import { lazy, Suspense, useEffect, useState } from "react";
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
  const { setLoading } = useLoading();
  const [isDesktopView, setIsDesktopView] = useState<boolean>(
    window.innerWidth > 768
  );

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

  useEffect(() => {
    const resizeHandler = () => {
      setSplitText();
      setIsDesktopView(window.innerWidth > 768);
    };
    resizeHandler();
    window.addEventListener("resize", resizeHandler);
    return () => {
      window.removeEventListener("resize", resizeHandler);
    };
  }, []);

  return (
    <div className="container-main">
      <Cursor />
      <Navbar />
      <Landing />
      <About />
      <Work />
      {isDesktopView && (
        <Suspense fallback={null}>
          <TechStack />
        </Suspense>
      )}
      <Contact />
    </div>
  );
};

export default MainContainer;
