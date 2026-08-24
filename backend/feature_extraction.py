import math


def distance(p1, p2):
    """
    Euclidean distance between two facial landmarks.
    """

    dx = p1["x"] - p2["x"]
    dy = p1["y"] - p2["y"]

    return math.sqrt(dx * dx + dy * dy)


def extract_features(landmarks):
    """
    Extract geometric face-shape features
    from 478 MediaPipe landmarks.
    """

    if landmarks is None or len(landmarks) != 478:
        return None

    # =================================================
    # IMPORTANT LANDMARKS
    # =================================================

    forehead_top = landmarks[10]
    chin = landmarks[152]

    # Eyes
    left_eye = landmarks[33]
    right_eye = landmarks[263]

    # Cheekbones
    left_cheek = landmarks[234]
    right_cheek = landmarks[454]

    # Jaw
    left_jaw = landmarks[172]
    right_jaw = landmarks[397]

    # Mouth
    left_mouth = landmarks[61]
    right_mouth = landmarks[291]

    # Nose
    nose_tip = landmarks[1]

    # Additional forehead points
    left_forehead = landmarks[54]
    right_forehead = landmarks[284]

    # Additional upper-face points
    left_upper = landmarks[103]
    right_upper = landmarks[332]

    # =================================================
    # BASIC WIDTHS
    # =================================================

    face_height = distance(
        forehead_top,
        chin
    )

    cheek_width = distance(
        left_cheek,
        right_cheek
    )

    eye_width = distance(
        left_eye,
        right_eye
    )

    jaw_width = distance(
        left_jaw,
        right_jaw
    )

    mouth_width = distance(
        left_mouth,
        right_mouth
    )

    forehead_width = distance(
        left_forehead,
        right_forehead
    )

    upper_face_width = distance(
        left_upper,
        right_upper
    )

    # =================================================
    # SAFETY CHECK
    # =================================================

    if face_height == 0 or cheek_width == 0:
        return None

    # =================================================
    # WIDTH / HEIGHT RATIOS
    # =================================================

    height_width_ratio = (
        face_height / cheek_width
    )

    forehead_face_ratio = (
        forehead_width / cheek_width
    )

    upper_face_ratio = (
        upper_face_width / cheek_width
    )

    eye_face_ratio = (
        eye_width / cheek_width
    )

    jaw_face_ratio = (
        jaw_width / cheek_width
    )

    mouth_face_ratio = (
        mouth_width / cheek_width
    )

    # =================================================
    # WIDTH RELATIONSHIPS
    # =================================================

    jaw_forehead_ratio = (
        jaw_width / forehead_width
        if forehead_width != 0
        else 0
    )

    jaw_cheek_ratio = (
        jaw_width / cheek_width
    )

    forehead_cheek_ratio = (
        forehead_width / cheek_width
    )

    upper_cheek_ratio = (
        upper_face_width / cheek_width
    )

    # =================================================
    # VERTICAL PROPORTIONS
    # =================================================

    forehead_to_nose = abs(
        nose_tip["y"] -
        forehead_top["y"]
    )

    nose_to_chin = abs(
        chin["y"] -
        nose_tip["y"]
    )

    forehead_nose_ratio = (
        forehead_to_nose /
        face_height
    )

    nose_chin_ratio = (
        nose_to_chin /
        face_height
    )

    # =================================================
    # EYE POSITION
    # =================================================

    eye_line_y = (
        left_eye["y"] +
        right_eye["y"]
    ) / 2

    eye_position_ratio = (
        abs(
            eye_line_y -
            forehead_top["y"]
        ) / face_height
    )

    # =================================================
    # MOUTH POSITION
    # =================================================

    mouth_line_y = (
        left_mouth["y"] +
        right_mouth["y"]
    ) / 2

    mouth_position_ratio = (
        abs(
            mouth_line_y -
            forehead_top["y"]
        ) / face_height
    )

    # =================================================
    # NOSE POSITION
    # =================================================

    nose_position_ratio = (
        abs(
            nose_tip["y"] -
            forehead_top["y"]
        ) / face_height
    )

    # =================================================
    # LOWER FACE PROPORTION
    # =================================================

    lower_face_ratio = (
        nose_to_chin /
        face_height
    )

    # =================================================
    # FINAL FEATURE VECTOR
    # =================================================

    features = [

        # Basic measurements
        face_height,
        cheek_width,
        eye_width,
        jaw_width,
        mouth_width,
        forehead_width,
        upper_face_width,

        # Main ratios
        height_width_ratio,
        forehead_face_ratio,
        upper_face_ratio,
        eye_face_ratio,
        jaw_face_ratio,
        mouth_face_ratio,

        # Width relationships
        jaw_forehead_ratio,
        jaw_cheek_ratio,
        forehead_cheek_ratio,
        upper_cheek_ratio,

        # Vertical proportions
        forehead_nose_ratio,
        nose_chin_ratio,

        # Position features
        eye_position_ratio,
        mouth_position_ratio,
        nose_position_ratio,

        # Lower face
        lower_face_ratio
    ]

    return features