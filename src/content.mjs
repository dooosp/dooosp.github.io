// Public portfolio copy. Each entry pairs Korean and English.
export const home = 'https://dooosp.github.io/'
export const github = 'https://github.com/dooosp'
export const linkedin = 'https://www.linkedin.com/in/taeho-jang/'
export const email = 'jangho1383@gmail.com'
export const malmo = 'https://taeho-malmo.netlify.app/'

export const cases = [
  {
    key: 'cad', title: 'FreeCAD Automation', short: 'FreeCAD',
    tag: ['설계 자동화', 'CAD automation'],
    stack: 'FreeCAD  /  Python  /  Node.js',
    heading: ['설계가 바뀌면 무엇을<br>다시 측정해야 할까?','What changes after<br>a design revision?'],
    intro: ['기어 하우징의 입력 시트 공차를 좁히고 축간거리를 60 mm에서 62 mm로 늘렸습니다. 설계 버전을 비교해 측정할 치수와 치구 검토 항목을 나눴습니다.', 'I tightened the input seat tolerance and moved the output shaft by 2 mm. I compared the two revisions to separate measurement tasks from a fixture review.'],
    flow: [['STEP 생성','단면 확인','변경 분석','검사표'],['STEP model','Section A-A','Compare','Checklist']],
    icons: ['cube','caliper','target','sheet'],
    own: ['치수 재검사와 치구 기준 검토를 구분했습니다.', 'I separated setup reviews from remeasurement.'],
    ai: ['형상과 치수를 연결하는 코드와 테스트를 짰습니다.', 'Geometry bindings and regression tests.'],
    proof: ['STEP을 다시 읽어 37개 면을 확인했습니다. 공차만 바꾸고 Rev A를 유지한 입력은 차단됐습니다. 드레인홀은 가장자리 여유가 5 mm로 검사 기준 10 mm에 못 미칩니다.', 'STEP reimport found 37 faces. The tool blocked a tolerance edit that kept Rev A. Drain clearance is 5 mm against a 10 mm rule and needs review.'],
    mini: ['기어 하우징 4개 특성 중 재검사 2건, 검토 1건, 생략 1건', 'Four features. Two rechecks, one review, one unchanged.'],
    url: github+'/freecad-automation', file:'evidence/inspection_checksheet.csv', fileLabel:['검사표 CSV','Checklist CSV'], movie:'CAD'
  },
  {
    key:'vision', title:'Manufacturing Vision Studio', short:'Vision Studio',
    tag:['이미지 검사','Visual inspection'],
    stack:'Python  /  NumPy  /  SHA-256',
    heading:['입력 시트의 흠집을<br>설계 변경 이력과 연결','Tracing a scratch to<br>the revised seat'],
    intro:['Rev B의 3D 모델에서 기준 이미지와 입력 시트에 흠집을 넣은 비교본을 렌더링했습니다. 두 이미지의 차이를 CAD에서 구한 시트 영역과 대조했습니다.', 'I rendered the Rev B housing twice, adding a synthetic scratch to the input seat in one copy. I mapped the difference mask to a region taken from the CAD model.'],
    flow:[['Rev B 모델','이미지 비교','영역 매핑','증빙 ZIP'],['Rev B model','Compare','Map region','ZIP archive']],
    icons:['cube','image','focus','archive'],
    own:['시트 좌표와 재검사 항목의 ID를 연결했습니다.', 'I linked the seat region to its inspection ID.'],
    ai:['이미지 비교와 증빙 파일 검증 코드를 작성했습니다.', 'Image comparison and file integrity checks.'],
    proof:['기준 이미지끼리는 0픽셀, 합성 흠집을 넣은 경우 542픽셀이 달랐습니다. 파일 7개의 해시를 확인했습니다. 실제 치수와 현장 검출률은 측정하지 않았습니다.', 'The control had zero changed pixels. The synthetic scratch produced 542, all in the seat region. I verified seven files. Production detection rates remain untested.'],
    mini:['Rev B의 입력 시트에서 합성 흠집 542픽셀 검출', 'Mapped 542 changed pixels to the Rev B input seat.'],
    url:github+'/manufacturing-vision-studio',file:'evidence/gear/vision-review.zip',fileLabel:['증빙 ZIP','Review ZIP']
  },
  {
    key:'wonhwa',title:'WONHWA STUDIO',short:'WONHWA',
    tag:['영상 품질 검사','Video QA'],stack:'Blender  /  Python  /  FFmpeg',
    heading:['기와가 0.25초 늦게<br>내려앉은 순간을 찾다', 'Catching a landing<br>0.25 seconds late'],
    intro:['영상 공모전 준비 중 짧은 동작의 타이밍을 눈으로 비교하기 어려웠습니다. 3D 장면에서 기와가 받침에 처음 닿는 프레임을 찾아 예정 시점과 비교했습니다.', 'While preparing a film contest entry, I needed a way to check subtle timing changes. I compared the first frame of contact in a 3D tile scene with the planned landing.'],
    flow:[['3D 장면','접촉 감지','프레임 비교','오류 기록'],['3D scene','Contact','Compare','QA report']],
    icons:['cube','target','frames','sheet'],
    own:['착지 기준을 정하고 한쪽 기와만 늦춰 시험했습니다.', 'I defined contact and delayed one tile in a copy.'],
    ai:['접촉 프레임과 복원 파일을 검사하는 코드를 짰습니다.', 'Frame checks and file verification scripts.'],
    proof:['24 fps에서 오른쪽 기와의 착지가 6프레임 늦어진 것을 검출했습니다. 왼쪽 기와는 두 영상 모두 49프레임에 닿았습니다.', 'At 24 fps, the check caught the six-frame delay in the right tile. The left tile landed on frame 49 in both versions.'],
    mini:['6프레임 지연 검출과 복원 파일 5,927개 대조', 'Detected a six-frame delay and checked 5,927 restored files.'],
    url:home+'#wonhwa', file:'evidence/wonhwa-excerpt.json', fileLabel:['검사 기록 JSON','QA record JSON'], movie:'WONHWA'
  },
  {
    key:'malmo',title:'MALMO',short:'MALMO',
    tag:['한국어 학습 웹앱','Language learning'],stack:'Next.js  /  TypeScript  /  Netlify',
    heading:['힌트로 맞힌 문제를<br>다시 풀 수 있게 하다', 'Which answers need<br>another try?'],
    intro:['정답 수만 보면 혼자 풀 수 있는 문제가 무엇인지 알기 어렵습니다. 한국어교원으로서 듣기와 읽기, 문장 쓰기를 연결하고 힌트를 본 문제를 구분해 복습하도록 만들었습니다.', 'A score alone can hide where a learner needed help. I connected listening, reading and writing exercises and tracked hints for later review.'],
    flow:[['듣기·읽기','문제 풀이','힌트 기록','쓰기·복습'],['Listen & read','Answer','Log hints','Write & retry']],
    icons:['sound','sheet','bulb','pen'],
    own:['급수별 단원과 자력 정답을 집계하는 기준을 설계했습니다.', 'I designed the curriculum and scoring rules.'],
    ai:['풀이 화면을 구현하고 모바일 동작을 점검했습니다.', 'Learning screens and mobile tests.'],
    proof:['배포된 앱에서 1급 첫 문제를 두 번 시험했습니다. 같은 정답도 영어 힌트를 쓰면 자력 정답이 0/6, 혼자 풀면 1/6으로 기록됐습니다.', 'I tried the same Level 1 question in two fresh sessions. The correct answer counted as 0/6 unaided with an English hint and 1/6 without it.'],
    mini:['TOPIK 1~6급 42단원과 힌트 기반 복습', '42 units across TOPIK levels 1–6, with hint tracking.'],
    url:malmo
  },
  {
    key:'b2b', title:'B2B Lead Agent', short:'B2B Lead Agent',
    tag:['기술영업 검토','Technical sales'], stack:'Node.js  /  JavaScript  /  JSON',
    heading:['두 조건이 맞아도<br>견적 검토를 보류할 때','When two matches<br>still mean “hold”'],
    intro:['가상 견적요청서의 세 개정본에서 수전전압과 정격용량을 읽고, 해당 개정본의 시험성적서가 첨부됐는지 확인했습니다. 자료가 빠지면 요청하고 사양이 맞지 않으면 후보를 바꿉니다.', 'I extended a voltage check to read three revisions of a fictional RFQ. Each review checks voltage, capacity and whether the test report matches the current revision.'],
    flow:[['견적요청서','조건 추출','근거 대조','검토 결과'],['RFQ text','Extract','Check source','Decision']],
    icons:['layers','focus','caliper','fork'],
    own:['사양 불일치와 최신 근거 누락을 구분했습니다.', 'I separated missing data from failed checks.'],
    ai:['단위 추출과 개정본별 예외 테스트를 작성했습니다.', 'Unit extraction and tests for missing reports.'],
    proof:['R2는 전압과 최신 성적서가 빠져 보류됐고 R3는 33 kV 요구로 탈락했습니다. R1에서 성적서만 이전 판으로 바꿔도 보류됐습니다. 실제 인증 유효성은 검증하지 않습니다.', 'R2 lacked voltage evidence and a current report. R3 exceeded the voltage limit. Replacing only the R1 report with an older one also put the review on hold.'],
    mini:['전압·용량·시험성적서를 대조한 가상 RFQ 세 개정본', 'Three revisions checked for voltage, capacity and reports.'],
    url:github+'/b2b-lead-agent', file:'evidence/rfq-results.json',fileLabel:['판정 JSON','Decision JSON'], movie:'B2B'
  }
]
export const profile=[
  ['cube', ['국립공주대학교 기계공학 학사','B.S. in Mechanical Engineering'],['부품의 치수와 공차를 다루는 전공 지식을 도면 자동화와 재검사 규칙에 적용했습니다.', 'At Kongju National University, I studied dimensions and tolerances. I applied both to drawing automation and inspection planning.']],
  ['fork', ['한국전력공사 요금관리부 인턴 · 6개월', 'KEPCO · Billing department intern, 6 months'],['고객 상담 절차를 단계별로 정리해 발표했습니다. 이 경험을 바탕으로 사용자가 단계마다 확인할 자료와 다음 행동을 먼저 정리합니다.', 'I mapped and presented the customer inquiry process at Korea Electric Power Corporation. I now identify the information people need at each decision.']],
  ['pen', ['한국어교원 2급', 'Certified Korean language teacher · Level 2'],['학습자가 어디에서 도움을 받았는지 복습에 활용할 수 있도록 말모의 문항과 학습 기록 방식을 설계했습니다.', 'I designed MALMO’s exercises and progress records so learners can revisit questions they answered with help.']],
  ['code', ['AI와 함께 개발하는 방식','How I work with AI'],['판정 기준과 예외를 먼저 정합니다. AI의 도움을 받아 코드와 테스트를 작성하고, 입력을 바꿔 가며 결과가 기준과 일치하는지 직접 확인합니다.', 'I set the rules and edge cases, use AI to help write code and tests, then vary the inputs and check the outputs myself.']]
]
