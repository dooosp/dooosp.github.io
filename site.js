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
  video.src=key+'_30s.mp4'
  video.replaceChildren()
  for(const locale of key==='CAD'?['ko','en']:['en']){
    const track=document.createElement('track')
    track.src=key+(locale==='ko'?'.ko':'')+'.vtt'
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

// A local illustration of MALMO's distinction between assisted and independent answers.
// The example never sends a response to the app or writes to a learner's history.
const lesson = one('.lesson')
const hintButton = one('.hint-btn',lesson), hint = one('#hint',lesson)
const feedback = one('[role=status]',lesson), initialMessage = feedback.textContent
const buttons = all('[data-answer]',lesson)
let translationUsed = false
hintButton.addEventListener('click',()=>{
  translationUsed = true
  hint.hidden = !hint.hidden
  hintButton.setAttribute('aria-expanded', String(!hint.hidden))
  hintButton.textContent = hint.hidden?text('영어 번역 보기','Show translation'):text('영어 번역 닫기','Hide translation')
  feedback.dataset.state = ''
  feedback.textContent = text('이제 답을 고르면 번역을 본 기록이 남습니다.','Your next answer will count as assisted.')
  buttons.forEach(btn=>btn.setAttribute('aria-pressed','false'))
})
buttons.forEach(btn=>btn.addEventListener('click',()=>{
  buttons.forEach(other=>other.setAttribute('aria-pressed',String(btn===other)))
  const correct=btn.dataset.answer==='3'
  feedback.dataset.state=correct?'correct':'retry'
  feedback.textContent = !correct?text('시간을 다시 확인해 보세요.', 'Check the time and try again.'):
    translationUsed?text('정답입니다. 번역을 보고 맞힌 답으로 구분합니다.', 'Correct. This answer counts as assisted.'):
      text('정답입니다. 혼자 맞힌 답으로 구분합니다.', 'Correct. This answer counts as independent.')
}))
one('[data-reset]',lesson).addEventListener('click',()=>{
  translationUsed = false
  hint.hidden = true
  hintButton.setAttribute('aria-expanded','false')
  hintButton.textContent = text('영어 번역 보기','Show translation')
  feedback.dataset.state = ''
  feedback.textContent = initialMessage
  buttons.forEach(btn=>btn.setAttribute('aria-pressed','false'))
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
