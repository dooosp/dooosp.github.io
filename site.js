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
