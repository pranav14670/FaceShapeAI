from pathlib import Path

from utils.face_landmarks import get_face_landmarks
from feature_extraction import extract_features


DATASET_PATH = Path(
    r"C:\Users\Asus\Downloads\archive (8)\FaceShape Dataset\training_set"
)

classes = ["Heart", "Oblong", "Oval", "Round", "Square"]


for class_name in classes:

    class_path = DATASET_PATH / class_name

    # Pehli image lo
    images = list(class_path.glob("*.jpg"))

    if not images:
        print(f"❌ No image found in {class_name}")
        continue

    image_path = images[0]

    print("\n" + "=" * 50)
    print("Class:", class_name)
    print("Image:", image_path.name)

    landmarks, image = get_face_landmarks(str(image_path))

    if landmarks is None:
        print("❌ Face not detected")
        continue

    features = extract_features(landmarks)

    if features is None:
        print("❌ Feature extraction failed")
        continue

    print("✅ Face detected")
    print("✅ Features extracted")
    print("Number of features:", len(features))
    print("Features:", [round(x, 4) for x in features])