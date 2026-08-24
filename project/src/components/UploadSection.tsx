import { useCallback, useRef, useState, type DragEvent } from 'react';
import {
  UploadCloud,
  ImageIcon,
  X,
  ScanFace,
  Loader2,
  CheckCircle2,
  AlertTriangle,
  Camera,
  RefreshCw,
} from 'lucide-react';
import { CameraCapture } from './CameraCapture';

type InputMode = 'upload' | 'camera';
type Status = 'idle' | 'analyzing' | 'done' | 'error';

interface UploadSectionProps {
  image: string | null;
  onImageChange: (dataUrl: string | null) => void;
  onAnalyze: () => void;
  status: Status;
  error: string | null;
}

const ACCEPTED = ['image/jpeg', 'image/jpg', 'image/png'];
const MAX_SIZE = 10 * 1024 * 1024; // 10 MB

const GUIDELINES = [
  'Face should be clearly visible',
  'Prefer front-facing image',
  'Good lighting recommended',
  'Avoid heavy blur or obstruction',
];

export function UploadSection({
  image,
  onImageChange,
  onAnalyze,
  status,
  error,
}: UploadSectionProps) {
  const [mode, setMode] = useState<InputMode>('upload');
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  const validateAndSet = useCallback(
    (file: File) => {
      setValidationError(null);
      if (!ACCEPTED.includes(file.type)) {
        setValidationError('Please upload a JPG, JPEG or PNG image.');
        return;
      }
      if (file.size > MAX_SIZE) {
        setValidationError('Image is too large. Maximum size is 10 MB.');
        return;
      }
      const reader = new FileReader();
      reader.onload = () => onImageChange(reader.result as string);
      reader.onerror = () =>
        setValidationError('Could not read the image file. Please try another.');
      reader.readAsDataURL(file);
    },
    [onImageChange],
  );

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) validateAndSet(file);
  };

  const handleSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) validateAndSet(file);
    e.target.value = '';
  };

  const removeImage = () => {
    onImageChange(null);
    setValidationError(null);
  };

  const switchMode = (next: InputMode) => {
    if (next === mode) return;
    setMode(next);
    onImageChange(null);
    setValidationError(null);
  };

  const displayError = validationError ?? error;
  const canAnalyze = !!image && status !== 'analyzing';
  const busy = status === 'analyzing';

  return (
    <section id="analyze" className="relative scroll-mt-20 py-16 lg:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <span className="section-eyebrow">
            <ScanFace className="h-3.5 w-3.5" />
            Analyze
          </span>
          <h2 className="mt-4 font-display text-3xl font-700 tracking-tight text-white sm:text-4xl">
            Upload Your Face Image
          </h2>
          <p className="mt-3 text-slate-400">
            Choose how to provide your image — upload a file or use your camera
          </p>
        </div>

        {/* Mode switcher */}
        <div className="mb-6 grid grid-cols-2 gap-3 rounded-2xl glass p-2">
          <ModeButton
            active={mode === 'upload'}
            onClick={() => switchMode('upload')}
            icon={UploadCloud}
            label="Upload Image"
            disabled={busy}
          />
          <ModeButton
            active={mode === 'camera'}
            onClick={() => switchMode('camera')}
            icon={Camera}
            label="Use Camera"
            disabled={busy}
          />
        </div>

        <div className="grid gap-6 md:grid-cols-[1.4fr_1fr]">
          {/* Input / preview area */}
          <div>
            {mode === 'upload' ? (
              <UploadPane
                image={image}
                inputRef={inputRef}
                dragging={dragging}
                setDragging={setDragging}
                onDrop={handleDrop}
                onSelect={handleSelect}
                onRemove={removeImage}
                status={status}
                busy={busy}
              />
            ) : (
              <CameraCapture
                onCapture={(dataUrl) => onImageChange(dataUrl)}
                capturedImage={image}
                onRetake={() => onImageChange(null)}
                onClearError={() => setValidationError(null)}
              />
            )}

            {/* Analyzing overlay for captured/uploaded image in camera mode */}
            {mode === 'camera' && image && busy && (
              <div className="mt-4 flex items-center justify-center gap-2 rounded-xl glass px-4 py-3 text-sm text-accent-200">
                <Loader2 className="h-4 w-4 animate-spin" />
                Analyzing facial features…
              </div>
            )}

            {displayError && (
              <div
                role="alert"
                className="mt-4 flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-3.5 text-sm text-red-200 animate-fade-in"
              >
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-300" />
                <span>{displayError}</span>
              </div>
            )}

            <button
              onClick={onAnalyze}
              disabled={!canAnalyze}
              className="btn-primary mt-4 w-full py-3.5 text-base"
            >
              {busy ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Analyzing…
                </>
              ) : (
                <>
                  <ScanFace className="h-5 w-5" />
                  Analyze Face
                </>
              )}
            </button>
            {!image && (
              <p className="mt-2 text-center text-xs text-slate-500">
                {mode === 'upload'
                  ? 'Select an image to enable analysis'
                  : 'Capture a photo to enable analysis'}
              </p>
            )}
          </div>

          {/* Guidelines */}
          <div className="glass rounded-2xl p-6">
            <h3 className="text-sm font-600 uppercase tracking-wider text-accent-300">
              Image Guidelines
            </h3>
            <ul className="mt-4 space-y-3">
              {GUIDELINES.map((g) => (
                <li key={g} className="flex items-start gap-2.5 text-sm text-slate-300">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  {g}
                </li>
              ))}
            </ul>
            <div className="mt-5 rounded-xl bg-white/[0.03] p-3 text-xs leading-relaxed text-slate-400">
              {mode === 'camera'
                ? 'Your camera feed stays on your device. A photo is captured only when you press Capture.'
                : 'Your image is processed for analysis only. Nothing is stored or shared in this demo.'}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface ModeButtonProps {
  active: boolean;
  onClick: () => void;
  icon: typeof UploadCloud;
  label: string;
  disabled?: boolean;
}

