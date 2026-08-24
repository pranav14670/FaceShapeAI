import { Reveal } from './Reveal';

const TECH = [
  { name: 'Python', desc: 'Core language for the ML backend and model serving.' },
  { name: 'OpenCV', desc: 'Image processing and face detection pipeline.' },
  { name: 'MediaPipe', desc: 'Real-time facial landmark extraction.' },
  { name: 'Scikit-learn', desc: 'Training and evaluating the shape classifier.' },
  { name: 'Machine Learning', desc: 'Classification model powering the prediction.' },
];

export function TechnologySection() {
  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <span className="section-eyebrow">Stack</span>
          <h2 className="mt-4 font-display text-3xl font-700 tracking-tight text-white sm:text-4xl">
            Technology Behind It
          </h2>
          <p className="mt-3 max-w-2xl mx-auto text-slate-400">
            These technologies will power the final backend and model once connected.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TECH.map((t, i) => (
            <Reveal key={t.name} delay={i * 80}>
              <div className="group h-full glass rounded-2xl p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.07]">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-lg bg-gradient-to-br from-accent-500/30 to-cyan-500/20 font-display text-sm font-700 text-accent-200 ring-1 ring-white/10">
                    {t.name[0]}
                  </span>
                  <h3 className="font-display text-lg font-600 text-white">{t.name}</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{t.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
