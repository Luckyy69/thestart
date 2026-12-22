import sys
from PIL import Image, ImageDraw
o,c,w,fr=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),[int(x) for x in sys.argv[4].split(',')]
h=w*16//9;s=Image.new('RGB',(c*w,-(-len(fr)//c)*h));d=ImageDraw.Draw(s)
for i,f in enumerate(fr):
    p=(i%c*w,i//c*h);s.paste(Image.open('f/f_%03d.jpg'%f).convert('RGB').resize((w,h)),p);d.text((p[0]+3,p[1]+h-12),str(f),fill=(255,0,0))
s.save(o,quality=88)
