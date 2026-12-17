/* ══════════════════════════════════════════════════════════════
   ASISTENTE DEL DASHBOARD — VERSIÓN DE PRUEBA (maqueta)
   Respuestas fijas, sin conexión a Claude ni a la API.
   Se carga con UNA línea en index.html, antes de </body>:
       <script src="chat_demo.js"></script>
   Para quitarlo, borra esa línea. No toca nada del dashboard:
   vive en un Shadow DOM (sus estilos no chocan con los de la página).
   Las cifras se calculan EN VIVO con los datos que el dashboard ya cargó (si falla,
   usa cifras de respaldo del 3-dic-2026).
   Productos Nuevos solo responde si ya se desbloqueó con la contraseña
   del dashboard (usa la variable RN_UNLOCKED de la página).
   ══════════════════════════════════════════════════════════════ */
(function(){
'use strict';
if(window.__scChat)return;window.__scChat=true;

var CSS = [
':host{all:initial}',
'*{box-sizing:border-box}',
'.w{--bg:#EDF2F3;--surface:#fff;--ink:#0E2A2E;--ink-2:#536C70;--line:#D3E0E2;--teal:#065A62;--teal-2:#0A9AA6;--on:#fff;',
'  font-family:"Segoe UI",Calibri,system-ui,sans-serif;font-size:15px;line-height:1.5;color:var(--ink)}',
'button,input{font:inherit;color:inherit}',
':focus-visible{outline:2px solid var(--teal-2);outline-offset:2px}',
'.fab{position:fixed;right:14px;bottom:14px;z-index:2147483000;border:0;border-radius:999px;background:rgba(6,90,98,.35);color:var(--on);padding:9px;font-size:0;line-height:0;font-weight:600;display:flex;align-items:center;justify-content:center;gap:0;cursor:pointer;box-shadow:0 4px 14px rgba(6,40,45,.15);opacity:.65;transition:opacity .15s,background .15s}',
'.fab:hover,.fab:focus-visible{opacity:1;background:var(--teal)}',
'.fab svg{width:18px;height:18px}',
'[hidden]{display:none!important}',
'.chat{position:fixed;right:18px;bottom:18px;z-index:2147483001;width:410px;max-width:calc(100vw - 24px);height:min(660px,calc(100vh - 36px));background:var(--surface);border:1px solid var(--line);border-radius:16px;box-shadow:0 18px 50px rgba(6,40,45,.28);display:flex;flex-direction:column;overflow:hidden}',
'.hd{background:var(--teal);color:var(--on);padding:12px 14px;display:flex;align-items:center;gap:10px}',
'.av{width:34px;height:34px;border-radius:50%;background:rgba(255,255,255,.18);display:grid;place-items:center;flex:none}',
'.av svg{width:19px;height:19px}',
'.tt{flex:1;min-width:0}.tt b{display:block;font-size:15px;line-height:1.2}.tt span{font-size:12px;opacity:.85}',
'.badge{font-size:11px;font-weight:600;background:#fff;color:#065A62;border-radius:999px;padding:2px 9px;white-space:nowrap}',
'.x{border:0;background:rgba(255,255,255,.16);color:inherit;width:30px;height:30px;border-radius:8px;cursor:pointer;font-size:18px;line-height:1}',
'.bd{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:12px;background:var(--bg)}',
'.msg{display:flex;max-width:92%}.msg.u{align-self:flex-end}',
'.bub{padding:10px 13px;border-radius:14px;min-width:0;overflow-wrap:anywhere}',
'.msg.b .bub{background:var(--surface);border:1px solid var(--line);border-top-left-radius:4px}',
'.msg.u .bub{background:var(--teal);color:var(--on);border-top-right-radius:4px}',
'.bub p{margin:0 0 6px}.bub p:last-child{margin-bottom:0}.bub strong{font-weight:700}',
'.big{font-size:30px;font-weight:700;line-height:1.1;color:var(--teal);margin:0 0 4px}',
'.typing{display:flex;gap:4px;padding:4px 2px}',
'.typing i{width:7px;height:7px;border-radius:50%;background:var(--ink-2);animation:bl 1s infinite ease-in-out}',
'.typing i:nth-child(2){animation-delay:.15s}.typing i:nth-child(3){animation-delay:.3s}',
'@keyframes bl{0%,80%,100%{opacity:.25}40%{opacity:1}}',
'@media (prefers-reduced-motion:reduce){.typing i{animation:none;opacity:.6}}',
'.chips{display:flex;flex-wrap:wrap;gap:6px}',
'.chips button{border:1px solid var(--line);background:var(--surface);border-radius:999px;padding:6px 11px;font-size:13px;cursor:pointer;text-align:left}',
'.chips button:hover{border-color:var(--teal-2);color:var(--teal)}',
'.gr{margin-top:10px;background:#fff;color:#0E2A2E;border:1px solid var(--line);border-radius:10px;padding:12px 12px 8px;border-top:4px solid #065A62}',
'.gr h3{margin:0;font-size:14px}.gr .s{margin:0 0 8px;font-size:11.5px;color:#536C70}',
'.gr .row{display:grid;grid-template-columns:104px 1fr 34px;gap:6px;align-items:center;font-size:12px;margin:4px 0}',
'.gr .row i{display:block;height:12px;background:#065A62;border-radius:3px}',
'.gr .f{margin:8px 0 0;font-size:10.5px;color:#7A8F93}',
'.acts{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:8px}',
'.acts .m{font-size:12px;color:var(--ink-2)}',
'.btn{border:0;background:var(--teal);color:var(--on);border-radius:8px;padding:7px 12px;font-size:13px;font-weight:600;cursor:pointer}',
'.calc{margin-top:8px;border-top:1px solid var(--line);padding-top:6px}',
'.calc summary{cursor:pointer;font-size:12px;font-weight:600;color:var(--ink-2)}',
'.calc ul{margin:6px 0 0;padding:0;list-style:none}',
'.calc li{font-family:Consolas,monospace;font-size:11.5px;background:var(--bg);border:1px solid var(--line);border-radius:6px;padding:5px 8px;margin-bottom:5px;color:var(--ink-2);overflow-wrap:anywhere}',
'.ft{border-top:1px solid var(--line);padding:10px;background:var(--surface)}',
'.ft form{display:flex;gap:8px;margin:0}',
'.ft input{flex:1;min-width:0;border:1px solid var(--line);border-radius:10px;padding:10px 12px;background:var(--bg)}',
'.send{border:0;background:var(--teal);color:var(--on);border-radius:10px;padding:0 14px;font-weight:600;cursor:pointer}',
'.send:disabled{opacity:.45;cursor:not-allowed}',
'.ft p{margin:6px 2px 0;font-size:11.5px;color:var(--ink-2)}',
'.toast{position:fixed;left:50%;bottom:90px;transform:translateX(-50%);background:#0E2A2E;color:#fff;padding:9px 14px;border-radius:8px;font-size:13px;z-index:2147483002;max-width:calc(100vw - 32px)}',
'@media (max-width:520px){.chat{right:0;bottom:0;left:0;width:100%;max-width:100%;height:88vh;border-radius:16px 16px 0 0}}'
].join('\n');

var HTML =
'<div class="w">'+
'<button class="fab" id="fab" type="button" aria-label="Abrir el asistente"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>Preguntar al dashboard</button>'+
'<section class="chat" id="chat" hidden aria-label="Asistente del dashboard">'+
 '<div class="hd"><div class="av"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19V9M10 19V5M16 19v-7M22 19H2"/></svg></div>'+
 '<div class="tt"><b>Asistente Regulatorio</b><span>Responde con los datos del dashboard</span></div><span class="badge">Prueba</span>'+
 '<button class="x" id="close" type="button" aria-label="Minimizar el asistente">&times;</button></div>'+
 '<div class="bd" id="body" aria-live="polite"></div>'+
 '<div class="ft"><form id="form" autocomplete="off"><input id="inp" type="text" placeholder="Escribe tu pregunta…" aria-label="Tu pregunta"><button class="send" id="send" type="submit">Enviar</button></form>'+
 '<p>Versión de prueba: cifras en vivo del dashboard, sin conexión a Claude.</p></div>'+
'</section><div class="toast" id="toast" hidden role="status"></div></div>';

function montar(){
var host=document.createElement('div');host.id='sc-chat-host';document.body.appendChild(host);
var root=host.attachShadow({mode:'open'});
root.innerHTML='<style>'+CSS+'</style>'+HTML;
var $=function(i){return root.getElementById(i)};
var body=$('body'),inp=$('inp'),send=$('send'),chat=$('chat'),fab=$('fab'),busy=false;

function norm(s){return String(s).normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();}

/* ── respuestas de respaldo (cifras del 3-dic-2026) por si falla la lectura en vivo ── */
var R={
  bio:{big:'2',html:'<p><strong>2 lotes biológicos</strong> están en estado Evaluación.</p><p>Criterio: lotes con estado «Evaluación» entre los 89 registrados.</p>',
    calc:['biologicos · estado = Evaluación → 2 filas'],sig:['¿Cuántos trámites de ARN están atrasados?','¿Qué productos de CMC tienen la renovación vencida?']},
  atr:{big:'18',html:'<p><strong>18 trámites</strong> del plan ARN están atrasados.</p><p>Criterio: la fecha planeada venció y el trámite aún no se ingresa. Son 18 de 243 trámites.</p>',
    calc:['arn · cumplimiento = Atrasado → 18 filas'],sig:['¿Cuántos trámites de ARI hay por país?','¿Cuánto se ha pagado en 2026?']},
  ari:{html:'<p>Hay <strong>453 trámites de ARI</strong>. Guatemala concentra la mayor parte con <strong>115</strong>.</p>',
    chart:{t:'Trámites ARI por país',s:'Número de registros por país · Total 453',f:'Fuente: Dashboard Regulatorio · ari',items:[['Guatemala',115],['Nicaragua',97],['El Salvador',79],['Honduras',75],['Rep. Dominicana',60],['Colombia',16],['EUA',10],['México',1]]},
    calc:['ari · sin filtros · agrupado por pais → 8 grupos'],sig:['¿Cuántos biológicos están en evaluación?','¿Cuánto se ha pagado en 2026?']},
  pag:{big:'$7,572,586',html:'<p>En 2026 se han pagado <strong>$7,572,586</strong> en trámites regulatorios, sin Publicidad.</p><p>Criterio: 199 pagos con estatus Real, año 2026, excluyendo el centro de costos de Publicidad.</p>',
    calc:['pagos · estatus = Real y año = 2026 y es_publicidad = false → 199 filas','suma de monto → $7,572,586'],sig:['¿Cuántos trámites de ARN están atrasados?','¿Qué productos de CMC tienen la renovación vencida?']},
  cmc:{big:'2',html:'<p><strong>2 productos</strong> tienen la renovación en semáforo Vencido.</p><p>Criterio: semáforo de renovación = Vencido entre los 83 productos con registro vigente.</p>',
    calc:['cmc_productos · semaforo_renovacion = Vencido → 2 filas'],sig:['¿Cuántos biológicos están en evaluación?','¿Cuántos trámites de ARI hay por país?']},
  pn:{html:'<p>El Portafolio tiene <strong>43 proyectos</strong>. La mayoría sigue en Desarrollo (12) y en Fase 1 (11).</p>',
    chart:{t:'Proyectos del Portafolio por categoría',s:'Número de registros por categoría · Total 43',f:'Fuente: Dashboard Regulatorio · portafolio_proyectos',items:[['Desarrollo',12],['En Fase 1',11],['Solicitud registro',7],['Preparación registro',5],['Cancelado',4],['Aprobado',2],['Fase 3',2]]},
    calc:['portafolio_proyectos · sin filtros · agrupado por categoria → 7 grupos'],sig:['¿Cuántos trámites de ARI hay por país?','¿Cuántos biológicos están en evaluación?']}
};
/* ── cifras EN VIVO: se calculan con los datos que el dashboard ya cargó ── */
function fm(n){return '$'+Math.round(n).toLocaleString('es-MX');}
function pl(n,a,b){return n===1?a:b;}
function agrupar(arr,f){var g={};arr.forEach(function(r){var k=f(r)||'(sin dato)';g[k]=(g[k]||0)+1;});
  return Object.keys(g).map(function(k){return [k,g[k]];}).sort(function(a,b){return b[1]-a[1];});}
var LIVE={
  bio:function(){var a=BIO.records,n=a.filter(function(r){return r.estado==='Evaluación';}).length;
    return {big:String(n),html:'<p><strong>'+n+' '+pl(n,'lote biológico está','lotes biológicos están')+'</strong> en estado Evaluación.</p><p>Criterio: lotes con estado «Evaluación» entre los '+a.length+' registrados.</p>',
      calc:['biologicos · estado = Evaluación → '+n+' '+pl(n,'fila','filas')],sig:['¿Cuántos trámites de ARN están atrasados?','¿Qué productos de CMC tienen la renovación vencida?']};},
  atr:function(){var a=D.records,n=a.filter(function(r){return r.c==='Atrasado';}).length;
    return {big:String(n),html:'<p><strong>'+n+' '+pl(n,'trámite','trámites')+'</strong> del plan ARN '+pl(n,'está atrasado','están atrasados')+'.</p><p>Criterio: la fecha planeada venció y el trámite aún no se ingresa. Son '+n+' de '+a.length+' trámites.</p>',
      calc:['arn · cumplimiento = Atrasado → '+n+' '+pl(n,'fila','filas')],sig:['¿Cuántos trámites de ARI hay por país?','¿Cuánto se ha pagado en 2026?']};},
  ari:function(){var a=ARI.records,it=agrupar(a,function(r){return r.pa;});
    return {html:'<p>Hay <strong>'+a.length+' trámites de ARI</strong>. '+it[0][0]+' concentra la mayor parte con <strong>'+it[0][1]+'</strong>.</p>',
      chart:{t:'Trámites ARI por país',s:'Número de registros por país · Total '+a.length,f:'Fuente: Dashboard Regulatorio · ari',items:it.slice(0,8)},
      calc:['ari · sin filtros · agrupado por pais → '+it.length+' grupos'],sig:['¿Cuántos biológicos están en evaluación?','¿Cuánto se ha pagado en 2026?']};},
  pag:function(){var a=P.records.filter(function(r){return r.status==='Real'&&!r.pub&&r.anioEnt===2026;}),s=a.reduce(function(x,r){return x+(r.monto||0);},0);
    return {big:fm(s),html:'<p>En 2026 se han pagado <strong>'+fm(s)+'</strong> en trámites regulatorios, sin Publicidad.</p><p>Criterio: '+a.length+' pagos con estatus Real y año de entrega 2026, excluyendo el centro de costos de Publicidad.</p>',
      calc:['pagos · estatus = Real y año = 2026 y es_publicidad = false → '+a.length+' filas','suma de monto → '+fm(s)],sig:['¿Cuántos trámites de ARN están atrasados?','¿Qué productos de CMC tienen la renovación vencida?']};},
  cmc:function(){var a=NRR.productos,n=a.filter(function(r){return r.semRenov==='Vencido';}).length;
    return {big:String(n),html:'<p><strong>'+n+' '+pl(n,'producto tiene','productos tienen')+'</strong> la renovación en semáforo Vencido.</p><p>Criterio: semáforo de renovación = Vencido entre los '+a.length+' productos con registro vigente.</p>',
      calc:['cmc_productos · semaforo_renovacion = Vencido → '+n+' '+pl(n,'fila','filas')],sig:['¿Cuántos biológicos están en evaluación?','¿Cuántos trámites de ARI hay por país?']};},
  pn:function(){var a=PORT_RAW,it=agrupar(a,function(r){return r.categoria;});
    return {html:'<p>El Portafolio tiene <strong>'+a.length+' proyectos</strong>. La mayoría está en '+it[0][0]+' ('+it[0][1]+')'+(it[1]?' y en '+it[1][0]+' ('+it[1][1]+')':'')+'.</p>',
      chart:{t:'Proyectos del Portafolio por categoría',s:'Número de registros por categoría · Total '+a.length,f:'Fuente: Dashboard Regulatorio · Portafolio',items:it.slice(0,8)},
      calc:['portafolio_proyectos · sin filtros · agrupado por categoria → '+it.length+' grupos'],sig:['¿Cuántos trámites de ARI hay por país?','¿Cuántos biológicos están en evaluación?']};}
};
function dato(k){try{if(LIVE[k])return LIVE[k]();}catch(e){}return R[k];}
var BLOQUEO='<p>Productos Nuevos está protegido con contraseña. Entra primero a la pestaña <strong>Productos Nuevos</strong> del dashboard, ingresa la contraseña y vuelve a preguntarme.</p>';
var AYUDA='<p>En esta versión de prueba solo sé responder preguntas como estas:</p>';
var INICIO=['¿Cuántos biológicos están en evaluación?','¿Cuántos trámites de ARN están atrasados?','¿Cuántos trámites de ARI hay por país?','¿Cuánto se ha pagado en 2026?','¿Qué productos de CMC tienen la renovación vencida?','¿Cuántos proyectos hay en cada categoría del Portafolio?'];

function intencion(t){
  t=norm(t);
  if(/producto(s)? nuevo|portafolio|desviacion|categoria|proyecto/.test(t))return 'pn';
  if(/biolog|lote/.test(t))return 'bio';
  if(/atras|retras|\barn\b/.test(t))return 'atr';
  if(/\bari\b|pais|internacional|guatemala/.test(t))return 'ari';
  if(/pago|pagad|gast|monto/.test(t))return 'pag';
  if(/cmc|renov|vencid|caduc/.test(t))return 'cmc';
  return null;
}
function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e;}
function bajar(){body.scrollTop=body.scrollHeight;}
function toast(t){var x=$('toast');x.textContent=t;x.hidden=false;clearTimeout(toast.h);toast.h=setTimeout(function(){x.hidden=true;},3200);}
function msgUsuario(t){var m=el('div','msg u'),b=el('div','bub');b.textContent=t;m.appendChild(b);body.appendChild(m);bajar();}
function msgBot(){var m=el('div','msg b'),b=el('div','bub');m.appendChild(b);body.appendChild(m);bajar();return b;}
function escribiendo(){var b=msgBot();b.innerHTML='<div class="typing" aria-label="Escribiendo"><i></i><i></i><i></i></div>';return b;}
function chips(lista){var c=el('div','chips');lista.forEach(function(q){var b=el('button',null,q);b.type='button';b.addEventListener('click',function(){preguntar(q);});c.appendChild(b);});body.appendChild(c);bajar();}
function quitarChips(){Array.prototype.forEach.call(body.querySelectorAll('.chips'),function(c){c.remove();});}
function setBusy(v){busy=v;send.disabled=v;}
function grafica(g){
  var max=Math.max.apply(null,g.items.map(function(i){return i[1];}));
  var d=el('div','gr');d.appendChild(el('h3',null,g.t));d.appendChild(el('p','s',g.s));
  g.items.forEach(function(i){var r=el('div','row');r.appendChild(el('span',null,i[0]));var bar=el('i');bar.style.width=Math.max(3,i[1]/max*100)+'%';r.appendChild(bar);r.appendChild(el('b',null,String(i[1])));d.appendChild(r);});
  d.appendChild(el('p','f',g.f));return d;
}
function acciones(bub,r){
  if(r.chart){
    bub.appendChild(grafica(r.chart));
    var a=el('div','acts');a.appendChild(el('span','m','Gráfica lista para descargar'));
    var b=el('button','btn','Descargar imagen');b.type='button';
    b.addEventListener('click',function(){toast('Demo: en la versión real se guarda como imagen PNG.');});
    a.appendChild(b);bub.appendChild(a);
  }
  var c=el('details','calc'),s=el('summary',null,'Cómo se calculó ('+r.calc.length+(r.calc.length===1?' consulta':' consultas')+')');
  var ul=el('ul');r.calc.forEach(function(x){ul.appendChild(el('li',null,x));});c.appendChild(s);c.appendChild(ul);bub.appendChild(c);
}
function revelar(bub,r,fin){
  var partes=r.html.replace(/<\/p>/g,'</p>\u0001').split('\u0001').filter(Boolean),i=0;bub.innerHTML='';
  if(r.big)bub.appendChild(el('div','big',r.big));
  (function paso(){
    if(i>=partes.length){if(r.calc)acciones(bub,r);bajar();fin();return;}
    var tmp=document.createElement('div');tmp.innerHTML=partes[i];var p=tmp.firstChild;
    var texto=p.innerHTML,pal=texto.split(/(\s+)/),k=0;p.innerHTML='';bub.appendChild(p);
    var t=setInterval(function(){k+=3;p.innerHTML=pal.slice(0,k).join('');bajar();if(k>=pal.length){clearInterval(t);p.innerHTML=texto;i++;setTimeout(paso,120);}},28);
  })();
}
function responder(r){
  setBusy(true);var t=escribiendo();
  setTimeout(function(){revelar(t,r,function(){setBusy(false);chips(r.sig||INICIO.slice(0,3));inp.focus();});},900);
}
function preguntar(q){
  q=String(q).trim();if(!q||busy)return;
  quitarChips();msgUsuario(q);inp.value='';
  var k=intencion(q);
  if(!k){setBusy(true);var t=escribiendo();setTimeout(function(){t.innerHTML=AYUDA;setBusy(false);chips(INICIO);},700);return;}
  /* Productos Nuevos: solo si el dashboard ya se desbloqueó con su contraseña */
  if(k==='pn'&&!window.RN_UNLOCKED){
    setBusy(true);var t2=escribiendo();
    setTimeout(function(){t2.innerHTML=BLOQUEO;setBusy(false);chips(INICIO.slice(0,3));},700);return;
  }
  responder(dato(k));
}

$('form').addEventListener('submit',function(e){e.preventDefault();preguntar(inp.value);});
$('close').addEventListener('click',function(){chat.hidden=true;fab.hidden=false;});
fab.addEventListener('click',function(){chat.hidden=false;fab.hidden=true;inp.focus();});
var b0=msgBot();b0.innerHTML='<p>Hola, soy el asistente del dashboard. Pregúntame algo concreto y te respondo con la cifra, una gráfica si aplica y cómo la calculé.</p><p>Prueba con una de estas:</p>';
chips(INICIO);
}

if(document.body)montar();else document.addEventListener('DOMContentLoaded',montar);
})();
