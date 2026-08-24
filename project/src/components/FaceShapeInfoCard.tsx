import { Sparkles } from 'lucide-react';
import type { FaceShape } from '@/types/faceAnalysis';
import { FACE_SHAPES } from '@/data/faceShapes';

interface FaceShapeInfoCardProps {
  shape: FaceShape;
}

export function FaceShapeInfoCard({ shape }: FaceShapeInfoCardProps) {
  const info = FACE_SHAPES[shape];

  return (
    <section className="py-12 lg:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="glass-strong rounded-2xl p-7 shadow-card animate-fade-up">
          <div className="flex items-center gap-2.5">
            <Sparkles className="h-5 w-5 text-accent-300" />
            <h2 className="font-display text-2xl font-700 text-white">About Your Face Shape</h2>
          </div>
          <p className="mt-1 text-sm text-accent-300">{info.shape} · {info.title}</p>
          <p className="mt-4 text-base leading-relaxed text-slate-300">{info.description}</p>

          <div className="mt-6 flex flex-wrap gap-2">
            {info.traits.map((t) => (
              <span
                key={t}
                className="rounded-full glass px-3 py-1.5 text-sm text-slate-200"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
