/* 第11單元：混合策略。答案由 verify/u11.py 獨立驗算 */
(window.UNITS = window.UNITS || {})[11] = {
title: '混合策略',
hero: `<h1>混合策略</h1>
<p>罰球時，射手如果每次都踢左邊，門將很快就學會往左撲。最好的辦法是讓對方猜不到。可是左右各一半就對了嗎？如果你右腳比較強，答案就不是一半一半。<mark>均衡時的機率，要調到讓對方撲哪邊都一樣</mark>。</p>
<p>學完你會：列式算出不對稱賽局的混合均衡，也能解釋為什麼加重罰款，違規不一定會變少。</p>`,
heroSim: `<h2 class="simh">拖動機率，找到誰都不想改的點</h2>
<table class="pm" style="margin-bottom:6px"><thead><tr><th>進球率</th><th>門將撲左</th><th>門將撲右</th></tr></thead><tbody><tr><th>踢左</th><td>50%</td><td>90%</td></tr><tr><th>踢右</th><td>80%</td><td>60%</td></tr></tbody></table>
<svg id="u11s" class="chart" style="height:300px;margin-top:6px" role="img" aria-label="射手與門將的最佳回應曲線"></svg>
<label class="sl"><span>射手踢左的機率</span><input type="range" id="u11p" min="0" max="60" step="1" value="42"><output></output></label>
<label class="sl"><span>門將撲左的機率</span><input type="range" id="u11q" min="0" max="60" step="1" value="12"><output></output></label>
<div class="seg"><button type="button" id="u11l" aria-pressed="false">顯示最佳回應線</button></div>
<div class="read" id="u11r1" aria-live="polite"></div>`,
body: `
<section><div class="wrap"><h2>先講直覺：偏向哪邊，就會被抓哪邊</h2>
<p class="intro">射手太常踢左，門將就多撲左，射手又會改踢右。只要有一方的機率讓對方覺得「某一邊比較划算」，對方就會跑去那一邊，局面就停不下來。能停下來的，只有雙方都覺得左右沒差的時候。</p>
<h3>在上面的模擬器試試看</h3><ol>
<li>先不看線，調兩個機率，直到畫面說「兩個人都不想改」。</li>
<li>兩個都調到50%。射手已經覺得左右沒差，門將卻還想改，所以還不是均衡。</li>
<li>按「顯示最佳回應線」。粗實線是射手的，虛線是門將的，交點就是均衡。</li>
<li>停在均衡，只動射手的機率。進球率不會變，可是門將馬上就有機可乘。</li></ol></div></section>

<section><div class="wrap two"><div><h2>一步一步列式</h2>
<p>設射手踢左的機率是<b>p</b>，門將撲左的機率是<b>q</b>。</p>
<h3>先算射手的p：看門將的兩個選擇</h3>
<ol><li>門將撲左，失球率＝50p＋80(1−p)＝80−30p</li><li>門將撲右，失球率＝90p＋60(1−p)＝60＋30p</li><li>要讓門將覺得沒差，兩個相等：80−30p＝60＋30p</li><li>60p＝20，所以<b>p＝1/3</b></li></ol>
<h3 style="margin-top:18px">再算門將的q：看射手的兩個選擇</h3>
<ol><li>射手踢左，進球率＝50q＋90(1−q)＝90−40q</li><li>射手踢右，進球率＝80q＋60(1−q)＝60＋20q</li><li>兩個相等：90−40q＝60＋20q</li><li>60q＝30，所以<b>q＝1/2</b></li></ol>
<p>均衡時的進球率：90−40×0.5＝<b>70%</b>。</p></div>
<div><h2>為什麼看的是對方的報酬</h2>
<p>這是混合策略最不直覺的地方：<mark>算自己的機率，用的是對方的報酬</mark>。</p>
<p>我的機率不是用來讓自己變好的。均衡時我踢左踢右進球率都一樣，怎麼踢對我都沒差。機率的作用，是讓對方找不到破綻。</p>
<div class="eq" data-tex="E[\\text{對方選左}]=E[\\text{對方選右}]">E[對方選左]＝E[對方選右]</div>
<p class="sym"><b>E</b>是第1單元的期望值：把每種結果乘上機率再加總。這裡的機率，就是要算的「我的機率」。</p>
<div class="note"><b>常見錯誤</b>把p代進射手自己的進球率去求最大。那樣會得到「全踢左」或「全踢右」，因為期望值是一條直線，最高點一定在兩端。</div>
<p>列式之前先檢查有沒有純策略均衡，或哪個選擇怎樣都比較差。永遠比較差的選擇，機率就是0，不用放進來。</p></div></div></section>

<section><div class="wrap"><h2>加重罰款，違規會變少嗎</h2>
<p class="intro">店家決定要不要違規，稽查員決定要不要去查。違規沒被查到，店家賺到好處；被查到就罰錢。去查要花成本；沒去查又剛好違規，社會受到損害。查到時，損害可以及時擋下來。</p>
<div class="two sim"><div><svg id="u11b" class="chart" style="height:190px" role="img" aria-label="均衡時的違規率與稽查率"></svg></div>
<div><label class="sl"><span>違規的好處</span><input type="range" id="u11g" min="1" max="10" step="1" value="4"><output></output></label>
<label class="sl"><span>罰款</span><input type="range" id="u11f" min="2" max="40" step="2" value="12"><output></output></label>
<label class="sl"><span>稽查一次的成本</span><input type="range" id="u11k" min="1" max="10" step="1" value="3"><output></output></label>
<label class="sl"><span>沒擋下違規的損害</span><input type="range" id="u11h" min="12" max="40" step="2" value="20"><output></output></label>
<div class="read" id="u11r2" aria-live="polite"></div></div></div>
<div class="two" style="margin-top:18px"><div><h3>店家的違規率，由稽查員的報酬決定</h3>
<p>去查的代價是成本k。不去查的代價，是違規率乘上損害H。兩個相等：</p>
<div class="eq" data-tex="\\text{違規率}=\\frac{k}{H}">違規率＝k／H</div></div>
<div><h3>稽查率，由店家的報酬決定</h3>
<p>守法得0。違規有時賺到好處g，有時被罰F。期望值等於0：</p>
<div class="eq" data-tex="\\text{稽查率}=\\frac{g}{g+F}">稽查率＝g／(g＋F)</div></div></div>
<p>所以在這個模型裡，罰款加重，店家更怕被查，稽查員就可以少查一點，<b>違規率卻沒變</b>。想讓違規變少，要降低稽查成本。現實中稽查率如果是法律規定好的，不會跟著調整，加重罰款仍然可能減少違規，要先看哪一種情況比較像。</p></div></section>

<section><div class="wrap"><h2>機率該怎麼解讀</h2><div class="rows">
<div class="row"><h3>真的在隨機</h3><p>罰球、抽查、機場安檢。</p><p>規律一旦被看穿就吃虧，所以刻意不讓人猜到。</p></div>
<div class="row"><h3>一群人裡的比例</h3><p>三成的店打價格戰，七成不打。</p><p>每家店的做法固定，但你遇到誰是隨機的。鷹鴿賽局的V/C就是這樣來的。</p></div>
<div class="row"><h3>對手心裡的不確定</h3><p>對方早就決定好了，只是你看不出來。</p><p>機率描述的是你的猜測。</p></div></div>
<p style="margin-top:14px">有兩個純策略均衡的賽局，通常也藏著一個混合均衡。以獵鹿賽局來說，它剛好是「相信對方到什麼程度才值得合作」的門檻，第8題會算到。</p></div></section>

<section><div class="wrap"><h2>這個觀念會用在哪裡</h2><div class="rows">
<div class="row"><h3>期望值（第1單元）</h3><p>整個列式過程，只用到「乘上機率再加總」。</p><p>第1單元第8題的擺攤題，就是同一種算法。</p></div>
<div class="row"><h3>不完全資訊（第13單元）</h3><p>不知道對方是哪種人時，也要對各種可能取期望值。</p><p>差別是那裡的機率來自對方的類型。</p></div>
<div class="row"><h3>因果檢驗（第14單元）</h3><p>理論說罰款加重時，違規率可能不變、稽查率會下降。</p><p>只看違規率，容易誤以為政策沒有任何作用。</p></div></div></div></section>`,
qs: [
{id:'u11-1',lv:'基礎',q:'射手踢左時，門將撲左的進球率是40%，撲右的進球率是85%。門將有60%的機率撲左。射手踢左的進球率是多少％？',ans:58,tol:.05,unitLabel:'％',
 miss:[[62.5,'你把40和85直接平均了，要用門將的機率加權。'],[67,'權重配反了，60%要配撲左的40%。'],[.58,'數字對了，但題目要百分比，請填58。']],
 steps:['門將撲左的部分：0.6×40＝24','門將撲右的部分：0.4×85＝34','相加：24＋34＝58'],
 trap:'忘記門將撲右的機率是1−0.6＝0.4。'},
{id:'u11-2',lv:'基礎',q:'混合均衡裡，射手的踢球機率是怎麼決定的？',opts:['讓射手自己的進球率最高','左右各一半最公平','讓門將撲左或撲右，失球率都一樣','看射手平常習慣踢哪一邊'],ans:2,
 why:['均衡時射手踢哪邊進球率都一樣，改變機率不會讓自己更好。','只有兩邊條件完全對稱時，才會剛好是一半。','','有習慣就會被看穿，門將會往那邊撲。'],
 steps:['如果門將覺得撲左比較好，他就會一直撲左','射手就會改踢右，局面停不下來','只有門將覺得兩邊沒差，才會願意隨機撲','所以射手的機率，要用門將的報酬來算'],
 trap:'拿自己的報酬算自己的機率。口訣是「我的機率，看對方的報酬」。'},
{id:'u11-3',lv:'基礎',q:'對手出「甲」的機率是q。你選A的期望報酬是6q，選B的期望報酬是3−3q。q是多少時，你選A或選B都一樣？（可填分數）',ans:.33333,tol:.005,unitLabel:'',
 miss:[[1,'移項時−3q要變成＋3q，得到9q＝3。'],[3,'分子分母放反了。'],[.5,'6q＋3q是9q，不是6q。']],
 steps:['讓兩個期望報酬相等：6q＝3−3q','移項：9q＝3','q＝1/3，約0.333'],
 trap:'以為這個q是你自己的機率。它是對手的機率，用你的報酬算出來的。'},
{id:'u11-4',lv:'應用',q:'進球率如下表。均衡時，射手踢左的機率是多少％？',tb:'<table class="pm"><thead><tr><th>進球率</th><th>門將撲左</th><th>門將撲右</th></tr></thead><tbody><tr><th>踢左</th><td>30%</td><td>90%</td></tr><tr><th>踢右</th><td>50%</td><td>30%</td></tr></tbody></table>',ans:25,tol:.05,unitLabel:'％',
 miss:[[75,'75%是踢右的機率，也剛好是門將撲左的機率。題目問的是射手踢左。'],[50,'報酬不對稱時，不會剛好各一半。要列式讓門將兩邊沒差。'],[.25,'數字對了，但題目要百分比，請填25。']],
 steps:['設射手踢左的機率是p，比較門將的兩個選擇','撲左的失球率：30p＋50(1−p)＝50−20p','撲右的失球率：90p＋30(1−p)＝30＋60p','相等：50−20p＝30＋60p，80p＝20，p＝0.25，也就是25%'],
 trap:'橫的直的看錯。算射手的機率要「直著看」：先固定門將撲左這一欄，再看撲右那一欄。'},
{id:'u11-5',lv:'應用',q:'沿用同一張進球率表，雙方都照均衡來玩，進球率是多少％？',tb:'<table class="pm"><thead><tr><th>進球率</th><th>門將撲左</th><th>門將撲右</th></tr></thead><tbody><tr><th>踢左</th><td>30%</td><td>90%</td></tr><tr><th>踢右</th><td>50%</td><td>30%</td></tr></tbody></table>',ans:45,tol:.05,unitLabel:'％',
 miss:[[50,'四格直接平均是50，但四格出現的機率不一樣，要用均衡的機率加權。'],[90,'門將不會讓你每次都踢到空的那邊。要用均衡的機率加權。'],[.45,'數字對了，但題目要百分比，請填45。']],
 steps:['已知射手踢左的機率p＝0.25','門將撲左時：30×0.25＋50×0.75＝7.5＋37.5＝45','門將撲右時：90×0.25＋30×0.75＝22.5＋22.5＝45','兩邊都是45%，這也順便驗算了p算對了'],
 trap:'四格直接平均。踢左只有25%的機會發生，不能和踢右算一樣重。'},
{id:'u11-6',lv:'應用',q:'店家違規沒被查到可以多賺2萬元，被查到要罰8萬元，守法則不賺不賠。稽查率要多高，店家才會覺得違規和守法沒差？（填％）',ans:20,tol:.05,unitLabel:'％',
 miss:[[25,'2÷8是罰款和好處的比。沒被查到的機率是1−i，要一起列進去。'],[80,'80%是沒被查到的機率。'],[.2,'數字對了，但題目要百分比，請填20。']],
 steps:['設稽查率是i，違規的期望報酬：2(1−i)−8i＝2−10i','守法的報酬是0','2−10i＝0，所以i＝0.2，也就是20%','公式：2÷(2＋8)＝0.2'],
 trap:'漏掉「沒被查到」也有機率。兩種情況的機率加起來要是1。'},
{id:'u11-7',lv:'挑戰',q:'沿用課文的稽查賽局，而且稽查員會自由調整稽查率。政府把罰款加倍，新的均衡會怎樣？',opts:['稽查率下降，違規率不變','違規率減半，稽查率不變','違規率和稽查率都減半','違規率上升，因為店家更想賭一把'],ans:0,
 why:['','違規率＝稽查成本÷損害，裡面沒有罰款，所以不會變。','違規率裡沒有罰款；稽查率是g÷(g＋F)，罰款加倍也不會剛好減半。','店家的違規率是由稽查員的報酬決定的，罰款不在裡面。'],
 steps:['違規率＝k÷H，由稽查員的成本和損害決定，沒有罰款','稽查率＝g÷(g＋F)，罰款F變大，稽查率下降','罰款重了，不用查那麼勤，就能讓店家覺得沒差','想降低違規率，要降低稽查成本k'],
 trap:'只想到店家會怕，忘了稽查員也會跟著調整。均衡要兩邊一起看。'},
{id:'u11-8',lv:'挑戰',q:'兩位朋友考慮合開店。都投入，各得5；只有自己投入，得0；自己不投入，不管對方怎樣都得2。你至少要相信對方有多少％的機率會投入，自己才值得投入？',ans:40,tol:.05,unitLabel:'％',
 miss:[[60,'60%是對方不投入的機率。'],[50,'要用報酬來算，不是一半就好：5p和2比。'],[.4,'數字對了，但題目要百分比，請填40。'],[250,'分子分母放反了，是2÷5。']],
 steps:['設對方投入的機率是p，自己投入的期望報酬：5p＋0×(1−p)＝5p','自己不投入，得2','5p≥2，所以p≥0.4，也就是40%','這個40%也正是獵鹿賽局混合均衡的機率'],
 trap:'以為「大家都投入比較好」就一定會投入。投入有風險，信任不到門檻，觀望反而合理。'},
{id:'u11-9',lv:'挑戰',q:'兩家公司同時決定要不要進入新市場。只有一家進入，賺6；兩家都進入，各賠3；不進入得0。在兩家機率相同的混合均衡裡，兩家都沒進入的機率是多少％？（取到小數第1位）',ans:11.111,tol:.12,unitLabel:'％',
 miss:[[66.667,'這是單一公司進入的機率，還要再算兩家都沒進入。'],[33.333,'這是單一公司不進入的機率，兩家都不進入要相乘。'],[44.444,'這是兩家都進入的機率。'],[.111,'數字對了，但題目要百分比，請填11.1。']],
 steps:['設對方進入的機率是p，自己進入的期望報酬：6(1−p)−3p＝6−9p','不進入得0，兩個相等：6−9p＝0，p＝2/3','單一公司不進入的機率：1−2/3＝1/3','兩家各自決定，互相獨立，都不進入：1/3×1/3＝1/9≈11.1%'],
 trap:'以為均衡就不會出現浪費。混合均衡裡，有11%沒人進入，還有44%兩家一起賠錢，因為彼此沒辦法事先協調。'}
],
init(root) {
 const $ = i => root.querySelector('#' + i), tx = (x, y, t, a = 'middle', c = '') => `<text x="${x}" y="${y}" text-anchor="${a}" class="${c}">${t}</text>`;
 let show = false; const PC = v => Math.abs(v - Math.round(v)) < .05 ? Math.round(v) + '%' : v.toFixed(1) + '%';
 /* 滑桿以1/60為單位，讓1/3與1/2都剛好落在刻度上；進球率：踢左50/90，踢右80/60 */
 const d1 = () => { const v = $('u11s'), W = v.clientWidth; if (!W) return; const pi = +$('u11p').value, qi = +$('u11q').value, p = pi / 60, q = qi / 60; $('u11p').nextElementSibling.textContent = PC(p * 100); $('u11q').nextElementSibling.textContent = PC(q * 100); $('u11l').setAttribute('aria-pressed', show);
  const S = Math.min(W - 72, 236), X = a => 46 + a * S, Y = a => 260 - a * S, kl = 90 - 40 * q, kr = 60 + 20 * q, gl = 80 - 30 * p, gr = 60 + 30 * p, now = p * kl + (1 - p) * kr;
  v.innerHTML = [0, .25, .5, .75, 1].map(a => `<line x1="${X(0)}" x2="${X(1)}" y1="${Y(a)}" y2="${Y(a)}" class="grid"/><line x1="${X(a)}" x2="${X(a)}" y1="${Y(0)}" y2="${Y(1)}" class="grid"/>` + tx(X(0) - 7, Y(a) + 4, a * 100 + '%', 'end') + tx(X(a), Y(0) + 17, a * 100 + '%')).join('') + tx(X(1), Y(0) + 34, '射手踢左→', 'end') + tx(0, 10, '門將撲左↑', 'start')
   + (show ? `<path d="M${X(1)},${Y(0)}V${Y(.5)}H${X(0)}V${Y(1)}" class="pl" style="stroke-width:3.5"/><path d="M${X(0)},${Y(0)}H${X(1 / 3)}V${Y(1)}H${X(1)}" class="pl dash"/><rect x="${X(1 / 3) - 7}" y="${Y(.5) - 7}" width="14" height="14" class="bar"/>` : '') + `<circle cx="${X(p)}" cy="${Y(q)}" r="7" class="dot"/>`;
  const kd = qi === 30 ? 0 : kl > kr ? 1 : -1, gd = pi === 20 ? 0 : gl < gr ? 1 : -1, kw = kd === 1 ? pi < 60 : kd === -1 ? pi > 0 : false, gw = gd === 1 ? qi < 60 : gd === -1 ? qi > 0 : false, f = a => a.toFixed(1) + '%';
  $('u11r1').innerHTML = `<p>現在的進球率<b class="big">${f(now)}</b></p><p>射手：踢左${f(kl)}，踢右${f(kr)}${kd ? `，想多踢${kd > 0 ? '左' : '右'}` : '，沒差'}</p><p>門將失球：撲左${f(gl)}，撲右${f(gr)}${gd ? `，想多撲${gd > 0 ? '左' : '右'}` : '，沒差'}</p><p>${!kw && !gw ? '<mark>兩個人都不想改，這就是均衡。</mark>' : `還有人想改：${[kw && '射手', gw && '門將'].filter(Boolean).join('、')}`}</p>`; };
 ['u11p', 'u11q'].forEach(i => $(i).addEventListener('input', d1)); $('u11l').addEventListener('click', () => { show = !show; d1(); });
 const d2 = () => { const v = $('u11b'), W = v.clientWidth; if (!W) return; const [g, F, k, H] = ['u11g', 'u11f', 'u11k', 'u11h'].map(i => { $(i).nextElementSibling.textContent = $(i).value + '萬'; return +$(i).value; }), vio = k / H, ins = g / (g + F);
  const x0 = 62, w = W - x0 - 58; v.innerHTML = [['違規率', vio], ['稽查率', ins]].map(([t, q], i) => { const y = 24 + i * 72; return tx(0, y + 27, t, 'start', 'b') + `<rect x="${x0}" y="${y}" width="${w}" height="42" class="pn"/><rect x="${x0}" y="${y}" width="${w * q}" height="42" class="${i ? 'hb' : 'bar'}"/>` + tx(x0 + w + 6, y + 27, (q * 100).toFixed(0) + '%', 'start', 'b'); }).join('') + tx(x0, 182, '0%', 'start') + tx(x0 + w, 182, '100%', 'end');
  $('u11r2').innerHTML = `<p>違規率＝${k}÷${H}＝<b>${(vio * 100).toFixed(1)}%</b></p><p>稽查率＝${g}÷(${g}＋${F})＝<b>${(ins * 100).toFixed(1)}%</b></p>`; };
 ['u11g', 'u11f', 'u11k', 'u11h'].forEach(i => $(i).addEventListener('input', d2));
 const ro = new ResizeObserver(() => { d1(); d2(); }); ro.observe($('u11s')); ro.observe($('u11b'));
}
};
