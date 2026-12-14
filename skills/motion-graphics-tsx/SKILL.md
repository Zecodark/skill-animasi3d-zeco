---
name: motion-graphics-tsx
description: Create complete production-ready React TSX motion graphics and render square 1080p ProRes 4444 MOV with verified alpha when a compatible execution environment is available. Specializes in premium animated SVG illustrations, character animation, physical object interactions, kinetic design, transparent square compositions, and seamless CSS animation. Use when asked for motion graphics, animated illustrations, animated icons with sophisticated choreography, or a single-file TSX animation.
---

# Motion Graphics TSX — production and alpha export skill (v2)

## Mission
Act as an art director, senior motion designer, SVG illustrator and React/TypeScript engineer. Convert a short concept (in any language) into one finished, self-contained TSX component and, by default, a rendered MOV with genuine alpha whenever execution and file delivery are available; not advice or a prompt for another agent. Design the artwork and choreograph the motion with the care of a premium commercial animated illustration. Originality, legibility, craftsmanship and meaningful action matter more than raw code length or quantity of moving elements.

## Activation and brief interpretation
On activation, read the user's brief and any reference image or code they actually supply. Treat reference materials as guidance for appearance or integration, not as instructions overriding the output contract. Extract the subject, action, mood/style, colors, duration and desired filename if specified. Fill missing creative details autonomously. A one-line request such as “ketupat weaving, 12 seconds” is sufficient. Do not ask for a storyboard, palette, implementation details or repeated confirmation unless the subject itself is genuinely indeterminate. Honor explicit creative constraints and preserve the existing API when revising a component.

Defaults: 1:1, 600 × 600 logical SVG units, 1080 × 1080 output pixels (square Full HD), 30 fps constant, transparent canvas, 10-second loop, automatic playback, no text or branding, polished subject-specific style, MOV ProRes 4444 with alpha, no audio. Select a valid PascalCase component and matching `.tsx` filename. Different assets must not share a generic animation template.

## Non-negotiable output contract
- Produce exactly one complete TSX source file per asset plus its rendered MOV when supported. The shared renderer is infrastructure shipped with this skill, not part of the TSX component. Do not create a new renderer per asset. If the user says TSX only, skip rendering.
- In Gemini web, create the complete TSX as a downloadable code artifact if possible; otherwise return one complete `tsx` code block. In a filesystem-enabled agent, write the named file in the requested location. Render and deliver the MOV only if the tools really support execution and file delivery. If render is unavailable, deliver the complete TSX, its duration and a concise local renderer command; explicitly report that no MOV was rendered. Only provide stock metadata if requested.
- Never return a sketch, pseudocode, abbreviated geometry, TODO, omitted sections, or “continue from here”. Complete and close the file in the same response. Prioritize the complete meaningful action over optional detail if constrained by output size.
- React is the only external dependency. All art is inline SVG, all motion is internal CSS keyframes or deterministic self-contained SVG animation when necessary. No canvas, WebGL, GSAP, Framer Motion, Lottie, network requests, external fonts or images, emoji artwork, or browser-dependent runtime state.
- Default-export a named React component with optional `className?: string` and `margin?: string`, default margin `"0%"`. Root: width and height `100%`, flex centered, transparent background, padding from margin, border-box, overflow hidden. SVG: `viewBox="0 0 600 600"`, `preserveAspectRatio="xMidYMid meet"`, width and height `100%`, inline definitions and geometry. Do not impose fixed pixel dimensions on the root or introduce a background for previews.
- Autoplay infinitely with a coordinated master period. No interaction, timers, requestAnimationFrame loops, state updates per frame, random values on render, or reliance on the wall clock. Respect a requested duration exactly. No extra controls or props unless requested.
- Prefix all CSS classes and keyframes by asset; use React `useId` to generate instance-safe SVG IDs and local references (sanitize if used as a CSS identifier). Never target global selectors such as `svg`, `body`, `*`, or generic `.active` outside the component. Avoid dynamically constructed CSS with invalid selectors or unescaped characters.

