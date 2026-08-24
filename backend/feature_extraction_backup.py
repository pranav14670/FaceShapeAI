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
    Extract normalized geometric features
    from 478 MediaPipe face landmarks.
    """

    if landmarks is None or len(landmarks) != 478:
        return None

    # -------------------------------------------------
    # Important MediaPipe landmark points
    # -------------------------------------------------

    forehead_top = landmarks[10]
    chin = landmarks[152]

    left_eye_outer = landmarks[33]
    right_eye_outer = landmarks[263]

    left_cheek = landmarks[234]
    right_cheek = landmarks[454]

    left_mouth = landmarks[61]
    right_mouth = landmarks[291]

    left_jaw = landmarks[172]
    right_jaw = landmarks[397]

    nose_tip = landmarks[1]

    # -------------------------------------------------
    # Basic face measurements
    # -------------------------------------------------

    face_height = distance(forehead_top, chin)
    face_width = distance(left_cheek, right_cheek)

    eye_width = distance(
        left_eye_outer,
        right_eye_outer
    )

    mouth_width = distance(
        left_mouth,
        right_mouth
    )

    jaw_width = distance(
        left_jaw,
        right_jaw
    )

    # -------------------------------------------------
    # Avoid division by zero
    # -------------------------------------------------

    if face_height == 0 or face_width == 0:
        return None

    # -------------------------------------------------
    # Ratios
    # -------------------------------------------------

    face_ratio = face_height / face_width

    jaw_face_ratio = jaw_width / face_width

    eye_face_ratio = eye_width / face_width

    mouth_face_ratio = mouth_width / face_width

    # -------------------------------------------------
    # Vertical proportions
    # -------------------------------------------------

    forehead_nose_ratio = (
        abs(nose_tip["y"] - forehead_top["y"])
        / face_height
    )

    nose_chin_ratio = (
        abs(chin["y"] - nose_tip["y"])
        / face_height
    )

    # -------------------------------------------------
    # Additional normalized vertical measurements
    # -------------------------------------------------

    eye_line_y = (
        left_eye_outer["y"] +
        right_eye_outer["y"]
    ) / 2

    mouth_line_y = (
        left_mouth["y"] +
        right_mouth["y"]
    ) / 2

    eye_position_ratio = (
        abs(eye_line_y - forehead_top["y"])
        / face_height
    )

    mouth_position_ratio = (
        abs(mouth_line_y - forehead_top["y"])
        / face_height
    )

    # -------------------------------------------------
    # Final feature vector
    # -------------------------------------------------

    features = [
        face_height,
        face_width,
        face_ratio,

        jaw_width,
        jaw_face_ratio,

        eye_width,
        eye_face_ratio,

        mouth_width,
        mouth_face_ratio,

        forehead_nose_ratio,
        nose_chin_ratio,

        eye_position_ratio,
        mouth_position_ratio
    ]

    return features