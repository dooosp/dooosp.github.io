import {readFileSync} from 'node:fs'
const read=name=>readFileSync('evidence/'+name,'utf8')
const json=name=>JSON.parse(read(name+'.json'))
const impact=json('revision-impact-ks-gh-001')
const error=json('untracked')
const control=json('unchanged')
const step=json('step-review')
const [columns,...lines]=read('inspection_checksheet.csv').trim().split(/\r?\n/).map(line=>line.split(','))
const checks=lines.map(line=>Object.fromEntries(columns.map((k,i)=>[k,line[i]])))
const sizes=checks.filter(c=>c.nominal_value)
const states=Object.fromEntries(impact.evidence_applicability.assessments.map(a=>[a.evidence_or_characteristic_id,a.applicability_status]))
const count=type=>Object.values(states).filter(state=>state===type).length
const governance=error.changes.find(c=>c.affected_entity_id==='package:revision_governance')
const vision=json('gear/result')
const verified=json('gear/verification')
const rfq=json('rfq-results')

export function images(t,cap,badge,code,icon){
  const ids=['BORE1_DIA','CENTER_DIST','DATUM_REF','HOUSING_WIDTH'].map(v=>'CHAR.'+v)
  const labels=[t('입력 시트 Ø60','Input seat Ø60'),t('축간거리','Center distance'),t('체결 기준','Setup datum'),t('외곽 폭','Housing width')]
  const action={reinspection_required:t('재검사','Reinspect'),review_required:t('검토','Review'),unaffected:t('생략','Skip')}
  const value=(variant,id)=>{
    const d=step[variant].dimensions.find(d=>d.id===id)
    if(d.datum)return d.datum.replace('|',' · ')
    if(id===ids[0])return d.tolerance.replace(' mm','')
    return id===ids[3]?d.value_mm+' ±0.20':d.value_mm.toFixed(1)
  }
  const stats=t(`4개 특성 &nbsp; / &nbsp; 재검사 ${count('reinspection_required')} · 검토 ${count('review_required')} · 생략 ${count('unaffected')}`,
    `4 features &nbsp; / &nbsp; ${count('reinspection_required')} rechecks · ${count('review_required')} review · ${count('unaffected')} skip`)
  const drawings=(r)=>`<div class="cad-pair"><a href="https://dooosp.github.io/evidence/gear/KS-GH-001-${r}.pdf" target="_blank" rel="noopener">
  <img src="assets/ks-gh-001-${r}.svg" alt="KS-GH-001 · Rev ${r} · A3 PDF"></a>
  <a href="https://dooosp.github.io/assets/aa-${r}.svg" target="_blank" rel="noopener"><img src="assets/aa-${r}.svg" alt="XZ · Section A-A · Rev ${r}"></a></div>`
  const sheet=`<div class="gear-log"><div class="case-bar"><strong>REV A → B</strong><span>${stats}</span></div>
  <table><thead><tr><th>${t('항목','Feature')} · mm</th><th>Rev A</th><th>Rev B</th><th>${t('조치','Action')}</th></tr></thead>
  <tbody>${ids.map((id,i)=>`<tr><th>${labels[i]}</th><td>${value('rev_a',id)}</td><td>${value('rev_b',id)}</td><td class="${states[id]}">${action[states[id]]}</td></tr>`).join('')}</tbody></table>
  <div class="csv-line mono">CSV &nbsp;·&nbsp; ${sizes[0].required_method} &nbsp; ${[ids[0],ids[1]].map(id=>{const c=sizes.find(c=>c.characteristic_id===id);return c.lower_limit+'–'+c.upper_limit}).join(' &nbsp;/&nbsp; ')} mm</div></div>`
  const base=`<div class="gear-log"><div class="case-bar"><strong>REV A → A</strong><span>${t('재검사','Reinspect')} &nbsp;${control.summary.reinspection_required_count}</span></div>
  <h4>${t('같은 도면을 기준으로 비교했습니다.','Comparing the baseline with itself.')}</h4>
  ${code([['decision',control.summary.decision],['material_change_count',control.summary.material_change_count],['reinspection_required_count',control.summary.reinspection_required_count]])}</div>`
  const blocked=`<div class="gear-log blocked" data-scenario="content_change_without_revision_increment"><div class="case-bar"><strong>REV A → A</strong><span>${t('공차 변경 · 개정 번호 미갱신','New tolerance · unchanged revision')}</span></div>
  <strong class="stop mono">${error.summary.decision}</strong>
  ${code([['change_type',governance.change_type],['severity',governance.severity],['required_action',governance.required_action]])}
  <p>${t('입력 시트의 공차만 ±0.015 mm로 바꿨습니다. 개정 번호를 갱신해 다시 제출하세요.','Only the seat tolerance changed. Update the revision and resubmit.')}</p></div>`
  const cad=`<div class="visual gear-plate" aria-live="polite">
    ${[base,sheet,blocked].map((body,i)=>`<div data-case="${i}" ${i===1?'':'hidden'}>
    <div class="gear-title"><b>KS-GH-001 &nbsp; / &nbsp; REV ${i===1?'B':'A'}</b><span>${i===2?t('제출한 기준 도면','Submitted baseline'):t('4면도 &nbsp; + &nbsp; 단면 A-A','Four views &nbsp; + &nbsp; Section A-A')}</span></div>
    ${drawings(i===1?'B':'A')}${body}</div>`).join('')}</div>
`
  const analysis=vision.analysis
  const booth=`<div class="visual vision-plate gear-vision">
    ${cap('KS-GH-001 &nbsp; / &nbsp; REV B',badge(t('합성 이미지','Synthetic images')))}
    <div class="photo-row">${['reference','inspection','mask'].map((id,i)=>`<figure data-panel="${i}" ${i===2?'hidden':''}>
      <div class="image-cell"><img src="${i===2?'evidence/gear/mask.png':'assets/gear-'+id+'.jpg'}" alt="${id} / KS-GH-001">
      ${i===1?'<span class="crosshair" aria-hidden="true"></span>':''}</div>
      <figcaption>${[t('기준 이미지','Reference'),t('검사 이미지 · 흠집','Inspection · scratch'),t('차이 마스크','Difference mask')][i]}</figcaption>
    </figure>`).join('')}</div>
    <div class="vision-record"><div class="record-dock">${cap('result.json',t('검사 결과','Analysis'))}
    ${code([['dominant_feature',analysis.dominant_feature],['anomaly_pixels',analysis.anomaly_pixels],['review_status',vision.review_status]])}
    </div><div class="zip-result">${icon('archive')}<strong>${verified.verified_files} / ${Object.keys(verified.sha256).length}</strong><span>${t('파일 해시 일치','File hashes verified')}</span><small class="mono">SHA-256</small></div></div>
  </div>`
  const actions=[t('다른 필수 사양 확인','Check other requirements'),t('최신 도면과 성적서 요청','Request drawing and report'),t('다른 후보 검토','Consider another candidate')]
  const missing=t('누락','Missing')
  const b2b=`<div class="visual b2b-plate rfq">
  ${cap('DC ALPHA &nbsp;/&nbsp; RFQ',badge('24 kV &nbsp;·&nbsp; 2,000 kVA'))}
  <div class="rfq-note">${t('가상 시험성적서','Fictional test report')} &nbsp;·&nbsp; ${rfq.candidate.report}</div>
  <table><thead><tr>${['Rev.',t('전압','Voltage'),t('용량','Capacity'),t('성적서','Report'),t('종합 판정','Result')].map(k=>'<th>'+k+'</th>').join('')}</tr></thead>
  <tbody>${rfq.revisions.map((r,i)=>`<tr class="state-${i}" data-row="${i}" aria-current="${i===1}"><th scope="row">${r.id}</th><td>${r.voltage_kV?r.voltage_kV+' kV':missing}</td><td>${r.capacity_kVA.toLocaleString('en-US')} kVA</td><td>${r.certificate??missing}</td><td><b>${r.result}</b></td></tr>`).join('')}</tbody></table>
  <div class="decision" aria-live="polite">${rfq.revisions.map((r,i)=>`<div class="shot" data-record="${i}" ${i===1?'':'hidden'}>
  ${cap('rfq-results.json &nbsp; / &nbsp; '+r.id,actions[i])}
  ${code([['result',r.result],['missing',r.missing],['mismatch',r.mismatch]])}</div>`).join('')}</div></div>`
  return {cad,vision:booth,b2b}
}
