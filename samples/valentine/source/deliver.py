"""Export with Motion by Zeco. Use the decoder pass for proofs and silent previews."""
from pathlib import Path
from PIL import Image, ImageChops, ImageStat
import export_alpha as native
import argparse,json,sys,subprocess
o=Path(__file__).resolve().parents[1]
args=argparse.ArgumentParser()
args.add_argument('frames',type=Path)
args.add_argument('--bin',type=Path)
opt=args.parse_args()
ff=native.executable('ffmpeg',opt.bin)
probe=native.executable('ffprobe',opt.bin)
mov=o/'ValentineFrame-1s.mov'
mp4=o/'ValentineFrame-1s-preview.mp4'
N=360
def validate(file,size):
 streams=json.loads(subprocess.check_output([probe,'-v','error','-show_entries','stream=codec_type,codec_name,width,height,nb_frames,avg_frame_rate,duration,pix_fmt','-of','json',str(file)]))['streams']
 assert len(streams)==1
 s=streams[0]
 assert s['codec_type']=='video' and int(s['nb_frames'])==N and float(s['duration'])==12 and s['width']==1080 and s['height']==size and s['avg_frame_rate']=='30/1'
 return s
small=[];margins=[];empty=[];levels=[]
read=native.get_png
enc=None
def analyze(pipe):
 global enc
 im=read(pipe)
 if im is None:return None
 if enc is None:
  enc=subprocess.Popen([ff,'-v','error','-y','-framerate','30','-c:v','png','-f','image2pipe','-i','pipe:0','-an','-c:v','libx264','-pix_fmt','yuv420p','-preset','veryfast','-threads','4','-crf','15','-movflags','+faststart',str(mp4)],stdin=subprocess.PIPE)
 i=len(small)
 assert im.size==(1080,1920)
 assert im.getchannel('A').crop((190,345,890,1575)).getbbox() is None, ('Opening obstruction',i)
 box=im.getbbox()
 if not box:empty.append(i)
 else:
  x,y,r,b=box;margins.append((x,y,1080-r,1920-b))
 if i in (0,1,2,357,358,359):levels.append([i,im.getchannel('A').getextrema()[1]])
 if i==18:native.on_color(im,'#fff6ec').save(o/'Light.png')
 if i==344:native.on_color(im,'#24192e').save(o/'Dark.png')
 thumb=im
 native.on_color(thumb,'#24192e').save(enc.stdin,format='PNG',compress_level=1)
 small.append(thumb.resize((432,768),Image.Resampling.LANCZOS))
 if len(small)%30==0:print('Decoded',len(small),flush=True)
 return im
native.get_png=analyze
sys.argv=['export_alpha.py',str(opt.frames),str(mov),'--frames',str(N),'--fps','30','--clear-ends']
if opt.bin:sys.argv+=['--bin',str(opt.bin)]
try:
 native.main()
finally:
 if enc:
  enc.stdin.close()
  ret=enc.wait()
assert ret==0 and len(small)==N and empty==[0,359]
report={'master':validate(mov,1920),'preview':validate(mp4,1920),'audio_streams':0,'min_margins_LTRB':list(map(min,zip(*margins))),'transparent_frames':empty,'alpha_ends':levels,'clear_rect':[190,345,890,1575]}
ms=[round((i+1)*1000/30)-round(i*1000/30) for i in range(N)]
webp=o/'ValentineFrame-1s.webp'
small[0].save(webp,save_all=True,append_images=small[1:],duration=ms,loop=0,quality=94,method=2)
with Image.open(webp) as im:
 duration=0
 for i in range(im.n_frames):
  im.seek(i);im.load();duration+=im.info['duration']
 assert duration==12000 and im.info['loop']==0
 report['webp_duration_ms']=duration
(o/'verification.json').write_text(json.dumps(report,indent=2))
print(report)
