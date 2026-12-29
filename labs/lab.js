'use strict'
const q=s=>document.querySelector(s)
const en=document.documentElement.lang==='en'
const t=(kr,eng)=>en?eng:kr
const kind=document.body.dataset.lab
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const n=x=>x.toLocaleString('en-US')
const numbers=(...pairs)=>'<div class="numbers">'+pairs.map(([v,d])=>'<div><b>'+v+'</b>'+d+'</div>').join('')+'</div>'
const answer=(target,s,warn=false)=>{target.textContent=s;target.className=warn?'result warm':'result'}
if(kind==='malmo'){
 const data=[
 ['약속은 세 시예요.','The appointment is at three.',[2,3,4],3],
 ['수업은 다섯 시에 시작해요.','The class starts at five.',[4,5,6],5]]
 let i,seen,tries,hits,alone,locked,first
 const hint=q('#hint'),message=q('#notice'),choices=q('#answers'),help=q('#help')
 function progress(){
  q('#progress').innerHTML=numbers([hits,t('맞힌 문항','Items correct')],[alone,t('첫 시도 무도움 정답','Unaided first tries')],[seen?t('있음','Yes'):t('없음','No'),t('현재 힌트 이력','Hint used on this item')])
 }
 function showHint(open){
  hint.hidden=!open;help.setAttribute('aria-expanded',String(open))
  help.textContent=open?t('번역 접기','Hide translation'):t('영어 번역 보기','Show translation')
 }
 function render(){
  const d=data[i]
  q('#phase').textContent=i===0?t('첫 문항','First item'):t('새 문항','Transfer item')
  q('#sentence').textContent=d[0];hint.textContent=d[1];showHint(false)
  locked=false;help.disabled=false
  choices.replaceChildren()
  d[2].forEach(a=>{const b=document.createElement('button');b.textContent=a+'시';b.onclick=()=>{
   if(locked)return
   locked=true;help.disabled=true
   for(const el of choices.children)el.disabled=true
   b.setAttribute('aria-pressed','true')
   const ok=a===d[3]
   if(ok&&!first){hits++;first=true;if(!seen&&!tries)alone++}
   const result=!ok?t('시간을 다시 확인해 보세요.','Check the time and try again.'):seen?t('정답입니다. 번역을 본 문항이라 무도움 정답에 넣지 않습니다.','Correct. This item retains its hint history.'):tries?t('정답입니다. 재도전으로 기록합니다.','Correct on a retry.'):t('혼자서 첫 시도에 맞혔습니다.','Correct on your first try without a hint.')
   answer(message,result,!ok);q('#retry').disabled=false;q('#next').disabled=!ok||i===1
   progress()
  };choices.append(b)})
  q('#retry').disabled=true;q('#next').disabled=true;q('#next').hidden=i===1
  answer(message,tries?(seen?t('번역은 접고 도움받은 기록은 남겼습니다.','Translation hidden. Hint history kept.'):t('한 번 더 풀어 보세요.','Try again.')):i?t('새 문장을 번역 없이 풀어 보세요.','Try this new sentence without help.'):t('번역을 열어 보고 답하거나, 바로 답을 선택하세요.','Open the translation or choose an answer directly.'))
  progress()
 }
 function start(){i=0;seen=false;tries=hits=alone=0;first=false;render()}
 help.onclick=()=>{seen=true;showHint(hint.hidden);progress()}
 q('#retry').onclick=()=>{tries++;render()}
 q('#next').onclick=()=>{i=1;tries=0;seen=false;first=false;render()}
 q('#reset').onclick=start;start()
}
if(kind==='voltage'){
 const rows=JSON.parse(q('#dataset').textContent).rows,choose=q('#picker')
 const human=s=>({FIT:t('다음 사양 검토','Continue'),NOT_FIT:t('후보 제외','Exclude'),INSUFFICIENT_EVIDENCE:t('보류','Hold')})[s]
 const fmt=v=>v===null?'—':n(v)+' V'
 for(const item of rows){const o=document.createElement('option');o.value=item.id;o.textContent=item.id+'   ·   '+item.document.split('\n')[0];choose.append(o)}
 let r
 function load(){
  r=rows.find(x=>x.id===choose.value)
  q('#source').innerHTML=esc(r.document).replace(esc(r.quote),'<mark>'+esc(r.quote)+'</mark>')
  q('#compare').innerHTML=numbers([fmt(r.extracted),t('원문 추출','Extracted')],[fmt(r.entry),t('기존 대장','Register')],['24,000 V',t('후보 정격','Candidate')])
  q('#token').textContent=r.token||t('단일 승인값 미확인','No single approved value')
  q('#baseline').textContent=human(r.baseline)
  q('#apply').disabled=r.extracted===null||r.entry===r.extracted
  q('#apply').hidden=q('#apply').disabled
  q('#restore').hidden=true
  const why=r.extracted===null?t('단일 승인값이 없습니다. 최신 승인 도면을 요청하세요.','Request an approved source with a single voltage.'):
    r.extracted!==r.entry?t('원문과 대장이 다릅니다. 원문을 확인한 뒤 대장을 정정하세요.','The register differs from the document. Check the excerpt before correcting it.'):
    r.actual==='FIT'?t('전압 조건을 충족했습니다. 나머지 사양을 확인하세요.','Voltage is sufficient. Check other requirements.'):t('후보 정격이 요구 전압보다 낮습니다.','The candidate rating is too low.')
  answer(q('#outcome'),human(r.actual)+' · '+why,r.actual!=='FIT')
 }
 choose.onchange=load;choose.value='S05';load()
 q('#apply').onclick=()=>{
  const ok=r.extracted<=24000
  q('#compare').innerHTML=numbers([fmt(r.extracted),t('원문 추출','Extracted')],[fmt(r.extracted),t('정정된 대장','Updated')],['24,000 V',t('후보 정격','Candidate')])
  answer(q('#outcome'),t('대장 정정 후 ','Updated register · ')+human(ok?'FIT':'NOT_FIT')+' · '+fmt(r.extracted)+(ok?' ≤ ':' > ')+'24,000 V',!ok)
  q('#apply').hidden=true;q('#restore').hidden=false
 }
 q('#restore').onclick=load
 for(const b of document.querySelectorAll('[data-id]'))b.onclick=()=>{choose.value=b.dataset.id;load()}
}
if(kind==='vision'){
 const rows=JSON.parse(q('#dataset').textContent).rows,choose=q('#picker')
 function render(){
  let v=rows.find(r=>r.condition===choose.value)
  q('#flow').innerHTML=numbers([v.lost,t('결함','Defective')],[v.corrected,t('정상','Good')],[v.extra,t('추가 검토','Extra reviews')])
  q('#meter').style.width=100*v.lost/v.extra+'%'
  q('#load').innerHTML=numbers([v.misses,t('기존 미탐','Misses before')],[v.review,t('총 검토','Total reviews')],[v.remaining,t('남은 미탐','Still passed')])
  answer(q('#impact'),t('기존 검토 1장에 '+v.extra+'장을 더해 '+v.review+'장을 확인합니다. 미탐 중 '+v.lost+'장이 검토로 넘어갑니다.','Review '+v.review+' images, including the original referral. '+v.lost+' missed defects move to review.'),v.review>50)
 }
 choose.onchange=render;choose.value='original';render()
}
if(kind==='workshop'){
 const form=q('form')
 const notes=[t('15,000원 재정산과 2,000원 차감 종료를 더합니다.','Add the 15,000 adjustment and the 2,000 credit that ended.'),t('취소된 10,000원은 합계에서 제외합니다.','Exclude the cancelled 10,000.'),t('사용량은 두 달의 kWh 내역을 확인해야 합니다.','Check kWh readings for both months.'),t('담당자가 원문과 정정 사유를 대조한 뒤 안내합니다.','An agent verifies the original records and adjustment reason.')]
 form.onsubmit=e=>{
  e.preventDefault()
  let passed=0
  notes.forEach((note,i)=>{const ok=form.elements['r'+i].value==='yes';if(ok)passed++
   const msg=q('#m'+i);msg.hidden=false;answer(msg,(ok?t('정답 · ','Correct · '):t('다시 확인 · ','Check · '))+note,!ok)})
  q('#grade').hidden=false;q('#score').textContent=passed+' / 4';q('#grade').focus()
 }
 form.onreset=()=>{q('#grade').hidden=true;for(const m of form.querySelectorAll('.result'))m.hidden=true}
 form.onchange=()=>{q('#grade').hidden=true;for(const m of form.querySelectorAll('.result'))m.hidden=true}
}
