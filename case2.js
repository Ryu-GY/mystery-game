/* 밀물의 알리바이 — 사건 데이터
   조건 문자열: "ev:id" 증거 보유, "f:flag" 플래그, "ch:n" n장 이상, "chmax:n" n장 이하, "brk:sid" 해당 증언 격파
   시각(min)은 8월 13일 00:00 기준 분. 전날 밤은 1320(22:00)처럼 1440을 넘겨 적는다. */
(() => {

/* 물 높이 모델: 저조 23:05(0.2m) · 고조 05:20(4.2m) · 저조 11:35. 노두길은 0.8m 아래에서만 열린다. */
const tideAt = t => 2.2 - 2 * Math.cos(2 * Math.PI * (t + 55) / 750);
const GATE = 0.8;
const hhmm = (m, sec) => { m = ((m % 1440) + 1440) % 1440; const h = Math.floor(m / 60), mi = Math.floor(m % 60), s = Math.round((m % 1) * 60);
  return String(h).padStart(2, "0") + ":" + String(mi).padStart(2, "0") + (sec ? ":" + String(s % 60).padStart(2, "0") : ""); };
const reduce = () => window.ENGINE && window.ENGINE.reduce;

/* 결정론적 난수 */
const rng = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

/* ── 프레임 뷰어 (타임랩스 두 종류가 같이 쓴다) ── */
function viewer(cfg){
  let i = 0, raf = null;
  const N = Math.round((cfg.to - cfg.from) / cfg.step);
  const at = k => cfg.from + k * cfg.step;
  const cap = m => cfg.caps.find(c => m >= c[0] && m < c[1]) || cfg.caps[cfg.caps.length - 1];
  const q = s => document.getElementById(cfg.id + s);
  function draw(){
    const cv = q("Cv"); if(!cv || !cv.isConnected) return false;
    const dpr = devicePixelRatio || 1, W = cv.clientWidth, H = cv.clientHeight;
    if(cv.width !== Math.round(W * dpr)){ cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
    const x = cv.getContext("2d"); x.setTransform(dpr, 0, 0, dpr, 0, 0);
    const m = at(i); cfg.draw(x, W, H, m);
    x.fillStyle = "rgba(0,0,0,.55)"; x.fillRect(8, H - 28, 92, 20);
    x.fillStyle = "#f2efe6"; x.font = "500 12px 'IBM Plex Mono',monospace"; x.textAlign = "left"; x.fillText(hhmm(m, true), 14, H - 13);
    const c = cap(m); q("Now").innerHTML = `<div class="tc">${hhmm(m, true)} · 프레임 ${i + 1} / ${N + 1}</div><p>${c[2]}</p>`;
    q("R").value = i;
    return true;
  }
  return {
    wide: true,
    html(){
      return `<div class="frame-fig"><canvas id="${cfg.id}Cv"></canvas></div>
        <div class="scrub-row"><button class="btn sm" id="${cfg.id}P" aria-label="이전 프레임">◀</button>
        <input class="scrub" type="range" id="${cfg.id}R" min="0" max="${N}" step="1" value="0" aria-label="프레임 시각">
        <button class="btn sm" id="${cfg.id}N" aria-label="다음 프레임">▶</button><button class="btn sm" id="${cfg.id}Pl">재생</button></div>
        <div class="jumps">${cfg.caps.map((c, k) => `<button class="btn sm" data-jump="${k}">${hhmm(c[0], c[0] % 1 !== 0)}</button>`).join("")}</div>
        <div class="air-now" id="${cfg.id}Now"></div>`;
    },
    init(){
      i = 0; draw();
      const stopPlay = () => { if(raf){ cancelAnimationFrame(raf); raf = null; } const b = q("Pl"); if(b) b.textContent = "재생"; };
      q("R").oninput = e => { stopPlay(); i = +e.target.value; draw(); };
      q("P").onclick = () => { stopPlay(); i = Math.max(0, i - 1); draw(); };
      q("N").onclick = () => { stopPlay(); i = Math.min(N, i + 1); draw(); };
      document.querySelectorAll("[data-jump]").forEach(b => b.onclick = () => { stopPlay(); i = Math.round((cfg.caps[+b.dataset.jump][0] - cfg.from) / cfg.step); draw(); });
      q("Pl").onclick = () => {
        if(raf){ stopPlay(); return; }
        if(i >= N) i = 0;
        q("Pl").textContent = "정지"; let acc = 0, last = performance.now();
        const step = now => { acc += (now - last) * cfg.speed; last = now;
          while(acc >= 1){ acc -= 1; i++; }
          if(i >= N){ i = N; draw(); stopPlay(); return; }
          if(!draw()){ raf = null; return; } raf = requestAnimationFrame(step); };
        raf = requestAnimationFrame(step);
      };
      new ResizeObserver(() => draw()).observe(q("Cv"));
    },
    stop(){ if(raf){ cancelAnimationFrame(raf); raf = null; } }
  };
}

function stars(x, W, H, seed, n, drift, maxY){
  const r = rng(seed);
  for(let k = 0; k < n; k++){
    const sx = ((r() * W * 1.4 + drift) % (W * 1.4) + W * 1.4) % (W * 1.4) - W * .2, sy = r() * maxY, sr = r() * 1.3 + .3;
    x.globalAlpha = .35 + r() * .6; x.fillStyle = "#f4f1e6"; x.beginPath(); x.arc(sx, sy, sr, 0, 6.283); x.fill();
  }
  x.globalAlpha = 1;
}
function meteor(x, W, H, seed, maxY, chance){
  const r = rng(seed * 7 + 3); r();
  if(r() > chance) return;
  const sx = W * (.25 + r() * .7), sy = maxY * r() * .6, len = 40 + r() * 70, ang = .5 + r() * .35;
  const g = x.createLinearGradient(sx, sy, sx - Math.cos(ang) * len, sy + Math.sin(ang) * len);
  g.addColorStop(0, "rgba(255,255,255,0)"); g.addColorStop(1, "rgba(220,245,255,.95)");
  x.strokeStyle = g; x.lineWidth = 1.6; x.beginPath(); x.moveTo(sx, sy); x.lineTo(sx - Math.cos(ang) * len, sy + Math.sin(ang) * len); x.stroke();
}

/* 전망대 카메라: 22:00 ~ 02:48, 30초 간격 */
const LAPSE_CAPS = [
  [1320, 1409, "별이 빽빽하다. 몇 분마다 유성이 긋는다. 아래 가장자리에 난간과, 망원경을 들여다보는 권태주의 뒷모습. 빨간 작업등이 난간을 물들인다."],
  [1409, 1425, "실루엣이 둘이다. 한 사람이 팔을 크게 휘두른다. 말다툼처럼 보인다."],
  [1425, 1453.5, "다시 권태주 혼자. 망원경 앞을 지키고 있다."],
  [1453.5, 1454, "권태주가 고개를 돌린다. 계단 쪽을 보는 것 같다. 누가 올라온 걸까."],
  [1454, 1456.5, "아래 가장자리가 비었다. 별과 난간뿐이다."],
  [1456.5, 1457, "구도가 갑자기 바뀐다. 수평선이 낮아지고 난간이 화면 밖으로 밀려났다. 누군가 카메라를 옮겼다."],
  [1457, 1590, "빨간 빛이 사라졌다. 이후 두 시간 넘게 별과 유성만. 사람은 한 번도 비치지 않는다."],
  [1590, 1607.5, "수평선이 조금씩 기운다. 1°, 3°, 6°, 11°… 한 번에 넘어진 게 아니라 아주 천천히 기울고 있다."],
  [1607.5, 1608.1, "마지막 프레임. 화면이 옆으로 누운 채 전망대 바닥을 비춘다."]
];
function person(x, cx, base, s, opt = {}){
  x.fillStyle = "#050607";
  x.beginPath(); x.arc(cx + (opt.turn ? 5 * s : 0), base - 44 * s, 13 * s, 0, 6.283); x.fill();
  x.beginPath(); x.moveTo(cx - 34 * s, base + 4); x.quadraticCurveTo(cx - 30 * s, base - 30 * s, cx, base - 30 * s); x.quadraticCurveTo(cx + 30 * s, base - 30 * s, cx + 34 * s, base + 4); x.fill();
  if(opt.arm){ x.lineWidth = 9 * s; x.strokeStyle = "#050607"; x.lineCap = "round"; x.beginPath(); x.moveTo(cx + 18 * s, base - 26 * s); x.lineTo(cx + 34 * s + opt.arm * 8, base - 70 * s); x.stroke(); }
}
function drawLapse(x, W, H, m){
  const moved = m >= 1456.5, lamp = m < 1457, fallen = m >= 1607.5;
  if(fallen){
    x.fillStyle = "#1b1f22"; x.fillRect(0, 0, W, H);
    x.strokeStyle = "#262c30"; x.lineWidth = 3;
    for(let k = -H; k < W; k += 26){ x.beginPath(); x.moveTo(k, 0); x.lineTo(k + H * .35, H); x.stroke(); }
    x.fillStyle = "rgba(160,200,210,.06)"; x.beginPath(); x.ellipse(W * .62, H * .55, 60, 26, .3, 0, 6.283); x.fill();
    return;
  }
  const tilt = m >= 1590 ? Math.pow((m - 1590) / 17.5, 2) * 14 : 0;
  x.save(); x.translate(W / 2, H / 2); x.rotate(tilt * Math.PI / 180); x.translate(-W / 2, -H / 2);
  const hz = H * (moved ? .86 : .74);
  const g = x.createLinearGradient(0, -H * .3, 0, hz); g.addColorStop(0, "#04080f"); g.addColorStop(1, "#112433");
  x.fillStyle = g; x.fillRect(-W * .3, -H * .3, W * 1.6, hz + H * .3);
  stars(x, W, H, 11, 150, (m - 1320) * .55, hz - 4);
  meteor(x, W, H, Math.floor(m * 2), hz, .2);
  x.fillStyle = "#03070a"; x.fillRect(-W * .3, hz, W * 1.6, H * .7);
  x.fillStyle = "rgba(140,190,200,.08)"; x.fillRect(-W * .3, hz, W * 1.6, 1.5);
  if(!moved){
    const base = H * 1.02;
    if(m < 1409 || (m >= 1425 && m < 1454)) person(x, W * .36, base, H / 300, {turn: m >= 1453.5});
    if(m >= 1409 && m < 1425){ person(x, W * .33, base, H / 300); person(x, W * .62, base, H / 290, {arm: Math.sin(m * 3)}); }
    const ry = H * .88;
    x.fillStyle = lamp ? "rgba(255,70,50,.16)" : "rgba(0,0,0,0)"; x.fillRect(-W * .3, ry - 30, W * 1.6, H);
    x.fillStyle = lamp ? "#7a2a22" : "#111"; x.fillRect(-W * .3, ry, W * 1.6, 5);
    for(let k = 0; k < 9; k++) x.fillRect(W * k / 8 - 2, ry, 4, H);
  }
  x.restore();
  if(tilt > 0){ x.fillStyle = "rgba(0,0,0,.55)"; x.fillRect(W - 96, 8, 88, 20); x.fillStyle = "#ffc472"; x.font = "500 12px 'IBM Plex Mono',monospace"; x.textAlign = "right"; x.fillText("TILT " + tilt.toFixed(1) + "°", W - 14, 22); }
}

/* 둑 카메라(한여름): 22:10 ~ 01:28, 20초 간격 */
const LEVEE_CAPS = [
  [1330, 1409, "둑에서 바라본 등대. 1km 남짓 떨어진 전망대에 빨간 불빛, 그 앞에 작은 사람 그림자 하나."],
  [1409, 1425, "그림자가 둘."],
  [1425, 1453 + 1 / 3, "다시 하나."],
  [1453 + 1 / 3, 1454, "그림자가 둘. 새로 온 쪽 발치에서 무언가 반짝인다. 빨간 빛을 받은 형광 띠 같다."],
  [1454, 1454 + 1 / 3, "새로 온 그림자가 팔을 높이 치켜든다."],
  [1454 + 1 / 3, 1455, "그림자가 하나만 남았다. 난간 너머로 몸을 숙이고 있다."],
  [1455, 1457, "남은 그림자가 난간 앞에서 무언가를 만지작거린다."],
  [1457, 1460, "빨간 불빛이 꺼졌다. 전망대가 어둠에 묻힌다."],
  [1460, 1480, "등대 아래에서 작은 흰 불빛 하나가 노두길 쪽으로 내려간다. 마을 쪽으로 천천히 멀어진다."],
  [1480, 1528.1, "어둠과 별. 유성만 가끔 지나간다."]
];
function drawLevee(x, W, H, m){
  const sea = H * .64, lamp = m < 1457;
  const g = x.createLinearGradient(0, 0, 0, sea); g.addColorStop(0, "#03070d"); g.addColorStop(1, "#0f2430");
  x.fillStyle = g; x.fillRect(0, 0, W, sea);
  stars(x, W, H, 29, 170, (m - 1330) * .4, sea - 30);
  meteor(x, W, H, Math.floor(m * 3) + 5, sea - 30, .22);
  x.fillStyle = "#02060a"; x.fillRect(0, sea, W, H);
  x.fillStyle = "rgba(150,200,210,.07)"; for(let k = 0; k < 6; k++) x.fillRect(0, sea + 6 + k * 7, W, 1);
  // 섬 능선
  x.fillStyle = "#04080b"; x.beginPath(); x.moveTo(W * .42, sea); x.quadraticCurveTo(W * .62, sea - H * .07, W * .98, sea - H * .03); x.lineTo(W, sea); x.fill();
  // 등대
  const lx = W * .68, top = H * .27, bw = W * .022, tw = W * .014;
  x.beginPath(); x.moveTo(lx - bw, sea - H * .04); x.lineTo(lx - tw, top); x.lineTo(lx + tw, top); x.lineTo(lx + bw, sea - H * .04); x.fill();
  x.fillRect(lx - tw * 2.2, top - 3, tw * 4.4, 3);
  x.fillRect(lx - tw * .8, top - H * .06, tw * 1.6, H * .06 - 3);
  x.beginPath(); x.moveTo(lx - tw * 1.1, top - H * .06); x.lineTo(lx, top - H * .085); x.lineTo(lx + tw * 1.1, top - H * .06); x.fill();
  if(lamp){
    const rg = x.createRadialGradient(lx, top - 8, 1, lx, top - 8, W * .07); rg.addColorStop(0, "rgba(255,80,60,.75)"); rg.addColorStop(1, "rgba(255,60,40,0)");
    x.fillStyle = rg; x.fillRect(lx - W * .08, top - W * .08, W * .16, W * .16);
    const fig = (fx, opt = {}) => { x.save(); x.translate(fx, top - 3); if(opt.lean) x.rotate(.5);
      x.fillStyle = "#010203"; x.fillRect(-1.6, -9, 3.2, 9); x.beginPath(); x.arc(0, -10.5, 1.8, 0, 6.283); x.fill();
      if(opt.arm){ x.strokeStyle = "#010203"; x.lineWidth = 1.4; x.beginPath(); x.moveTo(1, -8); x.lineTo(4, -15); x.stroke(); }
      if(opt.glint){ x.fillStyle = "#e9ff9a"; x.fillRect(-2, -1.6, 4, 1.4); }
      x.restore(); };
    const one = lx - tw * 1.3;
    if(m < 1409 || (m >= 1425 && m < 1453 + 1 / 3)) fig(one);
    else if(m < 1425) { fig(one); fig(lx + tw * 1.2); }
    else if(m < 1454) { fig(one); fig(lx + tw * 1.2, {glint: true}); }
    else if(m < 1454 + 1 / 3) { fig(one); fig(lx + tw * 1.2, {arm: true, glint: true}); }
    else if(m < 1455) fig(lx - tw * .2, {lean: true, glint: true});
    else fig(lx + tw * .3, {glint: true});
  }
  if(m >= 1460 && m < 1480){
    const p = (m - 1460) / 20, px = lx - p * W * .5, py = sea - H * .03 + p * H * .02;
    const rg = x.createRadialGradient(px, py, 0, px, py, 7); rg.addColorStop(0, "rgba(255,255,240,1)"); rg.addColorStop(1, "rgba(255,255,240,0)");
    x.fillStyle = rg; x.beginPath(); x.arc(px, py, 7, 0, 6.283); x.fill();
  }
  // 둑 전경
  x.fillStyle = "#0b0a07"; x.beginPath(); x.moveTo(0, H * .86); x.quadraticCurveTo(W * .5, H * .82, W, H * .88); x.lineTo(W, H); x.lineTo(0, H); x.fill();
  x.strokeStyle = "#141209"; x.lineWidth = 1; for(let k = 0; k < 40; k++){ const gx = k * W / 40 + 3; x.beginPath(); x.moveTo(gx, H * .87); x.lineTo(gx + 2, H * .82); x.stroke(); }
}

/* 물때 그래프 */
const tideKind = {
  wide: true,
  html(){ return `<div class="frame-fig" style="aspect-ratio:2/1"><canvas id="tdCv"></canvas></div><p class="small">그래프를 누르면 그 시각의 물 높이를 볼 수 있다.</p><div class="air-now" id="tdNow"></div>`; },
  init(S){
    let sel = S.min;
    const cv = document.getElementById("tdCv"), A = -360, B = 840;
    const draw = () => {
      if(!cv.isConnected) return;
      const dpr = devicePixelRatio || 1, W = cv.clientWidth, H = cv.clientHeight;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      const x = cv.getContext("2d"); x.setTransform(dpr, 0, 0, dpr, 0, 0);
      const L = 36, R = 12, T = 14, Bm = 28, X = t => L + (t - A) / (B - A) * (W - L - R), Y = h => T + (1 - h / 4.6) * (H - T - Bm);
      x.fillStyle = "#08141a"; x.fillRect(0, 0, W, H);
      // 열린 시간대
      x.fillStyle = "rgba(143,214,204,.14)";
      let open = null;
      for(let t = A; t <= B; t++){ const o = tideAt(t) < GATE; if(o && open === null) open = t; if((!o || t === B) && open !== null){ x.fillRect(X(open), T, X(t) - X(open), H - T - Bm); open = null; } }
      x.font = "11px 'IBM Plex Mono',monospace"; x.fillStyle = "#6f8585"; x.textAlign = "center";
      for(let t = A; t <= B; t += 120){ x.fillRect(X(t), H - Bm, 1, 4); x.fillText(hhmm(t), X(t), H - 10); }
      x.textAlign = "right"; [0, 1, 2, 3, 4].forEach(h => { x.fillText(h + "m", L - 6, Y(h) + 4); x.fillStyle = "rgba(255,255,255,.05)"; x.fillRect(L, Y(h), W - L - R, 1); x.fillStyle = "#6f8585"; });
      x.setLineDash([5, 4]); x.strokeStyle = "#ffc472"; x.lineWidth = 1.2; x.beginPath(); x.moveTo(L, Y(GATE)); x.lineTo(W - R, Y(GATE)); x.stroke(); x.setLineDash([]);
      x.fillStyle = "#ffc472"; x.textAlign = "left"; x.fillText("노두길 기준 0.8m", L + 6, Y(GATE) - 6);
      x.strokeStyle = "#8fd6cc"; x.lineWidth = 2; x.beginPath();
      for(let t = A; t <= B; t += 4){ const px = X(t), py = Y(tideAt(t)); t === A ? x.moveTo(px, py) : x.lineTo(px, py); } x.stroke();
      [[-55, "저조 23:05"], [320, "고조 05:20"], [695, "저조 11:35"]].forEach(([t, l]) => { x.fillStyle = "#eef3f1"; x.beginPath(); x.arc(X(t), Y(tideAt(t)), 3.5, 0, 6.283); x.fill(); x.textAlign = "center"; x.fillText(l, X(t), Y(tideAt(t)) + (tideAt(t) > 2 ? -10 : 18)); });
      x.strokeStyle = "rgba(255,196,114,.7)"; x.beginPath(); x.moveTo(X(S.min), T); x.lineTo(X(S.min), H - Bm); x.stroke();
      x.fillStyle = "#ffc472"; x.textAlign = "center"; x.fillText("지금", X(S.min), T + 10);
      if(sel !== S.min){ x.fillStyle = "#f2efe6"; x.fillRect(X(sel) - 1, T, 2, H - T - Bm); }
      const h = tideAt(sel);
      document.getElementById("tdNow").innerHTML = `<div class="tc">${hhmm(sel)} · 물 높이 ${h.toFixed(2)}m</div><p>${h < GATE ? "노두길이 드러나 있다. 걸어서 건널 수 있다." : "노두길이 물에 잠겨 있다. 걸어서는 못 건넌다."}</p><p class="small">물때표: 8/12 21:30 열림 → 8/13 00:40 잠김 · 8/13 10:00 열림 → 13:10 잠김</p>`;
      cv.onclick = e => { const r = cv.getBoundingClientRect(), t = A + (e.clientX - r.left - L) / (r.width - L - R) * (B - A); sel = Math.round(Math.max(A, Math.min(B, t))); draw(); };
    };
    draw(); new ResizeObserver(draw).observe(cv);
  }
};

(window.CASES = window.CASES || []).push({
id: "tide",
no: "CASE 02",
title: "밀물의 알리바이",
place: "2026. 8. 13. · 남해 여울섬",
tagline: "하루 두 번만 열리는 바닷길. 물이 닫힌 섬에서 사람이 죽었다. 그 시각, 섬에 있던 사람은 단 한 명.",
meta: "챕터 3개 · 1~2시간 · 용의자 4명",
saveKey: "yeoul-tide-save-v1",
lamp: "만조 05:20",
clockCap: { 1: 590, 2: 595, 3: 775 },
start: { min: 410, loc: "rocks", sus: "yeo" },
theme: { bg:"#0e1a1f", bg2:"#152328", bg3:"#1d3036", line:"#2f4a50", line2:"#21363c", ink:"#eef3f1", mute:"#a3b8b6", dim:"#6f8785",
  ice:"#8fd6cc", ice2:"#5fb3a8", hot:"#ffc472", deep:"#08131a", hover:"#24414a", sel:"#1f4d4a", tint:"#1b2b33", lock:"#111d22", on:"#0b1316" },
retort: {
  yeo: ["그게… 제 말이랑 무슨 상관이에요?", "저 정말 아무것도 안 했어요. 왜 자꾸 저한테만…"],
  do:  ["그걸로 뭘 하시려고요?", "변호사 불러야 하나요, 지금?"],
  bae: ["제 진술과는 관련 없는 자료네요.", "그런 건 회사 법무팀 통해서 물어보시죠."],
  gu:  ["허, 그게 나랑 무슨 상관이오.", "경위님, 바다 일 모르는 사람이 물때 얘기 하면 못써요."]
},
warnText: "경위, 몇 번째 헛짚는 거야? 섬사람들 입 닫기 시작했어.\n한 번만 더 기회 준다. 증거부터 다시 읽어.",
finaleUi: { who: "구정택", ready: "구정택을 무너뜨릴 준비가 됐다.", notReady: "아직 부족하다. 흉기, 손, 그리고 동기.",
  introWho: "여울 파출소 조사실 · 13:40", intro: "구정택이 젖은 작업복 차림으로 앉아 있다. 창밖 노두길 위로 다시 물이 차오르기 시작한다.\n\n\"물 들어오기 전에 끝냅시다. 나도 배 손봐야 하니까.\"",
  scoff: "(구정택이 담배를 비벼 끈다.) 그걸로 뭘 어쩌겠다는 거요?" },
ranks: { S: "물때를 읽는 자", A: "베테랑 형사", B: "끈질긴 수사관", C: "아슬아슬한 진실", F: "밀물에 잠긴 진실" },

intro: [
  "2026년 8월 13일 새벽. 남해의 작은 섬 여울섬 위로 페르세우스 유성우가 쏟아졌다.",
  "여울섬은 하루 두 번, 물이 빠질 때만 1.4km 노두길로 물치마을과 이어진다. 섬의 주인이자 유일한 주민 권태주(61)가 옛 등대 아래 갯바위에서 숨진 채 발견됐다. 발견 시각은 06시 12분.",
  "그는 오늘 오전 11시, 섬 전체를 습지보호구역으로 기증한다고 발표할 예정이었다. 등대 전망대에는 그가 밤새 돌려 둔 유성우 카메라가 쓰러져 있었다.",
  "당신은 해경 경비정을 얻어 타고 섬에 내린 광역수사대 경위. 지금은 밀물이라 노두길은 바닷물 아래 잠겨 있고, 다음 간조는 오전 10시다. 물이 빠지기 전에, 밀물이 덮은 거짓을 건져 올려야 한다."
],

chapters: {
  1: { title: "제1장 · 유성우의 밤", goal: "그는 떨어졌나, 떨어뜨려졌나?" },
  2: { title: "제2장 · 물이 닫힌 시간", goal: "카메라가 쓰러진 02시 47분은 정말 그가 죽은 시각인가?" },
  3: { title: "제3장 · 꺼진 표지등", goal: "20년 전의 밤과 오늘 밤을 잇고, 최후의 심문에서 무너뜨려라." }
},

chapterOpen: {
  2: { who: "감식팀 백 반장", text: "경위님, 전망대 바닥 물자국 결과 나왔습니다. 삼각대 다리 하나 밑에만 동그랗게 고여 있던 물이요. 염분이 0이에요. 바닷물이 아닙니다. 어젯밤엔 비도 없었고, 이슬이었다면 다리 세 개 밑에 다 맺혔겠죠.\n\n한여름 씨는 계속 부인하고 있습니다. 카메라는 고장 나서 아무것도 못 찍었다네요. 어촌계 사무실이랑 민박도 이제 협조하겠답니다.", gives: ["e_puddle"] },
  3: { who: "광역수사대 팀장", min: 610, text: "10시 10분. 물이 빠졌다. 노두길이 열린다.\n\n구정택은 '태주한테 잠깐 들렀는데 문이 잠겨서 그냥 돌아왔다'로 버티고 있어. 섬에 갔다는 것만으론 못 잡아.\n\n흉기, 손, 그리고 왜. 그 셋을 가져와. 노두길 갯벌, 제빙창고, 그리고 본관에 아직 안 열어 본 게 있을 거야. 감식팀이 전망대 정밀 수색도 시작했다.", gives: [] }
},

/* ───────── 장소 ───────── */
locs: [
  { id: "gallery", floor: "섬", name: "등대 전망대", show: [],
    desc: "1931년에 세워진 옛 등대. 지금은 불을 밝히지 않는다. 좁은 나선계단 끝, 바다를 두른 원형 전망대에 망원경과 쓰러진 삼각대가 남아 있다. 아침 바람에서 소금 냄새가 난다.",
    spots: [
      { id: "plaque", label: "등대 현판", text: "계단 입구의 녹슨 동판.\n\n'여울섬 등대 — 1931년 첫 점등, 1998년 소등.'\n\n그 아래 누군가 작은 글씨로 새겨 두었다. '불은 꺼져도 섬은 지킨다. — 태주'" },
      { id: "camera", label: "쓰러진 카메라", text: "삼각대째 옆으로 넘어진 카메라. 렌즈가 바닥을 향해 있다. 아직 전원이 들어와 있고, 밤새 찍은 타임랩스가 메모리에 남아 있다.\n\n30초에 한 장씩, 22시 00분부터 마지막 프레임 02시 47분 30초까지.", gives: ["e_lapse"] },
      { id: "railing", label: "난간", text: "가슴께까지 오는 쇠 난간. 이 높이를 실수로 넘어가긴 어렵다.\n\n난간 안쪽 바닥에 검붉은 점 세 개. 감식팀이 번호표를 세운다.", gives: ["e_railing"] },
      { id: "scope", label: "망원경", text: "15cm 굴절망원경이 바다 쪽으로 고개를 숙이고 있다. 경위대 한쪽, 평형추가 끼워져 있어야 할 축이 비어 있다. 무게를 잃은 경통이 기울어져 있다.", gives: ["e_scope"] },
      { id: "lamp", label: "빨간 작업등", text: "별을 볼 때 눈이 부시지 않게 켜 두는 빨간 등. 스위치가 꺼져 있다. 전구는 멀쩡하다.\n\n별 보는 사람이 한밤중에 굳이 이 등을 끌 이유는 없다." },
      { id: "tripod", label: "삼각대가 서 있던 자리", text: "난간 바로 앞에 삼각대 다리 자국 세 개. 그중 하나 밑만 동그랗게 젖어 있다. 나머지 둘은 바싹 말랐다.\n\n감식팀이 면봉으로 물기를 찍어 간다." },
      { id: "drain", label: "배수구 (정밀 수색)", show: ["ch:3"], text: "감식팀이 전망대 바닥 배수구 거름망을 들어 올렸다. 모래와 따개비 부스러기 사이에 파란 비닐 조각 하나가 걸려 있다.", gives: ["e_icebag"] }
    ] },

  { id: "rocks", floor: "섬", name: "갯바위", show: [],
    desc: "등대 바로 아래, 따개비가 덮인 검은 바위. 밀물이 한 번 쓸고 간 자리에 해초가 엉켜 있다. 올려다보면 전망대 난간이 까마득하다.",
    spots: [
      { id: "body", label: "시신", text: "권태주는 바위틈에 반쯤 엎어져 있었다. 물에 젖은 바람막이, 목에 걸린 빨간 랜턴. 팔다리가 이상한 각도로 꺾였다.\n\n검시관이 뒤통수를 가리켰다. \"이건 바위에 부딪힌 상처가 아니에요. 둥글고 깊어요. 떨어지기 전에 맞은 겁니다. 다만 밀물에 몸이 잠겼다 나와서 시각은 못 좁혀요. 23시에서 03시 사이.\"", gives: ["e_body"] },
      { id: "lantern", label: "빨간 랜턴", text: "피해자 목에 걸린 빨간 셀로판 랜턴. 스위치가 켜진 채 배터리가 다 닳았다. 마지막까지 별을 보던 사람의 물건이다." },
      { id: "report", label: "발견자 메모", text: "해경이 받아 적은 메모.\n\n'06:12 한여름(29) 발견, 06:13 신고. 일출 찍으러 갯바위로 내려왔다가 발견.'\n\n그녀는 담요를 두른 채 별채 앞에 앉아 있다. 밤새 섬에 있었던 외부인은 그녀뿐이다." }
    ] },

  { id: "house", floor: "섬", name: "본관", show: [],
    desc: "섬의 유일한 집. 낮은 슬레이트 지붕 아래 책과 해도가 가득하다. 거실 벽에 한 여자의 사진이 걸려 있다.",
    spots: [
      { id: "desk", label: "책상", text: "책상 위에 군청 기자회견 안내문과 손으로 쓴 메모가 겹쳐 있다.", gives: ["e_press"] },
      { id: "phone", label: "충전 중인 휴대폰", code: { prompt: "충전기에 꽂힌 피해자의 휴대폰.\n잠금 화면 문구: '이 섬에 처음 불이 켜진 해'\n네 자리 숫자를 입력하세요.", answer: "1931", hint: "등대 계단 입구의 동판에 적혀 있다." },
        text: "잠금이 풀렸다. 메신저와 메일이 열려 있다.", gives: ["e_phone"] },
      { id: "photo", label: "벽의 사진", text: "바람에 머리칼이 날리는 여자. 사진 아래 작은 글씨.\n\n'윤해인 1974 – 2006. 8. 11. 노두길에서.'\n\n액자 유리에 지문 자국이 많다. 자주 쓰다듬었던 모양이다." },
      { id: "box", label: "사진 보관함", show: ["ch:3"], code: { prompt: "책장 맨 아래, 숫자 자물쇠가 달린 나무 상자.\n뚜껑에 새긴 글씨: '우리가 헤어진 날'\n네 자리 숫자를 입력하세요.", answer: "0811", hint: "거실 벽에 걸린 아내의 사진에 날짜가 적혀 있다. 월·일 네 자리." },
        text: "딸깍. 현상소 봉투 하나와, 부치지 않은 편지 한 장.", gives: ["e_film", "e_letter2"] },
      { id: "printer", label: "프린터", show: ["ch:3"], text: "출력함에 기자회견 원고가 남아 있다. 마지막 장에 빨간 펜으로 덧붙인 문단이 있다.", gives: ["e_draft"] }
    ] },

  { id: "levee", floor: "섬", name: "별채와 염전 둑", show: [],
    desc: "섬 동쪽의 작은 별채와, 바둑판처럼 나뉜 옛 염전. 둑 위에 서면 1km 남짓 떨어진 등대가 정면으로 보인다.",
    spots: [
      { id: "yeo", label: "담요 두른 한여름", text: "그녀는 같은 말을 되풀이한다. \"전 아무것도 안 했어요. 선생님은 좋은 분이었어요.\"\n\n무릎 위 카메라 가방을 끌어안고 놓지 않는다." },
      { id: "laptop", label: "별채의 노트북", text: "별채 탁자 위 노트북에 어젯밤 생방송 다시보기가 열려 있다. 채팅 기록까지 그대로 남아 있다.", gives: ["e_stream"] },
      { id: "mark", label: "둑 위의 삼각대 자국", text: "젖은 흙에 삼각대 자국이 두 벌. 하나는 깊고 하나는 얕다. 카메라를 두 대 세워 뒀던 모양이다.\n\n둘 다 렌즈가 향했을 방향은 등대 쪽이다." },
      { id: "drone", label: "별채 구석의 하드 케이스", show: ["ch:2"], text: "침대 밑으로 밀어 넣은 검은 하드 케이스. 열어 보니 소형 드론과 배터리 두 개. 배터리는 둘 다 바닥났다. 밤새 썼다는 뜻이다.", gives: ["e_drone"] }
    ] },

  { id: "causeway", floor: "바다", name: "노두길", show: ["ch:3"],
    desc: "물이 빠지자 회색 펄 위로 시멘트 길이 드러났다. 1.4km. 마을 쪽 1번부터 섬 쪽 6번까지, 표지등 여섯 개가 길을 따라 서 있다.",
    spots: [
      { id: "b3", label: "3번 표지등", text: "길 한가운데의 3번 등. 배터리 함을 열어 보니 단자는 깨끗하다. 최근에 손댄 흔적이 없다." },
      { id: "mud", label: "4번과 5번 등 사이 갯벌", text: "길 옆 펄에 둥근 금속 하나가 반쯤 박혀 반짝인다. 해경이 장화를 신고 들어가 건져 올렸다.", gives: ["e_weight"] },
      { id: "clay", label: "섬 쪽 끝 황토", text: "5번 등을 지나면 펄 색이 붉게 바뀐다. 발을 디디면 발목까지 빠지고, 붉은 흙이 장화에 들러붙는다. 섬사람들은 이걸 '섬 흙'이라고 부른다." }
    ] },

  { id: "entrance", floor: "마을", name: "노두길 입구", show: [],
    desc: "물치마을 끝, 바다로 뻗은 노두길이 시작되는 곳. 경고 깃발과 물때 안내판, 방범 카메라 함이 서 있다. 지금은 길이 바닷물 아래 잠겨 표지등 머리만 보인다.",
    spots: [
      { id: "cctv", label: "방범 카메라 함", text: "마을 파출소에서 녹화 기록을 뽑아 줬다. \"섬 쪽 끝엔 카메라가 없어요. 대신 여길 안 지나곤 못 건너죠.\"\n\n선착장 배들은 밤새 묶여 있었다고 해경이 확인해 줬다. 엔진도 차가웠다.", gives: ["e_cctv"] },
      { id: "tide", label: "물때 안내판", text: "'여울섬 노두길 물때표. 물 높이 0.8m 아래일 때만 통행 가능.'\n\n오늘 자 그래프가 붙어 있다.", gives: ["e_tide"] },
      { id: "flag", label: "경고 깃발", text: "'물때 외 통행 금지. 2006년 8월, 이 길에서 한 사람이 돌아오지 못했습니다.'\n\n깃발 기둥에 빛바랜 리본이 묶여 있다." }
    ] },

  { id: "office", floor: "마을", name: "어촌계 사무실", show: [],
    desc: "낡은 컨테이너 사무실. 벽에 물때 달력과 어업 허가증, 노두길 표지등 배선도가 붙어 있다. 커피포트가 아직 따뜻하다.",
    spots: [
      { id: "board", label: "게시판", text: "어촌계 공지와 당번표가 압정으로 꽂혀 있다.", gives: ["e_duty"] },
      { id: "boots", label: "현관의 장화", show: ["ch:2"], text: "신발장 옆에 형광 띠 두른 장화 한 켤레가 거꾸로 꽂혀 말라 가고 있다. 목에 매직으로 '구'.", gives: ["e_clay"] },
      { id: "box", label: "표지등 제어함", show: ["ch:2"], code: { prompt: "노두길 표지등 원격 제어함. 네 자리 비밀번호.\n옆에 붙은 포스트잇: '비번 = 이번 사리 밤 간조 시각'", answer: "2305", hint: "물때표 그래프에서 어젯밤 물이 가장 낮았던 시각. 시·분 네 자리." },
        text: "제어함 화면이 켜졌다. 수동 점검 버튼 기록과, 섬 쪽 구간 보행 감지 센서 기록이 남아 있다.", gives: ["e_beacon"] },
      { id: "cabinet", label: "일지 캐비닛", show: ["ch:3"], text: "녹슨 캐비닛 맨 아래 칸에 '표지등 일지 2006'. 8월 11일 페이지만 유독 깨끗하다.", gives: ["e_log2006"] }
    ] },

  { id: "icehouse", floor: "마을", name: "제빙창고", show: ["ch:3"],
    desc: "어촌계 공동 제빙창고. 문을 열자 냉기가 훅 끼친다. 벽을 따라 파란 얼음 봉투가 쌓여 있다.",
    spots: [
      { id: "bags", label: "얼음 봉투 더미", text: "파란 비닐 봉투마다 흰 글씨가 찍혀 있다. '여울어촌계 제빙'.\n\n한 봉지에 주먹 두 개만 한 얼음 덩어리가 들어 있다. 여름밤 바깥에 두면 두 시간 남짓이면 다 녹는다고 한다." },
      { id: "meter", label: "전기 계량기 메모", text: "문 옆 계량기에 붙은 사용 기록.\n\n'8/12 23:41~23:44 사용'\n'8/13 00:44~00:51 사용'\n\n자정을 사이에 두고 누군가 두 번 다녀갔다." },
      { id: "chest", label: "얼음 궤짝", text: "제일 안쪽 얼음 궤짝. 삽으로 얼음을 걷어 내자 맨 밑바닥에 검은 것이 얼어붙어 있다.", gives: ["e_gloves"] }
    ] },

  { id: "minbak", floor: "마을", name: "물치 민박", show: [],
    desc: "마을 어귀의 2층 민박. 권도현과 배수진이 어젯밤 이곳에 묵었다. 마당에 평상과 빨랫줄.",
    spots: [
      { id: "dohyun", label: "도현의 방", text: "빈 소주병 세 개와 매각 동의서 한 장. 서명란이 비어 있다.\n\n휴지통에 구겨진 메모. '삼촌, 그 섬이 삼촌 혼자만의 섬은 아니잖아요.'" },
      { id: "owner", label: "민박 주인", show: ["ch:2"], text: "주인 할머니가 평상에 앉아 콩을 고른다.\n\n\"어젯밤? 열두 시 반 넘어서 제빙창고에 불이 반짝 들어오더라고. 정택이지 뭐. 사리 땐 늘 그래. 근데 어제는 금방 끄더라.\"" },
      { id: "case", label: "배수진의 서류 가방", show: ["ch:2"], text: "배수진이 마지못해 열어 보인 서류 가방. 섬 매입 계획서 사이에 용역 계약서 한 부가 끼어 있다.", gives: ["e_transfer"] }
    ] }
],

/* ───────── 증거 ───────── */
ev: {
  e_body: { name: "검안 메모", tag: "법의학", body: "<p>갯바위 위. 전신 다발 골절. 약 14m 높이에서 떨어진 것과 맞는다.</p><p>그러나 <b>후두부의 둥근 함몰</b>은 바위 모서리와 모양이 맞지 않는다. 떨어지기 전에 뒤에서 맞은 상처.</p><p>사망 추정 시각: <b>23:00 ~ 03:00</b></p><p class='note'>검시관: \"밀물에 잠겼다 나와서 체온이 엉망이에요.\"</p>" },
  e_railing: { name: "전망대 난간", tag: "현장", body: "<p>난간 높이 <b>1.2m</b>. 기대거나 헛디뎌 넘어갈 높이가 아니다.</p><p>난간 <b>안쪽</b> 바닥에 혈흔 세 방울. 떨어진 사람의 피가 위에 남을 리 없다.</p>" },
  e_scope: { name: "평형추 없는 망원경", tag: "현장", body: "<p>15cm 굴절망원경. 경위대에 달려 있어야 할 <b>황동 평형추(약 3kg)가 없다.</b></p><p class='note'>둥글고 무겁고, 손에 쥐기 좋은 크기다.</p>" },
  e_lapse: { name: "전망대 타임랩스", tag: "영상", kind: "lapse" },
  e_tide: { name: "노두길 물때표", tag: "기록", kind: "tide" },
  e_cctv: { name: "노두길 입구 CCTV", tag: "영상", mono: ["[여울섬 노두길 입구 · 마을 쪽]", "21:38  한여름   진입 → 섬", "23:08  권도현   진입 → 섬", "23:58  구정택   진입 → 섬  (표지등 점검)", "00:04  권도현   나옴 ← 섬", "00:20  배수진   입구 도착", "00:22  배수진   마을로 돌아감 (진입 안 함)", "00:38  구정택   나옴 ← 섬", "  ※ 00:40 이후 출입 없음 (노두길 잠김)"], body: "<p class='note'>섬 쪽 끝에는 카메라가 없다. 걸어서 오가려면 반드시 이 앞을 지난다. 배는 밤새 묶여 있었다.</p>" },
  e_phone: { name: "피해자 휴대폰", tag: "소지품", body: `<div class="msgs">
    <div class="msg"><small>20:15 메일 · 배수진(해담개발)</small>기자회견 재고를 부탁드립니다. 조건은 다시 맞춰 보겠습니다.</div>
    <div class="msg me"><small>21:40 → 등지기</small>오늘 밤 열두 시, 거기서. 기다릴게.</div>
    <div class="msg"><small>읽음 · 답장 없음</small>…</div>
    <div class="msg me"><small>22:50 → 해인</small>(사진) 해인아, 유성 많다. 당신 좋아하던 밤이야.</div>
    <div class="msg"><small>23:02 권도현</small>지금 건너가요. 얘기 좀 해요.</div></div>
    <p class="note">'해인'은 20년 전 세상을 떠난 아내의 번호다. '등지기'가 누구인지는 연락처에 이름이 없다.</p>` },
  e_press: { name: "기자회견 안내문", tag: "문서", body: "<p>여울군청 기자회견 (8/13 11:00). <b>'여울섬 전체 습지보호구역 기증 — 권태주'</b></p><p class='note'>책상 위 메모: '말할 것. 1. 기증 2. 노두길 다리 반대 3. 그날 밤' — 3번에만 밑줄이 여러 번 그어져 있다.</p>" },
  e_stream: { name: "한여름의 생방송 기록", tag: "영상", mono: ["별빛여름 · 라이브 '여울섬 페르세우스'", "23:30  방송 시작 (염전 둑, 얼굴 캠 켜짐)", "23:52  \"둑에 타임랩스도 하나 걸어 놨어요. 잘 돌고 있어요\"", "00:31  \"어, 등대 빨간 불 꺼졌네요. 선생님 주무시나 봐요\"", "01:20  방송 종료"], body: "<p class='note'>방송 내내 그녀의 얼굴과 둑이 화면에 잡혀 있다. 01:20 이후로는 아무도 그녀를 보지 못했다.</p>" },
  e_duty: { name: "표지등 당번표", tag: "문서", mono: ["여울어촌계 노두길 표지등", "전담 '등지기': 구정택 (1996 ~ )", "사리 야간 점검: 8/12(수) 밤 — 구정택"], body: "<p class='note'>마을 사람들은 그를 30년째 '등지기'라고 부른다.</p>" },
  e_puddle: { name: "삼각대 밑 물자국", tag: "감식", body: "<p>삼각대 다리 하나가 서 있던 자리의 동그란 물자국. <b>염분 0. 맹물.</b></p><p class='note'>어젯밤 강수 없음. 이슬이라면 세 다리 밑에 다 맺혔어야 한다.</p>" },
  e_clay: { name: "구정택의 장화", tag: "물건", body: "<p>어촌계 사무실 현관, '구'라고 쓰인 형광 띠 장화.</p><p>밑창과 목에 <b>붉은 황토 갯벌 흙</b>이 아직 축축하다.</p><p class='note'>노두길 펄은 회색이다. 붉은 황토는 섬 쪽 끝 300m, 5번 등 너머에만 있다.</p>" },
  e_beacon: { name: "표지등 점검 기록", tag: "기록", mono: ["[수동 점검 버튼]", "#1  23:59", "#2  00:03", "#3  ─ 기록 없음 ─", "#2  00:33", "#1  00:37", "", "[보행 감지 센서 · 섬 쪽 5·6번]", "#5 00:10 → #6 00:12   (섬 방향)", "#6 00:20 → #5 00:23   (마을 방향)"], body: "<p class='note'>2번 등을 지나 다시 2번 등으로 돌아오기까지 30분. 그사이 누군가 섬 끝까지 걸어갔다 왔다.</p>" },
  e_transfer: { name: "해담개발 용역 계약서", tag: "문서", body: "<p><b>'여울섬 염전 일대 야간 조류 서식 촬영 (드론 포함)'</b></p><p>수급인 <b>한여름</b>, 300만 원. 계약일 8/1, 담당 배수진.</p><p class='note'>보호종이 없다는 걸 보여 주려는 촬영이다.</p>" },
  e_drone: { name: "별채의 드론", tag: "물건", body: "<p>침대 밑 하드 케이스 속 소형 드론. 배터리 두 개가 모두 방전돼 있다.</p><p class='note'>'카메라가 고장 나 아무것도 못 찍었다'는 사람의 짐이다.</p>" },
  e_sd: { name: "한여름의 SD카드", tag: "영상", kind: "levee" },
  e_dowit: { name: "도현의 목격", tag: "증언", body: "<p>\"헤드랜턴을 끄고 섬 쪽으로 가던 사람이 있었어요. 장화에 형광 띠, 어촌계 장화였어요. 인사도 안 하더라고요.\"</p><p class='note'>00:01 무렵, 2번과 3번 등 사이에서 엇갈렸다.</p>" },
  e_suwit: { name: "배수진의 목격", tag: "증언", body: "<p>\"열두 시 이십 분쯤, 노두길 저 멀리 섬 쪽에서 불빛 하나가 마을 쪽으로 오고 있었어요.\"</p>" },
  e_icebag: { name: "파란 비닐 조각", tag: "감식", body: "<p>전망대 배수구 거름망에 걸린 파란 비닐 조각. 남은 글자: <b>'…울어촌계 제빙'</b>.</p><p class='note'>얼음 봉투다. 삼각대 다리 하나를 이 위에 얹었다면, 녹는 데 두 시간 남짓.</p>" },
  e_weight: { name: "황동 평형추", tag: "흉기", body: "<p>4번과 5번 표지등 사이 갯벌에 반쯤 박혀 있던 황동 평형추, 약 3kg. 망원경 경위대와 나사 규격이 맞는다.</p><p class='note'>3번 등에서 돌아섰다는 사람은 여기까지 던질 수 없다.</p>" },
  e_gloves: { name: "얼음 속 작업 장갑", tag: "감식", body: "<p>제빙창고 얼음 궤짝 맨 밑, 얼음 사이에 묻혀 있던 코팅 작업 장갑 한 켤레. 손목 안쪽에 매직으로 <b>'구'</b>.</p><p><b>루미놀 양성. 피해자 혈액형 일치.</b></p>" },
  e_film: { name: "해인의 필름 사진", tag: "사진", body: "<p>현상소 봉투: '2026. 8. 5. 현상 — 권태주'. 20년 묵은 필름 한 롤.</p><p>마지막 사진, 날짜 각인 <b>'06 8 11 22:41</b>. 노두길 위에서 마을 쪽을 돌아보고 찍었다. 표지등 여섯 개가 <b>모두 꺼져 있다.</b> 마을 쪽 끝 제어함 앞에 헤드랜턴을 쓴 사람 하나.</p><p class='note'>윤해인의 카메라. 그녀는 이 사진을 찍고 40분 뒤 노두길에서 물에 휩쓸렸다.</p>" },
  e_letter2: { name: "부치지 않은 편지", tag: "문서", body: "<p class='hand'>정택아.<br>해인이 카메라를 이제야 현상했다. 20년 만에.<br>그날 밤 불이 꺼져 있더라. 제어함 앞에 네가 있더라.<br>나는 너를 미워하는 법을 아직 모르겠다.<br>내일 기자회견에서 다 말할 거다. 그 전에 네가 먼저 말해 주면 좋겠다.<br>오늘 밤 열두 시, 등대로 와라. 기다릴게.</p>" },
  e_draft: { name: "기자회견 원고", tag: "문서", body: "<p>출력본 마지막 장, 빨간 펜으로 덧붙인 문단:</p><p class='hand'>그리고 2006년 8월 11일 밤, 노두길 표지등이 왜 꺼져 있었는지도 오늘 말씀드리겠습니다. 제 아내 윤해인의 이름으로.</p>" },
  e_log2006: { name: "2006년 표지등 일지", tag: "문서", mono: ["2006. 8. 11 (금) 사리", "22:00  전 등 점등 확인 — 구정택", "23:30  이상 없음 — 구정택"], body: "<p>같은 철 맨 뒤에 끼워진 쪽지: <b>'제어함 타이머 고장. 당분간 수동으로 켤 것 — 8/10'</b></p><p class='note'>사진 속 22시 41분, 표지등은 모두 꺼져 있었다.</p>" }
},

/* ───────── 용의자 ───────── */
sus: [
  { id: "yeo", name: "한여름", age: 29, role: "천체사진가", hue: 175,
    intro: "유성우를 찍으러 섬에 들어왔다가 시신을 처음 발견했다. 밤새 섬에 있었던 유일한 외부인. 카메라 가방을 끌어안고 놓지 않는다.",
    motive: [["f:yeoDrone", "개발사 돈을 받고 섬을 몰래 촬영했다. 들키면 업계에서 끝이다."]],
    st: [
      { id: "r1", text: "저는 밤새 염전 둑에서 유성우만 찍었어요. 등대 근처엔 가지도 않았어요.", press: "열두 시 전엔 선생님이 전망대에서 빨간 랜턴을 흔들어 주셨어요. 작업등도 켜져 있었고요. 손 흔들어 드렸어요." },
      { id: "r2", text: "새벽 한 시 반쯤 별채로 들어가서 잤어요. 아침에 일출 찍으러 갯바위에 내려갔다가… 발견했어요.", press: "들어가기 전에 보니까 전망대 빨간 등이 꺼져 있었어요. 주무시나 했죠. 그때 올라가 봤으면…" },
      { id: "r3", show: ["ch:2"], text: "제 카메라요? 어젯밤에 배터리가 나가서 한 장도 못 찍었어요. 보여 드릴 것도 없어요.", press: "정말이에요. 그러니까 제 카메라 얘긴 그만하세요.", contra: ["e_stream", "e_transfer", "e_drone"], brk: "…찍었어요. 사실 해담개발 일로 드론을 띄웠어요. 염전 위로, 야간 비행 허가도 없이. 그게 들킬까 봐…\n\n여기, SD카드요. 둑에 세워 둔 타임랩스도 같이 들어 있어요. 등대 쪽을 찍고 있었어요.", gives: ["e_sd"], sets: ["yeoDrone"] }
    ] },

  { id: "do", name: "권도현", age: 34, role: "피해자의 조카", hue: 215,
    intro: "서울에서 내려온 유일한 상속인. 셔츠 소매에 마른 펄 자국이 있다. 묻기도 전에 '삼촌하곤 사이 좋았어요'라고 말했다.",
    motive: [["f:doMotive", "유일한 상속인. 기증되면 섬은 한 평도 그의 몫이 되지 않는다."]],
    st: [
      { id: "d1", text: "삼촌하곤 전화로만 싸웠어요. 어젯밤 섬엔 안 건너갔습니다.", press: "민박에서 술 마시다 잤어요. 물때도 모르는데 그 길을 어떻게 건너요.", contra: ["e_cctv", "e_lapse"], brk: "…건너갔어요. 섬 팔자고, 마지막으로 설득하러요. 언성은 높였죠.\n\n그래도 23시 45분쯤 제가 나올 때 삼촌은 멀쩡히 망원경 들여다보고 계셨어요. 뒤도 안 돌아보셨어요.", sets: ["doCross"] },
      { id: "d2", text: "삼촌이 섬을 기증한다는 건 기자회견 공지를 보고 알았어요. 원래는 제가 물려받기로 한 섬이었어요.", press: "네, 화났죠. 근데 섬 하나 때문에 사람을 죽이진 않아요. 그것도 삼촌을.", pSets: ["doMotive"] },
      { id: "d3", show: ["ch:2"], text: "돌아 나올 때 노두길엔 아무도 없었어요. 물 차기 전이라 혼자 걸었죠.", press: "깜깜했어요. 표지등만 보고 걸었어요.", contra: ["e_cctv"], brk: "…맞다, 한 사람 지나갔어요. 헤드랜턴을 끄고 섬 쪽으로 가던데요. 장화에 형광 띠, 어촌계 장화였어요. 인사도 안 하더라고요.\n\n얼굴은 못 봤어요. 정말이에요.", gives: ["e_dowit"] }
    ] },

  { id: "bae", name: "배수진", age: 45, role: "해담개발 개발팀장", hue: 300,
    intro: "섬에 리조트를 짓겠다던 회사의 팀장. 새벽에 연락받고 왔는데도 화장이 흐트러지지 않았다. 대답하기 전에 꼭 한 번 휴대폰을 본다.",
    motive: [["f:baeMotive", "기증이 발표되면 3년 끌어온 리조트 사업이 끝난다."]],
    st: [
      { id: "b1", text: "어젯밤엔 민박 방에서 서류만 봤어요. 한 발짝도 안 나갔습니다.", press: "회의 자료 만들 게 많았어요. 열한 시쯤 권 사장님께 메일 한 통 더 드린 게 다예요.", contra: ["e_cctv"], brk: "…노두길 입구까진 나갔어요. 도현 씨한테 매각 동의서 서명을 받으려고요. 그런데 이미 나온 뒤라 그냥 돌아왔죠.\n\n아, 그때 노두길 저 멀리, 섬 쪽에서 불빛 하나가 이쪽으로 오고 있었어요. 열두 시 이십 분쯤이요.", gives: ["e_suwit"] },
      { id: "b2", text: "권 사장님 기증이요? 저희는 협상이 끝났다고 생각하지 않았어요.", press: "이번 건 날아가면 저도 회사에서 끝이에요. 그래도 저는 서류로 싸우는 사람이에요.", pSets: ["baeMotive"] },
      { id: "b3", show: ["ch:2"], text: "한여름 씨요? 오늘 처음 보는 사람이에요.", press: "사진 찍는 분이라면서요. 저랑은 상관없는 분야예요.", contra: ["e_transfer"], brk: "…저희가 고용했어요. 염전에 보호종이 없다는 걸 보여 줄 야간 촬영이요. 불법 드론인 건 알았어요.\n\n그래도 살인이랑은 상관없어요. 그분은 그냥 사진을 찍었을 뿐이에요.", sets: ["yeoDrone"] }
    ] },

  { id: "gu", name: "구정택", age: 58, role: "여울어촌계장", hue: 35,
    intro: "30년째 노두길 표지등을 지켜 온 '등지기'. 피해자와는 어릴 적부터 친구였다. 갈라진 손으로 담배를 말며, 바다 쪽만 본다.",
    motive: [["ev:e_film", "20년 전 표지등을 켜지 않아 피해자의 아내를 죽게 했고, 그걸 숨겨 왔다."]],
    st: [
      { id: "g1", text: "자정쯤 사리 점검하러 노두길에 들어갔소. 3번 등까지 보고 바로 돌아 나왔어요. 30년 해 온 일이오.", press: "등마다 점검 버튼이 있어요. 누르면 기록이 남지. 3번까지 가서 누르고 돌아왔소.", contra: ["e_beacon"], brk: "…3번에 기록이 없다고? 손이 젖어서 버튼이 안 눌렸나 보지. 3번까지 간 건 맞소.\n\n그다음은 섬 쪽으로 한 발짝도 안 갔어요.", sets: ["guTime"] },
      { id: "g2", text: "태주는 불알친구요. 기증도 내가 제일 먼저 박수 쳤소.", press: "그 사람 마누라 일 있고 나서 섬을 지킨 게 태주고, 노두길 불을 지킨 게 나요. 그렇게 20년을 살았소." },
      { id: "g3", show: ["ch:2"], text: "섬 쪽 끝엔 발도 안 디뎠소. 5번 등 너머는 황토라 장화가 다 빠져요.", press: "그 흙 한번 묻으면 사흘은 안 떨어져요. 내 장화 깨끗하오.", contra: ["e_clay", "e_suwit", "e_dowit"], brk: "(장화를 내려다본다.)\n\n…태주한테 잠깐 들렀소. 사리 점검 끝나면 늘 한잔했거든. 근데 문이 잠겨 있어서 그냥 돌아왔어요. 올라가지도 않았소.", sets: ["guIsland"] },
      { id: "g4", show: ["ch:3"], text: "해인 씨 일은 물때를 잘못 본 사고였소. 그날 밤 표지등은 내가 다 켜 놨어요. 일지에도 있소.", press: "그 일로 누구보다 가슴 친 사람이 나요. 그 뒤로 사리 때 점검 한 번 거른 적 없소.", contra: ["e_film", "e_letter2"], brk: "(긴 침묵. 그가 처음으로 손을 떤다.)\n\n…그 사진, 태주가 어디서 났답디까.", sets: ["guMotive"] }
    ] }
],

/* ───────── 중간 추리 ───────── */
checkpoints: {
  1: { need: ["ev:e_railing", "ev:e_lapse", "ev:e_cctv", "ev:e_tide"], qs: [
    { q: "권태주의 죽음은?", opts: ["유성을 보다 발을 헛디딘 사고", "스스로 뛰어내렸다", "누군가 내리친 뒤 떨어뜨렸다"], a: 2 },
    { q: "그걸 가장 직접적으로 보여 주는 증거는?", ev: true, a: ["e_railing", "e_body"] },
    { q: "카메라 기록대로 02시 47분에 그가 떨어졌다면, 그때 섬에 있을 수 있었던 사람은?", opts: ["권도현", "배수진", "한여름", "구정택"], a: 2 }
  ] },
  2: { need: ["ev:e_sd", "ev:e_beacon"], qs: [
    { q: "권태주가 실제로 살해된 시각은?", opts: ["23:29 ~ 23:45", "00:13 ~ 00:15", "01:20 ~ 01:30", "02:30 ~ 02:47"], a: 1 },
    { q: "02시 47분에 카메라를 넘어뜨린 것은?", opts: ["한여름이 밀었다", "새벽 바닷바람", "삼각대 밑에 괸 얼음이 녹았다", "피해자가 쓰러지며 건드렸다"], a: 2 },
    { q: "살해 시각에 섬에 있었고, 그 일을 할 수 있었던 사람은?", opts: ["권도현", "배수진", "한여름", "구정택"], a: 3 },
    { q: "그 사람만 가능했다는 근거가 되는 증거는?", ev: true, a: ["e_cctv", "e_beacon"] }
  ] }
},

/* ───────── 최후의 심문 ───────── */
finale: [
  { say: "섬에 들른 건 맞소. 근데 문이 잠겨서 그냥 왔다니까. 카메라가 두 시 사십칠 분에 넘어졌다며. 그땐 난 물 건너 마을에 있었소.", a: ["e_icebag", "e_puddle"], ok: "\"카메라는 저절로 넘어졌습니다. 삼각대 다리 하나를 어촌계 얼음 봉투 위에 얹어 뒀으니까요. 얼음이 녹는 두 시간 반 동안, 당신은 물 건너에서 알리바이를 만들었죠.\"" },
  { say: "전망대엔 올라가지도 않았소. 태주 얼굴도 못 봤다고.", a: ["e_sd"], ok: "\"00시 14분, 둑에 세워 둔 카메라가 전망대를 찍고 있었습니다. 그림자 둘. 새로 온 쪽 발치에서 형광 띠가 반짝였고, 그가 팔을 치켜들었습니다.\"" },
  { say: "흉기는? 내가 뭘로 쳤다는 거요. 맨손으로?", a: ["e_weight"], ok: "\"망원경 평형추. 4번과 5번 등 사이 갯벌에서 나왔습니다. 3번 등에서 돌아섰다는 사람이 거기까지 던질 수는 없죠.\"" },
  { say: "30년 친구요. 내가 태주를 왜 죽이오. 이유가 없잖소.", a: ["e_film", "e_letter2", "e_draft", "e_log2006"], ok: "\"2006년 8월 11일 22시 41분. 표지등 여섯 개가 모두 꺼져 있었고, 제어함 앞에 당신이 있었습니다. 40분 뒤 윤해인 씨가 노두길에서 물에 휩쓸렸죠. 권태주 씨는 오늘 11시에 그걸 말하려 했습니다.\"" },
  { say: "다 짐작이오. 내 손에 피라도 묻은 걸 봤소?", a: ["e_gloves"], ok: "\"제빙창고 얼음 궤짝 맨 밑에서 '구'라고 적힌 장갑이 나왔습니다. 루미놀 양성, 권태주 씨의 피입니다. 00시 44분, 당신이 노두길에서 나오자마자 창고 불이 켜졌죠.\"" }
],

accuse: [
  { q: "범인은 누구인가?", opts: ["구정택", "권도현", "배수진", "한여름"], a: 0 },
  { q: "동기는?", opts: ["상속 다툼", "리조트 사업 무산", "20년 전 사고의 진실 은폐", "말다툼 끝의 우발적 범행"], a: 2 },
  { q: "범인의 알리바이 트릭은?", opts: ["삼각대 다리를 얼음 위에 얹어, 얼음이 녹아 02:47에 카메라가 쓰러지게 했다", "밀물 때 배를 타고 몰래 섬에 건너갔다", "노두길 CCTV 시각을 조작했다"], a: 0 }
],

confession: [
  "구정택은 한참 동안 창밖 노두길을 바라보았다. 물이 표지등 발목까지 올라와 있었다.",
  "\"그날 밤 술을 마셨소. 타이머가 고장 난 걸 알면서 내일 고치자 했지. 해인 씨가 건너오는 줄은 몰랐어요. 다음 날 아침 일지에 '정상 점등'이라고 쓰는 손이 내 손 같지가 않더라.\"",
  "\"태주가 사진을 내밀면서 그러더군. 미워하는 법을 모르겠다고. 나는 그게 더 무서웠소. 20년 동안 노두길 불을 지킨 사람이, 그 불을 꺼뜨린 사람이 되는 게.\"",
  "\"얼음은 두 시간 반이면 녹소. 물때는 거짓말을 안 하니까, 나도 물때를 믿었지. …둑에 카메라가 하나 더 있을 줄은.\"",
  "그날 저녁, 노두길 표지등 여섯 개가 하나씩 켜졌다. 등지기 없이, 새 타이머만으로. 섬은 이듬해 봄 습지보호구역이 되었고, 기증자 명단에는 두 사람의 이름이 나란히 적혔다. 권태주, 윤해인."
],

badEnd: [
  "당신이 지목한 사람이 경비정에 올랐다. 선착장에는 구정택이 나와 있었다.",
  "\"태주는 유성 보다가 발을 헛디딘 거요. 그 사람, 별 보면 앞을 안 봤으니까.\"",
  "그날 밤에도 노두길 표지등은 평소처럼 켜졌다. 20년 전 그 밤에 왜 꺼져 있었는지 아는 사람은, 이제 그 혼자뿐이다."
],

timeline: [
  { t: "21:30", req: ["ev:e_tide"], text: "노두길 열림 (물 높이 0.8m 아래)" },
  { t: "21:38", req: ["ev:e_cctv"], text: "한여름, 노두길 진입 → 섬" },
  { t: "21:40", req: ["ev:e_phone"], text: "권태주 → '등지기': \"오늘 밤 열두 시, 거기서. 기다릴게.\"" },
  { t: "22:00", req: ["ev:e_lapse"], text: "전망대 카메라, 유성우 타임랩스 시작 (30초 간격)" },
  { t: "23:08", req: ["ev:e_cctv"], text: "권도현, 노두길 진입 → 섬" },
  { t: "23:29", req: ["ev:e_lapse"], text: "전망대에 두 사람. 말다툼 (23:45까지)" },
  { t: "23:30", req: ["ev:e_stream"], text: "한여름, 염전 둑에서 생방송 시작 (01:20까지, 얼굴 캠)" },
  { t: "23:41", req: ["seen:icehouse.meter"], text: "제빙창고 전기 사용 (23:44까지)", hot: 1 },
  { t: "23:58", req: ["ev:e_cctv"], text: "구정택, 노두길 진입 (표지등 점검)" },
  { t: "00:04", req: ["ev:e_cctv"], text: "권도현, 마을로 나옴" },
  { t: "00:10", req: ["ev:e_beacon"], text: "5·6번 등 센서, 섬 쪽으로 걷는 사람 감지", hot: 1 },
  { t: "00:14", req: ["ev:e_sd"], text: "둑 카메라: 전망대에 두 그림자, 한 명이 팔을 치켜든다", hot: 1 },
  { t: "00:16", req: ["ev:e_lapse"], text: "전망대 카메라 구도가 갑자기 바뀜 (누군가 옮김)", hot: 1 },
  { t: "00:17", req: ["ev:e_lapse"], text: "전망대 빨간 작업등 꺼짐" },
  { t: "00:20", req: ["ev:e_cctv"], text: "배수진, 노두길 입구에 왔다가 2분 만에 돌아감" },
  { t: "00:21", req: ["ev:e_suwit"], text: "섬 쪽에서 마을로 오는 불빛 하나", hot: 1 },
  { t: "00:38", req: ["ev:e_cctv"], text: "구정택, 마을로 나옴" },
  { t: "00:40", req: ["ev:e_tide"], text: "노두길 잠김" },
  { t: "00:44", req: ["seen:icehouse.meter"], text: "제빙창고 전기 사용 (00:51까지)", hot: 1 },
  { t: "02:30", req: ["ev:e_lapse"], text: "전망대 카메라 화면이 조금씩 기울기 시작" },
  { t: "02:47", req: ["ev:e_lapse"], alt: ["ev:e_puddle", "ev:e_icebag"], text: "전망대 카메라 쓰러짐 (마지막 프레임)", altText: "얼음 받침이 다 녹아 카메라가 쓰러짐 (가짜 사망 시각)" },
  { t: "05:20", req: ["ev:e_tide"], text: "만조" },
  { t: "06:12", req: [], text: "한여름, 갯바위에서 시신 발견" }
],

hints: {
  1: [
    ["!seen:rocks.body", "갯바위의 시신부터 살펴보자."],
    ["!ev:e_lapse", "전망대에 쓰러진 카메라가 있다. 밤새 무엇을 찍었을까."],
    ["!ev:e_railing", "사고였다면 흔적이 맞아야 한다. 전망대 난간을 보자."],
    ["!ev:e_cctv", "누가 언제 섬에 드나들었나. 마을 쪽 노두길 입구에 카메라가 있다."],
    ["!ev:e_tide", "노두길은 물때에 따라 열리고 닫힌다. 입구의 물때 안내판을 보자."],
    ["!ev:e_phone", "피해자 휴대폰 잠금 문구는 '이 섬에 처음 불이 켜진 해'. 등대 어딘가에 적혀 있다."],
    ["!brk:d1", "권도현은 섬에 안 건너갔다고 했다. CCTV를 내밀어 보자."],
    ["", "수사 노트에서 제1장의 결론을 내릴 수 있다."]
  ],
  2: [
    ["!brk:r3", "한여름은 카메라가 고장 났다고 했다. 그녀의 생방송 기록을 다시 읽어 보자."],
    ["!ev:e_beacon", "어촌계 사무실의 표지등 제어함. 비밀번호 힌트는 물때표에 있다."],
    ["!ev:e_clay", "어촌계 사무실 현관에 장화가 놓여 있다."],
    ["!brk:g1", "구정택은 3번 등까지 갔다 왔다고 했다. 표지등 점검 기록과 맞춰 보자."],
    ["!brk:b1", "배수진은 민박에서 한 발짝도 안 나갔다고 했다. 정말일까?"],
    ["!brk:g3", "구정택은 섬 쪽 끝엔 안 갔다고 했다. 그의 장화에 묻은 흙은 어디 흙인가?"],
    ["", "수사 노트에서 제2장의 결론을 내릴 수 있다."]
  ],
  3: [
    ["!ev:e_weight", "물이 빠졌다. 노두길 갯벌에 무언가 가라앉아 있을지 모른다."],
    ["!ev:e_icebag", "감식팀이 전망대를 정밀 수색 중이다. 배수구까지."],
    ["!ev:e_gloves", "구정택은 노두길에서 나와 어디에 들렀을까. 민박 주인 말을 떠올려 보자."],
    ["!ev:e_film", "본관의 사진 보관함. '우리가 헤어진 날'은 거실 벽 사진에 적혀 있다."],
    ["!brk:g4", "구정택의 '그날 밤 표지등은 다 켜 놨다'에 해인의 사진을 내밀어 보자."],
    ["", "준비가 됐다. 수사 노트에서 최후의 심문을 시작하자."]
  ]
},

finaleNeed: ["ev:e_icebag", "ev:e_weight", "ev:e_gloves", "ev:e_film", "ev:e_sd"],

kinds: {
  tide: tideKind,
  lapse: viewer({ id: "lp", from: 1320, to: 1608, step: .5, speed: .03, caps: LAPSE_CAPS, draw: drawLapse }),
  levee: viewer({ id: "lv", from: 1330, to: 1528, step: 1 / 3, speed: .03, caps: LEVEE_CAPS, draw: drawLevee })
},

/* ───────── 지도: 마을 · 노두길 · 섬 ───────── */
mapSVG(S, H){
  const lv = tideAt(S.min), sub = Math.max(0, Math.min(1, (lv - GATE) / .9));
  const path = "M168 218 C 250 204, 370 234, 470 218";
  let o = `<svg viewBox="0 0 640 400" role="img" aria-label="물치마을, 노두길, 여울섬 지도">
    <defs><pattern id="wv" width="40" height="14" patternUnits="userSpaceOnUse"><path d="M0 7 Q10 2 20 7 T40 7" fill="none" stroke="#173b44" stroke-width="1.2"/></pattern></defs>
    <rect width="640" height="400" fill="#0b2228"/><rect width="640" height="400" fill="url(#wv)"/>
    <path d="M0 18 H160 Q186 120 172 218 Q184 320 160 388 H0 Z" fill="#17262a" stroke="#2f4a50"/>
    <path d="M478 22 Q632 14 630 200 Q636 388 478 380 Q462 300 470 218 Q458 120 478 22 Z" fill="#1e2a24" stroke="#2f4a50"/>
    <path d="${path}" fill="none" stroke="#6d6a5c" stroke-width="10" stroke-linecap="round"/>
    <path d="M420 224 C 440 222, 455 220, 470 218" fill="none" stroke="#8a4a34" stroke-width="10" stroke-linecap="round"/>
    <path d="${path}" fill="none" stroke="#0b2228" stroke-width="13" opacity="${sub.toFixed(2)}"/>`;
  [[188, 215], [238, 208], [288, 211], [338, 220], [388, 226], [438, 222]].forEach(([x, y], k) => {
    o += `<circle cx="${x}" cy="${y}" r="3.5" fill="${sub > .5 ? "#ffc472" : "#a3b8b6"}"/><text x="${x}" y="${y - 9}" text-anchor="middle" fill="#6f8785" style="font:10px 'IBM Plex Mono',monospace">${k + 1}</text>`;
  });
  o += `<text x="86" y="378" text-anchor="middle" fill="#6f8785" style="font:12px 'IBM Plex Sans KR',sans-serif">물치마을</text>
    <text x="556" y="372" text-anchor="middle" fill="#6f8785" style="font:12px 'IBM Plex Sans KR',sans-serif">여울섬</text>
    <g transform="translate(612 30)"><path d="M-5 26 L-3 4 L3 4 L5 26 Z" fill="#a3b8b6"/><rect x="-5" y="0" width="10" height="4" fill="#a3b8b6"/><circle cx="0" cy="-3" r="2.5" fill="#ff7a5c"/></g>`;
  o += H.room("minbak", 16, 40, 140, 44) + H.room("office", 16, 112, 140, 44) + H.room("entrance", 16, 196, 140, 44) + H.room("icehouse", 16, 280, 140, 44);
  o += H.room("gallery", 486, 40, 118, 44) + H.room("rocks", 486, 112, 118, 44) + H.room("house", 486, 196, 118, 44) + H.room("levee", 486, 280, 118, 44);
  o += H.room("causeway", 250, 246, 140, 40);
  o += `<rect x="226" y="320" width="188" height="44" rx="6" fill="#08131a" stroke="#2f4a50"/>
    <text x="320" y="338" text-anchor="middle" fill="#a3b8b6" style="font:500 11px 'IBM Plex Mono',monospace">${H.fmt(S.min)} · 물 높이 ${lv.toFixed(1)}m</text>
    <text x="320" y="355" text-anchor="middle" fill="${lv < GATE ? "#8fd6cc" : "#ffc472"}" style="font:500 12px 'IBM Plex Sans KR',sans-serif">${lv < GATE ? "노두길 열림" : "노두길 잠김"}</text>`;
  return o + `</svg>`;
},

/* ───────── 메인 화면 표지 ───────── */
cover(x, W, H, t, st){
  if(!st.s){ const r = rng(42); st.s = Array.from({length: 120}, () => ({x: r(), y: r() * .66, r: r() * 1.2 + .3, p: r() * 6.28})); st.m = null; st.next = 0; }
  const sea = H * .68, rd = reduce();
  const g = x.createLinearGradient(0, 0, 0, sea); g.addColorStop(0, "#040b10"); g.addColorStop(1, "#123038");
  x.fillStyle = g; x.fillRect(0, 0, W, sea);
  st.s.forEach(s => { x.globalAlpha = .35 + .5 * (rd ? .6 : (Math.sin(t / 700 + s.p) * .5 + .5)); x.fillStyle = "#f4f1e6"; x.beginPath(); x.arc(s.x * W, s.y * H, s.r, 0, 6.283); x.fill(); });
  x.globalAlpha = 1;
  if(!rd){
    if(!st.m && t > st.next){ st.m = {x: W * (.3 + Math.random() * .7), y: H * Math.random() * .25, t0: t}; }
    if(st.m){ const p = (t - st.m.t0) / 700; if(p > 1){ st.m = null; st.next = t + 900 + Math.random() * 2200; }
      else { const len = 90, hx = st.m.x - p * 120, hy = st.m.y + p * 70; const lg = x.createLinearGradient(hx, hy, hx + len * .86, hy - len * .5);
        lg.addColorStop(0, `rgba(230,250,255,${1 - p})`); lg.addColorStop(1, "rgba(230,250,255,0)"); x.strokeStyle = lg; x.lineWidth = 1.6; x.beginPath(); x.moveTo(hx, hy); x.lineTo(hx + len * .86, hy - len * .5); x.stroke(); } }
  }
  x.fillStyle = "#06141a"; x.fillRect(0, sea, W, H - sea);
  x.fillStyle = "rgba(143,214,204,.08)"; for(let k = 0; k < 7; k++){ const o = rd ? 0 : Math.sin(t / 900 + k) * 12; x.fillRect(W * .1 + o, sea + 8 + k * 9, W * .8, 1); }
  x.fillStyle = "#030a0d"; x.beginPath(); x.moveTo(W * .52, sea); x.quadraticCurveTo(W * .72, sea - H * .1, W, sea - H * .06); x.lineTo(W, sea); x.fill();
  const lx = W * .78, top = sea - H * .38;
  x.beginPath(); x.moveTo(lx - 9, sea - H * .07); x.lineTo(lx - 5, top); x.lineTo(lx + 5, top); x.lineTo(lx + 9, sea - H * .07); x.fill();
  x.fillRect(lx - 10, top - 3, 20, 3); x.fillRect(lx - 4, top - 14, 8, 11);
  const on = rd || Math.sin(t / 500) > -.2;
  if(on){ const rg = x.createRadialGradient(lx, top - 8, 0, lx, top - 8, 30); rg.addColorStop(0, "rgba(255,110,80,.8)"); rg.addColorStop(1, "rgba(255,110,80,0)"); x.fillStyle = rg; x.fillRect(lx - 30, top - 38, 60, 60); }
  x.strokeStyle = "rgba(255,196,114,.35)"; x.setLineDash([2, 6]); x.lineWidth = 2; x.beginPath(); x.moveTo(0, sea + H * .12); x.quadraticCurveTo(W * .4, sea + H * .05, W * .62, sea + 2); x.stroke(); x.setLineDash([]);
}
});

})();
