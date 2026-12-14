import {brand,catalog,destinations,types} from './config.js';
import {getServices} from './services.js';
const services=getServices(brand.mode);
const $=(s,root=document)=>root.querySelector(s);
const main=$('#main'), modal=$('#dialog');
const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem('maison-'+key))??fallback}catch{return fallback}};
const write=(key,value)=>{try{localStorage.setItem('maison-'+key,JSON.stringify(value));return true}catch{return false}};
let lang=read('language','es'), items=read('catalog',catalog), favorites=read('favorites',[]), settings=read('brand',brand);
const t=(es,en)=>lang==='en'?en:es;
const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=value=>new Intl.NumberFormat(t('es-ES','en-IE'),{style:'currency',currency:'EUR',maximumFractionDigits:0}).format(value);
const paths={villas:['Villas','Villas'],yates:['Yates','Yachts'],jets:['Jets privados','Private jets'],eventos:['Eventos','Events'],concierge:['Concierge','Concierge'],experiencias:['Experiencias','Experiences'],destinos:['Destinos','Destinations'],nosotros:['Sobre MAISON','About MAISON'],contacto:['Contacto','Contact'],faq:['Preguntas frecuentes','Frequently asked questions'],favoritos:['Favoritos','Favourites'],admin:['Administración demo','Demo administration'],privacidad:['Privacidad demo','Demo privacy'],legal:['Aviso legal demo','Demo legal notice'],cookies:['Cookies demo','Demo cookies']};
const title=key=>t(...paths[key]);
const homeSections=new Set(["villas","yates","jets","experiencias","eventos","concierge","destinos","contacto","faq"]);
const a=(key,label=title(key),cls='')=>`<a class="${cls}" href="${!page&&homeSections.has(key)?'#'+key:`/luxuryHospitalityDemo/${key}/`}"${page===key?' aria-current="page"':''}>${label}</a>`;
const logo=()=>`<a href="/luxuryHospitalityDemo/" class="wordmark" aria-label="${escape(settings.name)} ${escape(settings.descriptor)} · ${t('Inicio','Home')}">${escape(settings.name)}<span>${escape(settings.descriptor)}</span></a>`;
const btn=(label,action,cls='')=>`<button type="button" class="btn ${cls}" data-action="${action}">${label}</button>`;
const photoAlt=name=>({villa:t('Villa contemporánea con piscina','Contemporary villa with pool'),pool:t('Piscina al aire libre','Outdoor swimming pool'),interior:t('Interior de una villa','Villa interior'),yacht:t('Embarcación en el mar','Boat at sea'),coast:t('Costa mediterránea','Mediterranean coast'),sea:t('Oleaje junto a la costa','Waves along the coast'),dining:t('Espacio preparado para un evento','Venue set up for an event'),jet:t('Aeronave en pista','Aircraft on the runway'),food:t('Interior de un restaurante','Restaurant interior')})[name]??'';
const img=(name,alt=photoAlt(name),loading='lazy')=>`<img src="/luxuryHospitalityDemo/media/${escape(name)}.webp" srcset="/luxuryHospitalityDemo/media/${escape(name)}-small.webp 720w, /luxuryHospitalityDemo/media/${escape(name)}.webp 1440w" sizes="(max-width: 550px) 90vw, (max-width: 850px) 45vw, 46vw" alt="${escape(alt)}" loading="${loading}" decoding="async">`;
const cover=(title,desc)=>`<section class="section page-head"><span class="eyebrow">${escape(settings.name)} · ${t('Demostración','Demo')}</span><h1>${title}</h1>${desc?`<p class="lead">${desc}</p>`:''}</section>`;
const demo=()=>t('Demostración comercial. Catálogo, precios y disponibilidad ficticios. Imágenes ilustrativas.','Commercial demo. Fictional listings, prices and availability. Illustrative images.');
const parts=location.pathname.replace(/^\/luxuryHospitalityDemo(?=\/|$)/i, '').split('/').filter(Boolean);
const [page,pathId]=parts;
const id=pathId??new URLSearchParams(location.search).get('ficha');
const featured=(kind,n)=>items.filter(item=>item.active&&item.kind===kind).slice(0,n);
const link=item=>item.id.startsWith('demo-')?`/luxuryHospitalityDemo/${item.kind}/?ficha=${encodeURIComponent(item.id)}`:`/luxuryHospitalityDemo/${item.kind}/${item.id}/`;
const save=item=>`<button type="button" class="save" data-save="${item.id}" aria-pressed="${favorites.includes(item.id)}" aria-label="${t('Guardar en favoritos','Save to favourites')}">${favorites.includes(item.id)?'♥':'♡'}</button>`;
const price=item=>`${money(item.price)} / ${item.kind==='villas'?t('noche','night'):t('día','day')}`;
const card=item=>`<article class="card"><a class="card-media" href="${link(item)}" tabindex="-1" aria-label="${escape(item.name)}">${img(item.photo,'')}</a>${save(item)}<h3><a href="${link(item)}">${escape(item.name)}</a></h3><p>${escape(item.zone)} · ${item.guests} ${t('personas','guests')} · ${price(item)}</p></article>`;
const grid=results=>results.length?`<div class="grid">${results.map(card).join('')}</div>`:`<p>${t('No hay resultados con esta selección.','There are no results for this selection.')}</p>`;
const showcase=(key,photo,headline,description)=>`<section class="split"${key==='yates'?'':` id="${key}" tabindex="-1"`}>${img(photo)}<div><span class="eyebrow">${title(key)}</span><h2>${headline}</h2><p>${description}</p>${key==='yates'?a('yates',t('Ver embarcaciones','View yachts'),'btn'):a('contacto',t('Consultar','Enquire'),'btn')}</div></section>`;
const collection=(key,headline)=>{const rest=featured(key,items.length).slice(3);return `<section class="section maison-anchor" id="${key}" tabindex="-1"><div class="heading"><h2>${headline}</h2></div>${grid(featured(key,3))}${rest.length?`<details class="maison-more"><summary class="btn">${t('Ver colección completa','View full collection')}</summary>${grid(rest)}</details>`:''}</section>`;};
const faq=()=>[
 [t('¿Puedo reservar desde la demo?','Can I book through the demo?'),t('Puedes simular una solicitud y revisar el resumen. No se envían solicitudes ni se efectúan reservas.','You can simulate an enquiry and review the summary. Nothing is sent or booked.')],
 [t('¿Los precios y las fotos corresponden a propiedades reales?','Are these photos and prices for real listings?'),t('Las imágenes son ilustrativas y los nombres, precios y calendarios son ficticios.','Images are illustrative. Listing names, prices and calendars are fictional.')],
 [t('¿Dónde se guardan mis favoritos?','Where are favourites saved?'),t('En el navegador que estés utilizando, sin crear una cuenta.','In your current browser, without an account.')],
 [t('¿Qué destinos puedo explorar?','Which destinations can I explore?'),t('Ibiza, Mallorca, Formentera, Marbella, Menorca y la Costa Brava.','Ibiza, Mallorca, Formentera, Marbella, Menorca and the Costa Brava.')]
].map(([q,r])=>`<details><summary>${q}</summary><p>${r}</p></details>`).join('');
const options=values=>values.map(v=>Array.isArray(v)?`<option value="${escape(v[0])}">${escape(v[1])}</option>`:`<option>${escape(v)}</option>`).join('');
const field=(label,name,type='text',extra='')=>`<label>${label}<input type="${type}" name="${name}" ${extra}></label>`;
const select=(label,name,values,extra='')=>`<label>${label}<select name="${name}" ${extra}>${options(values)}</select></label>`;
const all=['',t('Cualquiera','Any')];
const zones=destinations.map(([zone])=>zone);
const features=[['view',t('Vistas','Views')],['garden',t('Jardín','Garden')]];
const typeOptions=types.map((type,i)=>[i,t(...type)]);
const isoDay=new Date().toISOString().slice(0,10);
const date=(label,name,required=false)=>field(label,name,'date',`min="${isoDay}" ${required?'required':''}`);
const form=(kind='contact',item)=>`<form data-request="${kind}"><p class="note">${t('Simulación local. Utiliza únicamente datos de prueba.','Local simulation. Use test data only.')}</p><div class="form-grid">${field(t('Nombre','Name'),'name','text','required maxlength="80" value="Cliente demo" autocomplete="off"')}${field('Email','email','email','required value="demo@example.com" autocomplete="off"')}${field(t('Teléfono','Phone'),'phone','tel','required pattern="[+0-9 \\(\\)\\-]{6,24}" value="+34 000 000 000" autocomplete="off"')}${kind==='flight'?field(t('Aeropuerto de origen','Departure airport'),'origin','text','required maxlength="60"')+field(t('Aeropuerto de destino','Arrival airport'),'destination','text','required maxlength="60"')+select(t('Trayecto','Trip'),'trip',[[1,t('Ida','One way')],[2,t('Ida y vuelta','Round trip')]])+select(t('Aeronave','Aircraft'),'aircraft',['Light Jet','Midsize Jet','Heavy Jet','Ultra Long Range']):select(t('Destino','Destination'),'destination',item?[item.zone]:zones)}${date(t('Llegada / fecha','Arrival / date'),'arrival',true)}${date(t('Salida / regreso','Departure / return'),'departure')}${field(t('Personas','Guests'),'guests','number',`required value="2" min="1" max="${item?.guests??250}"`)}${field(t('Presupuesto (€)','Budget (€)'),'budget','number','min="0" max="10000000"')}${item?field(t('Selección','Selection'),'service','text',`readonly value="${escape(item.name)}"`):select(t('Servicio','Service'),'service',kind==='flight'?[title('jets')]:([kind,...['villas','yates','eventos','concierge','experiencias'].filter(key=>key!==kind)].filter(key=>paths[key]).map(title)))}</div><label>${t('Preferencias','Preferences')}<textarea name="comments" maxlength="700"></textarea></label><div class="actions"><button class="btn filled" type="submit">${t('Simular solicitud','Simulate enquiry')}</button></div><div role="status" class="note"></div></form>`;
const map=()=>`<section class="section" id="destinos"><div class="heading"><h2>${t('El Mediterráneo, a tu ritmo.','The Mediterranean, at your pace.')}</h2><div class="tools">${btn(t('Mapa interactivo','Interactive map'),'live-map')}${btn(t('Listado','List'),'list-map')}</div></div><div class="map" id="map-panel"><svg viewBox="0 0 760 240" aria-hidden="true"><rect width="760" height="240" fill="#bbcfc8"/><path d="M0 0h640l-45 33-80 17-64 32-89-6-44 27-16 51-75 9-28 37-54-9-67 31H0zM440 123l22-8 26 9-17 16-28 4zM510 100l42-12 21 17-25 16-39-5zM590 77l29-5 9 10-19 10-20-4z" fill="#e9e1d3" stroke="#799589"/></svg><div class="pins">${zones.map(z=>`<button type="button" class="btn" data-zone="${z}" aria-pressed="false">${z}</button>`).join('')}</div></div><p class="note">${t('Ubicaciones orientativas. La vista cartográfica carga OpenStreetMap al solicitarla.','Approximate locations. The map loads OpenStreetMap when requested.')}</p><div id="map-results">${grid(featured('villas',3))}</div></section>`;
const sections={
  eventos:[['Bodas privadas','Private weddings'],['Eventos corporativos','Corporate events'],['Celebraciones exclusivas','Exclusive celebrations'],['Cenas privadas','Private dining']],
  experiencias:[['Gastronomía','Gastronomy'],['Experiencias náuticas','Experiences at sea'],['Beach clubs','Beach clubs'],['Bienestar','Wellness'],['Deporte','Sport'],['Experiencias a medida','Bespoke experiences']],
  concierge:[['Restaurantes y reservas VIP','Restaurants and VIP bookings'],['Traslados y chófer privado','Transfers and private driver'],['Chef privado','Private chef'],['Seguridad privada','Private security'],['Asistencia personalizada','Personal assistance'],['Organización de viajes','Travel planning']],
  jets:[['Light Jet','Light Jet'],['Midsize Jet','Midsize Jet'],['Heavy Jet','Heavy Jet'],['Ultra Long Range','Ultra Long Range']]
};
const photos={eventos:'dining',experiencias:'coast',concierge:'food',jets:'jet'};
const descriptions={
  eventos:[['Una finca entre olivos, una mesa al atardecer y un espacio para los tuyos.','An olive grove, a table at sunset and room for your closest people.'],['Reúne a tu equipo en una villa con espacios para trabajar y celebrar.','Bring your team together in a villa with space to work and celebrate.'],['Elige el lugar, la música y el ambiente de la ocasión.','Choose the setting, music and atmosphere for the occasion.'],['Diseña un menú de temporada con un chef privado.','Design a seasonal menu with a private chef.']],
  experiencias:[['Descubre productores locales y disfruta de una mesa de temporada.','Meet local producers and enjoy seasonal food.'],['Explora calas y fondeaderos con tu propio itinerario.','Explore coves and anchorages on your own itinerary.'],['Un día junto al mar, con mesa y tumbonas listas a tu llegada.','A day by the sea, with a table and loungers ready when you arrive.'],['Organiza una sesión de yoga, tratamientos y tiempo para descansar.','Arrange yoga, treatments and time to unwind.'],['Prueba rutas guiadas de ciclismo, senderismo o actividades en el agua.','Try guided cycling, hiking or activities on the water.'],['Combina tus actividades en una propuesta personalizada.','Bring your activities together in a personalised plan.']],
  concierge:[['Organiza mesas, accesos a clubs y ocasiones especiales.','Arrange tables, club access and special occasions.'],['Coordina la llegada al aeropuerto y los desplazamientos durante tu estancia.','Coordinate airport arrivals and travel throughout your stay.'],['Acuerda el menú y el servicio en tu alojamiento.','Arrange menus and service at your accommodation.'],['Consulta opciones de seguridad adaptadas al alojamiento y al evento.','Explore security options for your accommodation or event.'],['Cuenta con un punto de contacto durante el viaje.','Use a single point of contact throughout your trip.'],['Combina estancias, rutas y experiencias en un itinerario.','Bring stays, routes and experiences into one itinerary.']],
  jets:[['Para viajes cortos con grupos reducidos.','For short flights with smaller groups.'],['Cabina más amplia para rutas regionales.','More cabin space on regional routes.'],['Espacio para grupos mayores y trayectos largos.','Space for larger groups and longer routes.'],['Pensado para trayectos intercontinentales.','Designed for intercontinental routes.']]
};
function home(){
 return `<div class="maison-backdrop" aria-hidden="true" style="--maison-sea:url(/luxuryHospitalityDemo/media/yacht.webp)"></div><section class="hero"><picture><source media="(max-width:650px)" srcset="/luxuryHospitalityDemo/media/poster-mobile.webp"><img fetchpriority="high" src="/luxuryHospitalityDemo/media/${brand.hero.poster}.webp" alt=""></picture><video autoplay muted loop playsinline preload="metadata" aria-hidden="true"></video><div class="hero-copy"><span class="eyebrow">${t('Estancias privadas · Mediterráneo','Private escapes · Mediterranean')}</span><h1>${t('El arte de vivir<br><em>lo extraordinario.</em>','The art of<br><em>extraordinary living.</em>')}</h1><p>${t('Villas para compartir, días en el mar y experiencias privadas. De Ibiza a la Costa del Sol.','Villas to share, days at sea and private experiences. From Ibiza to the Costa del Sol.')}</p><div class="actions">${a('villas',t('Explorar villas','Explore villas'),'btn solid')}${a('contacto',t('Diseñar mi viaje','Design my escape'),'btn')}</div></div><div class="hero-bottom"><a href="#maison" class="eyebrow">${t('Descubrir','Discover')} ↓</a>${btn(t('Pausar vídeo','Pause video'),'video')}</div></section>
 <section class="section intro" id="maison"><div><span class="eyebrow">${escape(settings.name)}</span><h2>${t('El Mediterráneo, <em>a tu ritmo.</em>','The Mediterranean, <em>at your pace.</em>')}</h2></div><div><p>${t('Una casa para reunir a los tuyos, una cala a la que solo se llega por mar o una cena al aire libre. Elige cómo quieres pasar esos días y reúne tu viaje en una sola solicitud.','A home for the people you love, a cove reached only by sea or dinner outdoors. Choose how to spend your time and bring the trip together in one enquiry.')}</p><p><a class="intro-link" href="#experiencias">${t('Explorar experiencias','Explore experiences')}</a></p></div></section>
 <div class="maison-coast-window" aria-hidden="true"></div>
 ${collection('villas',t('Refugios privados.','Private retreats.'))}
 ${showcase('experiencias','coast',t('Días que merecen recordarse.','Days worth remembering.'),t('De una travesía al amanecer a una mesa junto al mar.','From a crossing at sunrise to a table by the sea.'))}
 ${showcase('yates','yacht',t('El mar es tuyo.','The sea is yours.'),t('Encuentra una embarcación para un día de calas o una estancia a bordo.','Find a boat for a day in the coves or a longer stay aboard.'))}
 ${collection('yates',t('La colección náutica.','The yacht collection.'))}
 ${showcase('jets','jet',t('Tu viaje empieza en pista.','Your getaway begins on the runway.'),t('Diseña una ruta y simula una solicitud de vuelo privado.','Plan a route and simulate a private flight enquiry.'))}
 ${showcase('eventos','dining',t('Una mesa para celebrar.','A table for celebrating.'),t('Bodas, encuentros de empresa y celebraciones privadas.','Weddings, corporate gatherings and private celebrations.'))}
 ${showcase('concierge','food',t('Todo lo que rodea al viaje.','Everything around the journey.'),t('Traslados, mesas, chefs y planes personalizados.','Transfers, tables, chefs and tailored plans.'))}
 <section class="section"><div class="heading"><h2>${t('Escenas del Mediterráneo.','Mediterranean scenes.')}</h2><div class="tools">${btn('←','gallery-back')}${btn('→','gallery-next')}</div></div><div class="scroll-gallery" tabindex="0" aria-label="${t('Galería','Gallery')}">${['coast','pool','sea','dining'].map(p=>img(p)).join('')}</div></section>${map()}
 <section class="section intro"><h2>${t('De la idea al itinerario.','From idea to itinerary.')}</h2><ol><li>${t('Elige destino y fechas.','Choose destination and dates.')}</li><li>${t('Guarda tus villas y embarcaciones favoritas.','Save your favourite villas and yachts.')}</li><li>${t('Simula tu solicitud y revisa el resumen.','Simulate an enquiry and review the summary.')}</li></ol></section>
 <section class="section maison-anchor" id="faq" tabindex="-1"><h2>${title('faq')}</h2>${faq()}</section><section class="section intro"><h2>${t('Imagina tu próxima escapada.','Imagine your next escape.')}</h2><div>${btn(t('Abrir asistente demo','Open demo assistant'),'assistant','filled')} ${a('contacto',title('contacto'),'btn')}</div></section><section class="section maison-anchor" id="contacto" tabindex="-1"><h2>${title('contacto')}</h2>${form()}</section>`;
}
function listing(kind){
 const villa=kind==='villas';
 return cover(title(kind),demo())+`<section class="section"><form class="filters" id="filters">${select(t('Zona','Area'),'zone',[all,...zones])}${field(t('Capacidad mínima','Minimum capacity'),'guests','number','min="1" max="250"')}${field(t('Presupuesto máximo (€)','Maximum budget (€)'),'price','number','min="0"')}${villa?field(t('Dormitorios mínimos','Minimum bedrooms'),'rooms','number','min="1"')+select(t('Piscina','Pool'),'pool',[all,['yes',t('Sí','Yes')],['no','No']])+select(t('Característica','Feature'),'feature',[all,...features])+date(t('Llegada','Arrival'),'start')+date(t('Salida','Departure'),'end'):select(t('Tipo','Type'),'type',[all,...typeOptions])+field(t('Eslora mínima (m)','Minimum length (m)'),'size','number','min="1"')}${select(t('Orden','Sort'),'sort',[['featured',t('Destacados','Featured')],['price',t('Menor precio','Lowest price')],['guests',t('Mayor capacidad','Largest capacity')]])}<button type="reset" class="btn">${t('Limpiar','Clear')}</button></form><p id="result-count" class="note" role="status"></p><div id="results"></div></section>`;
}
function matches(item,data){
 const has=(key)=>Boolean(data.get(key));
 const min=(key)=>!has(key)||item[key]>=Number(data.get(key));
 const exact=(key)=>!has(key)||String(item[key])===data.get(key);
 const start=data.get('start'),end=data.get('end');
 const first=start?new Date(start+'T00:00:00Z'):null;
 const last=end?new Date(end+'T00:00:00Z'):first;
 const datesValid=!first||!last||last>=first;
 let calendarFree=true;
 if(first&&last&&datesValid){
   const year=first.getUTCFullYear(), month=first.getUTCMonth(), blocked=10+(item.open??1);
   const currentMonth=new Date(Date.UTC(year,month,blocked));
   const nextBlocked=currentMonth<first?new Date(Date.UTC(year,month+1,blocked)):currentMonth;
   calendarFree=nextBlocked>last;
 }
 return item.active&&exact('zone')&&min('guests')&&min('rooms')&&min('size')&&exact('type')&&exact('feature')&&(!has('price')||item.price<=Number(data.get('price')))&&(!has('pool')||item.pool===(data.get('pool')==='yes'))&&datesValid&&calendarFree;
}
function details(item){
 const villa=item.kind==='villas';
 const info=villa?t(`${item.rooms} dormitorios · ${item.baths} baños · ${item.size} m² · ${item.pool?'Piscina privada':'Sin piscina'}`,`${item.rooms} bedrooms · ${item.baths} bathrooms · ${item.size} m² · ${item.pool?'Private pool':'No pool'}`):`${t(...types[item.type])} · ${item.size} m · ${item.rooms} ${t('cabinas','cabins')} · ${item.crew} ${t('tripulantes','crew')}`;
 return cover(escape(item.name),`${escape(item.zone)} · ${item.guests} ${t('personas','guests')} · ${price(item)}`)+`<section class="section"><div class="gallery"><img id="photo-large" src="/luxuryHospitalityDemo/media/${item.photo}.webp" alt="${t('Imagen ilustrativa','Illustrative image')}"><div class="thumbs">${item.gallery.map((photo,i)=>`<button type="button" data-photo="${photo}" aria-label="${t('Ver foto','View photo')} ${i+1}">${img(photo)}</button>`).join('')}</div></div><div class="tools"><button class="btn" type="button" data-save="${item.id}" aria-pressed="${favorites.includes(item.id)}">${favorites.includes(item.id)?'♥':'♡'}</button>${btn(t('Compartir','Share'),'share')}${a('destinos',t('Ver mapa de zonas','View area map'),'btn')}</div><p class="lead">${villa?t('Una estancia privada para compartir días de sol, tardes en la terraza y cenas en casa.','A private retreat for sunny days, afternoons on the terrace and dinners at home.'):t('Una embarcación para descubrir la costa con un itinerario y un servicio adaptados al grupo.','A boat for discovering the coast with a route and service tailored to your group.')}</p><p class="lead">${info}</p><p>${villa?t('Cocina equipada, climatización y terraza. Chef, traslados y limpieza previa solicitud.','Equipped kitchen, climate control and terrace. Chef, transfers and housekeeping on request.'):t('Patrón, zona de sol y equipo básico para baño. Catering y ruta personalizada previa solicitud.','Skipper, sun deck and basic swimming equipment. Catering and custom routing on request.')}</p><p class="note">${demo()}</p><h2>${t('Consultar fechas','Check dates')}</h2>${form('listing',item)}</section>`;
}
function service(key){
 const custom=key==='concierge'?read('services',[]):[];
 return cover(title(key),demo())+`<section class="split">${img(photos[key])}<div><h2>${t('A tu medida.','Tailored to you.')}</h2><p>${descriptions[key][0][lang==='en'?1:0]}</p><a class="btn" href="#solicitud">${t('Simular una solicitud','Simulate an enquiry')}</a></div></section><section class="section"><div class="grid">${sections[key].map((labels,i)=>`<article><h3>${t(...labels)}</h3><p>${t(...descriptions[key][i])}</p></article>`).join('')}</div></section><section class="section" id="solicitud"><h2>${t('Tu solicitud','Your enquiry')}</h2>${form(key==='jets'?'flight':key)}</section>`;
}
function admin(){
 const records=items.map(item=>`<div class="list-row"><span><strong>${escape(item.name)}</strong><br>${price(item)} · ${item.active?t('Visible','Published'):t('Oculto','Hidden')}</span><div class="tools">${btn(t('Editar','Edit'),'edit:'+item.id)}${btn(t('Eliminar','Delete'),'delete:'+item.id)}</div></div>`).join('');
 const services=read('services',[]);
 return cover(title('admin'),t('Panel de prueba sin autenticación. Los cambios se guardan en este navegador.','Test panel without authentication. Changes stay in this browser.'))+`<section class="section"><div class="heading"><h2>${t('Resumen','Overview')}</h2><div class="tools">${btn(t('Nueva ficha','New listing'),'edit:')}${btn(t('Restaurar demo','Restore demo'),'reset')}</div></div><p>${items.filter(i=>i.kind==='villas').length} ${title('villas')} · ${items.filter(i=>i.kind==='yates').length} ${title('yates')} · 2 ${t('solicitudes ficticias','fictional enquiries')}</p><details open><summary>${t('Catálogo y fotografía','Catalogue and photography')}</summary>${records}</details><details><summary>${t('Solicitudes de muestra','Sample enquiries')}</summary><p>#001 · Ibiza · ${title('villas')} · 8 pax</p><p>#002 · Mallorca · ${title('yates')} · 6 pax</p></details><details><summary>${t('Servicios personalizados','Custom services')}</summary><p>${t('Modifica los títulos de servicios de ejemplo.','Edit example service titles.')}</p><form id="services-admin"><label>${t('Un servicio por línea','One service per line')}<textarea name="services" maxlength="1600">${escape(services.join('\n'))}</textarea></label><button class="btn filled">${t('Guardar servicios','Save services')}</button><p role="status"></p></form></details><details><summary>${t('Marca e idioma','Brand and language')}</summary><form id="brand-admin" class="form-grid">${field(t('Marca','Brand'),'name','text',`required maxlength="34" value="${escape(settings.name)}"`)}${field(t('Descriptor','Descriptor'),'descriptor','text',`required maxlength="42" value="${escape(settings.descriptor)}"`)}${select(t('Idioma local','Local language'),'language',lang==='en'?[['en','English'],['es','Español']]:[['es','Español'],['en','English']])}<button class="btn filled">${t('Guardar marca','Save brand')}</button></form></details></section>`;
}
const basic=(heading,body)=>cover(heading,'')+`<section class="section">${body}</section>`;
function content(){
 if(!page)return home();
 if(['villas','yates'].includes(page)){
   if(!id)return listing(page);
   const item=items.find(r=>r.id===id&&r.kind===page&&r.active);
   if(item)return details(item);
 }
 if(!id&&sections[page])return service(page);
 switch(page){
   case 'destinos':return cover(title(page),demo())+map();
   case 'nosotros':return basic(title(page),`<h2>${t('El arte de vivir lo extraordinario.','The art of extraordinary living.')}</h2><p class="lead">${t('MAISON es una marca ficticia creada por YourDesignGPT para mostrar cómo se pueden reunir estancias, navegación y servicios a medida en una plataforma de hospitality.','MAISON is a fictional brand by YourDesignGPT that showcases how stays, yachting and bespoke services can come together in a hospitality platform.')}</p>`);
   case 'contacto':return basic(title(page),form());
   case 'faq':return basic(title(page),faq());
   case 'favoritos':return basic(title(page),grid(items.filter(i=>i.active&&favorites.includes(i.id))));
   case 'admin':return admin();
   case 'privacidad':return basic(title(page),`<p>${t('Los formularios son simulaciones locales. No se envían ni guardan sus campos. Si activas el mapa, el navegador solicita teselas a OpenStreetMap.','Forms are local simulations. Their fields are neither sent nor saved. When you enable the map your browser requests tiles from OpenStreetMap.')}</p>`);
   case 'legal':return basic(title(page),`<p>${demo()} ${t('MAISON es una marca ficticia. La demo no admite reservas, contratos ni pagos.','MAISON is a fictional brand. The demo does not accept bookings, contracts or payments.')}</p>`);
   case 'cookies':return basic(title(page),`<p>${t('El sitio utiliza almacenamiento local para idioma, favoritos y cambios de administración en este navegador. No instala publicidad ni analítica.','This site uses local storage for language, favourites and administrative changes in this browser. It has no advertising or analytics.')}</p>`);
   default:return basic(t('Esta página no está disponible.','This page is unavailable.'),`<a class="btn filled" href="/luxuryHospitalityDemo/">${t('Volver a inicio','Return home')}</a>`);
 }
}
function filterResults(){
 const filters=$('#filters');
 if(!filters)return;
 const data=new FormData(filters);
 const results=items.filter(i=>i.kind===page&&matches(i,data));
 if(data.get('sort')==='price')results.sort((a,b)=>a.price-b.price);
 if(data.get('sort')==='guests')results.sort((a,b)=>b.guests-a.guests);
 $('#results').innerHTML=grid(results);
 $('#result-count').textContent=`${results.length} ${t('resultados','results')}`;
}
const motion=matchMedia('(prefers-reduced-motion: reduce)');
let mapInstance,mapMarkers,mapSelection=null;
function render(){
 mapInstance?.remove();
 mapInstance=null;
 mapSelection=null;
 document.documentElement.lang=lang;
 document.title=`${paths[page]?title(page)+' · ':''}${settings.name} — ${settings.descriptor}`;
 document.documentElement.style.setProperty('--dark',brand.palette.dark);
 document.documentElement.style.setProperty('--paper',brand.palette.paper);
 document.documentElement.style.setProperty('--gold',brand.palette.gold);
 $('#header').innerHTML=`<div class="progress"></div><header class="top ${page?'dark':''}">${logo()}<nav aria-label="${t('Navegación principal','Main navigation')}">${['villas','yates','jets','experiencias'].map(k=>a(k)).join('')}</nav><div>${a('favoritos','♡','desktop plain')}${btn(t('EN','ES'),'language','plain')}${btn(t('Menú','Menu'),'menu')}</div></header>`;
 main.innerHTML=content();
 $('#footer').innerHTML=`${logo()}<p>${demo()}</p><nav aria-label="${t('Enlaces de pie','Footer links')}">${['contacto','favoritos','admin','privacidad','legal','cookies'].map(k=>a(k)).join('')}</nav><a href="${brand.developer}">Designed &amp; Developed by YourDesignGPT ↗</a>`;
 if(page!=='admin')$('#footer').insertAdjacentHTML('beforeend',btn('Concierge · Demo','assistant','filled concierge'));
 filterResults();
 const video=$('video');
 if(video){
   const control=$('[data-action=video]');
   let alternate=false;
   const mobile=matchMedia('(max-width: 650px)').matches;
   video.defaultMuted=true;
   video.muted=true;
   video.playsInline=true;
   video.src=mobile?brand.hero.mobile:brand.hero.desktop;
   video.addEventListener('playing',()=>video.classList.add('playing'));
   video.addEventListener('error',()=>{
     if(!alternate&&video.canPlayType('video/webm; codecs=vp9')){
       alternate=true;video.src=mobile?'/luxuryHospitalityDemo/media/hero-mobile.webm':'/luxuryHospitalityDemo/media/hero.webm';
       video.play().catch(sync);
       return;
     }
     video.classList.remove('playing');control.hidden=true;
   });
   const sync=()=>{control.textContent=video.paused?t('Reproducir vídeo','Play video'):t('Pausar vídeo','Pause video');};
   video.addEventListener('play',sync);
   video.addEventListener('pause',sync);
   sync();
   video.play().catch(sync);
 }
 if(!motion.matches&&'IntersectionObserver' in window){
   const observer=new IntersectionObserver((entries,obs)=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('scroll-in');obs.unobserve(entry.target);}}),{threshold:.12});
   main.querySelectorAll('.section>.heading,.split>div').forEach(el=>observer.observe(el));
 }
}
function openModal(html){
 modal.innerHTML=`<button class="btn close" data-action="close" aria-label="${t('Cerrar','Close')}">×</button>${html}`;
 const heading=$('h2',modal);
 if(heading){heading.id='dialog-title';modal.setAttribute('aria-labelledby',heading.id);}
 if(!modal.open)modal.showModal();
}
const assistant=()=>openModal(`<h2>Concierge</h2><p>${t('Asistente automatizado de demostración.','Automated demo assistant.')}</p><form id="assistant"><div class="form-grid">${select(t('Experiencia','Experience'),'kind',[['villas',title('villas')],['yates',title('yates')]])}${select(t('Destino','Destination'),'zone',[all,...zones])}${date(t('Llegada','Arrival'),'start')}${date(t('Salida','Departure'),'end')}${field(t('Personas','Guests'),'guests','number','min="1" value="4" required')}${field(t('Presupuesto por noche o día (€)','Budget per night or day (€)'),'price','number','min="1"')}${select(t('Preferencia para villas','Villa preference'),'feature',[all,...features])}</div><button class="btn filled">${t('Ver sugerencias demo','Show demo suggestions')}</button></form><div id="assistant-result" aria-live="polite"></div>`);
function edit(item){
 const d=item??{id:'',kind:'villas',name:'',zone:zones[0],guests:4,rooms:2,baths:2,crew:1,size:170,price:750,type:0,pool:true,feature:'view',photo:'villa',active:true};
 openModal(`<h2>${t('Ficha de catálogo','Catalogue listing')}</h2><form id="editor" data-id="${escape(d.id)}"><div class="form-grid">${field(t('Nombre','Name'),'name','text',`required maxlength="64" value="${escape(d.name)}"`)}${select(t('Catálogo','Catalogue'),'kind',[['villas',title('villas')],['yates',title('yates')]],d.id?'disabled':'')}${select(t('Zona','Area'),'zone',zones)}${[['guests',t('Capacidad','Capacity')],['rooms',t('Habitaciones / cabinas','Bedrooms / cabins')],['baths',t('Baños','Bathrooms')],['crew',t('Tripulación','Crew')],['size',t('Superficie / eslora','Area / length')],['price',t('Precio (€)','Price (€)')]].map(([k,l])=>field(l,k,'number',`required min="1" max="10000000" value="${d[k]??1}"`)).join('')}${select(t('Piscina','Pool'),'pool',[['true',t('Sí','Yes')],['false','No']])}${select(t('Característica','Feature'),'feature',features)}${select(t('Tipo de barco','Boat type'),'type',typeOptions)}${select(t('Fotografía ilustrativa','Illustrative photo'),'photo',['villa','pool','interior','yacht','coast','sea','dining','jet','food'])}${select(t('Publicación','Publication'),'active',[['true',t('Visible','Published')],['false',t('Oculta','Hidden')]])}</div><button class="btn filled">${t('Guardar ficha','Save listing')}</button><p role="status"></p></form>`);
 for(const key of ['kind','zone','type','pool','feature','photo','active']) modal.querySelector(`[name=${key}]`).value=String(d[key]??({type:0,pool:false,feature:'view'})[key]);
}
function selectZone(zone){
 const results=$('#map-results');
 if(!results)return;
 mapSelection=zone;
 document.querySelectorAll('[data-zone]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.zone===zone)));
 results.innerHTML=grid(items.filter(i=>i.active&&i.zone===zone));
 if(mapInstance){
   const [,lat,lon]=destinations.find(d=>d[0]===zone);
   mapInstance.setView([lat,lon],8);
   mapMarkers[zone]?.openTooltip();
 }
}
let mapAssets;
async function liveMap(){
 const panel=$('#map-panel');
 if(!panel||mapInstance)return;
 mapAssets??=new Promise((resolve,reject)=>{
   const css=document.createElement('link'); css.rel='stylesheet';css.href='/luxuryHospitalityDemo/media/leaflet.css';document.head.append(css);
   const script=document.createElement('script');script.src='/luxuryHospitalityDemo/media/leaflet.js';
   script.onload=resolve;script.onerror=reject;document.head.append(script);
 });
 try{await mapAssets;}catch{panel.setAttribute('aria-label',t('Mapa esquemático','Schematic map'));return;}
 if(!panel.isConnected||mapInstance)return;
 const live=document.createElement('div');live.style.height='390px';panel.prepend(live);
 mapInstance=L.map(live,{scrollWheelZoom:false}).setView([39,0.2],5);
 const tiles=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:17,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(mapInstance);
 const schematic=$('svg',panel);
 tiles.once('tileload',()=>{if(schematic)schematic.style.display='none';});
 tiles.once('tileerror',()=>{if(schematic)schematic.style.display='';});
 mapMarkers=Object.fromEntries(destinations.map(([zone,lat,lon])=>[zone,L.circleMarker([lat,lon],{radius:8,color:'#152825',fillColor:'#c5a576',fillOpacity:1}).addTo(mapInstance).bindTooltip(zone).on('click',()=>selectZone(zone))]));
 if(mapSelection)selectZone(mapSelection);
}
async function action(key,button){
 if(key==='language'){lang=lang==='es'?'en':'es';write('language',lang);render();$('[data-action=language]').focus();}
 if(key==='menu')openModal(`<h2>${t('Explorar MAISON','Explore MAISON')}</h2><nav>${['villas','yates','jets','eventos','concierge','experiencias','destinos','nosotros','contacto','faq','favoritos'].map(k=>a(k)).join('')}</nav>`);
 if(key==='close')modal.close();
 if(key==='assistant')assistant();
 if(key==='video'){
   const v=$('video');
   if(v.paused)await v.play().catch(()=>{button.textContent=t('Vídeo no disponible','Video unavailable');});else v.pause();
 }
 if(key==='share'){
   if(navigator.share){try{await navigator.share({title:document.title,url:location.href});return;}catch(error){if(error.name==='AbortError')return;}}
   try{await navigator.clipboard.writeText(location.href);button.textContent=t('Enlace copiado','Link copied');}
   catch{openModal(`<h2>${t('Compartir ficha','Share listing')}</h2><input aria-label="${t('Enlace','Link')}" readonly value="${escape(location.href)}">`);}
 }
 if(key==='live-map')await liveMap();
 if(key==='list-map'){
   mapInstance?.remove();mapInstance=null;
   const panel=$('#map-panel');
   if(panel.firstElementChild?.matches('.leaflet-container'))panel.firstElementChild.remove();
   const svg=$('svg',panel);if(svg)svg.style.display='';
   $('#map-results').innerHTML=grid(items.filter(i=>i.active));
 }
 if(key.startsWith('gallery-'))$('.scroll-gallery').scrollBy({left:(key==='gallery-next'?1:-1)*($('.scroll-gallery').clientWidth*.8),behavior:motion.matches?'auto':'smooth'});
 if(key.startsWith('edit:'))edit(items.find(i=>i.id===key.slice(5)));
 if(key.startsWith('delete:')&&confirm(t('¿Eliminar esta ficha de prueba?','Delete this test listing?'))){
   items=items.filter(i=>i.id!==key.slice(7));write('catalog',items);render();
 }
 if(key==='reset'&&confirm(t('¿Restaurar el catálogo y la marca originales?','Restore the original catalogue and brand?'))){
   items=catalog;settings=brand;write('catalog',items);write('brand',settings);write('services',[]);render();
 }
}
document.addEventListener('click',event=>{
 const anchor=event.target.closest('a[href^="#"]');
 const target=anchor&&document.getElementById(anchor.hash.slice(1));
 if(!page&&target&&anchor.hash!=='#main'&&!event.metaKey&&!event.ctrlKey&&!event.shiftKey&&!event.altKey){
   event.preventDefault();
   if(modal.open)modal.close();
   if(location.hash!==anchor.hash)history.pushState(null,'',anchor.hash);
   if(target.hasAttribute('tabindex'))target.focus({preventScroll:true});
   target.scrollIntoView({behavior:motion.matches?'auto':'smooth'});
   return;
 }
 const button=event.target.closest('button');
 if(!button)return;
 if(button.dataset.action)action(button.dataset.action,button);
 if(button.dataset.photo)$('#photo-large').src=`/luxuryHospitalityDemo/media/${button.dataset.photo}.webp`;
 if(button.dataset.zone)selectZone(button.dataset.zone);
 if(button.dataset.save){
   const id=button.dataset.save;
   const saved=!favorites.includes(id);
   favorites=saved?[...favorites,id]:favorites.filter(x=>x!==id);
   write('favorites',favorites);
   if(page==='favoritos'){render();return;}
   document.querySelectorAll(`[data-save="${CSS.escape(id)}"]`).forEach(control=>{control.textContent=saved?'♥':'♡';control.setAttribute('aria-pressed',String(saved));});
 }
});
document.addEventListener('input',event=>{if(event.target.form?.id==='filters')filterResults();});
document.addEventListener('reset',event=>{if(event.target.id==='filters')setTimeout(filterResults,0);});
document.addEventListener('submit',event=>{
 event.preventDefault();
 const form=event.target, data=new FormData(form), status=$('[role=status]',form);
 if(form.id==='assistant'){
   const kind=data.get('kind');
   if(kind==='yates')data.delete('feature');
   const found=items.filter(i=>i.kind===kind&&matches(i,data)).slice(0,3);
   $('#assistant-result').innerHTML=`<h3>${t('Propuesta orientativa','Illustrative proposal')}</h3>${grid(found)}`;
 }
 if(form.hasAttribute('data-request')){
   const start=data.get('arrival'),end=data.get('departure'),type=form.dataset.request;
   if((end&&end<start)||(type==='flight'&&data.get('trip')==='2'&&!end)){
     status.textContent=t('Revisa la fecha de salida o regreso.','Check the departure or return date.');return;
   }
   const item=type==='listing'?items.find(i=>i.id===id):null;
   const dates=new FormData();dates.set('start',start);dates.set('end',end);
   const availability=item?matches(item,dates)?t('Disponibilidad simulada. ','Simulated availability. '):t('Fechas ocupadas en el calendario simulado. ','Dates unavailable in the simulated calendar. '):'';
   const summary=services.request({service:data.get('service'),destination:data.get('destination'),guests:data.get('guests'),start,end});
   status.textContent=`${availability}${t('Resumen local','Local summary')} · ${summary.service} · ${summary.destination} · ${summary.start}${summary.end?' → '+summary.end:''} · ${summary.guests} pax. ${t('No se ha enviado ninguna solicitud.','No enquiry has been sent.')}`;
 }
 if(form.id==='editor'){
   const current=items.find(i=>i.id===form.dataset.id);
   const kind=current?.kind??data.get('kind'), photo=data.get('photo');
   const updated={id:current?.id??'demo-'+crypto.randomUUID(),kind,name:data.get('name').trim(),zone:data.get('zone'),photo,active:data.get('active')==='true',pool:data.get('pool')==='true',feature:data.get('feature'),gallery:[...new Set([photo,...(kind==='villas'?['villa','interior','pool']:['yacht','coast','sea'])])],open:current?.open??1};
   for(const key of ['guests','rooms','baths','crew','size','price','type'])updated[key]=Number(data.get(key));
   if(!updated.name){status.textContent=t('Introduce un nombre.','Enter a name.');return;}
   const next=current?items.map(i=>i.id===current.id?updated:i):[...items,updated];
   if(!write('catalog',next)){status.textContent=t('El navegador no permite guardar.','This browser prevented saving.');return;}
   items=next;modal.close();render();
 }
 if(form.id==='brand-admin'){
   settings={...brand,name:data.get('name').trim()||brand.name,descriptor:data.get('descriptor').trim()||brand.descriptor};
   lang=data.get('language');write('brand',settings);write('language',lang);render();
 }
 if(form.id==='services-admin'){
   const ok=write('services',data.get('services').split('\n').map(s=>s.trim()).filter(Boolean));
   status.textContent=ok?t('Guardado en este navegador.','Saved in this browser.'):t('El navegador no permite guardar.','This browser prevented saving.');
 }
});
let scrollFrame=0;
function updateScroll(){
 scrollFrame=0;
 const max=document.documentElement.scrollHeight-innerHeight;
 $('.progress').style.transform=`scaleX(${max>0?scrollY/max:0})`;
 const hero=$('.hero');
 $('.top').classList.toggle('is-scrolled',scrollY>35);
 if(hero){
   const progress=motion.matches?0:Math.min(1,Math.max(0,scrollY/(hero.offsetHeight*.6)));
   hero.style.setProperty('--frame',String(progress*(2-progress)));
 }
}
function queueScroll(){
 if(!scrollFrame)scrollFrame=requestAnimationFrame(updateScroll);
}
window.addEventListener('scroll',queueScroll,{passive:true});
window.addEventListener('resize',queueScroll,{passive:true});
motion.addEventListener('change',queueScroll);
render();
$('.top .wordmark')?.classList.add('maison-wordmark-intro');
queueScroll();
if(!page&&location.hash){
 requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView());
}

