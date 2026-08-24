import cv2
import mediapipe as mp
from pathlib import Path

from mediapipe.tasks import python
from mediapipe.tasks.python import vision


# Backend folder ka path
BASE_DIR = Path(__file__).resolve().parent.parent

# MediaPipe model ka path
MODEL_PATH = BASE_DIR / "model" / "face_landmarker.task"


# MediaPipe Face Landmarker
base_options = python.BaseOptions(
    model_asset_path=str(MODEL_PATH)
)

options = vision.FaceLandmarkerOptions(
    base_options=base_options,
    output_face_blendshapes=False,
    output_facial_transformation_matrixes=False,
    num_faces=1
)

detector = vision.FaceLandmarker.create_from_options(options)


def get_face_landmarks(image_path):

    image = cv2.imread(image_path)

    if image is None:
        raise ValueError(f"Could not read image: {image_path}")

    rgb_image = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)

    mp_image = mp.Image(
        image_format=mp.ImageFormat.SRGB,
        data=rgb_image
    )

    result = detector.detect(mp_image)

    if not result.face_landmarks:
        return None, image

    face_landmarks = result.face_landmarks[0]

    landmarks = []

    for landmark in face_landmarks:
        landmarks.append({
            "x": landmark.x,
            "y": landmark.y,
            "z": landmark.z
        })

    return landmarks, image