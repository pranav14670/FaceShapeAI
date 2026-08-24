import { useCallback, useEffect, useRef, useState } from 'react';
import { Camera, CameraOff, Loader2, RefreshCw, ScanFace, X } from 'lucide-react';

interface CameraCaptureProps {
  onCapture: (dataUrl: string) => void;
  capturedImage: string | null;
  onRetake: () => void;
  onClearError: () => void;
}

type CameraStatus = 'idle' | 'starting' | 'live' | 'denied' | 'error' | 'unsupported';

export function CameraCapture({
  onCapture,
  capturedImage,
  onRetake,
  onClearError,
}: CameraCaptureProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [status, setStatus] = useState<CameraStatus>('idle');
  const [errorMsg, setErrorMsg] = useState<string>('');

  const stopStream = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
  }, []);

  const startCamera = useCallback(async () => {
    onClearError();
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      setStatus('unsupported');
      setErrorMsg('Your browser does not support camera access.');
      return;
    }
    setStatus('starting');
    setErrorMsg('');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play().catch(() => {});
      }
      setStatus('live');
    } catch (err) {
      const name = err instanceof DOMException ? err.name : '';
      if (name === 'NotAllowedError' || name === 'SecurityError') {
        setStatus('denied');
        setErrorMsg(
          'Camera permission was denied. Please allow camera access in your browser settings, or use the Upload Image option instead.',
        );
      } else if (name === 'NotFoundError' || name === 'OverconstrainedError') {
        setStatus('error');
        setErrorMsg('No camera was found on this device. Try uploading an image instead.');
      } else {
        setStatus('error');
        setErrorMsg('Could not start the camera. Please try again or upload an image.');
      }
    }
  }, [onClearError]);

  const cancelCamera = useCallback(() => {
    stopStream();
    setStatus('idle');
    setErrorMsg('');
  }, [stopStream]);

  const capture = useCallback(() => {
    const video = videoRef.current;
    if (!video || !video.videoWidth) return;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    // Mirror to match the live preview (selfie view)
    ctx.translate(canvas.width, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL('image/jpeg', 0.92);
    onCapture(dataUrl);
    stopStream();
  }, [onCapture, stopStream]);

  const retake = useCallback(() => {
    onRetake();
    startCamera();
  }, [onRetake, startCamera]);

  // Cleanup on unmount
  useEffect(() => stopStream, [stopStream]);

  // --- Captured preview state ---
  if (capturedImage) {
    return (
      <div className="relative overflow-hidden rounded-2xl glass-strong p-3 shadow-card animate-scale-in">
        <div className="relative overflow-hidden rounded-xl">
          <img
            src={capturedImage}
            alt="Captured face preview"
            className="max-h-[320px] w-full object-contain bg-black/30"
          />
        </div>
        <div className="mt-3 flex items-center justify-between gap-2">
          <p className="truncate text-sm text-slate-400">Captured photo</p>
          <button
            onClick={retake}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium text-slate-300 hover:bg-white/5 hover:text-white"
          >
            <RefreshCw className="h-4 w-4" />
            Retake
          </button>
        </div>
      </div>
    );
  }

  // --- Idle: show start button ---
  if (status === 'idle') {
    return (
      <div className="flex min-h-[280px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-white/15 glass p-8 text-center transition-all duration-300 hover:border-accent-400/60 hover:bg-white/[0.06]">
        <div className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-accent-500/30 to-cyan-500/20 ring-1 ring-white/10">
          <Camera className="h-8 w-8 text-accent-300" />
        </div>
        <p className="mt-4 text-base font-600 text-white">Use your camera</p>
        <p className="mt-1 text-sm text-slate-400">Take a live photo with your webcam</p>
        <button onClick={startCamera} className="btn-ghost mt-5 py-2 text-sm">
          <Camera className="h-4 w-4" />
          Start Camera
        </button>
      </div>
    );
  }

  // --- Denied / unsupported / error states ---
  if (status === 'denied' || status === 'unsupported' || status === 'error') {
    return (
      <div className="flex min-h-[280px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-red-500/30 bg-red-500/[0.04] p-8 text-center">
        <div className="grid h-14 w-14 place-items-center rounded-2xl bg-red-500/15 ring-1 ring-red-500/20">
          <CameraOff className="h-7 w-7 text-red-300" />
        </div>
        <p className="mt-4 max-w-sm text-sm leading-relaxed text-red-200">{errorMsg}</p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          <button onClick={startCamera} className="btn-ghost py-2 text-sm">
            <RefreshCw className="h-4 w-4" />
            Try Again
          </button>
          <button onClick={cancelCamera} className="btn-ghost py-2 text-sm">
            <X className="h-4 w-4" />
            Cancel
          </button>
        </div>
      </div>
    );
  }

  // --- Starting / live camera view ---
  return (
    <div className="relative overflow-hidden rounded-2xl glass-strong p-3 shadow-card animate-scale-in">
      <div className="relative overflow-hidden rounded-xl bg-black">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="h-full max-h-[320px] w-full object-cover [transform:scaleX(-1)]"
        />
        {/* Face guide overlay */}
        <div className="pointer-events-none absolute inset-0 grid place-items-center">
          <div className="h-48 w-36 rounded-[50%] border-2 border-dashed border-white/30 sm:h-56 sm:w-44" />
        </div>
        {status === 'starting' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50">
            <Loader2 className="h-8 w-8 animate-spin text-accent-300" />
            <p className="mt-2 text-sm text-accent-200">Starting camera…</p>
          </div>
        )}
        <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-black/50 px-2.5 py-1 text-xs font-500 text-white backdrop-blur-sm">
          <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" />
          Live
        </div>
        <button
          onClick={cancelCamera}
          aria-label="Close camera"
          className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-black/50 text-white backdrop-blur-sm transition hover:bg-black/70"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
      <div className="mt-3 flex items-center justify-between gap-2">
        <p className="text-sm text-slate-400">
          {status === 'starting' ? 'Requesting permission…' : 'Center your face, then capture'}
        </p>
        <button
          onClick={capture}
          disabled={status !== 'live'}
          className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-accent-600 to-accent-500 px-4 py-2 text-sm font-600 text-white shadow-glow-sm transition hover:from-accent-500 hover:to-cyan-500 disabled:opacity-50"
        >
          <ScanFace className="h-4 w-4" />
          Capture Photo
        </button>
      </div>
    </div>
  );
}
