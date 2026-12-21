import assert from 'node:assert/strict'
import {existsSync,readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {cases,email,github,linkedin,home,malmo} from './content.mjs'
const read=file=>readFileSync(file,'utf8')
const json=name=>JSON.parse(read('evidence/'+name+'.json'))
for(const [file,lang] of [['index.html','ko'],['en.html','en']]){
  const html=read(file)
  assert(html.includes('lang="'+lang+'"'))
  assert.equal(html.match(/class="[^"]*\bpage\b[^"]*"/g).length,7)
  assert.equal(html.match(/class="flow"/g).length,3)
  const projects=[...html.matchAll(/<section class="page project" id="([^"]+)"/g)].map(m=>m[1])
  assert.deepEqual(projects,['cad','vision','wonhwa'])
  assert.deepEqual([...html.matchAll(/<section [^>]*id="([^"]+)"/g)].map(m=>m[1]),
    ['top','work','cad','vision','benchmark','wonhwa','about'])
  for(const id of ['malmo','b2b'])assert(html.includes('<a id="'+id+'" href="'))
  for(const value of ['14 / 17','98.81%','87.78%','542','334','353','94.62%','46 / 49','28 / 46','22 / 24','96','v2.4','10%','0.25 s'])assert(html.includes(value),value)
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
  assert.equal((pdf.toString('latin1').match(/\/Type \/Page\b/g)||[]).length,7)
  assert(!pdf.includes('localhost')&&!pdf.includes('127.0.0.1'))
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

for(const [side,key] of [['baseline','rev_a'],['candidate','rev_b']]){
  const original=json('step-review')[key]
  assert.equal(json('direct-ab-impact')[side].source_hashes.step,original.step_sha256)
}
const benchmark=json('external-step')
assert.equal(benchmark.models.length,17)
assert.equal(new Set(benchmark.models.map(m=>m.observed_sha256)).size,17)
assert(benchmark.models.every(m=>m.observed_sha256===m.expected_sha256))
assert.equal(benchmark.models.filter(m=>m.evaluation.verdict==='match').length,14)
assert.equal(benchmark.models.filter(m=>m.evaluation.verdict==='partial').length,3)
const comparison=json('vision-benchmark')
assert.deepEqual(comparison.categories.map(c=>[c.name,c.n,c.v2.scored,c.v2.review]),[
  ['metal_nut',115,14,101],['screw',160,18,142],['grid',78,1,78]])
assert.equal(comparison.categories[2].v2.image_auroc,null)
const experiment=json('vision-comparison')
assert.deepEqual(experiment.categories.map(c=>[c.name,c.n,c.v2_automatic]),[
  ['metal_nut',115,14],['screw',160,18],['grid',78,0]])
const screw=experiment.categories[1]
const [primary,secondary]=['10','100'].map(k=>screw['v2.2'].operating[k])
assert.deepEqual([primary.tp,primary.fn,primary.fp,secondary.tp,secondary.fn,secondary.fp],[44,75,1,86,33,3])
const kinds=screw.by_kind['10']
assert.equal(kinds.scratch_head.requested+kinds.scratch_neck.requested,49)
assert.equal(kinds.scratch_head.alerts+kinds.scratch_neck.alerts,0)
assert.equal(Object.values(kinds).reduce((n,k)=>n+k.lost_true_positives,0),3)
const next=json('vision-scratches')
assert.equal(next.all.primary_gate.met,true)
assert.deepEqual(next.categories.map(c=>[c.name,c.n]),experiment.categories.map(c=>[c.name,c.n]))
const current=next.categories[1]
assert.equal(current.primary_gate.met,true)
assert.equal(current.calibration.thresholds['10'],screw['v2.2'].calibration.thresholds['10'])
for(const [i,c] of next.categories.entries()){
  assert.deepEqual(c['v2.2'].operating,experiment.categories[i]['v2.2'].operating)
  if(c.name!=='screw')assert.deepEqual(c['v2.2'],c['v2.3'])
}
const breakdown=current.by_kind['10']
const groups=[['scratch_head'],['scratch_neck'],['thread_side','thread_top','manipulated_front']]
const expected=[[24,0,17],[25,0,15],[70,44,44]]
for(const [i,keys] of groups.entries()){
  const counts=['requested','old_alerts','alerts'].map(field=>keys.reduce((n,k)=>n+breakdown[k][field],0))
  assert.deepEqual(counts,expected[i])
}
assert.equal(current.audit.scratch_head.counts.peak_in_truth+current.audit.scratch_neck.counts.peak_in_truth,32)
assert.equal(current.transitions['10'].fn_to_tp,32)
assert.equal(current.transitions['10'].tp_to_tp,44)
const lighting=json('vision-lighting')
const test=lighting.categories[1]
assert(test.primary_gate.met && lighting.all.primary_gate.met)
assert.equal(test.transitions['10'].tp_to_tp,76)
assert.equal(test.transitions['10'].fn_to_tp,20)
assert.equal(Object.values(test.audit).reduce((n,r)=>n+(r.counts.context_peak_in_truth??0),0),15)
const regions=[['scratch_head','scratch_neck'],['thread_side','thread_top'],['manipulated_front']]
const target=[[49,32,46],[46,25,28],[24,19,22]]
for(const [i,keys] of regions.entries()){
  const counts=['requested','old_alerts','alerts'].map(f=>keys.reduce((n,k)=>n+test.by_kind['10'][k][f],0))
  assert.deepEqual(counts,target[i])
}
for(const [i,c] of lighting.categories.entries()){
  assert.deepEqual(c['v2.3'].operating,next.categories[i]['v2.3'].operating)
  if(c.name!=='screw')assert.deepEqual(c['v2.3'],c['v2.4'])
}
for(const version of ['v2.3','v2.4']){
  const all=lighting.all[version].operating['10']
  assert.deepEqual([all.requested,all.automatic,all.review,all.fp],[353,334,19,3])
  const p=test[version].operating['10']
  assert.deepEqual([p.automatic,p.normal,p.defects,p.fp],[160,41,119,1])
  assert.equal(p.tp,version==='v2.3'?76:96)
  assert.equal(test.sensitivity.views.original[version].tp,p.tp)
}
for(const file of ['index.html','en.html']){
  const html=read(file).split('id="benchmark"')[1]
  assert(html.includes('evidence/vision-lighting.json'))
  for(const [n,before,after] of target){
    assert(html.includes(after+' / '+n))
    for(const hits of [before,after])assert(html.includes((100*hits/n).toFixed(1)+'%'))
  }
  for(const key of ['original','90','110']){
    for(const version of ['v2.3','v2.4']){
      const stats=test.sensitivity.views[key][version]
      assert(html.includes('<td>'+stats.tp+' / '+(stats.fp??0)+'</td>'))
    }
  }
}
console.log('Verified both seven-page portfolios, project evidence, automatic decisions and screw detection results.')
