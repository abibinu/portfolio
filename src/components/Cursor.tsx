import { useEffect, useRef } from "react";
import "./styles/Cursor.css";

const Cursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    // Skip custom cursor loop entirely on coarse/touch-only devices
    if (
      window.matchMedia?.("(pointer: coarse)").matches ||
      window.matchMedia?.("(hover: none)").matches
    ) {
      cursor.style.display = "none";
      return;
    }

    let hover = false;
    let rafId = 0;
    const mousePos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const cursorPos = { x: mousePos.x, y: mousePos.y };

    const scheduleLoop = () => {
      if (!rafId && !hover) {
        rafId = requestAnimationFrame(loop);
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      mousePos.x = e.clientX;
      mousePos.y = e.clientY;
      scheduleLoop();
    };

    const loop = () => {
      rafId = 0;
      if (hover) return;

      const dx = mousePos.x - cursorPos.x;
      const dy = mousePos.y - cursorPos.y;

      if (Math.abs(dx) < 0.15 && Math.abs(dy) < 0.15) {
        cursorPos.x = mousePos.x;
        cursorPos.y = mousePos.y;
        cursor.style.transform = `translate3d(${cursorPos.x}px, ${cursorPos.y}px, 0)`;
        return;
      }

      cursorPos.x += dx / 6;
      cursorPos.y += dy / 6;
      cursor.style.transform = `translate3d(${cursorPos.x}px, ${cursorPos.y}px, 0)`;
      rafId = requestAnimationFrame(loop);
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest(
        "[data-cursor]"
      ) as HTMLElement | null;
      if (!target) return;
      if (target.dataset.cursor === "disable") {
        cursor.classList.add("cursor-disable");
      } else if (target.dataset.cursor === "icons") {
        const rect = target.getBoundingClientRect();
        cursor.classList.add("cursor-icons");
        cursor.style.transform = `translate3d(${rect.left}px, ${rect.top}px, 0)`;
        cursor.style.setProperty("--cursorH", `${rect.height}px`);
        hover = true;
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      }
    };

    const onMouseOut = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest("[data-cursor]");
      if (!target) return;
      cursor.classList.remove("cursor-disable", "cursor-icons");
      hover = false;
      scheduleLoop();
    };

    document.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseover", onMouseOver);
    document.addEventListener("mouseout", onMouseOut);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", onMouseOver);
      document.removeEventListener("mouseout", onMouseOut);
    };
  }, []);

  return <div className="cursor-main" ref={cursorRef}></div>;
};

export default Cursor;
