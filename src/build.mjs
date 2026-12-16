import {readFileSync as read, writeFileSync as write} from 'node:fs'
import {cases, profile, github, linkedin, email, home, malmo} from './content.mjs'

const load = path=>JSON.parse(read('evidence/'+path,'utf8'))
const revs = load('demo-excerpt.json').revisions
const qa = load('wonhwa-excerpt.json')
const vision = load('bundle-verification.json')
const disp = load('disposition.json')
const [header, line] = read('evidence/inspection_checksheet.csv','utf8').trim().split(/\r?\n/).map(row=>row.split(','))
const cad = Object.fromEntries(header.map((k,i)=>[k,line[i]]))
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
const star=`<svg class="ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1.7l3.1 6.55L22.5 9.4l-5.3 5.12 1.3 7.34L12 18.4l-6.5 3.46 1.3-7.34L1.5 9.4l7.4-1.15Z"/></svg>`
const cadArt=`<div class="model">
<svg viewBox="0 0 1000 800" class="guides" aria-hidden="true"><defs>
<radialGradient id="falloff"><stop offset=".45" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/></radialGradient>
<mask id="fade"><ellipse cx="525" cy="411" rx="530" ry="412" fill="url(#falloff)"/></mask>
</defs>
<g stroke="#70becc" fill="none" stroke-width="1" mask="url(#fade)" opacity=".36">
${Array.from({length:26},(_,i)=>`<path d="M-20 ${i*45-290}l1050 318M-20 ${i*75+38}l1050 -935"/>`).join('')}
</g><g stroke="#71bbbf" stroke-width="1.4" stroke-dasharray="7 8" fill="none" opacity=".68">
<path d="M121 560V254L333 65 879 231V537L667 726V420L121 254M667 420L879 231M333 65V371L879 537"/>
</g></svg>
<img class="model-img" src="mount.webp" width="1900" height="1520" alt="CNC motor mount bracket · FreeCAD STL" fetchpriority="high">
<svg viewBox="0 0 1000 800" class="dims" aria-hidden="true" fill="none" stroke="#82eed4" stroke-width="1.65">
<path d="M109 254H37M109 560H37M57 254v125m0 56v125M50 262l14-16M50 568l14-16"/>
<path d="m113 568-64 57m609 108-64 57M62 613l233 71m76 23 237 71M62 605v16m546 149v16"/>
<path d="M748 500l146-130h75M742 500h12M748 494v12"/>
<ellipse cx="748" cy="500" rx="36" ry="19"/><ellipse cx="615" cy="618" rx="36" ry="19" opacity=".65"/>
<g fill="#93fae1" stroke="none" font-family="Plex,monospace" font-size="28" text-anchor="middle"><text x="57" y="417">68</text><text transform="translate(333 704)rotate(16.9)">120</text><text x="926" y="352">Ø9</text></g>
</svg>
</div>`

