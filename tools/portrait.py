"""Profil fotografini blok verisine cevirir -> assets/js/portrait.js
x,y,z,derinlik,r,g,b (7 bayt) x N, base64."""
import base64, sys, math
from pathlib import Path
from PIL import Image, ImageDraw
R=Path(__file__).resolve().parent.parent
im=Image.open(R/'tools/src/avatar.jpg').convert('RGB')
G=72; c=460/G
poly=[(36,460),(42,400),(60,368),(98,345),(122,325),(140,303),(174,292),(163,268),(152,250),(138,246),(130,205),(142,186),(136,165),(113,150),(116,120),(120,92),(150,84),(166,66),(178,50),(192,58),(240,56),(252,68),(272,60),(292,66),(300,90),(326,88),(326,112),(341,136),(330,170),(322,192),(331,205),(325,250),(306,262),(296,292),(326,300),(346,328),(386,350),(410,374),(428,400),(434,460)]
S=8
m=Image.new('L',(460*2,460*2)); ImageDraw.Draw(m).polygon([(x*2,y*2) for x,y in poly],fill=255)
m=m.resize((G,G),Image.BOX); M=[[m.getpixel((x,y))>120 for x in range(G)] for y in range(G)]
def dist(x,y):
    d=99
    for j in range(G+1):          # alt kenar acik: dibi sinir sayma
        for i in range(-1,G+1):
            if j>=G: continue
            if not(0<=i<G) or not M[j][i]: d=min(d,math.hypot(i-x,j-y))
    return d
Z=[[0]*G for _ in range(G)]
for y in range(G):
    for x in range(G):
        if not M[y][x]: continue
        z=3.1*math.sqrt(min(dist(x,y),17))
        px,py=(x+.5)*c,(y+.5)*c
        if py>300: z=min(z,8)+ (1 if 150<px<310 else 0)
        if py>315 and 195<px<275: z-=1.5
        if py<170 and not(180<px<300 and 150<py): z+=2
        if 144<px<322 and 190<py<248: z+=3
        if 218<px<246 and 235<py<265: z+=3
        Z[y][x]=round(z)
out=bytearray(); n=0
for y in range(G):
    for x in range(G):
        if not M[y][x]: continue
        b=im.crop((round(x*c)+1,round(y*c)+1,round((x+1)*c)-1,round((y+1)*c)-1)).resize((1,1),Image.BOX).getpixel((0,0))
        nb=[Z[j][i] if 0<=i<G and 0<=j<G and M[j][i] else 0 for i,j in((x-1,y),(x+1,y),(x,y-1),(x,y+1))]
        d=max(5,min(Z[y][x]-min(nb)+2,24))
        out+=bytes([x,y,Z[y][x],d,*b]); n+=1
(R/'assets/js/portrait.js').write_text(f'export const G={G};export const P="{base64.b64encode(out).decode()}";\n')
print(n,len(out))
if len(sys.argv)>1:
    v=Image.new('RGB',(G,G),(240,40,60))
    for y in range(G):
        for x in range(G):
            if M[y][x]: v.putpixel((x,y),im.resize((G,G),Image.BOX).getpixel((x,y)))
    a=Image.new('RGB',(1380,460)); a.paste(im,(0,0)); a.paste(v.resize((460,460),0),(460,0))
    zz=Image.new('L',(G,G)); [zz.putpixel((x,y),Z[y][x]*12) for y in range(G) for x in range(G)]
    a.paste(zz.resize((460,460),0).convert('RGB'),(920,0)); a.save(sys.argv[1])