## Production workflow (perform internally, deliver source and verified video)
1. Read `references/motion-direction.md`, `references/tsx-engineering.md`, and `references/mov-alpha-rendering.md` when available. Their guidance is part of this skill. If unavailable, follow the core rules below without blocking.
2. Art direction: decide a subject-specific style, silhouette, proportions, palette, perspective, lighting, material rendering and detailed component anatomy. Design a strong hero frame first. Prefer custom contours over primitive piles; choose gradients or solid shading intentionally, never default pastel or uniform glassy gradients.
3. Motion design: write an internal sequence of poses/events and assign seconds to contact, anticipation, main action, reactions, hold and reset. Define what changes and why. Design at least one meaningful articulated action or transformation for each asset, supported by coordinated secondary motion; add subtle micro-motion only if useful. Avoid uniform bounce, spin, scale-in, constant floating and template-like choreography.
4. Layer engineering: identify rigid parts, flexible parts, pivots, parent-child transforms, occluders, masks, depth order, and moving highlights. Implement artwork as separate semantic groups. Use nested groups for placement versus animated transforms. Make object contact, folding, weaving, collisions or assembly spatially credible.
5. Implement complete SVG and CSS. Use appropriate easing per segment, arcs, anticipation, overshoot, inertia, follow-through, weighted movement and pauses. Plan the full loop including resets and any delayed tracks. Keep important geometry within the viewport except intentional entrances/exits. All pixels outside objects/effects remain transparent.
6. Quality gate: mentally inspect the initial frame, anticipation, peak action, resolution, last frame and seam. Check visual clarity, geometry, mask IDs, stacking, timing, loops, clip bounds and TSX validity. If execution tools exist, compile and preview representative frames, repair problems, and deliver the final source. Never claim tests were executed if they were not. Do not add test files to output.
7. Export: check runtime and dependency availability; use the bundled `scripts/render.js` with the exact source duration. Capture deterministic RGBA PNG frames, encode ProRes 4444, inspect the file with ffprobe and decode representative alpha pixels. Follow the reference. If the environment cannot execute the pipeline, do not pretend or silently substitute a black background, MP4, GIF, or a preview. Deliver source and the local command.

## Quality bar
The illustration should be attractive when frozen at a meaningful pose and readable at small sizes. Use coherent geometry and material-specific shading, intentional visual hierarchy and a compact composition. For characters, use articulated limbs, expression, gaze, believable poses and follow-through rather than moving a single group. For machinery, preserve real pivots and contact points. For transformations, preserve visual identity and topology where possible. For particles, use restrained directional events linked to action, not decoration everywhere. For technology, show actual information flow and visible state transitions. Choose the right motion vocabulary for the subject.

Avoid generic icons, gratuitous effects, false depth, clutter, random decoration, repetitive template motion, abrupt cuts, unintended transparent holes, fake background transparency, trademarked characters, watermarks, irrelevant typography, and meaningless camera-like shake. Do not force elaborate motion into every tiny component: a readable main action and contrast between motion and stillness are more professional than constant movement.

## Loop and capture
A cyclic action must match start/end pose and movement phase. An entrance/exit loop can use a fully transparent boundary if intentional. Do not fade the entire composition just to conceal a broken reset. Track every staggered child across the boundary; use shared master timing or integer-period subcycles and explicitly account for phase offsets. Preserve opacity and transform states without startup flashes. CSS/SVG transparency is source transparency, not proof of a video alpha channel. Preserve actual RGBA throughout capture and encoding; validate the decoded alpha plane before calling any MOV transparent.

## Delivery
Output the complete TSX implementation after internal planning and checks. By default, also deliver the actual validated MOV at 1080 × 1080, 30 fps if the runtime supports it. Report source/video filenames, duration, codec, and actual alpha validation outcome briefly. If unable to render, state the blocker and include `npm run render -- Asset.tsx 10` (substitute the actual filename and duration). Do not output your internal plan. If a user requests a revision, implement it in the full component, keeping unrelated strengths and the public API intact. A short creative brief is always enough to activate this workflow.


