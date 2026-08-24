import { ScanFace } from 'lucide-react';

interface LogoProps {
  className?: string;
  showWordmark?: boolean;
}

export function Logo({ className = '', showWordmark = true }: LogoProps) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <div className="relative grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-accent-500 to-cyan-500 shadow-glow-sm">
        <ScanFace className="h-5 w-5 text-white" strokeWidth={2.2} />
        <span className="absolute inset-0 rounded-xl ring-1 ring-white/20" />
      </div>
      {showWordmark && (
        <span className="font-display text-lg font-700 tracking-tight text-white">
          FaceShape<span className="gradient-text"> AI</span>
        </span>
      )}
    </div>
  );
}
