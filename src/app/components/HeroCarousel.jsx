import { useCallback, useEffect, useRef, useState } from "react";
import { useHistory } from "react-router-dom";

/*
  NOVA — HERO KARUSEL (banner rasmlar bilan)
  ───────────────────────────────────────────
  • 3 ta keng banner rasm to'liq fon sifatida ishlatiladi
  • Rasmlar bir-biriga YUMSHOQ o'tadi (cross-fade), sakramaydi
  • Matn chap tomonda, ustida yengil "scrim" — har qanday rasmda o'qiladi
  • 6 soniyada avtomatik, sichqoncha ustida to'xtaydi
  • Pastda nuqtalar + klaviatura (← →)
*/

const SLIDES = [
  {
    id: "all",
    image: "/img/slide1.png",
    pos: "center",
    eyebrow: null,
    title: ["Wear Confidence,", "Own Your Style"],
    accentLine: 1,
    text: "Trendy collections for men, women & kids. New styles land every week.",
    cta: { label: "Shop Now", to: "/products" },
    ghost: { label: "View Lookbook", to: "/products" },
    tone: "mixed",
  },
  {
    id: "men",
    image: "/img/slide2.png",
    pos: "78% center",
    eyebrow: "For him",
    title: ["Sharp Fits,", "Everyday Confidence"],
    accentLine: 1,
    text: "Suits, shirts and outerwear built for the way you move.",
    cta: { label: "Shop Men", to: "/products?collection=MAN" },
    ghost: { label: "View Collection", to: "/products?collection=MAN" },
    tone: "blue",
  },
  {
    id: "women",
    image: "/img/slide3.png",
    pos: "72% center",
    eyebrow: "For her",
    title: ["Soft Textures,", "Bold Silhouettes"],
    accentLine: 1,
    text: "Elevated pieces for every occasion — from office to evening.",
    cta: { label: "Shop Women", to: "/products?collection=WOMAN" },
    ghost: { label: "View Collection", to: "/products?collection=WOMAN" },
    tone: "pink",
  },
];

const INTERVAL = 6000;

