"""Shared local Kokoro session for spoken introductions and films."""
from pathlib import Path
import os

import onnxruntime as rt
from kokoro_onnx import Kokoro


def voice_model():
    options = rt.SessionOptions()
    options.intra_op_num_threads = int(os.environ.get("ATLAS_THREADS", 3))
    options.inter_op_num_threads = 1
    options.add_session_config_entry("session.intra_op.allow_spinning", "0")
    base = Path(os.environ.get("ATLAS_VOICE_DIR", ".work"))
    session = rt.InferenceSession(
        str(base / "kokoro-v1.0.int8.onnx"),
        sess_options=options,
        providers=["CPUExecutionProvider"],
    )
    return Kokoro.from_session(session, str(base / "voices-v1.0.bin"))
