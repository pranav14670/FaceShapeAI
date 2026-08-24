from utils.face_landmarks import get_face_landmarks


image_path = r"C:\Users\Asus\Downloads\archive (8)\FaceShape Dataset\training_set\Oval\oval (999).jpg"

landmarks, image = get_face_landmarks(image_path)


if landmarks is None:
    print("❌ No face detected.")
else:
    print("✅ Face detected!")
    print("Total landmarks:", len(landmarks))
    print("First landmark:", landmarks[0])
    print("Landmark type:", type(landmarks[0]))
    print("Number of values:", len(landmarks[0]))