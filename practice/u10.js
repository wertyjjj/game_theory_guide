/* 第10單元：最佳回應與納許均衡。答案由 verify/u10.py 獨立驗算 */
(window.UNITS = window.UNITS || {})[10] = {
title: '最佳回應與納許均衡',
hero: `<h1>最佳回應與<br>納許均衡</h1>
<p>兩家便當店都知道，大家都不降價，賺得最多。可是只要對方不降，自己偷偷降一點就能搶到更多客人；對方降了，自己更不能不降。最後兩家都降價，都少賺。<mark>每個人都對別人的做法做了最好的回應，結果卻不一定最好</mark>。</p>
<p>學完你會：從報酬矩陣找出最佳回應和納許均衡，分辨幾種常見的賽局，也能算出價格競爭的均衡。這個單元不需要先修。</p>`,
heroSim: `<h2 class="simh">自己填報酬，找出均衡</h2>
<div class="seg" id="u10p" style="margin-top:8px"><button type="button" data-k="0">降價</button><button type="button" data-k="1">合作</button><button type="button" data-k="2">選餐廳</button><button type="button" data-k="3">硬幣</button><button type="button" data-k="4">讓路</button></div>
<p class="sym" id="u10d"></p>
<table class="pm" id="u10m"></table>
<div class="seg" id="u10k"><button type="button" data-k="0">自己找</button><button type="button" data-k="1">看答案</button></div>
<div class="read" id="u10r1" aria-live="polite" style="margin-top:8px"></div>`,
body: `
<section><div class="wrap"><h2>先講直覺：別人這樣做，我怎麼做最好</h2>
<p class="intro">賽局不是在比誰贏，是在想「給定別人的選擇，我怎麼做對自己最好」。每個人都做到這一點，而且沒有人想反悔，就是納許均衡。</p>
<h3>在上面的模擬器試試看</h3><ol>
<li>每格左邊的數字是甲的報酬，右邊是乙的。先按「自己找」，勾選你認為是均衡的格子，再按「看答案」。</li>
<li>看「降價」。均衡是兩家都降，可是兩家都不降反而都更好。</li>
<li>看「合作」。有兩個均衡，會落在哪一個，要看彼此信不信任。</li>
<li>直接改矩陣裡的數字。例如把「降價」裡的兩個5都改成2，兩家都不降價也會變成均衡。</li></ol></div></section>

<section><div class="wrap two"><div><h2>怎麼找：把最好的那格標起來</h2>
<table class="pm"><thead><tr><th>甲＼乙</th><th>送餐快</th><th>餐點多</th></tr></thead><tbody><tr><th>送餐快</th><td>2，3</td><td><u>6</u>，<u>5</u></td></tr><tr><th>餐點多</th><td><u>4</u>，<u>6</u></td><td>3，2</td></tr></tbody></table>
<ol><li>先假設乙選「送餐快」。甲選快得2，選多得<b>4</b>，把4標起來。</li><li>再假設乙選「餐點多」。甲選快得<b>6</b>，選多得3，標6。</li><li>換乙。甲選快時，乙標<b>5</b>；甲選多時，乙標<b>6</b>。</li><li>兩個數字都被標到的格子，就是納許均衡。這裡有兩個：<b>(快，多)</b>和<b>(多，快)</b>。</li></ol>
<div class="note"><b>常見錯誤</b>找總和最大的格子，或找自己數字最大的格子。要一次固定一個人的選擇，再替另一個人挑。</div></div>
<div><h2>寫成公式</h2>
<div class="eq" data-tex="u_i(s_i^*,s_{-i}^*)\\ \\ge\\ u_i(s_i,s_{-i}^*)">uᵢ(sᵢ*，s₋ᵢ*)≥uᵢ(sᵢ，s₋ᵢ*)</div>
<p class="sym"><b>uᵢ</b>是第i個人的報酬，<b>sᵢ*</b>是他在均衡時的選擇，<b>s₋ᵢ*</b>是其他人在均衡時的選擇，<b>sᵢ</b>是他能改選的任何做法。這條對每個人都要成立。</p>
<p>白話就是：<b>別人不變，沒有人能靠自己一個人改變選擇而變得更好</b>。</p>
<h3 style="margin-top:22px">有些選擇怎樣都比較好</h3>
<p>不管對方怎麼做，某個做法都比另一個好，叫<b>優勢策略</b>。便當店的「降價」就是。兩個人都有優勢策略時，均衡馬上就出來了。</p>
<p>反過來，不管對方怎麼做都比較差的，叫<b>劣勢策略</b>。理性的人不會選，可以先刪掉，矩陣變小就好找了。</p></div></div></section>

<section><div class="wrap"><h2>四種常見的賽局</h2><div class="rows">
<div class="row"><h3>囚徒困境</h3><p>便當店降價、大家搶著補貼用戶。</p><p>背叛是優勢策略，均衡對大家都不好。要改變結果，得改報酬，或讓雙方長期往來（第12單元）。</p></div>
<div class="row"><h3>獵鹿（信任）</h3><p>一起創業、銀行共用資料標準。</p><p>一起做最好，但怕對方沒做。兩個均衡，關鍵是信任，不是自私。</p></div>
<div class="row"><h3>兩性戰（協調）</h3><p>選餐廳、選技術規格。</p><p>大家都想一致，只是各自喜歡的不同。兩個均衡，先講先贏或有慣例就好辦。</p></div>
<div class="row"><h3>猜硬幣（純對立）</h3><p>猜拳、罰球、稽查。</p><p>一個人想一樣，另一個人想不一樣。沒有固定的均衡，要用機率來玩（第11單元）。</p></div></div>
<p style="margin-top:14px">說某件事「是囚徒困境」之前，先把四格報酬寫出來比大小。很多「大家都不好」的局面其實是信任問題，解法完全不同。</p></div></section>

<section><div class="wrap"><h2>價格可以慢慢調的時候</h2>
<p class="intro">兩家咖啡店賣的東西很像但不完全一樣。甲店賣出的杯數＝70−甲價＋0.5×乙價，每杯成本20元。乙店也一樣。按「輪流調價」，看價格走到哪裡。</p>
<div class="two sim"><div><svg id="u10s" class="chart" style="height:320px" role="img" aria-label="兩家店的最佳回應線"></svg></div>
<div><label class="sl"><span>兩家店有多像（客人多容易跑）</span><input type="range" id="u10b" min="0" max="0.8" step="0.1" value="0.5"><output></output></label>
<label class="sl"><span>每杯成本</span><input type="range" id="u10c" min="10" max="40" step="5" value="20"><output></output></label>
<div class="seg"><button type="button" id="u10go">輪流調價</button><button type="button" id="u10rs">從頭來</button></div>
<div class="read" id="u10r2" aria-live="polite" style="margin-top:8px"></div></div></div>
<div class="two" style="margin-top:20px"><div><h3>最佳價格不用微積分也能找</h3>
<p>甲的利潤＝(甲價−20)×(70−甲價＋0.5×乙價)。這是一條開口向下的拋物線，<b>甲價等於成本</b>時利潤是0，<b>杯數剛好是0的價格</b>利潤也是0。最高點就在兩個0的正中間：</p>
<div class="eq" data-tex="\\begin{aligned}p_{\\text{甲}}&=\\frac{20+(70+0.5\\,p_{\\text{乙}})}{2}\\\\&=45+0.25\\,p_{\\text{乙}}\\end{aligned}">甲價＝[20＋(70＋0.5×乙價)]／2＝45＋0.25×乙價</div>
<p class="sym">這條就是甲的<b>最佳回應線</b>：乙的價格每高1元，甲跟著高0.25元。</p></div>
<div><h3>兩條線交會就是均衡</h3>
<p>兩家店條件一樣，均衡價格也會一樣，把兩邊都寫成p：</p>
<ol><li>p＝45＋0.25p</li><li>0.75p＝45</li><li>p＝<b>60元</b></li></ol>
<p>這時每家賣40杯，賺1,600元。如果兩家講好都賣80元，每家賣30杯，賺1,800元。可是對方賣80元時，自己的最佳回應是65元，<mark>所以光靠口頭講好守不住</mark>。</p></div></div></div></section>

<section><div class="wrap"><h2>容易誤會的地方</h2><div class="rows">
<div class="row"><h3>均衡不等於最好的結果</h3><p>它只表示「沒有人想自己先改」。</p><p>兩家都降價是均衡，兩家都更想回到不降價，只是誰都不敢先動。</p></div>
<div class="row"><h3>均衡可能不只一個</h3><p>理論只說哪些結果站得住，沒說會發生哪一個。</p><p>要靠歷史、慣例或溝通來決定。</p></div>
<div class="row"><h3>報酬不只是錢</h3><p>矩陣裡的數字是「對這個人來說有多好」。</p><p>在意公平、名聲或朋友的感受，都可以算進去。</p></div></div></div></section>

<section><div class="wrap"><h2>這個觀念會用在哪裡</h2><div class="rows">
<div class="row"><h3>混合策略（第11單元）</h3><p>沒有固定均衡時，讓對方猜不到。</p><p>用第1單元的期望值來算。</p></div>
<div class="row"><h3>序列與重複賽局（第12單元）</h3><p>有先後順序，或明天還會再見面，結果就會不同。</p><p>便當店有機會回到不降價。</p></div>
<div class="row"><h3>均衡資料（第14單元）</h3><p>現實中看到的價格，是兩條最佳回應線的交點。</p><p>直接拿甲價對乙價跑迴歸，得到的不是任何一家的反應。</p></div></div></div></section>`,
qs: [
{id:'u10-1',lv:'基礎',q:'甲平台每月的利潤（百萬元）：對手不補貼時，甲補貼得40，不補貼得30；對手補貼時，甲補貼得20，不補貼得5。對手不補貼時，甲選最佳回應可以得到多少？',ans:40,tol:.01,unitLabel:'百萬元',
 miss:[[30,'對手不補貼時，甲補貼得40，比30多。最佳回應只看自己的報酬。'],[20,'20是對手也補貼時的報酬，條件看錯了。'],[70,'最佳回應是從兩個選擇裡挑一個，不是加起來。']],
 steps:['先固定對手的選擇：不補貼','比較甲的兩個選擇：補貼40，不補貼30','40比較大，最佳回應是補貼，得到40','再看對手補貼的情況，補貼20也勝過5，所以補貼是甲的優勢策略'],
 trap:'替對手著想，或挑「比較公平」的選項。如果真的在意公平，要先把它算進報酬的數字裡。'},
{id:'u10-2',lv:'基礎',q:'納許均衡的意思是什麼？',opts:['所有人的報酬加起來最大的結果','別人的選擇不變時，沒有人能靠自己改變選擇而變得更好','每個人都拿到自己可能的最高報酬','大家商量之後都同意的結果'],ans:1,
 why:['總和最大是效率，均衡不一定有效率，囚徒困境就是反例。','','均衡只要求「給定別人的做法已經最好」，不代表拿到整個矩陣裡最高的報酬。','均衡不需要溝通。商量好的結果，如果有人想偷偷改，就不是均衡。'],
 steps:['挑一個結果','一次只讓一個人改變選擇，其他人不動','每個人改了都不會更好，它就是納許均衡'],
 trap:'同時讓兩個人一起改。檢查均衡時，一次只能動一個人。'},
{id:'u10-3',lv:'基礎',q:'兩家攤販各自選擇擺在夜市或校門口。這個賽局有幾個純策略納許均衡？',tb:'<table class="pm"><thead><tr><th>甲＼乙</th><th>夜市</th><th>校門口</th></tr></thead><tbody><tr><th>夜市</th><td>2，2</td><td>5，4</td></tr><tr><th>校門口</th><td>4，5</td><td>1，1</td></tr></tbody></table>',ans:2,tol:.01,unitLabel:'個',
 miss:[[1,'兩個人對調位置，結果也站得住。再檢查另一個角落。'],[0,'試試看(夜市，校門口)：甲改去校門口會從5變1，乙改去夜市會從4變2，沒有人想改。'],[4,'兩人擠在同一個地方時，任何一個人換位置都會更好，所以那兩格不是均衡。']],
 steps:['乙在夜市：甲去校門口得4，勝過2','乙在校門口：甲去夜市得5，勝過1','乙的情況對稱，也會選和甲不同的地方','兩個數字都被標到的是(夜市，校門口)和(校門口，夜市)，共2個'],
 trap:'找到一個就停。四格都要檢查完。'},
{id:'u10-4',lv:'應用',q:'找出這個賽局唯一的納許均衡。甲在均衡時的報酬是多少？',tb:'<table class="pm"><thead><tr><th>甲＼乙</th><th>左</th><th>右</th></tr></thead><tbody><tr><th>上</th><td>4，3</td><td>2，5</td></tr><tr><th>中</th><td>5，1</td><td>1，2</td></tr><tr><th>下</th><td>3，4</td><td>6，6</td></tr></tbody></table>',ans:6,tol:.01,unitLabel:'',
 miss:[[5,'5在(中，左)。甲選中時，乙選右得2，勝過左的1，乙會換，所以站不住。'],[4,'4在(上，左)。乙選左時，甲選中可以得5，甲會換。'],[2,'2在(上，右)。乙選右時，甲選下可以得6，甲會換。'],[1,'1在(中，右)。乙選右時，甲選下可以得6，甲會換。'],[3,'3在(下，左)。乙選左時，甲選中可以得5，甲會換。']],
 steps:['先看乙：甲選上，5＞3；甲選中，2＞1；甲選下，6＞4','不管甲怎麼選，乙選右都比較好，右是乙的優勢策略','既然乙會選右，甲比較2、1、6，選下','均衡是(下，右)，甲得6'],
 trap:'六格一格一格硬試。先找有沒有優勢策略，常常一步就解開。'},
{id:'u10-5',lv:'應用',q:'甲店賣出的杯數＝70−甲價＋0.5×乙價，每杯成本20元。乙店賣40元時，甲店的最佳價格是幾元？',ans:55,tol:.01,unitLabel:'元',
 miss:[[45,'你漏了乙價的部分：0.5×40＝20要加進去。'],[60,'60是兩家都做最佳回應時的均衡價格。題目給定乙賣40元。'],[90,'90是讓杯數變成0的價格，要和成本20取中間。'],[35,'成本要用加的：(20＋90)÷2，不是(90−20)÷2。']],
 steps:['杯數是0的價格：70＋0.5×40＝90元','利潤是0的兩個價格：成本20元，和90元','最高點在正中間：(20＋90)÷2＝55元','檢查：賣55元時，杯數35，利潤35×35＝1,225元；改賣54或56元都是1,224元'],
 trap:'用乙價當成自己的價格去比便宜。最佳回應看的是自己的利潤，不是贏過對方。'},
{id:'u10-6',lv:'應用',q:'兩家銀行考慮共用資料標準。都採用，各得5；只有一家採用，採用的得0，沒採用的得3；都不採用，各得3。這比較像哪一種賽局？',opts:['囚徒困境，因為單獨不採用總是比較好','猜硬幣，因為沒有穩定的結果','沒有策略問題，兩家一定都會採用','獵鹿賽局，都採用和都不採用都是均衡，關鍵是信任'],ans:3,
 why:['對方採用時，自己採用得5，勝過不採用的3，所以不採用不是優勢策略。','有穩定的結果，而且有兩個。','對方如果不採用，自己採用只得0，所以會擔心對方沒跟上。',''],
 steps:['對方採用：採用5＞不採用3，跟著採用','對方不採用：採用0＜不採用3，也不採用','兩個均衡：(採用，採用)和(不採用，不採用)','都採用對兩家都比較好，卡住的原因是怕對方沒做'],
 trap:'看到「合作沒發生」就說是囚徒困境。囚徒困境裡，就算確定對方會合作，自己還是想背叛；這裡不會。'},
{id:'u10-7',lv:'挑戰',q:'兩家店的條件相同：賣出的數量＝50−自己的價格＋0.4×對方的價格，每件成本10元。均衡價格是幾元？',ans:37.5,tol:.01,unitLabel:'元',
 miss:[[30,'30是對方價格為0時的最佳回應。均衡時對方也在定價。'],[60,'60是(50＋10)，還要除以(2−0.4)。'],[25,'你可能除以了2＋0.4。0.4p移到左邊要用減的。'],[42.857,'最佳回應是[10＋50＋0.4×對方價]÷2，除以2之後，0.4會變成0.2。']],
 steps:['最佳回應：p＝[10＋(50＋0.4×對方價)]÷2＝30＋0.2×對方價','條件相同，均衡時兩家價格一樣：p＝30＋0.2p','0.8p＝30','p＝37.5元','這和賽局頁Gibbons的公式(a＋c)÷(2−b)一致：60÷1.6＝37.5'],
 trap:'一開始就把兩家的價格設成一樣再求最大。要先各自做最佳回應，最後才讓兩個價格相等；先設一樣，算出來的是串通的價格。'},
{id:'u10-8',lv:'挑戰',q:'兩家店都不降價，各賺30；只有自己降價賺40，被降價的一方賺5；都降價各賺20。公會決定：不管對方怎麼做，降價的人罰F。F至少要多少，「都不降價」才會成為納許均衡？',ans:10,tol:.01,unitLabel:'',
 miss:[[15,'15是讓「不降價」變成優勢策略需要的罰款。題目只要求都不降價是均衡。'],[20,'只要讓偷降價不划算就好：40−F不超過30。'],[35,'要比較的是同一個人的兩個選擇：不降30和偷降40。']],
 steps:['假設對方不降價，自己不降得30','偷降價得40−F','不想偷降的條件：30≥40−F，所以F≥10','F＝10到15之間時，都降價也還是均衡；F超過15，不降價才變成優勢策略'],
 trap:'只算到「都不降價」成為均衡，就以為問題解決了。都降價可能還是另一個均衡，兩家不一定走得出來。'},
{id:'u10-9',lv:'挑戰',q:'兩個城市的人口、收入、店家數都一樣。甲市的店幾乎都收電子支付，乙市幾乎都不收。用賽局怎麼解釋最合理？',opts:['大家都收和大家都不收可能都是均衡，兩市停在不同的均衡','其中一個城市的店家不理性','理論預測只會有一種結果，所以資料一定有錯','乙市的店家在玩囚徒困境，收電子支付永遠吃虧'],ans:0,
 why:['','給定別人都不收、客人也不習慣用，自己不收可能就是最佳回應，沒有不理性。','均衡可以不只一個，同樣的條件出現不同結果並不矛盾。','別人都收的時候，自己收也划算，所以不是永遠吃虧。'],
 steps:['越多店收，客人越習慣用，每家店越想收','越少店收，客人越少用，每家店越不想收','所以有兩個均衡，停在哪一個可能取決於歷史','做研究時，不能看到結果不同，就認定兩市一定有某個沒量到的差異'],
 trap:'看到結果不同就一定要找出不同的原因。多重均衡時，相同的條件也能有不同的結果，第14單元會再談。'}
],
init(root) {
 const $ = i => root.querySelector('#' + i), tx = (x, y, t, a = 'middle', c = '') => `<text x="${x}" y="${y}" text-anchor="${a}" class="${c}">${t}</text>`;
 /* 報酬順序：[甲,乙]依(列0,欄0)(列0,欄1)(列1,欄0)(列1,欄1) */
 const G = [{s: ['不降價', '降價'], p: [3, 3, 0, 5, 5, 0, 1, 1], d: '兩家便當店決定要不要降價。'}, {s: ['投入', '觀望'], p: [4, 4, 0, 3, 3, 0, 3, 3], d: '兩個朋友決定要不要辭職一起創業。'}, {s: ['拉麵', '火鍋'], p: [3, 2, 0, 0, 0, 0, 2, 3], d: '兩人想一起吃飯，甲愛拉麵，乙愛火鍋。'}, {s: ['出正面', '出反面'], p: [1, -1, -1, 1, -1, 1, 1, -1], d: '兩人各出一枚硬幣，一樣算甲贏，不一樣算乙贏。'}, {s: ['讓', '不讓'], p: [2, 2, 1, 4, 4, 1, 0, 0], d: '兩台車在窄巷相遇，都不讓就卡死。'}];
 let g = 0, P = [...G[0].p], gs = Array(4).fill(false), k = 0;
 const br = () => { const u = (r, c, w) => P[(r * 2 + c) * 2 + w], A = [], B = []; for (const r of [0, 1]) for (const c of [0, 1]) { A.push(u(r, c, 0) >= u(1 - r, c, 0)); B.push(u(r, c, 1) >= u(r, 1 - c, 1)); } return {A, B, u, N: A.map((q, i) => q && B[i])}; };
 const build = () => { const s = G[g].s; $('u10d').textContent = G[g].d; $('u10m').innerHTML = `<thead><tr><th>甲＼乙</th><th>${s[0]}</th><th>${s[1]}</th></tr></thead><tbody>` + [0, 1].map(r => `<tr><th>${s[r]}</th>` + [0, 1].map(c => { const i = r * 2 + c; return `<td data-c="${i}"><span class="py"><input type="number" id="u10i${i * 2}" data-p="${i * 2}" min="-9" max="9" value="${P[i * 2]}" aria-label="甲${s[r]}、乙${s[c]}時甲的報酬"><input type="number" id="u10i${i * 2 + 1}" data-p="${i * 2 + 1}" min="-9" max="9" value="${P[i * 2 + 1]}" aria-label="甲${s[r]}、乙${s[c]}時乙的報酬"></span><button type="button" class="gs" data-g="${i}" aria-label="${s[r]}、${s[c]}是均衡"></button></td>`; }).join('') + '</tr>').join('') + '</tbody>'; paint(); };
 const paint = () => { const {A, B, u, N} = br(), s = G[g].s, nm = i => `(${s[i >> 1]}，${s[i & 1]})`; root.querySelectorAll('#u10p button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.k === g)); root.querySelectorAll('#u10k button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.k === k));
  $('u10m').querySelectorAll('td').forEach((t, i) => { t.classList.toggle('ne', !!k && N[i]); t.querySelectorAll('input').forEach((q, w) => q.classList.toggle('best', !!k && (w ? B : A)[i])); const b = t.querySelector('.gs'); b.setAttribute('aria-pressed', gs[i]); b.disabled = !!k; b.textContent = k ? (N[i] ? '均衡' : gs[i] ? '不是均衡' : '　') : gs[i] ? '我猜是均衡✓' : '是均衡嗎？'; });
  if (!k) { $('u10r1').innerHTML = '<p>勾選你認為是均衡的格子，可以不只一個，也可能一個都沒有。</p>'; return; }
  const E = [0, 1, 2, 3].filter(i => N[i]), ok = N.every((q, i) => q === gs[i]), any = gs.some(Boolean);
  const dm = [[0, 1].filter(r => [0, 1].every(c => u(r, c, 0) > u(1 - r, c, 0))), [0, 1].filter(c => [0, 1].every(r => u(r, c, 1) > u(r, 1 - c, 1)))], better = E.filter(i => [0, 1, 2, 3].some(j => P[j * 2] > P[i * 2] && P[j * 2 + 1] > P[i * 2 + 1]));
  $('u10r1').innerHTML = `<p>${any || !E.length ? (ok ? '<mark>找對了。</mark>' : '和答案不完全一樣。') : ''}${E.length ? `均衡：<b>${E.map(nm).join('、')}</b>` : '沒有純策略均衡，要用機率來玩（第11單元）'}</p>` + dm.map((q, w) => q.length ? `<p>${w ? '乙' : '甲'}的優勢策略是「${s[q[0]]}」</p>` : '').join('') + (better.length ? `<p>${better.map(nm).join('、')}雖然是均衡，但有別的結果對兩人都更好</p>` : ''); };
 $('u10p').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { g = +b.dataset.k; P = [...G[g].p]; gs = Array(4).fill(false); k = 0; build(); } });
 $('u10k').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { k = +b.dataset.k; paint(); } });
 $('u10m').addEventListener('input', e => { const i = e.target.dataset.p; if (i === undefined) return; const v = +e.target.value; if (e.target.value !== '' && isFinite(v)) { P[i] = Math.max(-99, Math.min(99, v)); paint(); } });
 $('u10m').addEventListener('click', e => { const b = e.target.closest('.gs'); if (b && !b.disabled) { gs[b.dataset.g] = !gs[b.dataset.g]; paint(); } });
 /* 差異化價格競爭：數量＝70−自己價＋b×對方價 */
 let T = [[90, 25]], turn = 0;
 const d2 = () => { const v = $('u10s'), W = v.clientWidth; if (!W) return; const b = +$('u10b').value, c = +$('u10c').value; $('u10b').nextElementSibling.textContent = b.toFixed(1); $('u10c').nextElementSibling.textContent = c + '元';
  const R = q => (c + 70 + b * q) / 2, ps = (70 + c) / (2 - b), S = Math.min(W - 46, 276), X = q => 38 + q / 110 * S, Y = q => 284 - q / 110 * 270, m = T[T.length - 1], pf = (p, q) => (p - c) * (70 - p + b * q);
  v.innerHTML = [0, 25, 50, 75, 100].map(q => `<line x1="38" x2="${X(110)}" y1="${Y(q)}" y2="${Y(q)}" class="grid"/>` + tx(32, Y(q) + 4, q, 'end') + tx(X(q), 301, q)).join('') + tx(0, 11, '乙價', 'start') + tx(X(110), 317, '甲價', 'end')
   + `<line x1="${X(R(0))}" y1="${Y(0)}" x2="${X(R(110))}" y2="${Y(110)}" class="pl"/><line x1="${X(0)}" y1="${Y(R(0))}" x2="${X(110)}" y2="${Y(R(110))}" class="pl dash"/>` + tx(X(R(12)) + 8, Y(12), '甲的最佳回應', 'start', 'b') + tx(X(1), Y(R(0)) + 20, '乙的最佳回應', 'start', 'b')
   + `<polyline points="${T.map(t => X(t[0]) + ',' + Y(t[1])).join(' ')}" class="pl thinl"/>` + `<rect x="${X(ps) - 7}" y="${Y(ps) - 7}" width="14" height="14" class="bar"/>` + `<circle cx="${X(m[0])}" cy="${Y(m[1])}" r="5.5" class="dot"/>`;
  const f = q => q.toFixed(1), co = (70 + c * (1 - b)) / (2 * (1 - b));
  $('u10r2').innerHTML = `<p>現在：甲<b>${f(m[0])}</b>元，乙<b>${f(m[1])}</b>元</p><p>均衡價格<b class="big">${f(ps)}</b>元</p><p>均衡時每家賺${Math.round(pf(ps, ps)).toLocaleString('en-US')}元。${b > 0 ? `兩家講好都賣${f(co)}元，每家可以賺${Math.round(pf(co, co)).toLocaleString('en-US')}元，但守不住。` : '兩家店完全不同，各賺各的，沒有競爭。'}</p>`; };
 const rs = () => { T = [[90, 25]]; turn = 0; d2(); };
 $('u10go').addEventListener('click', () => { const b = +$('u10b').value, c = +$('u10c').value, m = T[T.length - 1], R = q => (c + 70 + b * q) / 2; T.push(turn ? [m[0], R(m[0])] : [R(m[1]), m[1]]); turn = 1 - turn; d2(); });
 $('u10rs').addEventListener('click', rs); ['u10b', 'u10c'].forEach(i => $(i).addEventListener('input', rs));
 build(); const ro = new ResizeObserver(d2); ro.observe($('u10s'));
}
};
