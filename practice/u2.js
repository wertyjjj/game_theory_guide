/* 第2單元：抽樣分配與標準誤。答案由 verify/u2.py 獨立驗算 */
(window.UNITS = window.UNITS || {})[2] = {
title: '抽樣分配與標準誤',
hero: `<h1>抽樣分配與<br>標準誤</h1>
<p>想知道全校學生平均等公車多久，你問了幾個人，朋友也問了幾個人，兩個平均不會一樣。誰都沒算錯，只是抽到的人不同。<mark>標準誤就是在回答：這個平均，換一批人大概會差多少</mark>。</p>
<p>學完你會：分清標準差和標準誤、算標準誤、判斷要問多少人，以及看出「樣本很大」救不了什麼。</p>`,
heroSim: `<h2 class="simh">重複抽樣，看平均怎麼跳</h2>
<div class="seg" id="u2pop" role="group" aria-label="母體形狀" style="margin-top:10px"><button type="button" data-k="0">均勻</button><button type="button" data-k="1">右偏</button><button type="button" data-k="2">兩極</button></div>
<svg id="u2s1" class="chart" style="height:290px;margin-top:12px" role="img" aria-label="上方是母體分配，下方是樣本平均的分配"></svg>
<label class="sl"><span>每次問幾個人（n）</span><input type="range" id="u2n" min="0" max="5" step="1" value="2"><output></output></label>
<div class="seg"><button type="button" id="u2one">抽1次</button><button type="button" id="u2many">抽1,000次</button><button type="button" id="u2clr">清除</button></div>
<div class="read" id="u2r1" aria-live="polite"></div>`,
body: `
<section><div class="wrap"><h2>先講直覺：問越多人，運氣越會互相抵銷</h2>
<p class="intro">問1個人，剛好問到等最久的，平均就偏很多。問30個人，有人等很久、有人馬上就上車，一高一低會抵銷掉，平均就比較穩。</p>
<h3>在上面的模擬器試試看</h3><ol>
<li>按幾次「抽1次」，看圓點：每次抽到的人不同，平均的位置也跟著跳。</li>
<li>按「抽1,000次」，下方的長條就是<b>抽樣分配</b>：一千個平均排在一起的樣子。</li>
<li>把n從5調到100，長條變窄，中心還是在黃線（真正的平均）附近。</li>
<li>選「兩極」再把n從1慢慢調大。母體明明有兩座山，平均的分配卻變成一座鐘形的山。</li></ol></div></section>

<section><div class="wrap"><h2>三種「分配」不要混在一起</h2><div class="rows">
<div class="row"><h3>母體分配</h3><p>全校每個人各等多久。</p><p>散開的程度叫<b>標準差σ</b>。不管你問幾個人，它都不會變。</p></div>
<div class="row"><h3>樣本資料</h3><p>你實際問到的那n個人各等多久。</p><p>它長得像母體。問越多人，只會越像母體，<b>不會變成鐘形</b>。</p></div>
<div class="row"><h3>抽樣分配</h3><p>重複很多次「問n個人算平均」，這些平均的分布。</p><p>散開的程度叫<b>標準誤SE</b>。n越大，它越小。</p></div></div></div></section>

<section><div class="wrap two"><div><h2>標準誤的公式</h2>
<div class="eq" data-tex="SE(\\bar X)=\\frac{\\sigma}{\\sqrt n}">SE(X̄)＝σ／√n</div>
<p class="sym"><b>X̄</b>是樣本平均，<b>σ</b>是母體標準差，<b>n</b>是抽樣人數。前提是每個人<b>各自獨立</b>抽出來。</p>
<p><b>為什麼是開根號？</b>n個獨立的人加起來，變異數變成n倍；除以n算平均，變異數要除以n²。兩步合起來是σ²÷n，再開根號就是σ÷√n。</p>
<p>所以<mark>人數變4倍，標準誤只會減半</mark>。越到後面，想更精準就越貴。</p>
<h3 style="margin-top:22px">不知道σ怎麼辦</h3>
<p>用樣本算出來的標準差s代替：</p>
<div class="eq" data-tex="s=\\sqrt{\\frac{\\sum (x_i-\\bar x)^2}{n-1}},\\quad SE\\approx\\frac{s}{\\sqrt n}">s＝√[Σ(xᵢ−x̄)²／(n−1)]，SE≈s／√n</div>
<p class="sym">除以<b>n−1</b>，是因為x̄本來就是照這批資料算的，離資料特別近，除以n會低估真正的散開程度。</p></div>
<div><h2>中央極限定理</h2>
<p>只要n夠大，樣本平均的分配就接近鐘形的常態分配，母體長什麼樣都可以（變異數要存在）。母體越歪，需要的n越大。</p>
<div class="eq" data-tex="\\bar X\\;\\approx\\;N\\!\\left(\\mu,\\ \\frac{\\sigma^2}{n}\\right)">X̄近似N(μ, σ²／n)</div>
<p class="sym"><b>μ</b>是母體平均。常態分配有好記的規律：約68%落在μ的1個標準誤內，約95%落在2個標準誤內。</p>
<h3 style="margin-top:22px">算一次給你看</h3><p>外送時間平均30分鐘、標準差8分鐘。隨機抽64單，樣本平均超過32分鐘的機率大約多少？</p>
<ol><li>標準誤：8÷√64＝8÷8＝<b>1分鐘</b></li><li>32離30有幾個標準誤：(32−30)÷1＝<b>2個</b></li><li>約95%在正負2個標準誤內，剩5%平分到兩邊</li><li>只問「超過」這一邊：約<b>2.5%</b></li></ol>
<div class="note"><b>常見錯誤</b>拿8分鐘去除，算成只差0.25個標準差。8分鐘是單一訂單的散開程度，題目問的是64單的平均。</div></div></div></section>

<section><div class="wrap"><h2>什麼樣的猜法才算好</h2>
<p class="intro">真正的平均是50（模擬資料，標準差25）。三種猜法各重複300次，每個點是一次猜測。黃線是真正的答案。</p>
<div class="two sim"><div><svg id="u2s2" class="chart" style="height:300px" role="img" aria-label="三種估計方法的300次結果"></svg></div>
<div><label class="sl"><span>每次問幾個人（n）</span><input type="range" id="u2m" min="0" max="5" step="1" value="2"><output></output></label>
<table><thead><tr><th>猜法</th><th>偏誤</th><th>標準誤</th><th>MSE</th></tr></thead><tbody id="u2t"></tbody></table>
<div class="read" id="u2r2" aria-live="polite"></div></div></div>
<div class="rows" style="margin-top:18px">
<div class="row"><h3>不偏</h3><p>重複很多次，平均起來剛好猜中。</p><p>「樣本平均」和「只問第一個人」都不偏，但後者很不穩。</p></div>
<div class="row"><h3>一致</h3><p>n越大，越靠近正確答案。</p><p>「只問第一個人」不管n多大都沒進步；「打九折」會很穩地停在錯的位置。</p></div>
<div class="row"><h3>MSE</h3><p>偏誤的平方，加上標準誤的平方。</p><p>n很小時，打九折的MSE反而較低：<mark>多一點偏誤，換到少一點跳動</mark>。</p></div></div></div></section>

<section><div class="wrap"><h2>這個觀念會用在哪裡</h2><div class="rows">
<div class="row"><h3>檢定（第3單元）</h3><p>把估計值除以標準誤，就知道它離0有幾個標準誤。</p><p>離得夠遠，才不像是運氣造成的。</p></div>
<div class="row"><h3>迴歸（第4單元）</h3><p>迴歸表括號裡的數字，常常就是斜率的標準誤。</p><p>斜率也是用樣本算的，換一批人一樣會跳。</p></div>
<div class="row"><h3>因果推論（第5單元起）</h3><p>偏誤不會因為樣本變大而消失。</p><p>大樣本只會讓你更有把握地得到錯的數字，所以才需要DID、IV、RDD。</p></div></div></div></section>`,
qs: [
{id:'u2-1',lv:'基礎',q:'每天的咖啡花費標準差是12元。隨機抽36天算平均，這個平均的標準誤是多少元？',ans:2,tol:.01,unitLabel:'元',
 miss:[[.333,'你除以了36。要除以36的平方根，也就是6。'],[12,'12是單日花費的標準差，平均會比單日穩定得多。'],[72,'要除以√n，不是乘。人越多，平均應該越穩。']],
 steps:['找出σ＝12、n＝36','開根號：√36＝6','標準誤：12÷6＝2'],
 trap:'忘記開根號，算成12÷36≈0.33。這會讓你以為結果比實際更精準。'},
{id:'u2-2',lv:'基礎',q:'下面哪一個是在描述「樣本平均的抽樣分配」？',opts:['全校3,000人各自的通勤時間','反覆抽50人算平均，這些平均的分布','我抽到的50人各自的通勤時間','把樣本從50人增加到500人後的通勤時間'],ans:1,
 why:['這是母體分配，每個點是一個人。','','這是一份樣本資料，每個點仍然是一個人。','這還是一份樣本資料，只是人比較多。'],
 steps:['先問「圖上的每一個點是什麼」','抽樣分配的每一個點，是一整組樣本算出的平均','只有「反覆抽50人算平均」符合'],
 trap:'把自己手上那份資料的分布當成抽樣分配。實際上我們通常只抽一次，抽樣分配是想像「如果重複很多次」。'},
{id:'u2-3',lv:'基礎',q:'訪問25人時，樣本平均的標準誤是6分鐘。改成隨機訪問100人，標準誤會變成幾分鐘？',ans:3,tol:.01,unitLabel:'分鐘',
 miss:[[1.5,'人數變4倍，標準誤不會變成1/4，要開根號。'],[24,'方向反了，人越多標準誤越小。'],[6,'人數增加，標準誤會跟著變小。不變的是母體標準差。']],
 steps:['人數變成100÷25＝4倍','標準誤要除以√4＝2','6÷2＝3','驗算：σ＝6×√25＝30，30÷√100＝3'],
 trap:'以為人數4倍，誤差就變1/4。想把誤差減半，要付出4倍的人數。'},
{id:'u2-4',lv:'應用',q:'隨機抽5個人，每天喝水4、6、8、10、12杯。估計樣本平均的標準誤，取到小數第2位。',ans:1.4142,tol:.015,unitLabel:'杯',
 miss:[[3.162,'3.16是樣本標準差s，還要再除以√5。'],[1.265,'算變異數時你除以了n＝5。用樣本估計要除以n−1＝4。'],[2,'2是s²÷n，還沒開根號。'],[.632,'你把s除以5了，要除以√5。']],
 steps:['平均：(4＋6＋8＋10＋12)÷5＝8','距離平方：16、4、0、4、16，總和40','樣本變異數：40÷(5−1)＝10，所以s＝√10≈3.162','標準誤：3.162÷√5≈1.41'],
 trap:'少做一步。先除以n−1得到s，再除以√n得到標準誤，兩次除法的目的不同。'},
{id:'u2-5',lv:'應用',q:'機器裝的米每包平均250公克、標準差15公克。隨機抽25包，樣本平均低於244公克的機率大約是多少％？（約95%落在正負2個標準誤內）',ans:2.5,tol:.3,unitLabel:'％',
 miss:[[5,'5%是高、低兩邊加起來。題目只問「低於」這一邊。'],[34.5,'你用了15公克當尺。這是單包的標準差，25包的平均要用標準誤3公克。'],[97.5,'97.5%是高於244公克的機率。'],[.025,'數字對了，但題目要百分比，請填2.5。']],
 steps:['標準誤：15÷√25＝3公克','244離250有幾個標準誤：(244−250)÷3＝−2','約5%落在正負2個標準誤之外','低的那一邊占一半：5%÷2＝2.5%（查表的精確值約2.3%，填這個也算對）'],
 trap:'用單包的標準差15去算。先看題目問的是「一包」還是「25包的平均」。'},
{id:'u2-6',lv:'應用',q:'某網頁真正的點擊率是20%。隨機給400位訪客看，樣本點擊率的標準誤是多少個百分點？（有點擊記1、沒點擊記0，標準差是√[p(1−p)]）',ans:2,tol:.01,unitLabel:'個百分點',
 miss:[[40,'0.4是單一訪客的標準差，還要除以√400。'],[.04,'0.0004是變異數，要先開根號。'],[.02,'數字對了，但題目要百分點，請填2。'],[.1,'0.4要除以√400＝20，不是除以400。']],
 steps:['單一訪客的標準差：√(0.2×0.8)＝√0.16＝0.4','比例就是0和1的平均，所以一樣除以√n','0.4÷√400＝0.4÷20＝0.02，也就是2個百分點'],
 trap:'以為比例要另外背一套公式。比例就是0和1的平均，標準誤的算法完全相同。'},
{id:'u2-7',lv:'挑戰',q:'每人每月娛樂支出的標準差約500元。想讓樣本平均的標準誤降到20元，至少要隨機抽幾人？',ans:625,tol:.01,unitLabel:'人',
 miss:[[25,'25是√n，還要平方才是人數。'],[12500,'你算成500²÷20，20也要平方。'],[10000,'你算成500×20。要先算500÷20，再平方。']],
 steps:['寫出條件：500÷√n＝20','移項：√n＝500÷20＝25','兩邊平方：n＝25²＝625'],
 trap:'停在25人就作答。√n＝25時，n是625。'},
{id:'u2-8',lv:'挑戰',q:'甲秤沒有系統性誤差，每次讀數的標準差是4公克。乙秤每次平均多報2公克，標準差是3公克。只秤一次，MSE較小的那台秤，MSE是多少？',ans:13,tol:.01,unitLabel:'（公克²）',
 miss:[[16,'16是甲秤的MSE。乙秤算出來更小，再算一次乙秤。'],[11,'偏誤要先平方：2²＝4。'],[5,'標準差與偏誤都要先平方再相加。'],[9,'9只有變異數，還少了偏誤的平方。']],
 steps:['甲秤：0²＋4²＝16','乙秤：2²＋3²＝4＋9＝13','13＜16，乙秤的MSE較小，答案是13','如果知道乙秤固定多2公克，扣掉之後只剩9，會更好'],
 trap:'看到「有偏誤」就直接淘汰。準不準要把偏誤和跳動一起算。'},
{id:'u2-9',lv:'挑戰',q:'想估計全校平均存款（標準差20千元）。方案A：隨機抽100人。方案B：網路自填問卷，收到10,000份，但會填的人平均存款比全校高5千元。哪個說法正確？',opts:['B較好，因為標準誤只有0.2千元','兩者一樣好，因為都有誤差','B再多收十倍問卷，就會贏過A','A較好，B的偏誤不會因為份數多而消失'],ans:3,
 why:['標準誤小只代表結果很穩。它穩穩地停在比真實值高5千元的地方。','把MSE算出來，兩者差很多：A是4，B約25。','份數增加只會縮小標準誤，5千元的偏誤完全不動，MSE最低也還有25。',''],
 steps:['A：偏誤0，標準誤20÷√100＝2，MSE＝4','B：偏誤5，標準誤20÷√10,000＝0.2，MSE＝25＋0.04＝25.04','B就算收到無限多份，MSE還是25','所以A較好，雖然它只有100人'],
 trap:'看到樣本數大就相信。標準誤只衡量抽樣的運氣，不衡量抽錯對象。第5單元的遺漏變數偏誤也是同一種問題。'}
],
init(root) {
 const $ = i => root.querySelector('#' + i), NS = [1, 2, 5, 10, 30, 100], BW = [1, .5, .4, .4, .2, .2];
 const tx = (x, y, t, a = 'middle', c = '') => `<text x="${x}" y="${y}" text-anchor="${a}" class="${c}">${t}</text>`;
 const norm = (w => { const s = w.reduce((a, b) => a + b); return w.map(v => v / s); }), K = Array.from({length: 21}, (_, i) => i);
 const POP = [norm(K.map(() => 1)), norm(K.map(i => .8 ** i)), norm(K.map(i => Math.exp(-(((i - 3) / 1.8) ** 2)) + Math.exp(-(((i - 17) / 1.8) ** 2))))];
 let k = 1, M = [], last = null;
 const info = () => { const p = POP[k], mu = p.reduce((s, q, i) => s + q * i, 0); return {p, mu, sd: Math.sqrt(p.reduce((s, q, i) => s + q * (i - mu) ** 2, 0))}; };
 const draw1 = p => { let u = Math.random(), i = 0; while ((u -= p[i]) > 0 && i < 20) i++; return i; };
 const take = c => { const {p} = info(), n = NS[+$('u2n').value]; for (let r = 0; r < c; r++) { last = Array.from({length: n}, () => draw1(p)); M.push(last.reduce((a, b) => a + b) / n); } if (M.length > 20000) M = M.slice(-20000); d1(); };
 const d1 = () => { const v = $('u2s1'), W = v.clientWidth; if (!W) return; const {p, mu, sd} = info(), ni = +$('u2n').value, n = NS[ni], se = sd / Math.sqrt(n), w = BW[ni];
  $('u2n').nextElementSibling.textContent = n + '人'; root.querySelectorAll('#u2pop button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.k === k));
  const x = q => 8 + (q + .5) / 21 * (W - 16), u = (W - 16) / 21, mp = Math.max(...p);
  let o = tx(0, 12, '母體：每人等公車幾分鐘', 'start') + p.map((q, i) => `<rect x="${x(i) - u * .42}" width="${u * .84}" y="${92 - q / mp * 70}" height="${q / mp * 70}" class="hb"/>`).join('') + `<line x1="0" x2="${W}" y1="92" y2="92" class="ax"/>`;
  if (last) { const c = {}; o += last.map(q => { c[q] = (c[q] || 0) + 1; return c[q] > 3 ? '' : `<circle cx="${x(q)}" cy="${92 + c[q] * 8}" r="3.2" class="dot"/>`; }).join(''); }
  o += tx(0, 136, `樣本平均的分布${M.length ? `（${M.length.toLocaleString('en-US')}次）` : ''}`, 'start');
  const h = {}; M.forEach(m => { const i = Math.floor(m / w + 1e-9); h[i] = (h[i] || 0) + 1; });
  const pk = w / se / 2.5066, top = Math.max(pk, ...Object.values(h).map(c => c / M.length), n === 1 ? mp : 0), y = f => 262 - f / top * 108, off = (w - 1 / n) / 2;
  if (M.length >= 20) { o += Object.entries(h).map(([i, c]) => `<rect x="${x(i * w + off - w / 2)}" width="${Math.max(1, w * u - (w * u > 4 ? 1 : 0))}" y="${y(c / M.length)}" height="${262 - y(c / M.length)}" class="hb"/>`).join('');
   let d = ''; for (let q = -0.5; q <= 20.5; q += .1) d += (d ? 'L' : 'M') + x(q).toFixed(1) + ',' + y(pk * Math.exp(-(((q - mu) / se) ** 2) / 2)).toFixed(1); o += `<path d="${d}" class="cur"/>`; }
  else { const c = {}; o += M.map(m => { const b = Math.round(x(m) / 7); c[b] = (c[b] || 0) + 1; return `<circle cx="${x(m)}" cy="${262 - c[b] * 8}" r="3.6" class="dot"/>`; }).join(''); }
  o += `<rect x="${x(mu) - 2}" y="20" width="4" height="72" class="bar"/><rect x="${x(mu) - 2}" y="144" width="4" height="118" class="bar"/><line x1="0" x2="${W}" y1="262" y2="262" class="ax"/>` + [0, 5, 10, 15, 20].map(q => tx(x(q), 281, q)).join('');
  v.innerHTML = o; const a = M.length ? M.reduce((s, q) => s + q, 0) / M.length : 0, sm = M.length > 1 ? Math.sqrt(M.reduce((s, q) => s + (q - a) ** 2, 0) / (M.length - 1)) : 0;
  $('u2r1').innerHTML = `<p>公式的標準誤：${sd.toFixed(2)}÷√${n}＝<b>${se.toFixed(2)}</b>分鐘</p><p>${M.length >= 20 ? `模擬出來的標準誤：<b>${sm.toFixed(2)}</b>分鐘` : M.length ? `這次的平均是<b>${M[M.length - 1].toFixed(2)}</b>，真正的平均是${mu.toFixed(2)}` : '按「抽1次」開始。圓點是被問到的人。'}</p>`; };
 const reset = () => { M = []; last = null; d1(); };
 $('u2pop').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { k = +b.dataset.k; reset(); take(1000); } });
 $('u2n').addEventListener('input', () => { const had = M.length >= 20; reset(); if (had) take(1000); });
 $('u2one').addEventListener('click', () => { if (M.length >= 20) reset(); take(1); }); $('u2many').addEventListener('click', () => take(1000)); $('u2clr').addEventListener('click', reset);
 /* 估計方法比較：表格用公式，散點用固定亂數模擬 */
 const sd0 = (s => () => (s = s * 16807 % 2147483647) / 2147483647)(77), z = () => Math.sqrt(-2 * Math.log(sd0())) * Math.cos(6.283185 * sd0()), ZM = Array.from({length: 300}, z), Z1 = Array.from({length: 300}, z);
 const d2 = () => { const v = $('u2s2'), W = v.clientWidth; if (!W) return; const n = NS[+$('u2m').value], s = 25 / Math.sqrt(n), f = q => q.toFixed(1); $('u2m').nextElementSibling.textContent = n + '人';
  const R = [['樣本平均', 0, s, ZM.map(q => 50 + s * q)], ['只問第一個人', 0, 25, (n === 1 ? ZM : Z1).map(q => 50 + 25 * q)], ['樣本平均打九折', -5, .9 * s, ZM.map(q => .9 * (50 + s * q))]], x = q => 10 + (q + 30) / 160 * (W - 20);
  v.innerHTML = R.map(([t, , , a], i) => tx(0, 16 + i * 90, t, 'start', 'b') + a.map((q, j) => `<circle cx="${x(Math.max(-30, Math.min(130, q)))}" cy="${28 + i * 90 + (j * .618 % 1) * 44}" r="2.4" class="dot" opacity=".5"/>`).join('') + `<rect x="${x(50) - 2}" y="${24 + i * 90}" width="4" height="52" class="bar"/>`).join('') + `<line x1="0" x2="${W}" y1="268" y2="268" class="ax"/>` + [-25, 0, 25, 50, 75, 100, 125].map(q => tx(x(q), 288, q < 0 ? '−' + -q : q)).join('');
  const ms = R.map(r => r[1] ** 2 + r[2] ** 2), b = Math.min(...ms);
  $('u2t').innerHTML = R.map((r, i) => `<tr><td>${r[0]}</td><td>${r[1] ? '−5' : 0}</td><td>${f(r[2])}</td><td>${ms[i] === b ? `<mark>${f(ms[i])}</mark>` : f(ms[i])}</td></tr>`).join('');
  $('u2r2').innerHTML = `<p>${n < 5 ? 'n很小時，跳動是主要問題，打九折的MSE最低。' : 'n夠大後，跳動變小，偏誤變成主要問題，樣本平均最好。'}</p>`; };
 $('u2m').addEventListener('input', d2);
 const ro = new ResizeObserver(() => { d1(); d2(); }); ro.observe($('u2s1')); ro.observe($('u2s2')); take(1);
}
};
