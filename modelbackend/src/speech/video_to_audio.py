import ffmpeg

def extract_audio(video_path, output_path="temp/audio.wav"):
    (
        ffmpeg
        .input(video_path)
        .output(output_path, ac=1, ar=16000)
        .overwrite_output()
        .run(quiet=True)
    )
    return output_path