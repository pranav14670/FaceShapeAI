import { Logo } from './Logo';

const TECH_LINKS = ['Python', 'OpenCV', 'MediaPipe', 'Scikit-learn'];

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <Logo />
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-400">
              AI-Based Face Shape Analysis. Upload a photo and get an instant facial shape estimate.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-600 uppercase tracking-wider text-slate-300">Technology</h4>
            <ul className="mt-4 space-y-2">
              {TECH_LINKS.map((t) => (
                <li key={t}>
                  <span className="text-sm text-slate-400 hover:text-white transition-colors">
                    {t}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-600 uppercase tracking-wider text-slate-300">Navigate</h4>
            <ul className="mt-4 space-y-2">
              {[
                { label: 'Home', href: '#home' },
                { label: 'Analyze', href: '#analyze' },
                { label: 'How It Works', href: '#how-it-works' },
                { label: 'About', href: '#about' },
              ].map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-slate-400 hover:text-white transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} FaceShape AI. Educational project.
          </p>
          <p className="text-xs text-slate-600">
            Predictions are general estimates, not medical or scientific advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
