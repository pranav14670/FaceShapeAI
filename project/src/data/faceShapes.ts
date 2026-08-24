import type { FaceShapeInfo } from '@/types/faceAnalysis';

/**
 * Static information for each face shape.
 *
 * Recommendations are general style suggestions only — they are NOT medical,
 * scientific, or professional advice. Keep wording friendly and non-clinical.
 */
export const FACE_SHAPES: Record<FaceShapeInfo['shape'], FaceShapeInfo> = {
  Oval: {
    shape: 'Oval',
    title: 'Balanced & Versatile',
    description:
      'Your face appears slightly longer than it is wide, with a balanced forehead, cheekbones and jawline. The softly rounded jaw gives a naturally harmonious look.',
    traits: ['Balanced proportions', 'Slightly longer than wide', 'Softly curved jawline'],
    recommendations: {
      glasses: 'Most frame styles work well — try walnut, rectangle or aviator shapes.',
      hairstyle: 'Almost anything suits an oval face. A center part or soft layers keep the natural balance.',
      style: 'Experiment freely — your balanced proportions carry most looks with ease.',
    },
  },
  Round: {
    shape: 'Round',
    title: 'Soft & Friendly',
    description:
      'Your face is roughly as long as it is wide, with soft curves and full cheeks. The jawline is gentle and rounded rather than angular.',
    traits: ['Equal length and width', 'Full cheeks', 'Soft, curved jawline'],
    recommendations: {
      glasses: 'Angular frames like rectangles or browlines help add definition.',
      hairstyle: 'Styles with height on top and some length elongate the face. Try a pompadour or long bob.',
      style: 'Structured clothing and vertical lines help elongate your silhouette.',
    },
  },
  Square: {
    shape: 'Square',
    title: 'Strong & Structured',
    description:
      'Your forehead, cheekbones and jaw are all roughly the same width, giving a strong, angular appearance with a defined jawline.',
    traits: ['Equal width across face', 'Strong angular jaw', 'Broad forehead'],
    recommendations: {
      glasses: 'Round or oval frames soften the angular features nicely.',
      hairstyle: 'Soft, textured layers or side-swept fringes balance the strong jaw.',
      style: 'Soft fabrics and rounded necklines complement your structured features.',
    },
  },
  Heart: {
    shape: 'Heart',
    title: 'Delicate & Distinctive',
    description:
      'Your face is wider at the forehead and tapers to a narrower, pointed chin. The cheekbones are often prominent and the chin delicate.',
    traits: ['Wide forehead', 'Prominent cheekbones', 'Narrow pointed chin'],
    recommendations: {
      glasses: 'Bottom-heavy or rimless frames balance the wider forehead.',
      hairstyle: 'Chin-length styles or side-swept bangs add width at the jaw.',
      style: 'Boat necks and scoop necks draw the eye down and balance proportions.',
    },
  },
  Diamond: {
    shape: 'Diamond',
    title: 'Angular & Striking',
    description:
      'Your face is narrow at the forehead and jaw, with the cheekbones as the widest point. This creates a striking, sculpted appearance.',
    traits: ['Widest at cheekbones', 'Narrow forehead and jaw', 'Sculpted cheekbones'],
    recommendations: {
      glasses: 'Cat-eye or rimless oval frames complement the cheekbones.',
      hairstyle: 'Side parts and brow-length fringes add width at the forehead.',
      style: 'High necklines and statement earrings highlight your cheekbones.',
    },
  },
};

export const FACE_SHAPE_ORDER: FaceShapeInfo['shape'][] = [
  'Oval',
  'Round',
  'Square',
  'Heart',
  'Diamond',
];
