import { API_CONFIG } from '@/config/api';
import type { FaceAnalysisResult, FaceShape } from '@/types/faceAnalysis';

/**
 * Face analysis service.
 *
 * Today this returns mock data so the UI can be demonstrated end-to-end.
 * It is structured so that, once the Python Flask/FastAPI ML backend is
 * ready, only the body of `analyzeFace` needs to change — no UI code.
 *
 * The expected backend response shape:
 * {
 *   "face_shape": "Oval",
 *   "confidence": 91.4,
 *   "measurements": {
 *     "face_length": 182,
 *     "face_width": 158,
 *     "forehead_width": 147,
 *     "cheekbone_width": 168,
 *     "jaw_width": 151
 *   }
 * }
 */

const MOCK_SHAPES: FaceShape[] = ['Oval', 'Round', 'Square', 'Heart', 'Diamond'];

function buildMockResult(): FaceAnalysisResult {
  // Deterministic-ish demo: pick Oval most often (the most common shape),
  // with small random variation so repeated demos feel alive.
  const shape = MOCK_SHAPES[Math.floor(Math.random() * MOCK_SHAPES.length)];
  const confidence = Math.round((88 + Math.random() * 10) * 10) / 10;

  return {
    face_shape: shape,
    confidence,
    measurements: {
      face_length: 170 + Math.floor(Math.random() * 24),
      face_width: 145 + Math.floor(Math.random() * 22),
      forehead_width: 135 + Math.floor(Math.random() * 22),
      cheekbone_width: 155 + Math.floor(Math.random() * 22),
      jaw_width: 140 + Math.floor(Math.random() * 22),
    },
  };
}

export interface AnalyzeFaceOptions {
  /** Signal to abort the request (e.g. user cancelled). */
  signal?: AbortSignal;
}

/**
 * Analyze a face image.
 *
 * @param image - the uploaded image (File or data URL string).
 * @returns the analysis result matching the future API contract.
 *
 * NOTE: This currently returns mock data and intentionally does NOT perform
 * any real prediction. Swap the mock branch for the `fetch` call once the
 * ML backend is available.
 */
export async function analyzeFace(
  image: File | string,
  options: AnalyzeFaceOptions = {},
): Promise<FaceAnalysisResult> {
  // Simulate processing time so loading states are visible in the demo.
  await new Promise<void>((resolve, reject) => {
    const timer = setTimeout(resolve, 2200);
    if (options.signal) {
      options.signal.addEventListener('abort', () => {
        clearTimeout(timer);
        reject(new DOMException('Aborted', 'AbortError'));
      });
    }
  });

  // --- Future backend integration (leave commented until ML API is ready) ---
  // const formData = new FormData();
  // formData.append('image', image instanceof File ? image : dataURLToFile(image));
  // const res = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.ANALYZE}`, {
  //   method: 'POST',
  //   body: formData,
  //   signal: options.signal,
  // });
  // if (!res.ok) throw new Error(`Analysis failed (${res.status})`);
  // return (await res.json()) as FaceAnalysisResult;

  void image; // image is intentionally unused in the mock path.
  void API_CONFIG; // referenced to keep the import meaningful for the future call.
  return buildMockResult();
}
