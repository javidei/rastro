'use strict';
const $=id=>document.getElementById(id);
const paths={
 alert:'M12 3 2 21h20L12 3Z M12 9v5m0 3v.5',film:'M3 4h18v16H3z M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4',unknown:'M20 21v-2a6 6 0 0 0-6-6h-4a6 6 0 0 0-6 6v2M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8',folder:'M3 5h7l2 3h9v12H3Z M3 11h18',mark:'M6 3h12v18l-6-4-6 4Z',
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v6M12 7v.5',
 search:'M18 10.5A7.5 7.5 0 1 1 3 10.5a7.5 7.5 0 0 1 15 0M16 16l5 5',
 filter:'M3 7h3m4 0h11M3 17h11m4 0h3M10 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M18 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
 down:'M6 9l6 6 6-6',x:'M5 5l14 14M19 5 5 19',sort:'M7 20V4m-4 4 4-4 4 4m6-4v16m-4-4 4 4 4-4',
 tiles:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 rows:'M3 5h1m4 0h13M3 12h1m4 0h13M3 19h1m4 0h13',
 pin:'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
 arrow:'M5 12h14m-6-6 6 6-6 6',share:'M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2'
};
const icon=k=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`;
document.querySelectorAll('i[data-icon]').forEach(i=>i.outerHTML=icon(i.dataset.icon));
const labels={no:'Sin libertad condicional',si:'Con opción de solicitarla',rev:'Prisión permanente revisable',larga:'Mínimo superior a una vida',capital:'Pena de muerte',temporal:'Pena de duración determinada',historico:'Expediente histórico',sinresolver:'Sin resolver'};
const pos={0:'50% 46%',1:'50% 20%',2:'50% 41%',3:'50% 14%',6:'59% 20%',7:'41% 20%',9:'46% 65%',10:'50% 8%',11:'50% 12%',12:'50% 0%',13:'50% 3%',14:'36% 10%',15:'50% 3%',17:'50% 24%',18:'50% 16%',19:'50% 4%',36:'50% 10%'};
const style=c=>'--pos:'+(c.imagen?.includes('retrato')?'50% 22%':pos[c.id]||'50% 22%');
const photoUrl=c=>c.imagen||`fotos/${c.id}.webp`;
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
// Un reintento local en caso de fallo de la fotografía; las carátulas remotas son opcionales.
document.addEventListener('error',e=>{const el=e.target;if(!(el instanceof HTMLImageElement))return;if(el.hasAttribute('data-cover')){el.hidden=true;return;}if(!el.hasAttribute('data-case-photo'))return;if(!el.dataset.retry){el.dataset.retry='1';const url=new URL(el.src,location.href);url.searchParams.set('retry','1');el.src=url.href;}else if(el.dataset.retry==='1'){el.dataset.retry='2';el.alt='Fotografía no disponible';el.src='marca.svg';}},true);
const field=$('query'),cards=$('cards'),detail=$('detail'),guide=$('guide');
let saved=new Set(),onlySaved=false,noticeTimeout,area='homicides',collection='homicides';
const groups={
 homicides:new Set('9 2 0 6 4 10 7 1 5 8 11 12 13 14 15 44 18 36 37 17 39 61 62 63 64 82 83 84 85 86 87'.split(' ')),
 serial:new Set('9 10 11 12 13 14 15 39 61 62 63 64'.split(' ')),
 acquitted:new Set(['81']),
 economic:new Set('70 71 72 73 75 76 77 78 79 80 92'.split(' ')),
 tax:new Set(['69','92']),
 corruption:new Set(['74','91']),
 organized:new Set(['3','88']),
 espionage:new Set(['89','90']),
 cyber:new Set(['93']),
 attacks:new Set(['19','22'])
};
const otherKeys=['economic','tax','corruption','organized','espionage','cyber','attacks'];
const collectionMatches=(c,key)=>key==='all'||(key==='other'?otherKeys.some(k=>groups[k].has(c.id)):key==='media'?groups.homicides.has(c.id)&&(medios[c.id]||[]).length>1:key==='unsolved'?!!c.sinResolver:!!groups[key]?.has(c.id));
const caseCategory=c=>({homicides:'Condena por homicidio',economic:'Delitos económicos',tax:'Delitos fiscales',corruption:'Corrupción',organized:'Crimen organizado',espionage:'Espionaje',cyber:'Ciberdelitos',attacks:'Atentado',unsolved:'Sin resolver',acquitted:'Absuelto de asesinato'})[[ 'homicides','unsolved','acquitted',...otherKeys].find(k=>collectionMatches(c,k))]||'Expediente';
const collectionNotes={
 homicides:'La portada muestra únicamente expedientes con condena por asesinato u homicidio.',
 serial:'Selección temática de delitos seriales, sin orden de gravedad.',
 media:'Expedientes de homicidio con varias referencias audiovisuales localizadas. Consulta la disponibilidad de cada título.',
 unsolved:'Expedientes sin autor identificado de manera concluyente. Las sospechas no equivalen a una condena.',
 acquitted:'Casos en los que no hubo condena penal por homicidio. Las resoluciones civiles y otros delitos se explican por separado.',
 other:'Archivo separado de los homicidios. Selecciona una categoría para explorar cada tipo de delito.',
 tax:'Expedientes con sentencias por delitos fiscales, incluidas las recurridas. Una ficha puede aparecer también en otra categoría.',
 attacks:'Expedientes de atentados documentados, con enfoque judicial.'
};
const collectionButtons=[...document.querySelectorAll('[data-collection]')];
try{saved=new Set(JSON.parse(localStorage.getItem('rastro.saved')||'[]').filter(id=>casos.some(c=>c.id===id)))}catch{}
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const decade=c=>Math.floor(c.anio/10)*10+'';
const index=new Map(casos.map(c=>[c.id,normalize([c.nombre,c.alias,caseCategory(c),c.pais,c.region,c.hechos,c.anio,c.pena,c.balance,c.relato,c.pista,c.detalle,c.revision,c.situacion,labels[c.tipo],c.num,c.pais==='Estados Unidos'?'EEUU USA Estados Unidos EE UU':c.pais==='Reino Unido'?'Inglaterra UK':'',c.id==='3'?'México':c.id==='12'?'Ed Kemper':'',...(medios[c.id]||[]).flatMap(m=>[m.titulo,m.plataforma,m.tipo])].join(' '))]));
const controls=[$('country'),$('status'),$('decade'),$('platform')];
for(const p of [...new Set(casos.map(c=>c.pais))].sort())controls[0].add(new Option(p,p));
for(const [key,val] of Object.entries(labels))controls[1].add(new Option(val,key));
for(const d of [...new Set(casos.map(decade))].sort().reverse())controls[2].add(new Option(d+'–'+(+d+9),d));
for(const p of [...new Set(Object.values(medios).flat().map(m=>m.plataforma))].sort((a,b)=>a.localeCompare(b,'es')))controls[3].add(new Option(p,p));
const pressed=(el,b)=>el.setAttribute('aria-pressed',String(b));
const unidentified=()=>`<span class="unknown-portrait" role="img" aria-label="Autor sin identificar">${icon("unknown")}<span>Sin autor identificado</span></span>`;
const withheld=()=>`<span class="unknown-portrait" role="img" aria-label="Retrato no localizado">${icon("unknown")}<span>Retrato no localizado</span></span>`;
const contextual=c=>`<span class="context-portrait"><img src="${esc(c.imagenContexto)}" alt="${esc(c.fotoContexto)} (imagen de contexto)" loading="lazy" decoding="async"><span class="context-label">Imagen de contexto</span></span>`;
const photoMarkup=(c,head=false)=>c.sinResolver?unidentified():c.sinRetrato?withheld():`<img ${head?`style="${style(c)}" alt="${c.nombre}"`:'alt=""'} src="${photoUrl(c)}" data-case-photo ${head?"":"loading=\"eager\""} decoding="async">`;
const card=c=>`<div class="card" style="${style(c)}">
<a class="open" href="#caso-${c.num}" aria-label="Abrir expediente de ${c.nombre}">
<span class="shot">${photoMarkup(c)}
<span class="caption"><strong>${c.nombre}</strong><span class="alias">${c.alias}</span><span class="case-category">${caseCategory(c)}</span></span></span>
<span class="code">EXP. ${c.num}</span>
<span class="place">${icon('pin')}${c.pais} <em>·</em> ${c.anio} ${icon('arrow')}</span></a>
<button class="save" data-save="${c.id}" aria-label="Guardar a ${c.nombre}" aria-pressed="${saved.has(c.id)}">${icon('mark')}</button></div>`;
function render(){
 const terms=normalize(field.value).split(' ');
 const [country,status,year,platform]=controls.map(el=>el.value);
 const found=casos.filter(c=>collectionMatches(c,collection)&&(!onlySaved||saved.has(c.id))&&(!country||country===c.pais)&&(!status||status===c.tipo)&&(!year||year===decade(c))&&(!platform||(medios[c.id]||[]).some(m=>m.plataforma===platform))&&terms.every(w=>index.get(c.id).includes(w)));
 const sort=$('sort');
 if(sort.value==='az')found.sort((a,b)=>a.nombre.localeCompare(b.nombre,'es'));
 if(['old','recent'].includes(sort.value))found.sort((a,b)=>(a.anio-b.anio)*(sort.value==='old'?1:-1));
 $('orderText').textContent=sort.selectedOptions[0].text;
 $('total').textContent=saved.size||'';
 $('amount').textContent=found.length;
 $('heading').textContent=onlySaved?(found.length===1?'guardado':'guardados'):(found.length===1?'expediente':'expedientes');
 $('announce').textContent=found.length+' '+$('heading').textContent;
 $('clear').hidden=!field.value;
 document.querySelector('kbd').hidden=!!field.value;
 pressed($('all'),!onlySaved);pressed($('saved'),onlySaved);
 pressed($('homicides'),!onlySaved&&area==='homicides');pressed($('other'),!onlySaved&&area==='other');
 $('homicide-collections').hidden=onlySaved||area!=='homicides';
 $('other-collections').hidden=onlySaved||area!=='other';
 $('collectionsTitle').textContent=onlySaved?'Tus expedientes':area==='homicides'?'Colecciones de homicidios':'Categorías de otros delitos';
 $('area-title').innerHTML=(onlySaved?'Guardados':area==='homicides'?'Asesinatos y homicidios':'Otros delitos')+'<span>.</span>';
 $('area-description').textContent=onlySaved?'Todos tus expedientes guardados, independientemente de la categoría.':area==='homicides'?'Casos con condena por asesinato u homicidio. Consulta sus expedientes, fotografías y resoluciones judiciales.':'Fraudes, corrupción, delitos fiscales, ciberdelitos y otros procesos, en un archivo separado.';
 collectionButtons.forEach(b=>{const key=b.dataset.collection;pressed(b,key===collection);b.querySelector('.collection-count').textContent=casos.filter(c=>(!onlySaved||saved.has(c.id))&&collectionMatches(c,key)).length});
 $('collection-note').hidden=collection==='all';$('collection-note').textContent=collectionNotes[collection]||'';
 const active=controls.filter(el=>el.value);
 $('nf').textContent=active.length||'';
 $('applied').innerHTML=active.map(el=>`<button data-remove="${el.id}">${el.selectedOptions[0].text} ${icon('x')}</button>`).join('');
 cards.innerHTML=found.map(card).join('');
 $('empty').hidden=!!found.length;
 if(!found.length){
  const first=onlySaved&&!saved.size;
  $('empty').querySelector('h3').textContent=first?'Aún no has guardado expedientes':'Sin coincidencias';
  $('empty').querySelector('p').textContent=first?'Usa el marcador de una ficha para volver a ella aquí.':area==='homicides'&&!onlySaved?'Prueba con otro nombre o cambia a Otros delitos si buscas un caso de otra categoría.':'Prueba con otro nombre o quita algún filtro.';
  $('empty').querySelector('button').textContent=first?'Explorar el archivo':'Limpiar búsqueda y filtros';
 }
}
function reset(){field.value='';controls.forEach(e=>e.value='');render()}
function section(a){onlySaved=a==='saved';area=onlySaved?'homicides':a;collection=onlySaved?'all':area;reset();$('panel').hidden=true;$('filter').setAttribute('aria-expanded','false')}
collectionButtons.forEach(b=>b.onclick=()=>{collection=b.dataset.collection;render()});
$('all').onclick=$('homicides').onclick=()=>section('homicides');
$('other').onclick=()=>section('other');
$('saved').onclick=()=>section('saved');
$('filter').onclick=()=>{$('panel').hidden=!$('panel').hidden;$('filter').setAttribute('aria-expanded',!$('panel').hidden)};
$('clear').onclick=()=>{field.value='';render();field.focus()};
field.oninput=render;
[...controls,$('sort')].forEach(el=>el.onchange=render);
$('applied').onclick=e=>{const el=e.target.closest('button');if(el){$(el.dataset.remove).value='';render()}};
document.querySelectorAll('.reset').forEach(el=>el.onclick=()=>{if(onlySaved&&!saved.size){section('homicides');return}collection=onlySaved?'all':area;reset()});
function view(list){
 cards.classList.toggle('list',list);pressed($('rows'),list);pressed($('tiles'),!list);
}
$('rows').onclick=()=>view(true);$('tiles').onclick=()=>view(false);
document.addEventListener('keydown',e=>{if(e.key==='/'&&!detail.open&&!guide.open&&document.activeElement!==field){e.preventDefault();field.focus()}});
function announce(msg){
 clearTimeout(noticeTimeout);$('notice').textContent=msg;
 noticeTimeout=setTimeout(()=>$('notice').textContent='',1900);
}
function save(btn){
 const id=btn.dataset.save;
 if(saved.has(id))saved.delete(id);else saved.add(id);
 let persisted=true;
 try{localStorage.setItem('rastro.saved',JSON.stringify([...saved]))}catch{persisted=false}
 if(onlySaved&&!saved.has(id))render();
 else{
  $('total').textContent=saved.size||'';
  document.querySelectorAll(`[data-save="${id}"]`).forEach(b=>pressed(b,saved.has(id)));
 }
 if(detail.open){pressed(btn,saved.has(id));btn.innerHTML=icon('mark')+(saved.has(id)?'Guardado':'Guardar')}
 else announce(!persisted?'Solo se conservará en esta sesión':saved.has(id)?'Expediente guardado':'Eliminado de guardados');
}
document.addEventListener('click',e=>{const btn=e.target.closest('[data-save]');if(btn)save(btn)});
const host=url=>new URL(url).hostname.replace(/^www\./,'');
const link=(url,txt)=>`<a href="${esc(url)}" rel="noopener noreferrer" target="_blank">${esc(txt)} ↗</a>`;
function gallerySection(c){
 const items=c.galeria||[];
 if(!items.length)return '';
 return `<section class="media-section"><h3>Archivo fotográfico</h3><div class="archive-gallery">${items.map(a=>`<figure><a href="${esc(a.src)}" target="_blank" rel="noopener noreferrer"><img src="${esc(a.src)}" alt="${esc(a.titulo)}" loading="lazy" decoding="async"></a><figcaption><h4>${esc(a.titulo)}</h4><p>${esc(a.detalle)}</p><small>${esc(a.credito)}</small><div>${link(a.url,'Fuente original')}${a.licencia?link(a.licencia,'Licencia'):''}</div></figcaption></figure>`).join('')}</div></section>`;
}
function mediaSection(c){const list=medios[c.id]||[];return `<section class="media-section"><h3>Documentales, series y películas</h3><p class="media-note">Consulta para España: ${list.some(m=>m.fechaConsulta)?esc(list.find(m=>m.fechaConsulta).fechaConsulta):"30–31/12/2026"}. Una ficha de catálogo no garantiza que esté incluida en tu suscripción. Los catálogos cambian.</p>${list.length?`<div class="media-grid">${list.map(m=>`<div class="media-card">${m.imagen?`<img class="media-cover" src="${esc(m.imagen)}" alt="Imagen promocional de ${esc(m.titulo)}" data-cover loading="lazy" referrerpolicy="no-referrer">`:''}<div class="media-info"><span class="media-kind">${esc(m.tipo)}</span><h4>${esc(m.titulo)}</h4><span class="media-platform">${esc(m.plataforma)}</span><p class="media-state">${esc(m.estado)}</p><p>${esc(m.descripcion)}</p>${link(m.url,m.estado.includes('No disponible')?'Consultar disponibilidad':'Abrir ficha o plataforma')}${m.imagen?'<small class="media-credit">Imagen promocional · JustWatch</small>':''}</div></div>`).join('')}</div>`:'<p>No se ha verificado un título relacionado disponible.</p>'}</section>`;}
function route(){
 const c=casos.find(c=>location.hash==='#caso-'+c.num);
 if(!c){if(detail.open)detail.close();document.title='Rastro · Archivo criminal';return}
 if(!onlySaved&&!collectionMatches(c,collection)){const target=otherKeys.find(k=>collectionMatches(c,k))||(['unsolved','acquitted'].find(k=>collectionMatches(c,k))||'homicides');area=otherKeys.includes(target)?'other':'homicides';collection=target;reset()}
 document.title=c.nombre+' · Rastro';
 const related=c.id==='17'?'37':c.id==='37'?'17':null;
 const other=casos.find(f=>f.id===related);
 detail.innerHTML=`<button class="close" aria-label="Cerrar">${icon('x')}</button>
 <div class="head">${photoMarkup(c,true)}<div>
 <small>EXP. ${c.num}</small><h2 id="name">${c.nombre}</h2><p>${c.alias}</p>
 <div class="actions"><button data-save="${c.id}" aria-pressed="${saved.has(c.id)}">${icon('mark')}${saved.has(c.id)?'Guardado':'Guardar'}</button>
 <button id="copy">${icon('share')}Enlace</button></div></div></div>
 <article><dl>${[['Categoría',caseCategory(c)],['Jurisdicción',c.region+', '+c.pais],['Hechos',c.hechos],['Caso',c.balance],[c.sinResolver?'Año de referencia':'Condena de referencia',c.anio],['Pena',c.pena],[c.sinResolver||c.situacion||['temporal','historico'].includes(c.tipo)?'Situación judicial':'Libertad condicional',c.situacion||(c.tipo==='capital'?'No aplicable':labels[c.tipo])]].map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
 <p>${c.relato}</p><h3>${c.pista}</h3><p>${c.detalle}</p><h3>${c.sinResolver?"Estado del expediente":"Condena y posibles revisiones"}</h3><p>${c.revision}</p>
 ${other?`<a href="#caso-${other.num}">Expediente relacionado · ${other.nombre} →</a>`:''}
 ${gallerySection(c)}
 ${mediaSection(c)}
 <h3>Fuentes</h3>${c.credito?`<p class="media-note">${esc(c.credito)}${c.licencia?' · '+link(c.licencia,'Licencia'):''}</p>`:''}<div class="links">${c.fuentes.map((s,i)=>link(s,(i+1)+'. '+host(s))).join('')}${c.foto?link(c.foto,'Foto · '+host(c.foto)):''}</div></article>`;
 $('copy').onclick=async()=>{try{await navigator.clipboard.writeText(location.href);$('copy').textContent='Copiado'}catch{window.prompt('Copia este enlace',location.href)}};
 if(!detail.open)detail.showModal();
 detail.scrollTop=0;
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#caso-"]');
 if(a){e.preventDefault();if(detail.open)history.replaceState(history.state,'',a.hash);else history.pushState({fromRastro:true},'',a.hash);route()}
});
for(const dlg of [detail,guide]){
 function close(){
  dlg.close();
  if(dlg===detail){
   if(history.state?.fromRastro)history.back();
   else history.replaceState(null,'',location.pathname+location.search);
   document.title='Rastro · Archivo criminal';
  }
 }
 dlg.addEventListener('cancel',e=>{e.preventDefault();close()});
 dlg.addEventListener('click',e=>{
  if(e.target.closest('.close'))close();
  else if(e.target===dlg){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()}
 });
}
$('credits').onclick=$('about').onclick=()=>{guide.showModal();guide.scrollTop=0};
window.addEventListener('popstate',route);
window.addEventListener('hashchange',()=>{if(!detail.open)route()});
const narrow=matchMedia('(max-width:570px)');
function hint(){field.placeholder=narrow.matches?'Nombre, alias, víctima…':'Buscar por nombre, alias, víctima o lugar…'}
narrow.addEventListener('change',hint);hint();render();route();

