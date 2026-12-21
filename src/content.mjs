export const official = 'https://laccei.org';
export const conference = official + '/laccei2027/';
export const archive = 'https://proceedings.laccei.org/index.php/laccei/issue/archive';
export const lab = 'https://laccei-lab.vercel.app/';
export const faculty = 'https://maria-larrondo-petrie.vercel.app/';
export const fau = 'https://www.fau.edu/engineering/about/directory/petrie/';
export const source = url => ({ url, verified: '2026-12-21' });
export const pair = (en, es) => ({ en, es });
export const routes = {
  '': pair('Home', 'Inicio'), events: pair('Events', 'Eventos'), students: pair('Students', 'Estudiantes'),
  research: pair('Research', 'Investigación'), initiatives: pair('Initiatives', 'Iniciativas'),
  membership: pair('Membership', 'Membresía'), about: pair('About', 'Acerca de'),
  academy: pair('Academy', 'Academia'), smartlab: pair('SmartLab', 'SmartLab'),
  search: pair('Search', 'Buscar'), news: pair('News and webinars', 'Noticias y seminarios web')
};
export const events = [
  { id:'laccei-2027', title: 'LACCEI 2027', start:'2027-07-21', end:'2027-07-23', place:'Boca Raton, Florida', venue:'Florida Atlantic University', mode:pair('Hybrid','Híbrido'), summary:pair('The 25th International Multi-Conference for Engineering, Education and Technology.', '25.ª Multiconferencia Internacional de Ingeniería, Educación y Tecnología.'), source:source(conference) },
  { id:'leird-2026', title:'LEIRD 2026', start:'2026-12-01', end:'2026-12-03', place:'San Juan, Puerto Rico', mode:pair('Hybrid','Híbrido'), summary:pair('Entrepreneurship, innovation and regional development.', 'Emprendimiento, innovación y desarrollo regional.'), source:source(official+'/leird2026/') },
  { id:'laccei-2026', title:'LACCEI 2026', start:'2026-07-15', end:'2026-07-17', place:'Santiago, Chile', mode:pair('Hybrid','Híbrido'), summary:pair('The 24th International Multi-Conference for Engineering, Education and Technology.', '24.ª Multiconferencia Internacional de Ingeniería, Educación y Tecnología.'), source:source(official+'/laccei2026/') }
];
const paperCall = conference + 'call-for-papers/';
export const deadline = [
  { id:'full-papers', date:'2027-01-29', opens:'2026-10-01', group:'authors', title:pair('Full papers & work in progress','Artículos completos y trabajos en curso'), source:source(paperCall) },
  { id:'student-research', date:'2027-02-27', group:'students', title:pair('Student research paper competition','Concurso de artículos de investigación estudiantil'), source:source(conference) },
  { id:'student-poster', date:'2027-02-27', group:'students', title:pair('Student poster competition','Concurso de pósteres estudiantiles'), source:source(conference) },
  { id:'k12', date:'2027-02-27', group:'students', title:pair('K–12 engineering poster','Póster de ingeniería K–12'), source:source(conference) },
  { id:'thesis', date:'2027-04-26', group:'students', title:pair('Three Minute Thesis','Tesis en tres minutos'), source:source(conference) },
  { id:'early-bird', date:'2027-04-26', opens:'2026-10-01', group:'attendees', title:pair('Early registration closes','Cierre de inscripción anticipada'), source:source(conference) },
  { id:'final-paper', date:'2027-05-03', group:'authors', title:pair('Final paper and virtual video','Artículo final y video para la modalidad virtual'), source:source(conference) },
  { id:'registration', date:'2027-06-30', opens:'2027-04-27', group:'attendees', title:pair('Standard registration closes','Cierre de inscripción regular'), source:source(conference) }
];
const competition = (id, format, summary) => {
  const milestone = deadline.find(item => item.id === id);
  return { id, format, type:'competition', summary, title:milestone.title, milestone, source:milestone.source };
};
export const opportunities = [
  competition('student-research','in-person',pair('For students presenting original research. Prepare your manuscript and check team, authorship and presentation rules before submitting.','Para estudiantes que presentan investigación original. Prepara el manuscrito y consulta las reglas de autoría, equipo y presentación.')),
  competition('student-poster','hybrid',pair('For students presenting a research poster. Prepare your submission using the official poster instructions and template.','Para estudiantes que presentan un póster de investigación. Prepara tu propuesta con las instrucciones y la plantilla oficiales.')),
  competition('k12','hybrid',pair('For pre-university students presenting an engineering poster. Check the rules for eligibility and preparation.','Para estudiantes preuniversitarios que presentan un póster de ingeniería. Consulta los requisitos y las pautas de preparación.')),
  competition('thesis','see-source',pair('For graduate students presenting master’s or doctoral research. Check track rules and prepare a three-minute presentation.','Para estudiantes de posgrado que presentan su tesis de maestría o doctorado. Consulta la modalidad y prepara una presentación de tres minutos.')),
  { id:'chapters', title:pair('Student chapters','Capítulos estudiantiles'), type:'chapter', format:'see-source', summary:pair('Find local chapters or explore how to start one at your institution. Check the official directory and requirements.','Encuentra un capítulo local o consulta cómo iniciar uno en tu institución.'), source:source(official+'/student-chapters/') },
  { id:'bootcamp', title:pair('Conference bootcamp','Bootcamp de la conferencia'), type:'training', format:'see-source', summary:pair('Explore team-based engineering training. Check the conference site for the current edition and eligibility.','Explora la formación en ingeniería en equipo. Consulta la edición y los requisitos vigentes.'), source:source(conference+'bootcamp/') },
  { id:'internships', title:pair('Virtual international internships','Prácticas internacionales virtuales'), type:'internship', format:'virtual', summary:pair('Review international placements and the participating institution’s application instructions.','Consulta las prácticas internacionales y las instrucciones de la institución participante.'), source:source(official+'/internships/') },
  { id:'innovation', title:pair('Entrepreneurship and innovation competition','Concurso de emprendimiento e innovación'), type:'competition', format:'see-source', summary:pair('Explore student entrepreneurship opportunities and verify the current competition instructions.','Explora oportunidades de emprendimiento estudiantil y consulta las bases vigentes.'), source:source(official+'/') }
];
export const initiatives = [
  {id:'online-labs', title:pair('Learning Engineering and Online Laboratories','Ingeniería del aprendizaje y laboratorios en línea'), summary:pair('A standing committee supporting international research collaboration on laboratory access and engineering learning.','Comité permanente que fomenta la colaboración internacional en acceso a laboratorios y aprendizaje de ingeniería.'), source:source(official+'/learning-engineering-and-online-laboratories/'), lab:true},
  {id:'semiconductors', title:pair('Semiconductors','Semiconductores'), summary:pair('Explore the consortium’s semiconductor initiative and related engineering education resources.','Explora la iniciativa de semiconductores y los recursos de formación en ingeniería.'), source:source(official+'/semiconductors/'), lab:true},
  {id:'open-science', title:pair('Open Science','Ciencia abierta'), summary:pair('Explore the working group and its resources for sharing research openly.','Conoce el grupo de trabajo y sus recursos para compartir la investigación en abierto.'), source:source(official+'/open-science/')}
];
export const labs = [
  { icon:'◈', title:pair('Semiconductor packaging','Encapsulado de semiconductores'), summary:pair('Explore wafers, chiplets and packaging concepts in 3D.','Explora obleas, chiplets y conceptos de encapsulado en 3D.') },
  { icon:'∿', title:pair('TinyML & electronic nose','TinyML y nariz electrónica'), summary:pair('Explore sensor drift, calibration and adaptation with simulated data.','Explora la deriva, calibración y adaptación de sensores con datos simulados.') },
  { icon:'⌁', title:pair('IoT monitoring','Monitoreo de IoT'), summary:pair('Inspect simulated sensor telemetry, latency and anomaly alerts.','Examina telemetría simulada, latencia y alertas de anomalías.') },
  { icon:'⊕', title:pair('Digital electronics','Electrónica digital'), summary:pair('Practice logic gates, truth tables and binary arithmetic.','Practica compuertas lógicas, tablas de verdad y aritmética binaria.') }
].map(item => ({...item, source:source(lab)}));
const knownAuthors = ['Carlos Alberto Olivera Ylla','Karen Esteincin Cuba Vargas','Vanessa Yaniz Palomino Monteza'];
export const papers = [
  ['6802','Implementation of a Low-Cost DAS System with ESP32 for Current Monitoring during Technical Training',knownAuthors,2026,'LACCEI','10.18687/LACCEI2026.1.1.102','ESP32, electrical engineering, technical training','1','14'],
  ['6803','Adoption and Adaptation of Artificial Intelligence in Technical Education at an Institute in Lima',knownAuthors,2026,'LACCEI','10.18687/LACCEI2026.1.1.103','AI, technical education, Lima','1','14'],
  ['6804','Comparison of Boosting Machine Learning Models for Classifying Students in Blended Learning Programs in Higher Education During the Period 2020–2024',['Moises Evangelista Gamarra','Jerremi Aron Chancan Labajos','Seyda Sadith Rivas Hermitaño','Carlos Adrian Versluys Magno Solsol'],2026,'LACCEI','10.18687/LACCEI2026.1.1.106','machine learning, education, blended learning','1','14'],
  ['4679','Quality factors in university higher education in research at the Postgraduate level, Lima, 2024',['R. D. Mendoza Arenas','M. P. Delgado Baltazar','J. A. García Cruz','A. A. Canduelas Sabrera','L. Usccachi Huillcahuaman','M. A. Huamaní Riveros','L. R. Garrido Huaylinos'],2025,'LEIRD','10.18687/LEIRD2025.1.1.100','postgraduate research, university education','2','13']
].map(([id,title,authors,year,series,doi,keywords,volume,number])=>({id,title,authors,year,series,doi,keywords,volume,number,source:source('https://proceedings.laccei.org/index.php/laccei/article/view/'+id)}));
export const institutions = [
  ['United States','Estados Unidos','Florida Atlantic University','https://www.fau.edu/'],
  ['Jamaica','Jamaica','University of Technology, Jamaica','https://www.utech.edu.jm/'],
  ['Guatemala','Guatemala','Universidad del Valle de Guatemala','https://www.uvg.edu.gt/'],
  ['Honduras','Honduras','Universidad Nacional Autónoma de Honduras','https://www.unah.edu.hn/'],
  ['Mexico','México','Universidad de Guadalajara','https://www.udg.mx/'],
  ['Mexico','México','Universidad de Monterrey','https://www.udem.edu.mx/'],
  ['Panama','Panamá','Universidad Tecnológica de Panamá','https://utp.ac.pa/'],
  ['Ecuador','Ecuador','Universidad Estatal de Milagro','https://www.unemi.edu.ec/']
].map(([en,es,title,url])=>({country:pair(en,es),title,url,source:source(official+'/participating-institutions/')}));
