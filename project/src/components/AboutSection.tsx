import { Cpu, Image, ScanFace } from 'lucide-react';
import { Reveal } from './Reveal';

const PILLARS = [
  { icon: Image, title: 'Image Processing', desc: 'Preprocessing and face detection with OpenCV.' },
  { icon: ScanFace, title: 'Landmark Detection', desc: 'Facial landmark mapping via MediaPipe.' },
  { icon: Cpu, title: 'Machine Learning', desc: 'Shape classification trained with scikit-learn.' },
];

export function AboutSection() {
  return (
    <section id="about" className="relative scroll-mt-20 py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="glass-strong relative overflow-hidden rounded-3xl p-8 shadow-card lg:p-12">
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-accent-600/20 blur-[100px]" />
          <div className="relative grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="section-eyebrow">About the Project</span>
              <h2 className="mt-4 font-display text-3xl font-700 tracking-tight text-white sm:text-4xl">
                Built with Computer Vision &amp; Machine Learning
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                FaceShape AI combines image processing, facial landmark detection and machine
                learning to estimate facial shape from an uploaded image. The current interface
                is a front-end demo — the ML model will be trained and connected separately.
              </p>
              <p className="mt-3 text-sm text-slate-400">
                This is an educational project. Predictions are not medical or scientific advice.
              </p>
            </div>

            <div className="space-y-4">
              {PILLARS.map((p, i) => (
                <Reveal key={p.title} delay={i * 100}>
                  <div className="flex items-start gap-4 rounded-2xl glass p-5">
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-accent-500/30 to-cyan-500/20 ring-1 ring-white/10">
                      <p.icon className="h-5 w-5 text-accent-200" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-600 text-white">{p.title}</h3>
                      <p className="mt-1 text-sm text-slate-400">{p.desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
