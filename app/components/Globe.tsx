"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import land from "@/lib/land.json";

type Vec = [number, number, number];

const rad = Math.PI / 180;
const toVec = (lat: number, lon: number): Vec => [
  Math.cos(lat * rad) * Math.sin(lon * rad),
  Math.sin(lat * rad),
  Math.cos(lat * rad) * Math.cos(lon * rad),
];

const desk = { name: "Vadodara", tz: "Asia/Kolkata", v: toVec(22.3, 73.2) };
const cities = [
  { name: "Dubai", tz: "Asia/Dubai", v: toVec(25.2, 55.3) },
  { name: "London", tz: "Europe/London", v: toVec(51.5, -0.1) },
  { name: "Portugal", tz: "Europe/Lisbon", v: toVec(38.7, -9.1) },
  { name: "Berlin", tz: "Europe/Berlin", v: toVec(52.5, 13.4) },
  { name: "Singapore", tz: "Asia/Singapore", v: toVec(1.35, 103.8) },
  { name: "Sydney", tz: "Australia/Sydney", v: toVec(-33.9, 151.2) },
  { name: "New York", tz: "America/New_York", v: toVec(40.7, -74) },
];
const dots: Vec[] = [];
for (let i = 0; i < land.length; i += 2) dots.push(toVec(land[i] / 10, land[i + 1] / 10));

const STEPS = 48;
/** Great-circle routes from the desk, lifted off the surface in the middle. */
const routes = cities.map(({ v }) => {
  const a = desk.v;
  const angle = Math.acos(a[0] * v[0] + a[1] * v[1] + a[2] * v[2]);
  return Array.from({ length: STEPS + 1 }, (_, i): Vec => {
    const t = i / STEPS;
    const p = Math.sin((1 - t) * angle) / Math.sin(angle);
    const q = Math.sin(t * angle) / Math.sin(angle);
    const lift = 1 + Math.sin(t * Math.PI) * angle * 0.09;
    return [(a[0] * p + v[0] * q) * lift, (a[1] * p + v[1] * q) * lift, (a[2] * p + v[2] * q) * lift];
  });
});

/** Share of the canvas; leaves room for the longest route above the surface. */
const RADIUS = 0.42;
const TILT = 20 * rad;

