import { useCallback, useRef, useState } from 'react';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { UploadSection } from '@/components/UploadSection';
import { ResultSection } from '@/components/ResultSection';
import { FaceShapeInfoCard } from '@/components/FaceShapeInfoCard';
import { RecommendationsSection } from '@/components/RecommendationsSection';
import { HowItWorksSection } from '@/components/HowItWorksSection';
import { TechnologySection } from '@/components/TechnologySection';
import { AboutSection } from '@/components/AboutSection';
import { Footer } from '@/components/Footer';
import { analyzeFace } from '@/services/faceAnalysis';
import type { FaceAnalysisResult } from '@/types/faceAnalysis';

type Status = 'idle' | 'analyzing' | 'done' | 'error';

export default function App() {
  const [image, setImage] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>('idle');
  const [result, setResult] = useState<FaceAnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const scrollToAnalyze = useCallback(() => {
    document.querySelector('#analyze')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleAnalyze = useCallback(async () => {
    if (!image || status === 'analyzing') return;
    setStatus('analyzing');
    setError(null);
    try {
      const res = await analyzeFace(image);
      setResult(res);
      setStatus('done');
      // Smooth-scroll to results after render
      requestAnimationFrame(() => {
        resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
      setStatus('error');
      setError('Something went wrong during analysis. Please try again.');
    }
  }, [image, status]);

  const handleImageChange = useCallback((dataUrl: string | null) => {
    setImage(dataUrl);
    setResult(null);
    setError(null);
    setStatus('idle');
  }, []);

  return (
    <div className="min-h-screen">
      <Header onAnalyzeClick={scrollToAnalyze} />

      <main>
        <Hero onAnalyzeClick={scrollToAnalyze} />

        <UploadSection
          image={image}
          onImageChange={handleImageChange}
          onAnalyze={handleAnalyze}
          status={status}
          error={error}
        />

        {status === 'done' && result && (
          <div ref={resultRef} className="scroll-mt-20">
            <ResultSection result={result} />
            <FaceShapeInfoCard shape={result.face_shape} />
            <RecommendationsSection shape={result.face_shape} />
          </div>
        )}

        <HowItWorksSection />
        <TechnologySection />
        <AboutSection />
      </main>

      <Footer />
    </div>
  );
}
