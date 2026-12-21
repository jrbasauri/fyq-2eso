"""Compara dos volcados de volcado.py. Uso: comparar.py base nuevo [páginas_con_animación…]
Las pantallas de las páginas dadas (animaciones en marcha: 34 86 102 116 126 138) no se comparan.
Guion docente: solo se admiten diferencias en las líneas «Notas de diseño»."""
import json,sys
a,b=sys.argv[1:3];RUIDO=set(sys.argv[3:]) or {'34','86','102','116','126','138'}
bad=0
for f in ('doc_1905','doc_393','alu_1905','alu_393'):
    A=json.load(open(f'{a}/{f}.json'));B=json.load(open(f'{b}/{f}.json'))
    for k in A:
        if k=='errs':
            if A[k]!=B[k]:print(f,'errores JS distintos');bad+=1
        elif k.endswith('guion'):
            g0,g1=A[k].split('\n'),B[k].split('\n')
            if len(g0)!=len(g1):print(f,k,'distinto nº de líneas');bad+=1;continue
            n=[l for l,m in zip(g0,g1) if l!=m and not(l.startswith('Notas de diseño') and m.startswith('Notas de diseño'))]
            if n:print(f,k,len(n),'líneas distintas fuera de «Notas de diseño»');bad+=1
        else:
            if len(A[k])!=len(B[k]):print(f,k,'distinto nº de pulsaciones');bad+=1;continue
            d=[i for i,(x,y) in enumerate(zip(A[k],B[k])) if x!=y and x['g'] not in RUIDO]
            if d:print(f,k,'pulsaciones distintas:',d);bad+=1
print('DIFERENCIAS:',bad)