export default function Globe({ className = "" }: { className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const playing = useRef(true);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = canvas.current!;
    const ctx = el.getContext("2d")!;
    const font = getComputedStyle(document.body).fontFamily;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let size = 0;
    let frame = 0;
    let clock = 0;
    let last = 0;
    let visible = false;
    let dragX: number | null = null;
    let offset = 0;
    let speed = 0;
    let labels: string[] = [];
    let labelsAt = 0;

    const draw = (now: number) => {
      frame = 0;
      const dt = Math.min(50, now - last) / 1000;
      last = now;
      const running = playing.current && !still;
      if (running) clock += dt;
      if (dragX === null) {
        // Coast after a throw, then drift back so India never stays out of sight.
        offset += speed;
        speed *= 0.94;
        if (running) offset *= 1 - dt * 0.12;
      }
      if (now - labelsAt > 10_000 || !labels.length) {
        labelsAt = now;
        labels = [desk, ...cities].map(({ name, tz }) => {
          const time = new Date().toLocaleTimeString("en-GB", { timeZone: tz, hour: "2-digit", minute: "2-digit" });
          return `${name} ${time}`;
        });
      }

      const R = size * RADIUS;
      const c = size / 2;
      const turn = (56 + 38 * Math.sin(clock * 0.16)) * rad + offset;
      const [st, ct, si, ci] = [Math.sin(turn), Math.cos(turn), Math.sin(TILT), Math.cos(TILT)];
      const project = ([x, y, z]: Vec): Vec => {
        const x1 = x * ct - z * st;
        const z1 = x * st + z * ct;
        return [c + x1 * R, c - (y * ci - z1 * si) * R, y * si + z1 * ci];
      };

      ctx.clearRect(0, 0, size, size);
      ctx.fillStyle = "#071f4d";
      ctx.beginPath();
      ctx.arc(c, c, R, 0, Math.PI * 2);
      ctx.fill();

      // Meridians and parallels: the grid in MeridianGrid.
      ctx.strokeStyle = "rgba(255,255,255,0.13)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      const line = (at: (i: number) => Vec, n: number) => {
        let pen = false;
        for (let i = 0; i <= n; i++) {
          const [x, y, z] = project(at(i));
          if (z > 0) {
            if (pen) ctx.lineTo(x, y);
            else ctx.moveTo(x, y);
          }
          pen = z > 0;
        }
      };
      for (let lon = 0; lon < 360; lon += 30) line((i) => toVec(-90 + i * 6, lon), 30);
      for (let lat = -60; lat <= 60; lat += 30) line((i) => toVec(lat, i * 6), 60);
      ctx.stroke();

      const dot = Math.max(1.1, size / 330);
      for (const v of dots) {
        const [x, y, z] = project(v);
        if (z < 0.02) continue;
        ctx.globalAlpha = 0.35 + z * 0.65;
        ctx.fillStyle = "#06bfa3";
        ctx.fillRect(x - dot, y - dot, dot * 2, dot * 2);
      }
      ctx.globalAlpha = 1;

      const hidden = ([x, y, z]: Vec) => z < 0 && Math.hypot(x - c, y - c) < R;
      routes.forEach((route, r) => {
        const pts = route.map(project);
        ctx.strokeStyle = "rgba(255,255,255,0.75)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        pts.forEach((p, i) => {
          if (i && !hidden(p) && !hidden(pts[i - 1])) {
            ctx.moveTo(pts[i - 1][0], pts[i - 1][1]);
            ctx.lineTo(p[0], p[1]);
          }
        });
        ctx.stroke();
        const p = pts[Math.floor(((clock * 0.28 + r * 0.37) % 1) * STEPS)];
        if (!hidden(p)) {
          ctx.fillStyle = "#fff";
          ctx.beginPath();
          ctx.arc(p[0], p[1], dot * 1.9, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      const text = Math.max(12, size / 50);
      ctx.font = `600 ${text}px ${font}`;
      ctx.textBaseline = "middle";
      const [dx, dy] = project(desk.v);
      const ring = dot * 7;
      const boxes: [number, number, number, number][] = [[dx - ring, dy - ring, ring * 2, ring * 2]];
      [desk, ...cities].forEach(({ v }, i) => {
        const [x, y, z] = project(v);
        if (z < 0.12) return;
        ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.arc(x, y, i ? dot * 1.6 : dot * 3, 0, Math.PI * 2);
        ctx.fill();
        if (!i) {
          ctx.strokeStyle = "#fff";
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(x, y, dot * 6, 0, Math.PI * 2);
          ctx.stroke();
        }
        const w = ctx.measureText(labels[i]).width + text;
        const h = text * 1.75;
        const gap = dot * (i ? 4 : 8);
        // Try both sides, then above and below; skip the label if everything collides.
        const right = [x + gap, y - h / 2];
        const left = [x - gap - w, y - h / 2];
        // Western Europe is crowded, so London and Portugal hang off its Atlantic side.
        const sides = i === 2 || i === 3 ? [left, right] : [right, left];
        const spot = [...sides, [x - w / 2, y - gap - h], [x - w / 2, y + gap]].find(
          ([bx, by]) =>
            bx > 0 && bx + w < size &&
            boxes.every(([ox, oy, ow, oh]) => bx + w < ox || bx > ox + ow || by + h < oy || by > oy + oh),
        );
        if (!spot) return;
        boxes.push([spot[0], spot[1], w, h]);
        ctx.fillStyle = i ? "rgba(255,255,255,0.94)" : "#06bfa3";
        ctx.beginPath();
        ctx.roundRect(spot[0], spot[1], w, h, h / 3.5);
        ctx.fill();
        ctx.fillStyle = "#071f4d";
        ctx.fillText(labels[i], spot[0] + text / 2, spot[1] + h / 2 + 0.5);
      });

      if (visible && (running || dragX !== null || Math.abs(speed) > 0.0004)) request();
    };
    const request = () => {
      frame ||= requestAnimationFrame(draw);
    };

    const resize = new ResizeObserver(([entry]) => {
      size = entry.contentRect.width;
      const dpr = Math.min(2, devicePixelRatio);
      el.width = el.height = Math.round(size * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      request();
    });
    resize.observe(el);
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) request();
    });
    seen.observe(el);

    const down = (e: PointerEvent) => {
      dragX = e.clientX;
      speed = 0;
      el.setPointerCapture(e.pointerId);
      request();
    };
    const move = (e: PointerEvent) => {
      if (dragX === null) return;
      speed = -(e.clientX - dragX) / (size * RADIUS);
      offset += speed;
      dragX = e.clientX;
      request();
    };
    const up = () => {
      dragX = null;
      if (still) speed = 0;
      request();
    };
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    el.addEventListener("globe:toggle", request);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      seen.disconnect();
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      el.removeEventListener("globe:toggle", request);
    };
  }, []);

  return (
    <div className={`relative ${className}`}>
      <canvas
        ref={canvas}
        role="img"
        aria-label="Turning globe with lines from our desk in Vadodara to Dubai, London, Portugal, Berlin, Singapore, Sydney and New York, each with its local time"
        className="aspect-square w-full cursor-grab touch-pan-y active:cursor-grabbing"
      />
      <button
        type="button"
        onClick={() => {
          playing.current = paused;
          setPaused(!paused);
          canvas.current?.dispatchEvent(new Event("globe:toggle"));
        }}
        aria-label={paused ? "Start the globe" : "Pause the globe"}
        className="absolute right-[14%] top-[2%] grid lg:bottom-[4%] lg:left-[6%] lg:right-auto lg:top-auto size-11 place-items-center rounded-full border-[1.5px] border-navy text-navy hover:bg-navy hover:text-white motion-reduce:hidden"
      >
        {paused ? <Play className="size-4.5" /> : <Pause className="size-4.5" />}
      </button>
    </div>
  );
}