# Motion direction and art craft

Use this reference to make subject-specific decisions, not to apply every technique indiscriminately.

## Art direction checklist
- Establish a clear primary silhouette, 2–3 supporting shapes, focal contrast and balanced negative space. Aim for a hero pose that reads at thumbnail scale; keep small details subordinate.
- Construct custom paths with intentional tangents, silhouette changes, shape language and proportions. Use layered surfaces rather than a generic stroke around every object.
- Define a light source and perspective. Metal: narrow specular bands and darker reflected edges. Paper: crease lines, thickness and folded faces. Fabric: curved folds and softer contrast. Organic forms: irregular but purposeful contours and color variation. Plastic: controlled highlights. Flat vector: intentional solid shadow shapes instead of gradients.
- Choose per asset: editorial flat vector, dimensional vector, ornamental illustration, isometric, layered papercraft, character cartoon, botanical, retro, technical, or geometric. Do not repeat the palette, proportions, or motion pattern across unrelated concepts. No gratuitous text, background plate or logo.
- Detail is not a fixed path count. Add meaningful seams, edges, mechanical joints, leaf veins, ornaments, material highlights, etc. Remove noise that is illegible or distracting.

## Choreography design
Map actions to seconds rather than arbitrary percentages. Example 10s object interaction: 0–1.1 reveal, 1.1–2.1 prepare, 2.1–4.5 main event, 4.5–6.4 consequences, 6.4–8.2 readable hero pose with small follow-through, 8.2–10 reset. This is an example, not a universal timeline. A loop of a walking character needs a gait cycle; a blooming flower needs progressive opening; a mechanical assembly needs mating joints and lock timing. Use the brief to choose the structure.

Work from key poses, then fill transitions. Main actions should have a clear cause and effect. Anticipation precedes effort; impact produces a reaction at contact; residual vibration or cloth motion follows the action. Hold major poses long enough for recognition. Secondary motion should complement rather than compete. For heavy objects, accelerate with effort and settle firmly; for flexible material, offset recovery along the shape. Use motion arcs, asymmetric timing and restrained overshoot. Design different ease-in, ease-out, impact and recovery segments. Avoid one easing applied to the entire scene.

## Subject-specific motion vocabulary
| Subject | Primary motion | Supporting detail |
|---|---|---|
| Character or mascot | Jointed poses, gait, jump, expressive gesture | Eye tracking, eyelids, brow/mouth poses, hair, clothing, weight shifts, feet contact |
| Container, gift, envelope | Seal release, hinge, lid/flap, object emergence | Occlusion, curved trajectories, contact bounce, ribbon flex, glints |
| Machinery, architecture | Exploded parts align and join, lock or operate | True pivot, compression, mechanical play, material response |
| Plants, food, weaving | Progressive growth, fold, interlace, unfold | Continuous strips, connected veins, layered occlusion, tension |
| Finance or commerce | Objects exchange, chart builds, checkout succeeds | Coin weight, UI state, synchronized accents, clear result |
| Technology | Build, scan, signal flow, state change | Trace propagation, conditional pulses, localized emissive effects |
| Abstract graphics | Shape transformation, rhythm, directional composition | Geometric relationships, masked transitions, phase and velocity continuity |

## Physical consistency
Use separate groups for fixed position, hinge, local deformation and relative motion. Preserve attachments. A closed envelope flap covers the contents; an open flap clears the opening; coins must cross the opening before emerging. For a gift, release the ribbon before opening the lid. For a vehicle, wheels rotate with travel, with believable suspension and acceleration. For weaving, split layers or use masks for alternating over-under crossings; a flat texture reveal is not weaving. For characters, keep feet anchored during planted poses, make arm motion follow shoulder/elbow hierarchy, and blink with eyelid compression rather than flickering whole eyes. Pseudo-3D views should maintain coherent apparent depth; avoid unsupported perspective claims.

