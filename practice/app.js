{
const $ = i => document.getElementById(i), UN = window.UNITS, IV = [1, 3, 7, 16, 35];
const nums = Object.keys(UN).map(Number).sort((a, b) => a - b);
nums.forEach(n => { const m = document.createElement('main'); m.id = 'u' + n; m.hidden = true; $('review').before(m); });
{ const m = document.createElement('main'); m.id = 'a'; m.hidden = true; $('review').before(m); }
$('us').innerHTML = nums.map(n => `<a href="#u${n}" data-v="u${n}" aria-label="第${n}單元${UN[n].title}">${n}</a>`).join('') + '<a href="#a" data-v="a">附錄</a>';
const QS = {}; Object.entries(UN).forEach(([n, u]) => u.qs.forEach(q => { q.unit = n; QS[q.id] = q; }));
const pad = n => String(n).padStart(2, '0'), ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const today = () => ymd(new Date()), plus = n => { const d = new Date(); d.setHours(12); d.setDate(d.getDate() + n); return ymd(d); };
const md = s => { const [, m, d] = s.split('-'); return `${+m}/${+d}`; };

/* ---- 儲存：data/users/<id>/progress 一份文件，逐題以時間t較新者為準合併 ---- */
/* q[id]={a答案,ok對錯,w累計錯,n計分次數,s複習階段,due下次日期,d上次計分日,t時間}；read[單元]={on,t} */
let S = {q: {}, read: {}}, ref = null, busy = false, again = false, tm = 0, linking = false; const KEY = 'sge-progress';
const merge = (a, b) => { const o = {q: {...a.q}, read: {...a.read}}; for (const k of ['q', 'read']) for (const [i, v] of Object.entries((b && b[k]) || {})) if (v && (!o[k][i] || (v.t || 0) > (o[k][i].t || 0))) o[k][i] = {...v}; return o; };
const st = (t, c = '') => { $('st').textContent = t; $('st').className = c; };
const clock = () => { const d = new Date(); return pad(d.getHours()) + ':' + pad(d.getMinutes()); };
/* owner＝這台裝置上的紀錄屬於哪個帳號；沒連上雲端前是null，連上後歸給當時的帳號 */
let owner = null; const T0 = Date.now(), stored = () => { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } };
const absorb = d => { if (d && (!owner || !d.uid || d.uid === owner)) { S = merge(S, d); owner = owner || d.uid || null; } };
const keep = () => { absorb(stored()); try { localStorage.setItem(KEY, JSON.stringify({...S, uid: owner})); } catch (e) {} };
/* 有沒有雲端還沒收到的紀錄 */
const ahead = c => ['q', 'read'].some(k => Object.entries(S[k]).some(([i, v]) => !(c && c[k] && c[k][i]) || (v.t || 0) > (c[k][i].t || 0)));
absorb(stored());
const push = async () => { if (!ref) return; if (busy) { again = true; return; } busy = true; st('儲存中…');
 try { const c = await ref.get(); S = merge(S, c.exists ? c.data() : null); await ref.set({q: S.q, read: S.read, t: Date.now()}); keep(); st('已存雲端' + clock(), 'ok'); }
 catch (e) { st('儲存失敗，點此重試', 'err'); }
 busy = false; if (again) { again = false; push(); } };
/* 不在claude.ai上（例如GitHub Pages）時，只存這台裝置 */
const solo = !(window.claude && window.claude.use);
const save = () => { keep(); badge(); if (solo || !ref) { st(solo || linking ? '已存此裝置' + clock() : '已存此裝置，點此連雲端', solo ? 'ok' : linking ? '' : 'err'); return; } st('儲存中…'); clearTimeout(tm); tm = setTimeout(push, 500); };
const link = async () => { if (solo) { st('進度存此裝置', 'ok'); paint(); return; } if (linking) return; linking = true; st('連線中…');
 const t = setTimeout(() => { if (!ref) { linking = false; st('雲端連線較慢，點此重試', 'err'); } }, 10000);
 try { const [db, us] = await Promise.all([window.claude.use('db'), window.claude.use('user')]), id = us ? await us.id() : null; if (!db || !id) throw 0;
  const r = db.doc('data/users/' + id + '/progress'), c = await r.get(), d = c.exists ? c.data() : null;
  if (owner && owner !== id) { const mine = k => Object.fromEntries(Object.entries(S[k]).filter(([, v]) => v.t >= T0)); S = {q: mine('q'), read: mine('read')}; } /* 換了帳號：只留這次開頁後的作答 */
  owner = id; ref = r; S = merge(S, d); keep(); if (ahead(d)) push(); else st('雲端已同步', 'ok'); }
 catch (e) { if (!ref) st('未連上雲端，點此重試', 'err'); }
 clearTimeout(t); linking = false; paint(); };
