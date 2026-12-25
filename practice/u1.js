/* 第1單元：期望值與條件平均。題目的答案由 verify/u1.py 獨立驗算 */
(window.UNITS = window.UNITS || {})[1] = {
title: '期望值與條件平均',
hero: `<h1>期望值與<br>條件平均</h1>
<p>要猜一個不認識的人的月薪，你會猜全體平均。知道他是碩士之後，你會改猜「碩士的平均」。<mark>前者是期望值，後者是條件平均</mark>，後面的迴歸、因果推論和賽局都建立在這兩個動作上。</p>
<p>學完你會：算期望值與變異數、從小表算出各組平均、用各組平均拼回全體平均。</p>`,
heroSim: `<h2 class="simh">哪個數字猜得最準？</h2>
<p>五位朋友的午餐花費是60、80、90、120、150元。拖動你的猜測，讓平均平方誤差最小。</p>
<svg id="s1" class="chart" style="height:190px" role="img" aria-label="五筆花費與你的猜測"></svg>
<label class="sl"><span>我猜</span><input type="range" id="g1" min="50" max="160" step="1" value="70"><output id="g1o"></output></label>
<p class="read" id="r1" aria-live="polite"></p>`,
body: `
<section><div class="wrap two"><div><h2>先講直覺：平均是最不吃虧的猜測</h2>
<p>猜高了有誤差，猜低了也有誤差。把每次誤差平方再取平均，就是「平均平方誤差」。平方的用意是讓猜得很離譜的時候罰得更重。</p>
<p>把上面的模擬器拖到100元，誤差最小，而100正好是五個數字的平均。這時剩下的誤差是1,000，怎麼猜都壓不下去，它有個名字：<mark>變異數</mark>。開根號約31.6元，叫標準差，意思是「一般會差多少」。</p></div>
<div><h2>從平均到期望值</h2>
<p>期望值就是平均，只是改用機率當權重。常發生的結果占比重，罕見的占比輕。</p>
<div class="eq" data-tex="E(X)=\\sum_x x\\cdot P(X=x)">E(X)＝Σ x×P(X＝x)</div>
<p class="sym"><b>x</b>是可能的結果，<b>P(X＝x)</b>是它發生的機率，<b>Σ</b>是全部加起來。</p>
<div class="eq" data-tex="\\mathrm{Var}(X)=E\\big[(X-E(X))^2\\big]">Var(X)＝E[(X−E(X))²]</div>
<p class="sym"><b>Var(X)</b>是變異數，也就是離平均的距離平方後再平均。</p></div></div></section>

<section><div class="wrap"><h2>知道分組之後，猜測怎麼改</h2>
<p class="intro">下圖每個點是一個人（模擬資料）。按「你知道他的學歷嗎」，黃線就是你該猜的數字。</p>
<div class="two sim"><div><svg id="s2" class="chart" style="height:340px" role="img" aria-label="三種學歷的月薪散佈與各組平均"></svg></div>
<div><div class="seg" id="k2" role="group" aria-label="你知道他的學歷嗎"><button type="button" data-k="-1">不知道</button><button type="button" data-k="0">高中</button><button type="button" data-k="1">大學</button><button type="button" data-k="2">碩士</button></div>
<label class="sl"><span>每高一級學歷，平均多</span><input type="range" id="gap" min="0" max="20" step="1" value="12"><output></output></label>
<label class="sl"><span>同學歷的人差多少</span><input type="range" id="sd" min="2" max="14" step="1" value="7"><output></output></label>
<label class="sl"><span>大學以上的占比</span><input type="range" id="sh" min="20" max="80" step="10" value="60"><output></output></label>
<div class="read" id="r2" aria-live="polite"></div></div></div>
<h3 style="margin-top:24px">試試看</h3><ol>
<li>把「每高一級學歷，平均多」拉到0。三組平均變成一樣，知道學歷完全沒有幫助。</li>
<li>把「同學歷的人差多少」拉大。各組平均不動，但猜測的誤差變大：條件平均只描述一組人的中心，不代表每個人。</li>
<li>只改「大學以上的占比」。每一組的平均都沒變，全體平均卻變了。</li></ol></div></section>

<section><div class="wrap two"><div><h2>條件平均的公式</h2>
<p>先只留下符合條件的人，再照平常的方法算平均。</p>
<div class="eq" data-tex="E(Y\\mid X=x)">E(Y｜X＝x)</div>
<p class="sym">讀作「在X等於x的人裡，Y的平均」。直線後面是<b>已經知道的事</b>，直線前面是<b>想猜的事</b>。</p>
<p>再把各組平均依人數比例加起來，就會回到全體平均：</p>
<div class="eq" data-tex="E(Y)=\\sum_x P(X=x)\\,E(Y\\mid X=x)">E(Y)＝Σ P(X＝x)×E(Y｜X＝x)</div>
<p class="sym"><b>P(X＝x)</b>是該組占全體的比例。這條叫重複期望法則，白話就是「平均的加權平均」。</p></div>
<div><h2>算一次給你看</h2><p>五位學生有沒有打工，以及本月存款（千元）：</p>
<table><thead><tr><th>學生</th><th>有打工嗎</th><th>存款</th></tr></thead><tbody><tr><td>安</td><td>有</td><td>9</td></tr><tr><td>博</td><td>有</td><td>7</td></tr><tr><td>晴</td><td>沒有</td><td>2</td></tr><tr><td>德</td><td>沒有</td><td>6</td></tr><tr><td>恩</td><td>沒有</td><td>4</td></tr></tbody></table>
<ol><li>只看有打工的人：(9＋7)÷2＝<b>8</b></li><li>只看沒打工的人：(2＋6＋4)÷3＝<b>4</b></li><li>加權拼回全體：2/5×8＋3/5×4＝3.2＋2.4＝<b>5.6</b></li><li>檢查：(9＋7＋2＋6＋4)÷5＝28÷5＝<b>5.6</b>，一致。</li></ol>
<div class="note"><b>常見錯誤</b>直接算(8＋4)÷2＝6。兩組人數不同時，不能把兩個平均再平均。</div></div></div></section>

<section><div class="wrap"><h2>這個觀念會用在哪裡</h2><div class="rows">
<div class="row"><h3>迴歸（第4單元）</h3><p>迴歸線就是用一條直線，去描述條件平均E(Y｜X)怎麼隨X變動。</p><p>X是連續數字、沒辦法一組一組算時，直線特別好用。</p></div>
<div class="row"><h3>因果推論（第6單元）</h3><p>打工組平均8、沒打工組平均4，相差4千元。這是條件平均的差，<mark>還不能說是打工造成的</mark>。</p><p>會去打工的人，可能本來就比較節省。</p></div>
<div class="row"><h3>賽局（第11單元）</h3><p>不確定對手怎麼選時，把每種結果的報酬乘上機率再加總，就是期望報酬。</p><p>比較各選項的期望報酬，才知道該怎麼選。</p></div></div></div></section>`,
qs: [
{id:'u1-1',lv:'基礎',q:'飲料店的刮刮卡：70%折0元、20%折10元、10%折50元。平均每張折多少元？',ans:7,tol:.01,unitLabel:'元',
 miss:[[20,'你把0、10、50直接平均了。三種結果的機率不同，要用機率加權。']],
 steps:['把每個結果乘上機率：0×0.7＝0、10×0.2＝2、50×0.1＝5','加起來：0＋2＋5＝7'],
 trap:'直接算(0＋10＋50)÷3＝20。這等於假設三種結果一樣常出現。'},
{id:'u1-2',lv:'基礎',q:'七個人的通勤時間（分鐘）。騎車：20、30、25。捷運：40、50、30、40。E(時間｜捷運)是多少？',ans:40,tol:.01,unitLabel:'分鐘',
 miss:[[33.571,'這是全部七個人的平均。條件是「捷運」，騎車的人要先拿掉。'],[25,'這是騎車組的平均，條件看反了。'],[32.5,'這是把兩組平均再平均。題目只問捷運這一組。']],
 steps:['直線後面寫「捷運」，所以只留下40、50、30、40','加總：40＋50＋30＋40＝160','除以這一組的人數4：160÷4＝40'],
 trap:'除以全部的7人。條件平均的分母是該組人數。'},
{id:'u1-3',lv:'基礎',q:'「E(月薪｜學歷＝大學)＝4.8萬」最正確的解讀是哪一個？',opts:['每個大學畢業的人，月薪都是4.8萬','讀大學會讓月薪變成4.8萬','大學畢業的人，平均月薪是4.8萬','月薪4.8萬的人，大多是大學畢業'],ans:2,
 why:['條件平均描述一組人的中心，組內仍有高有低。','這是因果說法。大學畢業的人可能在其他方面也不同，條件平均本身不能證明因果。','','條件看反了。直線後面的「大學」才是已知，月薪是要猜的。'],
 steps:['直線後面是條件：先只看大學畢業的人','直線前面是要平均的東西：這群人的月薪','所以是「大學畢業者的平均月薪」'],
 trap:'把「這組人的平均」說成「讀大學造成的結果」。'},
{id:'u1-4',lv:'應用',q:'某網店40%是會員，平均消費800元；60%是非會員，平均消費300元。全體平均消費多少元？',ans:500,tol:.01,unitLabel:'元',
 miss:[[550,'你把兩個平均直接平均了。會員只占40%，權重不是一半。'],[600,'權重配反了。40%要配會員的800元。']],
 steps:['會員的貢獻：0.4×800＝320','非會員的貢獻：0.6×300＝180','相加：320＋180＝500'],
 trap:'算(800＋300)÷2＝550。只有兩組人數一樣多時，這樣算才對。'},
{id:'u1-5',lv:'應用',q:'一個小型投資有一半機率賺20元，一半機率賠10元。報酬的標準差是多少元？',ans:15,tol:.01,unitLabel:'元',
 miss:[[225,'225是變異數，還要開根號才是標準差。'],[5,'5是期望值，描述平均賺多少，不是波動。'],[30,'30是最好與最壞的差距。標準差看的是離平均多遠。']],
 steps:['先算期望值：0.5×20＋0.5×(−10)＝5','算離平均多遠：20−5＝15，−10−5＝−15','平方後加權平均：0.5×225＋0.5×225＝225，這是變異數','開根號：√225＝15'],
 trap:'停在225就作答。變異數的單位是「元的平方」，開根號才會回到元。'},
{id:'u1-6',lv:'應用',q:'100筆外送訂單：雨天30筆，其中18筆準時；晴天70筆，其中63筆準時。準時記1、遲到記0，E(準時｜雨天)是多少％？',ans:60,tol:.05,unitLabel:'％',
 miss:[[18,'你除以了全部100筆。條件是雨天，分母應該是30筆。'],[22.222,'你算成「準時的訂單裡有多少是雨天」，條件看反了。'],[81,'這是全部訂單的準時率，還沒套用「雨天」這個條件。'],[.6,'數字對了，但題目要百分比，請填60。']],
 steps:['只留下雨天的30筆','把1和0加起來：18筆準時，總和是18','除以30：18÷30＝0.6，也就是60%','0和1的平均就是比例，所以「準時率」也是一種條件平均'],
 trap:'分母用100筆。看到「｜雨天」就要先把晴天的訂單拿掉。'},
{id:'u1-7',lv:'挑戰',q:'全班平均72分。男生占40%，平均66分。女生平均幾分？',ans:76,tol:.01,unitLabel:'分',
 miss:[[78,'你假設男女各半，算成72×2−66。這班男生只占40%。'],[81,'權重配反了，女生占的是60%。'],[45.6,'45.6是女生對全班平均的貢獻，還要除以女生占比0.6。']],
 steps:['設女生平均是w，寫出加權平均：0.4×66＋0.6×w＝72','男生的貢獻：0.4×66＝26.4','移項：0.6×w＝72−26.4＝45.6','兩邊除以0.6：w＝76'],
 trap:'以為男生低6分，女生就高6分。女生人數較多，只要高4分就能拉平：0.4×6＝0.6×4。'},
{id:'u1-8',lv:'挑戰',q:'假日擺攤：晴天賺3,000元，雨天賠1,000元。待在家接案穩賺800元。只看期望值，下雨機率低於多少％才值得擺攤？',ans:55,tol:.05,unitLabel:'％',
 miss:[[75,'75%只保證擺攤不賠錢。你還有穩賺800元的選擇，要贏過它才算值得。'],[45,'45%是需要的晴天機率，題目問的是下雨機率。'],[.55,'數字對了，但題目要百分比，請填55。']],
 steps:['設下雨機率為p，擺攤的期望報酬：3,000×(1−p)＋(−1,000)×p＝3,000−4,000p','要勝過在家的800元：3,000−4,000p＞800','整理：4,000p＜2,200，所以p＜0.55','下雨機率低於55%才值得'],
 trap:'拿0元當比較對象。真正的比較對象是「放棄的那個選項」，賽局裡的混合策略也用同一種算法。'},
{id:'u1-9',lv:'挑戰',q:'記帳App使用者中80%是高收入，非使用者中30%是高收入。平均存款（萬元）：使用者高收入15、低收入5；非使用者高收入14、低收入4。如果讓使用者的收入組成也變成30%高收入，兩組平均存款相差多少萬元？',ans:1,tol:.01,unitLabel:'萬元',
 miss:[[6,'6萬是原本的差距，還混著「使用者較多高收入」的影響。請把使用者的權重改成30%與70%。'],[5,'5萬是收入組成造成的部分，題目問的是調整後剩下的差距。']],
 steps:['原本：使用者0.8×15＋0.2×5＝13，非使用者0.3×14＋0.7×4＝7，相差6','把使用者改成相同組成：0.3×15＋0.7×5＝4.5＋3.5＝8','再相減：8−7＝1','所以6萬的差距裡，有5萬來自收入組成不同'],
 trap:'看到6萬就說App很有用。先讓兩組的組成相同再比，就是第5單元「控制變數」的原型。'}
],
init(root) {
 const $ = i => root.querySelector('#' + i), D = [60, 80, 90, 120, 150];
 const tx = (x, y, t, a = 'middle', c = '') => `<text x="${x}" y="${y}" text-anchor="${a}" class="${c}">${t}</text>`;
 const d1 = () => { const v = $('s1'), W = v.clientWidth, g = +$('g1').value; if (!W) return;
  const x = q => 18 + (q - 45) / 120 * (W - 36), mse = D.reduce((s, d) => s + (d - g) ** 2, 0) / 5;
  $('g1o').textContent = g + '元';
  v.innerHTML = D.map((d, i) => { const y = 28 + i * 24; return `<line x1="${x(d)}" x2="${x(g)}" y1="${y}" y2="${y}" class="err"/><circle cx="${x(d)}" cy="${y}" r="6" class="dot"/>`; }).join('')
   + `<rect x="${x(g) - 2.5}" y="12" width="5" height="138" class="bar"/><line x1="18" x2="${W - 18}" y1="152" y2="152" class="ax"/>` + [60, 80, 100, 120, 140, 160].map(q => tx(x(q), 174, q)).join('');
  $('r1').innerHTML = `平均平方誤差<b class="big">${mse.toLocaleString('en-US', {maximumFractionDigits: 0})}</b>${g === 100 ? '<mark>最小了，100元就是平均。</mark>' : `還能再低。試著往${g < 100 ? '右' : '左'}移。`}`; };
 $('g1').addEventListener('input', d1);
 /* 每組的雜訊先標準化，讓組平均與組內標準差剛好等於滑桿的值 */
 const seed = (s => () => (s = s * 16807 % 2147483647) / 2147483647)(2026), nz = n => { let a = Array.from({length: n}, () => seed() + seed() + seed() + seed() - 2); const m = a.reduce((p, q) => p + q) / n; a = a.map(q => q - m); const s = Math.sqrt(a.reduce((p, q) => p + q * q, 0) / n); return a.map(q => q / s); };
 const Z = {}, names = ['高中', '大學', '碩士']; let k = -1;
 const d2 = () => { const v = $('s2'), W = v.clientWidth; if (!W) return; const gap = +$('gap').value, sd = +$('sd').value, sh = +$('sh').value;
  [['gap', gap + '千元'], ['sd', sd + '千元'], ['sh', sh + '%']].forEach(([i, t]) => $(i).nextElementSibling.textContent = t);
  const N = 100, c = [100 - sh, sh * .6, sh * .4].map(Math.round), mu = [36, 36 + gap, 36 + 2 * gap], all = c.reduce((s, n, i) => s + n * mu[i], 0) / N;
  const btw = c.reduce((s, n, i) => s + n * (mu[i] - all) ** 2, 0) / N, rT = Math.sqrt(btw + sd * sd);
  const L = 34, cw = (W - L - 6) / 3, y = q => 300 - (q - 0) / 115 * 285, gs = k < 0 ? all : mu[k];
  v.innerHTML = [0, 25, 50, 75, 100].map(q => `<line x1="${L}" x2="${W}" y1="${y(q)}" y2="${y(q)}" class="grid"/>` + tx(L - 6, y(q) + 4, q, 'end')).join('')
   + c.map((n, i) => { const z = Z[i + '-' + n] = Z[i + '-' + n] || nz(n), cx = L + cw * (i + .5);
    return `<g opacity="${k < 0 || k === i ? 1 : .18}">` + z.map((e, j) => `<circle cx="${cx + (((j * 0.618) % 1) - .5) * cw * .72}" cy="${y(mu[i] + sd * e)}" r="3" class="dot"/>`).join('') + `<rect x="${cx - cw * .42}" y="${y(mu[i]) - 1.5}" width="${cw * .84}" height="3" class="ink"/></g>` + tx(cx, 322, `${names[i]}（${n}人）`) + tx(cx, 338, `平均${mu[i]}`, 'middle', 'b'); }).join('')
   + `<rect x="${k < 0 ? L : L + cw * k + 2}" y="${y(gs) - 3}" width="${k < 0 ? W - L : cw - 4}" height="6" class="bar"/>` + tx(L, 10, '月薪（千元）', 'start');
  root.querySelectorAll('#k2 button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.k === k));
  const f = q => q.toFixed(1);
  $('r2').innerHTML = `<p>你該猜<b class="big">${f(gs)}</b>千元</p><p>全體平均＝${c.map((n, i) => `${(n / 100).toFixed(2)}×${mu[i]}`).join('＋')}＝<b>${f(all)}</b></p><p>不看學歷，一般會差<b>${f(rT)}</b>千元；看學歷後剩<b>${f(sd)}</b>千元。</p>`; };
 ['gap', 'sd', 'sh'].forEach(i => $(i).addEventListener('input', d2));
 $('k2').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { k = +b.dataset.k; d2(); } });
 const ro = new ResizeObserver(() => { d1(); d2(); }); ro.observe($('s1')); ro.observe($('s2'));
}
};
