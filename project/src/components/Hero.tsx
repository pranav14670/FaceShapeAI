import { ScanFace, Play, ArrowRight } from 'lucide-react';

interface HeroProps {
  onAnalyzeClick: () => void;
}

export function Hero({ onAnalyzeClick }: HeroProps) {
  const scrollTo = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" className="relative overflow-hidden pt-28 pb-16 sm:pt-32 lg:pt-40 lg:pb-24">
      {/* ambient glow */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[480px] w-[680px] -translate-x-1/2 rounded-full bg-accent-600/20 blur-[120px]" />
        <div className="absolute right-0 top-40 h-72 w-72 rounded-full bg-cyan-500/10 blur-[100px]" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-8">
        <div className="animate-fade-up">
          <span className="section-eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
            AI-Powered Facial Analysis
          </span>

          <h1 className="mt-5 font-display text-4xl font-800 leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Understand Your <span className="gradient-text">Face Shape</span> with AI
          </h1>

          <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-300">
            Upload a clear face image and get an AI-powered facial shape analysis in seconds.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button onClick={onAnalyzeClick} className="btn-primary">
              <ScanFace className="h-5 w-5" />
              Analyze My Face
            </button>
            <button onClick={() => scrollTo('#how-it-works')} className="btn-ghost">
              <Play className="h-4 w-4" />
              How It Works
            </button>
          </div>

          <div className="mt-10 flex items-center gap-6 text-sm text-slate-400">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              No signup needed
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-accent-400" />
              Runs in your browser
            </div>
          </div>
        </div>

        {/* Abstract AI face-scan illustration */}
        <div className="relative animate-scale-in">
          <FaceScanIllustration />
        </div>
      </div>
    </section>
  );
}

function FaceScanIllustration() {
  return (
    <div className="relative mx-auto aspect-square max-w-md">
      <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-accent-600/20 to-cyan-500/10 blur-2xl" />
      <div className="glass-strong relative h-full rounded-[2rem] p-6 shadow-card">
        <svg viewBox="0 0 400 400" className="h-full w-full" role="img" aria-label="AI face scan illustration">
          <defs>
            <linearGradient id="faceGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#818cf8" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.7" />
            </linearGradient>
            <linearGradient id="scanGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#22d3ee" stopOpacity="0" />
              <stop offset="50%" stopColor="#22d3ee" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="glow" cx="50%" cy="45%" r="50%">
              <stop offset="0%" stopColor="#6366f1" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
            </radialGradient>
          </defs>

          <circle cx="200" cy="180" r="160" fill="url(#glow)" />

          {/* Stylized face outline */}
          <path
            d="M200 70 C250 70 285 110 285 170 C285 230 255 300 200 310 C145 300 115 230 115 170 C115 110 150 70 200 70 Z"
            fill="none"
            stroke="url(#faceGrad)"
            strokeWidth="2.5"
            opacity="0.85"
          />

          {/* Landmark dots */}
          {[
            [165, 155],
            [235, 155],
            [200, 190],
            [170, 230],
            [230, 230],
            [200, 260],
            [140, 170],
            [260, 170],
            [200, 120],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="3.5" fill="#a5b4fc">
              <animate
                attributeName="opacity"
                values="0.4;1;0.4"
                dur="2.5s"
                begin={`${i * 0.2}s`}
                repeatCount="indefinite"
              />
            </circle>
          ))}

          {/* Measurement lines */}
          <g stroke="#22d3ee" strokeWidth="1.5" opacity="0.5" strokeDasharray="4 4">
            <line x1="140" y1="170" x2="260" y2="170" />
            <line x1="200" y1="120" x2="200" y2="260" />
            <line x1="170" y1="230" x2="230" y2="230" />
          </g>

          {/* Scan line */}
          <rect x="110" y="60" width="180" height="6" fill="url(#scanGrad)" rx="3">
            <animate attributeName="y" values="60;300;60" dur="4s" repeatCount="indefinite" />
          </rect>

          {/* Corner brackets */}
          {[
            [90, 60, 1, 1],
            [310, 60, -1, 1],
            [90, 320, 1, -1],
            [310, 320, -1, -1],
          ].map(([x, y, dx, dy], i) => (
            <path
              key={i}
              d={`M ${x} ${y + 18 * dy} L ${x} ${y} L ${x + 18 * dx} ${y}`}
              fill="none"
              stroke="#818cf8"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          ))}
        </svg>

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full glass px-3 py-1.5 text-xs font-medium text-accent-200">
          <span className="inline-flex items-center gap-1.5">
            <ArrowRight className="h-3 w-3 animate-pulse" />
            Scanning landmarks…
          </span>
        </div>
      </div>
    </div>
  );
}
