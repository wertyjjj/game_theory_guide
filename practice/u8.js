/* 第8單元：工具變數IV。答案由 verify/u8.py 獨立驗算 */
(window.UNITS = window.UNITS || {})[8] = {
title: '工具變數IV',
hero: `<h1>工具變數IV</h1>
<p>常去健身的人體能比較好，可是他們本來就比較愛運動。又不能強迫別人去健身，怎麼辦？抽籤發免費健身券：有券的人比較可能去。<mark>只看「因為抽到券才去」的那部分變動，就避開了本來愛不愛運動的差別</mark>。</p>
<p>學完你會：用兩個相減、一個相除算出IV，說清楚好工具要符合哪些條件，也知道弱工具為什麼危險。</p>`,
heroSim: `<h2 class="simh">工具不夠力，估計會失控</h2>
<svg id="u8g" class="chart" style="height:118px;margin-top:8px" role="img" aria-label="健身券、去健身、體能與愛運動的因果圖"></svg>
<svg id="u8s1" class="chart" style="height:200px" role="img" aria-label="五百次實驗的IV估計分布"></svg>
<label class="sl"><span>①有券才去的人占多少</span><input type="range" id="u8p" min="0" max="5" step="1" value="3"><output></output></label>
<label class="sl"><span>②券直接影響體能（不該有）</span><input type="range" id="u8d" min="0" max="2" step="0.5" value="0"><output></output></label>
<label class="sl"><span>實驗總人數</span><input type="range" id="u8n" min="0" max="3" step="1" value="1"><output></output></label>
<div class="read" id="u8r1" aria-live="polite"></div>`,
body: `
<section><div class="wrap"><h2>先講直覺：借用外來的推力</h2>
<p class="intro">去不去健身，有的人是自己愛運動，有的人是因為抽到券。前一種原因也會影響體能，後一種只是運氣。工具變數把後一種挑出來用，前一種丟掉。</p>
<h3>在上面的模擬器試試看</h3><ol>
<li>圖上的長條是500次實驗各自算出的IV估計，黃線是真正的效果5分，虛線是直接比「有去」和「沒去」的結果。IV大致圍著黃線，直接比則偏高很多。</li>
<li>把①調到5%。券幾乎推不動人，估計值散得到處都是，有時連正負號都錯，這叫<b>弱工具</b>。</li>
<li>維持5%，把人數加到2,000人。情況好一點，還是很散。</li>
<li>把②調到1。估計整個偏掉，而且①越小偏得越多。</li></ol></div></section>

<section><div class="wrap two"><div><h2>算一次給你看</h2>
<p>抽籤發健身券，半年後量體能：</p>
<table><thead><tr><th></th><th>有去健身的比例</th><th>平均體能</th></tr></thead><tbody><tr><td>抽到券</td><td>60%</td><td>73分</td></tr><tr><td>沒抽到</td><td>20%</td><td>70分</td></tr></tbody></table>
<ol><li>券讓多少人去健身：60%−20%＝<b>0.4</b>，這叫<b>第一階段</b></li><li>券讓平均體能多幾分：73−70＝<b>3分</b>，這叫<b>縮減式</b></li><li>這3分全靠那40%的人撐起來：3÷0.4＝<b>7.5分</b></li></ol>
<p>抽到券的人有四成因此去健身，平均被另外六成稀釋。除以0.4，就是把稀釋還原回來。</p></div>
<div><h2>公式</h2>
<div class="eq" data-tex="\\text{IV}=\\frac{\\text{縮減式}}{\\text{第一階段}}=\\frac{\\bar Y_{Z=1}-\\bar Y_{Z=0}}{\\bar D_{Z=1}-\\bar D_{Z=0}}">IV＝縮減式／第一階段＝(有券的平均Y−沒券的平均Y)／(有券的平均D−沒券的平均D)</div>
<p class="sym"><b>Z</b>是工具（有沒有抽到券），<b>D</b>是真正想研究的處理（有沒有去健身），<b>Y</b>是結果（體能）。</p>
<p>上下兩個都是第3單元的兩組平均差。Z是抽籤決定的，所以兩個差都沒有選擇偏誤。</p>
<div class="note"><b>常見錯誤</b>拿「抽到券而且有去」和「沒抽到也沒去」的人比。去不去是自己選的，這樣比，選擇偏誤就回來了。</div></div></div></section>

<section><div class="wrap"><h2>好工具要符合的條件</h2><div class="rows">
<div class="row"><h3>相關：推得動</h3><p>Z真的會改變D。看第一階段的差距和F值就能檢查。</p><p>常見的門檻是F大於10，近年研究建議要更高才放心。</p></div>
<div class="row"><h3>獨立：像抽籤</h3><p>Z和「本來就愛運動」這類特質無關。</p><p>真的抽籤就成立。如果是天氣、距離、制度，就要說明為什麼近似抽籤。</p></div>
<div class="row"><h3>排除限制：只走一條路</h3><p>Z只能透過D影響Y。如果拿到券就開始注意飲食，券就多了一條路，估計會偏。</p><p><mark>這條沒辦法用資料證明</mark>，只能靠你對情境的了解來說服讀者。</p></div>
<div class="row"><h3>沒有人唱反調</h3><p>不能有人「沒券才去，有券偏不去」。</p><p>有這種人的話，算出來的加權平均會很難解釋。這條又叫單調性。</p></div></div></div></section>

<section><div class="wrap"><h2>IV算的是誰的效果</h2>
<p class="intro">每一格是一個人，填滿的是有去健身的人。券只改變中間那群人，所以IV只能告訴你他們的效果。</p>
<div class="two sim"><div><svg id="u8s2" class="chart" style="height:250px" role="img" aria-label="有券組與沒券組各一百人的健身情況"></svg></div>
<div><label class="sl"><span>有券才去的人（遵從者）</span><input type="range" id="u8c" min="10" max="70" step="10" value="40"><output></output></label>
<label class="sl"><span>不管怎樣都會去的人</span><input type="range" id="u8a" min="0" max="30" step="10" value="20"><output></output></label>
<label class="sl"><span>健身對「有券才去」的人的效果</span><input type="range" id="u8e" min="0" max="12" step="1" value="8"><output></output></label>
<label class="sl"><span>健身對「都會去」的人的效果</span><input type="range" id="u8f" min="0" max="12" step="1" value="2"><output></output></label>
<div class="read" id="u8r2" aria-live="polite"></div></div></div>
<p>試著改變「都會去」的人的效果，IV完全不動。他們有沒有券都會去，在兩組裡互相抵銷了。IV估到的叫<b>LATE</b>，也就是遵從者的平均效果，它不一定等於所有人的平均效果。</p></div></section>

<section><div class="wrap two"><div><h2>論文裡的兩階段最小平方法</h2>
<p>Z是連續的數字，或還要加控制變數時，就用迴歸來做，叫2SLS：</p>
<ol><li>用Z預測D，得到「被工具推動的D」。</li><li>用這個預測出來的D去解釋Y，斜率就是IV估計。</li></ol>
<p>只有一個工具、沒有控制變數時，算出來和剛才的除法完全一樣。</p>
<p>不要自己手動跑兩次迴歸就報標準誤。第二次迴歸不知道D是估出來的，標準誤會錯，要用統計軟體的IV指令。</p></div>
<div><h2>弱工具為什麼危險</h2>
<p>IV是除法。第一階段如果只有0.05，就等於把縮減式放大20倍，<b>雜訊放大20倍，任何一點點的偏誤也放大20倍</b>。</p>
<div class="eq" data-tex="\\text{IV的偏誤}=\\frac{\\text{工具的直接影響}}{\\text{第一階段}}">IV的偏誤＝工具的直接影響／第一階段</div>
<p>所以弱工具遇上「差一點點就符合」的排除限制，結果可能比直接跑迴歸還糟。讀IV論文時，先找第一階段的表，再看作者花多少篇幅說明排除限制。</p></div></div></section>

<section><div class="wrap"><h2>這個觀念會用在哪裡</h2><div class="rows">
<div class="row"><h3>隨機實驗（第6單元）</h3><p>抽中卻沒去、沒抽中卻去了，都可以把「抽籤結果」當工具來處理。</p><p>縮減式就是「被分派」的效果，又叫ITT。</p></div>
<div class="row"><h3>模糊斷點（第9單元）</h3><p>過了門檻只是「比較可能」得到處理時，把「過門檻」當工具。</p><p>算法一樣：結果的跳躍除以處理比例的跳躍。</p></div>
<div class="row"><h3>均衡資料（第14單元）</h3><p>價格和銷量互相影響，直接跑迴歸分不清誰影響誰。</p><p>找一個只推動其中一邊的外力，就能把方向分開。</p></div></div></div></section>`,
qs: [
{id:'u8-1',lv:'基礎',q:'抽籤決定誰能進雙語班。抽中的人70%就讀，沒抽中的人20%透過其他管道就讀。抽中的人平均81分，沒抽中的人平均78分。用IV算，就讀雙語班的效果是幾分？',ans:6,tol:.01,unitLabel:'分',
 miss:[[3,'3是抽中的效果（縮減式），還要除以就讀比例的差0.5。'],[1.5,'要用除的，不是乘。抽中的效果被稀釋了，要還原回來。'],[4.286,'分母要用兩組的差70%−20%，不是只用70%。'],[.167,'分子分母放反了。']],
 steps:['第一階段：0.7−0.2＝0.5','縮減式：81−78＝3','IV：3÷0.5＝6'],
 trap:'只報3分。那是「抽中」的效果，不是「就讀」的效果，因為抽中的人有些根本沒去讀。'},
{id:'u8-2',lv:'基礎',q:'「排除限制」要求什麼？',opts:['工具和結果必須完全無關','工具必須能明顯改變處理','樣本裡要排除不遵從的人','工具只能透過處理影響結果，不能有別的路'],ans:3,
 why:['工具透過處理影響結果是可以的，也應該如此。不行的是另外開一條路。','這是相關性的要求，可以用第一階段檢查。','把不遵從的人刪掉，選擇偏誤就回來了。',''],
 steps:['想像從工具出發，一路走到結果','每一條路都必須經過處理','如果有一條路繞過處理，縮減式就會混進別的效果'],
 trap:'以為做個檢定就能證明排除限制成立。它講的是看不到的路，要靠情境來論證。'},
{id:'u8-3',lv:'基礎',q:'市府隨機寄簡訊提醒打疫苗。收到的300人有135人去打，沒收到的200人有30人去打。第一階段是多少個百分點？',ans:30,tol:.05,unitLabel:'個百分點',
 miss:[[45,'45%是收到簡訊組的施打率，還要扣掉沒收到也會去打的15%。'],[.3,'數字對了，但題目要百分點，請填30。'],[105,'兩組人數不同，要先換成比例再相減。'],[60,'比例要相減，不是相加。']],
 steps:['收到的：135÷300＝45%','沒收到的：30÷200＝15%','第一階段：45%−15%＝30個百分點','意思是約有30%的人，因為這則簡訊才去打'],
 trap:'直接用人數135−30＝105。兩組人數不同，要先換成比例。'},
{id:'u8-4',lv:'應用',q:'想研究「上理財課」對存款的影響。下面哪一個最適合當工具變數？',opts:['學員的理財興趣，興趣高的人比較會去上課','報名人數太多，用抽籤決定誰能上課的抽籤結果','學員上課前的存款金額','學員的家庭收入，收入高的人比較有時間上課'],ans:1,
 why:['興趣本身就會影響存款，不經過上課也會，違反排除限制。','','上課前的存款和之後的存款直接相關，多了一條路。','家庭收入會直接影響存款，也和很多特質有關，既不獨立也違反排除限制。'],
 steps:['先看相關：抽中的人才能上課，推得動','再看獨立：抽籤和理財能力、收入都無關','最後看排除限制：抽中這件事本身，不太會直接改變存款','其他三個都會直接影響存款'],
 trap:'只挑「和處理很相關」的變數。相關只是第一關，和結果有別的關係就不能用。'},
{id:'u8-5',lv:'應用',q:'有券組65%的人去健身，沒券組25%的人去健身，假設沒有人唱反調。「不管有沒有券都不會去」的人占多少％？',ans:35,tol:.05,unitLabel:'％',
 miss:[[40,'40%是「有券才去」的人，也就是65%−25%。'],[25,'25%是「不管怎樣都會去」的人。'],[75,'75%是沒券時沒去的人，裡面包含「有券才去」的人。'],[.35,'數字對了，但題目要百分比，請填35。']],
 steps:['沒券也去的，一定是「都會去」的人：25%','有券還是不去的，一定是「都不會去」的人：100%−65%＝35%','剩下的是「有券才去」的人：100%−25%−35%＝40%','檢查：40%剛好等於第一階段65%−25%'],
 trap:'想在名單上圈出誰是遵從者。只知道比例，指不出是哪些人，因為每個人只看得到一種情況。'},
{id:'u8-6',lv:'應用',q:'電力公司隨機寄節電信。收到信的家庭平均少用6度電，但只有30%的人真的拆開來讀；沒收到信的人當然都沒讀。假設信只有讀了才有用，「讀信」平均讓用電量改變幾度？（減少請填負數）',ans:-20,tol:.05,unitLabel:'度',
 miss:[[20,'大小對了，用電是減少，請填負數。'],[-6,'−6是「寄信」的效果，有七成的人沒讀，被稀釋了。'],[-1.8,'要除以0.3，不是乘。'],[-8.571,'分母要用讀信的30%，不是沒讀的70%。']],
 steps:['縮減式（寄信的效果）：−6度','第一階段：0.3−0＝0.3','讀信的效果：−6÷0.3＝−20度'],
 trap:'分不清兩個數字各回答什麼。要不要寄信，看−6；想辦法讓人願意讀信值不值得，看−20。'},
{id:'u8-7',lv:'挑戰',q:'處理真正的效果是5。工具的第一階段只有0.1，而且工具還會直接讓結果增加0.8（違反排除限制）。樣本很大時，IV會估出多少？',ans:13,tol:.01,unitLabel:'',
 miss:[[5.8,'直接影響0.8也會一起被除以0.1，放大成8。'],[5.08,'要除以0.1，不是乘。'],[8,'8是偏誤，還要加上真正的效果5。'],[1.3,'1.3是縮減式，還要除以第一階段0.1。']],
 steps:['縮減式：透過處理的0.1×5＝0.5，加上直接影響0.8，共1.3','IV：1.3÷0.1＝13','偏誤是0.8÷0.1＝8，比真正的效果還大','同樣的直接影響，第一階段如果是0.5，偏誤只有1.6'],
 trap:'覺得直接影響才0.8，應該不要緊。工具越弱，這種小瑕疵被放大得越厲害。'},
{id:'u8-8',lv:'挑戰',q:'只有一個工具時，第一階段的F值就是t值的平方。第一階段的係數是0.12，標準誤是0.04。F值是多少？',ans:9,tol:.02,unitLabel:'',
 miss:[[3,'3是t值，還要平方。'],[.0225,'要先用係數除以標準誤，再平方。'],[6,'平方是3×3，不是3×2。']],
 steps:['t值：0.12÷0.04＝3','F值：3²＝9','雖然t值3很顯著，F值卻不到10，屬於偏弱的工具'],
 trap:'看到第一階段「顯著」就放心。工具要夠強，標準比一般的顯著高得多，近年有研究指出F要到約104，常用的t檢定才可靠。'},
{id:'u8-9',lv:'挑戰',q:'研究用「抽籤發健身券」當工具，估出健身讓體能提高8分。市長想直接規定全體市民每週健身，並預期平均提高8分。最大的問題是什麼？',opts:['IV的結果一定有偏誤，不能拿來做政策','抽籤的人數不夠多，換成更大的樣本就能直接套用','8分是「有券才去」的人的效果，本來就會去和怎樣都不去的人可能很不同','健身券的成本沒有算進去，所以8分是高估'],ans:2,
 why:['條件都符合時，IV對遵從者的估計是可信的，問題在於推論到誰身上。','樣本變大只會讓8分估得更準，還是遵從者的8分。','','成本是另一個問題，不會改變對體能效果的估計。'],
 steps:['IV估的是LATE，也就是遵從者的平均效果','強制規定會影響所有人，包含「有券也不去」的人','這些人不想去，可能是身體狀況不適合，效果也許比較小','IV比較適合回答「再多發一些券，會怎樣」'],
 trap:'把LATE當成所有人的平均效果。先問：這個政策會改變的人，和工具推動的人是不是同一群？'}
],
init(root) {
 const $ = i => root.querySelector('#' + i), mn = (q, d = 1) => { const v = Math.abs(q) < .5 / 10 ** d ? 0 : q; return (v < 0 ? '−' : '') + Math.abs(v).toFixed(d); };
 const tx = (x, y, t, a = 'middle', c = '') => `<text x="${x}" y="${y}" text-anchor="${a}" class="${c}">${t}</text>`;
 const PI = [.05, .1, .2, .4, .6, .8], NN = [200, 500, 1000, 2000], TAU = 5, RP = 500, z = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(6.283185307 * Math.random());
 let R = null;
 /* 模型：遵從者π，其餘四成是都會去、六成是都不去；都會去的人原本體能高12分，雜訊標準差8分 */
 const sim = () => { const p = PI[+$('u8p').value], d = +$('u8d').value, n = NN[+$('u8n').value], al = (1 - p) * .4, iv = [], F = []; let nv = 0;
  for (let r = 0; r < RP; r++) { const y = [0, 0], D = [0, 0], c = [0, 0], g = [0, 0], m = [0, 0]; for (let i = 0; i < n; i++) { const Z = i & 1, u = Math.random(), a = u < al, w = a || (Z && u < al + p) ? 1 : 0, v = 50 + (a ? 12 : 0) + TAU * w + d * Z + 8 * z(); y[Z] += v; D[Z] += w; c[Z]++; g[w] += v; m[w]++; }
   const f = D[1] / c[1] - D[0] / c[0], q = (D[1] / c[1]) * (1 - D[1] / c[1]) / c[1] + (D[0] / c[0]) * (1 - D[0] / c[0]) / c[0]; iv.push(Math.abs(f) < 1e-9 ? 1e9 : (y[1] / c[1] - y[0] / c[0]) / f); F.push(f * f / q); nv += m[0] && m[1] ? g[1] / m[1] - g[0] / m[0] : 0; }
  iv.sort((a, b) => a - b); F.sort((a, b) => a - b); R = {iv, F: F[RP / 2], nv: nv / RP, p, d, n}; };
 const d1 = () => { const v = $('u8s1'), g = $('u8g'), W = v.clientWidth; if (!W || !R) return; const {iv, F, nv, p, d, n} = R; [['u8p', Math.round(p * 100) + '%'], ['u8d', d + '分'], ['u8n', n.toLocaleString('en-US') + '人']].forEach(([i, q]) => $(i).nextElementSibling.textContent = q);
  const xs = [38, W * .5, W - 38], bx = (x, y, w, t, c = '') => `<rect x="${x - w / 2}" y="${y - 16}" width="${w}" height="32" class="nd ${c}"/>` + tx(x, y + 5, t, 'middle', c ? 'on' : 'b'), ar = (x1, y1, x2, y2, w, c = 'ed') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${c}" stroke-width="${w}" marker-end="url(#u8m)"/>`;
  const ux = (xs[1] + xs[2]) / 2 + 4;
  g.innerHTML = `<defs><marker id="u8m" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="11" markerHeight="11" markerUnits="userSpaceOnUse" orient="auto"><path d="M0,0L8,4L0,8z" class="ah"/></marker></defs>` + ar(xs[0] + 32, 62, xs[1] - 36, 62, 1 + p * 5) + tx((xs[0] + xs[1]) / 2 - 2, 54, '①', 'middle', 'b') + ar(xs[1] + 36, 62, xs[2] - 32, 62, 2.5) + ar(ux - 16, 32, xs[1] + 22, 44, 1.5) + ar(ux + 16, 32, xs[2] - 14, 44, 1.5)
   + (d ? `<path d="M${xs[0]},80 V104 H${xs[2]} V81" fill="none" class="ed" stroke-width="${1 + d * 1.5}" marker-end="url(#u8m)"/>` + tx(W / 2, 98, '②', 'middle', 'b') : `<path d="M${xs[0]},80 V104 H${xs[2]} V80" fill="none" class="e0" stroke-width="1"/>` + tx(W / 2, 98, '②不該有', 'middle')) + bx(xs[0], 62, 62, '健身券', 'y') + bx(xs[1], 62, 70, '去健身') + bx(xs[2], 62, 62, '體能') + bx(ux, 17, 76, '愛運動');
  const lo = -20, hi = 40, X = q => 8 + (Math.max(lo, Math.min(hi, q)) - lo) / (hi - lo) * (W - 16), B = 40, w = (hi - lo) / B, h = Array(B).fill(0); let out = 0; iv.forEach(q => { if (q < lo || q > hi) { out++; return; } h[Math.min(B - 1, Math.floor((q - lo) / w))]++; }); const mx = Math.max(...h, 1);
  v.innerHTML = h.map((c, i) => `<rect x="${X(lo + i * w) + .5}" width="${(W - 16) / B - 1}" y="${172 - c / mx * 132}" height="${c / mx * 132}" class="hb"/>`).join('') + `<line x1="${X(nv)}" x2="${X(nv)}" y1="38" y2="172" class="zero"/><rect x="${X(TAU) - 2}" y="38" width="4" height="134" class="bar"/><line x1="0" x2="${W}" y1="172" y2="172" class="ax"/>` + tx(X(TAU) - 6, 30, '真正的效果', 'end', 'b') + tx(X(nv) - 2, 30, '直接比', 'start', 'b') + [-10, 0, 10, 20, 30].map(q => tx(X(q), 192, mn(q, 0))).join('');
  const md = (iv[RP / 2 - 1] + iv[RP / 2]) / 2, a = iv[Math.floor(RP * .05)], b = iv[Math.floor(RP * .95)], big = q => Math.abs(q) > 99 ? (q < 0 ? '低於−99' : '超過99') : mn(q);
  $('u8r1').innerHTML = `<p>IV估計的中位數<b class="big">${mn(md)}</b>分</p><p>九成的估計落在<b>${big(a)}</b>到<b>${big(b)}</b>${out ? `，有${out}次超出圖外` : ''}</p><p>第一階段F值約<b>${F < 10 ? F.toFixed(1) : F.toFixed(0)}</b>，${F < 10 ? '<mark>弱工具</mark>' : '不算弱'}${d ? `；大樣本會估到5＋${d}÷${p}＝<b>${mn(5 + d / p)}</b>` : ''}</p>`; };
 ['u8p', 'u8d', 'u8n'].forEach(i => $(i).addEventListener('input', () => { sim(); d1(); }));
 const d2 = () => { const v = $('u8s2'), W = v.clientWidth; if (!W) return; const c = +$('u8c').value, a = +$('u8a').value, e = +$('u8e').value, f = +$('u8f').value; [['u8c', c + '%'], ['u8a', a + '%'], ['u8e', e + '分'], ['u8f', f + '分']].forEach(([i, q]) => $(i).nextElementSibling.textContent = q);
  const S = Math.min(16, (W / 2 - 16) / 10), pn = (x0, Z) => Array.from({length: 100}, (_, i) => { const t = i < a ? 0 : i < a + c ? 1 : 2, on = !t || (t === 1 && Z); return `<rect x="${x0 + (i % 10) * S}" y="${30 + Math.floor(i / 10) * (S + 2)}" width="${S - 3}" height="${S - 3}" class="${t === 1 ? (on ? 'pc on1' : 'pc') : on ? 'pa' : 'pn'}"/>`; }).join('');
  const x2 = W / 2 + 8, by = 30 + 10 * (S + 2) + 16;
  v.innerHTML = tx(0, 16, `有券：${a + c}%去健身`, 'start', 'b') + tx(x2, 16, `沒券：${a}%去健身`, 'start', 'b') + pn(0, 1) + pn(x2, 0) + `<rect x="0" y="${by - 11}" width="12" height="12" class="pa"/>` + tx(18, by, '都會去', 'start') + `<rect x="${W * .27}" y="${by - 11}" width="12" height="12" class="pc on1"/>` + tx(W * .27 + 18, by, '有券才去', 'start') + `<rect x="${W * .6}" y="${by - 11}" width="12" height="12" class="pn"/>` + tx(W * .6 + 18, by, '都不會去', 'start');
  const rf = c / 100 * e;
  $('u8r2').innerHTML = `<p>第一階段：${a + c}%−${a}%＝<b>${(c / 100).toFixed(1)}</b></p><p>縮減式：${(c / 100).toFixed(1)}×${e}＝<b>${rf.toFixed(1)}</b>分</p><p>IV＝${rf.toFixed(1)}÷${(c / 100).toFixed(1)}＝<b class="big">${mn(rf / (c / 100))}</b>分</p>`; };
 ['u8c', 'u8a', 'u8e', 'u8f'].forEach(i => $(i).addEventListener('input', d2));
 sim(); const ro = new ResizeObserver(() => { d1(); d2(); }); ro.observe($('u8s1')); ro.observe($('u8s2'));
}
};