/* 網路恢復或切回頁面時，自動補連、補傳 */
const retry = () => { if (solo) return; if (!ref) link(); else if ($('st').classList.contains('err')) push(); };
addEventListener('online', retry);
$('st').addEventListener('click', () => { if ($('st').classList.contains('err')) ref ? push() : link(); });
document.addEventListener('visibilitychange', async () => { if (document.hidden) return; retry(); if (!ref || busy) return; try { const c = await ref.get(); S = merge(S, c.exists ? c.data() : null); badge(); } catch (e) {} });

/* ---- 計分與複習排程：同一天重做只算練習；未到期答對不改日期 ---- */
const gap = (s, w) => s && w >= 3 ? Math.ceil(IV[s] / 2) : IV[s];
const grade = (id, a, ok) => { const r = {w: 0, n: 0, s: 0, due: '', d: '', ...S.q[id]}, T = today(); let msg = '';
 if (r.d !== T) { r.n++;
  if (!ok) { r.w++; r.s = 0; r.due = plus(1); msg = `已排入複習：${md(r.due)}`; }
  else if (r.due && r.due <= T) { r.s++; if (r.s >= IV.length) { r.due = ''; msg = '五次都答對，這題畢業了。'; } else { r.due = plus(gap(r.s, r.w)); msg = `下次複習：${md(r.due)}（隔${gap(r.s, r.w)}天）`; } }
  r.d = T; }
 if (!msg) msg = r.due ? `今天已計過分，這次算練習。下次複習：${md(r.due)}` : ok ? '' : '今天已計過分，這次算練習。';
 r.a = a; r.ok = ok; r.t = Date.now(); S.q[id] = r; save(); return msg; };
const dueList = () => { const T = today(); return Object.keys(S.q).filter(i => QS[i] && S.q[i].due && S.q[i].due <= T).sort((a, b) => { const x = S.q[a], y = S.q[b]; return (y.w >= 3) - (x.w >= 3) || (x.due < y.due ? -1 : x.due > y.due ? 1 : y.w - x.w); }); };
const marks = () => { let a = 0, ok = 0; nums.forEach(n => { const r = UN[n].qs.map(q => S.q[q.id]).filter(Boolean); a += r.length; ok += r.filter(x => x.ok).length; const b = $('n' + n)?.querySelector('b'); if (b) b.textContent = n + (r.length === UN[n].qs.length ? '✓' : ''); });
 const d = dueList().length; $('tot').textContent = a ? `已作答${a}/${Object.keys(QS).length}題，答對${ok}題${d ? `，今天有${d}題要複習` : ''}` : `共14個單元、${Object.keys(QS).length}題`; };
const badge = () => { marks(); const n = dueList().length; $('due').textContent = n ? `（${n}）` : ''; };

