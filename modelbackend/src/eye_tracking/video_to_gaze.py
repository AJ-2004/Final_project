import cv2
import mediapipe as mp
import pandas as pd

mp_face_mesh = mp.solutions.face_mesh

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

            rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
            results = face_mesh.process(rgb)

            if results.multi_face_landmarks:
                landmarks = results.multi_face_landmarks[0]

                # 👁️ Left eye center (approx)
                left_eye = landmarks.landmark[33]   # outer
                right_eye = landmarks.landmark[263]  # outer

                # Convert normalized → pixel
                h, w, _ = frame.shape

                x = int((left_eye.x + right_eye.x) / 2 * w)
                y = int((left_eye.y + right_eye.y) / 2 * h)

                gaze_points.append({"x": x, "y": y})

    cap.release()

    df = pd.DataFrame(gaze_points)

    return df