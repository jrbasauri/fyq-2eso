"""Comprobaciones rápidas de todo el sitio, sin navegador. Uso, desde la raíz: python3 pruebas/basico.py [--base origin/main]
Sintaxis de los .js, .json válidos, archivos enlazados que existen, noindex, enlaces a conversaciones de Claude y correos.
Con --base, además: si cambia un .js o .css, su ?v= tiene que cambiar en cada página que lo carga (caché). Igual en las dos apps."""
import sys,os,re,json,subprocess
def sh(*a):return subprocess.run(a,capture_output=True,text=True)
base=sys.argv[sys.argv.index('--base')+1] if '--base' in sys.argv else None
F=sh('git','ls-files','-co','--exclude-standard').stdout.split('\n');F=[f for f in F if f and os.path.isfile(f)]
mal=[];L=lambda f:open(f,encoding='utf-8').read()
REF=re.compile(r'''<(?:script|link)\b[^>]*?\b(?:src|href)=["']([^"'?#]+)(?:\?([^"'#]*))?["']''')
def refs(html,txt):return {os.path.normpath(os.path.join(os.path.dirname(html),u)):v for u,v in REF.findall(txt) if not re.match(r'[a-z]+:|//',u)}
for f in F:
    if f.endswith('.js'):
        r=sh('node','--check',f)
        if r.returncode:mal.append(f'{f}: error de sintaxis: '+' '.join(r.stderr.split('\n')[:4])[:200])
    if f.endswith('.json'):
        try:json.loads(L(f))
        except ValueError as e:mal.append(f'{f}: JSON no válido: {e}')
    if f.endswith('.html'):
        t=L(f)
        if not re.search(r'<meta[^>]+noindex',t):mal.append(f'{f}: falta <meta name="robots" content="noindex,nofollow">')
        mal+=[f'{f}: enlaza {u}, que no existe' for u in refs(f,t) if not os.path.exists(u)]
    if re.search(r'\.(js|css|html|json|md|py|txt|yml)$',f):
        t=L(f)
        if re.search(r'claude\.ai/(code|chat|share|project)/\w',t):mal.append(f'{f}: enlace a una conversación de Claude')
        if re.search(r'[\w.+-]+@(gmail|hotmail|outlook|yahoo|educa)\b',t):mal.append(f'{f}: hay un correo electrónico')
if base:
    mb=sh('git','merge-base',base,'HEAD').stdout.strip()
    if not mb:sys.exit(f'No encuentro el punto común con {base}: hace falta el historial completo')
    cam=set(sh('git','diff','--name-only',mb).stdout.split('\n'))
    for h in (f for f in F if f.endswith('.html')):
        a=refs(h,sh('git','show',f'{mb}:{h}').stdout);d=refs(h,L(h))
        mal+=[f'{h}: {u} ha cambiado y sigue con ?{d[u]}' for u in d if u in cam and u in a and a[u]==d[u] and u.endswith(('.js','.css'))]
print('\n'.join('MAL '+m for m in mal));print('FALLOS:',len(mal),'· archivos:',len(F));sys.exit(1 if mal else 0)
