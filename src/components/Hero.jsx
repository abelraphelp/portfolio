import { useEffect, useRef, useState } from 'react';
import Hls from 'hls.js';
import { ArrowRight, Menu, X } from 'lucide-react';

const VIDEO_SRC =
  'https://stream.mux.com/tLkHO1qZoaaQOUeVWo8hEBeGQfySP02EPS02BmnNFyXys.m3u8';

const NAV_LINKS = [
  { label: 'PROJECTS', href: '#projects' },
  { label: 'ABOUT', href: '#about' },
  { label: 'RESUME', href: '#resume' },
];

/* ---------------------------------------------------------------- */
/* Full-screen HLS background video                                 */
/* ---------------------------------------------------------------- */
function BackgroundVideo() {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let hls;
    // Safari / iOS can play HLS natively.
    if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = VIDEO_SRC;
    } else if (Hls.isSupported()) {
      // enableWorker: false keeps hls.js stable inside sandboxed environments.
      hls = new Hls({ enableWorker: false });
      hls.loadSource(VIDEO_SRC);
      hls.attachMedia(video);
    }

    return () => {
      if (hls) hls.destroy();
    };
  }, []);

  return (
    <video
      ref={videoRef}
      autoPlay
      muted
      loop
      playsInline
      className="absolute inset-0 z-0 h-full w-full object-cover opacity-60"
    />
  );
}

/* ---------------------------------------------------------------- */
/* Center-top cyan/green glow                                       */
/* ---------------------------------------------------------------- */
function CenterGlow() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 900 460"
      className="pointer-events-none absolute left-1/2 top-0 z-10 w-[1100px] max-w-none -translate-x-1/2 -translate-y-[20%] opacity-70"
    >
      <defs>
        <filter id="glow-blur" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="25" />
        </filter>
      </defs>
      <ellipse cx="450" cy="200" rx="390" ry="90" fill="#0f8f74" filter="url(#glow-blur)" />
      <ellipse cx="450" cy="200" rx="240" ry="60" fill="#14b8a6" opacity="0.6" filter="url(#glow-blur)" />
    </svg>
  );
}

/* ---------------------------------------------------------------- */
/* Three thin vertical grid lines (desktop only)                    */
/* ---------------------------------------------------------------- */
function GridLines() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 hidden md:block">
      <div className="absolute inset-y-0 left-1/4 w-px bg-white/10" />
      <div className="absolute inset-y-0 left-1/2 w-px bg-white/10" />
      <div className="absolute inset-y-0 left-3/4 w-px bg-white/10" />
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* Liquid glass card                                                */
/* ---------------------------------------------------------------- */
function GlassCard() {
  return (
    <div className="liquid-glass flex h-[200px] w-[200px] -translate-y-[50px] flex-col justify-between p-5">
      <span className="font-jakarta text-[14px] tracking-wide text-white/70">[ 2025 – Ongoing ]</span>
      <div>
        <h3 className="text-[18px] leading-snug text-white">
          Master of{' '}
          <span className="font-serif text-[22px] italic">Industrial</span> AI
        </h3>
        <p className="mt-1.5 text-[11px] leading-relaxed text-white/50">
          Hochschule Albstadt-Sigmaringen
        </p>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* Navigation                                                       */
/* ---------------------------------------------------------------- */
function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 md:px-10">
        <a href="#" className="text-sm font-bold uppercase tracking-[0.28em] text-white">
          Abel Raphel
        </a>

        {/* Desktop menu */}
        <ul className="hidden items-center gap-9 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-base text-white/85 transition-colors duration-200 hover:text-accent"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label="Open menu"
          onClick={() => setOpen(true)}
          className="text-white md:hidden"
        >
          <Menu size={26} />
        </button>
      </nav>

      {/* Mobile full-screen overlay */}
      {open && (
        <div className="fixed inset-0 z-40 flex flex-col bg-ink md:hidden">
          <div className="flex items-center justify-between px-6 py-6">
            <span className="text-sm font-bold uppercase tracking-[0.28em] text-white">
              Abel Raphel
            </span>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="text-white"
            >
              <X size={26} />
            </button>
          </div>
          <ul className="flex flex-1 flex-col items-center justify-center gap-8">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-2xl font-semibold tracking-wide text-white transition-colors hover:text-accent"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}

/* ---------------------------------------------------------------- */
/* Hero                                                             */
/* ---------------------------------------------------------------- */
export default function Hero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-ink">
      <BackgroundVideo />

      {/* Readability overlays */}
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-ink via-ink/70 to-transparent" />
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-ink via-ink/20 to-transparent" />

      <CenterGlow />
      <GridLines />
      <Nav />

      {/* Content */}
      <div className="relative z-20 mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 pt-28 pb-16 md:px-10">
        <div className="max-w-2xl">
          <GlassCard />

          <p className="font-jakarta text-[11px] font-bold uppercase tracking-[0.22em] text-accent">
            Industrial AI · Machine Learning
          </p>

          <h1 className="mt-4 text-[40px] font-extrabold uppercase leading-[1.03] tracking-tight text-white sm:text-6xl lg:text-[72px]">
            I turn data into decisions<span className="text-accent">.</span>
          </h1>

          <p className="mt-6 max-w-[512px] text-[14px] leading-relaxed text-white/70">
            M.Sc. Industrial AI candidate and machine-learning engineer. I build
            end-to-end ML systems — from predictive maintenance and human-activity
            recognition to RAG assistants and supply-chain risk detection — with
            rigorous evaluation and clean, shippable code.
          </p>

          <div className="mt-9">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-[13px] font-bold uppercase tracking-wide text-ink transition-transform duration-200 hover:scale-[1.03]"
            >
              View my work
              <ArrowRight size={18} className="transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
