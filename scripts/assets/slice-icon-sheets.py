"""Usage: python scripts/assets/slice-icon-sheets.py Updatedassets.zip manifest.json"""
from pathlib import Path
import io,json,sys,zipfile
import numpy as np
from scipy import ndimage as nd
from PIL import Image
z=zipfile.ZipFile(sys.argv[1])
review=Path('docs/upgrade')
sheets=json.load(open(sys.argv[2]))['sheets']
boards={};miss=[]
for s,i in zip(sheets,[*range(72,30,-1),None,30,29,28,27,19,18,17,16],strict=True):
 # The supplied business board combines 03 and 04, with a final row of three.
 if i is None:continue
 if s['id']=='icons-business-03':s['tools']+=next(b['tools'] for b in sheets if b['id']=='icons-business-04')
 im=Image.open(io.BytesIO(z.read(z.infolist()[i]))).convert('RGB')
 im.thumbnail((1000,1000));a=np.asarray(im).astype(float)
 d=np.linalg.norm(a-np.median(a[:6],axis=(0,1)),axis=2)
 labels,n=nd.label(d>76)
 boxes=[(x.start,y.start,x.stop,y.stop) for y,x in nd.find_objects(labels) if min(x.stop-x.start,y.stop-y.start)>im.width*.124]
 boxes.sort(key=lambda b:b[1])
 count=len(s['tools'])
 # The first image-05 tile shows conversion from transparency. The other three are variants.
 if s['id']=='icons-image-05' and len(boxes)==4:boxes=sorted(boxes)[:1]
 if len(boxes)!=count:
  # Retry with brighter threshold to separate overlapping glows.
  for t in [98,115,135]:
   l,n=nd.label(d>t)
   b=[(x.start,y.start,x.stop,y.stop) for y,x in nd.find_objects(l) if min(x.stop-x.start,y.stop-y.start)>im.width*.135]
   if len(b)==count:boxes=sorted(b,key=lambda r:r[1]);break
 if len(boxes)!=count or any(max(x2-x,y2-y)>1.45*min(x2-x,y2-y) for x,y,x2,y2 in boxes):
  miss.append([s['id'],len(boxes),count]);continue
 ordered=sum([sorted(boxes[k:k+4]) for k in range(0,count,4)],[])
 for id,box in zip(s['tools'],ordered):
  tile=im.crop(box).convert('RGBA');x,y,r,b=box
  mask=d[y:b,x:r];alpha=nd.binary_fill_holes(mask>65)
  tile.putalpha(Image.fromarray((alpha*255).astype('uint8')))
  tile=tile.resize((192,192),Image.Resampling.LANCZOS)
  p=Path('public/assets/tool-icons/'+id+'.webp');p.parent.mkdir(exist_ok=True,parents=True);tile.save(p,quality=82,method=1)
  boards.setdefault(id.split('/')[0],[]).append(tile)
for cat,tiles in boards.items():
 page=Image.new('RGB',(480,48*((len(tiles)+9)//10)),'#101b32')
 for i,im in enumerate(tiles):page.paste(im.resize((46,46)),(i%10*48,i//10*48),im.resize((46,46)))
 page.save(review/('icon-review-'+cat+'.png'))
print(sum(map(len,boards.values())),miss)
(review/'unmatched.json').write_text(json.dumps(miss))

