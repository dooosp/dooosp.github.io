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
    heading:['축이 2 mm 이동하면<br>어디를 다시 잴까?', 'One axis moved 2 mm.<br>What needs a recheck?'],
    intro:['STEP 두 개를 비교해 기어 하우징의 축간거리가 60 mm에서 62 mm로 늘어난 것을 찾았습니다. 도면에서 별도로 확인한 Ø60 시트의 공차 변경도 검사표에 반영했습니다.', 'Comparing two STEP files revealed a change in shaft spacing from 60 to 62 mm. The drawing also tightened the Ø60 seat tolerance. Both dimensions need a new measurement.'],
    flow:[['외부 STEP','형상 추출','3D DFM','재검사'],['STEP files','B-Rep','3D DFM','Recheck']],
    icons: ['cube','caliper','target','sheet'],
    own:['장착홀 깊이 70 mm와 배수구 깊이 80 mm를 바디에서 계산했습니다.', 'I measured 70 mm mounting bores and an 80 mm drain in the solid.'],
    ai: ['형상과 치수를 연결하는 코드와 테스트를 짰습니다.', 'Geometry bindings and regression tests.'],
    proof:['외부 모델 17개 중 14개가 평가 기준을 모두 충족했습니다. 부분 일치 3건 중 한 모델에서 8홀 패턴을 놓쳤습니다. 이 하우징의 배수구 여유는 5 mm로 기준 10 mm에 못 미칩니다.', '14 of 17 external models met all scored criteria. Three matched partly, including a missed eight-hole pattern. The housing drain leaves 5 mm of clearance against a 10 mm minimum.'],
    mini:['외부 STEP 17개를 시험하고 축간거리 2 mm 변경을 추적했습니다.', '17 external models tested. A 2 mm design change traced to a recheck.'],
    url: github+'/freecad-automation', file:'evidence/inspection_checksheet.csv', fileLabel:['검사표 CSV','Checklist CSV'], movie:'CAD'
  },
  {
    key:'vision', title:'Manufacturing Vision Studio', short:'Vision Studio',
    tag:['이미지 검사','Visual inspection'],
    stack:'Python  /  NumPy  /  OpenCV',
    heading:['얇은 흠집을 찾고<br>검토할 사진을 가려내기','Which scratches<br>need a second look?'],
    intro:['카메라가 움직이거나 조명이 변하면 정상 부품도 다르게 보입니다. 이미지의 위치와 밝기를 맞춘 뒤, 정렬을 신뢰할 수 없으면 사람이 검토하도록 했습니다.', 'Small shifts and lighting changes can trigger a false alarm. I aligned the images, corrected illumination and routed unreliable matches to a reviewer.'],
    flow:[['기준 영상','위치 보정','밝기 보정','결함 후보'],['Reference','Align','Normalize','Flag']],
    icons:['cube','image','focus','archive'],
    own:['합성 하우징에서는 흠집 위치를 도면의 시트 ID에 연결했습니다.', 'I linked a synthetic scratch to its seat ID on the drawing.'],
    ai:['이미지 비교와 증빙 파일 검증 코드를 작성했습니다.', 'Image comparison and file integrity checks.'],
    proof:['합성 시험에서 3 px 흠집 재현율은 v1 0%에서 v2 98.81%로, 최대 배경 오탐률은 87.78%에서 0%로 바뀌었습니다. 하우징의 542픽셀 예시는 별도 합성 사례입니다.', 'On synthetic plates, 3 px scratch recall rose from 0% to 98.81%. Peak background error fell from 87.78% to 0%. The 542-pixel housing example is a separate simulation.'],
    mini:['머리와 목을 따로 검사해 나사 결함 검출을 44건에서 76건으로 늘렸습니다.', 'Checking head and neck scratches raised screw detections from 44 to 76.'],
    url:github+'/manufacturing-vision-studio',file:'evidence/gear/vision-review.zip',fileLabel:['증빙 ZIP','Review ZIP']
  },
  {
    key:'wonhwa',title:'WONHWA STUDIO',short:'WONHWA',
    tag:['영상 품질 검사','Video QA'],stack:'Blender  /  Python  /  FFmpeg',
    heading:['기와의 착지 지연을<br>프레임으로 검증하기','Checking a six-frame<br>delay in a render'],
    intro:['영상 공모전 작업 중 접촉 시점을 검증하려고 복사본에서 오른쪽 기와만 의도적으로 늦췄습니다. 받침과 처음 닿는 프레임을 원본과 비교했습니다.', 'To test a timing check for a film competition, I deliberately delayed one tile in a copy of my Blender scene. I compared its first frame of contact with the original.'],
    flow:[['3D 장면','접촉 감지','프레임 비교','오류 기록'],['3D scene','Contact','Compare','QA report']],
    icons:['cube','target','frames','sheet'],
    own:['기와와 받침이 맞닿는 순간을 판정 기준으로 정했습니다.', 'I defined first contact with the support as the timing event.'],
    ai:['접촉 프레임과 복원 파일을 검사하는 코드를 짰습니다.', 'Frame checks and file verification scripts.'],
    proof:['24 fps에서 오른쪽 기와의 착지가 6프레임 늦어진 것을 검출했습니다. 왼쪽 기와는 두 영상 모두 49프레임에 닿았습니다.', 'At 24 fps, the check caught the six-frame delay in the right tile. The left tile landed on frame 49 in both versions.'],
    mini:['6프레임 지연 검출과 복원 파일 5,927개 대조', 'Detected a six-frame delay and checked 5,927 restored files.'],
    url:home+'#wonhwa', file:'evidence/wonhwa-excerpt.json', fileLabel:['검사 기록 JSON','QA record JSON'], movie:'WONHWA'
  },
]
export const profile=[
  ['cube', ['국립공주대학교 기계공학 학사','B.S. in Mechanical Engineering'],['부품의 치수와 공차를 다루는 전공 지식을 도면 자동화와 재검사 규칙에 적용했습니다.', 'At Kongju National University, I studied dimensions and tolerances. I applied both to drawing automation and inspection planning.']],
  ['fork', ['한국전력공사 요금관리부 인턴 · 6개월', 'KEPCO · Billing department intern, 6 months'],['고객 상담 절차를 단계별로 정리해 발표했습니다. 이 경험을 바탕으로 사용자가 단계마다 확인할 자료와 다음 행동을 먼저 정리합니다.', 'I mapped and presented the customer inquiry process at Korea Electric Power Corporation. I now identify the information people need at each decision.']],
  ['pen', ['한국어교원 2급', 'Certified Korean language teacher · Level 2'],['학습자가 어디에서 도움을 받았는지 복습에 활용할 수 있도록 말모의 문항과 학습 기록 방식을 설계했습니다.', 'I designed MALMO’s exercises and progress records so learners can revisit questions they answered with help.']],
  ['code', ['AI와 함께 개발하는 방식','How I work with AI'],['판정 기준과 예외를 먼저 정합니다. AI의 도움을 받아 코드와 테스트를 작성하고, 입력을 바꿔 가며 결과가 기준과 일치하는지 직접 확인합니다.', 'I set the rules and edge cases, use AI to help write code and tests, then vary the inputs and check the outputs myself.']]
]
export const benchmarkCopy = {
  title:['나사 결함 119건 중 76건 검출, 오탐 1건 유지','76 of 119 screw defects found, with one false alarm'],
  lead:['머리와 목의 줄무늬 방향과 밝기를 함께 검사해 놓쳤던 흠집 49건 중 32건을 찾았습니다. 두 버전 모두 같은 353장 중 334장(94.62%)을 자동 판정하고 19장을 검토로 넘겼습니다.',
    'Checking streak direction and brightness recovered 32 of 49 missed scratches. Both versions decided 334 of the same 353 images automatically (94.62%) and deferred 19.'],
  limit:['정상 나사 41장 중 오탐은 1건이었습니다. 같은 사진을 10% 어둡게 만들자 두 버전 모두 19건을 잘못 표시했습니다. 새 촬영 조건에서 별도 검증이 필요합니다.',
    'Both versions flagged 1 of 41 good screws. After I darkened the same images by 10%, both flagged 19. The method needs independent testing under varied lighting.'],
  cost:['나사 160장에 기존 판정 기준을 유지하고 흠집 검사를 추가했습니다. 장당 비용은 미탐 10, 오탐 1로 계산한 상대값입니다.',
    'I kept the original threshold and added a scratch check. Cost per image across 160 screws counts 10 units per miss and 1 per false alarm.'],
  rows:[['머리 흠집','목 흠집','나사산·끝단'],['Head scratches','Neck scratches','Threads and tip']],
}
