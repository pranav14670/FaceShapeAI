import { Glasses, Scissors, Shirt } from 'lucide-react';
import type { FaceShape } from '@/types/faceAnalysis';
import { FACE_SHAPES } from '@/data/faceShapes';

interface RecommendationsSectionProps {
  shape: FaceShape;
}

export function RecommendationsSection({ shape }: RecommendationsSectionProps) {
  const info = FACE_SHAPES[shape];

  const cards = [
    {
      icon: Glasses,
      title: 'Suitable Glasses',
      text: info.recommendations.glasses,
    },
    {
      icon: Scissors,
      title: 'Hairstyle Suggestions',
      text: info.recommendations.hairstyle,
    },
    {
      icon: Shirt,
      title: 'General Style Suggestions',
      text: info.recommendations.style,
    },
  ];

  return (
    <section className="py-12 lg:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <span className="section-eyebrow">Style Tips</span>
          <h2 className="mt-4 font-display text-3xl font-700 tracking-tight text-white">
            Recommendations for <span className="gradient-text">{shape}</span> Face
          </h2>
          <p className="mt-3 text-sm text-slate-400">
            General style suggestions — not medical or scientific advice.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {cards.map(({ icon: Icon, title, text }, i) => (
            <div
              key={title}
              className="group glass rounded-2xl p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.07] animate-fade-up"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-accent-500/30 to-cyan-500/20 ring-1 ring-white/10 transition-transform group-hover:scale-110">
                <Icon className="h-6 w-6 text-accent-200" />
              </div>
              <h3 className="mt-4 font-display text-lg font-600 text-white">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
