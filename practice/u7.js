/* 第7單元：固定效果與DID。答案由 verify/u7.py 獨立驗算 */
(window.UNITS = window.UNITS || {})[7] = {
title: '固定效果與DID',
hero: `<h1>固定效果<br>與DID</h1>
<p>甲市補貼外送，訂單變多了。可是同一段時間，沒補貼的乙市訂單也在增加。補貼的功勞要怎麼算？<mark>先看乙市自己多了多少，再從甲市的增加裡扣掉</mark>，剩下的才算補貼的效果。</p>
<p>學完你會：算DID、看圖檢查平行趨勢、算出趨勢不平行時會錯多少，也會用「自己跟自己比」除掉不會變的差異。</p>`,
heroSim: `<h2 class="simh">拖動對照組，看DID錯多少</h2>
<svg id="u7s1" class="chart" style="height:270px;margin-top:8px" role="img" aria-label="甲市與乙市八個月的訂單走勢"></svg>
<label class="sl"><span>乙市每月自然成長</span><input type="range" id="u7c" min="-1" max="3" step="0.5" value="1"><output></output></label>
<label class="sl"><span>補貼真正的效果</span><input type="range" id="u7t" min="-4" max="10" step="1" value="6"><output></output></label>
<label class="sl"><span>乙市的起點</span><input type="range" id="u7l" min="10" max="45" step="5" value="25"><output></output></label>
<div class="seg"><button type="button" id="u7cf" aria-pressed="false">看見甲市沒補貼的樣子</button></div>
<div class="read" id="u7r1" aria-live="polite"></div>`,
body: `
<section><div class="wrap"><h2>先講直覺：借別人的變化來用</h2>
<p class="intro">上一單元說，缺的是「甲市如果沒補貼會怎樣」。DID的做法是借用乙市的變化：假設沒有補貼，甲市也會跟乙市增加一樣多。兩個城市的訂單本來差多少都沒關係，只要<b>步調一樣</b>就好。</p>
<h3>在上面的模擬器試試看</h3><ol>
<li>甲市每月自然成長固定是1千單。乙市也設成1，DID算出來剛好等於真正的效果。</li>
<li>拖動「乙市的起點」。整條線上下移動，DID完全不變。</li>
<li>把乙市的成長改成0。兩條線在補貼前就越離越遠，DID也跟著錯4千單。</li>
<li>按「看見甲市沒補貼的樣子」，虛線是真正的反事實，細線是DID猜的。兩條重疊，DID才對。</li></ol></div></section>

<section><div class="wrap two"><div><h2>算一次給你看</h2>
<p>兩個城市的平均訂單（千單）：</p>
<table><thead><tr><th></th><th>補貼前</th><th>補貼後</th><th>變化</th></tr></thead><tbody><tr><td>甲市（有補貼）</td><td>50</td><td>62</td><td>12</td></tr><tr><td>乙市（沒補貼）</td><td>40</td><td>47</td><td>7</td></tr></tbody></table>
<ol><li>只看甲市前後：62−50＝<b>12</b>，混進了大家都有的成長</li><li>只看補貼後的兩市：62−47＝<b>15</b>，混進了本來就有的差距</li><li>DID：12−7＝<b>5</b></li><li>換個順序也一樣：事後差15，事前差10，15−10＝<b>5</b></li><li>甲市的反事實：50＋7＝57，實際62，多了5</li></ol></div>
<div><h2>公式與迴歸</h2>
<div class="eq" data-tex="(\\text{甲後}-\\text{甲前})-(\\text{乙後}-\\text{乙前})">(甲後−甲前)−(乙後−乙前)</div>
<p class="sym">每一項都是那一格的<b>平均</b>。</p>
<p>論文通常用迴歸來跑，好處是能直接得到標準誤，也能加控制變數：</p>
<div class="eq" data-tex="\\hat y=b_0+b_1\\,\\text{甲}+b_2\\,\\text{後}+b_3\\,\\text{甲}\\times\\text{後}">ŷ＝b₀＋b₁甲＋b₂後＋b₃甲×後</div>
<table><thead><tr><th>係數</th><th>意思</th><th>這個例子</th></tr></thead><tbody><tr><td>b₀</td><td>乙市補貼前</td><td>40</td></tr><tr><td>b₁</td><td>兩市本來的差距</td><td>10</td></tr><tr><td>b₂</td><td>乙市的變化</td><td>7</td></tr><tr><td><b>b₃</b></td><td><b>DID效果</b></td><td><b>5</b></td></tr></tbody></table>
<p class="sym"><b>甲</b>和<b>後</b>都是0或1的變數。只有「甲市而且在補貼後」時，甲×後才是1。</p></div></div></section>

<section><div class="wrap"><h2>最重要的假設：平行趨勢</h2>
<p class="intro">如果沒有補貼，兩個城市的變化會一樣多。這句話講的是沒發生的事，所以<mark>沒辦法證明，只能找證據支持</mark>。DID估到的是甲市的效果，也就是上一單元的ATT。</p>
<div class="rows">
<div class="row"><h3>看補貼前的走勢</h3><p>補貼前好幾期，兩條線的距離差不多，比較讓人放心。</p><p>只有一期事前資料，就看不出步調一不一樣。</p></div>
<div class="row"><h3>做假的補貼日</h3><p>假裝補貼提早三個月開始，只用真正補貼前的資料再算一次DID。</p><p>結果應該接近0。如果不是，表示兩市本來就不同步。</p></div>
<div class="row"><h3>想想有沒有別的事</h3><p>補貼當月，甲市剛好開了大學城，DID會把兩件事算在一起。</p><p>這要靠你對當地的了解，資料不會自己說。</p></div>
<div class="row"><h3>注意尺度</h3><p>甲市100增加到110，乙市50增加到60，增加的數量一樣，成長率卻不一樣。</p><p>對原始數字平行，取對數之後通常就不平行，要先想好哪個比較合理。</p></div></div></div></section>

<section><div class="wrap"><h2>固定效果：自己跟自己比</h2>
<p class="intro">四個人各記錄了四天的咖啡杯數和專注分數（虛構資料）。每個字是一天。愛喝咖啡的人本來就比較容易累，混在一起看，咖啡好像有害。</p>
<div class="two sim"><div><div class="seg" id="u7k"><button type="button" data-k="0">混在一起看</button><button type="button" data-k="1">自己跟自己比</button></div>
<svg id="u7s2" class="chart" style="height:290px;margin-top:10px" role="img" aria-label="四個人的咖啡杯數與專注分數"></svg></div>
<div><label class="sl"><span>多喝1杯真正的效果</span><input type="range" id="u7b" min="-4" max="6" step="1" value="3"><output></output></label>
<label class="sl"><span>習慣多喝1杯的人，原本的專注差多少</span><input type="range" id="u7g" min="-12" max="12" step="2" value="-10"><output></output></label>
<div class="read" id="u7r2" aria-live="polite"></div></div></div>
<div class="two" style="margin-top:20px"><div>
<div class="eq" data-tex="y_{it}-\\bar y_i=\\beta\\,(x_{it}-\\bar x_i)+\\text{雜訊}">yᵢₜ−ȳᵢ＝β(xᵢₜ−x̄ᵢ)＋雜訊</div>
<p class="sym"><b>i</b>是哪個人，<b>t</b>是哪一天，<b>x̄ᵢ、ȳᵢ</b>是那個人自己的平均。減掉自己的平均之後，體質這類不會變的東西就全部抵銷，量不到也沒關係。</p></div>
<div><p>這就是第5單元的「控制」：等於替每個人放一個變數，把所有不會變的特質一次控制掉。</p>
<p><b>它除不掉會變的東西</b>。某天睡不好，專注變差又多喝了咖啡，這個偏誤還在。<b>它也估不出不會變的東西</b>，例如性別的影響，因為自己減自己是0。</p></div></div></div></section>

<section><div class="wrap two"><div><h2>DID就是兩種固定效果加起來</h2>
<p>資料有很多城市、很多月份時，給每個城市一個固定效果，再給每個月一個固定效果，剩下的係數就是DID：</p>
<div class="eq" data-tex="y_{it}=\\text{城市}_i+\\text{月份}_t+\\beta D_{it}+\\text{雜訊}">yᵢₜ＝城市ᵢ＋月份ₜ＋βDᵢₜ＋雜訊</div>
<p class="sym"><b>城市ᵢ</b>是城市固定效果，吸收兩市本來的差距，<b>月份ₜ</b>是月份固定效果，吸收大家一起的成長，<b>Dᵢₜ</b>在有補貼的城市和月份是1，其他是0。</p></div>
<div><h2>讀論文時多看兩件事</h2>
<p><b>標準誤有沒有依城市群聚</b>。同一個城市每個月的資料很像，當成獨立資料會把標準誤算得太小。城市太少時，群聚也不可靠。</p>
<p><b>大家是不是同時開始</b>。有的城市一月補貼，有的六月才補貼，上面這條公式會拿早補貼的城市當對照組，效果隨時間改變時就會算錯。看到這種資料，要確認作者用了專門處理交錯上路的新方法，計量頁第18章列了幾種。</p></div></div></section>

<section><div class="wrap"><h2>這個觀念會用在哪裡</h2><div class="rows">
<div class="row"><h3>IV（第8單元）</h3><p>DID靠對照組的步調，IV靠外來的推力。</p><p>找不到步調一致的對照組時，可以改找工具變數。</p></div>
<div class="row"><h3>RDD（第9單元）</h3><p>RDD比的是門檻兩側，看門檻處有沒有突然跳一下。</p><p>它的假設和平行趨勢不同，不要混用。</p></div>
<div class="row"><h3>賽局（第14單元）</h3><p>甲市補貼後，乙市的業者可能跟著降價搶客人。</p><p>對照組被影響，DID就不準了。</p></div></div></div></section>`,
qs: [
{id:'u7-1',lv:'基礎',q:'延長營業的分店，平均日營收從30千元變成42千元；沒延長的分店從28千元變成35千元。DID估計的效果是幾千元？',ans:5,tol:.01,unitLabel:'千元',
 miss:[[12,'12是延長營業分店自己的變化，還要扣掉大家都有的成長。'],[7,'7是對照組的變化，也有可能是你只比了事後的兩組。還差一步。'],[19,'兩個變化要相減，不是相加。'],[-5,'順序反了，要用延長營業的變化減對照組的變化。']],
 steps:['有延長的變化：42−30＝12','沒延長的變化：35−28＝7','DID：12−7＝5'],
 trap:'只比事後：42−35＝7。兩組本來就差2千元，這2千元不是延長營業造成的。'},
{id:'u7-2',lv:'基礎',q:'DID的「平行趨勢」假設，意思是什麼？',opts:['兩組在政策前的平均必須一樣','兩組在政策後的走勢必須一樣','如果沒有政策，兩組的變化會一樣多','兩組的人數必須一樣'],ans:2,
 why:['起點不同沒關係，相減時會抵銷。','政策後走勢不同，正是我們要抓的效果。','','人數影響標準誤，和這個假設無關。'],
 steps:['DID用對照組的變化，代替處理組「沒有政策時的變化」','所以要假設這兩個變化一樣多','它講的是沒發生的情況，只能用政策前的走勢當旁證'],
 trap:'把「步調一樣」記成「水準一樣」。兩條平行線可以離得很遠。'},
{id:'u7-3',lv:'基礎',q:'甲區實施宵禁，竊案每月平均80件，實施後降到70件。乙區沒有宵禁，同期從60件降到54件。照DID的邏輯，甲區如果沒有宵禁，實施後的竊案會是幾件？',ans:74,tol:.01,unitLabel:'件',
 miss:[[54,'54是乙區的水準。要借的是乙區的變化，不是它的水準。'],[80,'80假設什麼都不會變，但乙區同期也下降了6件。'],[86,'乙區是減少6件，要用減的。']],
 steps:['乙區的變化：54−60＝−6','甲區本來80件，跟著減少6件：80−6＝74','實際是70件，所以宵禁的效果估計是70−74＝−4件'],
 trap:'直接拿乙區的54件當反事實。兩區的規模本來就不同。'},
{id:'u7-4',lv:'應用',q:'迴歸結果：業績＝100＋20×處理組−5×事後＋12×處理組×事後。處理組在事後的平均業績是多少？',ans:127,tol:.01,unitLabel:'',
 miss:[[112,'處理組＝1、事後＝1，中間兩項也要加。'],[132,'漏了事後的−5。'],[115,'漏了交乘項12。處理組和事後都是1，相乘也是1。'],[107,'漏了處理組的20。']],
 steps:['處理組＝1、事後＝1，所以處理組×事後＝1','100＋20−5＋12＝127','其中12是DID效果','檢查：處理組從120變127，增加7；對照組從100變95，減少5；7−(−5)＝12'],
 trap:'以為12就是處理組的變化。處理組實際只增加7，但對照組同時減少5，所以效果是12。'},
{id:'u7-5',lv:'應用',q:'兩個人各兩天的資料（咖啡杯數，專注分數）。小安：(1, 10)、(3, 14)。小博：(5, 4)、(7, 8)。用固定效果（各自減掉自己的平均）算出的斜率是多少？',ans:2,tol:.01,unitLabel:'分／杯',
 miss:[[-.8,'這是四個點混在一起的斜率。要先各自減掉自己的平均。'],[4,'4是專注分數的變化，還要除以咖啡增加的2杯。'],[-2,'每個人自己多喝時，專注都是上升的，應該是正的。'],[.5,'分子分母放反了。']],
 steps:['小安的平均是(2, 12)，減掉後：(−1, −2)、(1, 2)','小博的平均是(6, 6)，減掉後：(−1, −2)、(1, 2)','分子：2＋2＋2＋2＝8；分母：1＋1＋1＋1＝4','斜率：8÷4＝2','四點混著算會得到−0.8，連方向都相反'],
 trap:'看到小博喝得多、分數又低，就說咖啡有害。那是兩個人的差別，不是咖啡的效果。'},
{id:'u7-6',lv:'應用',q:'研究「公司廣告支出對營收的影響」，迴歸放了公司固定效果和年度固定效果。下面哪一項仍然可能造成偏誤？',opts:['某公司中途換了厲害的執行長，廣告和營收一起增加','各公司創立的地點不同','某一年全體景氣特別好','各公司的產業性質不同，而且多年不變'],ans:0,
 why:['','地點不會變，公司固定效果已經處理了。','全體都碰到的事，年度固定效果已經處理了。','不會變的特質，公司固定效果已經處理了。'],
 steps:['公司固定效果：除掉各公司不會變的差異','年度固定效果：除掉每年大家一起碰到的事','剩下的漏洞：只發生在某些公司，而且會隨時間改變的事','換執行長正好符合，又同時影響廣告和營收'],
 trap:'以為放了固定效果就什麼都控制了。隨時間改變、每家又不一樣的因素，一個都除不掉。'},
{id:'u7-7',lv:'挑戰',q:'用前後相隔2年的資料，DID估出效果是9。檢查更早的資料發現，就算沒有政策，處理組每年也比對照組多成長1.5。如果這個差距會持續，政策真正的效果大約是多少？',ans:6,tol:.01,unitLabel:'',
 miss:[[7.5,'前後相隔2年，多出來的成長會累積兩次。'],[12,'處理組本來就成長較快，DID高估了，要用減的。'],[3,'3是偏誤，還要從9裡扣掉。']],
 steps:['每年多1.5，2年累積：1.5×2＝3','這3不是政策造成的，卻被DID算進去了','真正的效果：9−3＝6','這個修正也有假設：趨勢的差距會照舊持續'],
 trap:'看到事前趨勢不平行就只寫一句「可能有偏誤」。能估出大小，就算給讀者看。'},
{id:'u7-8',lv:'挑戰',q:'2×2的DID，四格（處理組前、處理組後、對照組前、對照組後）各有100位不同的人，標準差都是10。DID估計值是5，t值是多少？',ans:2.5,tol:.01,unitLabel:'',
 miss:[[5,'你只算了一格的標準誤1。四格都會跳，變異數要加四次。'],[3.536,'你只加了兩格。DID用到四個平均。'],[1.25,'四個變異數相加是4，開根號是2，不是4。'],[.5,'你用了標準差10，要先除以√100。']],
 steps:['每一格平均的變異數：10²÷100＝1','DID是四個平均加加減減，變異數全部相加：1＋1＋1＋1＝4','標準誤：√4＝2','t值：5÷2＝2.5，超過1.96，在5%水準下顯著'],
 trap:'沿用兩組平均差的標準誤√2≈1.41。DID多減了一次，雜訊也多了一倍。'},
{id:'u7-9',lv:'挑戰',q:'總公司挑出「上個月業績突然掉最多」的門市做輔導，其他門市當對照組。DID顯示輔導很有效。最該擔心什麼？',opts:['對照組的門市比較多，所以不能用DID','突然掉下去的業績，就算不輔導，下個月也常會自己彈回來','兩組門市的平均業績本來就不同','DID只能用在城市，不能用在門市'],ans:1,
 why:['兩組家數不同沒關係，只影響標準誤。','','水準不同沒關係，DID已經扣掉了。','只要有處理組、對照組和前後資料，就能算DID，重點是假設合不合理。'],
 steps:['上個月特別差，有一部分是運氣不好','運氣不會每個月都差，下個月自然會往平常的水準回升','對照組沒有這種回升，步調就不一樣，平行趨勢不成立','補救：多看幾個月的事前資料，或改用平常業績相近的門市比較'],
 trap:'只檢查「有沒有對照組」，沒問「為什麼是這些店被選中」。挑選的理由和事前表現有關時，要特別小心。'}
],
init(root) {
 const $ = i => root.querySelector('#' + i), mn = (q, d = 1) => { const v = Math.abs(q) < .5 / 10 ** d ? 0 : q; return (v < 0 ? '−' : '') + Math.abs(v).toFixed(d); };
 const tx = (x, y, t, a = 'middle', c = '') => `<text x="${x}" y="${y}" text-anchor="${a}" class="${c}">${t}</text>`;
 let cf = false, k = 0;
 /* 八個月，第4與第5個月之間開始補貼；前後各取四個月平均，相隔剛好4個月 */
 const d1 = () => { const v = $('u7s1'), W = v.clientWidth; if (!W) return; const gc = +$('u7c').value, t = +$('u7t').value, l = +$('u7l').value; [['u7c', mn(gc) + '千單'], ['u7t', mn(t, 0) + '千單'], ['u7l', l + '千單']].forEach(([i, q]) => $(i).nextElementSibling.textContent = q); $('u7cf').setAttribute('aria-pressed', cf);
  const M = [1, 2, 3, 4, 5, 6, 7, 8], a0 = M.map(m => 30 + (m - 1)), a = a0.map((q, i) => q + (i > 3 ? t : 0)), b = M.map(m => l + gc * (m - 1)), av = (z, s) => z.slice(s, s + 4).reduce((p, q) => p + q, 0) / 4;
  const ch = av(b, 4) - av(b, 0), did = av(a, 4) - av(a, 0) - ch, guess = [av(a, 0), av(a, 0) + ch];
  const X = m => 34 + (m - 1) / 7 * (W - 72), Y = q => 236 - q / 70 * 224, pl = (z, c, s = 0) => `<polyline points="${z.map((q, i) => X(i + 1 + s).toFixed(1) + ',' + Y(q).toFixed(1)).join(' ')}" class="${c}"/>`;
  const g4 = M.map(m => 31.5 + (m <= 4 ? m - 2.5 : ch / 4 * (m - 2.5)));
  v.innerHTML = [0, 20, 40, 60].map(q => `<line x1="34" x2="${W}" y1="${Y(q)}" y2="${Y(q)}" class="grid"/>` + tx(28, Y(q) + 4, q, 'end')).join('') + `<line x1="${X(4.5)}" x2="${X(4.5)}" y1="22" y2="236" class="zero"/>` + tx(X(4.5), 14, '補貼開始') + tx(0, 14, '千單', 'start')
   + (cf ? pl(a0.slice(3), 'pl dash', 3) + pl(g4.slice(3), 'pl thinl', 3) : '') + pl(b, 'pl') + b.map((q, i) => `<circle cx="${X(i + 1)}" cy="${Y(q)}" r="4" class="hol2"/>`).join('') + pl(a, 'pl o') + pl(a, 'pl y') + a.map((q, i) => `<circle cx="${X(i + 1)}" cy="${Y(q)}" r="4" class="dot"/>`).join('')
   + (() => { let ya = Y(a[7]) + 5, yb = Y(b[7]) + 5; if (Math.abs(ya - yb) < 16) { if (ya <= yb) yb = ya + 16; else ya = yb + 16; } return tx(W - 28, ya, '甲市', 'start', 'b') + tx(W - 28, yb, '乙市', 'start', 'b'); })() + M.map(m => tx(X(m), 256, m)).join('') + tx(X(8) + 8, 269, '月', 'start');
  const er = did - t;
  $('u7r1').innerHTML = `<p>DID估計<b class="big">${mn(did)}</b>千單</p><p>${Math.abs(er) < .05 ? `<mark>和真正的效果${mn(t, 0)}一樣</mark>` : `真正的效果是${mn(t, 0)}，錯了<b>${mn(er)}</b>＝(1−${gc < 0 ? '(' + mn(gc) + ')' : mn(gc)})×4個月`}</p><p>只看甲市前後：${mn(av(a, 4) - av(a, 0))}</p><p>只比補貼後的兩市：${mn(av(a, 4) - av(b, 4))}</p>`; };
 ['u7c', 'u7t', 'u7l'].forEach(i => $(i).addEventListener('input', d1)); $('u7cf').addEventListener('click', () => { cf = !cf; d1(); });
 /* 個人平均1.5到4.5杯，每人四天；殘差與天數變化正交，組內斜率剛好等於設定值 */
 const nm = ['甲', '乙', '丙', '丁'], bar = [1.5, 2.5, 3.5, 4.5], dd = [-.75, -.25, .25, .75], sp = [1.25, .8, 1.05, .6], rs = [[3.4, -3.4, -3.4, 3.4], [-3.7, 4.5, 2.2, -3], [1.4, -2.4, .6, .4], [-1.3, 1.7, .5, -.9]].map(q => { const m = q.reduce((a, b) => a + b) / 4, s = q.reduce((a, b, i) => a + b * dd[i], 0) / 1.25; return q.map((e, i) => e - m - s * dd[i]); });
 const d2 = () => { const v = $('u7s2'), W = v.clientWidth; if (!W) return; const b = +$('u7b').value, g = +$('u7g').value; $('u7b').nextElementSibling.textContent = mn(b, 0) + '分'; $('u7g').nextElementSibling.textContent = mn(g, 0) + '分'; root.querySelectorAll('#u7k button').forEach(q => q.setAttribute('aria-pressed', +q.dataset.k === k));
  const P = []; bar.forEach((x, i) => dd.forEach((e, j) => { const d = e * sp[i]; P.push([i, k ? d : x + d, (k ? b * d : 60 + g * (x - 3) + b * (x + d - 3)) + rs[i][j]]); }));
  const n = P.length, mx = P.reduce((s, p) => s + p[1], 0) / n, my = P.reduce((s, p) => s + p[2], 0) / n, sl = P.reduce((s, p) => s + (p[1] - mx) * (p[2] - my), 0) / P.reduce((s, p) => s + (p[1] - mx) ** 2, 0);
  const X = k ? q => W / 2 + 14 + q / 1 * (W / 2 - 34) : q => 34 + q / 6 * (W - 44), Y = k ? q => 132 - q / 12 * 118 : q => 250 - (q - 20) / 80 * 236, L = k ? [-.9, .9] : [.4, 5.6];
  const ln = c => `<line x1="${X(L[0])}" x2="${X(L[1])}" y1="${Y(my + sl * (L[0] - mx))}" y2="${Y(my + sl * (L[1] - mx))}" class="${c}"/>`;
  v.innerHTML = (k ? [-10, -5, 0, 5, 10] : [20, 40, 60, 80, 100]).map(q => `<line x1="34" x2="${W}" y1="${Y(q)}" y2="${Y(q)}" class="grid"/>` + tx(29, Y(q) + 4, mn(q, 0), 'end')).join('') + ln('l1') + ln('l2') + P.map(p => tx(X(p[1]), Y(p[2]) + 5, nm[p[0]], 'middle', 'who')).join('') + (k ? [-.75, 0, .75] : [0, 1, 2, 3, 4, 5]).map(q => tx(X(q), 268, k ? mn(q, 2).replace('0.00', '0') : q)).join('') + tx(W - 4, 285, k ? '杯數（減掉自己的平均）' : '咖啡杯數', 'end');
  $('u7r2').innerHTML = `<p>斜率是<b class="big">${mn(sl)}</b></p><p>${k ? '<mark>減掉自己的平均後，剩下的就是咖啡真正的效果。</mark>' : `真正的效果是${mn(b, 0)}${Math.abs(sl - b) < .05 ? '。體質和習慣無關時，混在一起看也不會偏。' : `，偏了${mn(sl - b)}。這是體質混進來的遺漏變數偏誤。`}`}</p>`; };
 ['u7b', 'u7g'].forEach(i => $(i).addEventListener('input', d2)); $('u7k').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { k = +b.dataset.k; d2(); } });
 const ro = new ResizeObserver(() => { d1(); d2(); }); ro.observe($('u7s1')); ro.observe($('u7s2'));
}
};