/* ---- 題目元件 ---- */
const parse = v => { const t = v.normalize('NFKC').replace(/[,\s%\u4e00-\u9fff]/g, '').replace(/[−–—]/g, '-'); let m; if ((m = t.match(/^(-?\d+\.?\d*)\/(\d+\.?\d*)$/)) && +m[2]) return m[1] / m[2]; return /^-?(\d+\.?\d*|\.\d+)$/.test(t) ? +t : NaN; };
const draft = {};
const card = (q, no, review) => { const el = document.createElement('div'); el.className = 'q'; el.id = (review ? 'r-' : 'q-') + q.id;
 const draw = (rec, msg) => { const done = !!rec;
  el.innerHTML = `<p>${review ? `<small>第${q.unit}單元・${q.lv}・累計錯${(S.q[q.id] || {}).w || 0}次</small>` : no + '. '}${q.q}</p>${q.tb || ''}` + (q.opts
   ? `<div class="opts">${q.opts.map((o, i) => `<button type="button" data-i="${i}" ${done ? 'disabled' : ''} class="${done ? i === q.ans ? 'r' : i === rec.a ? 'w' : '' : ''}">${o}</button>`).join('')}</div>`
   : `<form class="num"><input id="${el.id}-in" inputmode="text" autocomplete="off" aria-label="你的答案" ${done ? 'readonly' : ''}><span>${q.unitLabel}</span>${done ? '' : '<button class="btn go">對答案</button>'}<span class="hint" role="status"></span></form>`);
  const inp = el.querySelector('input'); if (inp) { inp.value = done ? rec.a : draft[el.id] || ''; inp.addEventListener('input', () => { draft[el.id] = inp.value; }); }
  if (done) { const v = parse(String(rec.a)), m = rec.ok ? '' : q.opts ? q.why[rec.a] : (q.miss.filter(x => Math.abs(x[0] - v) <= .06).sort((x, y) => Math.abs(x[0] - v) - Math.abs(y[0] - v))[0] || [])[1] || '看看下面的步驟，找出從哪一步開始不同。';
   const f = document.createElement('div'); f.className = 'fb' + (rec.ok ? ' ok' : ''); f.setAttribute('role', 'status');
   f.innerHTML = `<b>${rec.ok ? '答對了' : '還不對'}</b>${m ? `<p>${m}</p>` : ''}${msg ? `<p class="sym">${msg}</p>` : ''}<p><b>逐步詳解</b></p><ol>${q.steps.map(s => `<li>${s}</li>`).join('')}</ol><div class="note"><b>常見錯誤</b>${q.trap}</div>${review ? '' : '<button type="button" class="btn redo">重做這題</button>'}`;
   el.append(f); f.querySelector('.redo')?.addEventListener('click', () => { draft[el.id] = ''; draw(null); el.querySelector('input,button')?.focus(); }); } };
 const answer = (a, ok) => { const msg = grade(q.id, a, ok); draft[el.id] = ''; draw({a, ok}, msg); if (!review) prog(q.unit); else left(); };
 el.addEventListener('submit', e => { e.preventDefault(); const v = el.querySelector('input').value.trim(), n = parse(v); if (isNaN(n)) { el.querySelector('.hint').textContent = '請填一個數字'; return; } answer(v.slice(0, 20), Math.abs(n - q.ans) <= q.tol); });
 el.addEventListener('click', e => { const b = e.target.closest('.opts button'); if (b && !b.disabled) answer(+b.dataset.i, +b.dataset.i === q.ans); });
 const r = S.q[q.id]; draw(!review && r && r.t && r.a !== undefined ? r : null); return el; };

/* ---- 單元頁 ---- */
const built = {};
const prog = n => { const u = UN[n], r = u.qs.map(q => S.q[q.id]).filter(Boolean), ok = r.filter(x => x.ok).length, m = $('u' + n); if (!m.firstChild) return;
 m.querySelector('.bar2 i').style.width = r.length / u.qs.length * 100 + '%'; m.querySelector('.ps').textContent = `已作答${r.length}/${u.qs.length}題，目前答對${ok}題`;
 const b = m.querySelector('.rd'), on = !!(S.read[n] && S.read[n].on); b.setAttribute('aria-pressed', on); b.textContent = on ? '已讀✓' : '標記已讀'; };
const quiz = n => { const u = UN[n], box = $('u' + n).querySelector('.qz'); box.textContent = ''; let lv = '', i = 0;
 u.qs.forEach(q => { if (q.lv !== lv) { lv = q.lv; const h = document.createElement('h3'); h.className = 'lvl'; h.textContent = lv; box.append(h); } box.append(card(q, ++i)); }); };
const tex = (root, k = 0) => { if (!window.katex) { if (k < 40) setTimeout(() => tex(root, k + 1), 250); return; } root.querySelectorAll('[data-tex]').forEach(e => { try { katex.render(e.dataset.tex, e, {displayMode: true}); } catch (x) {} }); };
const build = n => { const u = UN[n], m = $('u' + n); if (built[n]) return; built[n] = 1;
 m.innerHTML = `<header class="hero unithero"><div class="wrap"><div>${u.hero}<div class="bar2"><i></i></div><p class="ps sym"></p></div><div class="simbox">${u.heroSim}</div></div></header>${u.body}<section><div class="wrap"><h2>練習題</h2><p class="intro">數字題可以填小數或分數。答錯會排進複習，隔天再考；同一天重做只算練習。</p><div class="qz"></div><p style="margin-top:24px"><button type="button" class="btn rd"></button> ${UN[+n + 1] ? `<a class="btn" href="#u${+n + 1}">下一單元：${UN[+n + 1].title}</a>` : '<a class="btn" href="#review">去複習錯題</a> <a class="btn" href="#a">附錄：統計講義</a>'}</p></div></section>`;
 m.querySelector('.rd').addEventListener('click', () => { S.read[n] = {on: !(S.read[n] && S.read[n].on), t: Date.now()}; save(); prog(n); });
 u.init(m); quiz(n); prog(n); tex(m); };

