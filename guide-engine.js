/* Shared animation engine. Load a data file defining PATTERNS before this one. */
const W = 640, H = 400;
/* ============ HJÄLPFUNKTIONER ============ */
const $ = id => document.getElementById(id);
const esc = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const KW = 'class|interface|public|private|new|return|var|string|void|static|else|if|int|bool|using|namespace|switch|case|default|decimal|const|readonly|foreach|in|record|async|await|while|true|false|null|continue|break|protected|internal|sealed|abstract|partial|override';
const TOKEN = new RegExp('(\\/\\/.*$)|(\\$?"(?:[^"\\\\]|\\\\.)*")|\\b('+KW+')\\b|\\b([A-Z][A-Za-z0-9_]*)\\b|\\b(\\d+)\\b','g');
function highlight(line){
  let out = '', last = 0, m;
  TOKEN.lastIndex = 0;
  while ((m = TOKEN.exec(line))){
    out += esc(line.slice(last, m.index));
    const cls = m[1] ? 'c' : m[2] ? 's' : m[3] ? 'k' : m[4] ? 't' : 'n';
    out += '<span class="'+cls+'">'+esc(m[0])+'</span>';
    last = m.index + m[0].length;
  }
  return out + esc(line.slice(last));
}

/* ============ TILLSTÅND ============ */
let pat = PATTERNS[0], cur = 0, timer = null, token = 0;
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const boxes = {};
const stage = $('stage'), wrap = $('stagewrap'), svg = $('arrows');

/* Bygg en div per element en gång */
function buildBoxes(){
  Object.keys(boxes).forEach(k => { boxes[k].remove(); delete boxes[k]; });
  pat.elements.forEach(id => {
    const d = document.createElement('div');
    d.className = 'box'; d.style.opacity = 0;
    d.innerHTML = '<div class="bt"></div><div class="bs"></div>';
    stage.appendChild(d); boxes[id] = d;
  });
}

/* Räkna ut tillståndet för ett steg: slå ihop alla steg fram till och med i */
function stateAt(i){
  const st = {};
  pat.elements.forEach(id => st[id] = { x:0, y:0, w:100, h:60, o:0, cls:'', t:'', s:'', d:0, r:0 });
  for (let k = 0; k <= i; k++){
    Object.values(st).forEach(s => { if (s.cls.startsWith('bubble')) s.o = 0; });
    const set = pat.steps[k].set || {};
    Object.keys(set).forEach(id => Object.assign(st[id], set[id]));
    const aft = k < i ? (pat.steps[k].after || {}) : {};
    Object.keys(aft).forEach(id => Object.assign(st[id], aft[id]));
    if (k < i){ Object.keys(set).forEach(id => { st[id].d = 0; }); Object.keys(aft).forEach(id => { st[id].d = 0; }); }
  }
  return st;
}

/* Pratbubblans svans pekar på den som pratar: nedåt om bubblan ligger över personen, uppåt om den ligger under */
function tailFor(st, s){
  const c = r => ({ x: r.x + r.w/2, y: r.y + r.h/2 });
  const me = c(s);
  let best = null, bd = Infinity;
  Object.values(st).forEach(p => {
    if (!/\bperson\b/.test(p.cls) || !/\btalk\b/.test(p.cls)) return;
    const q = c(p), dist = Math.hypot(q.x - me.x, q.y - me.y);
    if (dist < bd){ bd = dist; best = { p, q }; }
  });
  if (!best) return null;
  return { up: best.q.y < me.y, tx: Math.max(14, Math.min(s.w - 14, best.q.x - s.x)) };
}

function applyState(st){
  Object.keys(st).forEach(id => {
    const s = st[id], d = boxes[id];
    d.style.left = s.x+'px'; d.style.top = s.y+'px';
    d.style.width = s.w+'px'; d.style.height = s.h+'px';
    d.style.opacity = s.o;
    d.style.transitionDelay = (s.d || 0) + 'ms';
    d.style.transform = s.r ? 'rotate(' + s.r + 'deg)' : 'none';
    const tail = s.cls.startsWith('bubble') ? tailFor(st, s) : null;
    d.className = 'box ' + s.cls + (tail && tail.up ? ' up' : '');
    d.style.setProperty('--tx', tail ? tail.tx + 'px' : '50%');
    d.dataset.name = s.t;
    d.firstChild.textContent = s.t;
    d.lastChild.textContent = s.s;
    d.lastChild.style.display = s.s ? '' : 'none';
  });
}

