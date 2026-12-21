import { official, conference, archive, lab, faculty, fau, routes, events, deadline, opportunities, initiatives, labs, papers, institutions } from './content.mjs';

export const escape = value => String(value).replace(/[&<>"']/g, character =>
  ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[character]);
export const path = (lang, page = '') => '/' + lang + '/' + (page ? page + '/' : '');
const say = (lang, en, es) => lang === 'es' ? es : en;
const date = (lang, value) => new Intl.DateTimeFormat(lang, {dateStyle:'medium',timeZone:'UTC'}).format(new Date(value + 'T12:00:00Z'));
const range = (lang, start, end) => new Intl.DateTimeFormat(lang,{month:'long',day:'numeric',year:'numeric',timeZone:'UTC'}).formatRange(new Date(start+'T12:00:00Z'),new Date(end+'T12:00:00Z'));
const arrow = '<span aria-hidden="true">↗</span>';
const link = (url, label, css = '') => '<a' + (css ? ' class="'+css+'"' : '') + ' href="' + escape(url) + '">' + escape(label) + ' ' + arrow + '</a>';
const title = (kicker, heading, desc) => '<div class="page-title"><div class="wrap"><p class="kicker">'+escape(kicker)+'</p><h1>'+escape(heading)+'</h1><p class="intro">'+escape(desc)+'</p></div></div>';
const section = (heading, content, id = '') => '<section class="section wrap"'+(id?' id="'+id+'"':'')+'><h2>'+escape(heading)+'</h2>'+content+'</section>';
const cards = items => '<div class="cards">'+items.join('')+'</div>';
const compact = (heading, desc, action, icon='') => '<article class="card">'+(icon?'<span class="card-icon" aria-hidden="true">'+icon+'</span>':'')+'<h3>'+escape(heading)+'</h3><p>'+escape(desc)+'</p>'+action+'</article>';
const footSource = (lang, src) => '<p class="source">'+link(src.url,say(lang,'Source','Fuente'))+' · '+escape(date(lang,src.verified))+'</p>';
const label = (lang, code) => ({
  authors:say(lang,'Authors','Autores'), students:say(lang,'Students','Estudiantes'), attendees:say(lang,'Attendees','Asistentes'),
  competition:say(lang,'Competition','Concurso'), chapter:say(lang,'Chapter','Capítulo'),
  training:say(lang,'Training','Formación'), internship:say(lang,'Internship','Prácticas'),
  hybrid:say(lang,'Hybrid','Híbrido'), 'in-person':say(lang,'In person','Presencial'),
  virtual:'Virtual','see-source':say(lang,'See official details','Consulta la fuente'),
  upcoming:say(lang,'Upcoming','Próximos'), closed:say(lang,'Closed','Cerrado'),
  open:say(lang,'Open','Abierto'), pending:say(lang,'Dates unavailable','Fechas sin confirmar'),
  due:say(lang,'Deadline today','Vence hoy'), archive:say(lang,'Archive','Archivo')
})[code] || code;
const logo = '<span class="logomark" aria-hidden="true">✳</span><span class="brand-text">LACCEI<small> DIGITAL PORTAL</small></span>';
const langSwitcher = lang => lang === 'en' ? 'es' : 'en';

export function shell(lang, page, heading, body) {
  const t = (en,es) => say(lang,en,es);
  const nav = ['events','students','research','initiatives','membership','about'].map(key => '<a href="'+path(lang,key)+'"'+(page.split('/')[0]===key?' aria-current="'+(page===key?'page':'location')+'"':'')+'>'+routes[key][lang]+'</a>').join('');
  const primary = page === '404' ? '' : page;
  const base = 'https://laccei-digital-portal.vercel.app';
  const event = events.find(item => page === 'events/' + item.id);
  const eventMetadata = event?.id === 'laccei-2027' ? '<script type="application/ld+json">'+JSON.stringify({
    '@context':'https://schema.org','@type':'Event',name:event.title,
    startDate:event.start,endDate:event.end,description:event.summary[lang],url:base+path(lang,page),
    eventAttendanceMode:'https://schema.org/MixedEventAttendanceMode',
    location:{'@type':'Place',name:event.venue,address:{'@type':'PostalAddress',addressLocality:'Boca Raton',addressRegion:'FL',addressCountry:'US'}},
    organizer:{'@type':'Organization',name:'LACCEI',url:official}
  }).replaceAll('<','\\u003c')+'</script>' : '';
  return '<!doctype html><html lang="'+lang+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>'+escape(heading)+' · LACCEI Digital Portal</title><meta name="description" content="'+t('Explore engineering conferences, student opportunities, research and academic collaboration.','Explora congresos de ingeniería, oportunidades estudiantiles, investigación y colaboración académica.')+'"><link rel="canonical" href="'+base+path(lang,primary)+'"><link rel="alternate" hreflang="en" href="'+base+path('en',primary)+'"><link rel="alternate" hreflang="es" href="'+base+path('es',primary)+'"><link rel="stylesheet" href="/style.css"><script type="module" src="/portal.js"></script>'+eventMetadata+'</head><body><a class="skip" href="#main">'+t('Skip to content','Saltar al contenido')+'</a><div class="review"><span></span>'+t('Redesign prototype for review','Prototipo de rediseño para revisión')+'<a href="'+official+'/">'+t('Official LACCEI site','Sitio oficial de LACCEI')+' '+arrow+'</a></div><header class="mast"><div class="wrap mast-inner"><a class="brand" href="'+path(lang)+'" aria-label="LACCEI · '+routes[''][lang]+'">'+logo+'</a><button type="button" class="menu-button" aria-expanded="false" aria-controls="navigation">'+t('Menu','Menú')+'</button><nav class="navigation" id="navigation" aria-label="'+t('Main navigation','Navegación principal')+'">'+nav+'</nav><div class="tools"><a href="'+path(lang,'search')+'">'+routes.search[lang]+'</a><a class="language" data-language href="'+path(langSwitcher(lang),primary)+'" hreflang="'+langSwitcher(lang)+'" lang="'+langSwitcher(lang)+'" aria-label="'+(lang==='en'?'Español':'English')+'">'+langSwitcher(lang).toUpperCase()+'</a></div></div></header><main id="main" tabindex="-1">'+body+'</main><footer><div class="wrap footer-grid"><div><a class="brand" href="'+path(lang)+'">'+logo+'</a><p>'+t('Latin American and Caribbean Consortium of Engineering Institutions','Consorcio Latinoamericano y del Caribe de Instituciones de Ingeniería')+'</p><p>'+link('https://arungharami.info/',t('Research and design by Arun Kumar Gharami','Investigación y diseño de Arun Kumar Gharami'))+'</p></div><div><strong>'+t('Explore','Explora')+'</strong>'+link(path(lang,'academy'),'LACCEI Academy')+link(path(lang,'news'),routes.news[lang])+link(path(lang,'smartlab'),'SmartLab')+'</div><div><strong>'+t('Organization','Organización')+'</strong>'+link(path(lang,'about'),routes.about[lang])+link(official+'/corporate-documents/',t('Governance documents','Documentos institucionales'))+link('mailto:info@laccei.org',t('Contact LACCEI','Contacta a LACCEI'))+'</div></div></footer></body></html>';
}
const time = (lang, value) => '<time datetime="'+value+'">'+date(lang,value)+'</time>';
const milestoneRows = (lang, list) => list.map(item => '<li data-deadline="'+item.date+'" data-opens="'+(item.opens||'')+'"><div class="milestone-date">'+time(lang,item.date)+'</div><div><small>'+label(lang,item.group)+'</small><strong>'+escape(item.title[lang])+'</strong></div>'+link(item.source.url,say(lang,'Official details','Detalles oficiales'),'quiet')+link('/calendar/'+item.id+'.ics','ICS','calendar')+'</li>').join('');
const milestoneList = (lang, list, upcoming = false) => '<ul class="milestones"'+(upcoming?' data-upcoming':'')+'>'+milestoneRows(lang,list)+'</ul>';
const facultyCard = lang => '<div class="faculty"><div class="faculty-mark" aria-hidden="true">MLP</div><div><p class="kicker">'+say(lang,'Leadership spotlight','Perfil destacado')+'</p><h2>María Mercedes Larrondo-Petrie</h2><p>'+say(lang,'Executive Director, LACCEI · Professor, Florida Atlantic University','Directora ejecutiva, LACCEI · Profesora, Florida Atlantic University')+'</p><div class="actions">'+link(faculty,say(lang,'Independent digital profile','Perfil digital independiente'),'button')+link(fau,say(lang,'Official FAU profile','Perfil oficial de FAU'),'quiet')+'</div></div></div>';
const initiativeCards = lang => cards(initiatives.map(item=>compact(item.title[lang],item.summary[lang],link(path(lang,'initiatives/'+item.id),say(lang,'Explore initiative','Explorar iniciativa')))));
const labCards = lang => cards(labs.map(item=>compact(item.title[lang],item.summary[lang],link(item.source.url,say(lang,'Open SmartLab','Abrir SmartLab')),item.icon)));
const featureLab = lang => '<div class="lab-feature"><div><p class="kicker">'+say(lang,'Independent research prototype','Prototipo de investigación independiente')+'</p><h2>SmartLab</h2><p>'+say(lang,'Explore engineering through virtual experiments in chip packaging, sensing, IoT and digital electronics. Simulations use synthetic data.','Explora la ingeniería con experimentos virtuales de encapsulado, sensores, IoT y electrónica digital. Las simulaciones usan datos sintéticos.')+'</p><div class="actions">'+link(path(lang,'smartlab'),say(lang,'Tour the labs','Ver los laboratorios'),'button light')+link(lab,say(lang,'Open SmartLab','Abrir SmartLab'),'quiet')+'</div></div><div class="chip-art" aria-hidden="true"><span></span><b>↯</b><span></span></div></div>';
const officialItems = (lang, items) => '<ul class="resource-list">'+items.map(([name,url])=>'<li>'+link(url,name)+'</li>').join('')+'</ul>';
const mainEvent = events[0];

export function home(lang) {
  const t = (en,es) => say(lang,en,es);
  const shortcuts = [
    ['↗',t('Submit a paper','Envía un artículo'),path(lang,'events/laccei-2027')+'#submit'],
    ['◉',t('Find student opportunities','Oportunidades estudiantiles'),path(lang,'students')],
    ['▤',t('Browse proceedings','Consulta las actas'),path(lang,'research')],
    ['◇',t('Join or renew','Afíliate o renueva'),path(lang,'membership')]
  ];
  return '<section class="hero"><div class="wrap hero-grid"><div class="hero-copy"><p class="kicker"><span class="signal"></span>'+t('25th International Multi-Conference','25.ª Multiconferencia Internacional')+'</p><h1>LACCEI <em>2027.</em></h1><p class="hero-description">'+t('Engineering education, research and collaboration across the Americas.','Educación, investigación y colaboración en ingeniería en las Américas.')+'</p><div class="hero-meta"><span>'+range(lang,mainEvent.start,mainEvent.end)+'</span><span>'+mainEvent.place+' · '+mainEvent.mode[lang]+'</span></div><div class="actions">'+link(path(lang,'events/laccei-2027'),t('Explore the conference','Explora la conferencia'),'button light')+link(conference+'call-for-papers/',t('Call for papers','Convocatoria de artículos'),'quiet')+'</div></div><figure class="hero-visual"><img src="/conference.webp" alt="" width="960" height="620" fetchpriority="high"><figcaption>'+t('Conference concept image','Imagen conceptual de conferencia')+'</figcaption></figure></div></section><div class="wrap shortcuts">'+shortcuts.map(([icon,name,url])=>'<a href="'+url+'"><span aria-hidden="true">'+icon+'</span>'+escape(name)+'<span class="short-arrow" aria-hidden="true">↗</span></a>').join('')+'</div><section class="wrap section deadlines"><div><p class="kicker">'+t('Conference dates','Fechas de la conferencia')+'</p><h2>'+t('Upcoming deadlines','Próximos plazos')+'</h2>'+link(path(lang,'events/laccei-2027')+'#dates',t('See the full timeline','Ver el calendario completo'),'quiet')+'</div>'+milestoneList(lang,deadline,true)+'</section><div class="tint">'+section(t('Explore the initiatives','Explora las iniciativas'),initiativeCards(lang))+'</div><section class="wrap section">'+featureLab(lang)+'</section>'+section(t('News, learning and institutions','Noticias, formación e instituciones'),cards([
    compact(t('News and webinars','Noticias y seminarios web'),t('Follow official bulletins and webinars.','Consulta boletines y seminarios web oficiales.'),link(path(lang,'news'),routes.news[lang])),
    compact('LACCEI Academy',t('Discover continuing education for engineering educators and professionals.','Descubre formación continua para docentes y profesionales de ingeniería.'),link(path(lang,'academy'),t('Explore Academy','Explorar la Academia'))),
    compact(t('Institution directory','Directorio institucional'),t('Find participating institutions and institutional membership resources.','Encuentra instituciones participantes y recursos de membresía.'),link(path(lang,'membership')+'#institutions',t('Find institutions','Buscar instituciones')))
  ]))+'<section class="wrap section">'+facultyCard(lang)+'</section>';
}

export function eventDetail(lang,item) {
  const t = (en,es) => say(lang,en,es);
  const info = title(t('Engineering conferences','Conferencias de ingeniería'),item.title,item.summary[lang]+' '+range(lang,item.start,item.end)+' · '+item.place+' · '+item.mode[lang]+'.');
  if (item.id !== mainEvent.id) return info+section(t('Event archive','Archivo del evento'),link(item.source.url,t('Open official archive','Abrir archivo oficial'),'button'));
  return info+section(t('Submit, attend or present','Envía, asiste o presenta'),cards([
    compact(t('Submit a paper','Envía un artículo'),t('Review conference tracks, templates and submission rules.','Consulta las áreas temáticas, plantillas y reglas de envío.'),link('#submit',t('Author resources','Recursos para autores'))),
    compact(t('Attend the conference','Asiste a la conferencia'),t('Attend at Florida Atlantic University or virtually through Agora Meetings.','Asiste en Florida Atlantic University o en línea mediante Agora Meetings.'),link('#attend',t('Attendance information','Información para asistentes'))),
    compact(t('Present as a student','Presenta como estudiante'),t('Find paper, poster and thesis opportunities.','Consulta concursos de artículos, pósteres y tesis.'),link(path(lang,'students'),t('Find student competitions','Buscar concursos estudiantiles')))
  ]))+section(t('Conference milestones','Plazos de la conferencia'),'<p class="intro">'+t('Dates follow the published calendar. Confirm the time zone and cutoff with the official organizer. Calendar files contain all-day entries.','Las fechas siguen el calendario publicado. Confirma la zona horaria y la hora límite con la organización. Los archivos de calendario contienen fechas de día completo.')+'</p>'+milestoneList(lang,deadline), 'dates')+
  section(t('Author and reviewer resources','Recursos para autores y revisores'),officialItems(lang,[
    [t('Official Call for Papers and tracks','Convocatoria oficial y áreas temáticas'),conference+'call-for-papers/'],
    [t('Author templates and submission tutorial (conference menu)','Plantillas y tutorial de envío (menú de la conferencia)'),conference],
    [t('ConfTool · LACCEI 2027','ConfTool · LACCEI 2027'),'https://www.conftool.pro/laccei2027/'],
    [t('Reviewer instructions','Instrucciones para revisores'),conference+'reviewers/']
  ]),'submit')+
  section(t('Program, registration and venue','Programa, inscripción y sede'),officialItems(lang,[
    [t('Official program updates','Actualizaciones del programa'),conference+'program/'],[t('Venue and travel','Sede y viajes'),conference+'venue/'],
    [t('Registration for LACCEI 2027','Inscripción a LACCEI 2027'),'https://www.conftool.pro/laccei2027/'],
    [t('Fees and virtual access instructions (conference menu)','Tarifas e instrucciones de acceso virtual (menú de la conferencia)'),conference],
    [t('Official sponsors','Patrocinadores oficiales'),conference+'sponsors/']
  ])+link('/calendar/laccei-2027.ics',t('Download conference calendar','Descargar calendario de la conferencia'),'button')+footSource(lang,item.source),'attend');
}

function filter(lang, key, values) {
  const t = (en,es) => say(lang,en,es);
  const names = {type:t('Opportunity type','Tipo de oportunidad'),format:t('Format','Modalidad'),status:t('Status','Estado'),series:t('Conference series','Serie de conferencias'),year:t('Year','Año'),country:t('Country','País')};
  return '<label>'+names[key]+'<select name="'+key+'"><option value="">'+t('All','Todos')+'</option>'+values.map(value=>'<option value="'+escape(value)+'">'+escape(label(lang,value))+'</option>').join('')+'</select></label>';
}
function collection(lang, filters, results) {
  const t = (en,es) => say(lang,en,es);
  return '<div class="collection"><form class="filters"><label>'+t('Search','Buscar')+'<input type="search" name="q" autocomplete="off"></label>'+filters+'<button class="reset" type="reset">'+t('Reset filters','Restablecer filtros')+'</button></form><p class="results-count" role="status" data-result-label="'+t('results','resultados')+'"></p><p class="no-results" hidden>'+t('No matching results. Try another search or clear the filters.','No hay coincidencias. Cambia la búsqueda o restablece los filtros.')+'</p><div class="results">'+results.join('')+'</div></div>';
}
function result(heading, summary, action, data = {}) {
  const attrs = Object.entries(data).map(([key,value])=>' data-'+key+'="'+escape(value)+'"').join('');
  return '<article class="result" data-result'+attrs+'><div><h3>'+escape(heading)+'</h3>'+summary+'</div><div class="result-actions">'+action+'</div></article>';
}
const opportunitiesList = lang => collection(lang,filter(lang,'type',['competition','chapter','training','internship'])+filter(lang,'format',['in-person','hybrid','virtual','see-source'])+filter(lang,'status',['upcoming','due','closed','pending']),opportunities.map(item=>{
  const detail=path(lang,'students/'+item.id);
  return result(item.title[lang],'<p>'+escape(label(lang,item.type)+' · '+label(lang,item.format))+(item.milestone?' · '+time(lang,item.milestone.date):'')+'</p><p class="status" data-status-label></p>',link(detail,say(lang,'Opportunity details','Detalles de la oportunidad')), {type:item.type,format:item.format,deadline:item.milestone?.date||'',search:item.summary[lang]});
}));
export function opportunityDetail(lang,item) {
  const t = (en,es) => say(lang,en,es);
  return title(t('Student opportunities','Oportunidades estudiantiles'),item.title[lang],item.summary[lang])+section(t('Prepare and apply','Prepárate y postúlate'),'<p>'+escape(label(lang,item.format))+(item.milestone?' · '+time(lang,item.milestone.date):'')+'</p><p>'+t('Use the official instructions to confirm eligibility, materials and submission steps.','Consulta las instrucciones oficiales para confirmar requisitos, materiales y pasos de postulación.')+'</p><div class="actions">'+link(item.source.url,t('Official instructions','Instrucciones oficiales'),'button')+(item.milestone?link('/calendar/'+item.milestone.id+'.ics',t('Add to calendar','Agregar al calendario')):'')+'</div>'+footSource(lang,item.source));
}

const searchEntry=(lang,name,url,desc,group) => result(name,'<p>'+escape(group+' · '+desc)+'</p>',link(url,say(lang,'View','Ver')));
export function indexPage(lang,page) {
  const t=(en,es)=>say(lang,en,es);
  const entrance=(heading,desc)=>title(t('LACCEI Digital Portal','Portal digital de LACCEI'),heading,desc);
  switch(page) {
  case 'events':
    return entrance(t('Engineering events','Eventos de ingeniería'),t('Find conferences, webinars and past editions.','Encuentra conferencias, seminarios web y ediciones anteriores.'))+
      section(t('Conference directory','Directorio de conferencias'),collection(lang,filter(lang,'status',['upcoming','archive']),events.map(item=>result(item.title,'<p>'+escape(range(lang,item.start,item.end)+' · '+item.place+' · '+item.mode[lang])+'</p><p class="status" data-status-label></p>',link(path(lang,'events/'+item.id),t('Event details','Detalles del evento')),{start:item.start,end:item.end,search:item.summary[lang]}))))+
      section(t('Webinars','Seminarios web'),link(official+'/webinars/',t('Official webinar schedule and recordings','Agenda y grabaciones oficiales'),'button'));
  case 'students':
    return entrance(t('Student opportunities','Oportunidades estudiantiles'),t('Find competitions, chapters, internships and engineering programs.','Encuentra concursos, capítulos, prácticas y programas de ingeniería.'))+
      section(t('Find an opportunity','Busca una oportunidad'),opportunitiesList(lang))+section(t('Virtual laboratories','Laboratorios virtuales'),featureLab(lang));
  case 'research':
    return entrance(t('Research and proceedings','Investigación y actas'),t('Search a verified sample of conference papers by title, author, topic or DOI.','Busca una muestra verificada por título, autor, tema o DOI.'))+
      section(t('Proceedings explorer','Explorador de actas'),collection(lang,filter(lang,'series',['LACCEI','LEIRD'])+filter(lang,'year',['2026','2025']),papers.map(paper=>result(paper.title,'<p>'+escape(paper.authors.join(' · '))+'</p><small>'+escape(paper.series+' '+paper.year+' · '+paper.doi)+'</small>',link(paper.source.url,t('Official record','Registro oficial'))+link('/citations/'+paper.id+'.bib','BibTeX'),{series:paper.series,year:paper.year,search:paper.keywords})))+link(archive,t('Browse the complete official archive','Consultar el archivo oficial completo'),'button'))+
      section(t('Editorial resources','Recursos editoriales'),officialItems(lang,[[t('Proceedings policies and editorial model','Política y modelo editorial'),'https://proceedings.laccei.org/index.php/laccei/about'],['Open Science',official+'/open-science/'],[t('Bulletins','Boletines'),official+'/bulletins/']]));
  case 'initiatives':
    return entrance(t('Programs and initiatives','Programas e iniciativas'),t('Explore collaboration, learning engineering and open research.','Explora la colaboración, la ingeniería del aprendizaje y la investigación abierta.'))+section(t('Featured initiatives','Iniciativas destacadas'),initiativeCards(lang))+section(t('More programs and committees','Más programas y comités'),officialItems(lang,[[t('Official committee and program directory','Directorio oficial de comités y programas'),official+'/'],['LACCEI Academy',path(lang,'academy')],[t('Internships','Prácticas'),official+'/internships/']]));
  case 'membership': {
    const countries=[...new Set(institutions.map(item=>item.country[lang]))].sort((a,b)=>a.localeCompare(b,lang));
    return entrance(t('Institutional membership','Membresía institucional'),t('Connect with participating institutions and explore consortium membership.','Conecta con instituciones participantes y explora la membresía del consorcio.'))+
     section(t('Join or renew','Afíliate o renueva'),'<p>'+t('Review eligibility, benefits and terms through the official membership office.','Consulta los requisitos, beneficios y condiciones en la página oficial de membresía.')+'</p><div class="actions">'+link(official+'/membership-join-renew/',t('Official join and renewal page','Página oficial de afiliación y renovación'),'button')+link(official+'/membership-payment/',t('Official payment page','Página oficial de pago'))+'</div>')+
     section(t('Participating institutions','Instituciones participantes'),'<p>'+t('Selected entries from the directory. Verify current membership on the official site.','Selección del directorio. Consulta el estado de membresía en el sitio oficial.')+'</p>'+collection(lang,filter(lang,'country',countries),[...institutions].sort((a,b)=>a.country[lang].localeCompare(b.country[lang],lang)||a.title.localeCompare(b.title,lang)).map(item=>result(item.title,'<p>'+escape(item.country[lang])+'</p>',link(item.url,t('Institution website','Sitio de la institución')),{country:item.country[lang]})))+link(official+'/participating-institutions/',t('See the full official directory','Ver el directorio oficial completo')),'institutions');
  }
  case 'about':
    return entrance(t('About LACCEI','Acerca de LACCEI'),t('The Latin American and Caribbean Consortium of Engineering Institutions promotes collaboration in engineering education, research and practice.','El Consorcio Latinoamericano y del Caribe de Instituciones de Ingeniería promueve la colaboración en educación, investigación y práctica de la ingeniería.'))+'<section class="section wrap">'+facultyCard(lang)+'</section>'+
      section(t('Governance and contact','Gobierno institucional y contacto'),officialItems(lang,[[t('Mission and goals','Misión y objetivos'),official+'/mission-and-goals/'],[t('Corporate documents','Documentos institucionales'),official+'/corporate-documents/'],[t('2027 board','Directiva 2027'),official+'/laccei-board-members-2027/'],[t('Headquarters staff','Equipo de la sede'),official+'/laccei-headquarters-staff/'],[t('Sponsorship','Patrocinio'),official+'/sponsorship-rights/'],[t('Contact the consortium','Contacta al consorcio'),'mailto:info@laccei.org']]));
  case 'academy':
    return entrance('LACCEI Academy',t('Continuing education for the engineering community.','Formación continua para la comunidad de ingeniería.'))+section(t('Explore courses and activities','Explora cursos y actividades'),link('https://academy.laccei.org/',t('Open official Academy','Abrir la Academia oficial'),'button'));
  case 'smartlab':
    return entrance('SmartLab',t('An independent research prototype for virtual engineering labs. Simulations use synthetic data.','Prototipo de investigación independiente para laboratorios virtuales de ingeniería. Las simulaciones usan datos sintéticos.'))+section(t('Explore four lab experiences','Explora cuatro experiencias de laboratorio'),labCards(lang)+'<div class="actions">'+link(lab,t('Open SmartLab','Abrir SmartLab'),'button')+link(path(lang,'initiatives/online-labs'),t('Online laboratories initiative','Iniciativa de laboratorios en línea'))+'</div>');
  case 'news':
    return entrance(routes.news[lang],t('Follow the consortium’s official event announcements, bulletins and academic agenda.','Consulta anuncios, boletines y la agenda académica oficial del consorcio.'))+section(t('Official updates and recordings','Novedades y grabaciones oficiales'),officialItems(lang,[[t('Conference updates','Novedades de la conferencia'),conference],[t('Webinars and recordings','Seminarios web y grabaciones'),official+'/webinars/'],[t('Bulletins archive','Archivo de boletines'),official+'/bulletins/'],[t('Academy calendar','Agenda de la Academia'),'https://academy.laccei.org/']]));
  case 'search':
    return entrance(t('Search the portal','Buscar en el portal'),t('Find conferences, publications, student opportunities and resources.','Encuentra eventos, publicaciones, oportunidades estudiantiles y recursos.'))+
     section(t('Search results','Resultados de búsqueda'),collection(lang,'',[
       ...Object.entries(routes).filter(([key])=>key&&key!=='search').map(([key,names])=>searchEntry(lang,names[lang],path(lang,key),'',t('Section','Sección'))),
       ...events.map(item=>searchEntry(lang,item.title,path(lang,'events/'+item.id),item.place+' '+item.summary[lang],routes.events[lang])),
       ...opportunities.map(item=>searchEntry(lang,item.title[lang],path(lang,'students/'+item.id),item.summary[lang],routes.students[lang])),
       ...initiatives.map(item=>searchEntry(lang,item.title[lang],path(lang,'initiatives/'+item.id),item.summary[lang],routes.initiatives[lang])),
       ...institutions.map(item=>searchEntry(lang,item.title,item.url,item.country[lang],t('Institution','Institución'))),
       ...papers.map(item=>searchEntry(lang,item.title,item.source.url,item.authors.join(', ')+' '+item.doi+' '+item.keywords,routes.research[lang])),
       searchEntry(lang,'María Mercedes Larrondo-Petrie',faculty,t('Independent digital profile','Perfil digital independiente'),t('Leadership','Directiva'))
     ]));
  }
  return entrance(t('Page not found','Página no encontrada'),t('Use the navigation or return to the homepage.','Usa la navegación o vuelve al inicio.'))+section(t('Explore the portal','Explora el portal'),link(path(lang),routes[''][lang],'button'));
}

export function initiativeDetail(lang,item) {
  return title(say(lang,'Initiatives','Iniciativas'),item.title[lang],item.summary[lang])+section(say(lang,'Official information','Información oficial'),link(item.source.url,say(lang,'Visit the official initiative','Visita la iniciativa oficial'),'button')+footSource(lang,item.source))+(item.lab?'<section class="section wrap">'+featureLab(lang)+'</section>':'');
}
