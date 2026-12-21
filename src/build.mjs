import {images} from './engineering.mjs'
import {readFileSync as read, writeFileSync as write} from 'node:fs'
import {benchmarkCopy, cases, profile, github, linkedin, email, home, malmo} from './content.mjs'

const load = path=>JSON.parse(read('evidence/'+path,'utf8'))
const qa = load('wonhwa-excerpt.json')
const icons={
  mark:'M12 1 22 6.5 12 12 2 6.5ZM2 6.5V17.5L12 23V12M12 23 22 17.5V6.5M7 9.5v5L12 17.5l5-3v-5',
  arrow:'M4 12h16m-7-7 7 7-7 7', outbound:'M5 19 19 5M6 5h13v13', down:'M12 3v16M5 12l7 7 7-7',
  pdf:'M3 16v5h18v-5M12 2v13m-5-5 5 5 5-5', play:'M5 3v18l15-9Z',x:'M5 5l14 14M19 5 5 19',
  check:'M4 12l5 5L20 6', layers:'M12 2 22 7 12 12 2 7ZM2 12l10 5 10-5M2 17l10 5 10-5',
  caliper:'M2 6h20v4H2ZM4 3v16l3-3v-6m8-7v13l3 3V6M8 7V6m3 1V6',
  target:'M21 12a9 9 0 1 1-9-9M17 12a5 5 0 1 1-5-5m0 5L22 2M17 7V3m0 4h4',
  sheet:'M8 5H4v17h16V5h-4M8 2h8v5H8ZM8 13l3 3 5-5',
  image:'M2 4h20v16H2ZM2 18l6-6 4 4 4-5 6 6M8 8a1.5 1.5 0 1 0 0 .1',
  focus:'M3 8V3h5m8 0h5v5M3 16v5h5m8 0h5v-5M16 12a4 4 0 1 1 0-.01',
  archive:'M2 3h20v5H2ZM4 8v13h16V8m-11 5h6',
  cube:'M2 6.5 12 1 22 6.5V18L12 23 2 18ZM2 6.5l10 5.7 10-5.7M12 12.2V23',
  frames:'M2 4h20v16H2ZM6 4v16M18 4v16M2 9h4M2 15h4M18 9h4M18 15h4M10 9v6l5-3Z',
  sound:'M3 10v4m4-8v12M12 2v20m5-15v10m4-7v4',
  bulb:'M9 18h6M10 22h4M9 15a7 7 0 1 1 6 0M12 15v-4m-2-2 2 2 2-2',
  pen:'M3 21l1-5L17 3a2.83 2.83 0 0 1 4 4L8 20ZM14 6l4 4M12 21h9',
  fork:'M5 3v18M5 15h6a5 5 0 0 0 5-5V3M2 6l3-3 3 3m5 0 3-3 3 3',
  code:'M7 6l-6 6 6 6M17 6l6 6-6 6M14 3l-4 18',
  mail:'M2 4h20v16H2ZM2 5l10 8L22 5', plus:'M3 12h18M12 3v18'
}
const icon=(name,cls='')=>`<svg class="ic ${cls}" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[name]}"/></svg>`
const n=i=>String(i).padStart(2,'0')
const ext=(url,label,cls='')=>`<a class="${cls}" href="${url}" target="_blank" rel="noopener">${label} ${icon('outbound')}</a>`
const cadArt=`<div class="model">
<svg viewBox="0 0 1000 800" class="guides" aria-hidden="true"><defs>
<radialGradient id="falloff"><stop offset=".45" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/></radialGradient>
<mask id="fade"><ellipse cx="525" cy="411" rx="530" ry="412" fill="url(#falloff)"/></mask>
</defs>
<g stroke="#70becc" fill="none" stroke-width="1" mask="url(#fade)" opacity=".36">
${Array.from({length:26},(_,i)=>`<path d="M-20 ${i*45-290}l1050 318M-20 ${i*75+38}l1050 -935"/>`).join('')}
</g></svg>
<img class="model-img" src="assets/gear.webp" width="1850" height="1480" alt="KS-GH-001 · Gear housing · Rev B" fetchpriority="high">
<svg viewBox="0 0 1000 800" class="dims" aria-hidden="true" fill="none" stroke="#82eed4" stroke-width="1.65">
<path d="M139 347H51M139 551H51M68 347v74m0 55v75M60 355l16-16M60 559l16-16"/>
<path d="M144 562l-45 68M664 730l-45 68M110 614l227 73m66 22 228 74M110 605v18m521 151v18"/>
<path d="M851 238l61-94h65M854 217l-10 15 17 8"/>
<g fill="#93fae1" stroke="none" font-family="Plex,monospace" font-size="27" text-anchor="middle"><text x="68" y="458">80</text><text transform="translate(367 704)rotate(17.9)">160</text><text x="938" y="131">R3</text></g>
</svg>
</div>`

