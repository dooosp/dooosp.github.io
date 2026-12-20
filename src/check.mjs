import assert from 'node:assert/strict'
import {existsSync,readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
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
const digest=file=>createHash('sha256').update(readFileSync(file)).digest('hex')
const rev=json('revision-impact-ks-gh-001')
const plan=json('inspection-plan')
const step=json('step-review').rev_b
assert.equal(step.step_sha256,digest('evidence/gear/KS-GH-001.step'))
assert.equal(step.drawing_svg_sha256,digest('evidence/gear/TechDraw-B.svg'))
assert.equal(step.review_pack_sha256,rev.candidate.source_hashes.review_pack)
assert.equal(plan.source_snapshot.revision_impact.sha256,digest('evidence/revision-impact-ks-gh-001.json'))
assert.equal(plan.status,'review_required')
assert.equal(rev.candidate.part_id,'KS-GH-001')
assert.equal(rev.summary.reinspection_required_count,2)
assert.deepEqual(Object.fromEntries(rev.evidence_applicability.assessments.map(a=>[a.evidence_or_characteristic_id,a.applicability_status])),{
  'CHAR.HOUSING_WIDTH':'unaffected','CHAR.DATUM_REF':'review_required',
  'CHAR.CENTER_DIST':'reinspection_required','CHAR.BORE1_DIA':'reinspection_required'
})
assert.equal(json('untracked').summary.decision,'blocked_insufficient_identity_or_inputs')
assert.equal(json('untracked').reinspection_plan.status,'blocked')
const csv=read('evidence/inspection_checksheet.csv').trim().split(/\r?\n/).slice(1)
assert.equal(csv.length,3)
assert(csv.every(line=>line.endsWith(',,,')))
assert(csv.some(line=>line.includes('60,59.985,60.015,mm')))
assert(csv.some(line=>line.includes('62,61.985,62.015,mm')))
const evidence=json('gear/verification'), v=json('gear/result')
assert.equal(v.step_sha256,step.step_sha256)
assert.equal(evidence.zip_sha256,digest('evidence/gear/vision-review.zip'))
assert.equal(evidence.verified_files,7)
assert.equal(v.analysis.anomaly_pixels,542)
assert.equal(v.analysis.dominant_feature,'CHAR.BORE1_DIA')
assert.equal(v.control_anomaly_pixels,0)
assert.equal(v.analysis.mask_sha256,digest('evidence/gear/mask.png'))
assert.equal(json('rfq-results').control_missing_current_report.result,'INSUFFICIENT_EVIDENCE')
const cues=f=>read(f).split('\n').filter(l=>l.includes('-->'))
assert.equal(cues('CAD.ko.vtt').length,6)
assert.deepEqual(cues('CAD.ko.vtt'),cues('CAD.vtt'))
const won=json('wonhwa-excerpt')
assert.equal(won['decode.json'].decoded,160)
assert.equal(won['restore.json'].checked,5927)
const shot=won['report.json']
const [numerator,denominator]=shot.normal.media.fps.split('/').map(Number)
assert.equal(numerator/denominator,24)
assert.equal((shot.fault.contacts.tile_B.first-shot.normal.contacts.tile_B.first)*denominator/numerator,0.25)
assert.deepEqual(json('demo-excerpt').revisions.map(r=>r.fit.result),['FIT','INSUFFICIENT_EVIDENCE','NOT_FIT'])
console.log('Verified local files, links, section IDs and project evidence in both languages.')

// Direct STEP measurements carry no package identity or tolerance authority.
const sameStep=json('direct-aa'), changedStep=json('direct-ab')
assert.equal(sameStep.geometry_change_count,0)
assert.equal(changedStep.geometry_change_count,1)
// The translated axis changes six distances. The Ø60 and Ø50 seats identify the pair.
assert.equal(changedStep.center_distance_changes.length,6)
const seatPairs=changedStep.center_distance_changes.filter(x=>
  [x.axis_a_max_diameter_mm,x.axis_b_max_diameter_mm].sort().join(',')==='50,60')
assert.deepEqual(seatPairs.map(x=>[x.before_distance_mm,x.after_distance_mm,x.delta_mm]),[[60,62,2]])
assert(changedStep.reinspection_required && changedStep.approval_blocked && changedStep.auto_pass_blocked)
assert.equal(json('direct-ab-impact').summary.decision,'blocked_insufficient_identity_or_inputs')
assert.equal(json('direct-aa-impact').reinspection_plan.status,'blocked')
assert.equal(json('step-review').rev_a.review_pack_sha256,rev.baseline.source_hashes.review_pack)
assert.equal(json('step-review').rev_a.drawing_svg_sha256,digest('evidence/gear/TechDraw-A.svg'))
const dfm=read('evidence/dfm.log'), log=read('evidence/commands.log')
assert(log.includes(dfm.trim()))
assert.equal((dfm.match(/depth=70\.0mm/g)||[]).length,8)
assert.equal((dfm.match(/depth=80\.0mm/g)||[]).length,2)
assert.equal((dfm.match(/DFM-02 .*5\.0mm < required 10\.0mm/g)||[]).length,2)
assert(!dfm.includes('depth=90.0mm'))
assert.equal((log.match(/^\[exit 1\]$/gm)||[]).length,2)
assert.equal((log.match(/^\$ node bin\/fcad.js/gm)||[]).length,17)
assert(!log.includes('/Users/'))
