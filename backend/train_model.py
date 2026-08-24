import pandas as pd
import joblib

from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import Pipeline

from sklearn.linear_model import LogisticRegression
from sklearn.svm import SVC
from sklearn.ensemble import RandomForestClassifier
from sklearn.neighbors import KNeighborsClassifier

from sklearn.metrics import accuracy_score, classification_report


# =====================================================
# PATH
# =====================================================

DATA_PATH = r".\training\data\training_features.csv"

MODEL_PATH = r".\model\face_shape_model.pkl"


# =====================================================
# LOAD DATA
# =====================================================

print("=" * 60)
print("LOADING TRAINING DATA")
print("=" * 60)

df = pd.read_csv(DATA_PATH)

print("Dataset shape:", df.shape)


# =====================================================
# FEATURES & LABEL
# =====================================================

X = df.drop("label", axis=1)

y = df["label"]


print("Number of features:", X.shape[1])
print("Number of samples:", X.shape[0])

print("\nClass distribution:")
print(y.value_counts())


# =====================================================
# TRAIN / VALIDATION SPLIT
# =====================================================

X_train, X_val, y_train, y_val = train_test_split(
    X,
    y,
    test_size=0.20,
    random_state=42,
    stratify=y
)


print("\nTraining samples:", len(X_train))
print("Validation samples:", len(X_val))


# =====================================================
# MODELS
# =====================================================

models = {

    "Logistic Regression": Pipeline([
        ("scaler", StandardScaler()),
        (
            "classifier",
            LogisticRegression(
                max_iter=2000,
                random_state=42
            )
        )
    ]),

    "SVM": Pipeline([
        ("scaler", StandardScaler()),
        (
            "classifier",
            SVC(
                kernel="rbf",
                probability=True,
                random_state=42
            )
        )
    ]),

    "Random Forest": RandomForestClassifier(
        n_estimators=300,
        random_state=42,
        n_jobs=-1
    ),

    "KNN": Pipeline([
        ("scaler", StandardScaler()),
        (
            "classifier",
            KNeighborsClassifier(
                n_neighbors=5
            )
        )
    ])
}


# =====================================================
# TRAIN & COMPARE
# =====================================================

results = {}

best_model = None
best_model_name = None
best_accuracy = 0


print("\n" + "=" * 60)
print("MODEL TRAINING")
print("=" * 60)


for name, model in models.items():

    print(f"\nTraining: {name}")

    model.fit(X_train, y_train)

    predictions = model.predict(X_val)

    accuracy = accuracy_score(
        y_val,
        predictions
    )

    results[name] = accuracy

    print(
        f"Validation Accuracy: "
        f"{accuracy * 100:.2f}%"
    )

    if accuracy > best_accuracy:

        best_accuracy = accuracy
        best_model = model
        best_model_name = name


# =====================================================
# RESULTS
# =====================================================

print("\n" + "=" * 60)
print("MODEL COMPARISON")
print("=" * 60)

for name, accuracy in results.items():

    print(
        f"{name:<25} "
        f"{accuracy * 100:.2f}%"
    )


# =====================================================
# BEST MODEL
# =====================================================

print("\n" + "=" * 60)
print("BEST MODEL")
print("=" * 60)

print("Model:", best_model_name)

print(
    "Validation Accuracy:",
    f"{best_accuracy * 100:.2f}%"
)


# =====================================================
# CLASSIFICATION REPORT
# =====================================================

best_predictions = best_model.predict(X_val)

print("\nClassification Report:")
print(
    classification_report(
        y_val,
        best_predictions
    )
)


# =====================================================
# SAVE MODEL
# =====================================================

joblib.dump(
    best_model,
    MODEL_PATH
)


print("\n" + "=" * 60)
print("MODEL SAVED")
print("=" * 60)

print("Saved at:")
print(MODEL_PATH)

print("\n✅ Training completed successfully!")