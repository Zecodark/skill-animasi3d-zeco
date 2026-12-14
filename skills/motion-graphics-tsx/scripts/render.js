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
