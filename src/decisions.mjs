// Portfolio case studies. Values from the test fixtures stay tied to their source.
export function decisionPages({t, top, bot, ext, github, home, publicSection, icon, load, pipeline}) {
  const contact = load('wonhwa-excerpt.json')['report.json']
  const frame = run => contact[run].contacts.tile_B.first
  const delta = frame('fault') - frame('normal')
  const [rate,unit] = contact.normal.media.fps.split('/').map(Number)
  const seconds = delta*unit/rate
  const v = load('vision-relief.json').categories.find(c=>c.name==='screw').locations.thread_all.counts
  const demo = load('demo-excerpt.json')
  const agent = github+'/b2b-lead-agent'
  const walkthrough = agent+'/blob/master/docs/portfolio/b2b-portfolio-v1-agent-simulation.md'
  const notes = [
    {
      key:'wonhwa', project:'WONHWA', kind:t('대조 실험','Controlled comparison'),
      title:t('기와 한 장만 늦추면 감지할까?', 'Can I isolate one late tile?'),
      ai:t('프레임 검사 코드 작성','Frame-checking code'),
      rule:t('받침에 처음 닿는 순간을 기준으로 정했습니다.', 'I measured first contact with the base.'),
      short:t('오른쪽만 6프레임 지연, 왼쪽은 동일','Only the right tile landed 6 frames later.'),
      before:[t('원본','Original'),t(frame('normal')+'프레임','Frame '+frame('normal'))],
      after:[t('지연본','Test copy'),t(frame('fault')+'프레임','Frame '+frame('fault'))],
      problem:t('영상이 끝까지 재생돼도 동작이 제때 일어났는지는 알 수 없습니다. 공모전 영상을 만들면서 한 장면의 타이밍을 따로 검사했습니다.', 'A video can play to the end with a timing error. While working on a film competition entry, I built a check for one specific motion.'),
      decision:t('왼쪽 기와는 그대로 두고 복사본의 오른쪽 기와만 늦췄습니다. 각 기와가 받침에 처음 닿은 프레임을 원본과 비교했습니다.', 'I kept the left tile unchanged and delayed only the right tile in a copy. I compared the first frame of contact for each tile.'),
      work:t('AI와 함께 접촉 시점과 오류 유형을 기록하는 코드를 작성했습니다.', 'AI helped me write the code that logs contact frames and flags timing errors.'),
      check:t('초당 '+rate+'프레임에서 '+delta+'프레임은 '+seconds+'초입니다. 왼쪽은 두 번 모두 49프레임에 닿았고, 검사기는 오른쪽만 시간 오류로 표시했습니다.', 'At '+rate+' fps, '+delta+' frames equal '+seconds+' seconds. The left tile landed on frame 49 in both runs. Only the right tile triggered a timing error.'),
      limit:t('의도적으로 지연시킨 한 장면으로 검사 규칙을 확인했습니다.', 'This controlled test covers one deliberately altered scene.'),
      refs:[[home+'evidence/wonhwa-excerpt.json',t('검사 기록','QA record')],[home+'WONHWA_15s.mp4',t('15초 재구성','15s reconstruction')]]
    },
    {
      key:'malmo', project:t('말모 · MALMO','MALMO'), kind:t('저장 동작 재현','Save-flow test'),
      title:t('번역을 보고 맞힌 답, 다시 연습할 수 있을까?', 'Can learners revisit answers they needed help with?'),
      ai:t('저장과 복구 테스트 작성','Save and restore tests'),
      rule:t('번역을 본 정답을 구분하고 저장 후 복습 버튼을 확인했습니다.', 'I distinguished assisted answers and checked for a review button after saving.'),
      short:t('6.5초 지연에서 실패 재현 후 두 검사 통과','Both checks passed with a 6.5 s delay.'),
      before:[t('지연 조건에서 수정 전','Before, with delay'),t('2건 실패','2 failures')],
      after:[t('같은 지연에서 수정 후','After, same delay'),t('2건 통과','2 passes')],
      problem:t('같은 ‘3시’라는 정답도 번역을 보고 골랐다면 나중에 혼자 다시 풀어 볼 가치가 있습니다. 그런데 복습 수첩 저장과 로그인 직후의 검사 두 건이 간헐적으로 실패했습니다. 개발 환경에서 응답을 6.5초 늦춰 두 문제를 재현했습니다.', 'A learner who chose 3:00 after reading the translation may want to try again unaided. When I tested the review notebook, two checks sometimes failed after sign-in and saving. I reproduced both failures locally by delaying responses by 6.5 seconds.'),
      decision:t('한국어교원으로서 번역을 본 정답은 혼자 푼 기록과 구분했습니다. 테스트에서는 계정별 안내와 저장 완료 문구가 뜬 뒤 다음 화면과 복습 버튼을 확인하도록 했습니다.', 'As a Korean teacher, I track assisted and independent answers separately. In the tests, I waited for the account prompt and save confirmation before checking the next screen and review button.'),
      work:t('AI와 함께 검사 순서를 고치고 두 단계의 대기 한도만 5초에서 15초로 늘렸습니다. 앱 코드와 확인 항목은 유지했습니다.', 'AI helped reorder the checks and extend just two timeouts from 5 to 15 seconds. I kept the application code and assertions intact.'),
      check:t('같은 지연에서 두 검사가 통과했습니다. 별도로 6개 시나리오를 새 환경에서 세 번씩 실행해 재시도 없이 18회 통과했습니다.', 'Both checks passed with the same delay. In a separate run, all six scenarios passed three times on fresh fixtures without retries.'),
      limit:t('개발 환경의 테스트 개선입니다. 실제 저장 속도나 학습 효과는 측정하지 않았습니다.', 'This improved test reliability. It did not measure save speed or learning outcomes.'),
      refs:[], example:t('정답과 도움 여부 체험','Try the scoring example')
    },
    {
      key:'cad', project:'FreeCAD', kind:t('계산식 수정','Calculation fix'),
      title:t('공구가 90 mm라면 구멍도 90 mm일까?', 'Does a 90 mm tool cut a 90 mm hole?'),
      ai:t('형상 계산과 회귀 테스트','Geometry code and tests'),
      rule:t('소재 안에서 좁은 구멍이 이어지는 길이만 쟀습니다.', 'I measured only the narrow bore inside the solid.'),
      short:t('공구 길이 90 mm → 장착홀 깊이 70 mm','90 mm tool → 70 mm mounting bore'),
      before:[t('수정 전 · 공구 전체','Before · entire tool'),'90 mm'],
      after:[t('수정 후 · 좁은 구간','After · narrow bore'),'70 mm'],
      problem:t('기존 계산은 공구가 부품 밖으로 나간 구간까지 더했습니다. 두께 80 mm인 부품의 구멍이 90 mm로 표시됐습니다.', 'The calculation included the portion of the tool outside the part. It reported a 90 mm hole in an 80 mm body.'),
      decision:t('공구와 소재가 겹치는 구간만 구하고, 입구가 더 넓게 파인 구간을 한 번만 뺐습니다. 입구를 넓히지 않은 배수구도 비교했습니다.', 'I intersected the tool with the solid, then subtracted the wider recess once. I used the drain without a recess as a control.'),
      work:t('AI와 함께 형상 계산과 입구 단차 유무를 비교하는 테스트를 작성했습니다.', 'AI helped me implement the geometry calculation and test holes with and without a recess.'),
      check:t('장착홀 네 곳은 70 mm, 배수구는 80 mm였습니다. 깊이 제한을 75 mm로 둔 테스트에서 배수구만 이 제한을 넘었습니다.', 'All four mounting bores measured 70 mm. The drain measured 80 mm. Only the drain exceeded the 75 mm depth limit in the test.'),
      limit:t('배수구 가장자리 여유는 5 mm로 별도 기준인 10 mm에 미달합니다. 가공 승인 상태는 보류했습니다.', 'The drain has only 5 mm of edge clearance against a separate 10 mm rule. The design still needs review.'),
      refs:[[github+'/freecad-automation/pull/222',t('계산식 변경','Change record')],[home+'evidence/dfm.log',t('계산 로그','DFM log')]]
    },
    {
      key:'vision', project:'Vision Studio', kind:t('동일 사진 재평가','Paired evaluation'),
      title:t('흠집을 찾고도 엉뚱한 곳을 가리킨다면?', 'Did the alert point to the defect?'),
      ai:t('이미지 비교와 검증 코드','Image checks and tests'),
      rule:t('결함 검출과 경보 위치 일치를 따로 셌습니다.', 'I scored detection and location separately.'),
      short:t('위치 일치 '+v.old_located+'건 → '+v.located+'건 / '+v.defects+'건','Correct locations rose from '+v.old_located+' to '+v.located+' of '+v.defects+'.'),
      before:['v2.5 · '+t('위치 일치','on target'),v.old_located+' / '+v.defects],
      after:['v2.6 · '+t('위치 일치','on target'),v.located+' / '+v.defects],
      problem:t('이전 버전은 나사산 결함 46건 중 38건에 경보를 냈지만, 표시한 점이 손상 범위 안에 든 경우는 29건뿐이었습니다.', 'The earlier detector flagged 38 of 46 thread defects, but its marker landed inside the damaged area in only 29 cases.'),
      decision:t('경보마다 한 점만 채점했습니다. 나사산의 밝은 능선과 어두운 골을 나누고 이웃한 나사산과 비교해 위치를 골랐습니다.', 'I scored a single point per alert. I compared bright ridges and dark grooves against neighboring turns to choose the point.'),
      work:t('AI와 함께 이미지 비교 코드를 작성하고, 같은 사진에서 놓친 결함과 잘못 찍은 위치를 따로 집계했습니다.', 'AI helped write the comparison code. I checked missed defects and misplaced markers separately on the same images.'),
      check:t('43건을 검출했고 이 중 38건은 위치까지 맞았습니다. 놓친 결함은 8건에서 3건으로 줄었습니다. 기존 위치 오류 6건을 고쳤고, 새로 검출한 5건 중 3건은 위치도 맞았습니다.', 'The revision detected 43 defects and located 38. Missed defects fell from eight to three. Six earlier markers were corrected and three of five new detections were on target.'),
      limit:t('같은 MVTec AD 사진에서 규칙을 조정하고 재평가했습니다. 새 현장 사진의 성능은 별도 검증이 필요합니다.', 'I tuned and retested on the same MVTec AD images. Performance on fresh production images remains unverified.'),
      refs:[[github+'/manufacturing-vision-studio/pull/18',t('수정 기록','Change record')],[home+'evidence/vision-relief.json',t('비교 데이터','Paired results')]]
    },
    {
      key:'b2b', project:'B2B Lead Agent', kind:t('모의 검토 7건','Seven synthetic cases'),
      title:t('사양이 맞는데 왜 검토를 보류할까?', 'When should a matching value still trigger a hold?'),
      ai:t('모의 검토와 판정 비교','Simulated reviews and tests'),
      rule:t('수치, 문서 근거, 검토 기한을 각각 확인했습니다.', 'I checked values, supporting documents and the review window separately.'),
      short:t('문서 기준과 일치한 판단 2건 → 7건 / 7건', '2 vs. 7 matches in 7 synthetic cases'),
      before:[t('값만 비교','Values only'),'2 / 7'],
      after:[t('근거와 기한 확인','Full check'),'7 / 7'],
      problem:t('이전 문서에 남은 22.9 kV는 24 kV 후보와 비교하면 조건을 충족합니다. 하지만 지금도 같은 전압이 필요한지는 최신 문서로 확인해야 합니다.', 'A 24 kV candidate covers an old 22.9 kV requirement. Without a current document, the requirement itself is uncertain.'),
      decision:t('조건이 맞지 않는 후보는 제외하고, 문서가 불충분하거나 기한이 지난 경우에는 판단을 보류하도록 구분했습니다.', 'I excluded confirmed mismatches and held cases with incomplete evidence or a closed review window.'),
      work:t('Codex로 개정본 세 건을 검토하고, 검토 주체가 AI로 표시되는지 확인했습니다. 이어서 일곱 가지 상황에서 두 규칙의 판정을 비교했습니다.', 'I used Codex to review three revisions, verified that the export identified AI authorship, and compared two rules on seven cases.'),
      check:t('숫자와 기능명만 보는 규칙은 다섯 건을 잘못 진행시켰습니다. 기존 도구는 이 다섯 건을 모두 보류했습니다.', 'The value-only rule advanced five cases incorrectly. The existing tool put all five on hold.'),
      limit:t('기존 합성 사례에서 판단 기준을 다시 확인한 결과입니다.', 'This is a regression check on existing synthetic cases.'),
      refs:[[walkthrough,t('검토 기록','Walkthrough')],[walkthrough.replace('.md','.json'),t('AI 작성 원본','Original AI record')],[home+'evidence/b2b-checks.json',t('비교 결과','Comparison')]]
    }
  ]
  const order=['wonhwa','malmo','b2b','cad','vision']
  notes.sort((a,b)=>order.indexOf(a.key)-order.indexOf(b.key))
  const title=t('AI와 작업하며 제가 내린 판단','Decisions I made while building with AI')
  const row=(label,text)=>`<div><dt>${label}</dt><dd>${text}</dd></div>`
  const pair=([label,value])=>`<div><span>${label}</span><strong>${value}</strong></div>`
  const notesPage=`<section class="page decisions" id="decisions"><div class="wrap">
  ${top('Decision log &nbsp; / &nbsp; 05')}
  <div class="decision-title"><div><div class="eyebrow screen">Decision log</div><h2>${title}</h2></div>
  <p class="screen">${t('프로젝트를 펼치면 처음 발견한 문제와 수정 결과, 검증 범위를 볼 수 있습니다.', 'Open a project to see the initial problem, the change I made and the limits of the test.')}</p></div>
  <div class="screen decision-list">${notes.map(d=>`<details class="entry" id="trace-${d.key}">
    <summary><span class="entry-brand">${d.project}</span><strong>${d.title}</strong><span class="entry-kind">${d.kind}</span>${icon('plus')}</summary>
    <div class="entry-body">
      <div><p class="entry-problem">${d.problem}</p>
      <dl>${row(t('내 판단','My decision'),d.decision)}${row(t('AI 활용','AI support'),d.work)}</dl></div>
      <div class="entry-chart"><div class="entry-pair">${pair(d.before)}${icon('arrow')}${pair(d.after)}</div>
      <p>${d.check}</p><p class="entry-limit">${d.limit}</p></div>
    </div>
    <div class="entry-links"><a href="#${d.key}">${d.example||t('프로젝트 보기','View project')} ${icon('down')}</a>${d.refs.map(([uri,s])=>ext(uri,s)).join('')}</div>
  </details>`).join('')}</div>
  <div class="print decision-matrix"><div class="matrix-row matrix-head"><span>${t('프로젝트','Project')}</span><span>${t('AI가 도운 일','AI contribution')}</span><span>${t('내가 정한 기준','My decision')}</span><span>${t('확인한 결과','What I verified')}</span></div>
  ${notes.map(d=>`<div class="matrix-row">${ext(publicSection('trace-'+d.key),d.project)}<span>${d.ai}</span><span>${d.rule}</span><strong>${d.short}</strong></div>`).join('')}</div>
  <p class="print matrix-caption">${t('프로젝트명을 누르면 웹에서 실험 조건과 한계를 볼 수 있습니다. 영상은 의도적으로 바꾼 장면이며, 말모의 수치는 개발 테스트 결과입니다.', 'Open any project name for methods and limits. The video delay was intentional. MALMO counts refer to software tests.')}</p>
  ${bot(3,ext(publicSection('decisions'),'dooosp.github.io/#decisions'))}</div></section>`
  const outcomes={
    FIT:[t('조건 충족','Meets condition'),t('이 조건을 충족합니다. 나머지 필수 사양을 확인합니다.', 'The voltage condition is met. Check the remaining specifications.')],
    INSUFFICIENT_EVIDENCE:[t('판단 보류','Needs evidence'),t('이전 값을 그대로 쓰지 않고 승인된 최신 단선결선도를 요청합니다.', 'Request the latest approved diagram before carrying the earlier value forward.')],
    NOT_FIT:[t('조건 미충족','Does not meet'),t('요구 값이 후보 사양을 넘었습니다. 이 조건을 충족하는 다른 후보를 검토합니다.', 'The new requirement exceeds the candidate rating. Review another candidate.')]
  }
  const revisionRows=demo.revisions.map(r=>{
    const outcome=r.fit.result
    const [state,reason]=outcomes[outcome]
    const value=outcome==='INSUFFICIENT_EVIDENCE'?t('최신 근거 없음','No current source'):r.requirement.value.value+' kV'
    return {id:r.id,outcome,value,state,reason}
  })
  const b2b=`<section class="page project" id="b2b"><div class="wrap">
  ${top('03 &nbsp;/&nbsp; B2B Lead Agent')}
  <div class="case-grid"><div class="story"><div class="project-name"><span class="mono">03</span><h2>B2B Lead Agent</h2></div>
  <h3>${t('요구 사항이 바뀌면<br>이전 판단도 유효할까요?', 'Does an earlier decision<br>still hold?')}</h3>
  <p class="problem">${t('가상 데이터센터의 요구 사항이 바뀔 때마다 같은 24 kV 후보를 다시 확인해야 했습니다. 문서 근거와 요구 전압을 확인해 다음 행동을 제안하는 규칙을 만들었습니다.', 'Each revision of a fictional data center project required another check of the same 24 kV candidate. I built rules that compare the documented requirement with the rating and suggest a next step.')}</p>
  ${pipeline({flow:[['요구 사항','근거 확인','조건 비교','다음 행동'],['Requirement','Source','Compare','Next step']],icons:['sheet','focus','caliper','fork']})}
  <dl class="roles">${row(t('직접 설계','My role'),t('근거가 부족할 때는 판단을 보류하고, 불일치가 확인될 때만 후보를 제외하도록 했습니다.', 'I deferred the decision when evidence was missing and excluded a candidate only after confirming a mismatch.'))}
  ${row(t('AI 활용','AI support'),t('Codex가 검토자 역할로 근거를 확인하고, 내보낸 판단 기록에 AI 작성 표시가 있는지 검사했습니다.', 'Codex acted as a reviewer and checked that the exported record identified AI authorship.'))}</dl>
  <div class="validation"><h4>${icon('check')}${t('검증 범위','Scope')}</h4><p>${t('수전 전압 한 가지를 비교한 가상 사례입니다. 최종 제품 선정에는 다른 필수 조건도 확인해야 합니다.', 'This synthetic example covers a single voltage condition. Final selection requires checking the other specifications.')}</p></div>
  <div class="sources screen">${ext(t("labs/voltage.html","labs/voltage-en.html"),t("30건 검토","Review 30 cases"),"text-link")}<a class="text-link" href="#audit">${t('모의 사례 7건 비교','Compare seven cases')} ${icon('down')}</a>${ext(agent,t('코드 보기','Source code'),'text-link')}${ext('evidence/demo-excerpt.json',t('판정 기록','Decision data'),'text-link')}<a class="text-link" href="#trace-b2b">${t('판단 기록','Decision log')} ${icon('outbound')}</a></div>
  </div><div class="illustration"><div class="review-panel"><div class="review-label mono"><span>${t('가상 프로젝트','Synthetic case')}</span><span>DC ALPHA</span></div>
  <div class="review-inside"><div class="review-spec"><span>${t('동일 후보 사양','Fixed candidate rating')}</span><strong>${demo.candidate.voltage} kV</strong></div>
  <div class="review-head"><span>${t('개정','Rev.')}</span><span>${t('요구 근거','Evidence')}</span><span>${t('판단','Decision')}</span></div>
  ${revisionRows.map((r,i)=>`<button type="button" class="review-line" data-revision="${r.id}" aria-pressed="${i===1}" aria-controls="next-action"><b>${r.id}</b><span>${r.value}</span><strong>${r.state}</strong></button>`).join('')}
  <div id="next-action" aria-live="polite">${revisionRows.map((r,i)=>`<div class="action-detail"${i===1?'':' hidden'}><b>${r.id} &nbsp; / &nbsp; ${t('다음 행동','Next step')}</b><p>${r.reason}</p></div>`).join('')}</div>
  </div></div><p class="screen review-caption">${t('R1, R2, R3을 눌러 다음 행동을 비교해 보세요.', 'Select a revision to inspect the next action.')}</p></div></div>
  ${bot(6,ext(agent,'github.com/dooosp/b2b-lead-agent')+ext(walkthrough,t('AI 모의 검토 기록','AI walkthrough')))} </div></section>`
  return {notesPage,b2b}
}
