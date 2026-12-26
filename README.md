# SignVox – Sign Language to Voice Translator

SignVox is a real-time **Indian Sign Language (ISL) to Text and Voice Translator** built with React, FastAPI, MediaPipe, and Scikit-learn. It tracks 21 hand landmarks from a live webcam feed at 60 FPS, classifies multiple ISL gestures using a trained Random Forest model, displays the recognized sign with live confidence scoring, and converts it into speech output.

---

## Features

- **Real-Time 60 FPS Hand Tracking:** Browser-side 21-point hand landmark detection and skeleton overlay using MediaPipe Tasks Vision (`@mediapipe/tasks-vision`).
- **Multi-Class ISL Gesture Classification:** Wrist-relative coordinate normalization (63 features) trained on **6,090 samples** (`HELLO`, `YES`, `NO`, `THANK YOU`, and `NOT_HELLO` background class) using a Scikit-learn Random Forest model (**91.5% test accuracy**, `70%` confidence threshold, multi-frame history smoothing).
- **Live Translation & Confidence UI:** Displays the recognized sign and real-time confidence percentage across dedicated overlay and output panels, turning hand landmarks green when a sign is stably detected.
- **Voice Output:** Button-triggered Text-to-Speech synthesis using the browser's Web Speech API (`SpeechSynthesis`).
- **Text / Voice to Sign Module:** Includes a `TextToSign` mode to bridge spoken or typed words back into ISL sign guidance.
- **Full-Stack Architecture:** React + Tailwind CSS frontend communicating with a Python FastAPI REST backend (`/`, `/test`, and `/predict`).

---

## Supported Signs

| Sign | Description / Type |
| :--- | :--- |
| **`HELLO`** | Open palm greeting sign |
| **`YES`** | Closed fist affirmation sign |
| **`NO`** | Index & middle finger tap with thumb |
| **`THANK YOU`** | Fingertips from chin moving forward |

---

## Technologies Used

### Frontend
- React.js (Vite)
- Tailwind CSS
- MediaPipe Tasks Vision (`@mediapipe/tasks-vision`)
- Web Speech API (`window.speechSynthesis`)

### Backend & Machine Learning
- Python 3.12
- FastAPI & Uvicorn
- Scikit-learn (Random Forest Classifier) & Joblib
- MediaPipe, OpenCV, NumPy & Pandas

---

## Project Structure

```text
Signvox/
├── Backend/
│   ├── dataset/
│   │   └── signvox_dataset.csv      # 6,090 normalized multi-class gesture samples
│   ├── models/
│   │   └── hello_detector.pkl       # Trained multi-class Random Forest model
│   ├── collect_data.py              # Webcam tool to record 30-frame normalized gesture samples
│   ├── hand_detection.py            # Standalone MediaPipe hand-tracking test script
│   ├── hand_landmarker.task         # MediaPipe HandLandmarker model asset
│   ├── main.py                      # FastAPI server (/, /test, /predict)
│   ├── requirements.txt             # Python dependencies
│   ├── test_webcam.py               # Standalone OpenCV webcam inference test
│   └── train_model.py               # Dynamic multi-class Random Forest training script
│
├── Frontend/
│   ├── public/
│   │   └── hand_landmarker.task     # Local MediaPipe asset for smooth browser tracking
│   ├── src/
│   │   ├── assets/
│   │   ├── component/
│   │   │   ├── Camera.jsx
│   │   │   ├── DetectionOverlay.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── ModeSelector.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── TextToSign.jsx
│   │   │   └── TranslationOutput.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── .gitignore
└── README.md