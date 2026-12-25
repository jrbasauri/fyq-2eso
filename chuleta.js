/* Chuleta del docente: enlaza la app con la ventana chuleta.html del mismo navegador por BroadcastChannel. Sin nada propio de una asignatura.
   CHU({nom,on,nav}) → {di,espera,abre}. nom: canal; on(): ¿modo docente?; nav(): {next,prev,pasoN,pasoP} de la pantalla en curso o null.
   di({id,k,pg,tp,tit,paso,g,ej,sig:{tit,g}}): pulsación en curso (g: guion corto). espera(): no hay pantalla de clase. abre(botón): abre la ventana.
   Con la chuleta abierta, la hora, la tira de tiempos (.plbar) y la pastilla (.plchip) se ven allí y se ocultan en la app; al cerrarla vuelven. */
window.CHU=({nom,on,nav})=>{const yo=Math.random().toString(36).slice(2),OR=['next','prev','pasoN','pasoP'];let c=null,ult={t:'espera'},vista=0,fuera=false;
  const pon=o=>{try{c.postMessage(Object.assign({src:yo},o))}catch(e){}};
  /* La chuleta saluda cada 3 s; 7 s sin saludo (o su aviso de cierre) y la barra vuelve a la app */
  const barra=()=>{const si=on()&&Date.now()-vista<7000,el=s=>{const x=document.querySelector(s);return x&&!x.hidden?x:null};
    if(si!==fuera){fuera=si;if(!document.getElementById('chu-css')){const s=document.createElement('style');s.id='chu-css';s.textContent='.chu-fuera .plbar,.chu-fuera .plchip,.chu-fuera .rgclk{display:none!important}';document.head.append(s)}
      document.documentElement.classList.toggle('chu-fuera',si);dispatchEvent(new Event('resize'))}
    if(!si)return;const b=el('.plbar'),p=el('.plchip'),k=el('.rgclk');
    pon({t:'barra',tira:b?b.innerHTML:'',prov:!!b&&b.classList.contains('prov'),chip:p?p.textContent:'',cl:p?p.className.replace('plchip','').trim():'',tit:p?p.title:'',hora:k?k.textContent:'',ya:!!k&&k.classList.contains('ya')})};
  const hay=()=>{if(c)return on();if(!on()||typeof BroadcastChannel!=='function')return false;c=new BroadcastChannel(nom);
    c.onmessage=e=>{const m=e.data||{},n=nav();if(!on())return;
      if(m.src===yo&&(m.t==='adios'||(m.t==='hola'&&m.b))){vista=m.t==='hola'?Date.now():0;barra()}if(m.t==='hola'&&(!m.src||m.src===yo))pon(ult);
      else if(m.t==='ir'&&m.src===yo&&n&&OR.indexOf(m.f)>=0&&n[m.f])n[m.f]()};
    setInterval(barra,1000);
    addEventListener('pagehide',()=>pon({t:'fin'}));addEventListener('pageshow',e=>{if(e.persisted)pon(ult)});return true};
  return{di(o){if(!hay())return;ult=Object.assign({t:'pag'},o);pon(ult)},
    espera(){if(!hay())return;const u=ult={t:'espera'};setTimeout(()=>{if(ult===u)pon(u)},0)},
    abre(b){const w=window.open('../chuleta.html?u='+location.pathname.split('/').slice(-2)[0]+'&c='+encodeURIComponent(nom)+'&v=2',nom,'popup,width=900,height=600');
      if(!w){b.textContent='📋 ⚠';b.title='El navegador ha bloqueado la ventana: permite las ventanas emergentes de esta página y vuelve a pulsar'}else{b.textContent='📋';w.focus()}}}};
