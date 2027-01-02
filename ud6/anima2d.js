/* UD6 · anima2d.js · Animaciones 2D dentro de la página. Se carga tras figuras.js y antes de b1.js.
   El cuerpo dibuja siempre el fotograma final del estado; al destapar, y con «Repetir», se recorre u de 0 a 1.
   U.tinta(v): dos vasos con colorante (v: 0 recién caída la gota, 1 repartida). U.dilata(v,{regla}): barra por dentro (v: 0 fría, 1 caliente). */
(function(){
'use strict';
const U=UDH.U6,{A}=UDH,K=APP.colores,ln=(x1,y1,x2,y2,w,c,ex)=>'<line x1="'+x1.toFixed(1)+'" y1="'+y1.toFixed(1)+'" x2="'+x2.toFixed(1)+'" y2="'+y2.toFixed(1)+'" stroke="'+(c||'currentColor')+'" stroke-width="'+w+'"'+(ex||'')+'/>';
const tx=(x,y,t,s,c,a)=>'<text x="'+x+'" y="'+y+'" font-size="'+s+'" font-weight="700" text-anchor="'+(a||'middle')+'" fill="'+(c||'currentColor')+'">'+t+'</text>';
const azar=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
U.seg=U.seg||((u,a,b)=>Math.max(0,Math.min(1,(u-a)/(b-a))));
U.rep=U.rep||(v=>'<p style="text-align:center;margin:.3rem 0 0"><button type="button" class="btn" data-rep aria-label="Repetir la animación" style="white-space:nowrap;min-height:'+(innerWidth>700?44:56)+'px'+(v?'':';visibility:hidden')+'">↻ Repetir</button></p>');
U.anima=U.anima||((el,id,v,dur,cuadro)=>{const o={dur,cada:u=>cuadro(el,u)},b=el.querySelector('[data-rep]');let parar=A.corre(id,v,()=>v?o:null);
 if(b)b.onclick=ev=>{if(parar)parar(false);parar=A.reloj(o);if(ev.detail)b.blur()};
 return f=>{if(parar)parar(f)}});

/* ---- La tinta: cada punto se aparta de donde cayó la gota como en una difusión, con distancia proporcional a la raíz de D · t.
   D es proporcional a T/viscosidad: 283/1,31 a 10 °C y 333/0,47 a 60 °C, unas 3,3 veces más. El tiempo pasa mucho más deprisa que en la realidad. */
const DR=(333/.466)/(283/1.306),AN=150,AL=190,N=130;
const PT=(()=>{const r=azar(6),n=()=>Math.sqrt(-2*Math.log(1-r()))*Math.cos(6.28318*r());return Array.from({length:N},()=>[n(),n(),r(),r()])})();
const refl=(x,m)=>{const p=2*m;x=((x%p)+p)%p;return x>m?p-x:x};
const vaso=(cx,t,q,u)=>{const x0=cx-AN/2,y0=62,s=66*Math.sqrt(q/DR*u);let h='<rect x="'+x0+'" y="'+y0+'" width="'+AN+'" height="'+AL+'" fill="#58b4ea" fill-opacity=".22"/>';
 PT.forEach(p=>{const X=6+refl(AN/2-6+p[0]*(7+s*1.15),AN-12),Y=6+refl(22+p[1]*(7+s*1.5),AL-12);h+='<circle cx="'+(x0+X).toFixed(1)+'" cy="'+(y0+Y).toFixed(1)+'" r="4.6" fill="#7c3aed" fill-opacity=".8"/>'});
 return h+ln(x0,36,x0,y0+AL,4)+ln(x0+AN,36,x0+AN,y0+AL,4)+ln(x0-2,y0+AL,x0+AN+2,y0+AL,4)+ln(x0,y0,x0+AN,y0,2)+tx(cx,y0+AL+36,t+'\u00a0°C',28,K.temperatura)};
const tinta=u=>vaso(130,10,1,u)+vaso(390,60,DR,u);
/* más grande que el máximo de svgF: en el monitor manda el dibujo */
const gran=(h,px)=>h.replace(/max-width:\d+px;max-height:\d+vh/,'max-width:'+px+'px;max-height:62vh');
U.tinta=v=>gran(UDH.H.svgF(520,300,'<g data-tinta>'+tinta(v?1:0)+'</g>',v?'El colorante se ha repartido casi por todo el vaso a 60 °C; en el de 10 °C sigue cerca de donde cayó':'Dos vasos con la misma agua, a 10 y a 60 °C. Acaba de caer una gota de colorante violeta en cada uno'),1000);
U.cuadroTinta=(el,u)=>{const g=el.querySelector('[data-tinta]');if(g)g.innerHTML=tinta(u)};

/* ---- La dilatación por dentro: las mismas 5 filas de 12 partículas, del mismo tamaño, un 8 % más separadas. Alargamiento exagerado. */
const R=13,P=38,X0=64,Y0=70,FA=(()=>{const r=azar(3);return Array.from({length:60},()=>[r()*6.28,r()*6.28,8+r()*3,8+r()*3,r()*6.28])})();
const barra=(v,u,regla)=>{/* v: cuánto se ha calentado; u: instante, para vibrar */
 const k=1+.08*v,p=P*k,w=12*p,h=5*p,y0=Y0+5*P*1.08/2-h/2,a=1.4+3.2*v;let s='<rect x="'+X0+'" y="'+y0.toFixed(1)+'" width="'+w.toFixed(1)+'" height="'+h.toFixed(1)+'" rx="6" fill="currentColor" fill-opacity=".07" stroke="currentColor" stroke-width="3"/>';
 for(let j=0;j<5;j++)for(let i=0;i<12;i++){const f=FA[j*12+i],q=6.28*u*1.1,fija=regla&&!j&&i===5?0:1,dx=fija*a*Math.sin(f[2]*q+f[0]),dy=fija*a*Math.sin(f[3]*q+f[1]),x=X0+p*(i+.5),y=y0+p*(j+.5),c=Math.cos(f[4]),d=Math.sin(f[4]);
  /* rayas a los dos lados: cuanto más largas, más vibra */
  const l=2.5+5*v;for(const m of[-1,1])s+=ln(x+m*c*(R+2),y+m*d*(R+2),x+m*c*(R+2+l),y+m*d*(R+2+l),2);
  s+='<circle cx="'+(x+dx).toFixed(1)+'" cy="'+(y+dy).toFixed(1)+'" r="'+R+'" fill="#93a1b8" stroke="currentColor" stroke-width="2"/>'}
 const y1=Y0+5*P*1.08+18,L0=X0+12*P;s+=ln(L0,Y0-16,L0,y1,2.5,null,' stroke-dasharray="7 5"');
 if(v>.02){const e=X0+w;s+='<line x1="'+L0+'" y1="'+(y1-4)+'" x2="'+e.toFixed(1)+'" y2="'+(y1-4)+'" stroke="#1d4ed8" stroke-width="7"/>'}
 s+=tx(X0,34,v>.5?'caliente':'fría',26,K.temperatura,'start')+(v>.98?tx(L0+18,y1+24,'se alarga (exagerado)',21,'#1d4ed8','end'):'');
 if(regla){const x=X0+p*5.5,y=y0+p*.5;s+='<g><rect x="'+(x-R-13).toFixed(1)+'" y="'+(Y0-42)+'" width="'+(8*R+26)+'" height="22" fill="#fff" stroke="#14213d" stroke-width="2"/>'+Array.from({length:9},(_,m)=>ln(x-R+m*R,Y0-20,x-R+m*R,Y0-(m%2?27:33),2,'#14213d')).join('')+ln(x-R,Y0-20,x-R,y,1.6,null,' stroke-dasharray="4 3"')+ln(x+R,Y0-20,x+R,y,1.6,null,' stroke-dasharray="4 3"')+'</g>'+tx(x+7*R+24,Y0-24,'mide lo mismo',21,null,'start')}
 return s};
U.dilata=(v,o)=>gran(UDH.H.svgF(600,336,'<g data-dilata>'+barra(v?1:0,0,o&&o.regla)+'</g>',v?'La misma barra, caliente: 5 filas de 12 partículas del mismo tamaño, más separadas. La barra es más larga':'Una barra vista por dentro: 5 filas de 12 partículas que vibran'),1080);
U.cuadroDilata=(el,u)=>{const g=el.querySelector('[data-dilata]');if(g)g.innerHTML=barra(U.seg(u,.15,.85),u>=1?0:u*3,false)};
})();