function ModeButton({ active, onClick, icon: Icon, label, disabled }: ModeButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-600 transition-all duration-300 disabled:opacity-50 ${
        active
          ? 'bg-gradient-to-r from-accent-600 to-accent-500 text-white shadow-glow-sm'
          : 'text-slate-300 hover:bg-white/5 hover:text-white'
      }`}
    >
      <Icon className="h-4 w-4" />
      {label}
    </button>
  );
}

interface UploadPaneProps {
  image: string | null;
  inputRef: React.RefObject<HTMLInputElement>;
  dragging: boolean;
  setDragging: (v: boolean) => void;
  onDrop: (e: DragEvent<HTMLDivElement>) => void;
  onSelect: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onRemove: () => void;
  status: Status;
  busy: boolean;
}

function UploadPane({
  image,
  inputRef,
  dragging,
  setDragging,
  onDrop,
  onSelect,
  onRemove,
  status,
  busy,
}: UploadPaneProps) {
  if (!image) {
    return (
      <div
        role="button"
        tabIndex={0}
        aria-label="Upload face image"
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        className={`relative flex min-h-[280px] cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-8 text-center transition-all duration-300 ${
          dragging
            ? 'border-accent-400 bg-accent-500/10 shadow-glow'
            : 'border-white/15 glass hover:border-accent-400/60 hover:bg-white/[0.06]'
        }`}
      >
        <div className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-accent-500/30 to-cyan-500/20 ring-1 ring-white/10">
          <UploadCloud className="h-8 w-8 text-accent-300" />
        </div>
        <p className="mt-4 text-base font-600 text-white">Drag &amp; drop your image here</p>
        <p className="mt-1 text-sm text-slate-400">or click to browse files</p>
        <button
          type="button"
          className="btn-ghost mt-5 py-2 text-sm"
          onClick={(e) => {
            e.stopPropagation();
            inputRef.current?.click();
          }}
        >
          <ImageIcon className="h-4 w-4" />
          Browse Files
        </button>
        <p className="mt-3 text-xs text-slate-500">JPG, JPEG or PNG • Max 10 MB</p>
        <input
          ref={inputRef}
          type="file"
          accept=".jpg,.jpeg,.png,image/jpeg,image/png"
          className="hidden"
          onChange={onSelect}
        />
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-2xl glass-strong p-3 shadow-card animate-scale-in">
      <div className="relative overflow-hidden rounded-xl">
        <img
          src={image}
          alt="Selected face preview"
          className="max-h-[320px] w-full object-contain bg-black/30"
        />
        {busy && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-ink-950/70 backdrop-blur-sm">
            <Loader2 className="h-10 w-10 animate-spin text-accent-300" />
            <p className="mt-3 text-sm font-medium text-accent-200">
              Analyzing facial features…
            </p>
          </div>
        )}
        {status === 'done' && (
          <div className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full bg-emerald-500/90 px-3 py-1 text-xs font-600 text-white shadow">
            <CheckCircle2 className="h-3.5 w-3.5" />
            Analyzed
          </div>
        )}
      </div>
      <div className="mt-3 flex items-center justify-between gap-2">
        <p className="truncate text-sm text-slate-400">Selected image</p>
        <div className="flex items-center gap-1">
          <button
            onClick={() => inputRef.current?.click()}
            disabled={busy}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium text-slate-300 hover:bg-white/5 hover:text-white disabled:opacity-50"
          >
            <RefreshCw className="h-4 w-4" />
            Change
          </button>
          <button
            onClick={onRemove}
            disabled={busy}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium text-slate-300 hover:bg-white/5 hover:text-white disabled:opacity-50"
          >
            <X className="h-4 w-4" />
            Remove
          </button>
        </div>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept=".jpg,.jpeg,.png,image/jpeg,image/png"
        className="hidden"
        onChange={onSelect}
      />
    </div>
  );
}
