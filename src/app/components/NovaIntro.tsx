import React, { useEffect, useMemo, useRef, useState } from "react";

/*
  NOVA INTRO — animated comet/starfield reveal of the NOVA logo.
  Used as ambient decoration inside the Login / Signup modal (loops forever).
*/

const DURATION = 9600;
const IMPLODE_T = 5400;
const FLARE_T = 6000;
const LOGO_T = 6600;
const STARS_T = 6.5;

interface StarDef {
  x: number; y: number; s: number; d: number; tw: number; o: number;
  mx: number; my: number; md: number;
}

interface Comet {
  tilt: number; yaw: number; yawDrift: number; phase: number; speed: number;
  r0: number; rf: number; settle: number; flat: number; size: number; birth: number;
  hist: { x: number; y: number }[];
}

interface Spark {
  a: number; v: number; size: number; delay: number; life: number;
}

interface NovaIntroProps {
  onFinish?: () => void;
  loop?: boolean;
}

export default function NovaIntro({ onFinish, loop = true }: NovaIntroProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [showLogo, setShowLogo] = useState(false);
  const [reduced] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  const stars: StarDef[] = useMemo(
    () =>
      Array.from({ length: 80 }).map(() => ({
        x: Math.random() * 100,
        y: Math.random() * 100,
        s: 2.6 + Math.random() * 3.4,
        d: STARS_T + Math.random() * 1.6,
        tw: 2 + Math.random() * 3,
        o: 0.35 + Math.random() * 0.55,
        mx: (Math.random() - 0.5) * 60,
        my: (Math.random() - 0.5) * 40,
        md: 8 + Math.random() * 9,
      })),
    []
  );

  useEffect(() => {
    if (reduced) { setShowLogo(true); return; }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let W = 0, H = 0, CX = 0, CY = 0, raf = 0;
    const DPR = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      W = canvas.clientWidth; H = canvas.clientHeight;
      canvas.width = W * DPR; canvas.height = H * DPR;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      CX = W / 2; CY = H / 2;
    };
    resize();
    window.addEventListener("resize", resize);

    const rand = (a: number, b: number): number => a + Math.random() * (b - a);

    const comets: Comet[] = Array.from({ length: 9 }).map(() => ({
      tilt: rand(0.2, Math.PI - 0.2),
      yaw: rand(0, Math.PI * 2),
      yawDrift: rand(-0.25, 0.25),
      phase: rand(0, Math.PI * 2),
      speed: rand(0.5, 0.85),
      r0: rand(520, 860),
      rf: rand(115, 170),
      settle: rand(2100, 3100),
      flat: rand(0.35, 0.75),
      size: rand(2.0, 3.0),
      birth: rand(0, 1200),
      hist: [],
    }));

    const sparks: Spark[] = Array.from({ length: 26 }).map((_, i) => {
      const a = (i / 26) * Math.PI * 2 + rand(-0.2, 0.2);
      return {
        a, v: rand(60, 190), size: rand(1, 2.4),
        delay: rand(0, 500), life: rand(1100, 2000),
      };
    });

    const ease = {
      inCubic: (x: number): number => x * x * x,
      outCubic: (x: number): number => 1 - Math.pow(1 - x, 3),
      inOutSine: (x: number): number => -(Math.cos(Math.PI * x) - 1) / 2,
    };
    const clamp01 = (x: number): number => Math.max(0, Math.min(1, x));

    const glow = (x: number, y: number, radius: number, alpha: number, tint: string = "160,200,255"): void => {
      const g = ctx.createRadialGradient(x, y, 0, x, y, radius);
      g.addColorStop(0, `rgba(255,255,255,${alpha})`);
      g.addColorStop(0.25, `rgba(${tint},${alpha * 0.7})`);
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    };

    let start = performance.now();

    const frame = (now: number): void => {
      const t = now - start;

      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = "lighter";

      const imp = clamp01((t - IMPLODE_T) / 800);
      const shrink = 1 - ease.inCubic(imp);
      const speedUp = 1 + ease.inCubic(imp) * 5;
      const sceneAlive = t < FLARE_T + 250;

      if (sceneAlive) {
        for (const c of comets) {
          if (t < c.birth) continue;
          const lt = t - c.birth;

          const p = clamp01(lt / c.settle);
          const R = c.r0 + (c.rf - c.r0) * ease.outCubic(p);

          const spin = 1 + (1 - R / c.r0) * 2.2;
          const ang =
            c.phase + (lt / 1000) * c.speed * spin * speedUp * Math.PI;

          const yaw = c.yaw + (lt / 1000) * c.yawDrift;

          let x = Math.cos(ang) * R;
          let y = Math.sin(ang) * R * c.flat;
          const x2 = x * Math.cos(yaw) - y * Math.sin(yaw);
          const y2 = x * Math.sin(yaw) + y * Math.cos(yaw);
          const y3 = y2 * Math.cos(c.tilt);
          const depth = (Math.sin(ang) + 1) / 2;

          const px = CX + x2 * shrink;
          const py = CY + y3 * shrink;

          const born = clamp01(lt / 500);
          const a = born * (0.3 + depth * 0.55 + (1 - R / c.r0) * 0.15);
          const s = c.size * (0.55 + depth * 0.65);

          c.hist.push({ x: px, y: py });
          if (c.hist.length > 22) c.hist.shift();

          for (let i = 0; i < c.hist.length; i++) {
            const h = c.hist[i];
            const k = (i + 1) / c.hist.length;
            const ta = a * k * k * 0.55;
            if (ta < 0.01) continue;
            glow(h.x, h.y, s * (0.8 + k * 2.4), ta);
          }
          glow(px, py, s * 4.2, a * 0.7);
          glow(px, py, s * 1.5, a);
        }
      }

      if (t >= FLARE_T) {
        const ft = t - FLARE_T;
        let env;
        if (ft < 300) env = ease.outCubic(ft / 300);
        else if (ft < 1400) env = 1 - 0.08 * Math.sin(ft / 90);
        else env = 1 - ease.inOutSine(clamp01((ft - 1400) / 1400));
        env = Math.max(0, env);

        if (env > 0.01) {
          glow(CX, CY, 230 * (0.7 + env * 0.45), 0.55 * env);
          glow(CX, CY, 110 * (0.7 + env * 0.45), 0.5 * env);
          glow(CX, CY, 52, 0.85 * env);

          const bw = W * 0.44 * env;
          const bg = ctx.createLinearGradient(CX - bw, CY, CX + bw, CY);
          bg.addColorStop(0, "rgba(120,170,255,0)");
          bg.addColorStop(0.5, `rgba(225,238,255,${0.7 * env})`);
          bg.addColorStop(1, "rgba(120,170,255,0)");
          ctx.fillStyle = bg;
          ctx.fillRect(CX - bw, CY - 1.3, bw * 2, 2.6);

          for (const deg of [32, -32, 74, -74]) {
            ctx.save();
            ctx.translate(CX, CY);
            ctx.rotate((deg * Math.PI) / 180);
            const rg = ctx.createLinearGradient(-160, 0, 160, 0);
            rg.addColorStop(0, "rgba(160,200,255,0)");
            rg.addColorStop(0.5, `rgba(200,224,255,${0.4 * env})`);
            rg.addColorStop(1, "rgba(160,200,255,0)");
            ctx.fillStyle = rg;
            ctx.fillRect(-160, -0.9, 320, 1.8);
            ctx.restore();
          }

          for (const s of sparks) {
            const st = ft - s.delay;
            if (st < 0 || st > s.life) continue;
            const p = ease.outCubic(st / s.life);
            const sx = CX + Math.cos(s.a) * s.v * p;
            const sy = CY + Math.sin(s.a) * s.v * p * 0.72;
            glow(sx, sy, s.size * 3.5, (1 - p) * 0.9);
          }
        }
      }

      if (t >= LOGO_T) setShowLogo(true);

      if (t < DURATION) {
        raf = requestAnimationFrame(frame);
      } else if (loop) {
        ctx.clearRect(0, 0, W, H);
        setShowLogo(false);
        comets.forEach((c) => { c.hist = []; });
        start = performance.now();
        raf = requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, W, H);
        onFinish && onFinish();
      }
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [reduced, onFinish, loop]);

  return (
    <div className="nova-intro">
      <style>{`
        .nova-intro{
          position:absolute; inset:0; overflow:hidden;
          display:flex; align-items:center; justify-content:center;
          background:
            radial-gradient(130% 100% at 28% 16%, #14294f 0%, transparent 55%),
            radial-gradient(110% 110% at 72% 85%, #0c1c3c 0%, transparent 60%),
            #050b19;
        }
        .nova-intro::after{
          content:""; position:absolute; left:20%; right:20%; bottom:12%;
          height:90px; border-radius:50%;
          background:radial-gradient(50% 100% at 50% 50%, rgba(90,130,220,.10), transparent 70%);
          filter:blur(6px); pointer-events:none;
        }
        .nova-intro canvas{ position:absolute; inset:0; width:100%; height:100%; }

        .nova-intro .star{
          position:absolute; border-radius:50%;
          background:#dcebff;
          box-shadow:0 0 6px 1px rgba(170,205,255,.8);
          opacity:0;
          animation:
            novaStarIn   1.4s      ease                        var(--d)  forwards,
            novaTwinkle  var(--tw) ease-in-out calc(var(--d) + 1.4s)     infinite alternate,
            novaDrift    var(--md) ease-in-out calc(var(--d) + 1.4s)     infinite alternate;
        }
        @keyframes novaStarIn{ to{ opacity:var(--o); } }
        @keyframes novaTwinkle{
          from{ opacity:calc(var(--o) * .4); }
          to  { opacity:var(--o); }
        }
        @keyframes novaDrift{
          from{ transform:translate(0,0); }
          to  { transform:translate(var(--mx), var(--my)); }
        }

        .nova-intro .shoot{
          position:absolute; width:120px; height:1.6px;
          background:linear-gradient(90deg, transparent, rgba(225,240,255,.95), transparent);
          border-radius:2px; opacity:0; pointer-events:none;
          transform:rotate(24deg);
          animation:novaShootPass var(--sd) linear var(--ss) infinite;
        }
        @keyframes novaShootPass{
          0%   { opacity:0; translate:0 0; }
          1.5% { opacity:.95; }
          9%   { opacity:0; translate:44vw 20vh; }
          100% { opacity:0; translate:44vw 20vh; }
        }

        .nova-intro .nova-mark{
          position:relative; z-index:5; width:min(64vw, 560px);
          opacity:0; transform:scale(.3);
          filter:blur(10px) brightness(4) saturate(.05);
          will-change:opacity, transform, filter;
        }
        .nova-intro .nova-mark.show{
          opacity:1; transform:scale(1);
          filter:blur(0) brightness(1) saturate(1);
          transition:
            opacity   .7s  cubic-bezier(.2,.7,.2,1),
            transform 2.9s cubic-bezier(.25,.8,.25,1),
            filter    2.9s cubic-bezier(.35,.6,.2,1);
        }

        @media (prefers-reduced-motion:reduce){
          .nova-intro .star,.nova-intro .shoot{ animation:none; }
          .nova-intro .star{ opacity:var(--o); }
          .nova-intro .nova-mark{ transition:none; }
        }
      `}</style>

      {stars.map((s, i) => (
        <span
          key={i}
          className="star"
          aria-hidden="true"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.s,
            height: s.s,
            ["--d" as string]: `${s.d}s`,
            ["--tw" as string]: `${s.tw}s`,
            ["--o" as string]: s.o,
            ["--mx" as string]: `${s.mx}px`,
            ["--my" as string]: `${s.my}px`,
            ["--md" as string]: `${s.md}s`,
          } as React.CSSProperties}
        />
      ))}

      <span className="shoot" aria-hidden="true"
        style={{ left: "10%", top: "16%", ["--sd" as string]: "12s", ["--ss" as string]: "8.6s" } as React.CSSProperties} />
      <span className="shoot" aria-hidden="true"
        style={{ left: "52%", top: "7%", ["--sd" as string]: "16s", ["--ss" as string]: "12.8s" } as React.CSSProperties} />
      <span className="shoot" aria-hidden="true"
        style={{ left: "28%", top: "34%", ["--sd" as string]: "19s", ["--ss" as string]: "16.4s" } as React.CSSProperties} />

      <canvas ref={canvasRef} aria-hidden="true" />

      <svg
        className={`nova-mark ${showLogo ? "show" : ""}`}
        viewBox="0 0 980 300"
        role="img"
        aria-label="NOVA"
      >
        <defs>
          <linearGradient id="gN" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#3ecbff" />
            <stop offset="0.55" stopColor="#1f6bf5" />
            <stop offset="1" stopColor="#1747ee" />
          </linearGradient>
          <linearGradient id="gOtop" x1="0" y1="0" x2="1" y2="0.4">
            <stop offset="0" stopColor="#38c6ff" />
            <stop offset="0.5" stopColor="#2440f0" />
            <stop offset="1" stopColor="#c22ef2" />
          </linearGradient>
          <linearGradient id="gObot" x1="1" y1="1" x2="0" y2="0.6">
            <stop offset="0" stopColor="#ff4fc1" />
            <stop offset="0.55" stopColor="#a92df2" />
            <stop offset="1" stopColor="#38c6ff" />
          </linearGradient>
          <linearGradient id="gV" x1="0" y1="0" x2="0.4" y2="1">
            <stop offset="0" stopColor="#8a5cf6" />
            <stop offset="1" stopColor="#ec2fd0" />
          </linearGradient>
          <linearGradient id="gA" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ff5fa8" />
            <stop offset="1" stopColor="#fb8f9f" />
          </linearGradient>
        </defs>

        <g fill="none" strokeLinecap="round" strokeWidth="52">
          <path
            d="M75 238 L75 62 L235 238 L235 62"
            stroke="url(#gN)"
            strokeLinejoin="round"
          />
          <g transform="rotate(-24 405 150)">
            <path d="M310 150 A95 95 0 0 1 500 150" stroke="url(#gOtop)" />
            <path d="M500 150 A95 95 0 0 1 310 150" stroke="url(#gObot)" />
          </g>
          <path d="M735 238 L812 62" stroke="url(#gA)" />
          <path d="M812 62 L889 238" stroke="url(#gA)" />
          <path d="M560 62 L637 238" stroke="url(#gV)" />
          <path d="M714 62 L637 238" stroke="url(#gV)" />
        </g>
      </svg>
    </div>
  );
}