const compassMedia=matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
const compass=document.createElement('span');
compass.className='maison-compass';
compass.hidden=true;
compass.setAttribute('aria-hidden','true');
document.body.append(compass);

let pointerFrame=0;
let pointerPosition=null;
function resetCompass(){
 if(pointerFrame)cancelAnimationFrame(pointerFrame);
 pointerFrame=0;
 const hero=$('.hero');
 hero?.style.removeProperty('--pointer-x');
 hero?.style.removeProperty('--pointer-y');
 document.documentElement.classList.remove('maison-compass-active');
 compass.hidden=true;
}
function drawCompass(){
 pointerFrame=0;
 const {x,y}=pointerPosition;
 const target=document.elementFromPoint(x,y);
 if(!target){resetCompass();return;}

 const container=target.closest('dialog[open]')||document.body;
 if(compass.parentNode!==container)container.append(compass);
 const card=target.closest('.card-media');
 const yacht=card?.getAttribute('href')?.includes('/yates/');
 compass.textContent=card?(yacht?t('Ver yate','View yacht'):t('Ver villa','View villa')):'';
 compass.classList.toggle('is-interactive',Boolean(target.closest('a,button,input,select,textarea,summary')));
 compass.style.transform=`translate3d(${x}px,${y}px,0) translate(-50%,-50%)`;
 compass.hidden=false;
 document.documentElement.classList.add('maison-compass-active');

 const hero=$('.hero');
 if(hero?.contains(target)&&!target.closest('a,button')){
   const bounds=hero.getBoundingClientRect();
   hero.style.setProperty('--pointer-x',`${((x-bounds.left)/bounds.width-.5)*12}px`);
   hero.style.setProperty('--pointer-y',`${((y-bounds.top)/bounds.height-.5)*8}px`);
 }else{
   hero?.style.removeProperty('--pointer-x');
   hero?.style.removeProperty('--pointer-y');
 }
}
document.addEventListener('pointermove',event=>{
 if(!compassMedia.matches||event.pointerType!=='mouse')return;
 pointerPosition={x:event.clientX,y:event.clientY};
 if(!pointerFrame)pointerFrame=requestAnimationFrame(drawCompass);
},{passive:true});
function clearCompass(){
 pointerPosition=null;
 resetCompass();
}
document.documentElement.addEventListener('pointerleave',clearCompass);
compassMedia.addEventListener('change',clearCompass);
window.addEventListener('scroll',()=>{
 if(pointerPosition&&!pointerFrame)pointerFrame=requestAnimationFrame(drawCompass);
},{passive:true});
window.addEventListener('blur',clearCompass);
modal.addEventListener('close',clearCompass);
