/* 第5單元：多元迴歸與遺漏變數偏誤。答案由 verify/u5.py 獨立驗算 */
(window.UNITS = window.UNITS || {})[5] = {
title: '多元迴歸與遺漏變數偏誤',
hero: `<h1>多元迴歸與<br>遺漏變數偏誤</h1>
<p>冰淇淋賣得越多的日子，溺水的人也越多。禁賣冰淇淋救不了人，因為天氣熱才是兩件事共同的原因。<mark>漏掉氣溫，冰淇淋就會替氣溫背鍋</mark>，這叫遺漏變數偏誤。</p>
<p>學完你會：說清楚「控制」是什麼意思、算出偏誤有多大、判斷偏高還是偏低，也知道哪些變數不該控制。</p>`,
heroSim: `<h2 class="simh">漏掉氣溫，斜率會偏多少？</h2>
<svg id="u5g" class="chart" style="height:128px;margin-top:8px" role="img" aria-label="氣溫同時影響冰淇淋銷量與溺水人數的因果圖"></svg>
<div class="seg" id="u5k"><button type="button" data-k="0">漏掉氣溫</button><button type="button" data-k="1">控制氣溫</button></div>
<svg id="u5s1" class="chart" style="height:220px" role="img" aria-label="冰淇淋銷量與溺水人數的散佈圖"></svg>
<label class="sl"><span>① 氣溫→冰淇淋</span><input type="range" id="u5a" min="-2" max="2" step="0.5" value="1"><output></output></label>
<label class="sl"><span>② 氣溫→溺水</span><input type="range" id="u5c" min="-2" max="2" step="0.5" value="1.5"><output></output></label>
<label class="sl"><span>③ 冰淇淋→溺水（真正的效果）</span><input type="range" id="u5b" min="-1" max="1" step="0.5" value="0"><output></output></label>
<div class="read" id="u5r1" aria-live="polite"></div>`,
body: `
<section><div class="wrap"><h2>先講直覺：要拿同樣熱的日子來比</h2>
<p class="intro">冰淇淋賣得多的日子，多半是大熱天；賣得少的，多半是涼天。直接比這兩種日子，比到的是熱天和涼天。想知道冰淇淋本身有沒有影響，就要在氣溫相同的日子裡，比較賣得多和賣得少。</p>
<h3>在上面的模擬器試試看</h3><ol>
<li>③是0，冰淇淋其實沒影響，漏掉氣溫時斜率卻是正的。切到「控制氣溫」，斜率就回到0。</li>
<li>把①調到0。氣溫不影響冰淇淋，就算漏掉它，斜率也不會偏。</li>
<li>再把①調回1，②調到0。氣溫不影響溺水，漏掉也沒關係。<b>兩條路都通，才會有偏誤</b>。</li>
<li>①和②一正一負，偏誤就變成負的，真正的效果會被壓低。</li></ol></div></section>

<section><div class="wrap two"><div><h2>算一次給你看</h2>
<p>20天的紀錄，每格是平均溺水人數，括號是天數：</p>
<table><thead><tr><th></th><th>熱天</th><th>涼天</th><th>合計平均</th></tr></thead><tbody><tr><td>冰淇淋賣得多</td><td>6（8天）</td><td>1（2天）</td><td>5</td></tr><tr><td>冰淇淋賣得少</td><td>6（2天）</td><td>1（8天）</td><td>2</td></tr></tbody></table>
<ol><li>不管天氣，直接比：5−2＝<b>3</b>，看起來冰淇淋很危險</li><li>只比熱天：6−6＝<b>0</b></li><li>只比涼天：1−1＝<b>0</b></li><li>所以3個人的差距，全部來自「賣得多的日子，熱天比較多」</li></ol></div>
<div><h2>多元迴歸在做什麼</h2>
<div class="eq" data-tex="\\hat y=b_0+b_1x+b_2z">ŷ＝b₀＋b₁x＋b₂z</div>
<p class="sym"><b>b₁</b>是「Z相同的人之中，X多1單位，Y平均差多少」。<b>b₂</b>是「X相同的人之中，Z多1單位，Y平均差多少」。</p>
<p>氣溫只有熱和涼，可以分兩組比。氣溫是連續的數字，或一次要管好幾個變數，沒辦法一格一格比，就交給多元迴歸。</p>
<p>它的做法等於兩步：先把X和Y裡「氣溫能解釋的部分」拿掉，再用剩下的部分畫線。模擬器切到「控制氣溫」時，畫的就是剩下的部分。</p></div></div></section>

<section><div class="wrap two"><div><h2>偏誤有多大</h2>
<div class="eq" data-tex="b_{\\text{漏}}=\\beta_1+\\beta_2\\times\\gamma">b漏＝β₁＋β₂×γ</div>
<p class="sym"><b>b漏</b>是漏掉Z時得到的斜率，<b>β₁</b>是X真正的效果，<b>β₂</b>是Z對Y的效果，<b>γ</b>是X多1單位時，Z平均差多少（拿Z當Y、X當X，跑一條簡單迴歸的斜率）。</p>
<p>用剛才的表驗算：β₁＝0；熱天比涼天多5人溺水，所以β₂＝5；賣得多的日子有80%是熱天，賣得少的有20%，所以γ＝0.6。偏誤＝5×0.6＝<b>3</b>，和直接比的結果一樣。</p>
<div class="note"><b>常見錯誤</b>以為多收資料就會好。偏誤的公式裡沒有n，樣本再大也不會消失。</div></div>
<div><h2>量不到Z，也能猜方向</h2>
<p>很多時候Z沒有資料，例如能力、個性。這時想清楚兩件事的正負號，就知道結果是高估還是低估：</p>
<table><thead><tr><th></th><th>Z和X同方向</th><th>Z和X反方向</th></tr></thead><tbody><tr><td>Z讓Y變大</td><td>偏高</td><td>偏低</td></tr><tr><td>Z讓Y變小</td><td>偏低</td><td>偏高</td></tr></tbody></table>
<p>例如研究「學歷對薪水」時漏掉能力。能力強的人通常學歷較高，薪水也較高，兩個都是正的，所以學歷的效果可能被高估。</p>
<p>這裡的「偏低」是指數字往負的方向移。真正的效果是負的時候，往負的方向移會讓效果看起來更強。</p></div></div></section>

<section><div class="wrap"><h2>不是控制越多越好</h2>
<p class="intro">該不該控制，要看這個變數站在因果圖的哪個位置。選一種情況，比較控制前後的結果（模擬資料，黃色是真正的效果）。</p>
<div class="seg" id="u5m"><button type="button" data-k="0">共同原因</button><button type="button" data-k="1">中間步驟</button><button type="button" data-k="2">共同結果</button></div>
<div class="two sim" style="margin-top:14px"><div><svg id="u5s2" class="chart" style="height:170px" role="img" aria-label="因果圖"></svg></div><div><svg id="u5s3" class="chart" style="height:170px" role="img" aria-label="真正效果、不控制、控制三者的比較"></svg></div></div>
<div class="read" id="u5r2" aria-live="polite"></div>
<div class="rows" style="margin-top:14px">
<div class="row"><h3>共同原因：要控制</h3><p>它同時影響X和Y，不控制就會混進斜率裡。</p><p>判斷方法：它在X之前就發生了，而且也會影響Y。</p></div>
<div class="row"><h3>中間步驟：不要控制</h3><p>X先改變它，它再改變Y。控制它，等於把X的一部分功勞拿掉。</p><p>只有想知道「扣掉這條路，還剩多少效果」時才控制。</p></div>
<div class="row"><h3>共同結果：不要控制</h3><p>X和Y都會影響它。控制它，會讓兩個本來無關的變數看起來有關。</p><p>只挑某種結果的人來分析，效果一樣，例如只看被錄取的人。</p></div></div></div></section>

<section><div class="wrap"><h2>這個觀念會用在哪裡</h2><div class="rows">
<div class="row"><h3>隨機分派（第6單元）</h3><p>抽籤決定誰得到X，X就和所有Z無關，γ＝0，偏誤跟著消失。</p><p>連量不到的Z也一起解決了。</p></div>
<div class="row"><h3>固定效果（第7單元）</h3><p>同一個人自己跟自己比，不會變的特質全部抵銷。</p><p>等於控制了一大群說不出名字的Z。</p></div>
<div class="row"><h3>讀論文</h3><p>表格常從左到右一欄一欄加控制變數。</p><p>主要的斜率加了控制後大幅變動，就要擔心還有沒控制到的變數。</p></div></div></div></section>`,
qs: [
{id:'u5-1',lv:'基礎',q:'迴歸結果：月薪（千元）＝20＋2×年資＋8×碩士（碩士＝1，其他＝0）。兩個人都是碩士，年資相差3年，預測月薪相差多少千元？',ans:6,tol:.01,unitLabel:'千元',
 miss:[[14,'兩人都是碩士，8會互相抵銷，不用加。'],[26,'截距兩人都有，也會抵銷。題目問的是差距。'],[2,'2是差1年的差距，這裡差3年。']],
 steps:['兩人的截距都是20，抵銷','兩人都是碩士，都加8，抵銷','只剩年資的差別：2×3＝6'],
 trap:'把每個係數都加進來。多元迴歸的係數，就是在「其他變數相同」時比較。'},
{id:'u5-2',lv:'基礎',q:'X真正的效果是2，漏掉的Z對Y的效果是3，X多1單位時Z平均多0.4。漏掉Z跑迴歸，X的斜率會是多少？',ans:3.2,tol:.01,unitLabel:'',
 miss:[[1.2,'1.2是偏誤，還要加上真正的效果2。'],[5,'Z的效果要先乘上0.4，不能直接加3。'],[2.4,'你加的是0.4，還要先乘上Z的效果3。'],[.8,'兩個都是正的，偏誤是正的，要用加的。']],
 steps:['偏誤＝β₂×γ＝3×0.4＝1.2','看到的斜率＝真正的效果＋偏誤＝2＋1.2＝3.2','比真正的2高，所以是高估'],
 trap:'直接把Z的效果加上去。X多1單位時，Z只多0.4，所以只會混進0.4份。'},
{id:'u5-3',lv:'基礎',q:'迴歸「成績＝40＋3×讀書時數＋5×補習」裡的3，最合適的解讀是哪一個？',opts:['讀書時數可以解釋成績的3%','不管有沒有補習，每個人多讀1小時都剛好進步3分','補習情況相同的學生，讀書時數多1小時，成績平均高3分','讀書時數比補習不重要，因為3小於5'],ans:2,
 why:['那是R²在講的事，和係數無關。','係數講的是平均差距，不是每個人都一樣；「進步」也是因果說法，還需要其他條件。','','兩者的單位不同，一個是1小時，一個是有或沒有，數字不能直接比大小。'],
 steps:['先看「其他變數」是什麼：這裡是補習','再說「在其他變數相同的情況下」','最後說X多1單位，Y平均差多少'],
 trap:'漏講「補習情況相同」。少了這句，就分不出它和簡單迴歸的斜率有什麼不同。'},
{id:'u5-4',lv:'應用',q:'只放X時，斜率是0.9。加入Z之後，X的斜率變成0.3。拿Z當Y、X當X跑簡單迴歸，斜率是0.2。加入Z的那條迴歸裡，Z的係數是多少？',ans:3,tol:.01,unitLabel:'',
 miss:[[.6,'0.6是偏誤，等於Z的係數乘上0.2，還要除以0.2。'],[.12,'方向反了，要用除的：0.6÷0.2。'],[4.5,'要先扣掉X自己的0.3，再除以0.2。']],
 steps:['公式：0.9＝0.3＋β₂×0.2','偏誤：0.9−0.3＝0.6','β₂＝0.6÷0.2＝3'],
 trap:'忘記先扣掉0.3。只有「多出來的部分」是Z造成的。'},
{id:'u5-5',lv:'應用',q:'平均成績：高收入家庭有補習82、沒補習80；低收入家庭有補習62、沒補習60。補習的學生有70%來自高收入家庭，沒補習的只有20%。直接比較兩組平均，差距裡有幾分來自家庭收入的組成？',ans:10,tol:.01,unitLabel:'分',
 miss:[[12,'12分是全部的差距，還要扣掉同樣收入下補習多的2分。'],[2,'2分是同樣收入下的差距，題目問的是收入組成造成的部分。'],[20,'20分是高、低收入的差距，還要乘上兩組占比的差0.5。']],
 steps:['有補習：0.7×82＋0.3×62＝57.4＋18.6＝76','沒補習：0.2×80＋0.8×60＝16＋48＝64','直接比：76−64＝12分','同樣收入下比：82−80＝2分，62−60＝2分','來自收入組成：12−2＝10分。用公式驗算：20×(0.7−0.2)＝10'],
 trap:'看到12分就說補習很有效。同樣收入的學生比，只差2分。'},
{id:'u5-6',lv:'應用',q:'研究「警力增加能不能減少犯罪」。治安差的地區，犯罪較多，政府也會多派警力。漏掉「治安原本就差」，估計出的斜率會怎麼偏？（真正的效果是負的）',opts:['往負的方向偏，警力的效果被誇大','不會偏，因為警力是政府決定的','只會讓標準誤變大，斜率不會偏','往正的方向偏，警力看起來沒什麼用，甚至讓犯罪變多'],ans:3,
 why:['兩個關係都是正的，正乘正是正的，偏誤會往正的方向。','政府正是看治安來派警力，所以警力和治安有關，偏誤就來了。','標準誤管的是運氣。漏掉共同原因，斜率本身就會偏。',''],
 steps:['Z對Y：治安差→犯罪多，是正的','Z和X：治安差→警力多，是正的','偏誤＝正×正＝正','真正的效果是負的，加上正的偏誤，就會接近0，甚至變成正的'],
 trap:'把「正的偏誤」當成「效果變強」。真正的效果是負的時候，正的偏誤反而讓效果看起來變弱。'},
{id:'u5-7',lv:'挑戰',q:'漏掉Z時，X的斜率是5。過去的研究指出，Z對Y的效果約是−4，X多1單位時Z平均多0.5。X真正的效果大約是多少？',ans:7,tol:.01,unitLabel:'',
 miss:[[3,'偏誤是−2，要減掉它：5−(−2)。'],[-2,'−2是偏誤，還要用它把真正的效果算回來。'],[9,'Z的效果要先乘上0.5。'],[13,'−4要乘上0.5，不是除以0.5。']],
 steps:['偏誤：−4×0.5＝−2','看到的＝真正的＋偏誤：5＝β₁＋(−2)','β₁＝5＋2＝7','偏誤是負的，所以原本是低估'],
 trap:'減負數時弄錯正負號。算完回頭檢查：偏誤是負的，真正的效果應該比看到的5還大。'},
{id:'u5-8',lv:'挑戰',q:'想知道在職訓練對薪水的「總效果」。訓練讓一些人升上主管，主管的薪水較高。跑迴歸時，該不該控制「訓練後是不是主管」？',opts:['不該，升主管是訓練產生效果的其中一條路','該，因為主管和薪水有關','該，控制越多變數，結果越可信','都可以，不影響訓練的係數'],ans:0,
 why:['','和Y有關還不夠，要看它是不是在X之前就發生。升主管是訓練之後的結果。','控制中間步驟，反而會把訓練的一部分功勞拿掉。','會影響。控制之後，只剩下「沒有透過升職」的那部分效果。'],
 steps:['先排時間順序：訓練→升主管→薪水','升主管在訓練之後，是中間步驟','控制它，等於只比較職位相同的人，升職帶來的加薪就不見了','該控制的是訓練之前的特質，例如原本的年資、學歷'],
 trap:'看到變數和Y有關就放進去。先問一句：「它有沒有可能是X造成的？」'},
{id:'u5-9',lv:'挑戰',q:'X真正的效果是0.5，但漏掉Z，讓斜率集中在0.8附近。樣本400人時，標準誤是0.1。樣本增加到40,000人，剛好估到0.8，斜率的95%信賴區間下限是多少？（用1.96，取到小數第2位）',ans:.7804,tol:.006,unitLabel:'',
 miss:[[.604,'標準誤要更新。人數變100倍，標準誤除以10，變成0.01。'],[.48,'區間的中心是估計出來的0.8，不是真正的0.5。資料不會告訴你0.5。'],[.7,'人數變100倍，標準誤除以√100＝10；另外還要乘1.96。']],
 steps:['人數變成100倍，標準誤除以√100＝10：0.1÷10＝0.01','往外走的距離：1.96×0.01＝0.0196','下限：0.8−0.0196≈0.78，區間約0.78到0.82','真正的0.5遠在區間外面'],
 trap:'看到區間很窄就放心。區間只反映抽樣的運氣，漏掉變數造成的偏誤完全沒算進去。'}
],
init(root) {
 const $ = i => root.querySelector('#' + i), mn = (q, d = 2) => { const v = Math.abs(q) < .5 / 10 ** d ? 0 : q; return (v < 0 ? '−' : '') + Math.abs(v).toFixed(d); };
 const tx = (x, y, t, a = 'middle', c = '') => `<text x="${x}" y="${y}" text-anchor="${a}" class="${c}">${t}</text>`, defs = id => `<defs><marker id="${id}" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="11" markerHeight="11" markerUnits="userSpaceOnUse" orient="auto"><path d="M0,0L8,4L0,8z" class="ah"/></marker></defs>`;
 const bx = (cx, cy, w, t, c = '') => `<rect x="${cx - w / 2}" y="${cy - 16}" width="${w}" height="32" class="nd ${c}"/>` + tx(cx, cy + 5, t, 'middle', c ? 'on' : 'b');
 /* 三組互相垂直、平均0、變異數1的雜訊，讓樣本斜率剛好等於公式 */
 const rnd = (s => () => (s = s * 16807 % 2147483647) / 2147483647)(501), N = 160, dot = (a, b) => a.reduce((s, q, i) => s + q * b[i], 0) / N;
 const B = []; while (B.length < 3) { let v = Array.from({length: N}, () => Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(6.283185 * rnd())); const m = v.reduce((a, b) => a + b) / N; v = v.map(q => q - m); B.forEach(u => { const d = dot(u, v); v = v.map((q, i) => q - d * u[i]); }); const s = Math.sqrt(dot(v, v)); B.push(v.map(q => q / s)); }
 let k = 0, m = 0;
 const d1 = () => { const v = $('u5s1'), g = $('u5g'), W = v.clientWidth; if (!W) return; const a = +$('u5a').value, c = +$('u5c').value, b = +$('u5b').value;
  [['u5a', a], ['u5c', c], ['u5b', b]].forEach(([i, q]) => $(i).nextElementSibling.textContent = mn(q, 1)); root.querySelectorAll('#u5k button').forEach(q => q.setAttribute('aria-pressed', +q.dataset.k === k));
  const l = 62, r = W - 62, ar = (x1, y1, x2, y2, s, t, lx, ly, an) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${s ? 'ed' : 'e0'}" stroke-width="${s ? 1 + Math.abs(s) * 2 : 1}" ${s ? 'marker-end="url(#u5m1)"' : ''}/>` + tx(lx, ly, t, an, 'b');
  g.innerHTML = defs('u5m1') + ar(W / 2 - 34, 36, l + 22, 86, a, '①' + mn(a, 1), (W / 2 + l) / 2 - 12, 54, 'end') + ar(W / 2 + 34, 36, r - 22, 86, c, '②' + mn(c, 1), (W / 2 + r) / 2 + 12, 54, 'start') + ar(l + 44, 104, r - 44, 104, b, '③' + mn(b, 1), W / 2, 96, 'middle') + bx(W / 2, 20, 76, '氣溫', k ? 'y' : '') + bx(l, 104, 84, '冰淇淋') + bx(r, 104, 84, '溺水');
  const [z, e, u] = B, gm = a / (a * a + 1), xs = z.map((q, i) => k ? e[i] : a * q + e[i]), ys = z.map((q, i) => k ? b * e[i] + u[i] * .8 : c * q + b * (a * q + e[i]) + u[i] * .8), sl = k ? b : b + c * gm;
  const X = q => W / 2 + q / 6 * (W / 2 - 10), Y = q => 98 - q / 7 * 92, cl = q => Math.max(-7, Math.min(7, q)), M = Math.max(...xs.map(Math.abs)), E = Math.min(M, sl ? 6.8 / Math.abs(sl) : 9);
  const ln = q => `<line x1="${X(-E)}" y1="${Y(-E * sl)}" x2="${X(E)}" y2="${Y(E * sl)}" class="${q}"/>`;
  v.innerHTML = `<line x1="4" x2="${W - 4}" y1="98" y2="98" class="grid"/><line x1="${W / 2}" x2="${W / 2}" y1="4" y2="194" class="grid"/>` + xs.map((q, i) => `<circle cx="${X(Math.max(-6, Math.min(6, q)))}" cy="${Y(cl(ys[i]))}" r="3" class="dot" opacity=".6"/>`).join('') + ln('l1') + ln('l2') + tx(W - 6, 212, k ? '冰淇淋（扣掉氣溫的部分）→' : '冰淇淋銷量→', 'end') + tx(6, 14, k ? '溺水（扣掉氣溫的部分）' : '溺水人數', 'start');
  $('u5r1').innerHTML = `<p>${k ? '控制' : '漏掉'}氣溫，斜率是<b class="big">${mn(sl)}</b></p><p>真正的效果是${mn(b, 1)}</p><p>${k ? '<mark>控制之後，斜率就是真正的效果。</mark>' : `偏誤＝②×γ＝${mn(c, 1)}×${mn(gm)}＝<b>${mn(c * gm)}</b>${!a || !c ? '，有一條路不通，所以沒有偏誤' : c * gm > 0 ? '，偏高' : '，偏低'}`}</p>`; };
 ['u5a', 'u5c', 'u5b'].forEach(i => $(i).addEventListener('input', d1)); $('u5k').addEventListener('click', e => { const q = e.target.closest('button'); if (q) { k = +q.dataset.k; d1(); } });
 /* 三種位置的母體斜率：由變異數矩陣推得，verify/u5.py以模擬核對 */
 const C = [{n: ['家庭收入', '補習', '成績'], e: [[0, 1], [0, 2], [1, 2]], v: [1, 1.6, 1], t: '不控制家庭收入，補習的效果被高估成1.6；控制之後回到真正的1。'},
  {n: ['睡眠品質', '運動', '精神'], e: [[1, 0], [0, 2], [1, 2]], v: [1, 1, .4], t: '運動的總效果是1，其中0.6是透過睡得更好。控制睡眠品質，只剩下0.4，低估了運動。'},
  {n: ['錄取', '能力', '人脈'], e: [[1, 0], [2, 0]], v: [0, 0, -.5], t: '能力和人脈本來無關。只看同樣錄取結果的人，能力較弱的人往往人脈較好，就出現−0.5的假關係。'}];
 const d2 = () => { const v = $('u5s2'), w = $('u5s3'), W = v.clientWidth, V = w.clientWidth; if (!W) return; const q = C[m]; root.querySelectorAll('#u5m button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.k === m));
  const p = [[W / 2, 24], [64, 136], [W - 64, 136]], arr = ([a, b]) => { const [x1, y1] = p[a], [x2, y2] = p[b]; if (y1 === y2) return `<line x1="${x1 + 50}" y1="${y1}" x2="${x2 - 50}" y2="${y2}" class="ed" stroke-width="2.5" marker-end="url(#u5m2)"/>`; const s = y2 > y1 ? 1 : -1, f = 20 / Math.abs(y2 - y1); return `<line x1="${x1 + (x2 - x1) * f}" y1="${y1 + s * 20}" x2="${x2 - (x2 - x1) * f}" y2="${y2 - s * 20}" class="ed" stroke-width="2.5" marker-end="url(#u5m2)"/>`; };
  v.innerHTML = defs('u5m2') + q.e.map(arr).join('') + q.n.map((t, i) => bx(p[i][0], p[i][1], 96, t, i ? '' : 'y')).join('') + (m === 2 ? tx(W / 2, 162, '兩者本來無關') : '');
  const x0 = 72, S = (V - x0 - 44) / 2.55, X = z => x0 + 44 + (z + .5) * S * .95, L = ['真正的效果', '不控制', '控制'];
  w.innerHTML = q.v.map((z, i) => { const y = 14 + i * 50, a = X(Math.min(0, z)), b = X(Math.max(0, z)); return tx(0, y + 21, L[i], 'start', 'b') + `<rect x="${a}" y="${y}" width="${Math.max(b - a, 2)}" height="32" class="${i ? 'hb' : 'bar'}"/>` + tx(z < 0 ? a - 6 : b + 6, y + 21, mn(z, 1), z < 0 ? 'end' : 'start', 'b'); }).join('') + `<line x1="${X(0)}" x2="${X(0)}" y1="4" y2="160" class="ax"/>`;
  $('u5r2').innerHTML = `<p>${q.t}</p>`; };
 $('u5m').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { m = +b.dataset.k; d2(); } });
 const ro = new ResizeObserver(() => { d1(); d2(); }); ro.observe($('u5s1')); ro.observe($('u5s2')); ro.observe($('u5s3'));
}
};
