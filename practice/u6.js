/* 第6單元：潛在結果、選擇偏誤與隨機分派。答案由 verify/u6.py 獨立驗算 */
(window.UNITS = window.UNITS || {})[6] = {
title: '潛在結果、選擇偏誤與隨機分派',
hero: `<h1>潛在結果、選擇偏誤<br>與隨機分派</h1>
<p>去補習的學生成績比較高，補習就有用嗎？也可能是本來就用功的人才去補習。要知道補習的效果，得比較<mark>同一個人有補習和沒補習的成績</mark>，偏偏每個人只能走其中一條路。</p>
<p>學完你會：用潛在結果說清楚什麼叫「效果」、把觀察到的差距拆成效果和選擇偏誤，也會解釋抽籤為什麼有用。</p>`,
heroSim: `<h2 class="simh">自己選，還是抽籤決定？</h2>
<div class="seg" id="u6k" style="margin-top:8px"><button type="button" data-k="0">自己選</button><button type="button" data-k="1">抽籤</button></div>
<svg id="u6s1" class="chart" style="height:250px;margin-top:8px" role="img" aria-label="有補習與沒補習兩組學生的成績"></svg>
<label class="sl"><span>補習真正的效果</span><input type="range" id="u6t" min="-5" max="15" step="1" value="4"><output></output></label>
<label class="sl"><span>自己選時，誰比較想補習</span><input type="range" id="u6p" min="-0.9" max="0.9" step="0.3" value="0.6"><output></output></label>
<div class="seg"><button type="button" id="u6re">重新分組</button><button type="button" id="u6many">分1,000次</button><button type="button" id="u6cf" aria-pressed="false">看見另一條路</button></div>
<div class="read" id="u6r1" aria-live="polite"></div>`,
body: `
<section><div class="wrap"><h2>先講直覺：少了一個看不到的數字</h2>
<p class="intro">小安補了習，考80分。如果他沒補習會考幾分？可能是60分，也可能是79分。這個數字決定補習到底有沒有用，但我們永遠看不到。因果推論的工作，就是替這個看不到的數字找一個可信的替代品。</p>
<h3>在上面的模擬器試試看</h3><ol>
<li>把真正的效果調到0，停在「自己選」。補習完全沒用，兩組平均還是差一截。</li>
<li>按「看見另一條路」。空心圈是每個人走另一條路的成績，現實中看不到。</li>
<li>把「誰比較想補習」拉到成績差的人。差距變小，甚至變負，補習看起來有害。</li>
<li>切到「抽籤」，按「分1,000次」。每次的差距都會跳，但平均起來剛好落在真正的效果上。</li></ol></div></section>

<section><div class="wrap two"><div><h2>每個人都有兩個潛在結果</h2>
<div class="eq" data-tex="\\text{個人效果}=Y(1)-Y(0)">個人效果＝Y(1)−Y(0)</div>
<p class="sym"><b>Y(1)</b>是有補習時的成績，<b>Y(0)</b>是沒補習時的成績。這兩個數字都屬於同一個人，現實中只會看到一個，沒看到的叫<b>反事實</b>。</p>
<p>個人效果算不出來，只好退一步問平均。問「誰的平均」很重要：</p>
<table><thead><tr><th>名稱</th><th>誰的平均效果</th></tr></thead><tbody><tr><td>ATE</td><td>所有人</td></tr><tr><td>ATT</td><td>實際有補習的人</td></tr><tr><td>ATU</td><td>實際沒補習的人</td></tr></tbody></table>
<p>想評估「現在的補習生得到什麼」，看ATT；想知道「推廣給沒補的人會怎樣」，看ATU。計量頁把ATU寫成ATUT，是同一個東西。</p></div>
<div><h2>觀察到的差距是兩件事加起來</h2>
<div class="eq" data-tex="\\text{觀察到的差距}=\\text{ATT}+\\text{選擇偏誤}">觀察到的差距＝ATT＋選擇偏誤</div>
<p class="sym"><b>選擇偏誤</b>＝補習的人「如果沒補習」的平均，減去沒補習的人的平均。也就是兩組人<b>本來就有</b>的差距。</p>
<p>補習生本來就比較強，選擇偏誤是正的，補習會被高估；需要加強的人才去補，選擇偏誤是負的，補習會被低估。</p>
<div class="note"><b>和上一單元的關係</b>選擇偏誤就是遺漏變數偏誤的另一種說法。漏掉的Z是「原本的程度」，它影響成績，也影響誰去補習，兩條路都通。</div></div></div></section>

<section><div class="wrap"><h2>換你當上帝：決定誰去補習</h2>
<p class="intro">這張表列出六個人的兩個潛在結果（虛構資料）。點一下按鈕，改變誰去補習，看各種平均怎麼變。</p>
<div class="two sim"><div><table id="u6tb"><thead><tr><th>學生</th><th>沒補習</th><th>有補習</th><th>效果</th><th>分組</th></tr></thead><tbody></tbody></table></div>
<div><div class="seg" id="u6q"><button type="button" data-k="0">成績好的去</button><button type="button" data-k="1">成績差的去</button><button type="button" data-k="2">抽籤選3人</button></div>
<div class="read" id="u6r2" aria-live="polite" style="margin-top:12px"></div></div></div>
<p>粗體是現實中看得到的成績，淡色是看不到的。這六個人裡，基礎弱的人效果比較大，所以換一批人去補習，ATT就跟著變，ATE固定是6分。</p></div></section>

<section><div class="wrap two"><div><h2>抽籤為什麼有用</h2>
<p>抽籤不看能力、不看家境，也不看你想不想去。人數夠多時，兩組在各方面平均起來都差不多，<mark>連沒想到、量不到的特質也一樣</mark>。</p>
<p>這時沒補習的那一組，就能代替「補習組如果沒補習會怎樣」。選擇偏誤平均是0，兩組平均差就能當成ATE的估計，標準誤和檢定直接用第3單元的公式。</p>
<p>抽籤只保證<b>平均</b>沒有偏誤，單獨一次還是可能運氣不好。人數越多，這種運氣越小，這就是標準誤在管的事。</p></div>
<div><h2>算一次給你看</h2>
<p>抽籤把400位學生分成兩組，各200人。補習組平均74分，對照組平均70分，兩組標準差都是20分。</p>
<ol><li>估計的效果：74−70＝<b>4分</b></li><li>標準誤：√(20²÷200＋20²÷200)＝√4＝<b>2分</b></li><li>t值：4÷2＝<b>2</b>，超過1.96，在5%水準下顯著</li><li>95%區間：4±3.92，也就是0.08到7.92分</li><li>因為是抽籤分組，可以說「補習讓成績平均提高約4分」</li></ol>
<div class="note"><b>常見錯誤</b>同樣的數字，如果學生是自己選的，第5步就不能這樣寫，只能說「補習的學生平均高4分」。</div></div></div></section>

<section><div class="wrap"><h2>抽籤解決不了的事</h2><div class="rows">
<div class="row"><h3>抽中卻沒去</h3><p>有人抽中補習卻不去，有人沒抽中卻自己花錢補。</p><p>別改用「實際有沒有去」來比，那又回到自己選。第8單元的工具變數會處理。</p></div>
<div class="row"><h3>中途離開</h3><p>補習組裡跟不上的人退出實驗，留下來的都是強的。</p><p>兩組離開的人數或類型不同，選擇偏誤就回來了。</p></div>
<div class="row"><h3>互相影響</h3><p>補習的人回學校教沒補習的同學，對照組也變好了。</p><p>對照組不再是「沒有受到影響」的樣子，第14單元會用賽局再談一次。</p></div>
<div class="row"><h3>換個地方未必一樣</h3><p>在都市做的實驗，結果不一定適用於偏鄉。</p><p>抽籤保證的是「這群人裡」的比較公平。</p></div></div></div></section>

<section><div class="wrap"><h2>這個觀念會用在哪裡</h2><div class="rows">
<div class="row"><h3>DID（第7單元）</h3><p>不能抽籤時，用對照組「前後的變化」來猜反事實。</p><p>兩組本來就有差距沒關係，只要變化的步調相同。</p></div>
<div class="row"><h3>IV（第8單元）</h3><p>找一個像抽籤一樣的外力，它會影響誰得到處理。</p><p>只用這個外力造成的變動來估計效果。</p></div>
<div class="row"><h3>RDD（第9單元）</h3><p>門檻兩側差一點點的人，誰過誰沒過很接近抽籤。</p><p>所以只比較門檻附近的人。</p></div></div></div></section>`,
qs: [
{id:'u6-1',lv:'基礎',q:'四個人「沒補習→有補習」的成績：甲40→52、乙50→58、丙60→64、丁70→68。四個人的平均效果ATE是幾分？',ans:5.5,tol:.01,unitLabel:'分',
 miss:[[22,'22是四個人的效果總和，還要除以4。'],[6.5,'丁的效果是−2，要保留負號，不能當成＋2。'],[8,'丁也要算進去。有人變差也是效果的一部分。']],
 steps:['個人效果：甲12、乙8、丙4、丁68−70＝−2','總和：12＋8＋4−2＝22','平均：22÷4＝5.5'],
 trap:'忽略負的效果。ATE是正的，不代表每個人都受益。'},
{id:'u6-2',lv:'基礎',q:'因果推論最根本的困難是什麼？',opts:['樣本數通常不夠大','同一個人的兩種潛在結果，現實中只能看到一種','成績這類資料很難測量得準','電腦跑不出夠複雜的模型'],ans:1,
 why:['人數再多，每個人還是只能走一條路。','','量得再準，也量不到沒發生的那個結果。','缺的是資料裡根本沒有的數字，換模型補不回來。'],
 steps:['個人效果＝Y(1)−Y(0)','有補習的人只看得到Y(1)，沒補習的人只看得到Y(0)','少了其中一個，相減就做不了，只能找替代品'],
 trap:'以為多收資料就能解決。資料再多，補的也是別人的結果，不是同一個人的另一條路。'},
{id:'u6-3',lv:'基礎',q:'有補習的學生比沒補習的平均高15分。已知對補習的人來說，補習的平均效果是4分。選擇偏誤是幾分？',ans:11,tol:.01,unitLabel:'分',
 miss:[[19,'要用減的。差距＝效果＋選擇偏誤，所以選擇偏誤＝差距−效果。'],[4,'4分是效果，題目問剩下的部分。'],[-11,'正負號反了。差距比效果大，表示補習的人本來就比較高分。']],
 steps:['觀察到的差距＝ATT＋選擇偏誤','15＝4＋選擇偏誤','選擇偏誤＝15−4＝11','意思是就算都不補習，這兩組人本來也差11分'],
 trap:'把15分全部當成補習的功勞。'},
{id:'u6-4',lv:'應用',q:'沿用四個人「沒補習→有補習」的成績：甲40→52、乙50→58、丙60→64、丁70→68。結果是丙、丁去補習，甲、乙沒去。選擇偏誤是幾分？',ans:20,tol:.01,unitLabel:'分',
 miss:[[21,'21是觀察到的差距66−45，還包含補習的人得到的效果1分。'],[1,'1是ATT。選擇偏誤要比較的是兩組「都沒補習」時的平均。'],[-20,'順序反了，要用補習組減沒補習組。'],[11,'你可能拿兩組「都有補習」的平均來比。選擇偏誤看的是沒補習時的成績。']],
 steps:['丙、丁如果沒補習：(60＋70)÷2＝65','甲、乙沒補習：(40＋50)÷2＝45','選擇偏誤：65−45＝20','驗算：觀察到的差距＝(64＋68)÷2−45＝21，ATT＝(4−2)÷2＝1，1＋20＝21，對得上'],
 trap:'用觀察到的成績去算選擇偏誤。它比的是兩組人「本來」的差距，要用沒補習時的成績。'},
{id:'u6-5',lv:'應用',q:'App隨機把使用者分成兩組，各200人。新介面組平均使用78分鐘，舊介面組75分鐘，兩組標準差都是10分鐘。新介面效果的95%信賴區間下限是幾分鐘？（用1.96，取到小數第2位）',ans:1.04,tol:.01,unitLabel:'分鐘',
 miss:[[4.96,'這是上限，題目問下限。'],[2,'你只減了1個標準誤，還要乘上1.96。'],[1.614,'你只算了一組的變異數。兩組都會跳，變異數要相加。'],[-16.6,'你用了標準差10，要用差距的標準誤1。']],
 steps:['效果的估計：78−75＝3','標準誤：√(10²÷200＋10²÷200)＝√(0.5＋0.5)＝1','往外走的距離：1.96×1＝1.96','下限：3−1.96＝1.04，沒有碰到0，在5%水準下顯著','因為是隨機分組，可以說新介面讓使用時間增加'],
 trap:'算對了卻不敢說因果，或反過來，沒有隨機分組也說因果。能不能說因果，看的是分組方式，不是p值。'},
{id:'u6-6',lv:'應用',q:'政府的求職輔導由民眾自願報名。半年後，參加者的就業率比沒參加的人低10個百分點。報名的人多半已經失業很久。哪個說法最合理？',opts:['輔導害人找不到工作，應該停辦','輔導的效果剛好是−10個百分點','參加的人本來就比較難找到工作，輔導的效果可能被低估','差距這麼大，不可能是選擇偏誤'],ans:2,
 why:['報名的人本來就比較難找到工作，不能把差距全算在輔導頭上。','−10是觀察到的差距，裡面還混著選擇偏誤。','','選擇偏誤可以很大，甚至大到把正的效果變成負的差距。'],
 steps:['問自己：參加的人「如果沒參加」，就業率會和其他人一樣嗎？','他們失業很久，就業率本來就會比較低，所以選擇偏誤是負的','觀察到的差距＝效果＋負的選擇偏誤','效果會比−10高，可能是正的，但光靠這份資料無法確定是多少'],
 trap:'只記得「選擇偏誤會高估」。方向要看是誰來參加，需要幫助的人比較會來，就會低估。'},
{id:'u6-7',lv:'挑戰',q:'30%的人參加了課程。參加者的平均效果（ATT）是10，沒參加的人如果參加，平均效果（ATU）是4。全體的平均效果ATE是多少？',ans:5.8,tol:.01,unitLabel:'',
 miss:[[7,'你把10和4直接平均了。參加者只占30%，要加權。'],[8.2,'權重配反了，30%要配參加者的10。'],[14,'要用占比加權，不是直接相加。']],
 steps:['參加者的貢獻：0.3×10＝3','沒參加者的貢獻：0.7×4＝2.8','ATE＝3＋2.8＝5.8','這就是第1單元「用各組平均拼回全體平均」'],
 trap:'拿ATT當成推廣到所有人的效果。這題如果直接用10，會高估將近一倍。'},
{id:'u6-8',lv:'挑戰',q:'研究者隨機分組後，檢查20項背景特質，有1項（年齡）兩組差異的p值是0.03，其他都不顯著。怎麼看待這件事最合理？',opts:['抽籤失敗了，要一直重抽到全部都不顯著','只要有一項不平衡，結果就不能用','年齡一定造成了選擇偏誤，要改用其他方法','20項裡碰巧有1項顯著很正常，可以在分析時控制年齡，看結果穩不穩'],ans:3,
 why:['看了結果再挑「看起來順眼」的分組，就不再是單純的抽籤，後面的檢定也要跟著調整。','單次抽籤本來就會有小差異，標準誤已經把這種運氣算進去了。','抽籤的分組和年齡無關，這是運氣造成的差異，不是有人自己選。',''],
 steps:['每項檢定在沒有差異時，有5%的機率碰巧顯著','20項平均會有20×0.05＝1項顯著','所以看到1項並不奇怪','分組前就有的特質可以放進迴歸控制，結果沒什麼變，就更放心'],
 trap:'把運氣造成的不平衡當成選擇偏誤。選擇偏誤來自分組方式，抽籤的分組方式沒有偏好任何人。'},
{id:'u6-9',lv:'挑戰',q:'自己選的時候，課程組有70%是高能力學生，對照組有30%。高能力學生的成績平均比其他人高20分，兩組平均差11分。每個人的課程效果都一樣，而且除了能力之外兩組沒有其他差別。改成抽籤分組，兩組平均差的期望值會是幾分？',ans:3,tol:.01,unitLabel:'分',
 miss:[[8,'8分是選擇偏誤，抽籤之後會消失的就是這一塊。'],[11,'11分還混著能力的差別。抽籤後，兩組的高能力學生占比平均會相同。'],[-3,'用觀察到的11減掉8，結果是正的。'],[19,'選擇偏誤要扣掉，不是加上去。']],
 steps:['兩組高能力占比相差：0.7−0.3＝0.4','選擇偏誤：0.4×20＝8分','課程的效果：11−8＝3分','抽籤之後，選擇偏誤的期望值是0，所以兩組平均差的期望值是3分'],
 trap:'以為抽籤會改變課程的效果。課程還是那門課，消失的只是兩組人本來的差距。'}
],
init(root) {
 const $ = i => root.querySelector('#' + i), mn = (q, d = 1) => { const v = Math.abs(q) < .5 / 10 ** d ? 0 : q; return (v < 0 ? '−' : '') + Math.abs(v).toFixed(d); };
 const tx = (x, y, t, a = 'middle', c = '') => `<text x="${x}" y="${y}" text-anchor="${a}" class="${c}">${t}</text>`, avg = a => a.reduce((s, q) => s + q, 0) / a.length;
 const z = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(6.283185307 * Math.random());
 const N = 60; let k = 0, cf = false, A, D, Hs = null; /* A為能力（標準化），D為分組 */
 const mkA = () => { const a = Array.from({length: N}, z), m = avg(a), s = Math.sqrt(avg(a.map(q => (q - m) ** 2))); return a.map(q => (q - m) / s); };
 /* 兩種方式都固定30人補習：自己選時挑意願最高的30人，抽籤時隨機挑30人 */
 const split = (a, p) => { const w = a.map((q, i) => [k ? Math.random() : p * q + Math.sqrt(1 - p * p) * z(), i]).sort((x, y) => y[0] - x[0]), d = Array(N).fill(0); w.slice(0, N / 2).forEach(q => { d[q[1]] = 1; }); return d; };
 const diff = (a, d, t) => { const y0 = a.map(q => 65 + 10 * q), T = y0.filter((_, i) => d[i]), C = y0.filter((_, i) => !d[i]); return [avg(T) + t - avg(C), avg(T) - avg(C)]; };
 const P = () => +$('u6p').value, T = () => +$('u6t').value;
 const d1 = () => { const v = $('u6s1'), W = v.clientWidth; if (!W) return; const t = T(), p = P(); $('u6t').nextElementSibling.textContent = mn(t, 0) + '分'; $('u6p').nextElementSibling.textContent = p > .1 ? '成績好的人' : p < -.1 ? '成績差的人' : '和成績無關';
  $('u6p').disabled = !!k; root.querySelectorAll('#u6k button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.k === k)); $('u6cf').setAttribute('aria-pressed', cf);
  const [ob, sb] = diff(A, D, t);
  if (Hs) { const lo = -30, hi = 40, X = q => 8 + (q - lo) / (hi - lo) * (W - 16), h = {}; Hs.forEach(q => { const i = Math.round(q); h[i] = (h[i] || 0) + 1; }); const mx = Math.max(...Object.values(h)), u = (W - 16) / (hi - lo), m = avg(Hs), sd = Math.sqrt(avg(Hs.map(q => (q - m) ** 2)));
   v.innerHTML = tx(0, 14, '分1,000次，每次算出的兩組差距', 'start') + Object.entries(h).map(([i, c]) => `<rect x="${X(+i) - u * .45}" width="${u * .9}" y="${220 - c / mx * 155}" height="${c / mx * 155}" class="hb"/>`).join('') + `<rect x="${X(t) - 2}" y="46" width="4" height="174" class="bar"/>` + tx(X(t), 40, '真正的效果', 'middle', 'b') + `<line x1="0" x2="${W}" y1="220" y2="220" class="ax"/>` + [-20, 0, 20, 40].map(q => tx(X(q) - (q === 40 ? 8 : 0), 240, mn(q, 0))).join('');
   $('u6r1').innerHTML = `<p>1,000次的平均差距<b class="big">${mn(m)}</b>分</p><p>真正的效果是${mn(t, 0)}分，${Math.abs(m - t) < 1 ? '<mark>平均起來沒有偏誤</mark>' : `偏了<b>${mn(m - t)}</b>分`}。單獨一次大約會跳${mn(sd)}分。</p>`; return; }
  const Y = q => 226 - (Math.max(28, Math.min(108, q)) - 28) / 80 * 200, cx = [W * .29, W * .77], bw = W * .32, y0 = A.map(q => 65 + 10 * q), n = [0, 0]; let o = [40, 60, 80, 100].map(q => `<line x1="26" x2="${W}" y1="${Y(q)}" y2="${Y(q)}" class="grid"/>` + tx(22, Y(q) + 4, q, 'end')).join('');
  A.forEach((_, i) => { const g = D[i] ? 0 : 1, x = cx[g] + ((n[g]++ * .618 % 1) - .5) * bw, yo = y0[i] + (D[i] ? t : 0), yc = y0[i] + (D[i] ? 0 : t); o += (cf ? `<line x1="${x}" x2="${x}" y1="${Y(yo)}" y2="${Y(yc)}" class="err" opacity=".5"/><circle cx="${x}" cy="${Y(yc)}" r="3.6" class="hol"/>` : '') + `<circle cx="${x}" cy="${Y(yo)}" r="3.6" class="dot"/>`; });
  const mT = avg(y0.filter((_, i) => D[i])) + t, mC = avg(y0.filter((_, i) => !D[i]));
  [mT, mC].forEach((q, g) => { o += `<rect x="${cx[g] - bw * .6}" y="${Y(q) - 3}" width="${bw * 1.2}" height="6" class="bar"/>` + tx(cx[g], 246, `${g ? '沒補習' : '有補習'}　平均${q.toFixed(1)}`, 'middle', 'b'); });
  v.innerHTML = o;
  $('u6r1').innerHTML = `<p>兩組差距<b class="big">${mn(ob)}</b>分</p><p>＝真正的效果${mn(t, 0)}＋${k ? '抽籤的運氣' : '選擇偏誤'}<b>${mn(sb)}</b></p>`; };
 const re = f => { if (f) A = mkA(); D = split(A, P()); Hs = null; d1(); };
 const many = () => { Hs = Array.from({length: 1000}, () => { const a = mkA(); return diff(a, split(a, P()), T())[0]; }); d1(); };
 $('u6k').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { const h = Hs; k = +b.dataset.k; re(); if (h) many(); } });
 $('u6re').addEventListener('click', () => re(true)); $('u6many').addEventListener('click', many); $('u6cf').addEventListener('click', () => { cf = !cf; Hs = null; d1(); });
 $('u6t').addEventListener('input', () => { if (Hs) many(); else d1(); }); $('u6p').addEventListener('input', () => { if (Hs) many(); else re(); });
 /* 六人潛在結果表 */
 const Q = [['小甲', 50, 62], ['小乙', 55, 65], ['小丙', 60, 68], ['小丁', 70, 74], ['小戊', 75, 77], ['小己', 80, 80]]; let G = [0, 0, 0, 1, 1, 1];
 const d2 = () => { $('u6tb').tBodies[0].innerHTML = Q.map((q, i) => `<tr><td>${q[0]}</td><td class="${G[i] ? 'cf' : 'ob'}">${q[1]}</td><td class="${G[i] ? 'ob' : 'cf'}">${q[2]}</td><td>${q[2] - q[1]}</td><td><button type="button" class="btn sw" data-i="${i}" aria-pressed="${!!G[i]}">${G[i] ? '補習' : '沒補'}</button></td></tr>`).join('');
  const t = Q.filter((_, i) => G[i]), c = Q.filter((_, i) => !G[i]), e = q => q[2] - q[1];
  if (!t.length || !c.length) { $('u6r2').innerHTML = '<p>兩組都要有人才能比較。</p>'; return; }
  const ob = avg(t.map(q => q[2])) - avg(c.map(q => q[1])), at = avg(t.map(e)), sb = avg(t.map(q => q[1])) - avg(c.map(q => q[1]));
  $('u6r2').innerHTML = `<p>觀察到的差距<b class="big">${mn(ob)}</b>分</p><p>＝ATT<b>${mn(at)}</b>＋選擇偏誤<b>${mn(sb)}</b></p><p>ATE＝<b>6.0</b>，ATU＝<b>${mn(avg(c.map(e)))}</b></p>`; };
 $('u6tb').addEventListener('click', e => { const b = e.target.closest('.sw'); if (b) { const i = +b.dataset.i; G[i] = 1 - G[i]; d2(); $('u6tb').querySelector(`[data-i="${i}"]`).focus(); } });
 $('u6q').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const q = +b.dataset.k; if (q < 2) G = Q.map((_, i) => +(q ? i < 3 : i > 2)); else { G = Array(6).fill(0); [0, 1, 2, 3, 4, 5].map(i => [Math.random(), i]).sort((x, y) => x[0] - y[0]).slice(0, 3).forEach(x => { G[x[1]] = 1; }); } d2(); });
 re(true); d2(); const ro = new ResizeObserver(d1); ro.observe($('u6s1'));
}
};
