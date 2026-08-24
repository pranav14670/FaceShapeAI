import { Upload, ScanFace, Target, BrainCircuit } from 'lucide-react';
import { Reveal } from './Reveal';

const STEPS = [
  { icon: Upload, title: 'Upload Image', desc: 'Select a clear, front-facing photo of your face.' },
  { icon: ScanFace, title: 'Detect Face', desc: 'The system locates the face region in the image.' },
  { icon: Target, title: 'Extract Landmarks', desc: 'Facial landmark points are mapped and measured.' },
  { icon: BrainCircuit, title: 'AI Predicts Shape', desc: 'A machine-learning model classifies the face shape.' },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="relative scroll-mt-20 py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <span className="section-eyebrow">Process</span>
          <h2 className="mt-4 font-display text-3xl font-700 tracking-tight text-white sm:text-4xl">
            How It Works
          </h2>
          <p className="mt-3 text-slate-400">Four steps from photo to prediction.</p>
        </div>

        <div className="relative grid gap-6 md:grid-cols-4">
          {/* connecting line */}
          <div className="pointer-events-none absolute left-0 right-0 top-12 hidden h-px bg-gradient-to-r from-transparent via-accent-500/40 to-transparent md:block" />

          {STEPS.map((step, i) => (
            <Reveal key={step.title} delay={i * 120}>
              <div className="relative flex flex-col items-center text-center">
                <div className="relative grid h-24 w-24 place-items-center rounded-2xl glass-strong shadow-card">
                  <div className="grid h-14 w-14 place-items-center rounded-xl bg-gradient-to-br from-accent-500/30 to-cyan-500/20 ring-1 ring-white/10">
                    <step.icon className="h-7 w-7 text-accent-200" />
                  </div>
                  <span className="absolute -right-2 -top-2 grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-accent-500 to-cyan-500 text-xs font-700 text-white shadow-glow-sm">
                    {i + 1}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-lg font-600 text-white">{step.title}</h3>
                <p className="mt-2 max-w-[15rem] text-sm leading-relaxed text-slate-400">
                  {step.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