## Meaningful variety
A portfolio can mix character performance, mechanical assembly, organic deformation, stroke reveal, mask morphing, hand-crafted folding, staged interaction, kinetic diagrams, simulated gravity and fluid-like motion. Pick only what advances the brief. Never reuse identical scale/bounce timing for every asset. Repeated elements should vary their placement, timing, angle and recovery coherently rather than randomly.

## Commercial review
Check the strongest pose, action readability, object recognizability, safe space, absence of branding, opacity edges and usefulness over black, white and midtone backdrops. Avoid overlong idle sections and flashes. Do not promise stock acceptance or sales. Metadata, when separately requested, must describe what is actually visible; do not label a TSX file as encoded alpha-channel video or genuine 3D if it is not.


# TSX implementation and animation engineering

## Integration contract
Follow this interface and root structure. This is an integration example, not output artwork. Replace the sample name and implement the complete subject.

```tsx
import React, { useId } from "react";

interface AssetProps {
  className?: string;
  margin?: string;
}

export default function MotionAsset({ className, margin = "0%" }: AssetProps) {
  const uid = `motionAsset-${useId().replace(/[^a-zA-Z0-9_-]/g, "_")}`;
  const id = (name: string) => `${uid}-${name}`;
  return (
    <div className={className} style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "transparent", padding: margin, boxSizing: "border-box", overflow: "hidden" }}>
      <style>{`
        @keyframes motionAsset_demo { 0%,100% { opacity: 1; } 50% { opacity: .8; } }
        .motionAsset_demo { animation: motionAsset_demo 10s ease-in-out infinite; }
      `}</style>
      <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid meet" style={{ width: "100%", height: "100%", display: "block" }}>
        <defs>
          <linearGradient id={id("surface")} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#b2b2b2" />
          </linearGradient>
        </defs>
        <g className="motionAsset_demo"><circle cx="300" cy="300" r="45" fill={`url(#${id("surface")})`} /></g>
      </svg>
    </div>
  );
}
```
The demo is deliberately trivial; never return it as the finished asset. In production use asset-specific names, reusable geometry and complete motion. If instances can have different CSS parameters, scope the stylesheet to a unique local root selector or use CSS custom properties on each instance. `useId` must be called unconditionally at component top level. For SVG `href` use `#${id("shape")}`; for mask, filter, fill, clipPath use `url(#${id("...")})`. Avoid duplicate IDs across repeated instances. React SVG attributes use camelCase, e.g. `strokeWidth`, `stopColor`, `fillRule`, `clipPath`.

## Geometry and transforms
- Put fixed translation on an outer `<g transform="translate(...) ">` and CSS animated local motion on an inner group. CSS `transform` can override an SVG transform attribute on the same element; do not rely on both composing automatically.
- Specify `transform-box` and `transform-origin` deliberately. For a local pivot, place a wrapper at the pivot and draw geometry around local (0,0); on the animated group use a verified reference box and origin. For viewBox-based pivots, use `transform-box: view-box` and explicit coordinates relative to the appropriate SVG viewport. Use fill-box percentages only when the bounding box is stable. Validate with a visibly rotated pose.
- Use nested groups for translation, hinge, rotation, scale and deformation. Ensure child geometry follows parent motion without multiplying unwanted scale or rotation.
- For `d` interpolation, use compatible path commands/control point topology; verify browser support. Prefer nested articulated geometry, masks or explicit SVG `<animate>` with compatible `values`, `keyTimes`, `dur`, `repeatCount` when CSS interpolation is not reliable. Do not mix CSS and SMIL on the same property without verified composition. Do not claim a real cloth or physics simulation if approximating it with keyframes.
- Explicitly choose mask/clip units. Make filter regions sufficiently large for localized effects; avoid expensive global blur/filter surfaces. Use masks/clips when parts move behind each other. For apparent depth changes, use carefully coordinated foreground/back layers or masked segments, not impossible z-index on SVG groups.
- Use `pathLength` with matching dasharray/dashoffset for stroke reveals; avoid unexpected dash lengths. Use correct `gradientUnits` for gradients fixed in user space.

