/* Juego «Cadenas»: ordenar las formas de energía por las que pasa un aparato. Sin nota y sin enviar nada.
   c: eslabones en orden; f: formas finales (valen en cualquier orden); s: rótulo de los huecos cuando ayuda a saber de qué cuerpo se habla. */
(function(){
'use strict';
const $=i=>document.getElementById(i),FORMAS=['potencial','cinética','térmica','química','eléctrica','radiante','nuclear'];
/* ---------- dibujos: 160 × 110, contorno oscuro y relleno plano ---------- */
const N='#1d1430',g=(s,q)=>`<g fill="none" stroke="${N}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"${q||''}>${s}</g>`,
 r=(x,y,w,h,c,k=4)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${k}" fill="${c}"/>`,o=(x,y,q,c)=>`<circle cx="${x}" cy="${y}" r="${q}" fill="${c}"/>`,p=(d,c='none')=>`<path d="${d}" fill="${c}"/>`,
 suelo=p('M6 102H154'),rueda=(x,y,q)=>o(x,y,q,'#6b7fa6')+o(x,y,q*.4,'#eef2f6'),sol=(x,y,q=11)=>o(x,y,q,'#ffc400')+[0,45,90,135,180,225,270,315].map(a=>{const c=Math.cos(a*Math.PI/180),s=Math.sin(a*Math.PI/180);return p(`M${(x+c*(q+5)).toFixed(1)} ${(y+s*(q+5)).toFixed(1)}L${(x+c*(q+11)).toFixed(1)} ${(y+s*(q+11)).toFixed(1)}`)}).join(''),
 coche=c=>p('M14 82V66l16-4 14-18h48l20 18 30 5v15z',c)+p('M50 50h18v13H40zM74 50h15l13 13H74z','#cfeaf7')+rueda(42,84,13)+rueda(116,84,13),
 bici=(x,y)=>rueda(x,y,17)+rueda(x+58,y,17)+p(`M${x} ${y}l18-26h30l10 26M${x+18} ${y-26}l10 26h-28M${x+28} ${y}l20-26M${x+48} ${y-26}l-3-9h9M${x+18} ${y-26}l-3-7M${x+9} ${y-33}h12`),
 torre=(x,y=102)=>p(`M${x} ${y}q9-28 3-52h30q-6 24 3 52z`,'#ccd6e2')+p(`M${x+6} ${y-60}q-8-12 6-15q4-11 15-5q14 0 7 12q0 8-10 8z`,'#fff');
const DIB={
 linterna:g(r(16,42,70,28,'#ff3f5e',8)+p('M86 42l24-12v52l-24-12z','#ffc400')+r(40,36,18,8,'#6b7fa6',3)+p('M122 44l24-10M124 56h26M122 68l24 10')),
 movil:g(r(54,8,46,82,'#6b7fa6',9)+r(60,17,34,60,'#eef2f6',3)+r(68,36,18,28,'#fff',3)+r(73,31,8,5,'#fff',1)+r(70,50,14,12,'#1fa2ff',1)+p('M77 90v12h50V74')+r(118,54,18,20,'#fff',4)+p('M123 54v-9M131 54v-9')),
 gasolina:g(suelo+coche('#ff3f5e')+p('M14 74q-9 0-9-7')),
 electrico:g(suelo+coche('#1fa2ff')+r(60,68,28,12,'#fff',2)+p('M66 74h6M78 74h6M81 71v6')),
 bici:g(suelo+bici(48,84)+r(96,56,14,6,'#ff3f5e',2)+p('M28 60h-18M24 72h-18')),
 gas:g(suelo+torre(10)+r(62,62,84,40,'#ff9fb0')+r(124,18,12,44,'#ff3f5e',2)+p('M130 12q-6-6 0-9q8-1 14 3')+r(72,74,14,14,'#fff',1)+r(96,74,14,14,'#fff',1)+r(120,74,14,14,'#fff',1)),
 nuclear:g(suelo+torre(8)+torre(54)+p('M100 102V62a23 23 0 0 1 46 0v40z','#eef2f6')+r(116,78,14,24,'#6b7fa6',1)),
 hidro:g(p('M6 28h62v74H6z','#8fd3f2')+p('M68 18h16l30 84H68z','#ccd6e2')+p('M72 78l44 18')+r(112,80,36,22,'#ff9fb0',2)+p('M14 40q8-6 16 0t16 0t16 0')),
 eolica:g(suelo+p('M76 102l3-54h4l3 54z','#eef2f6')+[-90,30,150].map(a=>`<g transform="rotate(${a} 81 46)">${p('M81 46l12-6 28 6-28 4z','#fff')}</g>`).join('')+o(81,46,5,'#ff3f5e')+p('M8 32h28M14 46h24M8 60h22')),
 placa:g(suelo+sol(128,24)+p('M22 86l22-46h62l-14 46z','#1d4ed8')+`<g stroke="#fff" stroke-width="2">${p('M36 63h61M54 41L42 85M76 41L66 85')}</g>`+p('M58 87v14M46 101h24')),
 termosolar:g(suelo+sol(26,24)+r(92,30,14,72,'#ccd6e2',2)+r(87,18,24,16,'#ffc400',3)+[14,40,66].map(x=>p(`M${x} 84l16-9 4 8-16 9zM${x+10} 88v13`,'#8fd3f2')).join('')+r(118,72,32,30,'#ff9fb0',2)),
 agua:g(sol(138,18,8)+p('M18 100l30-56h66l-22 56z','#1d4ed8')+`<g stroke="#fff" stroke-width="2.5">${p('M36 92l24-42h10l-22 42h12l22-42h10l-20 42')}</g>`+r(44,30,74,15,'#ccd6e2',7)),
 planta:g(sol(137,17,8)+p('M60 78q0-30 14-50M64 58q-34 4-40-22q32-4 40 22zM68 48q6-28 38-22q-6 26-38 22z','#7ccf86')+p('M36 78h50l-7 24H43z','#d98436')),
 cuesta:g(p('M6 102L154 54v48z','#d98436')+`<g transform="translate(76 79.3) rotate(-18) scale(.78) translate(-67 -79)">${bici(38,62)+p('M59 30l12-16 20 14M71 14l-2 18 8 14')+o(77,5,7,'#ffc400')}</g>`),
 tostadora:g(suelo+r(50,18,26,34,'#d98436',7)+r(84,18,26,34,'#d98436',7)+r(30,40,100,54,'#ccd6e2',14)+r(130,54,8,14,'#ff3f5e',2)+o(118,78,5,'#6b7fa6')+p('M40 94v7M120 94v7')),
 ventilador:g(suelo+o(80,44,34,'#eef2f6')+[0,120,240].map(a=>`<g transform="rotate(${a} 80 44)">${p('M80 44q-14-14-4-28q18 4 4 28z','#1fa2ff')}</g>`).join('')+o(80,44,5,'#ff3f5e')+r(75,78,10,16,'#6b7fa6',2)+r(54,92,52,10,'#6b7fa6',4)),
 microondas:g(suelo+r(12,28,136,70,'#ccd6e2',7)+r(22,38,86,50,'#6b7fa6',4)+p('M42 74h46q-2 10-23 10t-23-10z','#ff3f5e')+p('M48 74q17-16 34 0','#ffc400')+r(116,40,22,12,'#fff',2)+o(127,68,7,'#fff')),
 vela:g(suelo+r(62,48,36,54,'#eef2f6',4)+p('M80 48v-9')+p('M80 6q14 18 8 28q-8 9-16 0q-6-10 8-28z','#ff8a1f')+p('M62 58q8 8 12-2')),
 arco:g(p('M58 8q50 46 0 94')+p('M58 8L30 55l28 47')+p('M30 55h100M120 47l12 8-12 8')+p('M44 55l-7-7M52 55l-7-7M44 55l-7 7M52 55l-7 7')),
 roca:g(p('M6 102V20l40 12 26 40 82 24v6z','#d98436')+p('M66 46l10-16 18-2 12 12-4 18-18 6-14-6z','#ccd6e2')+p('M60 22l-10-12M76 18l-4-12'))};
/* ---------- aparatos ---------- */
const A={
 linterna:{n:'Linterna de pilas',c:['química','eléctrica'],f:['radiante','térmica'],t:'La pila tiene energía química. La bombilla da luz y, además, calienta el aire.'},
 ventilador:{n:'Ventilador',c:['eléctrica'],f:['cinética','térmica'],t:'Mueve las aspas y el aire, y el motor se calienta. Cuando el aire se para, toda acaba como térmica.'},
 movil:{n:'Cargar un móvil',c:['eléctrica'],f:['química','térmica'],t:'La batería la guarda como química. Por eso el móvil se templa: una parte acaba como térmica.'},
 gasolina:{n:'Coche de gasolina que arranca',c:['química','térmica'],f:['cinética','térmica'],s:['gasolina','gases del motor'],t:'La gasolina arde dentro del motor: por eso pasa primero por térmica.'},
 electrico:{n:'Coche eléctrico que arranca',c:['química','eléctrica'],f:['cinética','térmica'],s:['batería',''],t:'La batería tiene energía química. Aquí no arde nada: de la eléctrica pasa a cinética.'},
 bici:{n:'Bicicleta que frena',c:['cinética'],f:['térmica'],t:'Se calientan las zapatas, las llantas y el aire. La energía no ha desaparecido.'},
 agua:{n:'Placa solar de agua caliente',c:['radiante'],f:['térmica','térmica'],s:['','agua','aire'],t:'La luz del Sol calienta el agua, que es lo útil, y también el aire de alrededor.'},
 planta:{n:'Fotosíntesis de una planta',c:['radiante'],f:['química','térmica'],t:'La planta guarda parte de la energía de la luz en la glucosa, como química.'},
 cuesta:{n:'Ciclista que sube a velocidad constante',c:['química'],f:['potencial','térmica'],s:['músculos'],t:'La velocidad no cambia, así que la cinética no aumenta. Aumenta la potencial, porque gana altura.'},
 tostadora:{n:'Tostadora',c:['eléctrica'],f:['térmica','radiante'],t:'Aquí la térmica es lo útil. El hilo al rojo también da luz.'},
 microondas:{n:'Microondas',c:['eléctrica','radiante'],f:['térmica','térmica'],s:['','','comida','aparato'],t:'Las microondas son energía radiante, aunque no se vean. La comida las absorbe y se calienta.'},
 vela:{n:'Vela encendida',c:['química'],f:['térmica','radiante'],t:'La cera tiene energía química. Al arder, calienta y da luz.'},
 arco:{n:'Tiro con arco',c:['química','potencial'],f:['cinética','térmica'],s:['músculo','arco tensado'],t:'El arco deformado tiene energía potencial elástica. Al soltarlo, pasa a cinética de la flecha.'},
 roca:{n:'Roca que cae por una ladera',c:['potencial','cinética'],f:['térmica'],t:'Cuando la roca se para, su energía está como térmica en la roca, el suelo y el aire.'},
 gas:{n:'Central de gas',c:['química','térmica','cinética'],f:['eléctrica','térmica'],s:['gas','vapor','turbina'],t:'El gas arde y calienta agua; el vapor mueve la turbina, y el generador da la eléctrica.'},
 nuclear:{n:'Central nuclear',c:['nuclear','térmica','cinética'],f:['eléctrica','térmica'],s:['uranio','vapor','turbina'],t:'No arde nada: la energía sale del núcleo de los átomos. Después, todo es igual que en la de gas.'},
 hidro:{n:'Central hidroeléctrica',c:['potencial','cinética'],f:['eléctrica','térmica'],s:['agua del embalse','agua y turbina'],t:'El agua del embalse está alta: tiene energía potencial. Al bajar pasa a cinética y mueve la turbina.'},
 eolica:{n:'Aerogenerador',c:['cinética','cinética'],f:['eléctrica','térmica'],s:['aire','palas'],t:'Del aire a las palas, la energía se transfiere: sigue siendo cinética. En el generador se transforma en eléctrica.'},
 placa:{n:'Placa fotovoltaica',c:['radiante'],f:['eléctrica','térmica'],t:'Es la única de estas centrales sin turbina: la luz pasa directamente a eléctrica.'},
 termosolar:{n:'Central termosolar',c:['radiante','térmica','cinética'],f:['eléctrica','térmica'],s:['luz del Sol','vapor','turbina'],t:'Los espejos concentran la luz y calientan. A partir de ahí, vapor, turbina y generador.'}};
const RETOS=[{n:'1. Dos aparatos',l:['linterna','ventilador']},{n:'2. En casa y en la calle',l:['movil','bici','tostadora','vela','electrico','gasolina','cuesta','planta','agua','arco','roca','microondas']},{n:'3. Centrales eléctricas',l:['hidro','eolica','placa','gas','nuclear','termosolar']}];
let R=0,I=0,E,hechos=new Set(),bien=0;
const X=()=>A[RETOS[R].l[I]];
const di=(t,c='')=>{$('fb').textContent=t;$('fb').className=c};
/* primer hueco mal: -1 si todo está bien. Las formas finales valen en cualquier orden */
const falla=(x,v)=>{const n=x.c.length;for(let i=0;i<n;i++)if(v[i]!==x.c[i])return i;const q=x.f.slice();for(let i=n;i<v.length;i++){const k=q.indexOf(v[i]);if(k<0)return i;q.splice(k,1)}return-1};
/* lo que falta en el hueco i, si los anteriores están bien */
const solucion=(x,v,i)=>{if(i<x.c.length)return x.c[i];const q=x.f.slice();for(let j=x.c.length;j<i;j++)q.splice(q.indexOf(v[j]),1);return q[0]};
const pinta=foco=>{const x=X(),n=x.c.length+x.f.length;
  $('cad').innerHTML=Array.from({length:n},(_,i)=>{const v=E.v[i],ok=i<E.ok,mal=i===E.mal;
    return`<li>${i?`<span class="op" aria-label="${i>x.c.length?'y':'pasa a'}">${i>x.c.length?'+':'→'}</span>`:''}<button type="button" class="hue${v?' llena':''}${ok?' bien':''}${mal?' mal':''}" data-i="${i}" ${ok||!v?'disabled':''} aria-label="Hueco ${i+1}${x.s&&x.s[i]?', '+x.s[i]:''}: ${v||'vacío'}${ok?', bien':mal?', mal':v?'. Pulsa para quitarla':''}">${v||'?'}${x.s&&x.s[i]?`<small>${x.s[i]}</small>`:''}${ok?'<span class="sig">✓</span>':mal?'<span class="sig">✗</span>':''}</button></li>`}).join('');
  const lleno=E.v.filter(Boolean).length===n;$('fic').hidden=E.fin;$('bor').hidden=E.fin;$('fic').querySelectorAll('button').forEach(b=>b.disabled=lleno&&E.mal<0);$('bor').disabled=!E.v.some((v,i)=>v&&i>=E.ok);
  $('com').disabled=!lleno&&!E.fin;$('com').textContent=!E.fin?'Comprobar':I<RETOS[R].l.length-1?'Siguiente aparato':R<2?'Siguiente reto':'Volver a empezar';
  if(foco)$(foco).focus()};
const nav=()=>{$('retos').innerHTML=RETOS.map((x,i)=>`<button type="button" data-r="${i}" aria-pressed="${i===R}">${hechos.has(i)?'✓ ':''}${x.n}</button>`).join('');$('retos').children[R].scrollIntoView({block:'nearest',inline:'center'})};
const abre=(k,i)=>{if(k!==R||!i)bien=0;R=k;I=i;const x=X(),l=RETOS[R].l;E={v:[],ok:0,mal:-1,fallos:0,limpio:true,fin:false};nav();
  $('que').textContent='¿Por qué formas pasa la energía? ('+(I+1)+' de '+l.length+')';$('dib').innerHTML=`<svg viewBox="0 0 160 110" aria-hidden="true">${DIB[l[I]]}</svg><figcaption>${x.n}</figcaption>`;
  di('Toca las fichas en orden. La térmica que se reparte por el ambiente también cuenta. Para quitar una ficha, tócala.');pinta()};
/* si hay una ficha señalada como mala, la nueva la sustituye */
const pon=f=>{const n=X().c.length+X().f.length;if(E.mal>=0)E.v[E.mal]=undefined;let i=0;while(i<n&&E.v[i])i++;if(i>=n)return;E.v[i]=f;if(i===E.mal)E.mal=-1;pinta()};
$('fic').innerHTML=FORMAS.map(f=>`<button type="button" data-f="${f}">${f}</button>`).join('');
$('fic').onclick=e=>{const b=e.target.closest('button');if(b)pon(b.dataset.f)};
$('cad').onclick=e=>{const b=e.target.closest('button');if(!b||E.fin)return;const i=+b.dataset.i;E.v[i]=undefined;if(i===E.mal)E.mal=-1;pinta()};
$('bor').onclick=()=>{E.v=E.v.slice(0,E.ok);E.mal=-1;pinta()};
$('retos').onclick=e=>{const b=e.target.closest('button');if(b)abre(+b.dataset.r,0)};
const comprueba=()=>{const x=X(),i=falla(x,E.v),l=RETOS[R].l;
  if(i<0){E.ok=E.v.length;E.mal=-1;E.fin=true;if(E.limpio)bien++;const ult=I===l.length-1;if(ult)hechos.add(R);nav();di((E.limpio?'¡Bien a la primera! ':'¡Cadena completa! ')+x.t+(ult?' Reto terminado: '+bien+' de '+l.length+' a la primera.':''),'ok');pinta('com');return}
  E.limpio=false;if(i>E.ok)E.fallos=0;E.ok=i;E.fallos++;
  const sitio=x.s&&x.s[i]?' («'+x.s[i]+'»)':'';
  if(E.fallos<2){E.mal=i;di(i===0?'Mira la primera ficha'+sitio+'. ¿De dónde sale la energía al principio?':i>=x.c.length?'Mira la ficha '+(i+1)+sitio+'. Antes era '+E.v[i-(i>x.c.length?i-x.c.length+1:1)]+'. ¿En qué formas acaba?':'Mira la ficha '+(i+1)+sitio+'. ¿Qué forma tenía justo antes? Era '+E.v[i-1]+'. ¿En qué se transforma?','mal')}
  else{const s=solucion(x,E.v,i);E.v[i]=s;E.ok=i+1;E.mal=-1;E.fallos=0;di('Aquí va «'+s+'»'+sitio+'. '+(falla(x,E.v)<0?'Pulsa «Comprobar» para acabar.':'Repasa las fichas que quedan y comprueba otra vez.'),'mal')}
  pinta()};
$('com').onclick=()=>{if(!E.fin)comprueba();else if(I<RETOS[R].l.length-1)abre(R,I+1);else abre((R+1)%3,0)};
self.juego={A,RETOS,falla,abre,pon,comprueba,get E(){return E},DIB,fb:()=>$('fb').textContent};
const ini=/^#r([1-3])$/.exec(location.hash);abre(ini?ini[1]-1:0,0);
})();