/* ---- 複習頁 ---- */
let queue = [];
const left = () => { const n = dueList().length, e = document.querySelector('#review .lf'); if (e) e.textContent = n ? `今天還有${n}題` : '今天的複習做完了'; next(); };
const next = () => { const e = document.querySelector('#review .nx'); if (e) e.hidden = false; };
const review = () => { const m = $('review'); queue = dueList(); const T = today(), up = Object.keys(S.q).filter(i => QS[i] && S.q[i].due > T).sort((a, b) => S.q[a].due < S.q[b].due ? -1 : 1);
 m.innerHTML = `<section><div class="wrap"><h1 style="font-size:clamp(30px,5vw,44px)">錯題複習</h1><p class="lf intro">${queue.length ? `今天有${queue.length}題到期` : '今天沒有到期的題目'}</p><p class="sym">答錯隔1天再考，之後每答對一次，間隔拉長為3、7、16、35天；再錯就回到1天。累計錯3次以上，間隔減半並排在最前面。</p><div class="qz"></div><p><button type="button" class="btn go nx" hidden>下一題</button></p></div></section><section><div class="wrap"><h2>接下來的排程</h2>${up.length ? `<div class="rows">${up.map(i => `<div class="row"><h3>${md(S.q[i].due)}</h3><p><small>第${QS[i].unit}單元・${QS[i].lv}</small>${QS[i].q}</p><p><small>累計錯</small>${+S.q[i].w || 0}次</p></div>`).join('')}</div>` : '<p>目前沒有排程。做題時答錯的題目會自動出現在這裡。</p>'}</div></section>`;
 const box = m.querySelector('.qz'), nx = m.querySelector('.nx'), one = () => { const id = dueList()[0]; nx.hidden = true; box.textContent = ''; if (id) box.append(card(QS[id], 0, true)); else review(); };
 nx.addEventListener('click', one); if (queue.length) one(); };

/* ---- 分頁 ---- */
let view = '', axb = 0;
const tab = () => { const u = $('us'), c = u.querySelector('[aria-current]'); if (c) u.scrollLeft = c.offsetLeft - u.offsetLeft - (u.clientWidth - c.offsetWidth) / 2; };
new ResizeObserver(tab).observe($('us'));
const route = () => { const h = location.hash.slice(1), ch = /^a\d+$/.test(h), v = ch ? 'a' : h === 'a' || h === 'review' || UN[h.slice(1)] && h[0] === 'u' ? h : 'map-view', same = v === view; view = v;
 document.querySelectorAll('main').forEach(m => { m.hidden = m.id !== v; }); document.querySelectorAll('.top a').forEach(a => a.dataset.v === v ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
 tab();
 if (v === 'review') review(); else if (v === 'a') { if (!axb) { axb = 1; window.AX.init($('a'), {S: () => S, save}); } } else if (v !== 'map-view') { build(v.slice(1)); }
 if (ch) $(h)?.scrollIntoView(); else if (v === 'map-view' && h && h !== v) $(h)?.scrollIntoView(); else if (!same || h === v) scrollTo(0, 0); };
const paint = () => { badge(); Object.keys(built).forEach(n => { const f = document.activeElement; if (!(f && f.matches && f.matches('.num input'))) quiz(n); prog(n); }); if (axb) window.AX.paint(); if (view === 'review') review(); };
addEventListener('hashchange', route);
const hot = window.claude?.hot; hot?.snapshot?.(() => ({draft, view}));
const start = d => { Object.assign(draft, d.draft || {}); window.redrawMap?.(); if (!location.hash && d.view && d.view !== 'map-view') history.replaceState(null, '', '#' + d.view); route(); link(); };
hot?.ready ? hot.ready(start) : start(hot?.data ?? {});
}
