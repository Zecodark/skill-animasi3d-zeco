"""Export a Blender object origin for a frame-aligned screen overlay."""

import argparse
import json
from pathlib import Path
import sys

import bpy
from bpy_extras.object_utils import world_to_camera_view


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--object", required=True, help="Object or Empty used as the anchor")
    parser.add_argument("--from-frame", type=int, required=True, help="First Blender frame of the plate")
    parser.add_argument("--to-frame", type=int, required=True, help="Last Blender frame of the plate")
    parser.add_argument("--master-start", type=int, help="First Blender frame of the film")
    parser.add_argument("--output", type=Path, required=True)
    args = parser.parse_args(sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else [])

    scene = bpy.context.scene
    render = scene.render
    master_start = scene.frame_start if args.master_start is None else args.master_start
    if args.from_frame > args.to_frame:
        parser.error("--from-frame must be at or before --to-frame")
    if render.use_border and render.use_crop_to_border:
        parser.error("Disable cropped border rendering or export from the full plate settings")
    obj = scene.objects.get(args.object)
    if obj is None:
        parser.error(f"Object {args.object!r} is not in scene {scene.name!r}")

    rows = []
    original_frame, original_subframe, original_camera = scene.frame_current, scene.frame_subframe, scene.camera
    try:
        for frame in range(args.from_frame, args.to_frame + 1):
            scene.frame_set(frame)
            if scene.camera is None:
                parser.error(f"No active camera at Blender frame {frame}")
            depsgraph = bpy.context.evaluated_depsgraph_get()
            camera = scene.camera.evaluated_get(depsgraph)
            anchor = obj.evaluated_get(depsgraph).matrix_world.translation
            point = world_to_camera_view(scene, camera, anchor)
            rows.append({
                "blender_frame": frame,
                "film_index": frame - master_start,
                "clip_index": frame - args.from_frame,
                "camera": scene.camera.name,
                "x": point.x,
                "y": 1 - point.y,
                "depth": point.z,
                "in_frame": (
                    0 <= point.x <= 1 and 0 <= point.y <= 1
                    and camera.data.clip_start <= point.z <= camera.data.clip_end
                ),
            })
    finally:
        scene.frame_set(original_frame, subframe=original_subframe)
        scene.camera = original_camera

    data = {
        "object": obj.name,
        "fps": render.fps / render.fps_base,
        "width": max(1, render.resolution_x * render.resolution_percentage // 100),
        "height": max(1, render.resolution_y * render.resolution_percentage // 100),
        "pixel_aspect": [render.pixel_aspect_x, render.pixel_aspect_y],
        "master_start": master_start,
        "frames": rows,
    }
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(json.dumps(data, indent=2, allow_nan=False), encoding="utf-8")
    print(f"Exported {len(rows)} samples to {args.output}")


if __name__ == "__main__":
    main()
