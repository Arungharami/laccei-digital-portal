import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import { resolve, extname } from 'node:path';
import { deadline, opportunities, faculty, lab, fau } from '../src/content.mjs';

const read = file => readFile(resolve('dist',file),'utf8');
test('every generated internal link resolves, including anchors and downloads',async()=>{
  for (const file of (await readdir('dist',{recursive:true})).filter(name=>name.endsWith('.html'))) {
    const html = await read(file);
    for (const match of html.matchAll(/href="(\/[^"]*|#[^"]*)"/g)) {
      const url = new URL(match[1], 'https://site.test/' + file);
      const target = extname(url.pathname)?url.pathname.slice(1):url.pathname.slice(1)+'index.html';
      await stat(resolve('dist',target));
      if (url.hash && target.endsWith('.html')) assert.ok((await read(target)).includes('id="'+url.hash.slice(1)+'"'),file+' -> '+match[1]);
    }
  }
});
test('both languages expose review metadata and official destinations',async()=>{
  for (const lang of ['en','es']) {
    const home=await read(lang+'/index.html');
    assert.ok(home.includes('lang="'+lang+'"'));
    assert.ok(home.includes(faculty)&&home.includes(fau)&&home.includes(lab));
    assert.ok(home.includes('content="noindex,nofollow"'));
    const events=await read(lang+'/events/laccei-2027/index.html');
    assert.ok(events.includes('https://www.conftool.pro/laccei2027/'));
    for (const item of deadline) {
      assert.ok(events.includes('datetime="'+item.date+'"'));
      const calendar=await read('calendar/'+item.id+'.ics');
      assert.ok(calendar.includes('DTSTART;VALUE=DATE:'+item.date.replaceAll('-','')));
    }
    for (const item of opportunities.filter(item=>item.milestone)) {
      const detail=await read(lang+'/students/'+item.id+'/index.html');
      assert.ok(detail.includes('datetime="'+item.milestone.date+'"'));
    }
  }
});
