/* Chuleta del docente: enlaza la app con la ventana chuleta.html del mismo navegador por BroadcastChannel. Sin nada propio de una asignatura.
   CHU({nom,on,nav}) → {di,espera,abre}. nom: canal; on(): ¿modo docente?; nav(): {next,prev,pasoN,pasoP} de la pantalla en curso o null.
   di({id,k,pg,tp,tit,paso,g,ej,sig:{tit,g}}): pulsación en curso (g: guion corto). espera(): no hay pantalla de clase. abre(botón): abre la ventana. */
window.CHU=({nom,on,nav})=>{const yo=Math.random().toString(36).slice(2),OR=['next','prev','pasoN','pasoP'];let c=null,ult={t:'espera'};
  const pon=o=>{try{c.postMessage(Object.assign({src:yo},o))}catch(e){}};
  const hay=()=>{if(c)return on();if(!on()||typeof BroadcastChannel!=='function')return false;c=new BroadcastChannel(nom);
    c.onmessage=e=>{const m=e.data||{},n=nav();if(!on())return;if(m.t==='hola'&&(!m.src||m.src===yo))pon(ult);
      else if(m.t==='ir'&&m.src===yo&&n&&OR.indexOf(m.f)>=0&&n[m.f])n[m.f]()};
    addEventListener('pagehide',()=>pon({t:'fin'}));addEventListener('pageshow',e=>{if(e.persisted)pon(ult)});return true};
  return{di(o){if(!hay())return;ult=Object.assign({t:'pag'},o);pon(ult)},
    espera(){if(!hay())return;const u=ult={t:'espera'};setTimeout(()=>{if(ult===u)pon(u)},0)},
    abre(b){const w=window.open('../chuleta.html?u='+location.pathname.split('/').slice(-2)[0]+'&c='+encodeURIComponent(nom),nom,'popup,width=900,height=600');
      if(!w){b.textContent='📋 ⚠';b.title='El navegador ha bloqueado la ventana: permite las ventanas emergentes de esta página y vuelve a pulsar'}else{b.textContent='📋';w.focus()}}}};
