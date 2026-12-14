"""Synthesize frame-aligned sound effects into one PCM WAV stem."""

import argparse
from array import array
from fractions import Fraction
import json
import math
from pathlib import Path
import random
import sys
import wave


RATE = 48_000
DEFAULT_SECONDS = {
    "tick": 0.16, "footstep": 0.24, "impact": 0.5, "splash": 0.7,
    "whoosh": 0.45, "riser": 1.2, "wind": 3.0, "rain": 3.0,
}


def synthesize(kind, count, available, rng):
    slow = smooth = phase = 0.0
    for index in range(available):
        time = index / RATE
        progress = index / max(1, count - 1)
        white = rng.uniform(-1.0, 1.0)
        smooth += 0.12 * (white - smooth)
        slow += 0.006 * (white - slow)
        if kind == "tick":
            signal = (0.6 * math.sin(math.tau * 1450 * time) + 0.3 * white)
            signal *= math.exp(-65 * time)
        elif kind == "footstep":
            signal = (1.6 * smooth + 0.3 * math.sin(math.tau * 100 * time))
            signal *= math.exp(-20 * time)
        elif kind == "impact":
            phase += math.tau * (36 + 100 * math.exp(-20 * time)) / RATE
            signal = 0.77 * math.sin(phase) * math.exp(-11 * time)
            signal += 0.45 * white * math.exp(-75 * time)
        elif kind == "splash":
            bubbles = (0.5 + 0.5 * math.sin(math.tau * (16 * time + 50 * time**2))) ** 4
            signal = (0.35 * white + 1.4 * smooth) * math.exp(-12 * time)
            signal += 0.38 * (white - smooth) * bubbles * math.exp(-3.5 * time)
        elif kind == "whoosh":
            signal = (smooth * 2.0 + white * progress * 0.38)
            signal *= math.sin(math.pi * progress) ** 2
        elif kind == "riser":
            phase += math.tau * (75 + 420 * progress**2) / RATE
            signal = (0.4 * math.sin(phase) + 0.85 * smooth) * progress**2
        elif kind == "wind":
            signal = (4.2 * slow + 0.7 * smooth) * (0.65 + 0.35 * math.sin(4 * time))
        else:  # rain
            drops = math.copysign(abs(white) ** 18, white)
            signal = 0.27 * (white - smooth) + 0.26 * drops

        fade_samples = 2_400 if kind in {"wind", "rain"} else 240
        envelope = min(1.0, index / min(fade_samples, 96), (available - 1 - index) / fade_samples)
        yield signal * envelope


def mix_cues(plan):
    fps = Fraction(str(plan["fps"]))
    first = plan.get("start_frame", 1)
    last = plan["end_frame"]
    if fps <= 0 or fps > RATE:
        raise ValueError("fps must be positive and no greater than the audio sample rate")
    if type(first) is not int or type(last) is not int or last < first:
        raise ValueError("start_frame and end_frame must be an ordered pair of integers")

    samples_per_frame = RATE / fps
    sample_count = round((last - first + 1) * samples_per_frame)
    mix = array("f", [0.0]) * sample_count
    rng = random.Random(plan.get("seed", 0))
    for cue in plan["cues"]:
        kind = cue["kind"]
        frame = cue["frame"]
        gain_db = float(cue.get("gain_db", -12))
        duration = float(cue.get("duration", DEFAULT_SECONDS.get(kind, 0)))
        if kind not in DEFAULT_SECONDS:
            raise ValueError(f"Unknown cue kind: {kind}")
        if type(frame) is not int or not first <= frame <= last:
            raise ValueError(f"{kind}: frame {frame} is outside the timeline or is not an integer")
        if not math.isfinite(duration) or duration <= 0:
            raise ValueError(f"{kind}: duration must be positive and finite")
        if not math.isfinite(gain_db) or gain_db > 24:
            raise ValueError(f"{kind}: gain_db must be finite and at most 24 dB")

        offset = round((frame - first) * samples_per_frame)
        count = max(1, round(duration * RATE))
        audible = min(count, sample_count - offset)
        gain = 10 ** (gain_db / 20)
        for index, sample in enumerate(synthesize(kind, count, audible, rng), offset):
            mix[index] += sample * gain
    return mix


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("cue_sheet", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    try:
        with args.cue_sheet.open(encoding="utf-8-sig") as source:
            mix = mix_cues(json.load(source))
        peak = max(abs(sample) for sample in mix)
        scale = 32767 * (min(1.0, 0.89 / peak) if peak else 1.0)
        pcm = array("h", (round(sample * scale) for sample in mix))
        if sys.byteorder == "big":
            pcm.byteswap()
        with wave.open(str(args.output), "wb") as output:
            output.setparams((1, 2, RATE, 0, "NONE", "not compressed"))
            output.writeframes(pcm.tobytes())
    except (OSError, OverflowError, ValueError, TypeError, KeyError, ZeroDivisionError) as error:
        parser.exit(2, f"render_sfx: {error}\n")
    print(f"{args.output} ({len(mix) / RATE:.3f} s, {RATE} Hz mono)")


if __name__ == "__main__":
    main()
