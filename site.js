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
  malmo(i) {
    const img=one('[data-hint-img]')
    img.src=i?'assets/solo.webp':'assets/hint.webp'
    const label=i?text('혼자 푼 정답 · 자력 1/6','No hint · 1/6 unaided'):text('힌트를 본 정답 · 자력 0/6','With hint · 0/6 unaided')
    img.alt=label
    one('[data-hint-text]').textContent=label
  },
  b2b(i) {
    all('[data-record]').forEach((record,j)=>record.hidden=i!==j)
    all('[data-row]').forEach((row,j)=>row.setAttribute('aria-current',String(i===j)))
  }
}
for(const [key, update] of Object.entries(controls)){
  toggleGroup('[data-option]',update,document.getElementById(key))
}
const scrubber = one('.scrubber')
one('input',scrubber).addEventListener('input', event => scrubber.style.setProperty('--split',event.target.value+'%'))

const form=one('.practice form')
const field=one('#practice'),output=one('output',form),example=one('.example',form)
one('[data-tip]').onclick=()=>{
  example.hidden=false
  output.textContent=''
}
form.addEventListener('submit',event=>{
  event.preventDefault()
  if (!field.value.trim()) {
    field.focus()
    output.textContent=text('한 문장만 써 보세요.','Try writing a sentence first.')
    return
  }
  output.textContent=example.hidden?text('예문을 열지 않고 작성했습니다.','You wrote this without opening the example.'):text('예문을 참고해 작성했습니다. 다음에는 혼자 써 보세요.','You used the example. Try again without it.')
})
field.addEventListener('input',()=>{
  output.textContent=''
  if(!field.value.trim())example.hidden=true
})

const modal=one('dialog'), video=one('video',modal)
const titles={CAD:'KS-GH-001 · FreeCAD Automation',B2B:text('B2B Lead Agent · 전압 검토','B2B Lead Agent · Voltage check'),WONHWA:'WONHWA STUDIO'}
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
