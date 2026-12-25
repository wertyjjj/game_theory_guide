/* 第9單元：斷點迴歸RDD。答案由 verify/u9.py 獨立驗算 */
(window.UNITS = window.UNITS || {})[9] = {
title: '斷點迴歸RDD',
hero: `<h1>斷點迴歸RDD</h1>
<p>入學考60分以上有獎學金，59分沒有。59分和60分的人，能力真的有差嗎？多半只差在那天運氣好一點。<mark>門檻兩邊的人幾乎一樣，待遇卻不同</mark>，這就是老天幫你做的實驗。</p>
<p>學完你會：算門檻處的跳躍、選頻寬、檢查有沒有人動手腳，也分得清RDD和DID的假設。</p>`,
heroSim: `<h2 class="simh">門檻那裡，真的跳了一下嗎？</h2>
<div class="seg" id="u9k" style="margin-top:8px"><button type="button" data-k="0">兩側各畫一條線</button><button type="button" data-k="1">只比兩側平均</button></div>
<svg id="u9s1" class="chart" style="height:260px;margin-top:8px" role="img" aria-label="入學考分數與大一成績，門檻在60分"></svg>
<label class="sl"><span>頻寬（只用門檻左右幾分內的人）</span><input type="range" id="u9h" min="4" max="40" step="2" value="16"><output></output></label>
<label class="sl"><span>獎學金真正的效果</span><input type="range" id="u9t" min="0" max="8" step="1" value="4"><output></output></label>
<label class="sl"><span>曲線彎的程度</span><input type="range" id="u9c" min="0" max="3" step="1" value="1"><output></output></label>
<div class="seg"><button type="button" id="u9re">換一批學生</button></div>
<div class="read" id="u9r1" aria-live="polite"></div>`,
body: `
<section><div class="wrap"><h2>先講直覺：只問差一點點的人</h2>
<p class="intro">拿90分和30分的人比，差的不只是獎學金。改拿60分和59分的人比，其他條件就很接近了。人太少怎麼辦？把範圍放寬一些，再畫線來估計門檻那一點的高度。</p>
<h3>在上面的模擬器試試看</h3><ol>
<li>預設是兩側各畫一條線，兩條線在60分處的落差，就是獎學金效果的估計。</li>
<li>把效果調到0，切到「只比兩側平均」。右邊的人本來就考得比較好，看起來還是有效果，這是假的。</li>
<li>曲線彎的程度調到最大，再把頻寬拉到40。直線配不上曲線，跳躍就估錯了。</li>
<li>頻寬縮到4。偏誤沒了，可是人太少，每換一批學生答案就跳很多。<b>選頻寬就是在偏誤和雜訊之間取捨</b>。</li></ol></div></section>

<section><div class="wrap two"><div><h2>算一次給你看</h2>
<p>門檻是60分。只用50到70分的學生，左右各跑一條簡單迴歸：</p>
<table><thead><tr><th></th><th>迴歸線</th><th>x＝60時</th></tr></thead><tbody><tr><td>左邊（沒獎學金）</td><td>38＋0.4x</td><td>62</td></tr><tr><td>右邊（有獎學金）</td><td>49＋0.3x</td><td>67</td></tr></tbody></table>
<ol><li>左邊的線走到60分：38＋0.4×60＝<b>62</b></li><li>右邊的線走到60分：49＋0.3×60＝<b>67</b></li><li>跳躍：67−62＝<b>5分</b></li></ol>
<div class="note"><b>常見錯誤</b>直接拿截距相減，49−38＝11。截距是x＝0時的高度，離門檻很遠，要比的是x＝60那一點。</div></div>
<div><h2>用一條迴歸就能做完</h2>
<div class="eq" data-tex="\\begin{aligned}\\hat y=\\ &b_0+b_1(x-c)\\\\&+b_2D+b_3D(x-c)\\end{aligned}">ŷ＝b₀＋b₁(x−c)＋b₂D＋b₃D(x−c)</div>
<p class="sym"><b>c</b>是門檻，<b>x−c</b>是離門檻幾分，<b>D</b>在過門檻時是1。<b>b₂</b>就是門檻處的跳躍，<b>b₃</b>讓兩邊的斜率可以不同。</p>
<p>先把x減掉門檻，是為了讓「0」剛好落在門檻上，這樣b₂才會是我們要的跳躍。剛才的例子寫成這樣：</p>
<div class="eq" data-tex="\\begin{aligned}\\hat y=\\ &62+0.4(x-60)\\\\&+5D-0.1D(x-60)\\end{aligned}">ŷ＝62＋0.4(x−60)＋5D−0.1D(x−60)</div>
<p>用來分組的分數叫<b>跑分變數</b>。原計量頁提醒，高次方的曲線在門檻附近容易亂跳，所以多半用短頻寬配直線。</p></div></div></section>

<section><div class="wrap"><h2>要相信什麼，才能這樣比</h2>
<p class="intro">如果沒有獎學金，成績隨入學分數變化的曲線，在60分這一點應該是<b>平順接過去</b>的，不會自己跳一下。這叫<b>連續性</b>。</p>
<div class="rows">
<div class="row"><h3>看人數有沒有擠在一邊</h3><p>60分的人特別多，59分的人特別少，表示有人把分數弄過門檻。</p><p>這叫密度檢驗，下一節的模擬器可以玩。</p></div>
<div class="row"><h3>看背景有沒有跳</h3><p>家庭收入、性別這類早就決定的事，不該在門檻處跳一下。</p><p>有跳就表示兩邊的人本來就不同。</p></div>
<div class="row"><h3>換頻寬再算幾次</h3><p>頻寬從8換到20，結論都差不多，比較可信。</p><p>只有某一個頻寬顯著，就要小心。</p></div>
<div class="row"><h3>門檻有沒有同時管別的事</h3><p>60分如果同時決定能不能住宿舍，跳躍裡就混了兩件事。</p><p>這要查規定，資料不會告訴你。</p></div></div></div></section>

<section><div class="wrap"><h2>有人動手腳會怎樣</h2>
<p class="intro">獎學金其實沒有效果（虛構資料）。57到59分的人裡，有一部分很會爭取，成功把分數改到60到62分。這些人原本的成績就比較好。</p>
<div class="two sim"><div><svg id="u9s2" class="chart" style="height:230px" role="img" aria-label="各分數的人數"></svg></div>
<div><label class="sl"><span>57到59分的人，有多少把分數改過去</span><input type="range" id="u9m" min="0" max="50" step="10" value="40"><output></output></label><div class="read" id="u9r2" aria-live="polite"></div></div></div></div></section>

<section><div class="wrap two"><div><h2>RDD和DID不要混用</h2>
<table><thead><tr><th></th><th>RDD</th><th>DID</th></tr></thead><tbody><tr><td>跟誰比</td><td>門檻另一邊的人</td><td>沒受政策影響的組</td></tr><tr><td>要相信</td><td>門檻處平順接續</td><td>兩組步調相同</td></tr><tr><td>要檢查</td><td>人數和背景有沒有跳</td><td>政策前的走勢</td></tr><tr><td>需要前後資料嗎</td><td>不用</td><td>要</td></tr><tr><td>估到誰的效果</td><td>剛好在門檻的人</td><td>受政策影響的組</td></tr></tbody></table>
<p>賽局頁第7部分談AI信用評分時，同時提到這兩種方法，要檢查的事情不一樣。<mark>平行趨勢是DID的假設</mark>；用分數門檻做RDD時，要回答的是門檻附近平不平順、有沒有人操縱分數。</p></div>
<div><h2>門檻只是提高機會時</h2>
<p>有時過了門檻只是比較容易得到處理。例如60分以上可以申請獎學金，但有人沒申請；59分的人也有少數靠其他管道拿到。這叫<b>模糊斷點</b>，把「過門檻」當成上一單元的工具變數：</p>
<div class="eq" data-tex="\\text{效果}=\\frac{\\text{結果的跳躍}}{\\text{處理比例的跳躍}}">效果＝結果的跳躍／處理比例的跳躍</div>
<p>大一成績在門檻處跳3分，拿到獎學金的比例從10%跳到70%，效果就是3÷0.6＝<b>5分</b>。過門檻就一定得到處理的，叫<b>明確斷點</b>，分母是1。</p>
<p>不管哪一種，估到的都是<b>門檻附近的人</b>的效果。拿來評估「把門檻降到55分」比較合適，用來推論90分的人就太遠了。</p></div></div></section>

<section><div class="wrap"><h2>因果推論四種工具，怎麼選</h2><div class="rows">
<div class="row"><h3>能抽籤</h3><p>用隨機實驗（第6單元）。</p><p>最單純，兩組平均差就是答案。</p></div>
<div class="row"><h3>有政策上路的時間，也有沒受影響的對照組</h3><p>用DID（第7單元）。</p><p>花力氣說明兩組步調相同。</p></div>
<div class="row"><h3>有外力推動處理</h3><p>用IV（第8單元）。</p><p>花力氣說明外力只走一條路。</p></div>
<div class="row"><h3>有明確的分數門檻</h3><p>用RDD（第9單元）。</p><p>花力氣說明沒有人能精準控制分數。</p></div></div>
<p style="margin-top:16px">接下來的第10到13單元是賽局，第14單元再把賽局的預測交給這四種工具來檢驗。</p></div></section>`,
qs: [
{id:'u9-1',lv:'基礎',q:'獎學金門檻是60分。門檻左邊的迴歸線是ŷ＝40＋0.5x，右邊是ŷ＝48＋0.45x。門檻處的跳躍是幾分？',ans:5,tol:.01,unitLabel:'分',
 miss:[[8,'8是截距相減，那是x＝0時的差距。要比的是x＝60。'],[-5,'順序反了，要用右邊減左邊。'],[-.05,'這是兩條線的斜率差，不是高度差。']],
 steps:['左邊走到60分：40＋0.5×60＝70','右邊走到60分：48＋0.45×60＝48＋27＝75','跳躍：75−70＝5'],
 trap:'直接用截距相減。除非x已經先減掉門檻，否則截距離門檻很遠。'},
{id:'u9-2',lv:'基礎',q:'RDD最核心的假設是什麼？',opts:['如果沒有這項處理，結果在門檻處會平順接續，不會自己跳一下','門檻兩側的人數必須完全相同','處理組和對照組在政策前的走勢平行','所有人的入學分數必須是隨機抽出來的'],ans:0,
 why:['','人數不用一樣多，重點是門檻處沒有不自然的突增或突減。','這是DID的平行趨勢假設，不是RDD的。','分數可以和能力有關，只要能力在門檻處沒有突然改變就好。'],
 steps:['右邊看到的是有獎學金的成績，左邊是沒有的','我們用左邊的線延伸到門檻，代替右邊「如果沒有獎學金」的成績','這要成立，曲線在門檻處就不能自己跳'],
 trap:'以為分數要和能力無關。分數高的人能力比較好沒關係，RDD只比門檻那一點。'},
{id:'u9-3',lv:'基礎',q:'門檻60分，頻寬5分（含兩端）。十個學生的分數是48、53、55、57、59、60、62、64、65、71。會用到幾個人？',ans:7,tol:.01,unitLabel:'人',
 miss:[[6,'兩端都要算，55分和65分都包含進來。'],[5,'兩端都要算，55分和65分都包含進來。'],[4,'這只有右邊，左邊的人也要用。'],[3,'這只有左邊，右邊的人也要用。'],[10,'離門檻太遠的人不用，範圍是55到65分。']],
 steps:['範圍：60−5＝55分，到60＋5＝65分','左邊：55、57、59，共3人','右邊：60、62、64、65，共4人','合計3＋4＝7人'],
 trap:'漏掉剛好在邊界上的人，或只算了其中一邊。'},
{id:'u9-4',lv:'應用',q:'RDD迴歸：ŷ＝55＋0.6(x−50)＋7D−0.2D(x−50)，門檻是50，x≥50時D＝1。x＝60的人，預測值是多少？',ans:66,tol:.01,unitLabel:'',
 miss:[[68,'漏了最後一項：−0.2×10＝−2。'],[61,'x＝60過了門檻，D＝1，後面兩項都要加。'],[62,'62是剛好在門檻右邊的預測值，還要加上x離門檻10分的部分。'],[86,'x要先減掉門檻50，才能乘0.6。']],
 steps:['離門檻的距離：60−50＝10','過了門檻，D＝1','55＋0.6×10＋7−0.2×10＝55＋6＋7−2＝66','其中7才是門檻處的跳躍'],
 trap:'忘記交乘項。右邊的斜率是0.6−0.2＝0.4，不是0.6。'},
{id:'u9-5',lv:'應用',q:'信用分數650分以上比較容易核貸。門檻處，核貸比例從25%跳到65%，隔年營收跳6萬元。核貸對營收的效果是幾萬元？',ans:15,tol:.01,unitLabel:'萬元',
 miss:[[6,'6萬是「過門檻」的效果，還要除以核貸比例的跳躍0.4。'],[2.4,'要用除的，不是乘。'],[9.231,'分母要用跳躍的幅度65%−25%，不是65%。'],[24,'分母要用跳躍的幅度65%−25%，不是25%。']],
 steps:['處理比例的跳躍：0.65−0.25＝0.4','結果的跳躍：6萬元','效果：6÷0.4＝15萬元','這是模糊斷點，算法和第8單元的IV一樣'],
 trap:'把6萬當成核貸的效果。過了門檻的人不是每個都核貸，效果被稀釋了。'},
{id:'u9-6',lv:'應用',q:'某補助規定月收入低於3萬元才能申請。申請資料顯示，申報29,900元的人特別多，30,100元的人特別少。這代表什麼？',opts:['補助很受歡迎，RDD的結果會更準','門檻設得太低，應該改用DID','可能有人刻意少報收入，門檻兩側的人不再相似','樣本數不夠，再收集一些資料就好'],ans:2,
 why:['人數擠在一邊是警訊，不會讓結果更準。','換方法不會讓操縱消失，而且DID需要的是前後資料和對照組。','','多收集資料，操縱的人也會跟著變多，問題不會消失。'],
 steps:['沒有操縱時，人數在門檻兩側應該平順變化','突然多一塊、旁邊少一塊，像是有人移過去','會去調整申報的人，往往比較精明或比較缺錢，和其他人不同','兩側的人不相似，跳躍就混進了選擇偏誤'],
 trap:'只看結果有沒有跳，忘了看人數有沒有跳。'},
{id:'u9-7',lv:'挑戰',q:'獎學金完全沒有效果，成績和入學分數的關係是一條直線，每多1分入學分數，大一成績平均高0.5分。頻寬10分，分數平均分散在門檻兩側。如果只比較兩側的平均，會得到幾分的假效果？',ans:5,tol:.01,unitLabel:'分',
 miss:[[0,'真正的效果是0，但右邊的人入學分數平均高10分，成績平均也會比較高。'],[10,'10是兩側入學分數的平均差距，還要乘上0.5。'],[2.5,'兩側的中心分別是＋5和−5，相差10分，不是5分。']],
 steps:['右側從0到10分，平均離門檻＋5分','左側從−10到0分，平均離門檻−5分','兩側平均相差10分','假效果：10×0.5＝5分','兩側各畫一條線再比門檻處，就不會有這個問題'],
 trap:'以為頻寬夠窄就能直接比平均。只要結果會隨分數變化，比平均就會偏，縮窄只是偏得比較少。'},
{id:'u9-8',lv:'挑戰',q:'頻寬20分時，跳躍的標準誤是1.2。分數分布均勻、雜訊不變，標準誤大約和「用到的人數開根號」成反比。頻寬縮到5分，標準誤大約變成多少？',ans:2.4,tol:.01,unitLabel:'',
 miss:[[4.8,'人數變1/4，標準誤要乘以√4＝2，不是4。'],[.6,'方向反了，人變少，標準誤會變大。'],[1.2,'用到的人變少了，標準誤會跟著變。'],[.3,'方向反了，而且要開根號。']],
 steps:['頻寬從20變5，用到的人數變成1/4','標準誤乘上√4＝2','1.2×2＝2.4','偏誤會變小，雜訊會變大，這就是取捨'],
 trap:'覺得頻寬越窄一定越好。窄頻寬的估計比較不偏，但可能吵到什麼都看不出來。'},
{id:'u9-9',lv:'挑戰',q:'論文用信用分數650分的核貸門檻做RDD，比較門檻兩側公司的隔年違約率，資料只有一年。審稿人要求作者證明「平行趨勢」。作者最適合怎麼回應？',opts:['補上前後各一年的資料，證明兩側走勢平行，RDD才成立','說明RDD靠的是門檻處的平順接續，並補上密度檢驗、背景變數檢查和不同頻寬的結果','承認資料只有一年，所以不能做因果推論','說明樣本數很大，所以不需要檢查假設'],ans:1,
 why:['平行趨勢不是RDD的條件。有多年資料當然可以當成額外佐證，但不是RDD成立的關鍵。','','RDD只需要一個時點的資料，重點是門檻附近能不能比。','樣本再大，假設不成立還是會偏，這是第5單元就學過的事。'],
 steps:['先認清設計：處理由分數門檻決定，是RDD','RDD的假設是連續性，和時間走勢無關','對應的證據：人數有沒有擠在一邊、背景變數有沒有跳、換頻寬穩不穩','平行趨勢屬於DID，那是另一種設計'],
 trap:'看到因果推論就想到平行趨勢。每種工具要說服讀者的事情不一樣。'}
],
init(root) {
 const $ = i => root.querySelector('#' + i), mn = (q, d = 1) => { const v = Math.abs(q) < .5 / 10 ** d ? 0 : q; return (v < 0 ? '−' : '') + Math.abs(v).toFixed(d); };
 const tx = (x, y, t, a = 'middle', c = '') => `<text x="${x}" y="${y}" text-anchor="${a}" class="${c}">${t}</text>`, z = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(6.283185307 * Math.random());
 const N = 800; let k = 0, S;
 /* 入學分數在20到100間均勻分布；沒有獎學金時的成績＝65＋0.25d＋彎度×7×(d/40)³ */
 const f0 = (d, c) => 65 + .25 * d + c * 7 * (d / 40) ** 3, mk = () => Array.from({length: N}, () => [Math.random() * 80 - 40, 6 * z()]);
 const est = (A, h, t, c) => { const g = [[], []]; A.forEach(([d, e]) => { if (Math.abs(d) <= h) { const s = d >= 0 ? 1 : 0; g[s].push([d, f0(d, c) + s * t + e]); } });
  const o = g.map(P => { const n = P.length; if (n < 4) return null; const mx = P.reduce((s, p) => s + p[0], 0) / n, my = P.reduce((s, p) => s + p[1], 0) / n; if (k) { const v = P.reduce((s, p) => s + (p[1] - my) ** 2, 0) / (n - 1); return {a: my, b: 0, v: v / n, n}; } const sxx = P.reduce((s, p) => s + (p[0] - mx) ** 2, 0), b = P.reduce((s, p) => s + (p[0] - mx) * (p[1] - my), 0) / sxx, a = my - b * mx, s2 = P.reduce((s, p) => s + (p[1] - a - b * p[0]) ** 2, 0) / (n - 2); return {a, b, v: s2 * (1 / n + mx * mx / sxx), n}; });
  return o[0] && o[1] ? {l: o[0], r: o[1], j: o[1].a - o[0].a, se: Math.sqrt(o[0].v + o[1].v), n: o[0].n + o[1].n} : null; };
 const d1 = () => { const v = $('u9s1'), W = v.clientWidth; if (!W) return; const h = +$('u9h').value, t = +$('u9t').value, c = +$('u9c').value; [['u9h', '±' + h + '分'], ['u9t', t + '分'], ['u9c', ['直線', '微彎', '較彎', '很彎'][c]]].forEach(([i, q]) => $(i).nextElementSibling.textContent = q); root.querySelectorAll('#u9k button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.k === k));
  const e = est(S, h, t, c), X = d => 30 + (d + 40) / 80 * (W - 38), Y = q => 226 - (Math.max(26, Math.min(112, q)) - 26) / 86 * 210;
  const bins = Array.from({length: 40}, (_, i) => { const lo = -40 + 2 * i, P = S.filter(p => p[0] >= lo && p[0] < lo + 2); return P.length ? [lo + 1, P.reduce((s, p) => s + f0(p[0], c) + (p[0] >= 0 ? t : 0) + p[1], 0) / P.length] : null; }).filter(Boolean);
  const ln = (q, x0, x1, cl) => `<line x1="${X(x0)}" x2="${X(x1)}" y1="${Y(q.a + q.b * x0)}" y2="${Y(q.a + q.b * x1)}" class="${cl}"/>`;
  v.innerHTML = `<rect x="${X(-h)}" y="16" width="${X(h) - X(-h)}" height="210" class="zone"/>` + [40, 60, 80, 100].map(q => `<line x1="30" x2="${W}" y1="${Y(q)}" y2="${Y(q)}" class="grid"/>` + tx(25, Y(q) + 4, q, 'end')).join('') + S.map(([d, n]) => `<circle cx="${X(d)}" cy="${Y(f0(d, c) + (d >= 0 ? t : 0) + n)}" r="1.6" class="ink" opacity=".35"/>`).join('') + `<line x1="${X(0)}" x2="${X(0)}" y1="16" y2="226" class="zero"/>` + bins.map(p => `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="4" class="dot" opacity="${Math.abs(p[0]) <= h ? 1 : .3}"/>`).join('') + (e ? ln(e.l, -h, 0, 'l1') + ln(e.r, 0, h, 'l1') + ln(e.l, -h, 0, 'l2') + ln(e.r, 0, h, 'l2') : '') + [20, 40, 60, 80, 100].map(q => tx(X(q - 60) - (q === 100 ? 8 : 0), 243, q)).join('') + tx(0, 11, '大一成績', 'start') + tx(W - 4, 258, '入學考分數', 'end') + tx(X(0), 11, '門檻', 'middle', 'b');
  const J = []; for (let r = 0; r < 200; r++) { const q = est(mk(), h, t, c); if (q) J.push(q.j); } const m = J.reduce((s, q) => s + q, 0) / J.length, sd = Math.sqrt(J.reduce((s, q) => s + (q - m) ** 2, 0) / J.length);
  $('u9r1').innerHTML = e ? `<p>估計的跳躍<b class="big">${mn(e.j)}</b>分</p><p>真正的效果${t}分，95%區間<b>${mn(e.j - 1.96 * e.se)}</b>到<b>${mn(e.j + 1.96 * e.se)}</b>，用到${e.n}人</p><p>換200批學生：平均估到<b>${mn(m)}</b>，每次約跳<b>${sd.toFixed(1)}</b></p>` : '<p>範圍內的人太少，請放寬頻寬。</p>'; };
 ['u9h', 'u9t', 'u9c'].forEach(i => $(i).addEventListener('input', d1)); $('u9k').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { k = +b.dataset.k; d1(); } }); $('u9re').addEventListener('click', () => { S = mk(); d1(); });
 /* 每個分數100人；57到59分中比例m的人移到60到62分，這些人的成績高8分，獎學金效果為0 */
 const d2 = () => { const v = $('u9s2'), W = v.clientWidth; if (!W) return; const m = +$('u9m').value / 100; $('u9m').nextElementSibling.textContent = Math.round(m * 100) + '%';
  const H = Array.from({length: 20}, (_, i) => { const s = 50 + i; return [s, 100 - (s >= 57 && s <= 59 ? 100 * m : 0) + (s >= 60 && s <= 62 ? 100 * m : 0)]; }), u = (W - 8) / 20, X = i => 4 + i * u;
  v.innerHTML = H.map(([s, n], i) => `<rect x="${X(i) + 1}" width="${u - 2}" y="${196 - n * .95}" height="${n * .95}" class="${s >= 60 ? 'bar' : 'hb'}"/>`).join('') + `<line x1="${X(10)}" x2="${X(10)}" y1="22" y2="196" class="zero"/><line x1="0" x2="${W}" y1="196" y2="196" class="ax"/>` + [50, 55, 60, 65, 69].map(s => tx(X(s - 50) + u / 2, 215, s)).join('') + tx(0, 14, '每個分數的人數', 'start') + tx(X(10) + 5, 36, '有獎學金→', 'start', 'b');
  const L = 500 - 300 * m, R = 500 + 300 * m, tot = 500 * (70 + 8 * m), a = (tot - 300 * m * 78) / L, b = (tot + 300 * m * 78) / R;
  $('u9r2').innerHTML = `<p>55到59分：<b>${Math.round(L)}</b>人，60到64分：<b>${Math.round(R)}</b>人</p><p>兩側的平均成績相差<b class="big">${mn(b - a)}</b>分</p><p>${m ? '<mark>真正的效果是0</mark>，這個差距全是有人移動造成的。' : '沒有人動手腳，兩側的人一樣，差距是0。'}</p>`; };
 $('u9m').addEventListener('input', d2);
 S = mk(); const ro = new ResizeObserver(() => { d1(); d2(); }); ro.observe($('u9s1')); ro.observe($('u9s2'));
}
};
