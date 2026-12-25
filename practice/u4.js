/* 第4單元：簡單迴歸。答案由 verify/u4.py 獨立驗算 */
(window.UNITS = window.UNITS || {})[4] = {
title: '簡單迴歸',
hero: `<h1>簡單迴歸</h1>
<p>讀書時間多的人，成績通常比較高。多讀1小時，平均差幾分？把每個人畫成一個點，再畫一條線穿過去，線的斜率就是答案。<mark>迴歸做的事，就是找出讓誤差平方總和最小的那條線</mark>。</p>
<p>學完你會：手算斜率與截距、說清楚斜率的意思、讀R²，也會檢定斜率。</p>`,
heroSim: `<h2 class="simh">你能畫出最好的線嗎？</h2>
<p>先用滑桿調整自己的線，再按「最佳線」比較。圓點可以直接拖動。</p>
<svg id="u4s1" class="chart" style="height:280px" role="group" aria-label="讀書時數與成績，圓點可拖動"></svg>
<div class="seg" id="u4k"><button type="button" data-k="0">我的線</button><button type="button" data-k="1">最佳線</button><button type="button" id="u4rs">還原圓點</button></div>
<label class="sl"><span>我的起點（截距）</span><input type="range" id="u4a" min="0" max="80" step="1" value="60"><output></output></label>
<label class="sl"><span>我的斜率</span><input type="range" id="u4b" min="-5" max="12" step="0.5" value="0"><output></output></label>
<div class="read" id="u4r1" aria-live="polite"></div>`,
body: `
<section><div class="wrap"><h2>先講直覺：線離每個點都別太遠</h2>
<p class="intro">每個點到線的垂直距離叫<b>殘差</b>，是這條線猜錯的部分。第1單元學過，猜錯要平方來罰，平均是最不吃虧的猜測。迴歸用的是同一套標準，只是現在猜測可以隨X改變。</p>
<h3>在上面的模擬器試試看</h3><ol>
<li>用滑桿把「殘差平方和」壓到最低，再按「最佳線」，看你差多少。</li>
<li>斜率固定在0，線是平的，等於不管讀書時間，每個人都猜同一個數字。這時最好的起點就是平均成績。</li>
<li>把最右邊的點拉到最下面，線會跟著歪很多。離中間越遠的點，拉力越大。</li>
<li>改拖中間的點，斜率幾乎不動，線只會上下移一點。</li></ol></div></section>

<section><div class="wrap two"><div><h2>斜率與截距怎麼算</h2>
<div class="eq" data-tex="\\hat y=b_0+b_1x">ŷ＝b₀＋b₁x</div>
<p class="sym"><b>ŷ</b>是線猜的Y，<b>b₀</b>是截距（X是0時的猜測），<b>b₁</b>是斜率（X多1單位，Y平均差多少）。</p>
<div class="eq" data-tex="b_1=\\frac{\\sum (x_i-\\bar x)(y_i-\\bar y)}{\\sum (x_i-\\bar x)^2}">b₁＝Σ(xᵢ−x̄)(yᵢ−ȳ)／Σ(xᵢ−x̄)²</div>
<div class="eq" data-tex="b_0=\\bar y-b_1\\bar x">b₀＝ȳ−b₁x̄</div>
<p class="sym">斜率的分子看X和Y有沒有<b>一起偏高、一起偏低</b>，分母是X自己散開的程度。</p>
<p>截距的公式還告訴我們，迴歸線一定會通過<b>(x̄, ȳ)</b>，也就是兩個平均交會的那一點。</p></div>
<div><h2>算一次給你看</h2>
<table><thead><tr><th>x</th><th>y</th><th>x−x̄</th><th>y−ȳ</th><th>相乘</th></tr></thead><tbody><tr><td>1</td><td>3</td><td>−2</td><td>−3</td><td>6</td></tr><tr><td>2</td><td>5</td><td>−1</td><td>−1</td><td>1</td></tr><tr><td>3</td><td>4</td><td>0</td><td>−2</td><td>0</td></tr><tr><td>4</td><td>8</td><td>1</td><td>2</td><td>2</td></tr><tr><td>5</td><td>10</td><td>2</td><td>4</td><td>8</td></tr></tbody></table>
<ol><li>平均：x̄＝3，ȳ＝6</li><li>分子：6＋1＋0＋2＋8＝<b>17</b></li><li>分母：4＋1＋0＋1＋4＝<b>10</b></li><li>斜率：17÷10＝<b>1.7</b></li><li>截距：6−1.7×3＝<b>0.9</b></li></ol>
<p>所以線是ŷ＝0.9＋1.7x。x＝3時猜6，實際是4，殘差是4−6＝−2。</p></div></div></section>

<section><div class="wrap two"><div><h2>R²：線解釋了多少</h2>
<p>不用X，只猜平均，猜錯的平方總和叫<b>總變異</b>。用了迴歸線還剩下的，叫<b>殘差變異</b>。兩者的差就是線幫上忙的部分，叫<b>解釋變異</b>。</p>
<div class="eq" data-tex="R^2=\\frac{\\text{解釋變異}}{\\text{總變異}}=1-\\frac{\\text{殘差變異}}{\\text{總變異}}">R²＝解釋變異／總變異＝1−殘差變異／總變異</div>
<p>接著剛剛的例子：總變異是34，殘差變異是5.1，R²＝1−5.1÷34＝<b>0.85</b>，Y的變異有85%可以由X說明。</p>
<p>R²低不代表斜率沒用。學歷只能解釋一小部分薪水差異，「多讀一年平均差多少」仍然可能估得很準。</p></div>
<div><div class="note"><b>符號提醒</b>原教材的SSR意思剛好相反：統計頁的SSR是解釋變異，計量A4的SSR是殘差變異。看到縮寫，先查作者的定義，不要直接套公式。這裡一律寫中文全名。</div>
<h3 style="margin-top:22px">X只有0和1的時候</h3>
<p>把第1單元的例子拿來跑迴歸：有打工記1，沒打工記0，Y是存款。結果是</p>
<div class="eq" data-tex="\\widehat{\\text{存款}}=4+4\\times\\text{打工}">存款＝4＋4×打工</div>
<p>截距4是沒打工組的平均，斜率4是兩組平均的差（8−4）。<mark>第3單元的兩組平均差，其實就是一條迴歸線的斜率</mark>。後面的隨機實驗和DID都會這樣跑。</p></div></div></section>

<section><div class="wrap"><h2>斜率也有標準誤</h2>
<p class="intro">換一批人，線就會換一條。下圖每條細線是一次抽樣畫出的迴歸線，共60次，黃線是真正的線（模擬資料）。</p>
<div class="two sim"><div><svg id="u4s2" class="chart" style="height:300px" role="img" aria-label="60次抽樣的迴歸線"></svg></div>
<div><label class="sl"><span>成績的雜訊（標準差）</span><input type="range" id="u4v" min="4" max="24" step="2" value="14"><output></output></label>
<label class="sl"><span>人數</span><input type="range" id="u4n" min="0" max="4" step="1" value="1"><output></output></label>
<label class="sl"><span>讀書時數散開的程度（標準差）</span><input type="range" id="u4x" min="0.5" max="3" step="0.5" value="1.5"><output></output></label>
<div class="read" id="u4r2" aria-live="polite"></div></div></div>
<div class="two" style="margin-top:22px"><div>
<div class="eq" data-tex="SE(b_1)=\\frac{s}{\\sqrt{\\sum (x_i-\\bar x)^2}}">SE(b₁)＝s／√Σ(xᵢ−x̄)²</div>
<div class="eq" data-tex="s=\\sqrt{\\frac{\\text{殘差變異}}{n-2}}">s＝√(殘差變異／(n−2))</div>
<p class="sym"><b>s</b>是點離線的典型距離。除以<b>n−2</b>，是因為截距和斜率都用掉了一個自由度。這條公式假設每個X附近的雜訊差不多大。</p></div>
<div><p><b>想讓斜率估得準，有三條路</b>：雜訊小、人數多、X散得開。大家的讀書時數都差不多時，根本看不出多讀1小時有什麼差別。</p>
<p>接著算例子：s²＝5.1÷3＝1.7，SE＝√(1.7÷10)≈0.41，t值＝1.7÷0.41≈4.12。自由度3的臨界值是3.182，所以在5%水準下顯著。讀法和第3單元一模一樣。</p></div></div></div></section>

<section><div class="wrap"><h2>解讀斜率時要小心的事</h2><div class="rows">
<div class="row"><h3>先說「平均差多少」</h3><p>斜率5的意思是：讀書時數差1小時的兩群人，成績平均差5分。</p><p>要說「多讀1小時會進步5分」，得先排除其他原因，下一單元就會處理。</p></div>
<div class="row"><h3>不要猜到資料外面</h3><p>資料只有1到8小時，就別拿這條線猜每天讀20小時的人。</p><p>線在資料範圍外彎不彎，我們沒看過。</p></div>
<div class="row"><h3>先看單位</h3><p>薪水從萬元改成元，斜率會變成一萬倍，關係一點都沒變強。</p><p>t值和R²不受單位影響。</p></div></div></div></section>

<section><div class="wrap"><h2>這個觀念會用在哪裡</h2><div class="rows">
<div class="row"><h3>多元迴歸（第5單元）</h3><p>再放進第二個X，看「其他條件相同」時的差別。</p><p>漏掉重要的X，斜率就會偏掉。</p></div>
<div class="row"><h3>工具變數（第8單元）</h3><p>兩條簡單迴歸的斜率相除，就是最基本的IV估計。</p><p>第一條看工具有沒有改變X，第二條看工具有沒有改變Y。</p></div>
<div class="row"><h3>斷點迴歸（第9單元）</h3><p>門檻左右各畫一條線，看兩條線在門檻處差多高。</p><p>用的就是這一單元的畫線方法。</p></div></div></div></section>`,
qs: [
{id:'u4-1',lv:'基礎',q:'用讀書時數預測成績的迴歸線是ŷ＝32＋6x。小安讀了4小時，考50分。他的殘差是幾分？（低於線請填負數）',ans:-6,tol:.01,unitLabel:'分',
 miss:[[6,'順序反了。殘差是實際減預測，他考得比預測低，所以是負的。'],[56,'56是預測成績，還要拿實際成績去減。'],[18,'你只減了截距32，還要加上6×4。']],
 steps:['先算預測：32＋6×4＝32＋24＝56','殘差＝實際−預測：50−56＝−6','意思是他比同樣讀4小時的人，平均低6分'],
 trap:'用預測減實際。記法是「實際比線高就是正的，比線低就是負的」。'},
{id:'u4-2',lv:'基礎',q:'三天的資料：廣告費x＝1、2、3（千元），來客數y＝10、16、19（人）。迴歸斜率是多少？',ans:4.5,tol:.01,unitLabel:'人／千元',
 miss:[[9,'9是分子，還要除以Σ(x−x̄)²＝2。'],[3,'分母不是筆數3，是x的距離平方和2。'],[6,'你可能只用了前兩點。三個點都要用。'],[.222,'分子分母放反了。']],
 steps:['平均：x̄＝2，ȳ＝(10＋16＋19)÷3＝15','分子：(−1)×(−5)＋0×1＋1×4＝9','分母：1＋0＋1＝2','斜率：9÷2＝4.5'],
 trap:'分母用筆數n。斜率的分母是X散開的程度，不是有幾筆資料。'},
{id:'u4-3',lv:'基礎',q:'某區租屋資料的迴歸線：月租（千元）＝8＋0.9×坪數。0.9最合適的解讀是哪一個？',opts:['坪數可以解釋90%的月租差異','坪數多1坪的房子，月租平均多900元','房東把房子加大1坪，月租就會漲900元','0坪的房子月租是900元'],ans:1,
 why:['那是R²在講的事。斜率講的是平均差多少。','','這是因果說法。大房子可能也比較新、地段不同，光看這條線不能確定。','X是0時的猜測是截距8，也就是8,000元；而且0坪已經超出資料範圍，沒有實際意義。'],
 steps:['斜率＝X多1單位，Y平均差多少','單位要換清楚：0.9千元＝900元','說法停在「平均多」，不要說成「造成」'],
 trap:'把斜率說成因果，或跟R²混在一起。'},
{id:'u4-4',lv:'應用',q:'會員60人平均消費620元，非會員40人平均450元。用「會員＝1、非會員＝0」當X，消費當Y跑迴歸，斜率是多少？',ans:170,tol:.01,unitLabel:'元',
 miss:[[620,'620是會員組平均，也就是截距加斜率。'],[450,'450是截距，也就是X＝0那一組的平均。'],[192,'不用乘上人數比例。X只有0和1時，斜率就是兩組平均直接相減。']],
 steps:['X＝0時，線要猜非會員的平均，所以截距是450','X＝1時，線要猜會員的平均，所以截距＋斜率＝620','斜率：620−450＝170'],
 trap:'以為人數不同會影響斜率。人數影響的是標準誤，不影響這裡的斜率。'},
{id:'u4-5',lv:'應用',q:'某迴歸的總變異是500，殘差變異是125。R²是多少％？',ans:75,tol:.05,unitLabel:'％',
 miss:[[25,'25%是線沒有解釋到的部分，要用1去減。'],[.75,'數字對了，但題目要百分比，請填75。'],[33.333,'分母要用總變異500，不是解釋變異375。']],
 steps:['沒解釋到的比例：125÷500＝0.25','解釋到的比例：1−0.25＝0.75','所以R²是75%'],
 trap:'套縮寫公式時把SSR當錯。這題如果寫成SSR＝125，用統計頁的公式SSR÷SST會誤算成25%。'},
{id:'u4-6',lv:'應用',q:'大樣本迴歸中，年資對月薪的斜率是2.4千元，標準誤0.9千元。用1.96計算，斜率的95%信賴區間下限是幾千元？（取到小數第2位）',ans:.636,tol:.01,unitLabel:'千元',
 miss:[[4.164,'這是上限，題目問下限。'],[1.5,'你只減了1個標準誤，還要乘上1.96。'],[2.667,'這是t值，題目問的是區間下限。']],
 steps:['往外走的距離：1.96×0.9＝1.764','下限：2.4−1.764＝0.636，約0.64','區間是0.64到4.16，沒有包含0，所以在5%水準下顯著'],
 trap:'看到斜率2.4就只報2.4。0.64和4.16差很多，不確定的程度也要講。'},
{id:'u4-7',lv:'挑戰',q:'某迴歸的斜率是3，X的平均是10，Y的平均是50。X＝14時，預測的Y是多少？',ans:62,tol:.01,unitLabel:'',
 miss:[[42,'你只算了3×14，還要加上截距20。'],[92,'你把Y的平均當成截距了。截距是50−3×10＝20。'],[53,'X比平均多了4單位，不是1單位。']],
 steps:['迴歸線一定通過平均點(10, 50)','X從10到14，多了4','每多1單位加3，所以加3×4＝12','預測：50＋12＝62','另一種算法：截距＝50−3×10＝20，20＋3×14＝62'],
 trap:'把50直接當截距。50是在X＝10時的猜測，不是X＝0時的猜測。'},
{id:'u4-8',lv:'挑戰',q:'用年資（年）預測月薪（萬元），斜率是0.12。把月薪改成元，年資改成月，斜率會變成多少？',ans:100,tol:.01,unitLabel:'元／月',
 miss:[[1200,'這是「每年多1,200元」，年資還要換成月。'],[14400,'方向反了。多1個月比多1年少，要除以12，不是乘。'],[.01,'只換了年資，月薪還要從萬元換成元。'],[.12,'換了單位，斜率的數字會跟著變。不變的是t值和R²。']],
 steps:['Y從萬元改成元，數字變一萬倍：0.12×10,000＝1,200','意思是每多1年，月薪平均多1,200元','X從年改成月，1年有12個月：1,200÷12＝100','所以每多1個月，月薪平均多100元'],
 trap:'看到斜率從0.12變100，就以為關係變強了。關係沒變，只是換了一把尺。'},
{id:'u4-9',lv:'挑戰',q:'第一次調查時，斜率的標準誤是6。第二次調查人數變成4倍，X的標準差變成3倍，雜訊不變。斜率的標準誤大約是多少？',ans:1,tol:.01,unitLabel:'',
 miss:[[.5,'人數變4倍，標準誤只除以√4＝2。X的標準差才是直接除以3。'],[3,'你只算了人數的部分，X散得更開也有幫助。'],[2,'你只算了X的部分，人數變多也有幫助。'],[1.732,'X的標準差已經開過根號了，直接除以3，不用再開根號。'],[36,'方向反了，兩個改變都會讓估計更準。']],
 steps:['斜率的標準誤大約是：雜訊÷(√n×X的標準差)','人數變4倍：√4＝2，標準誤除以2','X的標準差變3倍：標準誤除以3','6÷2÷3＝1'],
 trap:'只想到要多找人。讓X散得更開，效果往往更划算：這裡X的標準差變3倍，抵得上人數變9倍。'}
],
init(root) {
 const $ = i => root.querySelector('#' + i), NS = [10, 20, 50, 100, 400], P0 = [[1, 42], [2, 55], [3, 47], [4, 62], [5, 58], [6, 74], [7, 66], [8, 83]];
 const tx = (x, y, t, a = 'middle', c = '') => `<text x="${x}" y="${y}" text-anchor="${a}" class="${c}">${t}</text>`, mn = (q, d = 1) => (q < 0 ? '−' : '') + Math.abs(q).toFixed(d);
 const fit = P => { const n = P.length, mx = P.reduce((s, p) => s + p[0], 0) / n, my = P.reduce((s, p) => s + p[1], 0) / n, sxx = P.reduce((s, p) => s + (p[0] - mx) ** 2, 0), sxy = P.reduce((s, p) => s + (p[0] - mx) * (p[1] - my), 0), b = sxx > 1e-9 ? sxy / sxx : 0; return {b, a: my - b * mx, sst: P.reduce((s, p) => s + (p[1] - my) ** 2, 0)}; };
 const rss = (P, a, b) => P.reduce((s, p) => s + (p[1] - a - b * p[0]) ** 2, 0);
 let P = P0.map(p => [...p]), k = 0, W = 0; const v = $('u4s1'), NSV = 'http://www.w3.org/2000/svg';
 const X = q => 32 + q / 9 * (W - 44), Y = q => 246 - q / 100 * 232, g = document.createElementNS(NSV, 'g'), top = document.createElementNS(NSV, 'g'); v.append(g, top);
 top.innerHTML = P.map((_, i) => `<g class="pt" data-i="${i}" tabindex="0" role="button"><circle r="20" fill="transparent"/><circle r="7" class="dot"/></g>`).join('');
 const d1 = () => { W = v.clientWidth; if (!W) return; const o = fit(P), a = k ? o.a : +$('u4a').value, b = k ? o.b : +$('u4b').value;
  $('u4a').nextElementSibling.textContent = $('u4a').value + '分'; $('u4b').nextElementSibling.textContent = mn(+$('u4b').value) + '分／小時';
  root.querySelectorAll('#u4k [data-k]').forEach(q => q.setAttribute('aria-pressed', +q.dataset.k === k));
  /* 把線裁在圖框內 */
  const cl = (x0, x1) => { let A = [x0, a + b * x0], B = [x1, a + b * x1]; const c = (p, q) => { for (const L of [0, 100]) if ((L ? p[1] > 100 : p[1] < 0) && Math.abs(b) > 1e-9) { const xx = (L - a) / b; return [Math.max(x0, Math.min(x1, xx)), L]; } return p; }; return [c(A), c(B)]; }, [A, B] = cl(0, 9), ln = c => `<line x1="${X(A[0])}" y1="${Y(A[1])}" x2="${X(B[0])}" y2="${Y(B[1])}" class="${c}"/>`;
  g.innerHTML = [0, 25, 50, 75, 100].map(q => `<line x1="32" x2="${W - 8}" y1="${Y(q)}" y2="${Y(q)}" class="grid"/>` + tx(26, Y(q) + 4, q, 'end')).join('') + [0, 2, 4, 6, 8].map(q => tx(X(q), 262, q)).join('') + tx(W - 8, 277, '讀書時數', 'end') + tx(34, 11, '成績', 'start')
   + P.map(p => `<line x1="${X(p[0])}" x2="${X(p[0])}" y1="${Y(p[1])}" y2="${Y(Math.max(0, Math.min(100, a + b * p[0])))}" class="err"/>`).join('') + ln('l1') + ln('l2');
  top.querySelectorAll('.pt').forEach((e, i) => { e.setAttribute('transform', `translate(${X(P[i][0])},${Y(P[i][1])})`); e.setAttribute('aria-label', `第${i + 1}點，${P[i][0].toFixed(1)}小時，${Math.round(P[i][1])}分，可用方向鍵移動`); });
  const r = rss(P, a, b), m = rss(P, o.a, o.b), f = q => Math.round(q).toLocaleString('en-US');
  $('u4r1').innerHTML = `<p>殘差平方和<b class="big">${f(r)}</b>${k ? '<mark>這是最小值</mark>' : r - m < m * .02 + 1 ? '<mark>幾乎就是最佳線了</mark>' : `比最佳線多${f(r - m)}`}</p>` + (k ? `<p>成績＝<b>${mn(o.a)}</b>${o.b < 0 ? '−' : '＋'}<b>${Math.abs(o.b).toFixed(1)}</b>×時數，R²＝<b>${o.sst ? (1 - m / o.sst).toFixed(2) : '—'}</b></p>` : ''); };
 const mv = (i, x, y) => { P[i] = [Math.max(0, Math.min(9, x)), Math.max(0, Math.min(100, y))]; d1(); };
 let cur = -1; top.addEventListener('pointerdown', e => { const p = e.target.closest('.pt'); if (!p) return; cur = +p.dataset.i; v.setPointerCapture(e.pointerId); e.preventDefault(); p.focus({preventScroll: true}); });
 v.addEventListener('pointermove', e => { if (cur < 0) return; const b = v.getBoundingClientRect(); mv(cur, (e.clientX - b.left - 32) / (W - 44) * 9, (246 - e.clientY + b.top) / 232 * 100); });
 ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => v.addEventListener(t, () => { cur = -1; }));
 top.addEventListener('keydown', e => { const p = e.target.closest('.pt'), D = {ArrowUp: [0, 2], ArrowDown: [0, -2], ArrowLeft: [-.2, 0], ArrowRight: [.2, 0]}[e.key]; if (p && D) { e.preventDefault(); const i = +p.dataset.i; mv(i, P[i][0] + D[0], P[i][1] + D[1]); } });
 $('u4k').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.id === 'u4rs') P = P0.map(p => [...p]); else k = +b.dataset.k; d1(); });
 ['u4a', 'u4b'].forEach(i => $(i).addEventListener('input', () => { k = 0; d1(); }));
 /* 斜率的抽樣分配：X固定、等距排列並標準化成指定的標準差 */
 const z = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(6.283185307 * Math.random());
 const d2 = () => { const s = $('u4s2'), w = s.clientWidth; if (!w) return; const sg = +$('u4v').value, n = NS[+$('u4n').value], sx = +$('u4x').value; [['u4v', sg + '分'], ['u4n', n + '人'], ['u4x', sx.toFixed(1) + '小時']].forEach(([i, q]) => $(i).nextElementSibling.textContent = q);
  const u = Array.from({length: n}, (_, i) => i - (n - 1) / 2), su = Math.sqrt(u.reduce((a, b) => a + b * b, 0) / n), xs = u.map(q => 5 + q / su * sx), x0 = xs[0], x1 = xs[n - 1], B = []; let last;
  for (let r = 0; r < 60; r++) { last = xs.map(x => [x, 40 + 5 * x + sg * z()]); B.push(fit(last)); }
  const x = q => 32 + q / 10.5 * (w - 40), y = q => 260 - q / 120 * 246, ln = (f, c) => `<line x1="${x(x0)}" x2="${x(x1)}" y1="${y(f.a + f.b * x0)}" y2="${y(f.a + f.b * x1)}" class="${c}"/>`;
  s.innerHTML = [0, 40, 80, 120].map(q => `<line x1="32" x2="${w}" y1="${y(q)}" y2="${y(q)}" class="grid"/>` + tx(26, y(q) + 4, q, 'end')).join('') + [0, 2, 4, 6, 8, 10].map(q => tx(x(q), 278, q)).join('') + tx(w - 4, 296, '讀書時數', 'end')
   + last.slice(0, 100).map(p => `<circle cx="${x(p[0])}" cy="${y(Math.max(0, Math.min(120, p[1])))}" r="2.6" class="dot" opacity=".55"/>`).join('') + B.map(f => ln(f, 'thin')).join('') + ln({a: 40, b: 5}, 'l1') + ln({a: 40, b: 5}, 'l2');
  const se = sg / Math.sqrt(n) / sx, m = B.reduce((q, f) => q + f.b, 0) / 60, sm = Math.sqrt(B.reduce((q, f) => q + (f.b - m) ** 2, 0) / 59);
  $('u4r2').innerHTML = `<p>真正的斜率是5，標準誤＝${sg}÷(√${n}×${sx.toFixed(1)})＝<b>${se.toFixed(2)}</b></p><p>這60條線的斜率，標準差是<b>${sm.toFixed(2)}</b></p><p>${5 / se > 2.8 ? '這樣的設計很容易看出斜率不是0。' : 5 / se > 1.96 ? '有機會看出斜率不是0，但不穩。' : '雜訊太大，常常看不出斜率不是0。'}</p>`; };
 ['u4v', 'u4n', 'u4x'].forEach(i => $(i).addEventListener('input', d2));
 const ro = new ResizeObserver(() => { d1(); d2(); }); ro.observe(v); ro.observe($('u4s2'));
}
};
