#!/usr/bin/env python3
"""Orbe CRM : audit de contraste sur le rendu réel (texte masqué, fond échantillonné, ratio WCAG).

Lancer : python collections/themes/orbe-crm/files/tests/contrast.py  (CHROMIUM_PATH facultatif)
"""
import os,re,sys,tempfile
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright
U=(Path(__file__).resolve().parents[1] / "prototype.html").as_uri()
TMP=os.path.join(tempfile.gettempdir(),"orbe-bg.png")
def L(c):
    f=lambda v:(v/255)/12.92 if v/255<=0.03928 else ((v/255+0.055)/1.055)**2.4
    return .2126*f(c[0])+.7152*f(c[1])+.0722*f(c[2])
ROUTES=["overview","analytics","notifications","automations","calendar","messages","invoices","team","settings","pipeline","contacts","tasks"]
res=[]
with sync_playwright() as p:
    exe=os.environ.get("CHROMIUM_PATH"); b=p.chromium.launch(**({"executable_path":exe} if exe else {}))
    for env in ["room","studio","dusk"]:
      for vp in [(1440,900),(1280,720)]:
        c=b.new_context(viewport={"width":vp[0],"height":vp[1]});q=c.new_page()
        q.goto(U);q.evaluate(f"localStorage.setItem('orbe:env',JSON.stringify('{env}'))")
        for r in ROUTES:
            q.goto(U+"#"+r);q.reload();q.wait_for_timeout(2300);q.mouse.move(2,2)
            items=q.evaluate("""(()=>{const out=[];const w=document.createTreeWalker(document.querySelector('#win'),NodeFilter.SHOW_TEXT);let n;
              while(n=w.nextNode()){const t=n.textContent.trim();if(!t)continue;const e=n.parentElement;if(e.closest('.sheet,.mail,.qt.on,.tile[aria-pressed=true],.btn.pri,.btn.ok,.chip[aria-pressed=true],.bub.me,.cover,.live,.wk-h button[aria-pressed=true],.ev,.sr-only,.av,.u,.bdg,.send,.fab,.envb'))continue;
               const r=document.createRange();r.selectNodeContents(n);const b=r.getBoundingClientRect();const v=document.querySelector('#view').getBoundingClientRect();
               if(b.width<2||b.top<0||b.bottom>innerHeight)continue; if(e.closest('#view')&&(b.top<v.top||b.bottom>v.bottom))continue;
               const cs=getComputedStyle(e);if(e.closest('[disabled]'))continue;out.push({x:b.left,y:b.top,w:b.width,h:b.height,c:cs.color,t:t.slice(0,24)})}return out})()""")
            q.add_style_tag(content="#win *{color:transparent!important;transition:none!important} #win svg{visibility:hidden!important} .card::before{display:none!important} #win .ws-thumb::after{display:none}")
            q.wait_for_timeout(120);q.screenshot(path=TMP);im=Image.open(TMP).convert("RGB")
            for it in items:
                m=re.findall(r"[\d.]+",it["c"]);fg=[float(v) for v in m[:3]];a=float(m[3]) if len(m)>3 else 1
                pts=[(int(it["x"]+it["w"]*k),int(it["y"]+it["h"]*j)) for k in (0.15,0.5,0.85) for j in (0.3,0.7)]
                bgs=[im.getpixel((min(max(x,0),vp[0]-1),min(max(y,0),vp[1]-1))) for x,y in pts]
                bg=[sum(v[i] for v in bgs)/len(bgs) for i in range(3)]
                col=[fg[i]*a+bg[i]*(1-a) for i in range(3)]
                la,lb=sorted([L(col),L(bg)],reverse=True);res.append(((la+.05)/(lb+.05),it["t"],env,vp[0],r))
        c.close()
res.sort()
print("texts measured:",len(res)); print("min:",[ (round(a,2),t,e,w,r) for a,t,e,w,r in res[:10]])
from collections import Counter
print(Counter(t for a,t,e,w,r in res if a<4.5).most_common(25))
print("share >=4.5:", round(sum(1 for x in res if x[0]>=4.5)/len(res)*100,1))