export default function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const timer = useRef(null);
  const history = useHistory();

  const go = useCallback((next) => {
    setIndex((prev) => (next + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    timer.current = setTimeout(() => go(index + 1), INTERVAL);
    return () => clearTimeout(timer.current);
  }, [index, go]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") go(index + 1);
      if (e.key === "ArrowLeft") go(index - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, go]);

  const slide = SLIDES[index];

  return (
    <section
      className="hero"
      aria-roledescription="carousel"
      aria-label="NOVA kolleksiyalari"
    >
      <style>{`
        .hero{
          position:relative; border-radius:20px; overflow:hidden;
          min-height:clamp(360px, 34vw, 460px);
          display:flex; align-items:center;
          font-family:system-ui,-apple-system,"Segoe UI",sans-serif;
          background:#eef1f8;
        }

        /* ── Rasm qatlamlari: barchasi ustma-ust, faqat faoli ko'rinadi ── */
        .layer{
          position:absolute; inset:0;
          background-size:cover; background-repeat:no-repeat;
          opacity:0; transition:opacity 900ms ease;
        }
        .layer.on{ opacity:1; }

        /* ── Scrim: chapdan o'ngga so'nuvchi oq parda — matn o'qiladi ── */
        .scrim{
          position:absolute; inset:0; pointer-events:none;
          background:linear-gradient(100deg,
            rgba(255,255,255,.92) 0%,
            rgba(255,255,255,.80) 26%,
            rgba(255,255,255,.42) 46%,
            rgba(255,255,255,0) 66%);
        }

        .hero-copy{
          position:relative; z-index:2;
          padding:44px 56px; max-width:560px;
        }
        .hero-eyebrow{
          font-size:12px; font-weight:700; letter-spacing:.12em;
          text-transform:uppercase; margin:0 0 10px;
        }
        .tone-blue  .hero-eyebrow{ color:#2563eb; }
        .tone-pink  .hero-eyebrow{ color:#e0568a; }
        .tone-mixed .hero-eyebrow{ color:#7c5cf0; }

        .hero-title{
          font-size:clamp(30px,3.6vw,46px); font-weight:800; line-height:1.15;
          margin:0 0 16px; color:#0f172a; letter-spacing:-.01em;
        }
        .hero-title .accent{
          background:linear-gradient(90deg,#5b6cff,#a855f7 55%,#ec4899);
          -webkit-background-clip:text; background-clip:text;
          -webkit-text-fill-color:transparent; color:transparent;
        }
        .hero-text{
          font-size:15px; line-height:1.65; color:#475069; margin:0 0 26px;
          max-width:420px;
        }

        .hero-actions{ display:flex; gap:12px; flex-wrap:wrap; margin-bottom:28px; }
        .btn{
          border:0; cursor:pointer; border-radius:999px;
          padding:13px 26px; font-size:14.5px; font-weight:700;
          text-decoration:none; display:inline-flex; align-items:center; gap:8px;
          transition:transform .16s ease, box-shadow .2s ease;
        }
        .btn:hover{ transform:translateY(-2px); }
        .btn-primary{
          background:linear-gradient(95deg,#f4703f,#ef4b6b); color:#fff;
          box-shadow:0 10px 24px -12px rgba(239,75,107,.85);
        }
        .btn-ghost{
          background:rgba(255,255,255,.92); color:#ec4064;
          box-shadow:0 6px 18px -10px rgba(15,23,42,.4);
        }

        .hero-perks{ display:flex; gap:30px; flex-wrap:wrap; }
        .perk{ display:flex; align-items:flex-start; gap:9px; }
        .perk svg{ width:20px; height:20px; flex:none; margin-top:2px; }
        .perk b{ display:block; font-size:13.5px; color:#0f172a; font-weight:700; }
        .perk span{ font-size:12.5px; color:#5b6478; }

        .fade-in{ animation:fadeIn .6s cubic-bezier(.2,.7,.2,1) both; }
        .fade-in-late{ animation:fadeIn .6s cubic-bezier(.2,.7,.2,1) .12s both; }
        @keyframes fadeIn{
          from{ opacity:0; transform:translateY(14px); }
          to  { opacity:1; transform:none; }
        }

        .dots{
          position:absolute; left:56px; bottom:20px; z-index:3;
          display:flex; gap:8px; align-items:center;
        }
        .dot{
          width:9px; height:9px; border-radius:999px; border:0; padding:0;
          background:rgba(15,23,42,.25); cursor:pointer;
          transition:width .3s ease, background .3s ease;
        }
        .dot.on{ width:26px; background:#0f172a; }

        @media (max-width:900px){
          .hero{ min-height:420px; }
          .hero-copy{ padding:32px 26px 56px; max-width:none; }
          .scrim{
            background:linear-gradient(178deg,
              rgba(255,255,255,.93) 0%,
              rgba(255,255,255,.82) 45%,
              rgba(255,255,255,.35) 78%,
              rgba(255,255,255,0) 100%);
          }
          .layer{ background-position:center bottom !important; }
          .dots{ left:26px; }
          .hero-perks{ gap:18px; }
        }
        @media (prefers-reduced-motion:reduce){
          .layer{ transition:none; }
          .fade-in,.fade-in-late{ animation:none; }
        }
      `}</style>

      {SLIDES.map((s, i) => (
        <div
          key={s.id}
          className={`layer ${i === index ? "on" : ""}`}
          style={{ backgroundImage: `url(${s.image})`, backgroundPosition: s.pos }}
          aria-hidden="true"
        />
      ))}

      <div className="scrim" />

      <div className={`hero-copy tone-${slide.tone}`} key={slide.id}>
        {slide.eyebrow && <p className="hero-eyebrow fade-in">{slide.eyebrow}</p>}

        <h1 className="hero-title fade-in">
          {slide.title.map((line, i) => (
            <span key={i} style={{ display: "block" }}>
              {i === slide.accentLine ? <span className="accent">{line}</span> : line}
            </span>
          ))}
        </h1>

        <p className="hero-text fade-in-late">{slide.text}</p>

        <div className="hero-actions fade-in-late">
          <button className="btn btn-primary" onClick={() => history.push(slide.cta.to)}>{slide.cta.label}</button>
          <button className="btn btn-ghost" onClick={() => history.push(slide.ghost.to)}>
            <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
            {slide.ghost.label}
          </button>
        </div>

        <div className="hero-perks">
          <div className="perk">
            <svg viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2" aria-hidden="true">
              <path d="M3 7h11v10H3zM14 10h4l3 3v4h-7z" />
              <circle cx="7" cy="18" r="1.6" /><circle cx="17.5" cy="18" r="1.6" />
            </svg>
            <div><b>Free Shipping</b><span>On orders over $100</span></div>
          </div>
          <div className="perk">
            <svg viewBox="0 0 24 24" fill="none" stroke="#ec4899" strokeWidth="2" aria-hidden="true">
              <path d="M20 11a8 8 0 1 0-2.3 5.7" /><path d="M20 5v6h-6" />
            </svg>
            <div><b>Easy Returns</b><span>Within 5 days</span></div>
          </div>
          <div className="perk">
            <svg viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2" aria-hidden="true">
              <path d="M12 3l7 3v6c0 4.4-3 7.6-7 9-4-1.4-7-4.6-7-9V6z" />
            </svg>
            <div><b>Secure Payment</b><span>100% protected</span></div>
          </div>
        </div>
      </div>

      <div className="dots">
        {SLIDES.map((s, i) => (
          <button
            key={s.id}
            className={`dot ${i === index ? "on" : ""}`}
            onClick={() => go(i)}
            aria-label={`${i + 1}-slayd`}
            aria-current={i === index}
          />
        ))}
      </div>
    </section>
  );
}
