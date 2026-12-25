"""Favicon, uygulama ikonları ve profil görseli."""
from pathlib import Path
from PIL import Image, ImageDraw
R=Path(__file__).resolve().parent.parent; I=R/'assets/icons'; M=R/'assets/img'; I.mkdir(exist_ok=True); M.mkdir(exist_ok=True)
a=Image.open(R/'tools/src/avatar.jpg').convert('RGB')
a.save(M/'kunarimew.jpg',quality=92); a.save(M/'kunarimew.webp',quality=90)
face=a.crop((92,38,362,308))
face.resize((96,96),Image.LANCZOS).save(M/'kunarimew-96.webp',quality=90)
def rounded(im,s,r):
    q=im.resize((s*4,s*4),Image.LANCZOS).convert('RGBA'); m=Image.new('L',(s*4,s*4)); ImageDraw.Draw(m).rounded_rectangle((0,0,s*4-1,s*4-1),r*s*4,fill=255); q.putalpha(m)
    return q.resize((s,s),Image.LANCZOS)
rounded(face,192,.18).save(I/'icon-192.png'); rounded(face,512,.18).save(I/'icon-512.png')
a.resize((512,512),Image.LANCZOS).save(I/'icon-maskable-512.png')
face.resize((180,180),Image.LANCZOS).save(I/'apple-touch-icon.png')
small=a.crop((112,66,342,296))
f=[rounded(small,s,.18) for s in (48,32,16)]
f[0].save(R/'favicon.ico',sizes=[(48,48),(32,32),(16,16)],append_images=f[1:])
