"""Recorre bloques de la UD6 en modo Clase y avisa de errores, desbordes y ajuste pequeño. Uso, desde la raíz del repositorio:
   python3 pruebas/ud6.py b3 [salida] [--capturas] [--alumno]     (varios bloques: b1,b2; todos: todos)
Tamaños 1905×1028 y 393×852. En modo docente se saltan las pantallas alu:1; con --alumno se recorren todas.
El aviso de «unidad sin empezar» (actual.js) se anula aquí; lo comprueba pruebas/actual.py.
pruebas/conocidos.txt lista avisos ya vistos que no cuentan, uno por línea y tal como salen («1905 b5 97 ajuste 0.75»)."""
import sys,os,re,threading,functools,http.server
from playwright.sync_api import sync_playwright
A=[a for a in sys.argv[1:] if not a.startswith('--')];bl=A[0].split(',');out=A[1] if len(A)>1 else '/tmp/ud6';CAP='--capturas' in sys.argv;ALU='--alumno' in sys.argv
os.makedirs(out,exist_ok=True)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
S=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=os.getcwd()));threading.Thread(target=S.serve_forever,daemon=True).start()
U=f'http://127.0.0.1:{S.server_port}/ud6/index.html'
JS="""()=>{const p=document.querySelector('.pant'),b=p.querySelector('.pbody'),f=parseFloat(getComputedStyle(b).getPropertyValue('--fit'))||1,W=innerWidth;
 const fuera=[...b.querySelectorAll('*')].filter(e=>{if(e.closest('.fgm,.scroll')||e.closest('svg')&&e.tagName!=='svg')return false;const r=e.getBoundingClientRect();return r.width&&r.right>W+2}).length;
 return{ses:UDH.vars.ruta.ses,g:(p.querySelector('.pgn')||{}).textContent||'',t:(p.querySelector('h1')||{}).textContent||'',f,fuera,alto:b.scrollHeight>b.clientHeight+3,txt:b.innerText,h:b.innerHTML}}"""
bad=0
CON=set(open('pruebas/conocidos.txt',encoding='utf-8').read().split('\n')) if os.path.exists('pruebas/conocidos.txt') else set()
with sync_playwright() as pw:
    exe=next((x for x in ('/usr/bin/google-chrome','/opt/pw-browsers/chromium') if os.path.isfile(x)),None)
    b=pw.chromium.launch(executable_path=exe,args=['--no-sandbox'])
    for w,h in ((1905,1028),(393,852)):
        c=b.new_context(viewport={'width':w,'height':h});c.route('**/tempo/data/indice.json',lambda r:r.fulfill(json={'uds':[]}));pg=c.new_page();er=[]
        pg.on('pageerror',lambda e:er.append(str(e)));pg.on('console',lambda m:er.append(m.text) if m.type=='error' and '404' not in m.text else None)
        pg.goto(U+('#nodocente' if ALU else '#docente'));pg.wait_for_timeout(200)
        if bl==['todos']:bl=pg.evaluate("UDH.SESIONES.map(s=>s.id)")
        for k in bl:
            if not pg.evaluate("k=>UDH.SESIONES.some(s=>s.id===k)",k):print(k,'no está registrado');bad+=1;continue
            pg.evaluate("k=>{localStorage.setItem('fq-ud6-modo','clase');localStorage.setItem('fq-ud6-pos-'+k,'0')}",k)
            pg.goto('about:blank');pg.goto(U+'#'+k);pg.wait_for_timeout(300);n=0;visto=set()
            for i in range(400):
                s=pg.evaluate(JS);av=[]
                if s['ses']!=k:break
                n+=1
                if s['fuera']:av.append(f"{s['fuera']} elementos fuera de ancho")
                if w>1000 and (s['f']<.8 or s['alto']):av.append(f"ajuste {s['f']}"+(' y no cabe' if s['alto'] else ''))
                m=re.search(r'undefined|NaN|\ufffd|.{0,20}[×÷].{0,20}|.{0,20}\d ?/ ?\d(?!\d* / \d+,).{0,20}',s['txt'])
                if m:av.append('texto «'+m.group(0)+'»')
                z=(s['t'],'; '.join(av))
                if av and z not in visto:visto.add(z);con=f"{w} {k} {s['g']} {z[1]}" in CON;bad+=not con;print(w,k,'pág.',s['g'],s['t'],'→',z[1],'(conocido)' if con else '')
                if CAP:pg.wait_for_timeout(350);pg.screenshot(path=f"{out}/{k}_{w}_{n:03d}.png")
                # primero los pasos del ejercicio y después Siguiente
                paso=pg.query_selector('.pnav [data-e="n"]')
                if paso and paso.is_visible() and paso.is_enabled():
                    paso.click();pg.wait_for_timeout(60)
                    if pg.evaluate(JS)['h']!=s['h']:continue
                nx=pg.query_selector('[data-n=next]')
                if not nx or nx.is_disabled():break
                nx.click();pg.wait_for_timeout(90)
                z=pg.evaluate(JS)
                if z['h']==s['h'] and z['g']==s['g']:break
            print(w,k,'pulsaciones',n)
        for e in er:bad+=1;print(w,'ERROR JS',e)
        c.close()
    b.close()
print('AVISOS:',bad);sys.exit(1 if bad else 0)
