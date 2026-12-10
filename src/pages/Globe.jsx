import React, { useEffect, useRef } from "react";

/* Coarse land mask: one entry per 10° latitude band (90N → 90S),
   each a list of [startColumn, endColumn] where column c covers
   longitude -180 + 10c … -170 + 10c. */
const LAND = [
  [[12, 14]],
  [[6, 11], [12, 15], [19, 20], [24, 30]],
  [[1, 11], [13, 15], [16, 16], [18, 35]],
  [[3, 11], [17, 17], [18, 34]],
  [[5, 11], [17, 31], [32, 32]],
  [[6, 10], [17, 21], [22, 32]],
  [[6, 9], [16, 23], [25, 30]],
  [[8, 9], [16, 22], [25, 26], [27, 28], [30, 30]],
  [[10, 12], [17, 22], [28, 29]],
  [[10, 14], [19, 22], [28, 31]],
  [[11, 14], [19, 23], [30, 32]],
  [[11, 13], [19, 21], [29, 33]],
  [[11, 12], [20, 20], [29, 32], [35, 35]],
  [[11, 12], [32, 32], [34, 35]],
  [[11, 12]],
  [[11, 12]],
  [[0, 35]],
  [[0, 35]],
];

const isLand = (lat, lon) => {
  const row = Math.min(17, Math.floor((90 - lat) / 10));
  const col = Math.min(35, Math.floor((lon + 180) / 10));
  return LAND[row].some(([a, b]) => col >= a && col <= b);
};

const toRad = (deg) => (deg * Math.PI) / 180;

// Deterministic pseudo-random so the dot pattern is stable between renders.
const noise = (a, b) => {
  const value = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453;
  return value - Math.floor(value);
};

const POINTS = (() => {
  const points = [];
  for (let lat = -84; lat <= 84; lat += 2.6) {
    const step = 2.6 / Math.max(Math.cos(toRad(lat)), 0.2);
    for (let lon = -180; lon < 180; lon += step) {
      const jitterLat = lat + (noise(lat, lon) - 0.5) * 1.8;
      const jitterLon = lon + (noise(lon, lat) - 0.5) * 1.8;
      if (isLand(jitterLat, jitterLon) && noise(lat * 3, lon * 7) > 0.12) {
        points.push([toRad(lat), toRad(lon)]);
      }
    }
  }
  return points;
})();

const HOME = [toRad(12.97), toRad(77.59)]; // Bengaluru

export default function Globe() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const tilt = toRad(-18);
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = false;
    // Start with Bengaluru facing the viewer.
    let rotation = -HOME[1] + toRad(-25);
    let last = 0;

    const resize = () => {
      const density = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * density);
      canvas.height = Math.round(height * density);
      ctx.setTransform(density, 0, 0, density, 0, 0);
    };

    const project = ([lat, lon], radius, cx, cy) => {
      const x = Math.cos(lat) * Math.sin(lon + rotation);
      const y = Math.sin(lat);
      const z = Math.cos(lat) * Math.cos(lon + rotation);
      const y2 = y * Math.cos(tilt) - z * Math.sin(tilt);
      const z2 = y * Math.sin(tilt) + z * Math.cos(tilt);
      return { x: cx + x * radius, y: cy - y2 * radius, z: z2 };
    };

    const draw = (time) => {
      frame = 0;
      const elapsed = last ? Math.min(time - last, 40) : 16;
      last = time;
      if (!reduced.matches) rotation += elapsed * 0.00012;

      const radius = Math.min(width * 0.46, height * 0.95);
      const cx = width / 2;
      const cy = height * 0.18 + radius;
      ctx.clearRect(0, 0, width, height);

      // Sphere body
      const body = ctx.createRadialGradient(cx - radius * 0.3, cy - radius * 0.45, radius * 0.1, cx, cy, radius);
      body.addColorStop(0, "#1b2030");
      body.addColorStop(1, "#080a12");
      ctx.fillStyle = body;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();

      // Land dots
      for (const point of POINTS) {
        const p = project(point, radius, cx, cy);
        if (p.z <= 0) continue;
        ctx.fillStyle = `rgba(214, 222, 245, ${0.15 + p.z * 0.75})`;
        ctx.fillRect(p.x - 0.75, p.y - 0.75, 1.5, 1.5);
      }

      // Rim light
      ctx.save();
      ctx.shadowColor = "rgba(255,255,255,.85)";
      ctx.shadowBlur = 18;
      ctx.strokeStyle = "rgba(255,255,255,.85)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Home marker
      const home = project(HOME, radius, cx, cy);
      if (home.z > 0) {
        const pulse = reduced.matches ? 0.5 : (time % 2200) / 2200;
        ctx.strokeStyle = `rgba(242, 201, 181, ${1 - pulse})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(home.x, home.y, 4 + pulse * 16, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = "#f2c9b5";
        ctx.shadowColor = "#f2c9b5";
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(home.x, home.y, 3.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      if (visible && !reduced.matches) frame = requestAnimationFrame(draw);
    };

    const kick = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    resize();
    kick();

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      last = 0;
      if (visible) kick();
    });
    observer.observe(canvas);
    const resizeObserver = new ResizeObserver(() => {
      resize();
      kick();
    });
    resizeObserver.observe(canvas);
    reduced.addEventListener("change", kick);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resizeObserver.disconnect();
      reduced.removeEventListener("change", kick);
    };
  }, []);

  return <canvas className="bento-globe" aria-hidden="true" ref={canvasRef} />;
}
