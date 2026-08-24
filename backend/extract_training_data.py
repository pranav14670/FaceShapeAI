from pathlib import Path
import csv
import time

from utils.face_landmarks import get_face_landmarks
from feature_extraction import extract_features


# =====================================================
# PATHS
# =====================================================

DATASET_PATH = Path(
    r"C:\Users\Asus\Downloads\archive (8)\FaceShape Dataset\training_set"
)

OUTPUT_PATH = Path(
    r"C:\Users\Asus\Downloads\FaceShapeAI\backend\training\data\training_features.csv"
)


# =====================================================
# CLASSES
# =====================================================

CLASSES = [
    "Heart",
    "Oblong",
    "Oval",
    "Round",
    "Square"
]


# =====================================================
# SETTINGS
# =====================================================

FEATURE_COUNT = 23

total = 0
success = 0
failed = 0

rows = []

start_time = time.time()


# =====================================================
# PROCESS DATASET
# =====================================================

print("=" * 60)
print("FACE SHAPE TRAINING DATA EXTRACTION")
print("=" * 60)

for class_name in CLASSES:

    class_path = DATASET_PATH / class_name

    images = sorted(class_path.glob("*.jpg"))

    print("\n" + "=" * 60)
    print(f"Class: {class_name}")
    print(f"Images found: {len(images)}")
    print("=" * 60)

    class_success = 0
    class_failed = 0

    for index, image_path in enumerate(images, start=1):

        total += 1

        try:

            landmarks, image = get_face_landmarks(
                str(image_path)
            )

            if landmarks is None:

                print(
                    f"❌ [{index}/{len(images)}] "
                    f"No face: {image_path.name}"
                )

                failed += 1
                class_failed += 1
                continue

            features = extract_features(landmarks)

            if features is None:

                print(
                    f"❌ [{index}/{len(images)}] "
                    f"Feature extraction failed: "
                    f"{image_path.name}"
                )

                failed += 1
                class_failed += 1
                continue

            if len(features) != FEATURE_COUNT:

                print(
                    f"❌ [{index}/{len(images)}] "
                    f"Expected {FEATURE_COUNT} features, "
                    f"got {len(features)}: "
                    f"{image_path.name}"
                )

                failed += 1
                class_failed += 1
                continue

            # Add class label
            rows.append(
                features + [class_name]
            )

            success += 1
            class_success += 1

            # Print progress every 25 images
            if index % 25 == 0 or index == len(images):

                print(
                    f"✅ {class_name}: "
                    f"{index}/{len(images)} processed | "
                    f"Successful: {class_success} | "
                    f"Failed: {class_failed}"
                )

        except Exception as e:

            print(
                f"❌ [{index}/{len(images)}] "
                f"Error: {image_path.name} | {e}"
            )

            failed += 1
            class_failed += 1


# =====================================================
# SAVE CSV
# =====================================================

header = [
    f"feature_{i}"
    for i in range(1, FEATURE_COUNT + 1)
]

header.append("label")


print("\n" + "=" * 60)
print("Saving CSV...")
print("=" * 60)


with open(
    OUTPUT_PATH,
    "w",
    newline="",
    encoding="utf-8"
) as file:

    writer = csv.writer(file)

    writer.writerow(header)

    writer.writerows(rows)


# =====================================================
# FINAL SUMMARY
# =====================================================

elapsed_time = time.time() - start_time

print("\n" + "=" * 60)
print("TRAINING DATA EXTRACTION COMPLETE")
print("=" * 60)

print(f"Total images processed : {total}")
print(f"Successful             : {success}")
print(f"Failed                 : {failed}")
print(f"CSV rows               : {len(rows)}")
print(f"Features per image     : {FEATURE_COUNT}")
print(f"Time taken             : {elapsed_time:.2f} seconds")

print("\nCSV saved at:")
print(OUTPUT_PATH)

print("=" * 60)