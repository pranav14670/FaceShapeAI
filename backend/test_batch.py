from pathlib import Path
import csv

from utils.face_landmarks import get_face_landmarks
from feature_extraction import extract_features


DATASET_PATH = Path(
    r"C:\Users\Asus\Downloads\archive (8)\FaceShape Dataset\training_set"
)

OUTPUT_PATH = Path(
    r"C:\Users\Asus\Downloads\FaceShapeAI\backend\training\data\test_features.csv"
)

CLASSES = [
    "Heart",
    "Oblong",
    "Oval",
    "Round",
    "Square"
]

FEATURE_COUNT = 23


rows = []

total = 0
success = 0
failed = 0


for class_name in CLASSES:

    class_path = DATASET_PATH / class_name

    images = sorted(class_path.glob("*.jpg"))[:10]

    print("\n" + "=" * 50)
    print(f"Processing class: {class_name}")
    print(f"Images found for test: {len(images)}")

    for image_path in images:

        total += 1

        try:

            landmarks, image = get_face_landmarks(
                str(image_path)
            )

            if landmarks is None:
                print(f"❌ No face: {image_path.name}")
                failed += 1
                continue

            features = extract_features(landmarks)

            if features is None:
                print(f"❌ Feature failed: {image_path.name}")
                failed += 1
                continue

            if len(features) != FEATURE_COUNT:
                print(
                    f"❌ Wrong feature count: "
                    f"{image_path.name}"
                )
                failed += 1
                continue

            rows.append(
                features + [class_name]
            )

            success += 1

            print(
                f"✅ {class_name} | "
                f"{image_path.name}"
            )

        except Exception as e:

            print(
                f"❌ Error: {image_path.name} | {e}"
            )

            failed += 1


# -------------------------------------------------
# Save CSV
# -------------------------------------------------

header = [
    f"feature_{i}"
    for i in range(1, FEATURE_COUNT + 1)
]

header.append("label")


with open(
    OUTPUT_PATH,
    "w",
    newline="",
    encoding="utf-8"
) as file:

    writer = csv.writer(file)

    writer.writerow(header)

    writer.writerows(rows)


print("\n" + "=" * 50)
print("TEST BATCH COMPLETE")
print("=" * 50)

print("Total images:", total)
print("Successful:", success)
print("Failed:", failed)
print("CSV rows:", len(rows))
print("CSV saved at:", OUTPUT_PATH)