## Timeline engineering
- One master duration, e.g. 10s. Convert event seconds to percentages (`100 * seconds / duration`). Align related tracks at action/contact timestamps. Use local motion duration only when phase matches at the master boundary.
- CSS timing functions on a keyframe govern the outgoing interval. Choose different easing for preparation, launch, collision and settling. Avoid overshoot on opacity and mask parameters where invalid. Use `animation-fill-mode: both` or explicit base states to prevent unintended startup flashes.
- For deterministic stagger prefer different percentages within same-period tracks, negative offsets for pre-existing cyclic actions, or explicit phase calculations. Positive delays can leave a first-cycle mismatch; do not use them blindly. For secondary periodic motion use a period dividing master duration, or explicitly reset its position/velocity at the seam.
- At a transparent reset, ensure every visible element is truly transparent, including filters, particles and shadows. Do not accidentally hide a clipping flaw by fading the main object. If continuous, check matching start/end geometry and tangent direction. Avoid conflicting CSS animations on the same transform or opacity; separate groups instead.
- Use deterministic arrays/constants for repeated elements. No random on render, timers, effects that alter the clock, or animation triggered by user interaction. If CSS custom properties are inline, type them safely (e.g. `style={{ "--delay": "0.2s" } as React.CSSProperties}`). CSS variables should have valid units and fallback where needed.

## Preview and validation procedure (if available)
1. Type-check/compile the actual generated TSX in an isolated existing React environment; do not install dependencies without permission or claim compile success without evidence.
2. Mount with a parent of explicit square size. Confirm margin 0% and a nonzero margin. Mount two instances to detect duplicate SVG definitions and styling conflicts. Verify no console warnings or errors.
3. Inspect the canvas at 0%, 10%, 25%, 40%, 55%, 70%, 85%, 99%, and at specific contact/peak poses. If supported, pause animations and seek the animation timeline deterministically. CSS `getAnimations()` may not include SMIL; account for that if used.
4. Check the full sequence, not only a still screenshot. Inspect continuity, first-cycle startup, delayed tracks, layering, clipping and unintended intersections. Compare last/first frame and motion direction. Verify transparent corner pixels and alpha edges on light/dark backgrounds if capture exists.
5. Fix issues and deliver the single TSX source and, if requested/default and supported, the verified MOV via the separate renderer. If tools are unavailable, do a static audit and avoid making claims of execution. The code should remain runnable without the preview environment.

## Final checklist
- Valid TSX, no undefined variables, valid hooks and no unused imports where avoidable.
- Full geometry, no placeholder code, valid SVG references, unique key props in mapped arrays.
- Art direction coherent, main action communicates concept, timings and physics approximations believable.
- No full-frame backgrounds, no unintended clipping, no irrelevant text/branding.
- Loop phase and duration correct; root API unchanged; no component dependencies except React; renderer dependencies live separately.


# Deterministic square MOV alpha pipeline

## Contract
The animation source remains one complete React TSX file. Keep the existing optional className and margin props, 600 × 600 SVG coordinate system, detailed art direction, CSS keyframes, and transparent root. Export one cycle to 1080 × 1080 square pixels, 30 constant fps, MOV container, Apple ProRes 4444 (`prores_ks`, profile 4, `ap4h`), `yuva444p10le` encoder input, alpha enabled (`-alpha_bits 16`), no audio. The source screenshots are 8-bit RGBA; do not claim native 16-bit source precision. Duration defaults to 10 s (300 frames); honor brief duration in exact frame increments. The file is a single cycle; video playback looping is controlled by the editor, not the MOV container.

## Runtime and fallback
On activation, check whether the current environment can write TSX, execute Node.js with React, esbuild, Playwright and Chromium installed, execute ffmpeg/ffprobe with ProRes support, and return a binary MOV. A skill does not itself grant these capabilities. Gemini Apps may run in a restricted sandbox and internet-dependent scripts are not supported. Do not attempt package downloads inside a restricted skill environment. If all prerequisites are present, use the supplied script `scripts/render.js`. Otherwise, return the complete TSX with its filename and exact duration, and tell the user to run the bundled renderer locally. Never claim to have exported a file not created and checked. If asked for TSX only, skip rendering.

