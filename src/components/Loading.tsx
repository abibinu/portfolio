import { useEffect, useState } from "react";
import "./styles/Loading.css";
import { useLoading } from "../context/LoadingProvider";

import Marquee from "react-fast-marquee";

const Loading = ({ percent }: { percent: number }) => {
  const { setIsLoading } = useLoading();
  const [loaded, setLoaded] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [clicked, setClicked] = useState(false);

  useEffect(() => {
    if (percent < 100) return;
    const t1 = window.setTimeout(() => {
      setLoaded(true);
    }, 200);
    const t2 = window.setTimeout(() => {
      setIsLoaded(true);
    }, 650);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [percent]);

  useEffect(() => {
    if (!isLoaded) return;
    let cancelled = false;
    let timerId = 0;

    setClicked(true);
    import("./utils/initialFX").then((module) => {
      if (cancelled) return;
      timerId = window.setTimeout(() => {
        if (module.initialFX) {
          module.initialFX();
        }
        setIsLoading(false);
      }, 650);
    });

    return () => {
      cancelled = true;
      window.clearTimeout(timerId);
    };
  }, [isLoaded, setIsLoading]);

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    const { currentTarget: target } = e;
    const rect = target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    target.style.setProperty("--mouse-x", `${x}px`);
    target.style.setProperty("--mouse-y", `${y}px`);
  }

  return (
    <>
      <div className="loading-header">
        <a href="#" className="loader-title" data-cursor="disable">
          ABI BINU
        </a>
        <div className={`loaderGame ${clicked && "loader-out"}`}>
          <div className="loaderGame-container">
            <div className="loaderGame-in">
              {[...Array(27)].map((_, index) => (
                <div className="loaderGame-line" key={index}></div>
              ))}
            </div>
            <div className="loaderGame-ball"></div>
          </div>
        </div>
      </div>
      <div className="loading-screen">
        <div className="loading-marquee">
          <Marquee>
            <span>Software Developer</span> <span>.NET &amp; React Engineer</span>
            <span>Software Developer</span> <span>.NET &amp; React Engineer</span>
          </Marquee>
        </div>
        <div
          className={`loading-wrap ${clicked && "loading-clicked"}`}
          onMouseMove={(e) => handleMouseMove(e)}
        >
          <div className="loading-hover"></div>
          <div className={`loading-button ${loaded && "loading-complete"}`}>
            <div className="loading-container">
              <div className="loading-content">
                <div className="loading-content-in">
                  Loading <span>{percent}%</span>
                </div>
              </div>
              <div className="loading-box"></div>
            </div>
            <div className="loading-content2">
              <span>Welcome</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Loading;

export const setProgress = (setLoading: (value: number) => void) => {
  let percent: number = 0;

  let interval = window.setInterval(() => {
    if (percent < 60) {
      const rand = Math.max(2, Math.round(Math.random() * 8));
      percent = Math.min(60, percent + rand);
      setLoading(percent);
    } else {
      window.clearInterval(interval);
      interval = window.setInterval(() => {
        percent = Math.min(92, percent + 1);
        setLoading(percent);
        if (percent >= 92) {
          window.clearInterval(interval);
        }
      }, 120);
    }
  }, 40);

  function cancel() {
    window.clearInterval(interval);
  }

  function clear() {
    window.clearInterval(interval);
    setLoading(100);
  }

  function loaded() {
    return new Promise<number>((resolve) => {
      window.clearInterval(interval);
      interval = window.setInterval(() => {
        if (percent < 100) {
          percent = Math.min(100, percent + 3);
          setLoading(percent);
        } else {
          window.clearInterval(interval);
          resolve(percent);
        }
      }, 12);
    });
  }
  return { loaded, percent, clear, cancel };
};
