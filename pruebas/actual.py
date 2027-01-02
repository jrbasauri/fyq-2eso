"""Unidad que se está dando (actual.js): resalte en portada y temporización, y aviso en las unidades sin empezar.
Uso, desde la raíz: python3 pruebas/actual.py [carpeta de capturas] [--ancho=393]. Sin actual.js no comprueba nada.
El número se simula, así que sigue valiendo al cambiar de unidad."""
import sys,os,json,threading,functools,http.server
from playwright.sync_api import sync_playwright
if not os.path.exists('actual.js'):print('No hay actual.js');sys.exit(0)
P=[a for a in sys.argv[1:] if a[:2]!='--'];out=P[0] if P else '';solo=[int(a[8:]) for a in sys.argv if a.startswith('--ancho=')]
if out:os.makedirs(out,exist_ok=True)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
S=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=os.getcwd()));threading.Thread(target=S.serve_forever,daemon=True).start()
R=f'http://127.0.0.1:{S.server_port}/';mal=[]
D=json.load(open('tempo/data/indice.json',encoding='utf-8'))
def ok(v,t):
    print('ok ' if v else 'MAL',t)
    if not v:mal.append(t)
with sync_playwright() as pw:
    exe=next((x for x in ('/usr/bin/google-chrome','/opt/pw-browsers/chromium') if os.path.isfile(x)),None)
    b=pw.chromium.launch(executable_path=exe,args=['--no-sandbox'])
    for w,h in ((1905,1028),(393,852)):
        if solo and w not in solo:continue
        def abre(ruta,n=4,oscuro=False,estado=200):
            c=b.new_context(viewport={'width':w,'height':h},color_scheme='dark' if oscuro else 'light');pg=c.new_page()
            pg.on('pageerror',lambda e:ok(False,f'{w} {ruta} error: {e}'))
            c.route('**/tempo/data/indice.json',lambda r:r.fulfill(status=estado,json={**D,'actual':n}))
            pg.goto(R+ruta);pg.wait_for_timeout(500);return pg
        def foto(pg,k):
            ancho=pg.evaluate('document.documentElement.scrollWidth<=innerWidth');ok(ancho,f'{w} {k}: cabe a lo ancho')
            if out:pg.screenshot(path=f'{out}/{k}_{w}.png')
        A='dialog.avud'
        pg=abre('');ok(pg.locator('.u.hoy').count()==1 and 'Unidad 4' in pg.locator('.u.hoy').text_content(),f'{w} portada: resaltada la 4');foto(pg,'portada')
        pg.click('a[href="ud5/"]');pg.wait_for_timeout(500);ok(pg.locator(A).is_visible(),f'{w} UD5 desde la portada: aviso');foto(pg,'aviso')
        ok(pg.evaluate("document.activeElement.textContent")=='Ir a la unidad 4',f'{w} aviso: el foco está en volver')
        pg.locator(A+' button').click();pg.wait_for_timeout(100);ok(pg.locator(A).count()==0 and '/ud5/' in pg.url,f'{w} aviso: deja entrar')
        pg=abre('ud5/#b1');pg.locator(A+' a').click();pg.wait_for_url('**/ud4/');pg.wait_for_timeout(400);ok(pg.locator(A).count()==0,f'{w} enlace directo a un bloque: avisa y lleva a la UD4, sin aviso allí')
        pg=abre('ud5/');pg.keyboard.press('Escape');pg.wait_for_timeout(100);ok(pg.locator(A).count()==0,f'{w} aviso: se cierra con Escape')
        foto(abre('ud5/',oscuro=True),'aviso_oscuro')
        pg=abre('ud5/#docente');ok(pg.locator(A).count()==0,f'{w} docente: sin aviso')
        pg=abre('ud5/',5);ok(pg.locator(A).count()==0,f'{w} dando la 5: la UD5 no avisa')
        pg=abre('ud5/',estado=500);ok(pg.locator(A).count()==0,f'{w} sin datos: la UD5 no avisa')
        if os.path.isdir('ud6'):
            pg=abre('');pg.click('a[href="ud6/"]');pg.wait_for_timeout(500);ok(pg.locator(A).is_visible(),f'{w} UD6 desde la portada: aviso')
            pg=abre('ud6/',6);ok(pg.locator(A).count()==0,f'{w} dando la 6: la UD6 no avisa')
        pg=abre('',5);ok('Unidad 5' in pg.locator('.u.hoy').text_content(),f'{w} dando la 5: portada resalta la 5')
        pg=abre('tempo/');ok(pg.locator('#uds [aria-pressed=true]').get_attribute('data-k')=='4' and pg.locator('.otra').count()==0,f'{w} temporización: abre la 4, sin aviso');foto(pg,'tempo')
        pg.click('#uds [data-k="3"]');pg.wait_for_timeout(300);ok('ya hemos terminado' in pg.locator('.otra').text_content(),f'{w} temporización: avisa en la 3');foto(pg,'tempo3')
        pg.click('.otra button');pg.wait_for_timeout(300);ok(pg.locator('.otra').count()==0 and pg.url.endswith('#ud4'),f'{w} temporización: vuelve a la 4')
        pg=abre('tempo/#ud4',3);ok('todavía no hemos empezado' in pg.locator('.otra').text_content(),f'{w} temporización: avisa en una sin empezar')
        pg=abre('tempo/#ud3-calendario');foto(pg,'tempo3cal')
    b.close()
print('FALLOS:',len(mal));sys.exit(1 if mal else 0)