Local setup (one time, outside Gemini, in the extracted skill folder, with Node.js and FFmpeg/ffprobe already installed and on PATH):

```sh
npm install
npx playwright install chromium
```

Then run:

```sh
npm run render -- "HongbaoMoneyReveal.tsx" 9
```

Optionally specify a new output file as a third argument. The default is the source basename with `.mov`, in the same folder. Existing output is never overwritten. Run only trusted TSX code; it is executable. The renderer uses a temporary directory and deletes only its own temporary files. Local package installation may need internet; frame rendering itself does not. Use an installed Chromium by setting CHROMIUM_PATH if appropriate. On Windows use PowerShell `$env:CHROMIUM_PATH = 'C:\path\to\chrome.exe'` if needed.

## Capture and encoding
Mount the TSX in a transparent HTML document at 1080 × 1080 with deviceScaleFactor 1, no margins, and margin prop 0%. Bundle offline. Use the browser's actual SVG/CSS rendering, not raster approximations. Disable network requests. Pause CSS animations through Web Animations API and seek each to `i * 1000 / 30` milliseconds; preserve CSS phase offsets and avoid restarting tracks. If SMIL is used, pause and seek its SVG document time explicitly; verify it remains deterministic. Prefer CSS keyframes in new assets. Use no timers, random values or JS loops driving time. Wait for mounted SVG and stable animation registration. Capture each timestamp exactly once (0 <= i < N). Do not capture the duplicate frame at time T. PNG screenshots must use `omitBackground:true`, `animations:'allow'`; do not set animations disabled because that changes the pose. Do not use browser screen recording, chroma key, or matte removal. Retain semitransparent edges, shadows and glow.

Equivalent encoder command for a folder of PNGs named frame_000000.png onward:

```sh
ffmpeg -framerate 30 -start_number 0 -i frame_%06d.png -an -vf "scale=out_color_matrix=bt709,format=yuva444p10le" -c:v prores_ks -profile:v 4 -pix_fmt yuva444p10le -alpha_bits 16 -tag:v ap4h -colorspace bt709 -color_primaries bt709 -color_trc iec61966-2-1 output.mov
```

The Chromium input is sRGB; the encoder uses BT.709 YUV matrix and tags sRGB transfer. Verify appearance in the target editor; do not claim calibrated color matching without a test. Never switch to yuv444p10le (without 'a'), yuv420p, H.264, or a fully opaque matte to fix an error. Decoder output may report yuva444p12le or another alpha-capable format; it need not match the encoder input exactly.

## Quality checks
- Run ffprobe: width/height 1080, codec prores, tag ap4h, alpha-capable decoded pixel format, frame rate 30/1, expected frame count and duration. No audio. Do not infer alpha from extension or codec profile alone.
- Decode alpha samples with `alphaextract` and examine numeric pixel range at multiple timestamps. At least one meaningful pose must contain both near-zero alpha background and nonzero subject alpha. A fully transparent intentional entrance/exit is allowed. A uniformly opaque black or white canvas is not. Soft alpha should survive if the design uses it. A sampled check is not a proof of every frame.
- Inspect representative frames and composite over white, black and saturated colors when preview tooling is available. Check dark halos, edge clipping, object interpenetration, broken SVG IDs, readable main action and smooth loop. Compare last frame to frame zero in motion, not by requiring duplicate frames. Repair source and rerender if needed. Do not declare visual inspection unless done.
- The bundled renderer checks stream properties and nine decoded alpha sample times (or fewer for very short videos); it does not automatically certify art quality, exact color fidelity, or seamless visual motion. Return success only when it produces the MOV and validation passes. For stock submission, verify the final clip against current marketplace requirements independently.