/* Pilar: från kant till kant mellan två boxars mittpunkter */
function edge(r, tx, ty){
  const cx = r.x + r.w/2, cy = r.y + r.h/2, dx = tx - cx, dy = ty - cy;
  if (!dx && !dy) return {x:cx, y:cy};
  const k = Math.min((r.w/2)/Math.abs(dx || 1e-9), (r.h/2)/Math.abs(dy || 1e-9));
  return { x: cx + dx*k, y: cy + dy*k };
}
function line(st, a, b){
  const A = st[a], B = st[b];
  const ac = {x:A.x+A.w/2, y:A.y+A.h/2}, bc = {x:B.x+B.w/2, y:B.y+B.h/2};
  return { p: edge(A, bc.x, bc.y), q: edge(B, ac.x, ac.y) };
}
function drawArrows(st, list){
  svg.querySelectorAll('.a').forEach(n => n.remove());
  (list || []).forEach(ar => {
    const { p, q } = line(st, ar.a, ar.b);
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('class', 'a');
    g.style.color = ar.color ? 'var(--'+ar.color+')' : (ar.dash ? 'var(--iface)' : 'var(--accent)');
    const l = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    l.setAttribute('x1', p.x); l.setAttribute('y1', p.y); l.setAttribute('x2', q.x); l.setAttribute('y2', q.y);
    l.setAttribute('stroke', 'currentColor'); l.setAttribute('stroke-width', ar.dash ? 2 : 2.5);
    if (ar.dash) l.setAttribute('stroke-dasharray', '6 5');
    l.setAttribute('marker-end', 'url(#ah)');
    g.appendChild(l);
    if (ar.label){
      const t = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      t.setAttribute('x', (p.x+q.x)/2 + 8); t.setAttribute('y', (p.y+q.y)/2);
      t.setAttribute('fill', 'currentColor'); t.setAttribute('font-size', '13');
      t.setAttribute('font-family', 'ui-monospace,Menlo,Consolas,monospace');
      t.textContent = ar.label; g.appendChild(t);
    }
    svg.appendChild(g);
    requestAnimationFrame(() => requestAnimationFrame(() => g.classList.add('on')));
  });
}

/* Pricken(arna) som bär meddelandet. Flera kan åka samtidigt (eller med delay),
   svar är valfritt, och 'reveal' visar en del när just den pricken kommit fram. */
function runMessage(st, msgs, myToken, done){
  const list = Array.isArray(msgs) ? msgs : [msgs];
  const live = JSON.parse(JSON.stringify(st));
  let left = list.length;
  const fin = () => { left--; if (left === 0 && myToken === token) done(); };
  function reveal(m){
    if (!m.reveal || myToken !== token) return;
    Object.keys(m.reveal).forEach(id => Object.assign(live[id], m.reveal[id]));
    applyState(live);
  }
  list.forEach(m => {
    const { p, q } = line(st, m.a, m.b);
    const el = document.createElement('div');
    el.className = 'packet' + (m.big ? ' big' : ''); el.innerHTML = '<span></span>';
    const span = el.firstChild;
    stage.appendChild(el);
    function leg(from, to, text, cb){
      if (myToken !== token) return;
      span.textContent = text; el.style.opacity = 1;
      const anim = el.animate(
        [{ transform:`translate(${from.x}px,${from.y}px)` }, { transform:`translate(${to.x}px,${to.y}px)` }],
        { duration: m.dur || 1100, easing:'ease-in-out', fill:'forwards' });
      anim.onfinish = () => { if (myToken === token) cb(); };
    }
    const end = () => { el.remove(); fin(); };
    const arrive = () => { reveal(m); if (m.back) leg(q, p, m.back, end); else end(); };
    setTimeout(() => leg(p, q, m.out, arrive), m.delay || 0);
  });
}

function showOut(lines, animate){
  const o = $('out');
  o.hidden = !(lines && lines.length) && !animate;
  o.innerHTML = '<span class="p">' + esc(pat.steps[cur].prompt || pat.prompt || '$ dotnet run') + '</span>' +
    (lines || []).map((l, i) => {
      const anim = animate === 'all' || (animate && i === lines.length-1);
      return '<span class="l"'+(anim ? '' : ' style="animation:none"')+'>'+esc(l)+'</span>';
    }).join('');
}

/* Delar som ska dyka upp först när meddelandet kommit fram */
function applyAfter(st, step){
  if (!step.after) return;
  const st2 = JSON.parse(JSON.stringify(st));
  Object.keys(step.after).forEach(id => Object.assign(st2[id], step.after[id]));
  applyState(st2);
}

