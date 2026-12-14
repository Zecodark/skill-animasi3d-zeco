# BloodFlow

An original stylized cutaway of a pulsing blood vessel. Layer it over a background with the transparent QuickTime ProRes 4444 master. The MP4 has a navy background for review. The animated WebP is a smaller transparent proof. All three files are silent. This illustration uses exaggerated scale and color for visibility.

## Preview and edit

Open Preview.html in a modern browser. Use the color picker to test a background, drag the timeline to inspect individual frames or select quarter speed. For normal playback on slower devices use the rendered MP4.

Edit flow.js, then reload Preview.html. The drawing functions use coordinates on a 1920 × 1080 canvas. Colors are inline sRGB hex values. No fonts, images or network access are needed for the artwork.

- mid, slope and r control vessel curvature, tangent and pulse. The radius varies around 238 pixels over nine beats.
- vessel, opening and windowShape set the cutaway, wall layers, highlights and end profile.
- red and white define the cell surfaces and internal details.
- stream controls flow, spacing, tumble, relative speed and particle trails. The moving lanes wrap behind the solid end sections. Preserve whole numbers of trips, beats and rotations to keep the loop closed.
- draw resets the seed to 410824 on every frame and samples time at index / 240 modulo one cycle. The master uses frames 0 through 239 at 30 fps for exactly eight seconds. Index 240 is a test pose only.

## Rebuild in a fresh folder

Use Node.js 22 with npm, Python 3 with Pillow and animated WebP support, and FFmpeg with FFprobe, ProRes KS and libx264. From the BloodFlow directory containing package.json, run

```sh
npm ci --ignore-scripts --no-audit --no-fund
node source/render.cjs poses 0 35 140 239 240
node source/batch.cjs frames
python -B source/deliver.py frames
```

The poses command is optional. Keep test poses separate from the 240 production PNGs. The batch renderer uses four workers with 2× supersampling. Add --bin followed by the directory containing FFmpeg and FFprobe if they are outside PATH. The exporter expects fresh target names. Move earlier master files and proof reports to a separate directory before re-export.

The delivery script checks the decoded alpha against the RGBA sources, verifies duration, dimensions and stream count, compares the wrap with nearby frames on light and dark mattes, and writes two proof images, a contact sheet and JSON reports. Reports included with this source describe the original render.
