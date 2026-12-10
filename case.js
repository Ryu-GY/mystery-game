/* 새벽 두 시의 주파수 — 사건 데이터
   조건 문자열: "ev:id" 증거 보유, "f:flag" 플래그, "ch:n" n장 이상, "chmax:n" n장 이하, "brk:sid" 해당 증언 격파 */
(window.CASES = window.CASES || []).push({
id: "dawn",
no: "CASE 01",
title: "새벽 두 시의 주파수",
place: "2026. 12. 7. · 서울 마포 · 한강FM",
tagline: "첫눈 내리는 새벽, 생방송 도중 숨진 라디오 DJ. 수만 명이 들은 그의 마지막 목소리는 정말 마지막이었을까.",
meta: "챕터 3개 · 1~2시간 · 용의자 4명",
saveKey: "dawn937-save-v1",
lamp: "ON AIR",
clockCap: { 1: 265, 2: 290, 3: 310 },
start: { min: 190, loc: "studio", sus: "seo" },
theme: { bg:"#1f1218", bg2:"#2a1820", bg3:"#38212c", line:"#55344a", line2:"#3b2531", ink:"#f4ebe8", mute:"#bba5ae", dim:"#8a7280",
  ice:"#a9dcec", ice2:"#6fb6cf", hot:"#ffab98", deep:"#150b10", hover:"#4a2b3a", sel:"#2f4a57", tint:"#2c2a35", lock:"#24151c", on:"#1a1016" },
retort: {
  seo: ["그게 지금 무슨 상관입니까, 경위님.", "PD한테 그런 걸 들이밀어 봐야 소용없어요. 바쁜 사람입니다."],
  ha: ["그걸로 뭘 말하고 싶으신 건데요?", "…그게 제 말이랑 무슨 상관이에요."],
  choi: ["허, 그건 제 말이랑 아무 상관 없는데요.", "경위님, 기계는 거짓말 안 해요. 근데 그건 엉뚱한 기계예요."],
  yoon: ["저, 저는 그게 무슨 뜻인지 모르겠어요…", "죄송해요, 제가 뭘 잘못 말한 건가요?"]
},
warnText: "경위, 지금 몇 번째 헛짚는 거야? 방송국 사람들 다 보고 있어.\n한 번만 더 기회 준다. 증거부터 다시 읽어.",
finaleUi: { who: "서민재", ready: "서민재를 무너뜨릴 준비가 됐다.", notReady: "아직 그를 무너뜨릴 증거가 부족하다. 동기, 계획, 물증.",
  introWho: "취조실 · 05:20", intro: "서민재가 변호사 옆에 앉아 팔짱을 끼고 있다. 창밖으로 눈이 그칠 기미가 없다.\n\n\"할 말 있으면 빨리 하시죠. 아침 방송 준비해야 하니까.\"",
  scoff: "(서민재가 코웃음 친다.) 그걸로 뭘 증명하겠다는 겁니까?" },
ranks: { S: "전설의 주파수", A: "베테랑 형사", B: "끈질긴 수사관", C: "아슬아슬한 진실", F: "놓쳐 버린 목소리" },

intro: [
  "2026년 12월 7일 새벽. 서울에 첫눈이 내리고 있다.",
  "한강FM 93.7 〈새벽 두 시의 편지〉. 12년 동안 불면의 밤을 지켜 온 DJ 한도윤이 생방송 도중 스튜디오 B에서 숨진 채 발견됐다. 발견 시각은 02시 40분.",
  "수만 명의 청취자가 02시 15분, 그가 부산의 사연자와 통화하는 목소리를 들었다. 그렇다면 그는 적어도 그때까지는 살아 있었던 걸까.",
  "당신은 마포서 강력팀 경위. 방송국은 아침 방송 준비로 곧 현장을 정리하자고 할 것이다. 그 전에, 이 밤의 주파수에 섞인 거짓말을 찾아내야 한다."
],

chapters: {
  1: { title: "제1장 · 방송 사고", goal: "02시 15분의 통화는 정말 생방송이었나?" },
  2: { title: "제2장 · 녹음된 목소리", goal: "한도윤은 실제로 언제, 어떤 길로 온 범인에게 살해됐나?" },
  3: { title: "제3장 · 편지의 주인", goal: "범인의 동기와 계획을 증명하고 최후의 심문에서 무너뜨려라." }
},

chapterOpen: {
  2: { who: "감식팀 문 반장", text: "경위님, 트로피 감식 결과 나왔습니다. 몸체는 깨끗이 닦였는데 받침 밑면에서 지문이 나왔어요. 오하린 작가 겁니다.\n\n그리고 4층 송신실, 지하 자료실도 이제 출입 가능합니다. 방송국 측이 협조하겠답니다.", gives: ["e_print"] },
  3: { who: "강력팀장", text: "서민재가 변호사를 불렀다. 연결문을 열었다는 것만으론 못 잡아. '큐시트 건네줬다'면 끝이니까.\n\n왜 죽였는지, 언제부터 준비했는지, 손에 뭘 묻혔는지. 그걸 가져와. 감식팀이 부조정실 정밀 수색을 끝냈고, 5층 제작국과 3층 대기실도 열어 뒀다.", gives: [] }
},

/* ───────── 장소 ───────── */
locs: [
  { id: "studio", floor: "3F", name: "스튜디오 B", show: [],
    desc: "흡음 패널로 둘러싸인 작은 방. 'ON AIR' 램프는 꺼졌지만 마이크 암은 아직 DJ석 쪽으로 휘어 있다. 유리창 너머 부조정실은 블라인드에 가려 보이지 않는다.",
    spots: [
      { id: "body", label: "시신", text: "한도윤은 콘솔 위에 엎드린 채였다. 헤드폰 한쪽이 귀에서 벗겨져 있다. 뒤통수에 둔기로 맞은 상처. 몸을 돌릴 틈도 없었던 것 같다.\n\n검시관이 장갑을 벗으며 말했다. \"사망 추정 시각 폭이 넓어요. 01시 50분에서 02시 50분 사이. 이걸로는 못 좁힙니다. 다른 기록으로 좁혀 보세요.\"", gives: ["e_autopsy"] },
      { id: "trophy", label: "황동 트로피", text: "DJ석 뒤 바닥에 황동 마이크 모양 트로피가 굴러 있다. 받침에 피가 엉겨 있고, 몸체는 누가 닦은 듯 번들거린다.\n\n받침에 새겨진 글귀: '2014. 3. 17 첫 전파 — 새벽 두 시의 편지 / 2025 올해의 라디오인 한도윤'", gives: ["e_trophy"] },
      { id: "phone", label: "피해자 휴대폰", code: { prompt: "잠금 화면 문구: '우리가 시작한 날'\n네 자리 숫자를 입력하세요.", answer: "0317", hint: "이 방송이 처음 전파를 탄 날짜. 월·일 네 자리." },
        text: "잠금이 풀렸다. 마지막으로 열린 앱은 메신저와 메일, 그리고 메모장.", gives: ["e_phone"] },
      { id: "scarf", label: "소파 위 스카프", text: "회색 캐시미어 스카프. 끝자락에 'H.R.'이라는 이니셜 자수. 구성작가 오하린의 것이다.", gives: ["e_scarf"] },
      { id: "cue", label: "큐시트", text: "DJ석 거치대에 오늘 밤 큐시트가 꽂혀 있다. 곡 목록 옆에 한도윤의 필체로 '선곡: 한' 이라고 적혀 있다.", gives: ["e_cue"] },
      { id: "blind", label: "유리창과 블라인드", text: "부조정실을 향한 큰 유리창. 블라인드가 끝까지 내려져 있다. 스튜디오 쪽 벽에는 블라인드 스위치가 없다. 올리고 내리는 건 부조정실에서만 할 수 있다는 뜻이다." },
      { id: "door", label: "연결 방음문", sets: ["knowDoor"], text: "부조정실과 바로 이어지는 두꺼운 방음문. 진행자와 PD가 급할 때만 쓰는 문이다.\n\n복도 쪽 출입문과 달리, 이 문은 두 방 사이 안쪽에 있어서 복도 CCTV에 찍히지 않는다. 손잡이는 양쪽 모두 이상할 만큼 깨끗하다." },
      { id: "coat", label: "도윤의 코트", show: ["ch:3"], text: "옷걸이에 걸린 검은 울 코트. 안주머니에서 접힌 메모지가 나왔다. 급하게 쓴 글씨다.", gives: ["e_memo"] }
    ] },

  { id: "control", floor: "3F", name: "부조정실", show: [],
    desc: "스튜디오를 내려다보는 콘솔룸. 페이더 수십 개가 늘어선 메인 콘솔, 전화 교환기, 송출 녹음기. 커피는 식어 있고, PD석 의자만 아직 따뜻하다.",
    spots: [
      { id: "air", label: "에어체크 녹음기", text: "송출되는 모든 소리를 그대로 녹음하는 장치. 02시 00분부터의 방송이 고스란히 남아 있다. 증거 목록에서 재생해 볼 수 있다.", gives: ["e_air"] },
      { id: "pbx", label: "청취자 핫라인 교환기", text: "사연자와 통화할 때 쓰는 핫라인 교환기. 화면에 최근 착신 기록이 남아 있다.", gives: ["e_phonelog"] },
      { id: "drawer", label: "PD석 서랍", text: "서랍 안에 블라인드 리모컨이 있다. 스튜디오 유리창 블라인드를 조작하는 유일한 장치다.", gives: ["e_remote"] },
      { id: "console", label: "메인 콘솔", text: "채널마다 언제 켜지고 꺼졌는지 기록이 남는 디지털 콘솔이다. 다만 로그를 뽑으려면 엔지니어 권한이 필요하다. 화면에 '권한 없음'이 깜빡인다." },
      { id: "trash", label: "휴지통", show: ["chmax:2"], text: "구겨진 큐시트 초안과 빈 커피 컵뿐. 밑바닥까지는 손이 닿지 않는다. 감식팀 정밀 수색을 기다려야겠다." },
      { id: "trash3", label: "휴지통 (정밀 수색)", show: ["ch:3"], text: "감식팀이 휴지통 바닥의 비닐을 들어 올렸다. 그 아래, 컵 홀더 종이에 싸인 물티슈 뭉치. 붉은 얼룩이 배어 있다.\n\n\"루미놀 반응 양성입니다. 피해자 혈액형과 일치해요.\"", gives: ["e_wipes"] }
    ] },

  { id: "lounge", floor: "3F", name: "휴게실", show: [],
    desc: "자판기와 낡은 소파. 천장 스피커에서 방송이 그대로 흘러나온다. 테이블 위에 노트북 하나가 열려 있다.",
    spots: [
      { id: "laptop", label: "세아의 노트북", text: "막내 FD 윤세아의 노트북. 자막 작업 파일이 열려 있다. 자동 저장 기록이 02:02부터 02:37까지 2~3분 간격으로 빼곡하다. 그동안 자리를 떠나지 않았다는 뜻이다.", gives: ["e_yoonlog"] },
      { id: "speaker", label: "천장 스피커", text: "지금은 비상 음악 대신 다른 채널이 연결돼 있다. 방송국 사람들은 일하는 내내 이 스피커로 방송을 듣는다고 한다. 오늘 밤 이 층에 있던 사람은 누구나 02시 15분의 '통화'를 들었을 것이다." }
    ] },

  { id: "waiting", floor: "3F", name: "대기실", show: ["ch:3"],
    desc: "진행자들이 방송 전에 쉬는 방. 벽 한쪽에 번호 달린 사물함이 줄지어 있다.",
    spots: [
      { id: "locker", label: "사물함 7번", req: ["ev:e_memo"], lock: "다이얼 자물쇠가 달린 사물함들이 늘어서 있다. 어느 것을 열어야 할지 단서가 없다.",
        code: { prompt: "7번 사물함. 세 자리 다이얼 자물쇠.\n'자물쇠는 우리 집 주소. 매일 밤 다들 찾아오는 곳.'", answer: "937", hint: "매일 밤 청취자들이 찾아오는 '주소'는 라디오 주파수다." },
        text: "딸깍. 사물함 안에는 USB 메모리 하나와, 봉투에 든 손편지 한 장.", gives: ["e_ledger", "e_letter"] },
      { id: "mirror", label: "분장 거울", text: "거울 가장자리에 청취자들이 보낸 엽서가 빼곡히 붙어 있다. '새벽 두 시에 당신 목소리가 없으면 잠이 안 와요.' 한도윤이 지켜 온 것은 이런 밤들이었다." }
    ] },

  { id: "lobby", floor: "1F", name: "로비", show: [],
    desc: "통유리 너머로 눈이 펑펑 쏟아진다. 경비실, 대형 TV, 그리고 밤새 불이 켜진 24시 카페 '야간비행'.",
    spots: [
      { id: "guard", label: "경비실 모니터", text: "경비원이 3층 복도 카메라 기록을 보여 준다. 스튜디오 B 문과 부조정실 문이 한 화면에 들어온다.\n\n\"연결문이요? 그건 두 방 안쪽에 있어서 카메라에 안 잡혀요.\"", gives: ["e_cctv"] },
      { id: "tv", label: "로비 TV와 창밖", text: "TV에서 새벽 뉴스가 나온다. '서울, 올겨울 첫눈… 0시 40분부터 내리기 시작해…' 창밖은 하얗다. 비는 한 방울도 섞이지 않은, 마른 눈이다.", gives: ["e_weather"] },
      { id: "cafe", label: "카페 '야간비행'", text: "졸린 눈의 아르바이트생이 포스기를 뒤져 준다. \"그 작가님이요? 단골이세요. 포인트 적립 기록 보시면 돼요.\"", gives: ["e_cafe"] }
    ] },

  { id: "trans", floor: "4F", name: "송신실", show: ["ch:2"],
    desc: "송신기의 팬 소리가 귀를 먹먹하게 한다. 랙마다 초록 불빛이 깜빡인다. 벽에는 건물 설비 패널.",
    spots: [
      { id: "alarm", label: "송신기 경보 로그", text: "경보 기록 화면. 오늘 밤 02시 01분에 경보가 한 번 울렸다. 원인 항목을 보니 고장이 아니다.", gives: ["e_alarm"] },
      { id: "panel", label: "건물 설비 패널", req: ["f:keycard"], lock: "카드 리더기가 붙은 철제 패널. '엔지니어 전용'. 최강석의 카드가 있어야 열 수 있다.", text: "패널이 열렸다. 출입문, 방화문, 방음문의 개폐 센서 기록이 초 단위로 남아 있다.", gives: ["e_door"] }
    ] },

  { id: "office", floor: "5F", name: "제작국", show: ["ch:3"],
    desc: "불 꺼진 사무실. 칸막이마다 대본과 CD가 쌓여 있다. 창가 자리가 서민재 PD의 책상이다.",
    spots: [
      { id: "desk", label: "서민재의 책상", text: "모니터 옆에 가죽 다이어리가 펼쳐져 있다. 12월 페이지에 빨간 펜 자국이 선명하다.", gives: ["e_planner"] },
      { id: "board", label: "편성 화이트보드", text: "내년 봄 개편안. 〈새벽 두 시의 편지〉 칸에 '진행자 교체 검토 — 서'라고 적혔다가 지워진 자국이 있다. 지운 자리 위에 누군가 '감사 이후'라고 다시 써 두었다." }
    ] },

  { id: "archive", floor: "B1", name: "자료실", show: ["ch:2"],
    desc: "항온항습기가 웅웅거린다. 지난 12년의 방송이 테이프와 서버에 잠들어 있다.",
    spots: [
      { id: "server", label: "방송 아카이브 서버", code: { prompt: "방송 아카이브 검색.\n방송일(MMDD)을 입력하세요.", answer: "1116", hint: "02시 15분의 목소리가 '언제의 방송'인지 아는 사람이 있다. 그 원고를 쓴 사람." },
        text: "검색 결과 3건. 그중 하나의 파일에서 손이 멈췄다. 오늘 새벽 01시 31분, 누군가 이 파일을 내려받았다.", gives: ["e_archive"] },
      { id: "logbook", label: "방송 일지 철", text: "날짜별로 철해 둔 종이 방송 일지. 그날의 날씨와 사연자 이름까지 손으로 적혀 있다. 어느 날짜를 찾아야 할지 알면 서버 검색 결과와 맞춰 볼 수 있을 것이다." }
    ] }
],

/* ───────── 증거 ───────── */
ev: {
  e_autopsy: { name: "검안 메모", tag: "법의학", body: "<p>후두부 함몰 골절. 둔기에 의한 단 한 번의 가격. 저항흔 없음.</p><p>사망 추정 시각: <b>01:50 ~ 02:50</b></p><p class='note'>검시관: \"체온만으론 못 좁혀요.\"</p>" },
  e_trophy: { name: "황동 트로피", tag: "흉기", body: "<p>황동 마이크 모양 트로피, 약 2.3kg. 받침에 혈흔, 몸체는 닦여 있음.</p><p>각인: <b>'2014. 3. 17 첫 전파 — 새벽 두 시의 편지'</b></p>" },
  e_cue: { name: "오늘 밤 큐시트", tag: "문서", body: `<table class="cue"><tbody>${[["02:00","오프닝 멘트 (생)",""],["02:04","M1 〈사월의 창〉","4'58\""],["02:09","M2 〈물고기자리〉","3'50\""],["02:13","CM","2'00\""],["02:15","청취자 전화 연결 — 부산 김지수 님","8'00\""],["02:23","M3 〈함박눈 오는 밤〉","3'55\""],["02:27","M4 〈칠월의 바다〉","4'02\""],["02:31","사연 낭독 (생)","6'00\""],["02:37","M5 〈그대 창가에〉","4'10\""]].map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("")}</tbody></table><p class="note">연출: 서민재 · 선곡: 한도윤 (자필)</p>` },
  e_air: { name: "에어체크 녹음", tag: "녹음", kind: "air" },
  e_weather: { name: "기상 관측 기록", tag: "기록", body: "<p>기상청 서울 관측소.</p><ul><li>12/6(일): 종일 맑음, 강수 없음</li><li>12/7(월) 00:40: 눈 시작</li><li>02:00 기준 적설 1.2cm</li><li><b>비 관측 기록 없음</b></li></ul>" },
  e_phonelog: { name: "핫라인 착신 기록", tag: "기록", mono: ["STUDIO-B HOTLINE  02-3275-0937", "12/06 23:58  착신  (03:12)", "12/07 01:12  착신  (00:41)", "─── 01:13 ~ 02:51  착·발신 없음 ───", "12/07 02:52  착신  (경찰 회신)"], body: "<p class='note'>02:15 '전화 연결' 코너 시간대에 걸려 온 전화가 <b>한 통도 없다.</b></p>" },
  e_cctv: { name: "3층 복도 CCTV", tag: "영상", mono: ["[스튜디오 B 복도문]", "01:46  오하린  퇴실", "02:40  윤세아  입실 (커피)", "02:41  서민재  입실", "  ※ 01:46~02:40 출입 없음", "[부조정실 복도문]", "01:55  서민재  입실", "02:20  최강석  입실", "02:26  최강석  퇴실", "02:41  서민재  퇴실"], body: "<p class='note'>연결 방음문은 두 방 안쪽이라 사각지대.</p>" },
  e_phone: { name: "피해자 휴대폰", tag: "소지품", body: `<div class="msgs">
    <div class="msg"><small>01:30 오하린</small>책 얘기, 오늘 끝장 봐야겠어.</div>
    <div class="msg"><small>01:40 메일 · 감사팀</small>12/9(수) 10:00 면담 확정. 협찬금 집행 내역 자료를 지참해 주시기 바랍니다.</div>
    <div class="msg me"><small>01:58 → 민재 형</small>형 블라인드 왜 내렸어요? 답답하게.</div>
    <div class="msg"><small>읽음 · 답장 없음</small>…</div></div>` },
  e_scarf: { name: "오하린의 스카프", tag: "소지품", body: "<p>회색 캐시미어 스카프, 'H.R.' 자수. 스튜디오 소파 위에서 발견.</p>" },
  e_cafe: { name: "카페 적립 기록", tag: "기록", mono: ["야간비행 · 회원 오하린", "02:12  아메리카노 (HOT)", "02:31  캐모마일 티"], body: "<p class='note'>오하린은 '01:46에 퇴근해 집에서 잤다'고 했다.</p>" },
  e_remote: { name: "블라인드 리모컨", tag: "물건", body: "<p>PD석 서랍 안에서 발견. 스튜디오 쪽에는 블라인드 스위치가 없다. <b>부조정실에서만</b> 내리고 올릴 수 있다.</p>" },
  e_yoonlog: { name: "세아의 작업 기록", tag: "기록", body: "<p>자막 파일 자동 저장 02:02 ~ 02:37, 2~3분 간격. 윤세아는 그 시간 내내 휴게실에 있었다.</p>" },
  e_hrnote: { name: "오하린의 증언", tag: "증언", body: "<p>\"02시 15분에 나온 그 통화, 제가 쓴 원고예요. <b>11월 16일</b>, 비 오던 날 방송분. 토씨 하나 안 틀렸어요.\"</p>" },
  e_rainnote: { name: "세아의 증언", tag: "증언", body: "<p>\"02시 15분쯤 선배님이 '비가 추적추적 온다'고 하셨어요. 창밖엔 눈이 펑펑 오는데. 오프닝 땐 첫눈이라고 좋아하셨으면서.\"</p>" },
  e_print: { name: "트로피 지문 감식", tag: "감식", body: "<p>몸체: 닦임, 지문 없음.</p><p>받침 밑면: <b>오하린</b>의 엄지·검지 지문.</p>" },
  e_archive: { name: "아카이브 검색 결과", tag: "기록", mono: ["검색: 1116", "1116_새벽편지_full.wav     02:00:00", "1116_새벽편지_seg2.wav     11:30", "1116_새벽편지_seg3.wav     08:02  ← 전화연결", "  최근 다운로드: 12/07 01:31", "  계정: seo.minjae"], body: "<p>종이 방송 일지 11/16: <b>'서울 비. 전화 연결 — 부산 김지수 님.'</b></p>" },
  e_alarm: { name: "송신기 경보 로그", tag: "기록", mono: ["02:01:30  ALARM  LINE TEST FAIL", "  원인: 테스트 신호 입력", "  발신 위치: 3F 부조정실 콘솔", "02:02:10  담당자 호출 → 최강석", "02:19:40  경보 해제"], body: "<p class='note'>고장이 아니다. 부조정실에서 보낸 신호가 엔지니어를 4층으로 불러 올렸다.</p>" },
  e_door: { name: "연결 방음문 개폐 기록", tag: "기록", mono: ["DOOR 3F-07  부조정실 ↔ 스튜디오 B", "12/07 02:05:41  OPEN", "12/07 02:08:57  CLOSE", "  (02:41 이전 다른 기록 없음)"], body: "<p class='note'>첫 곡 〈사월의 창〉이 나가던 3분 16초 동안 열려 있었다.</p>" },
  e_console: { name: "콘솔 채널 로그", tag: "기록", mono: ["CH1  MIC-DJ     02:00:02  ON", "CH1  MIC-DJ     02:04:09  OFF", "  (이후 ON 기록 없음)", "CH7  PLAYBACK   02:15:03  PLAY  arc_1116_seg3.wav", "CH7  PLAYBACK   02:23:05  STOP", "CH8  FILLER     02:31:14  PLAY", "조작 위치: 부조정실 메인 콘솔"], body: "<p class='note'>02시 04분 이후, DJ 마이크는 한 번도 켜지지 않았다.</p>" },
  e_memo: { name: "도윤의 메모", tag: "문서", body: "<p class='hand'>만약 내게 무슨 일이 생기면,<br>오늘 내가 고른 노래들의 첫 글자를 읽어.<br>자물쇠는 우리 집 주소. 매일 밤 다들 찾아오는 곳.</p>" },
  e_ledger: { name: "협찬금 장부 (USB)", tag: "문서", body: "<p>한도윤이 감사팀에 내려던 자료. 2024~2026 〈새벽 두 시의 편지〉 협찬금 집행 내역.</p><ul><li>가짜 외주사 '새벽미디어'로 14회 송금</li><li>합계 <b>1억 2천4백만 원</b></li><li>승인자: <b>서민재</b></li></ul>" },
  e_letter: { name: "도윤의 마지막 편지", tag: "문서", body: "<p class='hand'>형, 이걸 읽는다면 내가 겁쟁이였다는 뜻이겠지.<br>수요일에 감사팀에 다 말할 거야. 형이 막아도.<br>요즘 형이 자꾸 옛날 방송 파일을 정리하자고 해. 왜 하필 전화 코너만.<br>하린이한테는 미안하다고 전해 줘. 그 책, 내 이름으로 내지 않을게.</p>" },
  e_wipes: { name: "피 묻은 물티슈", tag: "감식", body: "<p>부조정실 휴지통 바닥, 컵 홀더 종이에 싸여 있었다. <b>루미놀 양성, 피해자 혈액형 일치.</b></p><p class='note'>부조정실 휴지통은 그날 밤 서민재 혼자 쓰던 자리 옆에 있다.</p>" },
  e_planner: { name: "서민재의 다이어리", tag: "문서", body: "<ul><li>12/4 — 세아한테 11월 전화 코너 정리 부탁</li><li>12/6 — <b>seg3 확인. 비 얘기 괜찮나?</b></li><li>12/9 — <b>감사. 그 전에 끝낸다.</b></li></ul>" }
},

/* ───────── 용의자 ───────── */
sus: [
  { id: "seo", name: "서민재", age: 44, role: "연출 PD", hue: 200,
    intro: "10년째 이 프로그램을 만들어 온 PD. 눈 밑이 검다. 말하는 동안 손바닥을 자꾸 바지에 문지른다.",
    motive: [["ev:e_phone", "피해자가 이틀 뒤 감사팀 면담을 앞두고 있었다. 협찬금 건."], ["ev:e_ledger", "협찬금 1억 2천여만 원 횡령의 승인자."]],
    st: [
      { id: "s1", text: "01시 55분부터 계속 부조정실 콘솔 앞에 있었습니다. 연결문은 방송 중엔 절대 안 엽니다.", press: "방음이 깨지니까요. 생방 중에 그 문 여는 PD는 없어요. 십 년 동안 한 번도 없었습니다.", contra: ["e_door"], brk: "…02시 05분에 열렸다고요? 아, 그건. 도윤이가 큐시트를 달라고 해서 잠깐 건네줬어요. 깜빡했습니다. 그게 다예요.", sets: ["seoDoor"] },
      { id: "s2", text: "02시 15분엔 도윤이가 부산 청취자랑 생방송으로 통화했어요. 수만 명이 들었습니다. 그때까진 멀쩡히 살아 있었다고요.", press: "부산의 김지수 씨였죠. 오래 듣던 분이에요. 사연이 좋아서 제가 골랐습니다.", contra: ["e_phonelog", "e_console"], brk: "…착신 기록이 없다. 네, 생방은 아니었습니다. 도윤이가 목이 안 좋다고 해서 통화 코너를 미리 녹음해 두고 틀었어요. 그게 문제가 됩니까? 라디오에선 흔한 일이에요.", sets: ["seoRec"] },
      { id: "s3", text: "블라인드요? 도윤이가 내려 달라고 했어요. 부조정실 조명이 유리에 비친다고.", press: "진행자들 예민하잖아요. 원하는 대로 해 주는 게 PD 일이죠.", contra: ["e_phone"], brk: "…'형, 블라인드 왜 내렸어요'라. 제가 헷갈렸나 봅니다. 그래요, 제가 내렸어요. 오늘따라 눈이 부셔서요.", sets: ["seoBlind"] },
      { id: "s4", text: "02시 31분에 도윤이가 사연 낭독을 안 해서 비상 음악을 틀었어요. 화장실 간 줄 알고 세아를 보냈죠.", press: "토크백으로 몇 번 불렀는데 대답이 없었어요. 생방 중에 PD가 자리를 비울 순 없으니까, 막내를 보낸 겁니다." },
      { id: "s5", show: ["f:seoRec", "ch:2"], text: "그 녹음은 어제 저녁에 도윤이랑 둘이 스튜디오에서 따 놓은 겁니다. 오늘 방송용으로요.", press: "기록이요? 따로 안 남겼어요. 그냥 둘이서 금방 땄습니다.", contra: ["e_weather", "e_archive", "e_hrnote", "e_rainnote"], brk: "(서민재의 얼굴이 굳는다.)\n\n…어제 딴 게 아니라는 건 인정하죠. 예전 방송분을 다시 쓴 겁니다. 도윤이가 그러자고 했어요. 이제 와서 확인할 방법은 없겠지만.", sets: ["seoOld"] },
      { id: "s6", show: ["ch:3"], text: "감사요? 협찬 정산 관행 문제예요. 저랑 도윤이는 아무 문제 없었습니다. 형 동생 하던 사이예요.", press: "도윤이가 감사팀에 뭘 말하려 했는지 저는 모릅니다. 관심도 없고요.", contra: ["e_ledger", "e_letter", "e_planner"], brk: "(긴 침묵. 서민재가 처음으로 시선을 피한다.)\n\n…그 USB, 어디서 찾았습니까.", sets: ["seoMotive"] }
    ] },

  { id: "ha", name: "오하린", age: 34, role: "구성작가", hue: 330,
    intro: "7년 동안 한도윤의 원고를 써 온 작가. 눈가가 빨갛다. 묻기도 전에 \"저 아니에요\"라고 말했다.",
    motive: [["f:haMotive", "피해자가 그녀의 원고를 자기 이름으로 책으로 내려 했다."]],
    st: [
      { id: "h1", text: "01시 46분에 스튜디오에서 나와서 바로 퇴근했어요. 집에서 잤고, 방송도 안 들었어요.", press: "택시 타고 갔어요. 영수증이요? 안 받았어요.", contra: ["e_cafe"], brk: "…네, 집에 안 갔어요. 1층 카페에 있었어요. 방송 끝나면 다시 얘기하려고요.\n\n그런데 02시 15분에 카페 라디오에서 그 사람 목소리가 나왔는데… 이상했어요. 그거 제가 쓴 원고예요. 11월 16일, 비 오던 날 방송분. 토씨 하나 안 틀리고 똑같았어요. 왜 그게 오늘 나오는지, 무서워서 아무 말도 못 했어요.", gives: ["e_hrnote"], sets: ["dateKnown"] },
      { id: "h2", text: "다툰 건 맞아요. 그 사람이 제가 7년 동안 쓴 원고를 자기 이름으로 책을 낸대요. 스카프는 그때 두고 나온 거예요.", press: "미웠죠. 죽도록. 그래도… 사람을 죽이진 않아요. 그 사람 목소리 없으면 제 글은 아무 데도 못 가요.", pSets: ["haMotive"] },
      { id: "h3", show: ["ch:2"], text: "트로피요? 손도 안 댔어요. 그 사람 상패 같은 건 쳐다보기도 싫었으니까.", press: "왜 자꾸 트로피 얘길 하세요? 그걸로… 그런 거예요?", contra: ["e_print"], brk: "…만졌어요. 다투다가 홧김에 집어 들었어요. 그런데 바로 내려놨어요!\n\n01시 46분에 나올 때 그 사람 멀쩡했어요. 엘리베이터에서 오프닝 멘트 하는 목소리도 들었다고요. 첫눈이라고, 좋아하던 목소리.", sets: ["haTrophy"] }
    ] },

  { id: "choi", name: "최강석", age: 51, role: "송출 엔지니어", hue: 40,
    intro: "25년차 엔지니어. 작업복에서 땜납 냄새가 난다. 질문보다 송신기 걱정을 먼저 한다.",
    motive: [["f:choiMotive", "작년 방송 사고 책임을 뒤집어쓰고 승진에서 밀렸다. 피해자의 진술 때문이었다."]],
    st: [
      { id: "c1", text: "02시쯤 송신기 경보가 울려서 4층 송신실로 올라갔어요. 계속 거기서 경보 잡고 있었습니다.", press: "희한한 경보였어요. 'LINE TEST FAIL'. 고장이 아니라 테스트 신호가 문제였는데, 그게 어디서 들어왔는지는 송신실 로그를 보면 나와요." },
      { id: "c3", text: "도윤 씨랑요? 작년에 제 승진을 그 양반이 막았죠. 방송 사고를 전부 제 탓으로 돌려서. 그게 살인 동기가 됩니까?", press: "원망은 했죠. 근데 저는 송신기 소리 들으면서 늙은 사람이에요. 사람 머리를 칠 손은 없어요.", pSets: ["choiMotive"] },
      { id: "c2", show: ["ch:2"], text: "02시 20분에 PD가 잡음 난다고 불러서 부조정실에 갔어요. 5분 있다 나왔고, 별일 없었어요. 도윤 씨는 통화 중이었고.", press: "블라인드가 내려져 있어서 스튜디오 안은 못 봤어요. 소리는 잘 나가고 있었고요.", contra: ["e_phonelog", "e_hrnote", "e_rainnote"], brk: "통화 중이 아니었다고요? …잠깐만.\n\n그러고 보니 그때 콘솔에서 CH1, DJ 마이크 페이더가 바닥까지 내려가 있었어요. 소리는 CH7, 재생 덱에서 나가고 있었고. 이상하다 싶었는데 PD가 '미리 따 둔 거야' 하길래 넘어갔죠.\n\n콘솔 로그, 지금 바로 뽑아 드리겠습니다.", gives: ["e_console"] },
      { id: "c4", show: ["ch:2"], text: "송신실 설비 패널이요? 제 카드 없인 못 열어요. 볼 것도 없을 겁니다.", press: "…필요하시면 가져가세요. 문이란 문은 다 기록이 남으니까. 방음문까지요.", pSets: ["keycard"] }
    ] },

  { id: "yoon", name: "윤세아", age: 24, role: "막내 FD", hue: 160,
    intro: "입사 8개월차 FD. 시신을 처음 발견했다. 담요를 두른 채 아직 손을 떨고 있다.",
    motive: [],
    st: [
      { id: "y1", text: "02시 38분에 PD님이 커피 갖다 드리라고 하셨어요. 노크해도 대답이 없어서 들어갔더니… 선배님이 콘솔에 엎드려 계셨어요.", press: "비명을 지르니까 PD님이 1분쯤 뒤에 복도로 뛰어 들어오셨어요. 그런데 이상했어요. 선배님한테 먼저 안 가시고… 연결문부터 쳐다보셨어요. 문이 잘 닫혔는지 확인하는 것처럼.", pSets: ["yoonDoor"] },
      { id: "y2", text: "그 전엔 3층 휴게실에서 자막 작업했어요. 스피커로 방송 들으면서요. 별일 없었어요.", press: "아, 하나 있어요. 02시 15분쯤 선배님이 '비가 추적추적 온다'고 하셨어요. 창밖엔 눈이 펑펑 오는데. 오프닝 땐 첫눈이라고 좋아하셨으면서… 실수하셨나 했어요.", pGives: ["e_rainnote"] },
      { id: "y3", show: ["ch:3"], text: "PD님은 좋은 분이에요. 지난주에도 선배님 목 상태 걱정하시면서 예전 방송 파일을 정리해 두자고 하셨어요.", press: "11월 방송분 중에서 전화 연결 코너만 따로 모아 달라고 하셨어요. 왜 전화 코너만인지는… 여쭤보지 못했어요.", pSets: ["yoonFiles"] }
    ] }
],

/* ───────── 중간 추리 ───────── */
checkpoints: {
  1: { need: ["ev:e_phonelog", "ev:e_air"], qs: [
    { q: "02시 15분 '청취자 전화 연결'의 정체는?", opts: ["실제 생방송 통화였다", "미리 녹음된 음성을 재생한 것이다", "누군가 DJ 목소리를 흉내 냈다"], a: 1 },
    { q: "그걸 가장 직접적으로 보여 주는 증거는?", ev: true, a: ["e_phonelog"] },
    { q: "한도윤이 살아 있었다고 확실히 말할 수 있는 마지막 순간은?", opts: ["01:58 블라인드 문자", "02:00 오프닝 생방송", "02:15 청취자 통화", "02:31 사연 낭독"], a: 1 }
  ] },
  2: { need: ["ev:e_door", "ev:e_console"], qs: [
    { q: "한도윤의 실제 사망 시각은?", opts: ["01:46 이전", "02:04 ~ 02:09", "02:15 ~ 02:23", "02:31 ~ 02:40"], a: 1 },
    { q: "범인이 스튜디오에 들어간 경로는?", opts: ["복도 쪽 스튜디오 문", "부조정실 연결 방음문", "비상계단", "천장 점검구"], a: 1 },
    { q: "그 시각, 그 경로를 쓸 수 있었던 유일한 사람은?", opts: ["오하린", "서민재", "최강석", "윤세아"], a: 1 },
    { q: "그 사람만 가능했다는 근거가 되는 증거는?", ev: true, a: ["e_cctv"] }
  ] }
},

/* ───────── 최후의 심문 ───────── */
finale: [
  { say: "좋아요. 연결문을 연 건 인정하죠. 큐시트를 건넸을 뿐입니다. 도윤이는 그때 멀쩡했어요. 내가 나올 때까지 웃고 있었다고요.", a: ["e_console"], ok: "\"그가 멀쩡했다면, 02시 04분 이후로 왜 마이크가 한 번도 켜지지 않았습니까? 오프닝 때 첫눈 얘기를 하던 사람이, 그 뒤로 40분 동안 단 한 마디도요.\"" },
  { say: "녹음을 튼 건 도윤이 부탁이었어요. 내가 몰래 준비한 게 아니에요. 그날 그 자리에서 급하게 고른 겁니다.", a: ["e_archive", "e_planner"], ok: "\"급하게 골랐다고요? 당신 계정으로 방송 30분 전에 내려받았고, 하루 전 다이어리엔 '비 얘기 괜찮나?'라고 써 뒀더군요.\"" },
  { say: "블라인드도, 경보도 다 우연입니다. 오늘따라 일이 꼬였을 뿐이에요.", a: ["e_alarm"], ok: "\"02시 01분, 엔지니어를 4층으로 불러 올린 경보는 부조정실 콘솔에서 보낸 테스트 신호였습니다. 블라인드를 내리고, 목격자를 치우고, 문을 연 겁니다.\"" },
  { say: "날 의심하는 이유가 뭡니까? 난 도윤이를 죽일 이유가 하나도 없어요. 십 년을 같이 일했어요.", a: ["e_ledger", "e_letter"], ok: "\"1억 2천4백만 원. 승인자 서민재. 한도윤은 이틀 뒤 수요일, 이걸 들고 감사팀에 가려 했습니다.\"" },
  { say: "다 정황이잖아요. 내 손에 피 한 방울이라도 묻은 걸 봤습니까?", a: ["e_wipes"], ok: "\"당신 자리 옆 휴지통 바닥, 컵 홀더 종이에 싸 둔 물티슈. 루미놀 양성, 한도윤의 피입니다.\"" }
],

accuse: [
  { q: "범인은 누구인가?", opts: ["서민재", "오하린", "최강석", "윤세아"], a: 0 },
  { q: "동기는?", opts: ["원고 표절 다툼", "승진 방해에 대한 원한", "협찬금 횡령 은폐", "말다툼 끝의 우발적 범행"], a: 2 },
  { q: "범인의 알리바이 트릭은?", opts: ["11월 16일 방송 녹음을 02:15에 틀어 피해자가 살아 있는 것처럼 꾸몄다", "사연자 김지수가 공범으로 가짜 통화를 했다", "CCTV 시각을 30분 늦게 조작했다"], a: 0 }
],

confession: [
  "서민재는 한참 동안 콘솔 쪽 유리창을 바라보았다. 블라인드는 이제 올라가 있었다.",
  "\"도윤이는 수요일에 다 말하겠다고 했어요. 형 미안하다고, 근데 이건 아니라고. 그 말을 웃으면서 하더라고요. 방송 들어가기 직전에.\"",
  "\"첫 곡 나가는 5분이면 충분하다고 생각했어요. 그다음엔 그 녀석 목소리가 알아서 알리바이가 돼 줄 테니까. 12년 동안 수만 명이 믿은 목소리니까.\"",
  "\"…비 얘기만 빼면 완벽했는데. 하필 오늘, 첫눈이 올 줄은.\"",
  "새벽 다섯 시 오십 분. 한강FM 93.7은 〈굿모닝 FM〉 대신 한도윤의 2014년 첫 방송을 다시 내보냈다. 창밖엔 아직 눈이 내리고 있었다."
],

badEnd: [
  "당신이 지목한 사람이 수갑을 찼다. 서민재 PD는 침통한 얼굴로 기자들 앞에 섰다.",
  "\"도윤이는 마지막까지 생방송으로 청취자와 통화했습니다. 그게 그 녀석다운 마지막이었어요.\"",
  "그 '마지막 통화'가 11월의 비 오던 밤의 녹음이라는 걸 아는 사람은, 이제 그 혼자뿐이다."
],

timeline: [
  { t: "01:30", req: ["ev:e_phone"], text: "오하린 → 한도윤 메시지: \"책 얘기, 오늘 끝장 봐야겠어.\"" },
  { t: "01:31", req: ["ev:e_archive"], text: "seo.minjae 계정, 11월 16일 전화 코너 녹음 내려받음", hot: 1 },
  { t: "01:40", req: ["ev:e_phone"], text: "한도윤에게 감사팀 메일: 12/9 면담 확정, 협찬금 자료 지참" },
  { t: "01:46", req: ["ev:e_cctv"], text: "오하린 스튜디오 B 퇴실" },
  { t: "01:55", req: ["ev:e_cctv"], text: "서민재 부조정실 입실" },
  { t: "01:58", req: ["ev:e_phone"], text: "한도윤 → 서민재: \"형, 블라인드 왜 내렸어요?\"" },
  { t: "02:00", req: ["ev:e_air"], text: "오프닝 생방송. \"첫눈이 오고 있어요.\" (DJ 생존 확실)" },
  { t: "02:01", req: ["ev:e_alarm"], text: "부조정실발 테스트 신호로 송신기 경보, 최강석 4층으로", hot: 1 },
  { t: "02:04", req: ["ev:e_console"], text: "DJ 마이크(CH1) OFF. 이후 다시 켜지지 않음", hot: 1 },
  { t: "02:05", req: ["ev:e_door"], text: "연결 방음문 열림 (02:08:57 닫힘)", hot: 1 },
  { t: "02:12", req: ["ev:e_cafe"], text: "오하린, 1층 카페에서 주문" },
  { t: "02:15", req: ["ev:e_air"], alt: ["ev:e_console"], text: "'청취자 통화' 송출. \"비가 추적추적 와요.\"", altText: "CH7 재생 덱으로 11월 16일 녹음 송출 (가짜 생존 신호)" },
  { t: "02:20", req: ["ev:e_cctv"], text: "최강석 부조정실 입실 (02:26 퇴실)" },
  { t: "02:31", req: ["ev:e_air"], text: "사연 낭독 자리에 무음 4초, 이어 비상 음악" },
  { t: "02:38", req: [], text: "서민재가 윤세아에게 커피 심부름을 시킴" },
  { t: "02:40", req: [], text: "윤세아, 시신 발견" }
],

hints: {
  1: [
    ["!seen:studio.body", "스튜디오 B의 시신부터 살펴보자."],
    ["!ev:e_air", "부조정실에 오늘 방송 녹음(에어체크)이 남아 있을 것이다."],
    ["!ev:e_phonelog", "02:15 통화가 진짜였다면, 전화가 걸려 온 기록이 있어야 한다. 부조정실 장비를 보자."],
    ["!ev:e_phone", "피해자 휴대폰은 잠겨 있다. '우리가 시작한 날'. 트로피에 새겨진 날짜를 보자."],
    ["!brk:s2", "서민재의 '생방송 통화' 증언에 착신 기록을 내밀어 보자."],
    ["!ev:e_cafe", "오하린은 퇴근했다고 했다. 1층 로비는 다 둘러봤나?"],
    ["", "수사 노트에서 제1장의 결론을 내릴 수 있다."]
  ],
  2: [
    ["!brk:h3", "지문 감식 결과를 오하린에게 보여 주자."],
    ["!f:dateKnown", "02:15의 목소리가 '언제의 방송'인지 아는 사람이 있다. 오하린의 '집에서 잤다'는 말은 사실일까? 카페 기록을 내밀어 보자."],
    ["!ev:e_archive", "지하 자료실 서버에서 방송일로 검색할 수 있다."],
    ["!f:keycard", "4층 설비 패널은 최강석의 카드가 있어야 열린다. 그에게 패널에 대해 물어보자."],
    ["!ev:e_door", "송신실 설비 패널을 열어 보자. 방음문에도 센서가 있다."],
    ["!ev:e_console", "최강석은 02:20에 콘솔을 직접 봤다. '통화 중이었다'는 그의 말에 착신 기록을 내밀어 보자."],
    ["", "수사 노트에서 제2장의 결론을 내릴 수 있다."]
  ],
  3: [
    ["!ev:e_memo", "스튜디오 B에 걸린 도윤의 코트를 다시 보자."],
    ["!ev:e_ledger", "큐시트 곡명의 첫 글자를 이어 읽어 보자. 그리고 매일 밤 모두가 찾아오는 '주소'는?"],
    ["!ev:e_wipes", "감식팀이 부조정실 정밀 수색을 마쳤다."],
    ["!ev:e_planner", "5층 제작국, 서민재의 책상."],
    ["!ev:e_alarm", "4층 송신실 경보 로그를 아직 보지 않았다."],
    ["", "준비가 됐다. 수사 노트에서 최후의 심문을 시작하자."]
  ]
},

finaleNeed: ["ev:e_ledger", "ev:e_wipes", "ev:e_alarm", "ev:e_console"],

/* ───────── 에어체크 (파형 재생) ───────── */
kinds: { air: (() => {
  const AIR = [
    {a:0,b:4,k:"live",tc:"02:00:05",l:"오프닝 (생방송)",t:"한도윤: \"새벽 두 시, 아직 잠들지 못한 당신에게. 〈새벽 두 시의 편지〉 한도윤입니다. 창밖을 한번 보세요. 첫눈이 오고 있어요. 올해 첫눈이네요. 오늘 밤 첫 곡은 제가 직접 골랐습니다.\""},
    {a:4,b:9,k:"music",tc:"02:04:10",l:"M1 〈사월의 창〉",t:"(음악 4분 58초)"},
    {a:9,b:13,k:"music",tc:"02:09:08",l:"M2 〈물고기자리〉",t:"(음악 3분 50초)"},
    {a:13,b:15,k:"cm",tc:"02:13:00",l:"광고",t:"(광고 2분)"},
    {a:15,b:23,k:"call",tc:"02:15:03",l:"청취자 전화 연결",t:"한도윤: \"부산의 김지수 님, 들리세요? 반가워요. …여긴 지금 비가 추적추적 와요. 이런 밤엔 우산보다 사람이 필요하죠.\"\n김지수: \"네, 부산도 비가 와요. 비 오는 날엔 꼭 이 방송을 들어요.\"\n(배경에 희미한 테이프 잡음)"},
    {a:23,b:27,k:"music",tc:"02:23:05",l:"M3 〈함박눈 오는 밤〉",t:"(음악)"},
    {a:27,b:31,k:"music",tc:"02:27:00",l:"M4 〈칠월의 바다〉",t:"(음악)"},
    {a:31,b:31.6,k:"dead",tc:"02:31:10",l:"무음",t:"(4초간 무음. 사연 낭독이 있어야 할 자리)"},
    {a:31.6,b:40,k:"fill",tc:"02:31:14",l:"비상 음악",t:"(방송 사고 대비용 연주곡이 반복된다)"}
  ];
  const AIRC = {live:"#a9dcec",music:"#7d6a9e",cm:"#6b5560",call:"#ffab98",dead:"#3a2430",fill:"#5a4a52"};
  const $ = s => document.querySelector(s), E = () => window.ENGINE;
  let airT = 0, raf = null, src = null;
  function noise(k){
    const G = E(); if(!G.snd()) return; const a = G.ac(); if(!a) return;
    if(src){ try{ src.stop(); }catch(e){} }
    const s = a.createBufferSource(); s.buffer = G.noiseBuf(a,2); s.loop = true;
    const f = a.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = {live:900,call:1400,music:500,cm:700,dead:100,fill:400}[k]; f.Q.value = k==="call"?4:1.2;
    const g = a.createGain(); g.gain.value = k==="dead"?0:.25;
    if(k==="live"||k==="call"){ const lfo = a.createOscillator(), lg = a.createGain(); lfo.frequency.value = 4.5; lg.gain.value = .2; lfo.connect(lg).connect(g.gain); lfo.start(); }
    s.connect(f).connect(g).connect(a.destination); s.start(); src = s;
    setTimeout(()=>{ if(src===s && !raf){ try{ s.stop(); }catch(e){} } }, 1600);
  }
  function stop(){ if(raf){ cancelAnimationFrame(raf); raf = null; } if(src){ try{ src.stop(); }catch(e){} src = null; } }
  return {
    wide: true,
    html(){ return `<div class="air-fig" id="airFig"><canvas id="airCv"></canvas></div>
      <div class="air-legend">${[["live","생방송"],["music","음악"],["call","전화 연결"],["cm","광고"],["fill","비상 음악"]].map(([k,l])=>`<span><i style="background:${AIRC[k]}"></i>${l}</span>`).join("")}</div>
      <div class="row"><button class="btn sm" id="airPlay">재생</button><span class="small">파형을 눌러 원하는 구간을 들을 수 있다</span></div>
      <div class="air-now" id="airNow"></div>`; },
    init(){
      const cv = $("#airCv"), fig = $("#airFig");
      const draw = () => {
        if(!cv.isConnected) return false;
        const W = fig.clientWidth, H = fig.clientHeight, dpr = devicePixelRatio||1;
        cv.width = W*dpr; cv.height = H*dpr; const x = cv.getContext("2d"); x.scale(dpr,dpr);
        x.clearRect(0,0,W,H);
        let seed = 7; const rnd = () => (seed = (seed*16807)%2147483647)/2147483647;
        for(let px=0; px<W; px+=2){
          const m = px/W*40, s = AIR.find(g=>m>=g.a && m<g.b) || AIR[AIR.length-1];
          let amp = {live:.55,music:.8,cm:.6,call:.5,dead:.02,fill:.35}[s.k];
          if(s.k==="live"||s.k==="call") amp *= (Math.sin(px*.21)*.5+.6)*(rnd()*.6+.5);
          else amp *= rnd()*.35+.65;
          const h = amp*(H-28)/2;
          x.fillStyle = AIRC[s.k]; x.globalAlpha = m <= airT ? 1 : .55; x.fillRect(px, H/2-h-6, 1.5, h*2);
        }
        x.globalAlpha = 1; x.fillStyle = "#bba5ae"; x.font = "11px 'IBM Plex Mono',monospace";
        [0,10,20,30,40].forEach(m=>{ const px = Math.min(W-34, m/40*W+3); x.fillText("02:"+String(m).padStart(2,"0"), px, H-4); });
        const ph = airT/40*W; x.fillStyle = "#f4ebe8"; x.fillRect(ph-1,0,2,H-16);
        return true;
      };
      new ResizeObserver(draw).observe(fig);
      const show = () => { const s = AIR.find(g=>airT>=g.a && airT<g.b) || AIR[AIR.length-1]; $("#airNow").innerHTML = `<div class="tc">${s.tc} · ${s.l}</div><p>${s.t.replace(/\n/g,"<br>")}</p>`; draw(); return s; };
      fig.onclick = ev => { const r = fig.getBoundingClientRect(); airT = (ev.clientX-r.left)/r.width*40; noise(show().k); };
      $("#airPlay").onclick = () => {
        if(raf){ stop(); $("#airPlay").textContent = "재생"; return; }
        $("#airPlay").textContent = "정지"; let last = performance.now(), lastK = "";
        const step = now => { if(!cv.isConnected){ stop(); return; } airT += (now-last)/1000*1.1; last = now; if(airT>=40){ airT = 40; stop(); $("#airPlay").textContent = "재생"; show(); return; }
          const s = show(); if(s.k!==lastK){ lastK = s.k; noise(s.k); } raf = requestAnimationFrame(step); };
        raf = requestAnimationFrame(step);
      };
      show();
    },
    stop
  };
})() },

/* ───────── 지도: 방송국 단면도 ───────── */
mapSVG(S, H){
  let snow = "";
  for(let i=0;i<46;i++){ const x = (i*137)%640, d = 6+(i%5)*2, r = 1+(i%3)*.6, ox = (i%2?8:-8);
    snow += `<circle cx="${x}" cy="${(i*53)%320}" r="${r}" fill="#eef4f7" opacity="${.35+(i%4)*.15}">${H.reduce?"":`<animate attributeName="cy" from="-6" to="320" dur="${d}s" begin="-${(i*0.73)%d}s" repeatCount="indefinite"/><animate attributeName="cx" values="${x};${x+ox};${x}" dur="${d/2}s" repeatCount="indefinite"/>`}</circle>`; }
  const floorY = {"5F":40,"4F":96,"3F":152,"2F":208,"1F":264,"B1":336};
  let out = `<svg viewBox="0 0 640 400" role="img" aria-label="방송국 건물 단면도">
    <defs><pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" stroke="#3a2430" stroke-width="3"/></pattern>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#140a10"/><stop offset="1" stop-color="#22141b"/></linearGradient></defs>
    <rect width="640" height="400" fill="url(#sky)"/>
    ${snow}
    <rect x="0" y="322" width="640" height="78" fill="#120a0e"/>
    <rect x="0" y="318" width="640" height="5" fill="#e9eef2" opacity=".85"/>
    <rect x="96" y="22" width="488" height="300" fill="#2a1820" stroke="#55344a"/>
    <rect x="96" y="330" width="488" height="62" fill="#22141b" stroke="#55344a"/>
    <rect x="92" y="16" width="496" height="8" fill="#e9eef2" opacity=".85"/>
    <line x1="520" y1="16" x2="520" y2="-4" stroke="#bba5ae" stroke-width="2"/><circle cx="520" cy="-2" r="3" fill="#ffab98"><animate attributeName="opacity" values="1;.2;1" dur="2.4s" repeatCount="indefinite"/></circle>`;
  Object.entries(floorY).forEach(([f,y])=>{ out += `<text x="${f==="B1"?60:62}" y="${y+30}" fill="#8a7280" style="font:500 13px 'IBM Plex Mono',monospace">${f}</text>`; });
  out += H.room("office",110,40,460) + H.room("trans",110,96,460)
    + H.room("waiting",110,152,104) + H.room("studio",220,152,116) + H.room("control",342,152,116) + H.room("lounge",464,152,106)
    + `<rect x="110" y="208" width="460" height="48" fill="url(#hatch)" stroke="#3a2430"/><text x="340" y="237" text-anchor="middle" fill="#8a7280" style="font:13px 'IBM Plex Sans KR',sans-serif">공개홀 · 공사 중</text>`
    + H.room("lobby",110,264,460) + H.room("archive",110,336,460);
  out += `<rect x="335" y="166" width="8" height="22" fill="${S.f.includes("knowDoor")?"#a9dcec":"#55344a"}" rx="1"><title>연결 방음문</title></rect>
    <circle cx="282" cy="203" r="3" fill="#ffab98"/><text x="290" y="206" fill="#8a7280" style="font:10px 'IBM Plex Mono',monospace">CCTV</text>`;
  return out + `</svg>`;
},

/* ───────── 메인 화면 표지: 눈 + 주파수 다이얼 ───────── */
cover(x, W, H, t, st){
  const rd = window.ENGINE && window.ENGINE.reduce;
  if(!st.f){ st.f = Array.from({length:80}, ()=>({x:Math.random(), y:Math.random(), r:Math.random()*1.7+.4, s:Math.random()*.4+.15, w:Math.random()*6.28})); st.t0 = t; }
  const g = x.createLinearGradient(0,0,0,H); g.addColorStop(0,"#2c1822"); g.addColorStop(1,"#160c11");
  x.fillStyle = g; x.fillRect(0,0,W,H);
  const pad = 22, base = H*.78, X = v => pad + (v-88)/20*(W-pad*2);
  x.strokeStyle = "#55344a"; x.fillStyle = "#8a7280"; x.font = "11px 'IBM Plex Mono',monospace"; x.textAlign = "center";
  for(let v=88; v<=108; v+=.5){ const big = v%2===0; x.lineWidth = big?1.4:1; x.beginPath(); x.moveTo(X(v), base); x.lineTo(X(v), base-(big?16:8)); x.stroke(); if(big) x.fillText(v, X(v), base+16); }
  const el = (t - st.t0)/1000, target = 93.7;
  const nd = rd ? target : target + (el < 3 ? (3-el)/3*6*Math.cos(el*2.2) : Math.sin(el*1.3)*.05);
  x.fillStyle = "#ffab98"; x.fillRect(X(nd)-1, base-34, 2.5, 40);
  x.fillStyle = "#a9dcec"; x.font = "500 12px 'IBM Plex Mono',monospace"; x.fillText(nd.toFixed(1)+" MHz", X(nd), base-42);
  x.fillStyle = "#eef4f7";
  st.f.forEach(f=>{ if(!rd){ f.y += f.s/H*2.4; f.w += .01; } if(f.y>1) f.y = 0; x.globalAlpha = .25+f.r/4; x.beginPath(); x.arc(((f.x*W + Math.sin(f.w)*12)%W+W)%W, f.y*H, f.r, 0, 6.283); x.fill(); });
  x.globalAlpha = 1;
}
});
