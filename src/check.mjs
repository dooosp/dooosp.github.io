import assert from 'node:assert/strict'
import {existsSync,readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {cases,email,github,linkedin,home,malmo} from './content.mjs'
const read=file=>readFileSync(file,'utf8')
const json=name=>JSON.parse(read('evidence/'+name+'.json'))
for(const [file,lang] of [['index.html','ko'],['en.html','en']]){
  const html=read(file)
  assert(html.includes('lang="'+lang+'"'))
  assert.equal(html.match(/class="[^"]*\bpage\b[^"]*"/g).length,11)
  assert.equal(html.match(/class="flow"/g).length,5)
  assert.equal(html.match(/data-stage=/g).length,3)
  assert.equal(html.match(/data-policy\b/g).length,2)
  assert.equal(html.match(/data-outcome\b/g).length,7)
  assert(html.includes('evidence/b2b-checks.json'))
  const projects=[...html.matchAll(/<section class="page project" id="([^"]+)"/g)].map(m=>m[1])
  assert.deepEqual(projects,['wonhwa','malmo','b2b','cad','vision'])
  assert.deepEqual([...html.matchAll(/<section [^>]*id="([^"]+)"/g)].map(m=>m[1]),
    ['top','work','decisions','wonhwa','malmo','b2b','audit','cad','vision','benchmark','about'])
  assert.equal(html.match(/class="entry"/g).length,5)
  assert.equal(html.match(/class="matrix-row"/g).length,5)
  for(const k of projects){
    assert(html.includes('id="trace-'+k+'"'))
    assert(html.includes('href="#trace-'+k+'"'))
    assert(html.includes('href="'+home+'?lang='+lang+'#trace-'+k+'"'))
  }
  assert.deepEqual([...html.matchAll(/data-revision="(R.)"/g)].map(m=>m[1]),['R1','R2','R3'])
  assert(html.includes('b2b-portfolio-v1-agent-simulation.json'))
  assert(html.includes('6.5') && html.includes('90 mm') && html.includes('70 mm'))
  assert(html.includes('29 / 46') && html.includes('38 / 46'))
  for(const value of ['14 / 17','98.81%','87.78%','542','334','353','94.62%','18 / 23','20 / 23','38 / 46','43','v2.6','295/500','24/500','v2.7','357/500','8/500','999/1000','16','18','10%','0.25 s'])assert(html.includes(value),value)
  assert(html.includes(' · AI Product Builder</title>'))
  assert(html.includes('href="#malmo"'))
  assert(html.includes('data-movie="WONHWA"'))
  assert.equal(html.match(/data-answer=/g).length,3)
  assert.equal(html.match(/data-view=/g).length,3)
  assert.equal(html.match(/class="folio base print"/g).length,11)
  assert(existsSync('builder-cover.png'))
  const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1])
  assert.equal(new Set(ids).size,ids.length)
  for(const url of [github,linkedin,home,malmo,'mailto:'+email,home+'?lang='+lang+'#malmo',home+'?lang='+lang+'#benchmark',...cases.map(c=>c.key==='wonhwa'?home+'?lang='+lang+'#wonhwa':c.url)])
    assert(html.includes('href="'+url+'"'),url)
  for(const [,url] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
    if(url.startsWith('#'))assert(ids.includes(url.slice(1)),url)
    else if(!url.startsWith('https://')&&!url.startsWith('mailto:'))assert(existsSync(url.split('?')[0]),url)
  }
  for(const {movie} of cases.filter(c=>c.movie)){
    for(const suffix of ['.vtt','.webp','_30s.mp4'])assert(existsSync(movie+suffix))
  }
  const pdf=readFileSync('TaeHo_Portfolio_'+lang.toUpperCase()+'.pdf')
  assert.equal((pdf.toString('latin1').match(/\/Type \/Page\b/g)||[]).length,11)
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
const checks=json('b2b-checks')
assert.deepEqual(checks.tests,{cases:7,baselineMatches:2,observedMatches:7,baselineFalseAdvance:5,observedFalseAdvance:0})
assert(checks.synthetic && !checks.productionReady && checks.humanParticipants===0)
assert.equal(new Set(checks.rows.map(row=>row.id)).size,7)
assert(checks.rows.every(row=>row.observed===row.expected && row.reasonMatches && row.windowMatches))
assert.equal(checks.rows.filter(row=>row.expected===row.baseline).length,2)
assert.equal(checks.rows.filter(row=>row.expected!=='PURSUE' && row.baseline==='PURSUE').length,5)
const demo=json('demo-excerpt')
assert.equal(demo.synthetic,true)
assert.equal(demo.productionReady,false)
assert.equal(demo.candidate.voltage,24)
assert.deepEqual(demo.revisions.map(r=>r.requirement.value.value),[22.9,22.9,33])
assert.equal(shot.normal.contacts.tile_A.first,49)
assert.equal(shot.fault.contacts.tile_A.first,49)
assert.equal(shot.normal.contacts.tile_B.first,73)
assert.equal(shot.fault.contacts.tile_B.first,79)
assert.deepEqual(shot.fault.contacts.tile_B.errors,['timing'])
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
const study=json('vision-thread')
const screw25=study.categories[1]
assert(study.all.primary_gate.met && screw25.primary_gate.met && screw25.thread_improved)
assert.equal(screw25.transitions['10'].tp_to_tp,96)
assert.equal(screw25.transitions['10'].fn_to_tp,10)
assert.equal(screw25.locations.v24_context_only.counts.misplaced_fixed,3)
assert.equal(screw25.locations.previous_misses.counts.added_on_target,8)
assert.equal(screw25.locations.thread_all.counts.lost_locations,0)
assert.equal(screw25.locations.other_defects.counts.lost_locations,0)
for(const [i,c] of study.categories.entries()){
  assert.deepEqual(c['v2.4'].operating,lighting.categories[i]['v2.4'].operating)
  if(c.name!=='screw')assert.deepEqual(c['v2.4'],c['v2.5'])
}
const expectedThreads={thread_side:[23,12,19,7,14],thread_top:[23,16,19,11,15],thread_all:[46,28,38,18,29]}
for(const [key,values] of Object.entries(expectedThreads)){
  const c=screw25.locations[key].counts
  assert.deepEqual([c.defects,c.old_alerts,c.alerts,c.old_located,c.located],values)
}
const modes=screw25.sensitivity.views
assert.equal(Object.keys(modes).length,12)
for(const [mode,row] of Object.entries(modes)){
  assert.deepEqual(row['v2.4'],test.sensitivity.views[mode]['v2.4'])
  assert.equal(row['v2.4'].fp??0,row['v2.5'].fp??0)
  assert.equal(row['v2.5'].review??0,0)
  assert(row.thread.located>row.thread.old_located && row.thread.alerts>row.thread.old_alerts)
  assert.equal(row.thread.lost_locations,0)
  assert.equal(row.other_defects.lost_locations,0)
  assert.equal(row.paired.tn_to_fp??0,0)
  assert.equal(row.paired.tp_to_fn??0,0)
}
for(const version of ['v2.4','v2.5']){
  const all=study.all[version].operating['10'],p=screw25[version].operating['10']
  assert.deepEqual([all.requested,all.automatic,all.review,all.fp],[353,334,19,3])
  assert.deepEqual([p.automatic,p.normal,p.defects,p.fp],[160,41,119,1])
  assert.equal(p.tp,version==='v2.4'?96:106)
}
const relief=json('vision-relief')
const screw26=relief.categories[1]
assert(relief.all.primary_gate.met && screw26.primary_gate.met && screw26.thread_improved)
for(const [i,c] of relief.categories.entries()){
  assert.deepEqual(c['v2.5'].operating,study.categories[i]['v2.5'].operating)
  if(c.name!=='screw')assert.deepEqual(c['v2.5'],c['v2.6'])
}
assert.deepEqual(screw26.transitions['10'],{tn_to_tn:40,fp_to_fp:1,tp_to_tp:106,fn_to_fn:8,fn_to_tp:5})
assert.equal(screw26.locations.previous_wrong.counts.misplaced_fixed,6)
assert.equal(screw26.locations.previous_misses.counts.added_on_target,3)
const expected26={thread_side:[23,19,21,14,18],thread_top:[23,19,22,15,20],thread_all:[46,38,43,29,38]}
for(const [key,values] of Object.entries(expected26)){
  const c=screw26.locations[key].counts
  assert.deepEqual([c.defects,c.old_alerts,c.alerts,c.old_located,c.located],values)
}
const paired26=screw26.sensitivity.views
assert.equal(Object.keys(paired26).length,24)
const oldViews={...modes,...study.supplement.views}
assert.equal(Object.keys(oldViews).length,18)
for(const [key,r] of Object.entries(paired26)){
  if(key in oldViews){
    assert.deepEqual(r['v2.5'],oldViews[key]['v2.5'])
    assert.equal(r['v2.6'].review??0,0)
    assert(r.thread.located>r.thread.old_located && r.thread.alerts>r.thread.old_alerts)
  }
  assert.equal(r['v2.6'].fp??0,r['v2.5'].fp??0)
  assert.equal(r.thread.lost_locations+r.other_defects.lost_locations,0)
  assert.equal((r.paired.tn_to_fp??0)+(r.paired.tp_to_fn??0),0)
}
for(const mode of ['defocus_0.8','defocus_1.6','low_focus']){
  assert.equal(paired26[mode].paired.review_to_review,160)
}
assert.equal(relief.m2.direct_review_count,1000)
assert.equal(relief.m2.test_matching_train,0)
const m2=relief.m2.distinct_test
assert.deepEqual([m2.requested,m2.automatic,m2.tp,m2.fp,m2.fn,m2.tn],[1000,999,295,24,204,476])
const all26=relief.all['v2.6'].operating['10']
assert.deepEqual([all26.requested,all26.automatic,all26.review,all26.fp],[353,334,19,3])
for(const file of ['index.html','en.html']){
  const html=read(file).split('id="benchmark"')[1]
  assert(html.includes('evidence/vision-relief.json') && html.includes(relief.m2.doi))
  for(const [n,,,,located] of Object.values(expected26))assert(html.includes(located+' / '+n))
  for(const key of ['original','90','110']){
    for(const version of ['v2.5','v2.6']){
      const stats=paired26[key][version]
      assert(html.includes('<td>'+stats.tp+' / '+(stats.fp??0)+'</td>'))
    }
  }
}
{
const transfer=json('vision-m2')
const m27=transfer.m2
assert.deepEqual(transfer.mvtec_replay.all,all26)
assert.deepEqual(transfer.mvtec_replay.thread,{defects:46,alerts:43,located:38})
assert.equal(m27.overlap_pixels_exact,0)
assert.deepEqual(m27.conditions.original.v26,m2)
for(const [k,v] of Object.entries(relief.m2.probes))assert.deepEqual(m27.conditions[k].v26,v)
const current=m27.conditions.original
assert.deepEqual([current.recovered,current.lost,current.corrected,current.introduced],[76,14,19,3])
const views={...m27.conditions,...m27.follow_up.mixed}
assert.equal(Object.keys(views).length,19)
const exceptions=[]
for(const [mode,r] of Object.entries(views)){
  const a=r.v26,b=r.v27
  assert.equal(b.tp,a.tp+r.recovered-r.lost)
  assert.equal(b.fp,a.fp-r.corrected+r.introduced)
  if(b.tp<=a.tp || b.fp>=a.fp)exceptions.push(mode)
  for(const c of [a,b]){
    assert.equal(c.automatic,999)
    assert.equal(c.tp+c.fn+c.review_ng,500)
    assert.equal(c.tn+c.fp+c.review_ok,500)
  }
}
assert.deepEqual(exceptions.sort(),['bright_motion','negative_soft'])
for(const file of ['index.html','en.html']){
  const html=read(file).split('id="benchmark"')[1]
  assert(html.includes('evidence/vision-m2.json') && html.includes(m27.doi))
  for(const r of [current.v26,current.v27]){
    for(const [k,n] of [['tp',500],['fp',500],['automatic',1000]])assert(html.includes('<td>'+r[k]+'/'+n+'</td>'))
  }
}
}
console.log('Verified both eleven-page portfolios, project evidence, automatic decisions and screw detection results.')
