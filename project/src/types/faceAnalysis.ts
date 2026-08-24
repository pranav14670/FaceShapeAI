export type FaceShape = 'Oval' | 'Round' | 'Square' | 'Heart' | 'Diamond';

export interface FaceMeasurements {
  face_length: number;
  face_width: number;
  forehead_width: number;
  cheekbone_width: number;
  jaw_width: number;
}

export interface FaceAnalysisResult {
  face_shape: FaceShape;
  confidence: number;
  measurements: FaceMeasurements;
}

export interface FaceShapeInfo {
  shape: FaceShape;
  title: string;
  description: string;
  traits: string[];
  recommendations: {
    glasses: string;
    hairstyle: string;
    style: string;
  };
}
