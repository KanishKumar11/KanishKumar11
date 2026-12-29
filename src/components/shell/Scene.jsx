"use client";
import React, { useEffect, useRef } from "react";

// How far each layer moves: [with the pointer, with scrolling], in pixels
const DEPTH = [[5, 6], [16, 18], [36, 40]];
const STARS = [[6, 12], [17, 30], [24, 8], [33, 21], [41, 11], [48, 33], [56, 7], [63, 24], [71, 13], [90, 9], [95, 28], [78, 31]];

// The landscape behind the editor. Hills drift with the pointer and scrolling while the homepage is open.
export default function Scene({ live, scrollRef }) {
  const layers = useRef([]);

  useEffect(() => {
    if (!live || !matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)").matches) return;
    const pane = scrollRef.current;
    const target = { x: 0, y: 0 };
    const at = { x: 0, y: 0 };
    let frame = 0;

    const draw = () => {
      at.x += (target.x - at.x) * 0.08;
      at.y += (target.y - at.y) * 0.12;
      const settled = Math.abs(target.x - at.x) + Math.abs(target.y - at.y) < 0.002;
      if (settled) Object.assign(at, target);
      layers.current.forEach((el, i) => {
        el.style.transform = `translate3d(${(-at.x * DEPTH[i][0]).toFixed(2)}px, ${(-at.y * DEPTH[i][1]).toFixed(2)}px, 0)`;
      });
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

  const layer = (i) => (el) => { if (el) layers.current[i] = el; };
  return (
    <div aria-hidden="true" className={`scene ${live ? "scene-live" : ""}`}>
      <div ref={layer(0)} className="scene-layer scene-sky">
        {STARS.map(([x, y], i) => <i key={x} style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${-i * 1.7}s` }} />)}
      </div>
      <div ref={layer(1)} className="scene-layer scene-far" />
      <div className="scene-mist" />
      <div ref={layer(2)} className="scene-layer scene-near" />
    </div>
  );
}
