import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { events, routes, deadline, opportunities, initiatives, papers } from '../src/content.mjs';
import { shell, home, indexPage, eventDetail, opportunityDetail, initiativeDetail, path, escape } from '../src/views.mjs';

const dist = new URL('../dist/', import.meta.url);
await rm(dist,{recursive:true,force:true});
await mkdir(dist,{recursive:true});
await cp(new URL('../public/',import.meta.url),dist,{recursive:true});
const write = async (relative, data) => {
  const target = join(dist.pathname, relative);
  await mkdir(dirname(target),{recursive:true});
  await writeFile(target,data);
};
let pages=0;
for (const lang of ['en','es']) {
  const emit=async(page,title,body)=>{
    pages++;
    await write(path(lang,page).slice(1)+'index.html',shell(lang,page,title,body));
  };
  for (const [page,labels] of Object.entries(routes)) await emit(page,labels[lang],page?indexPage(lang,page):home(lang));
  for (const event of events) await emit('events/'+event.id,event.title,eventDetail(lang,event));
  for (const item of opportunities) await emit('students/'+item.id,item.title[lang],opportunityDetail(lang,item));
  for (const item of initiatives) await emit('initiatives/'+item.id,item.title[lang],initiativeDetail(lang,item));
  await emit('404',lang==='es'?'Página no encontrada':'Page not found',indexPage(lang,'404'));
}
await write('404.html',shell('en','404','Page not found',indexPage('en','404')));
await write('index.html',shell('en','','Home',home('en')));

const calendarDate = value => value.replaceAll('-','');
const nextDay = value => new Date(Date.parse(value+'T00:00:00Z')+86400000).toISOString().slice(0,10);
const calText = value => value.replace(/[\\;,]/g, character => '\\'+character).replaceAll('\n','\\n');
const foldLine = value => {
  const lines = [];
  let line = '';
  for (const char of value) {
    if (Buffer.byteLength(line + char) > 75) {
      lines.push(line);
      line = ' ';
    }
    line += char;
  }
  return [...lines,line].join('\r\n');
};
const emitCalendar = (id,start,lastDay,title,url) => write('calendar/'+id+'.ics',[
  'BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//LACCEI Digital Portal Prototype//EN','CALSCALE:GREGORIAN',
  'BEGIN:VEVENT','UID:'+id+'@laccei-digital-portal.vercel.app','DTSTAMP:20261221T000000Z',
  'DTSTART;VALUE=DATE:'+calendarDate(start),'DTEND;VALUE=DATE:'+calendarDate(nextDay(lastDay)),
  'SUMMARY:'+calText(title),'URL:'+url,'END:VEVENT','END:VCALENDAR',''
].map(foldLine).join('\r\n'));
for (const item of deadline) await emitCalendar(item.id,item.date,item.date,item.title.en,item.source.url);
for (const item of events) await emitCalendar(item.id,item.start,item.end,item.title,item.source.url);
for (const paper of papers) await write('citations/'+paper.id+'.bib',
  '@inproceedings{laccei'+paper.id+',\n'+[
    ['title',paper.title],['author',paper.authors.map(name=>'{'+name+'}').join(' and ')],['booktitle','LACCEI Proceedings'],['year',paper.year],
    ['volume',paper.volume],['number',paper.number],['doi',paper.doi],['url',paper.source.url],
  ].map(([key,value])=>'  '+key+' = {'+value+'},').join('\n')+'\n}\n');
await write('robots.txt','User-agent: *\nDisallow: /\n');
await write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+['en','es'].flatMap(lang=>[
  ...Object.keys(routes),...events.map(item=>'events/'+item.id),...opportunities.map(item=>'students/'+item.id),...initiatives.map(item=>'initiatives/'+item.id)
].map(page=>'<url><loc>'+escape('https://laccei-digital-portal.vercel.app'+path(lang,page))+'</loc></url>')).join('')+'</urlset>');
console.log('Built '+pages+' localized pages, calendars and citations.');
