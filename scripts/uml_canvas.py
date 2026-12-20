"""Small SVG/PNG drawing helpers for repository-owned engineering diagrams."""
from html import escape
import io
from PIL import Image, ImageDraw, ImageFont


class Canvas:
    def __init__(self,w,h,title):
        self.image=Image.new('RGB',(w,h),'white');self.draw=ImageDraw.Draw(self.image)
        self.svg=[f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}"><title>{escape(title)}</title><rect width="{w}" height="{h}" fill="white"/>']

    def text(self,x,y,lines,size=22,bold=False,width=10000,background=False):
        lines=[lines] if isinstance(lines,str) else lines
        font=ImageFont.truetype('C:/Windows/Fonts/segoeuib.ttf' if bold else 'C:/Windows/Fonts/segoeui.ttf',size)
        for i,t in enumerate(lines):
            assert self.draw.textlength(t,font=font)<=width,(t,'label overflow')
            yy=y+(i-(len(lines)-1)/2)*(size+7)
            if background:
                tw=self.draw.textlength(t,font=font)+10
                self.draw.rectangle((x-tw/2,yy-size/2-3,x+tw/2,yy+size/2+3),fill='white')
                self.svg.append(f'<rect x="{x-tw/2}" y="{yy-size/2-3}" width="{tw}" height="{size+6}" fill="white"/>')
            self.draw.text((x,yy),t,font=font,fill='black',anchor='mm')
            self.svg.append(f'<text x="{x}" y="{yy}" font-family="Segoe UI,sans-serif" font-size="{size}" font-weight="{700 if bold else 400}" text-anchor="middle" dominant-baseline="central">{escape(t)}</text>')

    def box(self,x,y,w,h,fill='white',radius=0):
        self.draw.rounded_rectangle((x-w/2,y-h/2,x+w/2,y+h/2),radius=radius,fill=fill,outline='black',width=2)
        self.svg.append(f'<rect x="{x-w/2}" y="{y-h/2}" width="{w}" height="{h}" rx="{radius}" fill="{fill}" stroke="black" stroke-width="2"/>')

    def ellipse(self,x,y,w,h,fill='white'):
        self.draw.ellipse((x-w/2,y-h/2,x+w/2,y+h/2),fill=fill,outline='black',width=2)
        self.svg.append(f'<ellipse cx="{x}" cy="{y}" rx="{w/2}" ry="{h/2}" fill="{fill}" stroke="black" stroke-width="2"/>')

    def polygon(self,points,fill='white'):
        self.draw.polygon(points,fill=fill,outline='black',width=2)
        self.svg.append('<polygon points="'+' '.join(f'{x},{y}' for x,y in points)+f'" fill="{fill}" stroke="black" stroke-width="2"/>')

    def path(self,points,arrow=False,dashed=False):
        if dashed:
            for (x1,y1),(x2,y2) in zip(points,points[1:]):
                length=((x2-x1)**2+(y2-y1)**2)**0.5
                if not length:continue
                for start in range(0,int(length),15):
                    stop=min(start+8,length)
                    self.draw.line((x1+(x2-x1)*start/length,y1+(y2-y1)*start/length,x1+(x2-x1)*stop/length,y1+(y2-y1)*stop/length),fill='black',width=2)
        else:self.draw.line(points,fill='black',width=2)
        self.svg.append('<polyline points="'+' '.join(f'{x},{y}' for x,y in points)+'" fill="none" stroke="black" stroke-width="2"'+(' stroke-dasharray="8 7"' if dashed else '')+'/>')
        if arrow:
            (x0,y0),(x,y)=points[-2:];dx=0 if x==x0 else (1 if x>x0 else -1);dy=0 if y==y0 else (1 if y>y0 else -1)
            self.path([(x-dx*14-dy*7,y-dy*14+dx*7),(x,y),(x-dx*14+dy*7,y-dy*14-dx*7)])

    def actor(self,name,x,y):
        self.ellipse(x,y-40,28,28);self.path([(x,y-26),(x,y+20)])
        self.path([(x-27,y-6),(x+27,y-6)])
        self.path([(x-25,y+50),(x,y+20),(x+25,y+50)])
        self.text(x,y+78,name,21,True,width=280)

    def result(self):
        b=io.BytesIO();self.image.save(b,format='PNG')
        return ('\n'.join(self.svg+['</svg>'])+'\n').encode('utf-8'),b.getvalue()
