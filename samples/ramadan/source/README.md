# Ramadan Mosque

A silent, transparent overlay with a staged entrance and exit. Place the QuickTime ProRes 4444 file on a layer above footage, using Normal compositing. The MP4 uses a dark navy background for easy viewing. The smaller animated WebP automatically repeats the entire ten-second cue.

## Timing

- 0–2.2 seconds — The platform extends, buildings rise in layers, gold arcs trace upward and the windows illuminate.
- 2.2–8 seconds — Suspended lanterns sway, fronds move, stars glint and light travels across the domes.
- 8–10 seconds — The lights dim, lanterns retract, the arches and buildings recede and the platform closes to full transparency.

## Edit

Open Preview.html in a modern browser to scrub the composition and test different backgrounds. Use the MP4 to check real-time timing if the browser drops frames. All vector geometry and motion are in mosque.js. Coordinates use a 1920 × 1080 artboard with horizontal origin at the center. Colors are sRGB. No fonts, remote assets or audio are used.

- scene contains the staging, draw order and lighting envelope. cue takes a start, an entrance duration, an end and an exit duration in seconds.
- gold, jade and ivory define the core material gradients. dome, hall, tower and arcade draw the architecture. windowLight controls the illumination and lattice.
- heavens, lamp, stars and spark control the decorative motion. The particle seed is 140925, reset on every frame. palm and leaves define the foliage.
- Frame indices are 0–299 at 30 fps. The master and the local viewer use the same frame clock.

## Rebuild

Install Node.js 22, Python with Pillow and animated WebP support, and FFmpeg with FFprobe, prores_ks and libx264. Unzip into a new directory. From the directory containing package.json run

```sh
npm ci --ignore-scripts --no-audit --no-fund
node source/render.cjs poses 0 21 41 70 186 259 280 299
node source/batch.cjs frames
python -B source/deliver.py frames
```

The pose command is optional. Keep the pose and production folders separate. The production renderer uses four workers and 2× supersampling. The exporter expects new filenames and 300 consecutive straight-alpha PNG frames. To supply a custom FFmpeg and FFprobe directory append --bin followed by the directory to the Python command.

The exporter compares each decoded alpha plane with the source, tests the first and final frames for complete transparency, checks for clipped edges and validates both video streams. The reports directory in the ZIP contains the original checks. The master and previews are distributed separately.