for(const lang of ['ko','en']){
const en=lang==='en'
const t=(ko,eng)=>en?eng:ko, L=a=>a[+en], pdf=`TaeHo_Portfolio_${lang.toUpperCase()}.pdf`
const name=t('장태호','Tae Ho Jang')
const brand=`<a class="brand" href="#top">${icon('mark')}${name}<span>${t('Tae Ho Jang','장태호')}</span></a>`
const jump=t('프로젝트','Projects'),about=t('소개','About'),contact=t('연락처','Contact')
const top=(line)=>`<div class="folio print">${brand}<span>${line}</span></div>`
const bot=(i,fn='')=>`<footer class="folio base print"><div>${fn||ext(home,'dooosp.github.io')}</div><span>${n(i)} <i>/</i> 08</span></footer>`
const nav=`<header class="screen"><nav class="wrap" aria-label="${t('주 메뉴','Main menu')}">${brand}
<div class="nav-items"><a href="#work">${jump}</a><a href="#about">${about}</a><a href="#contact">${contact}</a></div>
<a class="switch" href="${t('en.html','index.html')}" lang="${t('en','ko')}" hreflang="${t('en','ko')}">${t('EN','한국어')}</a>
<a class="btn mint get-pdf" href="${pdf}" download>PDF ${icon('pdf')}</a></nav></header>`
const cover=`<section class="cover dark page" id="top"><div class="wrap">
${top('Engineering portfolio &nbsp; / &nbsp; 2026')}
<div class="hero">
<div class="pitch">
<div class="eyebrow"><span class="signal"></span>${t('기계공학 · AI 제품 개발','Mechanical engineering &nbsp; / &nbsp; AI development')}</div>
<h1>AI Builder &amp; <br><em>CAD Automation</em></h1>
<p>${t('AI로 실무 도구와 웹서비스를 만들고, 사용자가 판단의 근거를 직접 확인할 수 있게 합니다. 도면의 공차가 바뀌면 재검사할 항목과 이유를 함께 보여줍니다.', 'I use AI to build tools and web apps that show the evidence behind a decision. When a tolerance changes, my software shows what to inspect again and why.')}</p>
<div class="actions screen"><a class="btn mint" href="#work">${t('프로젝트 살펴보기','Explore projects')} ${icon('down')}</a>
<button class="btn outline" data-movie="CAD">${icon('play')} ${t('30초 시연','30s demo')}</button></div>
</div>
<div class="hero-art">
<div class="art-frame">${cadArt}<img src="plan.webp" alt="${t('모터 브래킷 평면도','Top view of motor bracket')}" class="alt-view" hidden>
<img src="assets/motor-mount.svg" alt="${t('모터 브래킷 4면도','Four-view motor bracket drawing')}" class="alt-view" hidden></div>
<div class="view-nav screen" role="group" aria-label="${t('브래킷 보기','Bracket view')}">${[t('입체도','3D'),t('평면도','Top view'),t('도면','Drawing')].map((v,i)=>`<button aria-pressed="${!i}" data-view="${i}">${v}</button>`).join('')}</div>
<div class="art-id print mono">CNC MOTOR MOUNT &nbsp; / &nbsp; REV A &nbsp; / &nbsp; mm</div></div>
</div>
<nav class="ribbon" aria-label="${jump}">${cases.map((p,i)=>`<a href="#${p.key}"><small class="mono">${n(i+1)}</small><span>${p.short}</span>${icon('outbound')}</a>`).join('')}</nav>
${bot(1,ext(home,'dooosp.github.io')+ext(github,'github.com/dooosp')+ext(linkedin,'linkedin.com/in/taeho-jang'))}
</div></section>`

const availability=t('2027년 1월 정규직 합류 가능','Available full-time from January 2027')
const city=t('서울 · 경기 · 인천','Seoul · Gyeonggi · Incheon')
const bentoMedia=[
  `<div class="thumb thumb-cad"><img src="plan.webp" alt=""><div class="chip">${star} 7 &nbsp; GitHub</div></div>`,
  `<div class="thumb thumb-vision"><img src="inspection.webp" alt=""></div>`,
  `<div class="thumb thumb-video"><img src="late.webp" alt=""><span class="mono">+0.25 s</span></div>`,
  `<div class="thumb thumb-malmo"><img src="assets/malmo-${lang}.webp" alt=""></div>`,
  `<div class="thumb thumb-b2b">${revs.map(r=>`<div><span class="mono">${r.id}</span><b>${r.fit.result}</b></div>`).join('')}</div>`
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

const code=(entries)=>`<div class="json mono">${entries.map(([k,v])=>`<div><span>"${k}"</span><i>: </i><b>${typeof v==='string'?'&quot;'+v+'&quot;':v}</b></div>`).join('')}</div>`
const cap=(a,b)=>`<div class="cap"><span>${a}</span><span>${b}</span></div>`
const badge=(s)=>`<span class="badge">${s}</span>`
const wins=(a,b)=>`<div class="win"><strong>${a}</strong><span>${b}</span></div>`
const csv=`<div class="sheet-box">
${cap('inspection_checksheet.csv',badge(t('재검사 1건','1 item')))}
<div class="sheet-row">
<div class="sheet-key">${icon('target')}<div><b>${t('구멍 지름','Hole diameter')} · Ø${cad.nominal_value} mm</b><span>${cad.characteristic_id}</span></div></div>
<div><small>${t('하한','Lower')}</small><b>${cad.lower_limit} mm</b></div>
<div><small>${t('상한','Upper')}</small><b>${cad.upper_limit} mm</b></div>
<div><small>${t('측정 방식','Method')}</small><b>${cad.required_method}</b></div></div>
</div>`
const fileLink = (p)=>p.file?ext(p.file,L(p.fileLabel),'text-link'):''
const source = p=>ext(p.url,p.key==='malmo'?t('말모 열기','Try MALMO'):p.key==='wonhwa'?t('영상 비교','Compare clips'):t('코드 보기','Source code'),'text-link')
const compareButton=(type,index,label,active=0)=>`<button type="button" data-${type}="${index}" aria-pressed="${index===active}">${label}</button>`
const won=qa['report.json'], normal=won.normal.contacts.tile_B.first,late=won.fault.contacts.tile_B.first
const cellLabels=[[t('22.9 kV 확인','22.9 kV'),t('다른 요건 검토','Check other specs')],[t('최신 자료 없음','No current source'),t('최신 도면 요청','Request drawing')],[t('33 kV 확인','33 kV'),t('다른 후보 검토','Change candidate')]]
const shot=(r,i)=>`<div class="shot" data-record="${i}" ${i===1?'':'hidden'}>
${cap('demo.json &nbsp; / &nbsp; '+r.id+' &nbsp; / &nbsp; fit',t('필드 발췌','Selected fields'))}
${code([['result',r.fit.result],['code',r.fit.reasons[0].code],['state',r.fit.requirementResults[0].state]])}
<span class="mobile-next">${t('다음 조치','Next step')} &nbsp;→&nbsp; ${cellLabels[i][1]}</span>
</div>`
const figures={
cad:`<div class="visual drawing-plate">
${cap('CNC MOTOR MOUNT &nbsp; / &nbsp; 4 VIEWS',`<span class="star">${star} GitHub &nbsp;7 <i>·</i> 2026.12.16</span>`)}
<div class="printsheet"><img src="assets/motor-mount.svg" alt="${t('모터 브래킷의 평면도, 등각도, 정면도, 우측면도','Motor mount in top, isometric, front and right views')}"></div>
<div class="label-delta">${t('별도 시험 부품','Separate test fixture')} &nbsp;/&nbsp; FIXTURE-BRACKET &nbsp;·&nbsp; REV B</div>
${csv}<div class="empty-csv" hidden>${cap('unchanged.json','0')}<span class="mono">no_material_change</span><strong>${t('재검사 항목 없음','No reinspection required')}</strong></div>
</div>`,
vision:`<div class="visual vision-plate">
${cap(t('검사 화면 &nbsp;/&nbsp; 합성 이미지','WORKBENCH &nbsp;/&nbsp; SYNTHETIC'),badge('MVS-DEMO-001 &nbsp;·&nbsp; rev-A'))}
<div class="vision-screen"><img src="assets/workbench-${lang}.webp" alt="${t('실행 화면에서 원본과 오른쪽 구멍 위에 선이 있는 검사 이미지를 비교한 결과','Workbench showing reference and inspection images, with a mark above the right hole')}"></div>
<div class="vision-pair" hidden>${['reference','inspection','mask'].map((key,i)=>`<div><img src="assets/${key}.png" alt="${key}"><span>${L([['기준','검사','차이 마스크'],['Reference','Inspection','Mask']])[i]}</span></div>`).join('')}</div>
<div class="vision-record">
<div class="record-dock">${cap('disposition.json',t('판정 발췌','Excerpt'))}
${code([['part_id',disp.part_identity.part_id],['cad_revision',disp.part_identity.cad_revision],['decision',disp.decision]])}</div>
<div class="zip-result">${icon('archive')}<strong>${vision.artifact_count} / ${vision.artifact_count}</strong><span>${t('파일 해시 일치','File hashes verified')}</span><small class="mono">SHA-256</small></div></div>
</div>`,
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
malmo:`<div class="visual app-plate">
${cap('taeho-malmo.netlify.app',badge('● &nbsp; LIVE'))}
<div class="desktop"><div class="chrome"><i></i><i></i><i></i></div><img src="assets/malmo-${lang}.webp" alt="${t('배포된 말모 홈 화면','Live MALMO home page')}"></div>
<div class="mobile"><img src="assets/hint.webp" alt="${t('영어 도움을 본 1급 문제의 자력 정답 수 0/6','Level 1 answer with a hint, 0/6 unaided')}" data-hint-img></div>
<div class="course">${wins('42',t('핵심 단원','Core units'))}${wins('TOPIK 1–6',t('한국어 급수','Levels covered'))}<div class="stack-label">Next.js</div></div>
<div class="hint-legend">${icon('bulb')}<span data-hint-text>${t('힌트를 본 정답 · 자력 0/6','With hint · 0/6 unaided')}</span></div>
</div>`,
b2b:`<div class="visual b2b-plate">
${cap('SYNTHETIC DC ALPHA',badge(t('고정 후보 &nbsp; 24 kV','CANDIDATE &nbsp; 24 kV')))}
<table><thead><tr>${[t('개정','Rev.'),t('수전전압 근거','Voltage source'),t('판정','Result'),t('다음 조치','Next action')].map(k=>'<th>'+k+'</th>').join('')}</tr></thead>
<tbody>${revs.map((r,i)=>`<tr class="state-${i}" data-row="${i}" ${i===1?'aria-current="true"':''}><th scope="row">${r.id}</th><td>${cellLabels[i][0]}</td><td><b>${r.fit.result}</b></td><td>${cellLabels[i][1]}</td></tr>`).join('')}</tbody></table>
<div class="decision" aria-live="polite">${revs.map(shot).join('')}</div>
</div>`
}
const figureControls={
  cad:[t('공차 선택','Tolerance'),['±0.20 mm','±0.10 mm'],1],
  vision:[t('증빙 보기','View'),[t('검사 화면','Workbench'),t('이미지와 마스크','Images & mask')]],
  wonhwa:[t('73프레임','Frame 73'),[t('나란히 보기','Side by side'),t('밀어서 비교','Slider')]],
  malmo:[t('같은 정답','Same answer'),[t('힌트 사용','With hint'),t('혼자 풀기','No hint')]],
  b2b:[t('문서 선택','Revision'),['R1 · 22.9 kV',t('R2 · 누락','R2 · Missing'),'R3 · 33 kV'],1]
}
function interactive(p){
 const [label,options,defaultIndex=0]=figureControls[p.key]
 const demo = p.key!=='malmo'?'':`<details class="practice screen"><summary>${t('한국어 한 문장 써 보기','Try writing a sentence')} ${icon('plus')}</summary>
 <form><label for="practice">${t('오늘 한 일을 한 문장으로 적어 보세요.','Write one sentence in Korean about your day.')}</label>
 <input id="practice" type="text" maxlength="180" placeholder="오늘은 …" autocomplete="off">
 <button class="btn" type="button" data-tip>${t('예문 보기','Show example')}</button>
 <button class="btn" type="submit">${t('작성 마치기','Finish')}</button>
 <p class="example" hidden>오늘은 도서관에 갔어요.</p><output aria-live="polite"></output>
 <small>${t('체험용 문장입니다. 입력은 저장하거나 전송하지 않습니다.','Practice only. Your sentence stays on this page and is never saved.')}</small></form></details>`
 return `<div class="screen controls" role="group" aria-label="${label}"><b>${label}</b><div>${options.map((s,i)=>compareButton('option',i,s,defaultIndex)).join('')}</div></div>${demo}`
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
 ${bot(i+3,ext(p.url,linkText)+`<span class="stack mono">${p.stack}</span>`)}
 </div></section>`
}


const close=`<section class="page dark about" id="about"><div class="wrap">${top('Background &nbsp; / &nbsp; Contact')}
<div class="bio-grid"><div><div class="eyebrow screen">Background</div><h2>${t('경험과 개발 방식','Experience & approach')}</h2>
<div class="cv">${profile.map(([img,h,p])=>`<article><div>${icon(img)}</div><div><h3>${L(h)}</h3><p>${L(p)}</p></div></article>`).join('')}</div>
</div><div class="contact" id="contact"><div class="eyebrow">Contact</div><h2>${name}</h2>
<div class="enter"><span class="signal"></span>${availability}</div><p>${city}</p>
<a class="mail" href="mailto:${email}">${email} ${icon('outbound')}</a>
<div class="contact-bottom"><div>${ext(home,'dooosp.github.io') }${ext(github,'github.com/dooosp') }${ext(linkedin,'linkedin.com/in/taeho-jang')}</div>
<a class="qr" href="${home}"><img src="assets/portfolio-qr.svg" alt="${t('포트폴리오 웹사이트 QR 코드','Portfolio website QR code')}"></a></div>
<div class="pdfs screen"><a href="TaeHo_Portfolio_KO.pdf" download>한국어 PDF ${icon('pdf')}</a><a href="TaeHo_Portfolio_EN.pdf" download>English PDF ${icon('pdf')}</a></div>
</div></div>${bot(8,`<span>AI Builder &amp; CAD Automation</span>`)}
<div class="end screen"><span>© 2026 Tae Ho Jang</span><a href="#top">${t('처음으로','Back to top')} ${icon('down')}</a></div>
</div></section>`
const title=name+' · AI Builder & CAD Automation'
const description=t('장태호의 기술 포트폴리오. 설계 변경과 재검사, 이미지 검사, 영상 품질 관리, 한국어 학습, 기술영업 사례를 직접 확인하세요.', 'Tae Ho Jang’s engineering portfolio. Explore CAD revision checks, inspection evidence, video QA, a live Korean learning app and technical sales tools.')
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
<main>${cover}${overview}${cases.map(project).join('\n')}${close}</main>
<dialog class="screen" aria-labelledby="film-title"><div><h2 id="film-title"></h2><button aria-label="${t('닫기','Close')}" data-close>${icon('x')}</button></div>
<video controls playsinline preload="none"></video></dialog>
</body></html>
`)
}
