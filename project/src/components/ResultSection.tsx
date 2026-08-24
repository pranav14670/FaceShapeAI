import { CheckCircle2, Ruler, Activity } from 'lucide-react';
import type { FaceAnalysisResult } from '@/types/faceAnalysis';
import { FACE_SHAPES } from '@/data/faceShapes';

interface ResultSectionProps {
  result: FaceAnalysisResult;
}

const MEASUREMENT_LABELS: { key: keyof FaceAnalysisResult['measurements']; label: string }[] = [
  { key: 'face_length', label: 'Face Length' },
  { key: 'face_width', label: 'Face Width' },
  { key: 'forehead_width', label: 'Forehead Width' },
  { key: 'cheekbone_width', label: 'Cheekbone Width' },
  { key: 'jaw_width', label: 'Jaw Width' },
];

export function ResultSection({ result }: ResultSectionProps) {
  const info = FACE_SHAPES[result.face_shape];
  const maxM = Math.max(...Object.values(result.measurements));

  return (
    <section className="py-12 lg:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-center gap-2.5 animate-fade-up">
          <CheckCircle2 className="h-6 w-6 text-emerald-400" />
          <h2 className="font-display text-2xl font-700 text-white sm:text-3xl">Analysis Complete</h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
          {/* Confidence + shape */}
          <div className="glass-strong rounded-2xl p-6 shadow-card animate-scale-in">
            <p className="text-sm font-medium uppercase tracking-wider text-slate-400">
              Predicted Face Shape
            </p>
            <p className="mt-1 font-display text-4xl font-800 tracking-tight text-white">
              {result.face_shape.toUpperCase()}
            </p>
            <p className="mt-1 text-sm text-accent-300">{info.title}</p>

            <div className="mt-6 flex items-center gap-5">
              <ConfidenceRing value={result.confidence} />
              <div>
                <p className="text-sm font-medium text-slate-400">Confidence</p>
                <p className="font-display text-3xl font-700 text-white">
                  {result.confidence.toFixed(1)}%
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Model certainty for this prediction
                </p>
              </div>
            </div>
          </div>

          {/* Landmark diagram */}
          <div className="glass-strong rounded-2xl p-6 shadow-card animate-scale-in">
            <div className="mb-4 flex items-center gap-2">
              <Activity className="h-4 w-4 text-cyan-400" />
              <h3 className="text-sm font-600 uppercase tracking-wider text-slate-300">
                Detected Facial Landmarks
              </h3>
            </div>
            <LandmarkDiagram m={result.measurements} />
            <p className="mt-3 text-center text-xs text-slate-500">
              Visualization of detected measurement lines (mock data)
            </p>
          </div>
        </div>

        {/* Measurement cards */}
        <div className="mt-6">
          <div className="mb-4 flex items-center gap-2">
            <Ruler className="h-4 w-4 text-accent-300" />
            <h3 className="text-sm font-600 uppercase tracking-wider text-slate-300">
              Facial Measurements
            </h3>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {MEASUREMENT_LABELS.map(({ key, label }, i) => (
              <div
                key={key}
                className="glass rounded-2xl p-4 animate-fade-up"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                  {label}
                </p>
                <p className="mt-1.5 font-display text-2xl font-700 text-white">
                  {result.measurements[key]}
                  <span className="ml-1 text-sm font-500 text-slate-500">px</span>
                </p>
                <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/5">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-accent-500 to-cyan-400"
                    style={{ width: `${(result.measurements[key] / maxM) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ConfidenceRing({ value }: { value: number }) {
  const radius = 46;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;
  return (
    <div className="relative h-28 w-28 shrink-0">
      <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="7"
        />
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke="url(#ringGrad)"
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 1s ease-out' }}
        />
        <defs>
          <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#818cf8" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <span className="font-display text-lg font-700 text-white">{value.toFixed(0)}%</span>
      </div>
    </div>
  );
}

function LandmarkDiagram({ m }: { m: FaceAnalysisResult['measurements'] }) {
  // Scale measurements into a 300x300 viewBox
  const scale = 300 / Math.max(m.face_length, m.face_width, 200);
  const w = m.face_width * scale;
  const h = m.face_length * scale;
  const fw = m.forehead_width * scale;
  const cw = m.cheekbone_width * scale;
  const jw = m.jaw_width * scale;
  const cx = 150;
  const top = 150 - h / 2;
  const bottom = 150 + h / 2;

  return (
    <svg viewBox="0 0 300 300" className="mx-auto h-56 w-56" role="img" aria-label="Facial landmark diagram">
      <defs>
        <linearGradient id="lmGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#818cf8" />
          <stop offset="100%" stopColor="#22d3ee" />
        </linearGradient>
      </defs>

      {/* face outline (tapered) */}
      <path
        d={`M ${cx - fw / 2} ${top + 20}
            Q ${cx} ${top} ${cx + fw / 2} ${top + 20}
            L ${cx + cw / 2} ${150}
            Q ${cx + jw / 2} ${bottom - 10} ${cx} ${bottom}
            Q ${cx - jw / 2} ${bottom - 10} ${cx - cw / 2} ${150}
            Z`}
        fill="rgba(99,102,241,0.06)"
        stroke="url(#lmGrad)"
        strokeWidth="2"
      />

      {/* measurement lines */}
      <g stroke="#22d3ee" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.7">
        <line x1={cx - w / 2} y1={150} x2={cx + w / 2} y2={150} />
        <line x1={cx} y1={top} x2={cx} y2={bottom} />
        <line x1={cx - fw / 2} y1={top + 20} x2={cx + fw / 2} y2={top + 20} />
        <line x1={cx - cw / 2} y1={150} x2={cx + cw / 2} y2={150} />
        <line x1={cx - jw / 2} y1={bottom - 10} x2={cx + jw / 2} y2={bottom - 10} />
      </g>

      {/* landmark points */}
      {[
        [cx - fw / 2, top + 20],
        [cx + fw / 2, top + 20],
        [cx - cw / 2, 150],
        [cx + cw / 2, 150],
        [cx - jw / 2, bottom - 10],
        [cx + jw / 2, bottom - 10],
        [cx, top],
        [cx, bottom],
        [cx - 18, 130],
        [cx + 18, 130],
        [cx, 165],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3" fill="#a5b4fc" />
      ))}
    </svg>
  );
}
