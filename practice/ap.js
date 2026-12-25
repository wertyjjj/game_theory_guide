/* 附錄：統計講義14章。內容由統計學入門講義抽出 */
{
const C=[
{t:'統計學概論',plain:'統計學就是「從資料裡找答案」。我們通常沒辦法調查所有人（母體），只能調查一部分人（樣本），再用樣本去推論母體。',
pts:['<b>母體vs樣本</b>：全部對象vs實際抽到的那些。','<b>參數vs統計量</b>：描述母體的數字（μ、σ，通常未知）vs從樣本算出的數字（x̄、s）。','<b>敘述統計vs推論統計</b>：整理描述手上的資料vs用樣本推論母體。','<b>四種尺度</b>：名目（血型）、順序（滿意度）、區間（攝氏溫度，沒有絕對零點）、比率（身高、收入，有絕對零點）。'],
fx:[['母體平均數','μ'],['樣本平均數','x̄'],['母體標準差','σ'],['樣本標準差','s'],['樣本數／母體數','n／N']],
ex:['想知道台北上班族平均通勤時間，隨機訪問1,000人，算出平均42分鐘。哪個是母體、樣本、參數、統計量？','母體＝所有台北上班族；樣本＝這1,000人；參數＝全體真正的平均通勤時間μ（不知道）；統計量＝42分鐘（x̄）。'],
trap:['參數是固定但未知的，統計量會隨抽到誰而變動。這個「會變動」正是後面抽樣分配的起點。'],
q:[['「學生的學號」屬於哪種尺度？',['名目尺度','順序尺度','比率尺度'],0,'學號只是代號，大小沒有意義，不能比較或相加。'],['下列何者是「統計量」？',['全國成年人平均身高','抽樣500人算出的平均身高','全國人口數'],1,'從樣本算出來的才是統計量；另外兩個描述母體。']]},
{t:'敘述統計學',plain:'拿到一堆數字，先問兩件事：資料集中在哪裡（中心），以及有多分散（離散）。',
pts:['<b>集中趨勢</b>：平均數、中位數（排序後中間那個）、眾數（出現最多次）。','<b>離散程度</b>：全距、變異數、標準差、四分位距IQR＝Q3−Q1。','<b>偏態</b>：右偏（尾巴在右）時平均數＞中位數，例如收入。','<b>Z分數</b>：一個值離平均幾個標準差，可跨單位比較。'],
fx:[['樣本平均數','x̄ = Σxᵢ / n'],['樣本變異數','s² = Σ(xᵢ − x̄)² / (n − 1)'],['變異係數','CV = s / x̄'],['Z分數','z = (x − x̄) / s']],
ex:['資料：2、4、4、5、10。求平均數、中位數、眾數、標準差。','平均＝25÷5＝5；中位數＝4；眾數＝4。離差平方：9、1、1、0、25，加總36，s²＝36÷4＝9，s＝3。注意10這個極端值把平均拉得比中位數高。'],
trap:['樣本變異數除以n−1不是n：用x̄取代μ用掉一個自由度，除以n會低估。資料有極端值時，中位數比平均數更能代表「一般情況」。'],
q:[['某公司薪資呈右偏分配，下列何者最可能成立？',['平均數＜中位數','平均數＞中位數','平均數＝中位數'],1,'少數高薪者把平均數往右拉。'],['小明數學z＝1.5，英文z＝0.8，代表？',['數學原始分數一定比較高','數學在班上的相對位置比較好','兩科一樣好'],1,'Z分數比的是相對位置，不是原始分數。']]},
{t:'古典機率論',plain:'機率是0到1之間的數字，描述事情發生的可能性。這章學怎麼把複雜事件拆成簡單事件來算。',
pts:['<b>樣本空間S</b>：所有可能結果；<b>事件</b>是S的子集合。','<b>互斥</b>：不能同時發生，P(A∩B)＝0。','<b>獨立</b>：A發不發生不影響B的機率。','<b>條件機率與貝氏定理</b>：已知B發生後，重新評估A的機率。','<b>排列組合</b>：排列在乎順序，組合不在乎。'],
fx:[['加法法則','P(A∪B) = P(A) + P(B) − P(A∩B)'],['條件機率','P(A|B) = P(A∩B) / P(B)'],['獨立','P(A∩B) = P(A)·P(B)'],['貝氏定理','P(A|B) = P(B|A)P(A) / P(B)'],['組合','C(n,k) = n! / [k!(n−k)!]']],
ex:['某病盛行率1%。篩檢對患者有99%驗出陽性，對健康者有5%誤判陽性。驗出陽性，真的有病的機率？','P(陽)＝0.01×0.99＋0.99×0.05＝0.0099＋0.0495＝0.0594。P(病|陽)＝0.0099÷0.0594≈16.7%。因為健康的人太多，偽陽性的人數反而比較多。'],
trap:['互斥≠獨立。兩個機率都大於0的互斥事件一定不獨立：A發生了，B就不可能發生，這正是「有影響」。'],
q:[['P(A)＝0.3、P(B)＝0.4，A與B獨立，P(A∩B)＝？',['0.7','0.12','0'],1,'獨立時直接相乘：0.3×0.4＝0.12。'],['從5人選2人當代表（不分職位），有幾種選法？',['10','20','25'],0,'不在乎順序用組合：C(5,2)＝10。若分正副代表才是排列20。']]},
{t:'隨機變數',plain:'隨機變數就是把隨機結果「換成數字」的規則，例如擲骰子的點數。有了數字，就能算平均（期望值）和波動（變異數）。',
pts:['<b>離散型</b>：可以一個一個數（次數、人數），用機率質量函數pmf。','<b>連續型</b>：落在區間內（身高、時間），用機率密度函數pdf，機率＝曲線下面積。','<b>累積分配函數</b>F(x)＝P(X≤x)。','<b>期望值</b>：長期平均；<b>變異數</b>：離期望值的平均平方距離。'],
fx:[['期望值（離散）','E(X) = Σ x·p(x)'],['變異數','Var(X) = E(X²) − [E(X)]²'],['線性轉換','E(aX+b) = aE(X) + b'],['線性轉換','Var(aX+b) = a²Var(X)']],
ex:['擲一顆公正骰子，求點數的期望值與變異數。','E(X)＝(1+…+6)÷6＝3.5；E(X²)＝(1+4+9+16+25+36)÷6＝91/6；Var＝91/6−3.5²＝35/12≈2.92。'],
trap:['連續型隨機變數取到「某一個點」的機率是0，所以P(X≤a)＝P(X＜a)。另外Var(aX+b)裡的b會消失：大家同加一個數，分散程度不變。'],
q:[['Var(X)＝4，則Var(3X+5)＝？',['17','36','12'],1,'a²Var(X)＝9×4＝36，常數5不影響變異數。'],['身高屬於哪種隨機變數？',['離散型','連續型'],1,'身高可在區間內取任何值。']]},
{t:'多元隨機變數',plain:'真實世界的變數常常一起變動，例如讀書時數與成績。這章學怎麼描述兩個以上隨機變數的關係。',
pts:['<b>聯合分配</b>：X和Y同時取某值的機率。','<b>邊際分配</b>：只看其中一個，把另一個加總掉。','<b>條件分配</b>：已知Y＝y時X的分配。','<b>共變異數、相關係數</b>：衡量線性關係的方向與強度，ρ介於−1到1。','<b>條件期望值</b>E(Y|X)：已知X時Y的平均。迴歸其實就是在估計它，例如「教育年數＝16的人，平均薪資是多少」。'],
fx:[['共變異數','Cov(X,Y) = E(XY) − E(X)E(Y)'],['相關係數','ρ = Cov(X,Y) / (σₓσᵧ)'],['和的變異數','Var(X+Y) = Var(X) + Var(Y) + 2Cov(X,Y)'],['獨立','f(x,y) = fₓ(x)·fᵧ(y)'],['重複期望法則','E(Y) = E[E(Y|X)]']],
ex:['Var(X)＝4、Var(Y)＝9、Cov(X,Y)＝3。求ρ與Var(X+Y)、Var(X−Y)。','ρ＝3÷(2×3)＝0.5。Var(X+Y)＝4+9+6＝19；Var(X−Y)＝4+9−6＝7。'],
trap:['獨立⇒不相關，但不相關不一定獨立。例如X在−1、0、1等機率，Y＝X²，相關係數是0，但Y完全由X決定。只有在雙變量常態下兩者等價。'],
q:[['X、Y獨立，Var(X)＝2、Var(Y)＝3，Var(X−Y)＝？',['−1','5','1'],1,'獨立時Cov＝0，減法的變異數也是相加：2+3＝5。'],['ρ＝−0.9代表？',['幾乎沒關係','強烈的負向線性關係','X導致Y下降'],1,'接近−1是強負相關，但相關不代表因果。']]},
{t:'常用機率分配模型',plain:'很多現象有固定的「形狀」，統計學家把它們整理成現成模型。認出情境屬於哪個模型，就能直接套公式。',
pts:['<b>二項</b>：n次獨立試驗中成功幾次（每次成功率p）。','<b>超幾何</b>：不放回抽樣中抽到幾個目標。','<b>卜瓦松</b>：固定時間或空間內事件發生次數（客服來電）。','<b>常態</b>：鐘形對稱，最重要；<b>指數</b>：等待下一次事件的時間。'],
fx:[['二項 B(n,p)','E = np，Var = np(1−p)'],['卜瓦松 Poi(λ)','E = Var = λ'],['指數 Exp(λ)','E = 1/λ'],['常態標準化','Z = (X − μ) / σ ~ N(0,1)'],['常態經驗法則','±1σ≈68%、±2σ≈95%、±3σ≈99.7%']],
ex:['考試成績X~N(70, 10²)，超過85分的比例？','Z＝(85−70)÷10＝1.5，查表P(Z＞1.5)≈0.0668，約6.7%。'],
trap:['二項分配要求每次試驗獨立、成功率固定（抽出放回）。從小母體不放回抽樣時，要改用超幾何分配。'],
q:[['客服每小時平均接4通電話，每小時來電數最適合哪個分配？',['二項','卜瓦松','常態'],1,'固定時間內的事件次數→卜瓦松，λ＝4。'],['擲公正硬幣100次，正面次數的期望值與變異數？',['50與25','50與50','100與25'],0,'np＝50，np(1−p)＝25。']]},
{t:'抽樣方法與抽樣分配',plain:'每次抽樣算出的x̄都不一樣。把「所有可能樣本的x̄」畫成分配，就是抽樣分配，它是所有推論的地基。',
pts:['<b>抽樣方法</b>：簡單隨機、分層（先分組再各組抽）、群集（整群抽）、系統（每隔k個抽一個）。','<b>x̄的抽樣分配</b>：中心在μ，標準誤σ/√n，樣本越大越集中。','<b>中央極限定理CLT</b>：n夠大（常用n≥30）時，不管母體長怎樣，x̄近似常態。','<b>t、χ²、F分配</b>：都由常態樣本推導而來，後面檢定會用到。'],
fx:[['x̄的期望值','E(x̄) = μ'],['標準誤','SE = σ / √n'],['有限母體校正','× √[(N − n)/(N − 1)]'],['CLT','x̄ ≈ N(μ, σ²/n)']],
ex:['μ＝100、σ＝15，抽n＝36，求P(x̄＞104)。','SE＝15÷6＝2.5，Z＝(104−100)÷2.5＝1.6，P(Z＞1.6)≈0.0548。'],
trap:['CLT說的是「樣本平均數的分配」會變常態，不是樣本資料本身會變常態。下方模擬器可以親眼看到。'],
q:[['n從25增加到100，x̄的標準誤會？',['變成一半','變成1/4','不變'],0,'SE＝σ/√n，√100÷√25＝2，所以變一半。'],['先把學生依年級分組，再從各年級隨機抽，這是？',['群集抽樣','分層抽樣','系統抽樣'],1,'先分層再各層抽樣。群集是整群抽中後全部調查。']],sim:true},
{t:'點估計',plain:'用一個數字去猜母體參數，例如用x̄猜μ。問題是：什麼樣的猜法才算「好」？',
pts:['<b>估計量vs估計值</b>：公式（隨機變數）vs代入資料後的數字。','<b>不偏性</b>：平均來說猜得準，E(θ̂)＝θ。','<b>有效性</b>：都不偏時，變異數小的較好。','<b>一致性</b>：n越大越接近真值。','<b>求法</b>：動差法（樣本動差＝母體動差）、最大概似法MLE（讓觀察到的資料最可能出現）。'],
fx:[['偏誤','Bias = E(θ̂) − θ'],['均方誤','MSE = Var(θ̂) + Bias²'],['常見不偏估計量','x̄→μ，s²→σ²，p̂→p']],
ex:['擲一枚硬幣10次得到7次正面，正面機率p的MLE？','概似函數L(p)＝p⁷(1−p)³，取對數微分令為0：7/p−3/(1−p)＝0，得p̂＝0.7。'],
trap:['不偏不代表最好。有點偏誤但變異數小很多的估計量，MSE可能更低。另外s²不偏，但s對σ並不是不偏的。'],
q:[['估計量A不偏、變異數10；B偏誤1、變異數4，依MSE誰較好？',['A','B'],1,'MSE<sub>A</sub>＝10，MSE<sub>B</sub>＝4+1²＝5。'],['「n越大，估計量越接近真值」是哪個性質？',['不偏性','一致性','有效性'],1,'一致性描述的是大樣本行為。']]},
{t:'區間估計',plain:'點估計幾乎不可能剛好猜中，所以改給一個範圍，並附上「這種方法有多可靠」的信賴水準。',
pts:['<b>結構</b>：點估計 ± 臨界值 × 標準誤。','<b>σ已知或大樣本</b>用z；<b>σ未知且小樣本</b>（母體常態）用t，自由度n−1。','<b>母體比例</b>用p̂與常態近似。','<b>樣本數決定</b>：先定誤差界限E，再反推n。'],
fx:[['平均數（σ已知）','x̄ ± z<sub>α/2</sub> · σ/√n'],['平均數（σ未知）','x̄ ± t<sub>α/2, n−1</sub> · s/√n'],['比例','p̂ ± z<sub>α/2</sub> · √[p̂(1−p̂)/n]'],['所需樣本數','n = (z<sub>α/2</sub> · σ / E)²，無條件進位']],
ex:['n＝100，x̄＝50，s＝10，求μ的95%信賴區間；若要誤差在2以內需幾人？','大樣本用z：50±1.96×(10/10)＝(48.04, 51.96)。樣本數：(1.96×10÷2)²＝96.04→97人。'],
trap:['95%信賴區間不是「μ有95%機率在這區間」。μ是固定的，會變的是區間：重複抽樣做很多次，約95%的區間會套住μ。'],
q:[['其他不變，信賴水準從95%提高到99%，區間會？',['變窄','變寬','不變'],1,'臨界值從1.96變2.576，區間變寬。'],['要讓誤差界限減半，樣本數要變成幾倍？',['2倍','4倍','√2倍'],1,'E與1/√n成正比，E減半需要n×4。']]},
{t:'假說檢定',plain:'先假設「沒有差異」（H₀），再看資料是否極端到讓這個假設站不住腳。像法庭：無罪推定，證據夠強才定罪。',
pts:['<b>H₀與H₁</b>：H₀含等號，是想推翻的對象。','<b>型一錯誤α</b>：H₀為真卻拒絕；<b>型二錯誤β</b>：H₀為假卻沒拒絕；檢定力＝1−β。','<b>p值</b>：H₀為真時，得到這麼極端或更極端結果的機率。p＜α就拒絕H₀。','<b>五步驟</b>：設假說→定α→算檢定統計量→找臨界值或p值→下結論。'],
fx:[['單一平均數（σ已知）','z = (x̄ − μ₀) / (σ/√n)'],['單一平均數（σ未知）','t = (x̄ − μ₀) / (s/√n)，df = n − 1'],['單一比例','z = (p̂ − p₀) / √[p₀(1−p₀)/n]'],['檢定力','1 − β']],
ex:['廠商宣稱每包500克。抽25包，x̄＝492、s＝20，α＝0.05雙尾檢定。','t＝(492−500)÷(20/5)＝−2，df＝24，臨界值±2.064。|−2|＜2.064，不拒絕H₀：證據不足以說平均不是500克。'],
trap:['「不拒絕H₀」不等於「證明H₀為真」，只是證據不夠。p值也不是H₀為真的機率。'],
q:[['p值＝0.03、α＝0.05，結論？',['拒絕H₀','不拒絕H₀','接受H₁為真的機率是97%'],0,'p＜α就拒絕H₀；p值不能解讀成假說為真的機率。'],['其他不變，增加樣本數會讓檢定力？',['下降','上升','不變'],1,'標準誤變小，較容易偵測到真實差異。']],ext:true},
{t:'變異數分析',plain:'要比較三組以上的平均數（例如三種教學法的成績），ANOVA一次檢定「各組平均是否全部相等」。',
pts:['<b>想法</b>：比較「組間差異」與「組內差異」。組間遠大於組內，代表組別有影響。','<b>變異拆解</b>：SST＝SSB（組間）＋SSW（組內）。','<b>前提</b>：各組常態、變異數相等、樣本獨立。','<b>拒絕H₀後</b>只知道「至少一組不同」，要用事後比較（Tukey、Scheffé）找出是哪組。'],
fx:[['總變異拆解','SST = SSB + SSW'],['組間均方','MSB = SSB / (k − 1)'],['組內均方','MSW = SSW / (n − k)'],['檢定統計量','F = MSB / MSW']],
ex:['3組共30人，SSB＝120、SSW＝270，α＝0.05。','MSB＝120÷2＝60，MSW＝270÷27＝10，F＝6。F₀.₀₅(2,27)≈3.35，6＞3.35，拒絕H₀：至少有一組平均不同。'],
trap:['為何不兩兩做t檢定？3組要做3次，每次α＝0.05，至少犯一次型一錯誤的機率≈1−0.95³≈14.3%，錯誤率會膨脹。'],
q:[['ANOVA的F值很大代表？',['組內差異大','組間差異相對組內很大','各組平均相等'],1,'F＝組間÷組內，越大越傾向拒絕H₀。'],['4組共40人，組內自由度是？',['3','36','39'],1,'n−k＝40−4＝36。']]},
{t:'相關分析與線性迴歸',plain:'相關係數告訴你兩變數「一起變動」有多強；迴歸更進一步，畫一條線用X預測Y。這章是計量經濟學和機器學習共同的起點。',
pts:['<b>相關係數r</b>：−1到1，只看線性關係。','<b>最小平方法</b>：找讓殘差平方和最小的直線ŷ＝b₀＋b₁x。','<b>斜率b₁</b>：X增加1單位，Y平均變動b₁單位。','<b>判定係數R²</b>：Y的變異有多少比例被X解釋；簡單迴歸中R²＝r²。','<b>斜率檢定</b>：H₀: β₁＝0，用t檢定。','<b>縮寫提醒</b>：這份附錄的SSR是迴歸解釋的變異（regression），SSE是誤差的變異（error）。有些計量教材剛好相反，SSR指殘差變異（residual），SSE指解釋變異（explained）。看到縮寫先查作者的定義，再代公式。'],
fx:[['斜率','b₁ = Sxy / Sxx'],['截距','b₀ = ȳ − b₁x̄'],['判定係數','R² = SSR / SST = 1 − SSE/SST'],['斜率t檢定','t = b₁ / SE(b₁)，df = n − 2']],
ex:['x̄＝5、ȳ＝20、Sxy＝30、Sxx＝10，求迴歸線並預測x＝8。','b₁＝30÷10＝3，b₀＝20−3×5＝5，ŷ＝5＋3x。x＝8時ŷ＝29。'],
trap:['相關不等於因果。冰淇淋銷量和溺水人數正相關，是因為夏天（遺漏變數）。計量經濟學的因果推論就是在處理這個問題。'],
q:[['r＝0.8，簡單迴歸的R²＝？',['0.8','0.64','0.89'],1,'R²＝r²＝0.64，X解釋了Y變異的64%。'],['ŷ＝5＋3x中，3的意思是？',['x＝0時y＝3','x每增加1，y平均增加3','相關係數是3'],1,'斜率是邊際效果。']]},
{t:'卡方檢定與適合度檢定',plain:'資料是「類別次數」時（例如各選項幾人選），卡方檢定比較「觀察次數」和「理論上應有的次數」差多少。',
pts:['<b>適合度檢定</b>：資料是否符合某個分配（骰子是否公正）。','<b>獨立性檢定</b>：兩個類別變數有沒有關聯（性別與偏好）。','<b>齊一性檢定</b>：不同母體的比例是否相同。','<b>檢定一律右尾</b>，χ²越大差異越大。'],
fx:[['卡方統計量','χ² = Σ (O − E)² / E'],['適合度自由度','df = k − 1 − 估計參數個數'],['獨立性自由度','df = (r − 1)(c − 1)'],['獨立性期望次數','E = 列總和 × 行總和 / 總數']],
ex:['骰子擲60次，各面次數：5、8、9、8、10、20，α＝0.05檢定是否公正。','期望每面10次。χ²＝(25+4+1+4+0+100)÷10＝13.4，df＝5，臨界值11.07。13.4＞11.07，拒絕H₀：骰子不太公正。'],
trap:['每格期望次數最好≥5，太小時要合併類別，否則卡方近似不準。2×2表格樣本很小時可改用Fisher精確檢定。'],
q:[['3×4列聯表做獨立性檢定，自由度？',['12','6','11'],1,'(3−1)(4−1)＝6。'],['卡方檢定適用哪種資料？',['連續測量值','類別次數','排序等級'],1,'卡方處理的是各類別的次數。']]},
{t:'其他無母數統計方法',plain:'前面很多方法都假設母體常態。樣本小、分配怪、或資料只有排序時，就用不依賴分配假設的無母數方法，多半利用「等級（排名）」。',
pts:['<b>符號檢定</b>：只看差異是正是負。','<b>Wilcoxon符號等級檢定</b>：成對樣本，對應成對t檢定。','<b>Wilcoxon等級和／Mann-Whitney U</b>：兩獨立樣本，對應兩樣本t檢定。','<b>Kruskal-Wallis</b>：三組以上，對應ANOVA。','<b>Spearman等級相關</b>：對應Pearson相關；<b>連檢定</b>：檢查序列是否隨機。'],
fx:[['Spearman等級相關','r<sub>s</sub> = 1 − 6Σd² / [n(n² − 1)]'],['d','同一對象兩個排名的差'],['大樣本','多數檢定可用常態近似']],
ex:['5位選手兩位評審的排名差平方和Σd²＝4，求Spearman等級相關。','r<sub>s</sub>＝1−6×4÷(5×24)＝1−24/120＝0.8，兩位評審的看法相當一致。'],
trap:['無母數方法假設少，代價是母體真的常態時檢定力比有母數方法低。不是「比較安全就都用它」。'],
q:[['三組獨立樣本、資料明顯非常態，應該用？',['ANOVA','Kruskal-Wallis','卡方適合度'],1,'Kruskal-Wallis是ANOVA的無母數版本。'],['無母數方法主要用的資訊是？',['原始數值的平均','資料的等級或符號','母體變異數'],1,'把資料轉成排名或正負號，不需分配假設。']]}
];
const EXT=`<h3 class="lvl">延伸：把p值真正搞懂</h3><div class="two"><div>
<h3 class="ah4">一句話定義</h3><p>假如H₀是對的，光靠運氣抽到這麼極端或更極端的資料，機率有多大？p值越小，資料和H₀越對不上。p值大，只代表資料和H₀還算吻合。</p>
<h3 class="ah4">硬幣例子</h3><p>懷疑硬幣不公正，擲10次出現9次正面。假設H₀：正面機率0.5。在這個假設下，「9次或10次正面」的機率約1.1%，雙尾檢定要再加上同樣極端的「0次或1次正面」，合計約2.1%。這2.1%就是p值，小於α＝0.05，拒絕H₀。</p>
<h3 class="ah4">四個最常見的誤解</h3><ul>
<li><s>p＝0.03代表H₀為真的機率是3%</s>：p值是「假設H₀為真」才算得出來的，不能反過來說H₀為真的機率。</li>
<li><s>p＞0.05就證明H₀是對的</s>：只是證據不足，就像罪證不足不等於證明清白。</li>
<li><s>p值越小，效果越大</s>：樣本夠大時，微小差異也會很顯著。例如藥物只讓血壓降0.5，但樣本10萬人，p值仍可能小於0.001。效果大小要看估計值和信賴區間。</li>
<li><s>0.049和0.051天差地遠</s>：0.05只是慣例門檻，兩者的證據強度幾乎一樣。</li></ul>
<h3 class="ah4">p值和α的關係</h3><p>α是事前訂好的標準，代表你願意承擔多少型一錯誤的風險；p值是看了資料才算出來的。p＜α就拒絕H₀，所以H₀為真時，誤判拒絕的機率剛好是α。</p>
<h3 class="ah4">考試和讀論文</h3><p>考試沒有電腦時，多半用臨界值判斷，或查t表把p值夾在某個範圍內（例如0.05＜p＜0.10）。論文迴歸表上每個係數的p值，都在檢定H₀：係數＝0，也就是這個變數其實沒有影響。星號常見標法是*p＜0.1、**p＜0.05、***p＜0.01，以各期刊說明為準。</p>
</div>
<div class="simbox" style="align-self:start"><h3 class="simh">動手看：p值就是尾巴的面積</h3>
<div class="read" aria-live="polite"><p><b class="big" id="axp" style="margin-inline-start:0"></b> <span id="axv"></span></p></div>
<svg id="axs" class="chart" style="height:230px" role="img" aria-label="t分配曲線與p值面積"></svg>
<label class="sl"><span>t值</span><input type="range" id="axt" min="-4" max="4" step="0.05" value="-2"><output></output></label>
<label class="sl"><span>自由度</span><input type="range" id="axd" min="0" max="5" step="1" value="3"><output></output></label>
<div class="seg" id="axk" role="group" aria-label="檢定方向"><button type="button" data-k="2">雙尾</button><button type="button" data-k="r">右尾</button><button type="button" data-k="l">左尾</button></div>
<p class="sym">預設是上面例題：t＝−2、自由度24、雙尾，p≈0.057，比0.05大所以不拒絕。塗深色的部分就是p值；虛線是α＝0.05的臨界值，t超過虛線時，p值就會小於0.05。</p></div></div>`;
const W1={
1:'計量一直在區分「母體迴歸線」的參數β和用樣本算出的估計值β̂，就是這章的參數vs統計量。',
2:'實證論文的Table 1幾乎都是敘述統計表；跑迴歸前也要先看平均數、標準差和極端值。',
3:'條件機率是條件期望值E(Y|X)的前身；因果推論的「反事實」思考也從這裡出發。',
4:'期望值和變異數的運算規則，是推導OLS不偏性和標準誤的基本工具。',
5:'計量最重要的一章：OLS斜率就是Cov(X,Y)/Var(X)；條件期望值和獨立性是外生性假設的基礎。',
6:'常態分配是誤差項的經典假設，也是大樣本推論能成立的依據。',
7:'β̂本身也有抽樣分配。論文裡的標準誤、穩健標準誤、群聚標準誤，都在描述它。',
8:'OLS為什麼好用？因為在一定假設下它不偏又一致；內生性問題就是破壞了不偏性。',
9:'迴歸表上係數的信賴區間，就是本章公式換成β̂和它的標準誤。',
10:'迴歸表上每個係數的t值、p值和星號，都來自本章。',
12:'計量的正式起點：多元迴歸、控制變數、DID和IV都是從這條迴歸線延伸出去的。',
11:'迴歸的F檢定（多個係數同時為0）和ANOVA是同一套邏輯：把變異拆成「解釋得了」和「解釋不了」兩部分。',
13:'計量論文較少用，但做問卷或類別資料研究時會遇到。',
14:'計量論文少用，樣本很小或做穩健性檢查時偶爾出現。'};
const W2={
1:'母體和樣本，對應到「訓練資料」和「模型上線後遇到的新資料」；樣本有偏誤，模型到真實世界就會失準。',
2:'探索性資料分析（EDA）的主體：看分配、找離群值、處理偏態（例如對收入取log）。',
3:'貝氏定理是垃圾郵件過濾、樸素貝氏分類器的基礎；本章的篩檢例題，就是精確率與召回率問題的原型。',
4:'期望值就是「平均損失」的概念，訓練模型其實是在讓期望損失最小。',
6:'卜瓦松描述點擊數、來電數這類次數資料；常態分配是異常偵測（例如Z分數＞3）和許多模型的基礎。',
5:'相關係數用來篩選特徵、檢查共線性；共變異數矩陣是PCA降維的核心。',
7:'A/B測試要抽多少樣本、為什麼樣本大結果才穩，靠的都是抽樣分配和中央極限定理。',
9:'報告A/B測試結果要附信賴區間，例如「轉換率提升1.2%（95%信賴區間0.4%～2.0%）」。',
10:'A/B測試本質上就是假設檢定；同時測很多版本時，還要小心多重比較讓型一錯誤膨脹。',
13:'轉換率、點擊率這類「有／沒有」的資料常用卡方檢定比較，也用於篩選類別特徵。',
12:'線性迴歸是機器學習的第一個模型；R²、殘差、過度擬合的觀念都從這裡開始，再延伸到羅吉斯迴歸和正則化。',
8:'MSE＝變異數＋偏誤²，就是機器學習的「偏誤－變異權衡」；羅吉斯迴歸則是用最大概似法訓練的。',
11:'比較三個以上版本（A/B/C測試）時用得到，但實務上常改用迴歸處理。',
14:'資料嚴重偏態或樣本很少時可用；Spearman等級相關也常用在排名型資料。'};
const lg=x=>{const c=[76.18009172947146,-86.50532032941677,24.01409824083091,-1.231739572450155,.1208650973866179e-2,-.5395239384953e-5];let y=x,t=x+5.5;t-=(x+.5)*Math.log(t);let s=1.000000000190015;for(const k of c)s+=k/++y;return -t+Math.log(2.5066282746310005*s/x)};
const bcf=(a,b,x)=>{let qab=a+b,qap=a+1,qam=a-1,c=1,d=1-qab*x/qap;if(Math.abs(d)<1e-30)d=1e-30;d=1/d;let h=d;for(let m=1;m<=200;m++){const m2=2*m;let aa=m*(b-m)*x/((qam+m2)*(a+m2));d=1+aa*d;if(Math.abs(d)<1e-30)d=1e-30;c=1+aa/c;if(Math.abs(c)<1e-30)c=1e-30;d=1/d;h*=d*c;aa=-(a+m)*(qab+m)*x/((a+m2)*(qap+m2));d=1+aa*d;if(Math.abs(d)<1e-30)d=1e-30;c=1+aa/c;if(Math.abs(c)<1e-30)c=1e-30;d=1/d;const del=d*c;h*=del;if(Math.abs(del-1)<3e-12)break}return h};
const bi=(a,b,x)=>{if(x<=0)return 0;if(x>=1)return 1;const bt=Math.exp(lg(a+b)-lg(a)-lg(b)+a*Math.log(x)+b*Math.log(1-x));return x<(a+1)/(a+b+2)?bt*bcf(a,b,x)/a:1-bt*bcf(b,a,1-x)/b};
const two=(t,v)=>bi(v/2,.5,v/(v+t*t));
const pdf=(t,v)=>Math.exp(lg((v+1)/2)-lg(v/2))/Math.sqrt(v*Math.PI)*Math.pow(1+t*t/v,-(v+1)/2);
const crit=(v,a)=>{let lo=0,hi=20;for(let i=0;i<60;i++){const m=(lo+hi)/2;if(two(m,v)>a)lo=m;else hi=m}return(lo+hi)/2};
const UNIT = {3: [13], 4: [1], 5: [1], 7: [2], 8: [2], 9: [3], 10: [3], 12: [4]}, $ = i => document.getElementById(i);
let api, root;
const html = `<style>
#a .axl{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));border-top:1.5px solid var(--ink);background:var(--bg)}
#a .axl a{display:flex;height:100%;gap:10px;min-height:46px;align-items:center;padding:6px 10px;text-decoration:none;font-weight:500;font-size:15.5px;line-height:1.35;border-bottom:1px solid var(--line)}#a .axl a:hover{background:var(--acc);color:var(--accink)}
#a .axl li{margin:0}#a .axl b{flex:none;width:2em}
#a .axf td{vertical-align:top}#a .axf td:first-child{color:var(--mute);width:36%;padding-inline-start:0}#a .axf td:last-child{font-family:"Cambria Math","STIX Two Math","Times New Roman",serif;font-size:17px;overflow-wrap:anywhere}
#a .axb{border-inline-start:4px solid var(--acc);padding-inline-start:14px;margin:14px 0}
#a .ah4{font-size:17px;margin:18px 0 4px}#a h2 small{display:block;font-size:14px;font-weight:500;color:var(--mute);margin-bottom:4px}
#a .axh{display:flex;align-items:flex-end;gap:2px;height:180px;border-bottom:1.5px solid var(--ink);margin-top:12px}#a .axh i{flex:1;background:var(--acc);border:1px solid var(--ink);border-bottom:0}
#a .axq{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 40px;margin-top:10px}#a s{text-decoration-thickness:1.5px}
@media(max-width:760px){#a .axq{grid-template-columns:minmax(0,1fr)}}@media(max-width:430px){#a .axl a{padding-inline:4px;gap:4px;font-size:15px}}
</style>
<header class="hero unithero"><div class="wrap"><div><h1>附錄<br>統計講義</h1><p>做題時忘了統計觀念，就回來這裡查。共14章，每章有白話說明、公式、例題、常見陷阱和兩題小測驗。<mark>不必從頭讀，單元裡的「統計4」這類來源會直接帶你到那一章</mark>。</p><div class="bar2"><i></i></div><p class="ps sym"></p><p class="sym">這裡的小測驗只幫你確認懂了沒，不計入126題，也不會排進錯題複習。</p></div>
<ol class="axl">${C.map((c, i) => `<li><a href="#a${i + 1}"><b>${i + 1}</b><span>${c.t}</span></a></li>`).join('')}</ol></div></header>
${C.map((c, i) => { const n = i + 1; return `<section id="a${n}"><div class="wrap"><h2><small>附錄・統計${n}</small>${c.t}</h2><p class="intro">${c.plain}</p>
<div class="two"><div><ul>${c.pts.map(p => `<li>${p}</li>`).join('')}</ul>
<p class="sym"><b>計量用在哪</b>　${W1[n]}</p><p class="sym"><b>資料分析用在哪</b>　${W2[n]}</p>${UNIT[n] ? `<p>${UNIT[n].map(u => `<a href="#u${u}">到第${u}單元練習</a>`).join('、')}</p>` : ''}</div>
<div><h3>關鍵公式與符號</h3><table class="axf">${c.fx.map(f => `<tr><td>${f[0]}</td><td>${f[1]}</td></tr>`).join('')}</table>
<div class="axb"><h3>例題</h3><p>${c.ex[0]}</p><p>${c.ex[1]}</p></div><div class="note"><b>常見陷阱</b>${c.trap[0]}</div></div></div>
${c.sim ? `<div class="simbox" style="margin-top:20px"><h3 class="simh">動手看：中央極限定理模擬器</h3><p class="sym">選一個母體形狀和樣本數n，會抽2,000次樣本，把每次的x̄畫成直方圖。</p><div class="seg" id="axm" role="group" aria-label="母體形狀"><button type="button" data-k="u">均勻</button><button type="button" data-k="e">右偏</button><button type="button" data-k="b">兩極</button></div><label class="sl"><span>樣本數n</span><input type="range" id="axn" min="0" max="5" value="0"><output></output></label><button type="button" class="btn go" id="axg">重新抽樣</button><div class="axh" id="axh" role="img" aria-label="樣本平均的直方圖"></div><p class="sym" id="axr" aria-live="polite"></p></div>` : ''}
${c.ext ? EXT : ''}
<h3 class="lvl">小測驗</h3><div class="axq">${c.q.map((q, k) => `<div class="q" data-k="a${n}-${k}" data-a="${q[2]}"><p>${k + 1}. ${q[0]}</p><div class="opts">${q[1].map(o => `<button type="button">${o}</button>`).join('')}</div><div class="fb" hidden><b></b><p>${q[3]}</p></div></div>`).join('')}</div>
<p style="margin-top:20px"><button type="button" class="btn rd" data-n="${n}"></button> <a class="btn" href="#a">回附錄目錄</a></p></div></section>`; }).join('')}
<section><div class="wrap"><p class="sym">章節架構參考：張翔《提綱挈領學統計》第十版，大碩教育。講解、例題與測驗為另行撰寫的入門內容，不是書中原文；考研究所請搭配原書與歷屆試題。查表值皆取常用近似值（例如z<sub>0.025</sub>＝1.96）。</p></div></section>`;
const paint = () => { if (!root) return; const S = api.S(); let k = 0;
 root.querySelectorAll('.rd').forEach(b => { const n = b.dataset.n, r = S.read['a' + n], on = !!(r && r.on); if (on) k++; b.setAttribute('aria-pressed', on); b.textContent = on ? '已讀✓' : '標記已讀'; root.querySelector(`.axl a[href="#a${n}"] b`).textContent = n + (on ? '✓' : ''); });
 root.querySelector('.bar2 i').style.width = k / 14 * 100 + '%'; root.querySelector('.ps').textContent = `已讀${k}/14章`;
 root.querySelectorAll('.q').forEach(q => { const r = S.q[q.dataset.k], a = +q.dataset.a, f = q.querySelector('.fb'); f.hidden = !r; if (!r) return;
  q.querySelectorAll('.opts button').forEach((b, i) => { b.className = i === a ? 'r' : i === r.a ? 'w' : ''; }); f.classList.toggle('ok', r.a === a); f.querySelector('b').textContent = r.a === a ? '答對了' : '還不對'; }); };
const press = (box, k) => box.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k));
const init = (m, x) => { api = x; root = m; m.innerHTML = html;
 m.addEventListener('click', e => { const o = e.target.closest('.opts button'), r = e.target.closest('.rd'), S = api.S();
  if (o) { const q = o.closest('.q'), a = [...o.parentNode.children].indexOf(o); S.q[q.dataset.k] = {a, ok: a === +q.dataset.a, t: Date.now()}; }
  else if (r) { const k = 'a' + r.dataset.n; S.read[k] = {on: !(S.read[k] && S.read[k].on), t: Date.now()}; } else return;
  api.save(); paint(); });
 /* 中央極限定理 */
 const NS = [1, 2, 5, 10, 30, 50], R = Math.random, D = {u: R, e: () => -Math.log(1 - R()), b: () => { const v = R() ** 3 * .5; return R() < .5 ? v : 1 - v; }}; let pop = 'e';
 const run = () => { const n = NS[+$('axn').value], M = [], hi = pop === 'e' ? (n === 1 ? 5 : 3) : 1, h = Array(36).fill(0); press($('axm'), pop); $('axn').parentNode.querySelector('output').textContent = n;
  for (let r = 0; r < 2000; r++) { let s = 0; for (let j = 0; j < n; j++) s += D[pop](); M.push(s / n); } M.forEach(v => h[Math.min(35, Math.floor(v / hi * 36))]++); const mx = Math.max(...h);
  $('axh').innerHTML = h.map(c => c ? `<i style="height:${(c / mx * 100).toFixed(1)}%"></i>` : '<i style="border:0;height:0"></i>').join('');
  const u = M.reduce((a, b) => a + b, 0) / 2000, sd = Math.sqrt(M.reduce((a, b) => a + (b - u) ** 2, 0) / 1999);
  $('axr').textContent = `2,000個x̄的平均＝${u.toFixed(3)}，標準差＝${sd.toFixed(3)}。n越大，直方圖越像鐘形、也越窄（標準誤＝σ/√n）。`; };
 $('axg').onclick = run; $('axn').oninput = run; $('axm').onclick = e => { const b = e.target.closest('button'); if (b) { pop = b.dataset.k; run(); } }; run();
 /* p值 */
 const DF = [5, 10, 15, 24, 30, 100], sv = $('axs'); let tail = '2';
 const draw = () => { const t = +$('axt').value, v = DF[+$('axd').value], p2 = two(t, v), p = tail === '2' ? p2 : (tail === 'r') === (t >= 0) ? p2 / 2 : 1 - p2 / 2;
  press($('axk'), tail); $('axp').textContent = p < .001 ? 'p＜0.001' : 'p＝' + p.toFixed(3); $('axv').textContent = p < .05 ? 'p＜0.05，拒絕H₀' : 'p≥0.05，不拒絕H₀';
  $('axt').parentNode.querySelector('output').textContent = (t < 0 ? '−' : '') + Math.abs(t).toFixed(2); $('axd').parentNode.querySelector('output').textContent = v;
  const W = sv.clientWidth, H = 230; if (!W) return; const X = x => 10 + (x + 4.5) / 9 * (W - 20), Y = y => H - 26 - y / (pdf(0, v) * 1.12) * (H - 60);
  const ln = (a, b) => Array.from({length: 121}, (_, i) => { const x = a + (b - a) * i / 120; return X(x).toFixed(1) + ',' + Y(pdf(x, v)).toFixed(1); }).join('L'), ar = (a, b) => `<path class="tail" d="M${X(a)},${Y(0)}L${ln(a, b)}L${X(b)},${Y(0)}Z"/>`, q = Math.abs(t);
  const c = crit(v, tail === '2' ? .05 : .1), cs = tail === '2' ? [-c, c] : tail === 'r' ? [c] : [-c];
  sv.innerHTML = (tail === '2' ? ar(-4.5, -q) + ar(q, 4.5) : tail === 'r' ? ar(t, 4.5) : ar(-4.5, t)) + `<path class="cur" d="M${ln(-4.5, 4.5)}"/><line class="ax" x1="10" x2="${W - 10}" y1="${Y(0)}" y2="${Y(0)}"/>` + cs.map(k => `<line class="zero" x1="${X(k)}" x2="${X(k)}" y1="${Y(0)}" y2="26"/>`).join('') + `<line class="l1" x1="${X(t)}" x2="${X(t)}" y1="${Y(0)}" y2="${Y(pdf(t, v)) - 10}"/><line class="l2" x1="${X(t)}" x2="${X(t)}" y1="${Y(0)}" y2="${Y(pdf(t, v)) - 10}"/>` + [-4, -2, 0, 2, 4].map(k => `<text x="${X(k)}" y="${H - 7}" text-anchor="middle">${k < 0 ? '−' + -k : k}</text>`).join('') + `<text x="${W - 10}" y="15" text-anchor="end">虛線：臨界值${tail === '2' ? '±' : tail === 'l' ? '−' : ''}${c.toFixed(3)}</text>`; };
 $('axt').oninput = $('axd').oninput = draw; $('axk').onclick = e => { const b = e.target.closest('button'); if (b) { tail = b.dataset.k; draw(); } }; new ResizeObserver(draw).observe(sv); draw(); paint(); };
window.AX = {init, paint};
}
