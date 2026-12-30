/* UD5 FyQ · plantillas.js · Generadores de ejercicios de «La energía» (sin interfaz).
   Cada plantilla: {id, ep, nom, niv (1-3), gen(r, op)}. gen devuelve un ejercicio en el formato del motor (kind num | opc | multi).
   r = función aleatoria 0-1 (UDH.RNG(semilla)). En la app: window.UDH.P5. En node: module.exports. */
(function(root){
'use strict';
/* ================= utilidades ================= */
const COL=(root.APP&&root.APP.colores)||{};
const cs=(k,h)=>'<strong'+(COL[k]?' style="color:'+COL[k]+'"':'')+'>'+h+'</strong>';
const en=h=>cs('energia',h),n0=h=>'<strong>'+h+'</strong>';
const fr=(x,y)=>'<span class="fr4" style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.3;margin:0 .2em"><span style="padding:0 .3em;border-bottom:.1em solid currentColor">'+x+'</span><span style="padding:0 .3em">'+y+'</span></span>';
const cl=x=>+(+x).toPrecision(12);
/* número en formato español */
const Z=x=>{x=cl(x);const ng=x<0,p=String(Math.abs(x)).split('.');p[0]=p[0].replace(/\B(?=(\d{3})+(?!\d))/g,'.');return(ng?'−':'')+p.join(',')};
const NB=' ';
const u=(x,k)=>Z(x)+NB+k;
/* ¿tiene x como mucho k decimales? */
const lim=(x,k)=>Math.abs(x*Math.pow(10,k)-Math.round(x*Math.pow(10,k)))<1e-7;
const R=(r,i,j)=>i+Math.floor(r()*(j-i+1));
const pick=(r,L)=>L[Math.floor(r()*L.length)];
const sh=(r,L)=>{L=L.slice();for(let i=L.length-1;i>0;i--){const j=Math.floor(r()*(i+1)),t=L[i];L[i]=L[j];L[j]=t}return L};
const eq=(x,y)=>Math.abs(x-y)<=Math.max(Math.abs(y)*1e-9,1e-12);
/* unidades admitidas: clave en minúsculas y sin espacios; el valor escrito se multiplica por el factor */
const UD={J:{j:1,julio:1,julios:1,kj:1000},kJ:{kj:1,j:.001}};
const UN={J:'J',kJ:'kJ'};

/* ================= catálogo (se rellena con la práctica y el simulacro) ================= */
const LISTA=[];
/* texto plano para papel: fracciones como a / b */
const plano=h=>String(h).replace(/<span class="fr4"[^>]*><span[^>]*>(.*?)<\/span><span[^>]*>(.*?)<\/span><\/span>/g,(m,x,y)=>'('+x+') / ('+y+')').replace(/<[^>]+>/g,'').replace(/ /g,' ').replace(/\((\S+ ?\S*)\) \/ \((\S+ ?\S*)\)/g,'$1 / $2');
const API={LISTA,UD,UN,Z,fr,plano,gen:LISTA.reduce((o,x)=>{o[x.id]=x.gen;return o},{})};
if(root.UDH)root.UDH.P5=API;
if(typeof module!=='undefined'&&module.exports)module.exports=API;
})(typeof window!=='undefined'?window:globalThis);
