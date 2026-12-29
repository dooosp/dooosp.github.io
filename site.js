'use strict'
const en = document.documentElement.lang === 'en'
const text = (ko, english) => en ? english : ko
const one = (q, scope=document) => scope.querySelector(q)
const all = (q, scope=document) => [...scope.querySelectorAll(q)]

// Keep the project in view when switching languages, including old hash links.
const languageLink = one('.switch')
const alternateURL = languageLink.getAttribute('href')
function syncLink() {
  const anchor = document.getElementById(location.hash.slice(1))
  languageLink.href = alternateURL + (anchor ? '#' + anchor.id : '')
}
syncLink()
window.addEventListener('hashchange',syncLink)

const menu = one('.menu-small')
menu.addEventListener('click',event=>{
  if(event.target.closest('a')) menu.open=false
})
document.addEventListener('keydown',event=>{
  if(event.key==='Escape' && menu.open){
    menu.open=false
    one('summary',menu).focus()
  }
})
document.addEventListener('click',event=>{
  if(!menu.contains(event.target)) menu.open=false
})

function toggleGroup(selector, callback, root=document) {
  const buttons = all(selector, root)
  buttons.forEach((button, i) => button.addEventListener('click', () => {
    buttons.forEach((el,j) => el.setAttribute('aria-pressed', String(i===j)))
    callback(i)
  }))
}
toggleGroup('[data-view]', i => {
  all('.art-frame > *').forEach((view,j) => view.hidden=i!==j)
})

// Each control selects a captured state of the corresponding project.
const controls = {
  cad(i) {
    all('[data-case]').forEach((panel,index)=>panel.hidden=index!==i)
  },
  vision(i) {
    all('[data-panel]').forEach((panel,index)=>panel.hidden=i===0?index===2:index===0)
  },
  wonhwa(i) {
    one('.stills').hidden=!!i
    one('.scrubber').hidden=!i
  },
}
for(const [key, update] of Object.entries(controls)){
  toggleGroup('[data-option]',update,document.getElementById(key))
}
const scrubber = one('.scrubber')
one('input',scrubber).addEventListener('input', event => scrubber.style.setProperty('--split',event.target.value+'%'))

const modal=one('dialog'), video=one('video',modal)
const titles={CAD:'KS-GH-001 · FreeCAD Automation',WONHWA:'WONHWA STUDIO'}
all('[data-movie]').forEach(btn=>btn.addEventListener('click',()=>{
  const key=btn.dataset.movie
  one('#film-title').textContent=titles[key]
  video.poster=key+'.webp'
  video.src=key+(key==='WONHWA'?'_15s.mp4':'_30s.mp4')
  video.replaceChildren()
  for(const locale of key==='CAD'?['ko','en']:['en']){
    const track=document.createElement('track')
    track.src=key==='WONHWA'?'WONHWA15.vtt':key+(locale==='ko'?'.ko':'')+'.vtt'
    track.kind='subtitles'
    track.srclang=locale
    track.label=locale==='ko'?'한국어':'English'
    track.default=locale===(en?'en':'ko')
    video.append(track)
  }
  modal.showModal()
  video.play().catch(()=>{}) // Playback remains available via native controls.
}))
one('[data-close]').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal)modal.close()}
modal.onclose=()=>{
  video.pause()
  video.removeAttribute('src')
  video.replaceChildren()
  video.load()
}

// Matched frames from the controlled timing test.
toggleGroup('[data-shot]', i => {
  all('.shot img').forEach((img,j) => img.hidden = i!==j)
})

// Three working previews, all local. The full case studies retain stable URLs.
toggleGroup('[data-stage]',i=>{
  all('[data-preview]').forEach((view,j)=>view.hidden=i!==j)
})
for(const [control,panels] of [['[data-learn]','[data-gloss]'],['[data-doc-toggle]','[data-doc]']]){
  toggleGroup(control,i=>all(panels).forEach((el,j)=>el.hidden=i!==j))
}

// One example illustrates the difference between hiding a translation and
// forgetting earlier help. It neither reads nor writes MALMO account data.
const lesson = one('.lesson')
const hintButton = one('.hint-btn',lesson), hint = one('#hint',lesson)
const feedback = one('[role=status]',lesson)
const buttons = all('[data-answer]',lesson)
const policies = all('[data-policy]',lesson)
let translationUsed = true, retried=false, answered=true
function displayHelp(show){
  hint.hidden=!show
  hintButton.setAttribute('aria-expanded',String(show))
  hintButton.textContent = show?text('영어 번역 닫기','Hide translation'):text('영어 번역 보기','Show translation')
}
function renderProgress(message,state='',answer=''){
  feedback.dataset.state=state
  feedback.textContent=message
  buttons.forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.answer===answer)))
  one('[data-history]',lesson).textContent=translationUsed?text('도움 이력 있음','Help used'):
    retried?text('재도전','Retry'):text('도움 이력 없음','No help used')
  one('[data-retry]',lesson).disabled=!answered
}
function retry(){
  retried=true
  answered=false
  const fold=policies[1].getAttribute('aria-pressed')==='true'
  displayHelp(translationUsed&&!fold)
  renderProgress(!translationUsed?text('다시 답을 골라 보세요.','Choose your answer again.'):
    fold?text('번역을 접었습니다. 도움 이력은 남습니다.','Translation hidden. Help history retained.'):
    text('번역이 그대로 보입니다. 도움 이력도 남습니다.','Translation visible. Help history retained.'))
}
toggleGroup('[data-policy]',()=>{
  translationUsed=true
  retry()
},lesson)
hintButton.addEventListener('click',()=>{
  translationUsed=true
  displayHelp(hint.hidden)
  renderProgress(text('이 문항은 번역을 본 기록이 남습니다.','Help is recorded for this question.'),'',one('[data-answer][aria-pressed=true]',lesson)?.dataset.answer)
})
buttons.forEach(btn=>btn.addEventListener('click',()=>{
  const correct=btn.dataset.answer==='3'
  answered=true
  renderProgress(!correct?text('시간을 다시 확인해 보세요.', 'Check the time and try again.'):
    translationUsed?text('정답입니다. 번역을 보고 맞힌 답으로 구분합니다.', 'Correct. This answer counts as assisted.'):
      retried?text('정답입니다. 다시 푼 문항으로 기록합니다.','Correct on a retry.'):
      text('정답입니다. 혼자 맞힌 답으로 구분합니다.', 'Correct. This answer counts as independent.'),correct?'correct':'retry',btn.dataset.answer)
}))
one('[data-retry]',lesson).addEventListener('click',()=>{
  retry()
  buttons[0].focus({preventScroll:true})
})
one('[data-reset]',lesson).addEventListener('click',()=>{
  translationUsed=false
  retried=false
  answered=false
  displayHelp(false)
  renderProgress(text('번역을 보거나 바로 답을 선택하세요.', 'Try with or without a translation.'))
  hintButton.focus({preventScroll:true})
})
// Direct links in the PDFs open the relevant evidence, including on language switches.
function showDecision(){
  const record = document.getElementById(location.hash.slice(1))
  if(record?.classList.contains('entry')) record.open=true
}
showDecision()
window.addEventListener('hashchange',showDecision)
for(const link of all('a[href^="#trace-"]')){
  link.addEventListener('click',()=>{
    const record = document.getElementById(link.hash.slice(1))
    if(record) record.open=true
  })
}
toggleGroup('[data-revision]',index=>{
  all('.action-detail').forEach((item,i)=>item.hidden=index!==i)
},one('#b2b'))
