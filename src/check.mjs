import assert from 'node:assert/strict'
import {existsSync,readFileSync} from 'node:fs'
import {cases,email,github,linkedin,home,malmo} from './content.mjs'
const read=file=>readFileSync(file,'utf8')
const json=name=>JSON.parse(read('evidence/'+name+'.json'))
for(const [file,lang] of [['index.html','ko'],['en.html','en']]){
  const html=read(file)
  assert(html.includes('lang="'+lang+'"'))
  assert.equal(html.match(/class="[^"]*\bpage\b[^"]*"/g).length,8)
  assert.equal(html.match(/class="flow"/g).length,5)
  const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1])
  assert.equal(new Set(ids).size,ids.length)
  for(const url of [github,linkedin,home,malmo,'mailto:'+email,...cases.map(c=>c.url)])
    assert(html.includes('href="'+url+'"'),url)
  for(const [,url] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
    if(url.startsWith('#'))assert(ids.includes(url.slice(1)),url)
    else if(!url.startsWith('https://')&&!url.startsWith('mailto:'))assert(existsSync(url),url)
  }
  for(const {movie} of cases.filter(c=>c.movie)){
    for(const suffix of ['.vtt','.webp','_30s.mp4'])assert(existsSync(movie+suffix))
  }
  const pdf=readFileSync('TaeHo_Portfolio_'+lang.toUpperCase()+'.pdf')
  assert.equal(pdf.subarray(0,5).toString(),'%PDF-')
}
for(const [,font] of read('portfolio.css').matchAll(/url\((fonts\/[^)]+)\)/g))assert(existsSync(font),font)
assert.equal(json('unchanged').summary.reinspection_required_count,0)
assert.equal(json('revision_impact_report').summary.reinspection_required_count,1)
assert.equal(json('bundle-verification').valid,true)
assert.equal(json('bundle-verification').artifact_count,15)
assert.equal(json('disposition').decision,'reject')
const won=json('wonhwa-excerpt')
assert.equal(won['decode.json'].decoded,160)
assert.equal(won['restore.json'].checked,5927)
const shot=won['report.json']
const [numerator,denominator]=shot.normal.media.fps.split('/').map(Number)
assert.equal(numerator/denominator,24)
assert.equal((shot.fault.contacts.tile_B.first-shot.normal.contacts.tile_B.first)*denominator/numerator,0.25)
assert.deepEqual(json('demo-excerpt').revisions.map(r=>r.fit.result),['FIT','INSUFFICIENT_EVIDENCE','NOT_FIT'])
console.log('Verified local files, links, section IDs and project evidence in both languages.')
