"""Prueba la chuleta del docente: la app y chuleta.html a la vez. Uso, desde la raíz: python3 pruebas/chuleta.py ud4 b1,b2,b3,b4 [salida]
En cada página comprueba que la chuleta trae el texto de esa pulsación (el de chuleta-textos.js o, si no hay, el guion corto) y que lo anunciado como «Después» es lo que sale al avanzar."""
import sys,os,threading,functools,http.server
from playwright.sync_api import sync_playwright
ud,bl=sys.argv[1],sys.argv[2].split(',');out=sys.argv[3] if len(sys.argv)>3 else '/tmp/chuleta';os.makedirs(out,exist_ok=True)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
S=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=os.getcwd()));threading.Thread(target=S.serve_forever,daemon=True).start()
U=f'http://127.0.0.1:{S.server_port}/{ud}/index.html'
mal=[];er=[]
def ok(c,t):
    if not c:mal.append(t);print('MAL',t)
N=lambda t:t.replace('\u00a0',' ')
T="([i,k])=>{const x=((window.CHULETA||{})[i]||[])[k];return x?x.filter(l=>l[0]!=='!').map(l=>l.slice(2).replace(/\\*/g,'')).join(' '):null}"
V="()=>{const q=s=>document.querySelector(s);return{pg:q('#pg').textContent,ya:q('#ya .li')?[...document.querySelectorAll('#ya .li span')].map(e=>e.textContent).join(' '):q('#ya').textContent,sig:q('#sig').hidden?'':q('#sig').textContent,f:parseFloat(getComputedStyle(q('main')).getPropertyValue('--f')),cabe:q('main').scrollHeight<=q('main').clientHeight+1}}"
A="()=>{const n=+document.querySelector('.pgn').textContent,b=UDH.PG.busca(n),p=UDH.SESIONES.find(s=>s.id===b.sid).pantallas[b.j],d=document.createElement('div');d.innerHTML=(p.g||[])[b.k]||'';return{n,sid:b.sid,id:p.id,k:b.k,g:d.textContent}}"
with sync_playwright() as pw:
    exe=next((x for x in ('/usr/bin/google-chrome','/opt/pw-browsers/chromium') if os.path.isfile(x)),None)
    b=pw.chromium.launch(executable_path=exe,args=['--no-sandbox']);c=b.new_context(viewport={'width':1905,'height':1028});a=c.new_page()
    a.on('pageerror',lambda e:er.append(str(e)));a.goto(U+'#docente');a.evaluate("localStorage.setItem('fq-'+location.pathname.split('/')[1]+'-modo','clase')")
    a.goto('about:blank');a.goto(U+'#'+bl[0]);a.wait_for_timeout(300)
    with c.expect_page() as w:a.click('[data-n=chu]')
    h=w.value;h.on('pageerror',lambda e:er.append(str(e)));h.set_viewport_size({'width':1366,'height':650});h.wait_for_timeout(300)
    a.screenshot(path=out+'/app.png');fs=[]
    for k in bl:
        a.evaluate("k=>{localStorage.setItem('fq-'+location.pathname.split('/')[1]+'-pos-'+k,'0')}",k);a.goto('about:blank');a.goto(U+'#'+k);a.wait_for_timeout(250)
        ant=None;n=sin=0
        while True:
            x=a.evaluate(A);v=h.evaluate(V)
            if x['sid']!=k:break
            n+=1;ok(v['pg'].startswith(f"Pág. {x['n']} /"),f"{k} {x['n']}: pone {v['pg']}");t=h.evaluate(T,[x['id'],x['k']]);sin+=t is None;ok(N(v['ya'])==N(t or x['g'] or 'Sin guion en esta página.'),f"{k} {x['n']}: texto distinto")
            ok(v['cabe'],f"{k} {x['n']}: no cabe");fs.append((v['f'],x['n']))
            if ant is not None:ok(N(ant).endswith(N(x['g'] or 'Sin guion.')),f"{k} {x['n']}: «Después» anunciaba otra cosa")
            if n in(3,9,13,17):h.screenshot(path=f"{out}/{k}_{n}.png")
            ant=v['sig'];nx=a.query_selector('[data-n=next]')
            if nx.is_disabled():break
            nx.click();h.wait_for_timeout(50)
        print(k,'páginas',n,'sin texto largo',sin)
    print('letra mínima (px, pág.):',sorted(fs)[:4])
    # órdenes desde la chuleta, recarga de las dos, salida a la portada y cierre
    a.evaluate("k=>{localStorage.setItem('fq-'+location.pathname.split('/')[1]+'-pos-'+k,'1')}",bl[0]);a.goto('about:blank');h.wait_for_timeout(200);ok('Sin conexión' in h.evaluate(V)['ya'],'no avisa al salir la app')
    a.goto(U+'#'+bl[0]);h.wait_for_timeout(400);p0=a.evaluate(A)['n'];h.keyboard.press('ArrowRight');h.wait_for_timeout(200);ok(a.evaluate(A)['n']>p0,'la flecha no pasa página')
    h.click('[data-f=prev]');h.wait_for_timeout(200);ok(a.evaluate(A)['n']==p0,'Anterior no vuelve')
    h.reload();h.wait_for_timeout(600);ok(h.evaluate(V)['pg'].startswith(f"Pág. {a.evaluate(A)['n']} /"),'no se engancha al recargar')
    a.click('[data-n=home]');h.wait_for_timeout(200);ok('Entra en un bloque' in h.evaluate(V)['ya'],'no avisa en la portada')
    a.close();h.wait_for_timeout(300);ok('Sin conexión' in h.evaluate(V)['ya'],'no avisa al cerrar la app');h.screenshot(path=out+'/cerrada.png')
    # sin modo docente no hay botón ni canal
    q=c.new_page();q.goto(U+'#nodocente');q.goto('about:blank');q.goto(U+'#'+bl[0]);q.wait_for_timeout(300);ok(q.query_selector('[data-n=chu]') is None,'sale sin modo docente');h.wait_for_timeout(200);ok('Sin conexión' in h.evaluate(V)['ya'],'emite sin modo docente')
    b.close()
for e in er:print('ERROR JS',e)
print('AVISOS:',len(mal)+len(er));sys.exit(1 if mal or er else 0)
