"use client";
import React, { useEffect, useRef } from "react";

// Daylight from a window, falling on the wall behind the editor.
// On the homepage it shifts slightly with the pointer and scrolling.
export default function Scene({ live, scrollRef }) {
  const light = useRef(null);

  useEffect(() => {
    if (!live || !matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)").matches) return;
    const pane = scrollRef.current;
    const target = { x: 0, y: 0 };
    const at = { x: 0, y: 0 };
    let frame = 0;

    const draw = () => {
      at.x += (target.x - at.x) * 0.06;
      at.y += (target.y - at.y) * 0.1;
      const settled = Math.abs(target.x - at.x) + Math.abs(target.y - at.y) < 0.002;
      if (settled) Object.assign(at, target);
      light.current.style.transform = `translate3d(${(at.x * 26).toFixed(2)}px, ${(at.y * 70).toFixed(2)}px, 0) skewX(${(at.x * -1.5).toFixed(3)}deg)`;
      frame = settled ? 0 : requestAnimationFrame(draw);
    };
    const start = () => { if (!frame) frame = requestAnimationFrame(draw); };
    const onMove = (e) => { if (e.pointerType === "mouse") { target.x = (e.clientX / innerWidth) * 2 - 1; start(); } };
    const onScroll = () => { target.y = Math.min(1, pane.scrollTop / pane.clientHeight); start(); };

    window.addEventListener("pointermove", onMove, { passive: true });
    pane.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      pane.removeEventListener("scroll", onScroll);
    };
  }, [live, scrollRef]);

  return (
    <div aria-hidden="true" className="scene">
      <div ref={light} className="scene-light" />
    </div>
  );
}
