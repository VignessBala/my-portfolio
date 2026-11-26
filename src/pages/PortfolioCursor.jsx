import React, { useEffect, useRef } from "react";

export default function PortfolioCursor() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    if (!context) return undefined;

    const motion = window.matchMedia(
      "(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    const accent = getComputedStyle(canvas).getPropertyValue("--accent").trim();
    let frame = 0;
    let width = 0;
    let height = 0;
    let target;
    let trail = [];
    let lastTime = 0;

    const clear = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      target = undefined;
      trail = [];
      lastTime = 0;
      context.clearRect(0, 0, width, height);
    };

    const resize = () => {
      clear();
      if (!motion.matches) return;
      const density = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * density);
      canvas.height = Math.round(height * density);
      context.setTransform(density, 0, 0, density, 0, 0);
    };

    const draw = (time) => {
      frame = 0;
      if (!target) return;
      const elapsed = lastTime ? Math.min(time - lastTime, 32) : 16;
      lastTime = time;
      const smoothing = 1 - Math.exp(-elapsed / 45);
      let previous = target;
      let moving = false;
      context.clearRect(0, 0, width, height);
      context.fillStyle = accent;

      trail.forEach((point, index) => {
        point.x += (previous.x - point.x) * smoothing;
        point.y += (previous.y - point.y) * smoothing;
        if (Math.hypot(target.x - point.x, target.y - point.y) > .5) moving = true;
        const distance = Math.hypot(target.x - point.x, target.y - point.y);
        context.globalAlpha = Math.min(distance / 18, 1) * (.32 - index * .07);
        context.beginPath();
        context.arc(point.x, point.y, 2 - index * .35, 0, Math.PI * 2);
        context.fill();
        previous = point;
      });
      context.globalAlpha = 1;
      if (moving) frame = requestAnimationFrame(draw);
      else lastTime = 0;
    };

    const trackPointer = (event) => {
      if (!motion.matches || event.pointerType !== "mouse") return;
      target = {
        x: event.clientX,
        y: event.clientY,
      };
      if (!trail.length) trail = Array.from({ length: 3 }, () => ({ x: target.x, y: target.y }));
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const leaveWindow = (event) => {
      if (event.relatedTarget === null) clear();
    };

    resize();
    motion.addEventListener("change", resize);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", trackPointer, { passive: true, capture: true });
    window.addEventListener("pointerout", leaveWindow);
    window.addEventListener("blur", clear);
    document.addEventListener("visibilitychange", clear);

    return () => {
      motion.removeEventListener("change", resize);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", trackPointer, true);
      window.removeEventListener("pointerout", leaveWindow);
      window.removeEventListener("blur", clear);
      document.removeEventListener("visibilitychange", clear);
      clear();
    };
  }, []);

  return <canvas className="portfolio-cursor" aria-hidden="true" ref={canvasRef} />;
}
