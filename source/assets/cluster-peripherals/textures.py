from PIL import Image,ImageDraw,ImageFont
import json
rows=[['esc']+['F'+str(i) for i in range(1,13)]+['⏏'],list('`1234567890-=')+['delete'],['tab']+list('QWERTYUIOP[]')+['\\'],['caps lock']+list("ASDFGHJKL;'")+['return'],['shift']+list('ZXCVBNM,./')+['shift'],['fn','control','option','⌘','','⌘','option','←','↑','→']]
widths=[[1.5]+[1]*12+[1.5],[1]*13+[2],[1.5]+[1]*12+[1.5],[1.75]+[1]*11+[2.25],[2.25]+[1]*10+[2.75],[1,1.25,1.25,1.25,4.75,1.25,1.25,1,1,1]]
im=Image.new('RGB',(2240,1024),'#b8bdc0');d=ImageDraw.Draw(im);keys=[]
for j,row in enumerate(rows):
 x=5
 for label,u in zip(row,widths[j]):
  w=u*18; y=12 if j==0 else 28+(j-1)*19
  def key(X,Y,W,H,L):
   keys.append([X-140,64-Y,W,H])
   for m,col in [(1,'#7d8387'),(.45,'#4d5356'),(0,'#f6f7f5')]:
    d.rounded_rectangle([(X-W/2-m)*8,(Y-H/2-m)*8,(X+W/2+m)*8,(Y+H/2+m)*8],radius=13,fill=col)
   font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',32 if len(L)==1 else 20)
   d.text((X*8,Y*8),L,font=font,fill='#3c4348',anchor='mm')
  if j==5 and label=='↑':
   key(x+w/2,y-4.5,w-2,7,'↑');key(x+w/2,y+4.5,w-2,7,'↓')
  else:key(x+w/2,y,w-2,11 if not j else 10,label) if not j else key(x+w/2,y,w-2,16,label)
  x+=w
im.save('kb.jpg',quality=97,subsampling=0);json.dump(keys,open('keys.json','w'))
im=Image.new('RGB',(300,568),'#eceeed');d=ImageDraw.Draw(im)
d.rounded_rectangle((143,62,157,148),6,fill='#535b60');d.line((150,0,150,180),fill='#9ca4a7',width=2)
for j in range(68,143,6):d.line((145,j,155,j),fill='#929a9e',width=2)
d.rounded_rectangle((133,181,167,185),2,fill='#b2b7b8')
im.save('mouse.jpg',quality=96)
