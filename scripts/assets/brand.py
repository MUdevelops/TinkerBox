"""Run from project root with Updatedassets.zip as first argument."""
from PIL import Image,ImageOps
from pathlib import Path
import zipfile,sys,io,numpy as np
z=zipfile.ZipFile(sys.argv[1])
def source(i):return Image.open(io.BytesIO(z.read(z.infolist()[i]))).convert('RGBA')
a=Path('public/assets')
def save(im,name,w=1400):
 p=a/(name+'.webp');p.parent.mkdir(exist_ok=True,parents=True)
 im.thumbnail((w,w),Image.Resampling.LANCZOS);im.save(p,quality=82,method=2)
for i,name in [(0,'text'),(1,'data'),(2,'code'),(3,'media'),(4,'image'),(5,'pdf'),(75,'files'),(76,'social'),(77,'business'),(78,'security'),(79,'calc'),(80,'design')]:
 save(source(i),'categories/'+name,1024)
for i,name in [(6,'scene-404'),(8,'divider-workbench'),(9,'bg-bokeh-dark'),(11,'hero-main'),(73,'og-share')]:save(source(i),'hero/'+name)
for i,name in [(20,'logo-mono-white'),(21,'favicon-maskable'),(22,'favicon-master'),(23,'logo-stacked'),(24,'logo-primary-light'),(25,'logo-primary-dark'),(26,'logo-mark')]:
 im=source(i);save(im.crop(im.getbbox()),'brand/'+name,600)
for i,cols,rows,name in [(7,3,2,'brand/pose')]:
 im=source(i);w,h=im.width/cols,im.height/rows
 for k in range(cols*rows):
  x,y=k%cols*w,k//cols*h
  tile=im.crop((x,y,x+w,y+h));rgb=np.array(tile)[:,:,:3].astype(float)
  diff=np.linalg.norm(rgb-np.median(rgb[:5],axis=(0,1)),axis=2)
  from scipy.ndimage import binary_fill_holes
  tile.putalpha(Image.fromarray((np.maximum(binary_fill_holes(diff>47),np.clip((diff-25)/30,0,1))*255).astype('uint8')))
  save(tile.crop(tile.getbbox()),name+'-'+str(k),320)
for name,size in [('icon-192',192),('icon-512',512),('icon-maskable',512),('apple-touch-icon',180),('icon-32',32)]:
 source(21 if name=='icon-maskable' else 22).resize((size,size),Image.Resampling.LANCZOS).save('public/'+name+'.png')
source(22).save('src/app/favicon.ico',sizes=[(16,16),(32,32),(48,48)])
og=ImageOps.fit(source(73),(1200,630));logo=source(25);logo.thumbnail((505,180));og.alpha_composite(logo,(32,240));og.convert('RGB').save('public/og.png',optimize=True)

