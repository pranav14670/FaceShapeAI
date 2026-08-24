/**
 * Central API configuration.
 *
 * The backend URL lives here so it can be changed in one place when the
 * Python Flask/FastAPI ML service is connected. Do NOT hardcode this URL
 * anywhere else in the UI.
 */
export const API_CONFIG = {
  // Placeholder — replace with the real ML backend URL when available.
  BASE_URL: 'http://localhost:8000',
  ENDPOINTS: {
    ANALYZE: '/api/analyze',
  },
  // Network timeout for analysis requests, in milliseconds.
  TIMEOUT_MS: 30_000,
} as const;
