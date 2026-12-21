import json,sys,hashlib,re
from playwright.sync_api import sync_playwright
out,port=sys.argv[1],sys.argv[2]
U=f'http://localhost:{port}/index.html'
JS="""()=>{const p=document.querySelector('.pant');const t=(p?p.innerText:'').replace(/\\u00a0/g,' ');
 return {t,h:p?p.innerHTML:'',g:(document.querySelector('.pgn')||{}).textContent||''}}"""
def sha(s):return hashlib.sha256(s.encode()).hexdigest()[:16]
def run(pw,doc,w,h):
    b=pw.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':w,'height':h})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto(U);pg.evaluate("localStorage.clear()")
    pg.goto(U+('#docente' if doc else '#nodocente'));pg.reload();pg.wait_for_timeout(200)
    R={}
    for bl in ('b1','b2','b3','b4'):
        pg.evaluate("(b)=>{localStorage.setItem('fq-ud3-modo','clase');localStorage.setItem('fq-ud3-pos-'+b,'0')}",bl)
        pg.goto(U+'#'+bl);pg.reload();pg.wait_for_timeout(300)
        seq=[];prev=None;same=0
        for k in range(500):
            s=pg.evaluate(JS)
            seq.append({'g':s['g'],'t':s['t'],'h':sha(s['h'])})
            if pg.is_disabled('[data-n=next]'):break
            pg.click('[data-n=next]',timeout=3000);pg.wait_for_timeout(70)
            n=pg.evaluate(JS)
            if n['h']==s['h'] and n['g']==s['g']:
                same+=1
                if same>=2:break
            else:same=0
        R[bl]=seq
        # guion docente
        pg.goto(U+'#'+bl+'-guion');pg.reload();pg.wait_for_timeout(400)
        R[bl+'-guion']=pg.evaluate("document.querySelector('#app').innerText.replace(/\\u00a0/g,' ')")
    R['errs']=errs
    b.close();return R
with sync_playwright() as pw:
    for doc in (1,0):
        for w,h in ((1905,945),(393,852)):
            R=run(pw,doc,w,h)
            json.dump(R,open(f'{out}/{"doc" if doc else "alu"}_{w}.json','w'),ensure_ascii=False)
            print(doc,w,{k:len(v) for k,v in R.items()},flush=True)