/* ============ VISA ETT STEG ============ */
function show(i){
  cur = Math.max(0, Math.min(pat.steps.length-1, i));
  const step = pat.steps[cur], st = stateAt(cur), myToken = ++token;
  stage.querySelectorAll('.packet').forEach(n => n.remove());

  if ($('code')){
    const inRange = (n, r) => r && n >= r[0] && n <= r[1];
    $('code').innerHTML = step.code.split('\n').map((l, i) => {
      const n = i + 1;
      const mark = (step.covered || []).includes(n) ? ' cov'
        : (step.missed || []).includes(n) ? ' miss'
        : inRange(n, step.hl) ? ' hl' : '';
      return '<span class="ln' + mark + '"><b>' + n + '</b>' + highlight(l) + '</span>';
    }).join('');
  }
  $('title').textContent = (cur+1) + '. ' + step.title;
  $('text').innerHTML = step.text;
  const tip = $('tip'); tip.hidden = !step.tip; tip.innerHTML = step.tip || '';

  applyState(st);
  drawArrows(st, []);
  const prevLines = (pat.steps.slice(0, cur).reverse().find(x => x.lines) || {}).lines;
  const own = step.lines;
  const msgs = step.msgs || step.msg;

  const delay = reduce ? 0 : 850;
  setTimeout(() => {
    if (myToken !== token) return;
    drawArrows(st, step.arrows);
    if (msgs && !reduce){
      showOut(step.msgs ? [] : (own ? own.slice(0, -1) : []), false);
      runMessage(st, msgs, myToken, () => { applyAfter(st, step); showOut(own, own ? (step.msgs ? 'all' : true) : false); });
    } else {
      applyAfter(st, step);
      showOut(own || (step.keepOut ? prevLines : null) || [], false);
    }
  }, delay);
  if (!own && !step.keepOut) showOut([], false);

  document.querySelectorAll('.dot').forEach((d, n) => {
    d.setAttribute('aria-current', n === cur ? 'step' : 'false');
    d.classList.toggle('done', n < cur);
  });
  $('back').disabled = cur === 0;
  $('next').disabled = cur === pat.steps.length-1;
  try { history.replaceState(null, '', '#' + pat.id + '-' + (cur+1)); } catch (e) {}
}

/* ============ UI ============ */
function buildSteps(){
  const sp = $('steps'); sp.innerHTML = '';
  pat.steps.forEach((st, n) => {
    const d = document.createElement('button');
    d.className = 'dot'; d.type = 'button'; d.textContent = n+1; d.title = st.title;
    d.addEventListener('click', () => { stop(); show(n); });
    sp.appendChild(d);
  });
}
function buildUI(){
  const pk = $('patterns');
  PATTERNS.forEach(p => {
    const b = document.createElement('button');
    b.className = 'chip'; b.type = 'button'; b.textContent = p.name; b.dataset.id = p.id;
    b.setAttribute('role', 'tab');
    b.addEventListener('click', () => setPattern(p, 0));
    pk.appendChild(b);
  });
}
function setPattern(p, step){
  stop(); token++;
  pat = p;
  document.querySelectorAll('#patterns .chip[data-id]').forEach(c =>
    c.setAttribute('aria-selected', c.dataset.id === p.id ? 'true' : 'false'));
  $('blurb').innerHTML = p.blurb;
  buildBoxes(); buildSteps();
  show(step);
}
function fit(){
  const k = wrap.clientWidth / W;
  stage.style.transform = 'scale('+k+')';
  wrap.style.height = (H*k)+'px';
}
function stop(){ clearInterval(timer); timer = null; $('play').textContent = '▶ Spela upp'; }
function play(){
  if (timer){ stop(); return; }
  if (cur >= pat.steps.length-1) show(0);
  $('play').textContent = '⏸ Pausa';
  timer = setInterval(() => {
    if (cur >= pat.steps.length-1){ stop(); return; }
    show(cur+1);
  }, 8500);
}
$('next').addEventListener('click', () => { stop(); show(cur+1); });
$('back').addEventListener('click', () => { stop(); show(cur-1); });
$('play').addEventListener('click', play);
if ($('copy')) $('copy').addEventListener('click', async () => {
  const b = $('copy');
  try { await navigator.clipboard.writeText(pat.steps[cur].code); b.textContent = 'Kopierad ✓'; }
  catch (e) { b.textContent = 'Markera koden själv'; }
  setTimeout(() => b.textContent = 'Kopiera', 1800);
});
document.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight'){ stop(); show(cur+1); }
  if (e.key === 'ArrowLeft'){ stop(); show(cur-1); }
});
window.addEventListener('resize', fit);

buildUI(); fit();
{
  const m = /^#([a-z]+)-(\d+)$/.exec(location.hash);
  const p = m ? (PATTERNS.find(x => x.id === m[1]) || PATTERNS[0]) : PATTERNS[0];
  setPattern(p, m ? parseInt(m[2], 10) - 1 : 0);
}
