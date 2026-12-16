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
    heading: ['공차가 바뀌면 어디를<br>다시 검사해야 할까?', 'Which features need<br>another inspection?'],
    intro: ['구멍 지름이 같아도 허용오차가 좁아지면 이전 검사값을 그대로 쓸 수 없습니다. 두 설계를 비교해 다시 측정할 치수와 허용 범위를 검사표에 담았습니다.', 'A hole’s tolerance can change even if its diameter stays the same. My tool compares two revisions and lists what to measure again, with the new limits.'],
    flow: [['설계 두 버전','공차 비교','재검사 대상','검사표'],['Revisions','Compare','Flag changes','Checklist']],
    icons: ['layers','caliper','target','sheet'],
    own: ['치수 식별 기준과 재검사 규칙을 정했습니다.', 'I set rules for matching features across revisions.'],
    ai: ['공차 비교 코드와 회귀 테스트를 작성했습니다.', 'Comparison logic and regression tests.'],
    proof: ['시험 부품의 공차를 ±0.20 mm에서 ±0.10 mm로 좁히자 재검사 항목이 0건에서 1건으로 늘었습니다. 실측값은 검사자가 입력합니다.', 'Tightening the test tolerance from ±0.20 to ±0.10 mm raised the recheck count from zero to one. The measurement field stays blank for the inspector.'],
    mini: ['공차 변경으로 구멍 한 곳을 재검사 목록에 추가', 'One tighter tolerance triggers a recheck.'],
    url: github+'/freecad-automation', file:'evidence/inspection_checksheet.csv', fileLabel:['검사표 CSV','Checklist CSV'], movie:'CAD'
  },
  {
    key:'vision', title:'Manufacturing Vision Studio', short:'Vision Studio',
    tag:['이미지 검사','Visual inspection'],
    stack:'Python  /  NumPy  /  FastAPI',
    heading:['흠집이 보인 부품은<br>어느 설계 버전일까?', 'Which revision was<br>the reviewer checking?'],
    intro:['사진에 표시된 흠집만으로는 어떤 부품을 검토했는지 알기 어렵습니다. 두 이미지의 차이를 부품 번호와 CAD 버전에 연결하고 검토자의 판단 이유를 함께 저장했습니다.', 'A marked image alone can lose its link to the part. I tied the detected region to a part ID and CAD revision, then saved the reviewer’s decision and reasoning.'],
    flow:[['사진 한 쌍','차이 검출','버전 연결','판정 기록'],['Image pair','Find changes','Link to CAD','Review log']],
    icons:['image','focus','layers','archive'],
    own:['자동 검출 결과와 검토자의 판정을 구분했습니다.', 'I kept human and automated decisions separate.'],
    ai:['이미지 처리 코드와 파일 검증 테스트를 작성했습니다.', 'Image processing code and bundle tests.'],
    proof:['합성 이미지가 담긴 ZIP에서 부품 번호와 설계 버전, 파일 15개의 해시를 대조했습니다. 현장 불량 검출률은 측정하지 않았습니다.', 'I reopened the synthetic ZIP and verified the part, revision and 15 file hashes. Production defect detection rates remain untested.'],
    mini:['사진과 판정 사유를 묶어 15개 파일의 무결성 확인', 'Verified 15 files in a single inspection bundle.'],
    url:github+'/manufacturing-vision-studio',file:'evidence/bundle-verification.json',fileLabel:['검증 결과 JSON','Verification JSON']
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
    heading:['자료를 더 요청할까,<br>다른 제품을 찾을까?', 'Request a document<br>or change products?'],
    intro:['문서에 이전 전압이 남아 있어도 최신 근거가 없으면 적합 판정을 이어갈 수 없습니다. 최신 요구값을 확인한 뒤에만 제품 사양과 비교하도록 만들었습니다.', 'An old voltage can persist after a revision. My tool checks the current source before comparing the requirement with the product rating.'],
    flow:[['문서 개정','근거 확인','사양 대조','다음 조치'],['Revision','Check source','Match spec','Next step']],
    icons:['layers','focus','caliper','fork'],
    own:['자료 요청과 후보 교체의 기준을 구분했습니다.', 'I set criteria for requesting a new document.'],
    ai:['문서 비교 코드를 짜고 예외 사례를 테스트했습니다.', 'Comparison logic and edge case tests.'],
    proof:['가상의 24 kV 제품과 문서 세 버전을 대조했습니다. 수전전압 한 조건만 시험했으며, 실제 장비 선정에는 추가 검토가 필요합니다.', 'I tested one voltage requirement across three fictional revisions with a fixed 24 kV candidate. Selecting real equipment requires further review.'],
    mini:['한 제품과 문서 세 버전으로 검토 결과 세 가지 재현', 'One candidate, three different decisions.'],
    url:github+'/b2b-lead-agent', file:'evidence/demo-excerpt.json',fileLabel:['판정 근거 JSON','Decision JSON'], movie:'B2B'
  }
]
export const profile=[
  ['cube', ['국립공주대학교 기계공학 학사','B.S. in Mechanical Engineering'],['부품의 치수와 공차를 다루는 전공 지식을 도면 자동화와 재검사 규칙에 적용했습니다.', 'At Kongju National University, I studied dimensions and tolerances. I applied both to drawing automation and inspection planning.']],
  ['fork', ['한국전력공사 요금관리부 인턴 · 6개월', 'KEPCO · Billing department intern, 6 months'],['고객 상담 절차를 단계별로 정리해 발표했습니다. 이 경험을 바탕으로 사용자가 단계마다 확인할 자료와 다음 행동을 먼저 정리합니다.', 'I mapped and presented the customer inquiry process at Korea Electric Power Corporation. I now identify the information people need at each decision.']],
  ['pen', ['한국어교원 2급', 'Certified Korean language teacher · Level 2'],['학습자가 어디에서 도움을 받았는지 복습에 활용할 수 있도록 말모의 문항과 학습 기록 방식을 설계했습니다.', 'I designed MALMO’s exercises and progress records so learners can revisit questions they answered with help.']],
  ['code', ['AI와 함께 개발하는 방식','How I work with AI'],['판정 기준과 예외를 먼저 정합니다. AI의 도움을 받아 코드와 테스트를 작성하고, 입력을 바꿔 가며 결과가 기준과 일치하는지 직접 확인합니다.', 'I set the rules and edge cases, use AI to help write code and tests, then vary the inputs and check the outputs myself.']]
]
