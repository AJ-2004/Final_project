import cv2
import numpy as np
import mediapipe as mp

mp_face_mesh = mp.solutions.face_mesh
FaceMesh = mp_face_mesh.FaceMesh


def extract_gaze_from_video(video_path):
    cap = cv2.VideoCapture(video_path)

    gaze_points = []

    with mp_face_mesh.FaceMesh(
        static_image_mode=False,
        max_num_faces=1,
        refine_landmarks=True
    ) as face_mesh:

        while cap.isOpened():
            ret, frame = cap.read()
            if not ret:
                break

            rgb_frame = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
            results = face_mesh.process(rgb_frame)

            if results.multi_face_landmarks:
                for face_landmarks in results.multi_face_landmarks:
                    # Example: take eye landmark (left eye center approx)
                    landmark = face_landmarks.landmark[468]

                    h, w, _ = frame.shape
                    x, y = int(landmark.x * w), int(landmark.y * h)

                    gaze_points.append((x, y))

    cap.release()
    return gaze_points