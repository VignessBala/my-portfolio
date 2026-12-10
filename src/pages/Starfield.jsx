import React, { useEffect, useRef } from "react";

/* Fixed, full-viewport twinkling starfield with gentle scroll parallax
   and an occasional shooting star. Static when reduced motion is on. */
export default function Starfield() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let stars = [];
    let shooting = null;
    let frame = 0;
    let nextShot = performance.now() + 4000;

    const build = () => {
      const density = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * density);
      canvas.height = Math.round(height * density);
      ctx.setTransform(density, 0, 0, density, 0, 0);
      const count = Math.round((width * height) / 5200);
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 0.9 + 0.2,
        depth: Math.random() * 0.35 + 0.05,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.0015 + 0.0005,
        tint: Math.random(),
      }));
    };

    const color = (tint, alpha) => {
      if (tint > 0.92) return `rgba(214, 190, 240, ${alpha})`;
      if (tint > 0.84) return `rgba(242, 205, 188, ${alpha})`;
      return `rgba(226, 232, 255, ${alpha})`;
    };

    const draw = (time) => {
      frame = 0;
      ctx.clearRect(0, 0, width, height);
      const scroll = window.scrollY;

      for (const star of stars) {
        const twinkle = reduced.matches ? 0.7 : 0.45 + 0.55 * Math.sin(time * star.speed + star.phase) ** 2;
        let y = (star.y - scroll * star.depth) % height;
        if (y < 0) y += height;
        ctx.beginPath();
        ctx.fillStyle = color(star.tint, twinkle * (0.35 + star.r * 0.5));
        ctx.arc(star.x, y, star.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reduced.matches) {
        if (!shooting && time > nextShot) {
          shooting = {
            x: Math.random() * width * 0.7 + width * 0.2,
            y: Math.random() * height * 0.35,
            life: 0,
          };
        }
        if (shooting) {
          shooting.life += 1;
          const progress = shooting.life / 55;
          const sx = shooting.x - progress * 420;
          const sy = shooting.y + progress * 180;
          const gradient = ctx.createLinearGradient(sx, sy, sx + 90, sy - 38);
          gradient.addColorStop(0, `rgba(255,255,255,${0.8 * (1 - progress)})`);
          gradient.addColorStop(1, "rgba(255,255,255,0)");
          ctx.strokeStyle = gradient;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.lineTo(sx + 90, sy - 38);
          ctx.stroke();
          if (progress >= 1) {
            shooting = null;
            nextShot = time + 5000 + Math.random() * 7000;
          }
        }
        frame = requestAnimationFrame(draw);
      }
    };

    const start = () => {
      cancelAnimationFrame(frame);
      build();
      frame = requestAnimationFrame(draw);
    };

    const onScroll = () => {
      if (reduced.matches && !frame) frame = requestAnimationFrame(draw);
    };

    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(frame);
        frame = 0;
      } else if (!frame) {
        frame = requestAnimationFrame(draw);
      }
    };

    start();
    window.addEventListener("resize", start);
    window.addEventListener("scroll", onScroll, { passive: true });
    reduced.addEventListener("change", start);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", start);
      window.removeEventListener("scroll", onScroll);
      reduced.removeEventListener("change", start);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas className="portfolio-starfield" aria-hidden="true" ref={canvasRef} />;
}
