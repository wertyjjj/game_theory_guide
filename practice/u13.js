/* 第13單元：不完全資訊、訊號與拍賣。答案由 verify/u13.py 獨立驗算 */
(window.UNITS = window.UNITS || {})[13] = {
title: '不完全資訊、訊號與拍賣',
hero: `<h1>不完全資訊、<br>訊號與拍賣</h1>
<p>你標到一件古董，出價比所有人都高。恭喜之前先想想：<mark>你會得標，正是因為你比其他人都看得更高</mark>。對方知道什麼、你不知道什麼，會改變每個人該怎麼做。</p>
<p>學完你會：對不同類型的對手算期望報酬、看到行動後更新猜測、判斷哪些訊號可信，也會決定拍賣該出多少。</p>`,
heroSim: `<h2 class="simh">這件東西對你值多少，該出多少？</h2>
<p>價高者得，付自己出的價。每個人的估價都平均分散在0到100，只有自己知道。其他人照均衡出價。</p>
<svg id="u13s1" class="chart" style="height:220px" role="img" aria-label="出價與期望利潤的關係"></svg>
<label class="sl"><span>對你來說值多少</span><input type="range" id="u13v" min="20" max="100" step="5" value="80"><output></output></label>
<label class="sl"><span>你的出價</span><input type="range" id="u13b" min="0" max="100" step="1" value="75"><output></output></label>
<label class="sl"><span>總共幾個人競標（含你）</span><input type="range" id="u13n" min="2" max="10" step="1" value="2"><output></output></label>
<div class="read" id="u13r1" aria-live="polite"></div>`,
body: `
<section><div class="wrap"><h2>先講直覺：在「得標機會」和「得標後賺多少」之間取捨</h2>
<p class="intro">出價等於估價，得標也沒賺頭；出太低，根本標不到。最好的出價在中間，而且競爭的人越多，越不能壓得太低。</p>
<h3>在上面的模擬器試試看</h3><ol>
<li>拖動出價，找出期望利潤最高的位置。兩個人競標時，剛好是估價的一半。</li>
<li>把出價拉到和估價一樣，得標機會最大，期望利潤卻是0。</li>
<li>把人數加到5人，最好的出價移到估價的80%。</li></ol></div></section>

<section><div class="wrap two"><div><h2>不知道對手是哪種人</h2>
<p>把對手分成幾種<b>類型</b>，每種給一個機率，再算期望報酬。做法和第1單元一樣，只是不確定的來源變成「他是誰」。</p>
<p>例如對手有六成機會很溫和，進場可以賺5；四成機會很強硬，進場會賠6：</p>
<ol><li>0.6×5＋0.4×(−6)＝3−2.4＝<b>0.6</b></li><li>比不進場的0好，所以進場</li></ol>
<p>每種類型的人都對自己的情況做最佳回應，合起來就叫<b>貝氏納許均衡（BNE）</b>。拍賣裡的「類型」就是每個人心裡的估價。</p></div>
<div><h2>看到行動，更新猜測</h2>
<p>隔壁店突然降價，它是不是缺錢了？平常有30%的店缺錢。缺錢的店有80%會降價，不缺錢的店也有20%會降價。</p>
<table><thead><tr><th>100家店</th><th>會降價</th><th>不降價</th></tr></thead><tbody><tr><td>缺錢30家</td><td>24</td><td>6</td></tr><tr><td>不缺錢70家</td><td>14</td><td>56</td></tr></tbody></table>
<p>會降價的共38家，其中24家缺錢：24÷38≈<b>63%</b>。看到降價後，猜測從30%升到63%。</p>
<div class="eq" data-tex="P(\\text{缺錢}\\mid\\text{降價})=\\frac{P(\\text{缺錢且降價})}{P(\\text{降價})}">P(缺錢｜降價)＝P(缺錢且降價)／P(降價)</div>
<p class="sym">這就是<a href="#a3">附錄統計3</a>的貝氏定理。有先後順序又要更新猜測的均衡，叫<b>完美貝氏均衡（PBE）</b>。</p></div></div></section>

<section><div class="wrap"><h2>什麼樣的訊號才可信</h2>
<p class="intro">雇主看不出誰能力高，只好看學歷。高能力的人薪水60，低能力40（萬元）。讀書不會讓能力變強，但低能力的人讀起來比較辛苦：每年的代價，高能力2，低能力5。雇主規定讀滿幾年，才當你是高能力？</p>
<div class="two sim"><div><svg id="u13s2" class="chart" style="height:210px" role="img" aria-label="兩種人讀書的好處與代價"></svg></div>
<div><label class="sl"><span>要求讀幾年</span><input type="range" id="u13e" min="0" max="12" step="1" value="2"><output></output></label><div class="read" id="u13r2" aria-live="polite"></div></div></div>
<p>門檻太低，低能力的人也會去讀，學歷就分不出誰是誰；太高，連高能力的人都不想讀。<mark>訊號可信的關鍵，是兩種人付出的代價不同</mark>，光是昂貴沒有用。大家都拿到訊號叫<b>混同</b>，只有一種人拿到叫<b>分離</b>。</p>
<p>如果是不知情的一方先出題目，例如保險公司設計兩種保單讓客人自己挑，就叫<b>甄別</b>。分辨方法是看誰先動。</p></div></section>

<section><div class="wrap"><h2>贏家的詛咒</h2>
<p class="intro">這次標的東西，對每個人的價值都一樣，真正值100（例如一塊油田），只是沒人知道確切數字，各自估得有高有低。大家都照自己的估計出價，會發生什麼事？</p>
<div class="two sim"><div><svg id="u13s3" class="chart" style="height:230px" role="img" aria-label="得標者出價的分布"></svg></div>
<div><label class="sl"><span>幾個人競標</span><input type="range" id="u13m" min="2" max="20" step="1" value="5"><output></output></label>
<label class="sl"><span>估計最多會差多少</span><input type="range" id="u13z" min="5" max="40" step="5" value="30"><output></output></label>
<label class="sl"><span>每個人先自動扣掉多少</span><input type="range" id="u13k" min="0" max="40" step="1" value="0"><output></output></label>
<div class="read" id="u13r3" aria-live="polite"></div></div></div>
<p>每個人的估計平均起來都沒錯，可是<b>得標的永遠是估最高的那個</b>，所以得標者平均會賠錢。人越多，賠得越多。避免的方法，是出價前先假設「如果我得標，代表我估得最高」，再往下修正。</p>
<div class="note"><b>不要混淆</b>第一個模擬器少出價，是為了留利潤，東西對每個人的價值不同也要這樣做。這裡往下修，是因為得標本身就是壞消息。兩件事可能同時發生，論文裡要分開說明。</div></div></section>

<section><div class="wrap two"><div><h2>均衡出價怎麼來</h2>
<p>兩個人競標，猜對方會出「估價的一半」。那麼我出b時，會贏的情況是對方估價低於2b，機率是2b÷100：</p>
<div class="eq" data-tex="\\text{期望利潤}=(v-b)\\times\\frac{2b}{100}">期望利潤＝(v−b)×2b／100</div>
<p>b＝0和b＝v時利潤都是0，最高點在正中間：<b>b＝v÷2</b>。我也出一半，剛好和猜的一樣，所以是均衡。</p>
<p>n個人競標時，同樣的做法會得到b＝(n−1)÷n×v。</p></div>
<div><h2>換一種拍賣規則</h2>
<p>價高者得，但<b>只付第二高的價格</b>。這時老實出自己的估價最好：出低了，可能錯過有賺的機會；出高了，可能買到賠錢的東西。</p>
<p>賣方拿到的錢，平均會一樣多。兩人競標、估價在0到100時，第一價格拍賣平均收67的一半，約33；第二價格拍賣收較低的那個估價，平均也是約33。這叫<b>收入等價</b>，前提是大家風險中立、估價互相獨立，而且來自同一個分布。</p></div></div></section>

<section><div class="wrap"><h2>這個觀念會用在哪裡</h2><div class="rows">
<div class="row"><h3>選擇偏誤（第6單元）</h3><p>得標的人不是隨機的，上補習班的人也不是。</p><p>贏家的詛咒就是拍賣裡的選擇偏誤。</p></div>
<div class="row"><h3>因果檢驗（第14單元）</h3><p>理論預測：競標者越多，得標者事後的報酬越差。</p><p>可是熱門的標的本來就吸引更多人，直接比較會混進標的的好壞。</p></div></div></div></section>`,
qs: [
{id:'u13-1',lv:'基礎',q:'對手有70%的機會是溫和型，你進場賺5；30%是強硬型，你進場賠8。進場的期望報酬是多少？',ans:1.1,tol:.01,unitLabel:'',
 miss:[[-1.5,'你把5和−8直接平均了，要用70%和30%加權。'],[5.9,'強硬型是賠8，要用減的。'],[-4.1,'權重配反了，70%要配溫和型的5。']],
 steps:['溫和型：0.7×5＝3.5','強硬型：0.3×(−8)＝−2.4','相加：3.5−2.4＝1.1，比不進場的0好'],
 trap:'只想最壞的情況，或只想最可能的情況。要把每種類型都乘上機率。'},
{id:'u13-2',lv:'基礎',q:'學歷能當成能力的訊號，最關鍵的條件是什麼？',opts:['取得學歷非常昂貴','學歷一定會讓能力變強','低能力的人取得學歷的代價比較高','雇主規定每個人都要有學歷'],ans:2,
 why:['對大家一樣貴的東西，分不出誰是誰。','在這個模型裡，就算讀書完全不增加能力，學歷還是可以有訊號的作用。','','大家都有的東西，就沒有區別的作用。'],
 steps:['訊號要讓高能力的人願意付，低能力的人不願意付','兩種人得到的好處一樣，都是比較高的薪水','所以差別只能來自代價不同'],
 trap:'以為「越貴越可信」。重點是對不同的人，貴的程度不一樣。'},
{id:'u13-3',lv:'基礎',q:'五個人參加第一價格密封拍賣，估價都平均分散在0到100。你的估價是80，照均衡該出多少？',ans:64,tol:.01,unitLabel:'',
 miss:[[80,'出價等於估價，得標也沒有利潤。'],[40,'出一半是兩個人競標時的均衡。五個人要出更高。'],[16,'要乘上(n−1)÷n＝4/5，不是1/5。'],[100,'出價超過估價，得標反而會賠。']],
 steps:['均衡出價＝(n−1)÷n×估價','n＝5：4÷5＝0.8','0.8×80＝64'],
 trap:'n要把自己也算進去。五個人競標，n＝5，對手是4個。'},
{id:'u13-4',lv:'應用',q:'市場上40%是優質賣家。優質賣家有90%會提供保固，劣質賣家只有20%會提供。看到某賣家提供保固，他是優質賣家的機率是多少％？',ans:75,tol:.05,unitLabel:'％',
 miss:[[90,'90%是「優質賣家會提供保固」的機率，條件看反了。'],[36,'36%是「優質而且有保固」，還要除以所有提供保固的比例48%。'],[40,'40%是還沒看到保固之前的猜測。'],[81.818,'要把兩種賣家本來的比例40%和60%也算進去。']],
 steps:['想像100位賣家：優質40位，有36位提供保固','劣質60位，有12位提供保固','提供保固的共36＋12＝48位','36÷48＝75%'],
 trap:'把P(保固｜優質)當成P(優質｜保固)。直線前後對調，意思就不同了。'},
{id:'u13-5',lv:'應用',q:'高能力的人薪水70，低能力46。每讀一年的代價，高能力3，低能力6。雇主至少要求讀幾年，低能力的人才不會想假冒？（剛好沒差時，假設他不會去讀）',ans:4,tol:.01,unitLabel:'年',
 miss:[[8,'8年是高能力的人願意讀的上限：24÷3。'],[24,'24是薪水的差距，還要除以每年的代價。'],[7.667,'假冒的好處是薪水的差距24，不是46。'],[11.667,'假冒的好處是薪水的差距24，不是70。']],
 steps:['假冒的好處：70−46＝24','低能力讀e年的代價：6e','不想假冒的條件：6e≥24，所以e≥4','檢查高能力的人願不願意：3×4＝12，小於24，願意讀'],
 trap:'用高能力的代價去算。要擋的是低能力的人，就要用他的代價。'},
{id:'u13-6',lv:'應用',q:'十家公司競標同一塊油田，各自請專家估計，每家的估計平均起來都是準的。得標的公司照自己的估計出價，結果賠錢。最合理的解釋是什麼？',opts:['得標的公司剛好是估得最高的那家，得標本身就代表可能高估','那家公司的專家能力比較差','其他公司聯合起來騙它','競標的公司太少，價格沒有被抬高'],ans:0,
 why:['','每家估計的準確度可以完全一樣，估最高的那家還是比較容易高估。','不需要任何人作弊，也會發生。','相反，公司越多，最高的估計會離真實價值越遠。'],
 steps:['每家的估計有高有低，平均是準的','得標的是估計最高的那一家','「最高的那個估計」平均會高於真實價值','所以照估計出價，得標者平均會賠'],
 trap:'以為「我的估計沒有偏誤」就安全。沒有偏誤說的是全部的估計，不是得標時的那一個。'},
{id:'u13-7',lv:'挑戰',q:'一塊地真正值100萬，但沒人知道。四家公司的估計都平均分散在80到120萬之間，而且互相獨立。每家都照估計出價，得標者平均會賠多少萬？（提示：n個數平均分散在一段範圍，最大的那個平均落在這段範圍的n÷(n＋1)處）',ans:12,tol:.05,unitLabel:'萬元',
 miss:[[0,'所有估計的平均是100沒錯，但得標的是最高的那一個。'],[20,'20是最多會賠的金額，題目問平均。'],[32,'32是從80往上算的距離，還要減掉80到100的20。'],[10,'最大的那個平均落在4/5處，不是3/4處。']],
 steps:['範圍的寬度：120−80＝40','最高的估計平均落在4÷5＝0.8處：80＋40×0.8＝112','出價112，東西只值100，平均賠12萬','所以四家公司時，每家應該先往下扣大約12萬再出價，得標才不會平均賠錢'],
 trap:'忘記「得標」是一種篩選。這和只看錄取的人、只看存活的公司，是同一種陷阱。'},
{id:'u13-8',lv:'挑戰',q:'三個人參加「價高者得、只付第二高價」的拍賣，估價都平均分散在0到100，每個人都老實出價。賣方平均收到多少？（提示：三個數由小到大，平均落在25、50、75）',ans:50,tol:.05,unitLabel:'',
 miss:[[75,'75是最高的估價，但得標者只付第二高的價格。'],[25,'25是最低的那個。三個人裡，第二高的是中間那個。'],[66.667,'2/3是第一價格拍賣的出價比例，這裡大家出的是自己的估價。']],
 steps:['老實出價，出價就等於估價','得標的是最高的，付的是第二高的','三個人裡第二高的平均是50','對照第一價格拍賣：最高估價平均75，出價是估價的2/3，75×2/3＝50，賣方收到的一樣多'],
 trap:'以為第二價格拍賣會讓賣方吃虧。買家知道只付第二高價，就願意老實出高價，兩個效果剛好抵銷。'},
{id:'u13-9',lv:'挑戰',q:'保險公司看不出誰是高風險客人，於是推出「保費高、自付少」和「保費低、自付多」兩種保單，讓客人自己選。這是什麼做法？',opts:['訊號發射，因為保單透露了保險公司的品質','廉價談話，因為保單只是說說而已','混同均衡，因為所有客人都會選同一種','甄別，不知情的一方先設計選項，讓對方選擇時洩漏自己的類型'],ans:3,
 why:['訊號是「知情的一方」先行動。這裡知道自己風險的是客人，先動的卻是保險公司。','選了哪張保單要付真的錢，不是空口說白話。','設計兩種保單的目的，就是要讓不同的客人選不同的。',''],
 steps:['誰知道祕密？客人知道自己的風險高不高','誰先動？保險公司先設計保單','不知情的一方先動，叫甄別','高風險的人怕自付，會選保費高的；低風險的人選保費低的'],
 trap:'看到「透露類型」就說是訊號。先問誰先動：知情的人先動是訊號，不知情的人先動是甄別。'}
],
init(root) {
 const $ = i => root.querySelector('#' + i), tx = (x, y, t, a = 'middle', c = '') => `<text x="${x}" y="${y}" text-anchor="${a}" class="${c}">${t}</text>`, mn = (q, d = 1) => { const v = Math.abs(q) < .5 / 10 ** d ? 0 : q; return (v < 0 ? '−' : '') + Math.abs(v).toFixed(d); };
 const d1 = () => { const s = $('u13s1'), W = s.clientWidth; if (!W) return; const v = +$('u13v').value, b = +$('u13b').value, n = +$('u13n').value; $('u13v').nextElementSibling.textContent = v; $('u13b').nextElementSibling.textContent = b; $('u13n').nextElementSibling.textContent = n + '人';
  const pw = q => Math.min(1, q * n / (n - 1) / 100) ** (n - 1), ep = q => (v - q) * pw(q), best = (n - 1) / n * v, mx = ep(best), X = q => 6 + q / 100 * (W - 12), Y = q => 158 - Math.max(-.35, q / mx) * 118;
  let d = ''; for (let q = 0; q <= 100 && ep(q) > -.33 * mx; q++) d += (q ? 'L' : 'M') + X(q).toFixed(1) + ',' + Y(ep(q)).toFixed(1);
  s.innerHTML = `<line x1="0" x2="${W}" y1="158" y2="158" class="ax"/>` + `<line x1="${X(v)}" x2="${X(v)}" y1="36" y2="158" class="zero"/>` + tx(X(v), 30, '你的估價', X(v) > W - 40 ? 'end' : 'middle') + `<path d="${d}" class="cur" style="stroke-width:2.5"/><line x1="${X(b)}" x2="${X(b)}" y1="${Math.min(158, Y(ep(b)))}" y2="${Math.max(158, Y(ep(b)))}" class="err"/><circle cx="${X(b)}" cy="${Y(ep(b))}" r="7" class="dot"/>` + tx(0, 12, '期望利潤', 'start') + [0, 25, 50, 75, 100].map(q => tx(X(q), 214, q, q === 0 ? 'start' : q === 100 ? 'end' : 'middle')).join('');
  $('u13r1').innerHTML = `<p>得標機會<b>${(pw(b) * 100).toFixed(1)}%</b>，得標賺<b>${mn(v - b, 0)}</b></p><p>期望利潤<b class="big">${mn(ep(b))}</b></p><p>${Math.abs(b - best) <= .5 ? '<mark>這就是最好的出價</mark>' : `還可以更好，試著往${b < best ? '上' : '下'}調`}</p>`; };
 ['u13v', 'u13b', 'u13n'].forEach(i => $(i).addEventListener('input', d1));
 const d2 = () => { const s = $('u13s2'), W = s.clientWidth; if (!W) return; const e = +$('u13e').value; $('u13e').nextElementSibling.textContent = e + '年'; const x0 = 58, w = W - x0 - 34, X = q => x0 + q / 60 * w;
  s.innerHTML = [['高能力', 2], ['低能力', 5]].map(([t, c], i) => { const y = 30 + i * 74; return tx(0, y + 24, t, 'start', 'b') + `<rect x="${x0}" y="${y}" width="${Math.max(1, X(c * e) - x0)}" height="36" class="hb"/>` + tx(X(c * e) + 6, y + 24, c * e, 'start', 'b'); }).join('') + `<rect x="${X(20) - 2}" y="20" width="4" height="132" class="bar"/>` + tx(X(20), 13, '薪水多20') + `<line x1="${x0}" x2="${W}" y1="156" y2="156" class="ax"/>` + [0, 20, 40, 60].map(q => tx(X(q), 175, q)).join('') + tx(W, 196, '讀書的代價（萬元）', 'end');
  const h = 2 * e <= 20, l = 5 * e < 20; $('u13r2').innerHTML = `<p>高能力：${h ? '<b>會讀</b>' : '不讀'}，低能力：${l ? '<b>會讀</b>' : '不讀'}</p><p>${h && l ? '兩種人都有學歷，分不出來（混同）' : h ? '<mark>只有高能力的人會讀，學歷可信（分離）</mark>' : '門檻太高，沒有人想讀'}</p><p>可信的範圍是4到10年。</p>`; };
 $('u13e').addEventListener('input', d2);
 const d3 = () => { const s = $('u13s3'), W = s.clientWidth; if (!W) return; const m = +$('u13m').value, z = +$('u13z').value, k = +$('u13k').value; $('u13m').nextElementSibling.textContent = m + '人'; $('u13z').nextElementSibling.textContent = '±' + z; $('u13k').nextElementSibling.textContent = k;
  const B = Array.from({length: 2000}, () => { let q = 0; for (let i = 0; i < m; i++) q = Math.max(q, Math.random()); return 100 - z + 2 * z * q - k; }), lo = 40, hi = 145, w = 3, h = {}; B.forEach(q => { const i = Math.floor((q - lo) / w); h[i] = (h[i] || 0) + 1; }); const X = q => 4 + (Math.max(lo, Math.min(hi, q)) - lo) / (hi - lo) * (W - 8), mx = Math.max(...Object.values(h)), av = B.reduce((a, c) => a + c, 0) / 2000, ls = B.filter(q => q > 100).length / 20, th = z * (m - 1) / (m + 1);
  s.innerHTML = Object.entries(h).map(([i, c]) => `<rect x="${X(lo + i * w) + .5}" width="${Math.max(1, X(lo + w) - X(lo) - 1)}" y="${196 - c / mx * 150}" height="${c / mx * 150}" class="hb"/>`).join('') + `<rect x="${X(100) - 2}" y="34" width="4" height="162" class="bar"/><line x1="0" x2="${W}" y1="196" y2="196" class="ax"/>` + tx(X(100), 28, '真正的價值', 'middle', 'b') + tx(0, 12, '得標者的出價（2,000場）', 'start') + [50, 75, 100, 125].map(q => tx(X(q), 216, q)).join('');
  $('u13r3').innerHTML = `<p>得標者平均${av > 100 ? '賠' : '賺'}<b class="big">${Math.abs(av - 100).toFixed(1)}</b></p><p>有${ls.toFixed(0)}%的場次得標者賠錢</p><p>要讓得標者平均不賠，每人大約要先扣${th.toFixed(1)}</p>`; };
 ['u13m', 'u13z', 'u13k'].forEach(i => $(i).addEventListener('input', d3));
 const ro = new ResizeObserver(() => { d1(); d2(); d3(); }); ro.observe($('u13s1')); ro.observe($('u13s2')); ro.observe($('u13s3'));
}
};