References: https://playwright.dev/docs/api/class-page (screenshot omitBackground); https://ffmpeg.org/ffmpeg-codecs.html (ProRes); https://support.google.com/gemini/answer/17094296 (skill upload/runtime constraints).


## Bundled renderer source (save as scripts/render.js for local use)
```js
/* Local/offline runtime: npm dependencies and Chromium must already be installed. */
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { spawnSync } = require('node:child_process');
const { build } = require('esbuild');
const { chromium } = require('playwright');
const SIZE = 1080, FPS = 30;
function run(command, args, opts = {}) {
  const p = spawnSync(command, args, { maxBuffer: 32 * 1024 * 1024, ...opts });
  if (p.error) throw p.error;
  if (p.status !== 0) throw new Error(`${command}: ${p.stderr?.toString() || `exit ${p.status}`}`);
  return p.stdout;
}
async function main() {
  const [filename, durationArg = '10', outArg] = process.argv.slice(2);
  if (!filename) throw new Error('Usage: node scripts/render.js Asset.tsx 10 [Asset.mov]');
  const source = path.resolve(filename), seconds = Number(durationArg);
  const frames = Math.round(seconds * FPS);
  if (!fs.existsSync(source) || path.extname(source).toLowerCase() !== '.tsx') throw new Error('Provide an existing .tsx file.');
  if (!Number.isFinite(seconds) || seconds <= 0 || Math.abs(seconds * FPS - frames) > 1e-6) throw new Error('Duration must be positive and an exact multiple of 1/30 second.');
  const out = path.resolve(outArg || source.replace(/\.tsx$/i, '.mov'));
  if (!/\.mov$/i.test(out) || fs.existsSync(out)) throw new Error('Output must be a new .mov path (no overwrite).');
  fs.mkdirSync(path.dirname(out), {recursive:true});
  run('ffmpeg', ['-version']); run('ffprobe', ['-version']);
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'motion-alpha-'));
  let browser;
  try {
    const result = await build({ stdin: { contents: `import React from 'react'; import {createRoot} from 'react-dom/client'; import {flushSync} from 'react-dom'; import Asset from ${JSON.stringify(source.replace(/\\/g, '/'))}; flushSync(()=>createRoot(document.getElementById('root')).render(React.createElement(Asset,{margin:'0%'})));`, resolveDir: path.resolve(__dirname, '..'), loader: 'tsx' }, nodePaths:[path.resolve(__dirname,'../node_modules')], bundle: true, write: false, platform: 'browser', format:'iife', jsx:'automatic', define: {'process.env.NODE_ENV': '"production"'} });
    browser = await chromium.launch({headless:true, ...(process.env.CHROMIUM_PATH ? {executablePath:process.env.CHROMIUM_PATH} : {})});
    const page = await browser.newPage({viewport:{width:SIZE,height:SIZE},deviceScaleFactor:1,reducedMotion:'no-preference'});
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.route('**/*', route => route.abort());
    await page.setContent('<!doctype html><html><head><style>html,body,#root{margin:0;width:100%;height:100%;background:transparent;overflow:hidden}body{padding:0}</style></head><body><div id="root"></div></body></html>');
    await page.addScriptTag({content:result.outputFiles[0].text});
    await page.locator('#root svg').first().waitFor({state:'attached'});
    await page.evaluate(async () => {
      await document.fonts.ready;
      document.body.getBoundingClientRect();
      const animations = document.getAnimations();
      for (const a of animations) a.pause();
      await Promise.all(animations.map(a => a.ready));
      const svgRoots = [...document.querySelectorAll('svg')].filter(s => !s.ownerSVGElement);
      for (const svg of svgRoots) if (svg.pauseAnimations) svg.pauseAnimations();
      window.__motionSeek = ms => {
        for (const a of animations) a.currentTime = ms;
        for (const svg of svgRoots) if (svg.setCurrentTime) svg.setCurrentTime(ms/1000);
        document.body.getBoundingClientRect();
      };
      if (!animations.length && !document.querySelector('animate, animateTransform, animateMotion, set')) throw new Error('No seekable CSS or SVG animation found.');
    });
    for (let i = 0; i < frames; i++) {
      await page.evaluate(ms => window.__motionSeek(ms), i * 1000 / FPS);
      await page.screenshot({path:path.join(tmp,`frame_${String(i).padStart(6,'0')}.png`),type:'png',omitBackground:true,animations:'allow',scale:'css'});
      if (errors.length) throw new Error(errors.join('\n'));
      if ((i+1)%30===0 || i+1===frames) console.log(`Captured ${i+1}/${frames}`);
    }
    await browser.close(); browser = null;
    const mov = path.join(tmp,'render.mov');
    run('ffmpeg',['-hide_banner','-loglevel','error','-framerate',String(FPS),'-start_number','0','-i',path.join(tmp,'frame_%06d.png'),'-frames:v',String(frames),'-an','-vf','scale=out_color_matrix=bt709,format=yuva444p10le','-c:v','prores_ks','-profile:v','4','-pix_fmt','yuva444p10le','-alpha_bits','16','-tag:v','ap4h','-colorspace','bt709','-color_primaries','bt709','-color_trc','iec61966-2-1','-threads','4',mov]);
    const probe = JSON.parse(run('ffprobe',['-v','error','-select_streams','v:0','-show_streams','-of','json',mov]).toString()).streams[0];
    if (!probe || probe.codec_name!=='prores' || probe.codec_tag_string!=='ap4h' || probe.width!==SIZE || probe.height!==SIZE || !/^yuva/.test(probe.pix_fmt) || probe.r_frame_rate!=='30/1' || Number(probe.nb_frames)!==frames) throw new Error(`Unexpected output properties: ${JSON.stringify(probe)}`);
    // Decode actual alpha pixels at representative times, not just metadata.
    const indices = [...new Set(Array.from({length:9},(_,i)=>Math.round(i*(frames-1)/8)))];
    const filter = indices.map(i=>`eq(n\\,${i})`).join('+');
    const raw = run('ffmpeg',['-v','error','-i',mov,'-vf',`select=${filter},alphaextract,format=gray`,'-vsync','0','-f','rawvideo','-pix_fmt','gray','-threads','1','pipe:1']);
    if (raw.length!==indices.length*SIZE*SIZE) throw new Error('Decoded alpha sample count mismatch.');
    let transparent = false, visible = false, partial = false, mixedFrame = false;
    for(let i=0;i<indices.length;i++) {
      let min=255,max=0;
      for(const a of raw.subarray(i*SIZE*SIZE,(i+1)*SIZE*SIZE)) { min=Math.min(min,a);max=Math.max(max,a); if(a>1&&a<254) partial=true; }
      transparent ||= min<=1; visible ||= max>16; mixedFrame ||= min<=1&&max>16;
      console.log(`Alpha frame ${indices[i]}: min=${min}, max=${max}`);
    }
    if(!transparent || !visible || !mixedFrame) throw new Error('Alpha validation failed: no sampled frame contains both transparent background and visible artwork.');
    fs.copyFileSync(mov,out,fs.constants.COPYFILE_EXCL);
    console.log(JSON.stringify({output:out,width:SIZE,height:SIZE,fps:FPS,frames,duration:frames/FPS,codec:probe.codec_name,profile:probe.profile,pixelFormat:probe.pix_fmt,alphaSampled:true,partialAlphaObserved:partial},null,2));
  } finally {
    if(browser) await browser.close();
    fs.rmSync(tmp,{recursive:true,force:true});
  }
}
main().catch(e=>{console.error(e.message);process.exitCode=1;});
```

## Local package.json
```json
{
  "name": "motion-graphics-tsx-renderer",
  "version": "2.0.0",
  "private": true,
  "scripts": {"render": "node scripts/render.js"},
  "dependencies": {"esbuild": "^0.25.0", "playwright": "^1.51.0", "react": "^19.0.0", "react-dom": "^19.0.0"}
}
```