for(const lang of ['ko','en']){
const en=lang==='en'
const t=(ko,eng)=>en?eng:ko, L=a=>a[+en], pdf=`TaeHo_Portfolio_${lang.toUpperCase()}.pdf`
const name=t('장태호','Tae Ho Jang')
const brand=`<a class="brand" href="#top">${icon('mark')}${name}<span>${t('Tae Ho Jang','장태호')}</span></a>`
const jump=t('프로젝트','Projects'),about=t('소개','About'),contact=t('연락처','Contact')
const top=(line)=>`<div class="folio print">${brand}<span>${line}</span></div>`
const bot=(i,fn='')=>`<footer class="folio base print"><div>${fn||ext(home,'dooosp.github.io')}</div><span>${n(i)} <i>/</i> 07</span></footer>`
const nav=`<header class="screen"><nav class="wrap" aria-label="${t('주 메뉴','Main menu')}">${brand}
<div class="nav-items"><a href="#work">${jump}</a><a href="#about">${about}</a><a href="#contact">${contact}</a></div>
<details class="menu-small"><summary aria-label="${t('메뉴','Menu')}"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M2 5h20M2 12h20M2 19h20"/></svg></summary>
<div><a href="#work">${jump}</a>${cases.map(p=>`<a href="#${p.key}">${p.short}</a>`).join('')}<a href="#benchmark">MVTec AD</a><a href="#about">${about}</a><a href="#contact">${contact}</a></div></details>
<a class="switch" href="${t('en.html','index.html')}" lang="${t('en','ko')}" hreflang="${t('en','ko')}">${t('EN','한국어')}</a>
<a class="btn mint get-pdf" href="${pdf}" download>PDF ${icon('pdf')}</a></nav></header>`
const cover=`<section class="cover dark page" id="top"><div class="wrap">
${top('Engineering portfolio &nbsp; / &nbsp; 2026')}
<div class="hero">
<div class="pitch">
<div class="eyebrow"><span class="signal"></span>${t('기계공학 · 제조 소프트웨어','Mechanical engineering &nbsp; / &nbsp; Manufacturing software')}</div>
<h1>CAD Automation<br><em>&amp; Machine Vision</em></h1>
<p>${t('설계가 바뀌면 어떤 치수를 다시 재야 할까요? 사진은 언제 사람이 직접 확인해야 할까요? 두 질문에 답하기 위해 설계 파일과 검사 영상을 분석하는 도구를 만들었습니다.', 'Which dimensions need rechecking after a design change? When should a person review a photograph? I built tools to answer both questions from CAD geometry and inspection images.')}</p>
<div class="actions screen"><a class="btn mint" href="#work">${t('프로젝트 살펴보기','Explore projects')} ${icon('down')}</a>
<button class="btn outline" data-movie="CAD">${icon('play')} ${t('30초 시연','30s demo')}</button></div>
</div>
<div class="hero-art">
<div class="art-frame">${cadArt}<img src="assets/aa-B.svg" alt="${t('기어 하우징 단면도 A-A','Gear housing section A-A')}" class="alt-view" hidden>
<img src="assets/ks-gh-001-B.svg" alt="${t('기어 하우징 4면도','Gear housing drawing')}" class="alt-view" hidden></div>
<div class="view-nav screen" role="group" aria-label="${t('기어 하우징 보기','Gear housing view')}">${[t('입체도','3D'),t('단면도 A-A','Section A-A'),t('4면도','Four views')].map((v,i)=>`<button aria-pressed="${!i}" data-view="${i}">${v}</button>`).join('')}</div>
<div class="art-id print mono">KS-GH-001 &nbsp; / &nbsp; REV B &nbsp; / &nbsp; mm</div></div>
</div>
<nav class="ribbon" aria-label="${jump}">${cases.map((p,i)=>`<a href="#${p.key}"><small class="mono">${n(i+1)}</small><span>${p.short}</span>${icon('outbound')}</a>`).join('')}</nav>
${bot(1,ext(home,'dooosp.github.io')+ext(github,'github.com/dooosp')+ext(linkedin,'linkedin.com/in/taeho-jang'))}
</div></section>`

const availability=t('2027년 1월 정규직 합류 가능','Available full-time from January 2027')
const city=t('서울 · 경기 · 인천','Seoul · Gyeonggi · Incheon')
const bentoMedia=[
  `<div class="thumb thumb-cad"><img src="assets/aa-B.svg" alt=""><div class="chip">14 / 17 &nbsp; STEP</div></div>`,
  `<div class="thumb thumb-vision"><img src="assets/gear-inspection.jpg" alt=""></div>`,
  `<div class="thumb thumb-video"><img src="late.webp" alt=""><span class="mono">+0.25 s</span></div>`,
]
const overview=`<section class="page overview" id="work"><div class="wrap">
${top('Selected work &nbsp; / &nbsp; 2026')}
<div class="section-head"><h2>${t('주요 프로젝트','Selected projects')}</h2>
<span class="availability"><span class="signal"></span>${availability}</span></div>
<div class="bento">${cases.map((p,i)=>`<a href="#${p.key}" class="tile t-${p.key}">
<div class="tile-info"><div><span class="mono">${n(i+1)} &nbsp;/&nbsp; ${L(p.tag)}</span>${icon('outbound')}</div>
<h3>${p.title}</h3><p>${L(p.mini)}</p></div>${bentoMedia[i]}</a>`).join('')}
<a href="#about" class="tile profile-tile"><div class="tile-info">
<div><span class="mono">${t('프로필 · 기술','Profile & toolkit')}</span>${icon('outbound')}</div>
<h3>${name}</h3>
<p>${t('기계공학 학사 · 한국전력공사 인턴 · 한국어교원 2급','Mechanical engineering · KEPCO intern · Certified Korean teacher')}</p>
</div><div class="toolkit"><b>Python &nbsp;·&nbsp; Node.js &nbsp;·&nbsp; Next.js</b><span>FreeCAD &nbsp; / &nbsp; Blender &nbsp; / &nbsp; ${t('생성형 AI','Generative AI')}</span></div></a>
</div>${bot(2)}</div></section>`

const code=(entries)=>`<div class="json mono">${entries.map(([k,v])=>`<div><span>"${k}"</span><i>: </i><b>${JSON.stringify(v)}</b></div>`).join('')}</div>`
const cap=(a,b)=>`<div class="cap"><span>${a}</span><span>${b}</span></div>`
const badge=(s)=>`<span class="badge">${s}</span>`
const wins=(a,b)=>`<div class="win"><strong>${a}</strong><span>${b}</span></div>`
const fileLink = (p)=>p.file?ext(p.file,L(p.fileLabel),'text-link'):''
const source = p=>ext(p.url,t('코드 보기','Source code'),'text-link')
const compareButton=(type,index,label,active=0)=>`<button type="button" data-${type}="${index}" aria-pressed="${index===active}">${label}</button>`
const won=qa['report.json'], normal=won.normal.contacts.tile_B.first,late=won.fault.contacts.tile_B.first
const figures={
 ...images(t,cap,badge,code,icon),
 wonhwa:`<div class="visual video-plate">
${cap(t('기와 B &nbsp;/&nbsp; 73프레임에서 비교','TILE B &nbsp;/&nbsp; BOTH AT FRAME 73'),badge('S03 &nbsp;·&nbsp; 24 fps'))}
<div class="stills">${['normal','late'].map((key,i)=>`<figure><img src="${key}.webp" alt="${i?t('지연본의 오른쪽 기와가 떠 있는 모습','Right tile still airborne'):t('정상본의 기와 두 개가 받침에 닿은 모습','Both tiles on the base')}">
<figcaption>${i?t('지연본 · 착지 전','Delayed · airborne'):t('정상본 · 착지','Original · landed')}</figcaption></figure>`).join('')}</div>
<div class="scrubber" hidden><img src="normal.webp" alt=""><img class="split" src="late.webp" alt=""><div class="handle"></div>
<span>${t('정상','Original')}</span><span>${t('지연','Delayed')}</span><input type="range" min="0" max="100" value="54" aria-label="${t('두 영상이 겹치는 위치 조절','Drag to compare frame 73')}"></div>
<div class="timing"><div class="tickline"><span>70</span><b>73</b><span>76</span><b>79</b><span>82</span></div>
<div class="elapsed mono"><div></div><span>+6 frames &nbsp;/&nbsp; 0.25 s</span><div></div></div></div>
<div class="numbers">${wins(normal+' → '+late,t('기와 B 착지 프레임','Tile B landing frame'))}${wins(qa['decode.json'].decoded+' MP4',t('전체 재생 검사','Decoded to the end'))}${wins(qa['restore.json'].checked.toLocaleString('en-US'),t('복원 파일 해시 대조','Restored files verified'))}</div>
</div>`,
}
const figureControls={
  cad:[t('설계 비교','Scenario'),[t('Rev A 기준','Rev A'),t('Rev B 변경','Rev B · ECN'),t('리비전 미증가 차단','Blocked edit')],1],
  vision:[t('검사 이미지','Inspection'),[t('기준과 비교','Compare'),t('차이 마스크','Mask')]],
  wonhwa:[t('73프레임','Frame 73'),[t('나란히 보기','Side by side'),t('밀어서 비교','Slider')]],
}
function interactive(p){
 const [label,options,defaultIndex=0]=figureControls[p.key]
 const docs={
   cad:[['evidence/external-step.json',t('외부 STEP 17개','17 STEP models')],['evidence/gear/KS-GH-001-B.pdf',t('Rev B 도면','Rev B drawing')],['evidence/gear/KS-GH-001.step','STEP'],['evidence/direct-ab.json','STEP Δ'],['evidence/direct-ab-impact.json',t('형상 영향','STEP impact')],['evidence/revision-impact-ks-gh-001.json','ECN JSON'],['evidence/untracked.json',t('차단 JSON','Block JSON')],['evidence/commands.log',t('실행 로그','CLI log')],['evidence/gear/ks-gh-001.zip',t('재현 자료 ZIP','Reproduction ZIP')]],
   vision:[['#benchmark',t('실데이터 평가','Benchmark')],['evidence/gear/result.json',t('분석 JSON','Result JSON')],['evidence/gear/verification.json','SHA-256']],
 }
 const links=docs[p.key]?`<div class="extra-links screen">${docs[p.key].map(([url,label])=>url.startsWith('#')?`<a class="text-link" href="${url}">${label} ↓</a>`:ext(url,label,'text-link')).join('')}</div>`:''
 return `<div class="screen controls" role="group" aria-label="${label}"><b>${label}</b><div>${options.map((s,i)=>compareButton('option',i,s,defaultIndex)).join('')}</div></div>${p.key==="cad"?`<p class="scope-note screen">${t("제조성 검토 · 드레인홀 가장자리 여유 5 mm / 기준 10 mm","Drain edge clearance · 5 mm / 10 mm required by DFM rule")} <a href="evidence/dfm.log" rel="noopener" target="_blank">DFM-02 ↗</a></p>`:""}${links}`
}
function pipeline(p){
 const labels=L(p.flow)
 return `<ol class="flow" aria-label="${t('처리 과정','Workflow')}">${labels.map((label,i)=>`<li>${icon(p.icons[i])}<span>${label}</span>${i===3?'':`<svg class="step" viewBox="0 0 100 14" aria-hidden="true"><path d="M0 7h98m-7-6 7 6-7 6" stroke="currentColor" fill="none" stroke-width="1.9"/></svg>`}</li>`).join('')}</ol>`
}
function project(p,i){
 const num=n(i+1),linkText=p.url.replace('https://','').replace('/#','#').replace(/\/$/,'')
 return `<section class="page project" id="${p.key}">
 <div class="wrap">${top(num+' &nbsp;/&nbsp; '+L(p.tag))}
 <div class="case-grid">
 <div class="story"><div class="project-name"><span class="mono">${num}</span><h2>${p.title}</h2></div>
 <h3>${L(p.heading)}</h3><p class="problem">${L(p.intro)}</p>
 ${pipeline(p)}
 <dl class="roles"><div><dt>${t('직접 설계','My role')}</dt><dd>${L(p.own)}</dd></div>
 <div><dt>${t('AI 활용','AI support')}</dt><dd>${L(p.ai)}</dd></div></dl>
 <div class="validation"><h4>${icon('check')}${t('검증 결과','What I verified')}</h4><p>${L(p.proof)}</p></div>
 <div class="sources screen">${p.key==='wonhwa'?'':source(p)} ${fileLink(p)} ${p.movie?`<button data-movie="${p.movie}" class="text-link">${icon('play')} ${t('30초 시연','30s demo')}</button>`:''}</div>
 </div>
 <div class="illustration"><div class="canvas">${figures[p.key]}</div>${interactive(p)}</div></div>
 ${bot(i===2?6:i+3,ext(p.url,linkText)+`<span class="stack mono">${p.stack}</span>`)}
 </div></section>`
}

const study=load('vision-relief.json')
const screw=study.categories.find(row=>row.name==='screw')
const versions=['v2.5','v2.6']
const studyRows=['thread_side','thread_top','thread_all'].map((key,i)=>{
  const {defects:n,old_alerts,alerts,old_located,located}=screw.locations[key].counts
  const rows=[
    [t('결함 검출','Detected'),old_alerts,alerts],
    [t('위치 일치','On target'),old_located,located],
    [t('미탐','Missed'),n-old_alerts,n-alerts],
  ]
  return `<article class="sample">
    <div class="sample-head"><h3>${L(benchmarkCopy.rows)[i]}</h3><span class="mono">n = ${n}</span></div>
    <div class="coverage"><b>${located} / ${n}</b><span>${t('위치 일치','located')}</span></div>
    <div class="rail" aria-hidden="true"><i style="width:${100*located/n}%"></i></div>
    <table><thead><tr><th scope="col">${t('평가 항목','Metric')}</th>${versions.map(v=>`<th scope="col">${v}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(([name,a,b])=>
      `<tr><th scope="row">${name}</th><td>${a}</td><td>${b}</td></tr>`).join('')}</tbody></table></article>`
}).join('')
const lightingRows=[['original',t('원본','Original')],['90','−10%'],['110','+10%']].map(([key,label])=>{
  const sample=screw.sensitivity.views[key]
  return `<tr><th scope="row">${label}</th>${versions.map(v=>`<td>${sample[v].tp} / ${sample[v].fp??0}</td>`).join('')}</tr>`
}).join('')
const m2=load('vision-m2.json').m2.conditions.original
const m2Rows=[
  [t('결함 검출','Detected'),'tp',500],
  [t('정상 오탐','False alarms'),'fp',500],
  [t('자동 판정','Automatic'),'automatic',1000]
].map(([label,key,n])=>`<tr><th scope="row">${label}</th>${['v26','v27'].map(v=>`<td>${m2[v][key]}/${n}</td>`).join('')}</tr>`).join('')
const studyPage=`<section id="benchmark" class="page study"><div class="wrap">${top('02 &nbsp;/&nbsp; Manufacturing Vision Studio')}
<div class="study-head"><div class="eyebrow">MVTec AD &nbsp; / &nbsp; ${t('반복 평가','Regression study')} &nbsp; · &nbsp; v2.5 → v2.6</div>
<h2>${L(benchmarkCopy.title)}</h2><p>${L(benchmarkCopy.lead)}</p></div>
<div class="samples">${studyRows}</div>
<div class="study-end">
<div><h3>${t('다른 카메라에서 시험한 M2 전용 모델','A separate model for upright M2 screws')}</h3><p>${L(benchmarkCopy.limit)}</p></div>
<div class="costs"><table><thead><tr><th scope="col">${t('M2 원본','M2 photos')}</th><th scope="col">v2.6</th><th scope="col">v2.7</th></tr></thead><tbody>${m2Rows}</tbody></table><p>${L(benchmarkCopy.cost)}</p></div></div>
<details class="screen study-notes"><summary>${t('M2 촬영 조건별 한계와 기존 나사 조명 시험','M2 limitations and the earlier lighting test')}</summary>
<p>${L(benchmarkCopy.caveat)}</p><table><thead><tr><th>${t('MVTec 나사 160장','160 MVTec screws')}</th>${versions.map(v=>`<th>${v} ${t('검출 / 오탐','Hits / FP')}</th>`).join('')}</tr></thead><tbody>${lightingRows}</tbody></table>
<p>${t('MVTec 검사에서 초점이 흐린 사진(σ 0.8 px) 160장과 세로 구도 M2 사진 1,000장은 전부 검토로 보냈습니다. 위 M2 결과는 M2 학습 자료로 별도 모델을 훈련한 뒤 얻었습니다.',
'The MVTec pipeline referred all 160 images at σ 0.8 px blur and all 1,000 upright M2 images for review. The M2 comparison above uses models trained separately on M2.')}</p></details>
<div class="credit">${ext('https://www.mvtec.com/research-teaching/datasets/mvtec-ad','MVTec AD')} · © 2019 MVTec Software GmbH · ${ext('https://creativecommons.org/licenses/by-nc-sa/4.0/','CC BY-NC-SA 4.0')}
 · ${ext('https://doi.org/10.17632/2y6mcsyrpy.2','M2 V2')} · Prastio &amp; Indrawan (2026) · ${ext('https://creativecommons.org/licenses/by/4.0/','CC BY 4.0')}
${ext('evidence/vision-relief.json','MVTec JSON','text-link screen')} ${ext('evidence/vision-m2.json','M2 JSON','text-link screen')}</div>
${bot(5,ext(home+'#benchmark','dooosp.github.io/#benchmark')+`<span class="stack mono">Bergmann et al. &nbsp; / &nbsp; CVPR 2019</span>`)}
</div></section>`

const close=`<section class="page dark about" id="about"><div class="wrap">${top('Background &nbsp; / &nbsp; Contact')}
<div class="bio-grid"><div><div class="eyebrow screen">Background</div><h2>${t('경험과 개발 방식','Experience & approach')}</h2>
<div class="cv">${profile.map(([img,h,p])=>`<article><div>${icon(img)}</div><div><h3>${L(h)}</h3><p>${L(p)}</p></div></article>`).join('')}</div>
</div><div class="contact" id="contact"><div class="eyebrow">Contact</div><h2>${name}</h2>
<div class="enter"><span class="signal"></span>${availability}</div><p>${city}</p>
<a class="mail" href="mailto:${email}">${email} ${icon('outbound')}</a>
<div class="contact-bottom"><div>${ext(home,'dooosp.github.io') }${ext(github,'github.com/dooosp') }${ext(linkedin,'linkedin.com/in/taeho-jang')}</div>
<a class="qr" href="${home}"><img src="assets/portfolio-qr.svg" alt="${t('포트폴리오 웹사이트 QR 코드','Portfolio website QR code')}"></a></div>
<div class="side-links screen">${t('기타 프로젝트','Other side projects')} &nbsp; <a id="b2b" href="${github}/b2b-lead-agent">B2B Lead Agent</a> · <a id="malmo" href="${malmo}">MALMO</a></div><div class="pdfs screen"><a href="TaeHo_Portfolio_KO.pdf" download>한국어 PDF ${icon('pdf')}</a><a href="TaeHo_Portfolio_EN.pdf" download>English PDF ${icon('pdf')}</a></div>
</div></div>${bot(7,`<span>CAD Automation &amp; Machine Vision</span>`)}
<div class="end screen"><span>© 2026 Tae Ho Jang</span><a href="#top">${t('처음으로','Back to top')} ${icon('down')}</a></div>
</div></section>`
const title=name+' · CAD Automation & Machine Vision'
const description=t('장태호의 기계공학 포트폴리오. 외부 STEP 17개와 검사 영상 353장으로 설계 변경과 자동 판정의 한계를 검증했습니다.', 'Tae Ho Jang’s engineering portfolio. CAD revision checks on 17 external STEP models, visual inspection on 353 images and a film timing test.')
write(en?'en.html':'index.html',`<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title><meta name="description" content="${description}">
<meta name="theme-color" content="#0d2434"><link rel="icon" type="image/svg+xml" href="favicon.svg">
<link rel="canonical" href="${home}${en?'en.html':''}"><link rel="alternate" hreflang="en" href="${home}en.html">
<link rel="alternate" hreflang="ko" href="${home}"><meta property="og:type" content="website">
<meta property="og:title" content="${title}"><meta property="og:url" content="${home}${en?'en.html':''}">
<meta property="og:description" content="${description}"><meta name="twitter:card" content="summary_large_image">
<meta property="og:image" content="${home}cover.png"><link rel="preload" href="fonts/latin-800.woff2" as="font" crossorigin>
${en?'':'<link rel="preload" href="fonts/kr-500.woff2" as="font" crossorigin>'}
<script>if(new URLSearchParams(location.search).get("lang")==="${en?'ko':'en'}")location.replace("${en?'index.html':'en.html'}"+location.hash)</script>
<link rel="stylesheet" href="portfolio.css"><script defer src="site.js"></script></head>
<body><a class="skip screen" href="#work">${t('프로젝트로 건너뛰기','Skip to projects')}</a>${nav}
<main>${cover}${overview}${project(cases[0],0)}${project(cases[1],1)}${studyPage}${project(cases[2],2)}${close}</main>
<dialog class="screen" aria-labelledby="film-title"><div><h2 id="film-title"></h2><button aria-label="${t('닫기','Close')}" data-close>${icon('x')}</button></div>
<video controls playsinline preload="none"></video></dialog>
</body></html>
`)
}
