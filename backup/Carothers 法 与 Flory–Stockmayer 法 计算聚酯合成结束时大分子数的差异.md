## 1/ 情景定义

 1. 二元醇分子数 $$O_2$$, 三元醇分子数 $$O_3$$, 二元酸分子数 $$A_2$$, 三元酸分子数 $$A_3$$

 2. 羟基过量

 3. 三元醇与三元酸不会同时存在，一个配方只会有一种三元单体

## 2/ 统一记号

|符号  |定义  |
| --- | --- |
|$$E_{OH}=2O_2+3O_3$$  |羟基官能团总数  |
|$$E_A=2A_2+3A_3$$  |羧基官能团总数  |
|羟基过量  |$$E_{OH}>E_A$$，不过量侧 = 羧基​  |
|$$r=E_A/E_{OH}<1$$  |两类官能团数之比  |
|$$N_0=O_2+O_3+A_2+A_3$$  |起始单体总分子数  |
|$$p$$  |羧基（不过量侧）反应程度；羟基侧反应程度  $$=rp$$  |
|$$B=E_A p$$  |成键数（每键消耗 1 COOH \+ 1 OH）  |
|$$N_t=N_0-B=N_0-E_A p$$  |合成结束时大分子数  |
|$$X_n=N_0/N_t=2/(2-fp)$$  |数均聚合度（单体分子数/大分子数口径）  |

## 3/ 计算步骤

1. Carothers 法：8 步

|Carothers 法  |说明  |计算公式  |
| --- | --- | --- |
|Step 1　官能团计数，确认不过量侧  |算 $$E_{OH}$$、$$E_A$$，验证 $$E_{OH}>E_A$$。由此确定不过量组分为羧基，后续 $$p$$ 一律按羧基反应程度定义；也可先算 $$r=E_A/E_{OH}$$  |  |
|Step 2　起始分子数  |  |$$N_0=O_2+O_3+A_2+A_3$$  |
|Step 3　平均官能度<br>（两个都要算，别混）  |**修正平均官能度**（Carothers 非等当量体系专用）：取"不过量组分官能团总数的两倍除以总分子数"，通常＜2     | $$f=\frac{2E_A}{N_0}$$ |
|  |**真实平均官能度**（总官能团数/总分子数），＞2说明体系结构上具支化能力，但被羟基过量压回不凝胶区  |$$f_{\rm real}=\frac{E_{OH}+E_A}{N_0}$$  |
|Step 4　Carothers 凝胶点  |该法把凝胶点定义为 $$X_n\to\infty$$（即 $$N_t\to0$$） 。由 $$X_n=2/(2-fp)$$ 令分母为零：（这正是教材 $$p_c=2/\bar f$$ 的形式 ）  |$$p_c^{\rm (C)}=\frac{2}{f}=\frac{N_0}{E_A}$$  |
|Step 5　定终点转化率 $$p_{\rm end}$$  |若 $$p_c^{\rm (C)}>1$$：物理上不可达，Carothers 判定不凝胶，$$p_{\rm end}$$ 由工艺决定（酸值/粘度终点，$$p_{\rm end}\le1$$）<br>若 $$p_c^{\rm (C)}\le1$$：必须提前终止，$$p_{\rm end}<p_c^{\rm (C)}$$，留安全系数（Carothers 法本就高估 $$p_c$$，必须再加余量 ）
  |Step 6　成键数  |  | $$B=E_A\,p_{\rm end}$$ |
|Step 7　**合成结束时大分子数**  |  |$$N_t=N_0-E_A\,p_{\rm end}$$ |
|Step 8　自洽校验  |  |$$X_n=\frac{N_0}{N_t}=\frac{1}{1-E_Ap_{\rm end}/N_0}=\frac{2}{2-f\,p_{\rm end}}$$  |

2. Flory–Stockmayer 法：8 步
**Flory 统计法的适用条件**——"只适用于有一种多官能团单体参与反应的场合；两种多官能团单体参与体系不再适合" 。

|Flory–Stockmayer 法  |说明  |计算公式  |
| --- | --- | --- |
|Step 1　识别支化单元及其所在侧  |$$f_b=3$$，且只有一种：<br>情形 I， 支化单元：三元醇，支化单元所在测：羟基侧（过量侧）<br>情形 II，支化单元：三元酸，支化单元所在测：羧基侧（过量侧）
  |Step 2　基团比与两类反应程度  |  | $$r=\frac{E_A}{E_{OH}}<1,\qquad p_{\text{羧基}}=p,\qquad p_{\text{羟基}}=rp$$ |
|Step 3　支化单元分率 $$\rho$$  |$$\rho$$ = 支化单元所带官能团占其所在那一侧全部同类官能团的比例<br>两种情形代入同一个 $$\alpha$$ 式都成立（见下），因为路径只是把"哪一侧算 A 类"对调了。  |$$\rho=\begin{cases}\dfrac{3O_3}{E_{OH}}=\dfrac{3O_3}{2O_2+3O_3}, & \text{情形 I}\\[2ex]\dfrac{3A_3}{E_A}=\dfrac{3A_3}{2A_2+3A_3}, & \text{情形 II}\end{cases}$$  |$$\alpha$$ 定义为"从支化单元上某一基团出发，经一条链到达另一个支化单元的概率" 。按路径展开（以情形 I 为例）：支化单元上的 OH 反应（$$rp$$）→ 接二元酸 → 二元酸另一 COOH 反应（$$p$$）→ 接某个 OH → 该 OH 属于支化单元的概率为 $$\rho$$，否则以 $$(1-\rho)$$ 继续延伸<br>这就是 Flory 原式（$$\rho$$ 为属于支化单元的活性基团分率、$$r$$ 为两类基团数之比） 。情形 II 把 $$rp$$ 与 $$p$$ 的次序对调，乘积仍是 $$rp^2$$，形式不变。  |$$\alpha=\frac{r p^2\rho}{1-r p^2(1-\rho)}$$  |
|Step 5　临界支化系数  |$$f=3$$ 体系"凝胶化恰好发生在半数官能团反应时"这句通俗说法，指 $$\alpha_c=0.5$$ 而非 $$p_c=0.5$$ ；一般式 $$\alpha_c=1/(f-1)$$ 由 Flory 统计法导出  |$$\alpha_c=\frac{1}{f_b-1}=\frac{1}{3-1}=0.5$$  |
|Step 6　解临界转化率  |令 $$\alpha=\alpha_c$$：$$2rp^2\rho=1-rp^2(1-\rho)\ \Longrightarrow\ rp^2(1+\rho)=1$$<br>若 $$p_c^{\rm (F)}>1$$，则即使 $$p\to1$$ 也达不到 $$\alpha_c$$，该配方在可达范围内不凝胶。  |$$p_c^{\rm (F)}=\frac{1}{\sqrt{r(1+\rho)}}$$|
|Step 7　定终点转化率  |即用实时酸值/羟值把反应摁在凝胶点前终止 。  |$$p_{\rm end}=\min\big(p_{\rm 工艺终点},\ p_c^{\rm (F)}-\Delta\big)$$  |
|Step 8　**合成结束时大分子数**  | 若取"刚好逼近凝胶点"作为终点，则可直接写出显式解：<br>$$N_{t,{\rm gel}}=N_0-\frac{E_A}{\sqrt{r(1+\rho)}}$$ | $$B=E_Ap_{\rm end}$$<br>$$N_t=N_0-E_A\,p_{\rm end}$$ | 

## 4/ 两者的对比

1. Carothers 法的结构性缺陷：在 $$p_c$$ 处 $$N_t=N_0-E_A(N_0/E_A)=0$$，即凝胶点对应"分子数归零"。所以它无法给出提前终止时的有限 $$N_t$$，$$p_{\rm end}$$ 只能外部指定。教材常见的另一写法 $$X_n=(1+r)/(1+r-2rp)$$ 是"结构单元/分子"口径，含三元单体时单元数定义不同，$$N_t$$ 会差一个因子，建议统一用上面的成键计数口径。

2. Flory 法相对 Carothers 的实质优势：在 $$p_c$$ 处给出有限的​ $$N_t$$，能直接回答"提前结束终点时体系里还剩多少条大分子"，而 Carothers 在那里给的是 0。
3. 在纯理论计算、且Carothers 法和Flory 法都判定 $$p_c>1$$（即物理可达范围内不凝胶）的前提下，若都取终点转化率 $$p_{\rm end}=1$$，则两法算出的合成结束时大分子数 $$N_t$$ 完全相同。
原因如下：
设初始总分子数
$$N_0=O_2+O_3+A_2+A_3$$
羟基过量，酸为限量组分，酸官能团总数
$$E_A=2A_2+3A_3$$
每个酯化键消耗 1 个酸基、1 个羟基，并使体系分子数减少 1。故成键数 $$=E_A p$$，于是
$$N_t=N_0-E_A p$$
这是质量守恒/成键计数层面的通用式，与用 Carothers 还是 Flory 无关。
当 $$p_{\rm end}=1$$：
$$N_t=N_0-E_A$$
**Carothers 法**：用 $$X_n=N_0/(N_0-E_Ap)$$，令 $$X_n\to\infty$$ 得 $$p_c=2/\bar f$$。若 $$p_c>1$$，说明即使 $$p=1$$ 也不发散，终点只能取 $$p=1$$，代入即得上式。
**Flory 法**：用支化概率 $$\alpha=rp^2\rho/[1-rp^2(1-\rho)]$$，令 $$\alpha=\alpha_c=1/(f-1)$$ 解 $$p_c$$。若 $$p_c>1$$，同样说明 $$p\le1$$ 内不凝胶，终点取 $$p=1$$，成键数仍是 $$E_A$$，分子数仍是 $$N_0-E_A$$。
所以只要**终点转化率都取 1、且都按“每成一键分子数减一”的理想无环假设**，两法给出的 $$N_t$$ 必然一致：
$$N_t^{\text{Carothers}}(p=1)=N_t^{\text{Flory}}(p=1)=N_0-E_A$$
差别只出现在：
a. 若某法 $$p_c\le1$$，则终点被截在 $$p_c$$ 附近，$$N_t$$ 不同；
b. 实际体系有分子内环化，真实 $$N_t>N_0-E_Ap$$，两法都只是理想上限；
c. 后期真空脱过量多元醇会改变 $$N_0$$ 有效值，属于工艺修正，不是两法理论差异。
✅ 结论：理论上 $$p_c>1$$ 且同取 $$p_{\rm end}=1$$ 时，两法 $$N_t$$ 一致。

## 5/ 必须标注的三个边界

1. $$N_t=N_0-E_Ap$$ 是下限，不是精确值。​ 该式假设"每形成一个键，分子数减 1"。Flory 明确指出 Carothers 失败的原因正是"一个键可以分子内形成——连接同一个已然庞大的支化分子的两个部分，这会形成一个环，消耗了活性基团却没有减少分子数量" 。所以实际
$$N_t\ \ge\ N_0-E_A p_{\rm end}$$
稀释会加剧分子内环化、推高凝胶点转化率甚至阻止宏观凝胶
2. $$p_c>1$$ 的处理。​ 一些聚酯配方中 $$\alpha$$ 在 $$p=1$$ 处仍小于 0.5，表示凝胶点物理不可达，此时 Step 7 直接取 $$p_{\rm end}\le1$$，不要硬套 $$p_c^{\rm(F)}$$ 到成键计数里。
3. 别把 $$\alpha_c=0.5$$ 当成转化率判据。​ Flory 法算的是"支化概率达到临界"，$$p_c$$ 需由 $$\alpha(p)$$ 反解；Carothers 法算的是"聚合度发散"，$$p_c=2/f$$。两者数值相近但含义不同，混用会导致安全系数取错方向。

## 6/ 扩展阅读：其他高分子反应统计理论

**绝大多数理论的输出是凝胶点 **$p_c$**、重均分子量 **$M_w$**、链长分布或溶胶分数，**$N_t$** 属于数均一阶矩，通常不是它们的直接目标**。所以分类不该按"哪个理论更准"，而该按"它怎么给 $N_t$"来分——这也正好对应 Macosko 与 Miller 1976 年那篇经典论文对自家方法的定位：Flory–Stockmayer 是"**先算出所有物种的分布，再由分布算平均性质**"，而他们的方法是"**直接算平均性质**" 。

由此分成四条路线：

| 路线 | 核心做法 | $N_t$ 怎么来 |
| --- | --- | --- |
| A 显式分布 | 求链长分布 $n_x$ | 零阶矩 $N_t=\sum_x n_x$ |
| B 直接平均量 | 求 $X_n$、$X_w$、凝胶点 | $N_t=N_0/X_n$（**仅当给了 **$X_n$） |
| C 分布动力学 | 群体平衡/速率方程随时间演化 | 直接输出 $N(t)$，取 $t_{\rm end}$ |
| D 数值模拟 | 显式跟踪每一个分子 | 直接数出 $N_t$，含环化 |

下面逐条给计算路径，并标出哪些真正改变 $N_t$。


### 路线 A：显式分布族

#### A1　Flory–Stockmayer 分布 / Stockmayer 方程

**路径**：写出含 $f$ 与转化率 $p$ 的分子量分布函数 $n_x(p)$ → 取零阶矩得分子数、一阶矩得结构单元数 → $X_n=\sum x n_x/\sum n_x$ → $N_t=N_0/X_n$。

这是"由分布反推 Nt"最正统的做法。后来 Cameron (2025) 扩展 Miller–Macosko 理论时，正是**用 Stockmayer 方程的输出做验证基准**，包括支化与线型两步缩聚、以及预凝胶态的多分散反应物体系 。

#### A2　Jacobson–Stockmayer 环链平衡理论

专门处理**环化**。经典环链平衡给出环分布 $X_n\sim n^{-5/2}$；作为对照，逐步开环扩链聚合给出 $n^{-3/2}$，且高转化率下其数均聚合度约为等价线型体系的平方根、不随稀释增加 。

这条对当前情景特别有意义：前面几轮反复说"$N_t=N_0-E_Ap$ 是下限、环化使真实 $N_t$ 更大"——Jacobson–Stockmayer 就是把"环化消耗官能团却不减少分子数"这一项**解析化**的理论，可直接给出 $N_t$ 的环化修正量级。


### 路线 B：直接平均量族（比 Carothers/Flory 更精细）

《高分子通报》对"高分子反应统计理论"谱系有完整梳理：始于 Flory 与 Stockmayer，此后依次出现 **Good 的随机支化方法 → 唐敖庆、江元生的直解动力学方程方法 → Gordon 的概率生成函数方法 → Fukui 与 Yamabe 的连接图法 → Miller 与 Macosko 的条件概率方法 → 统计热力学方法**；该体系以反应程度为序参量，把动力学与热力学条件映射为数均、重均、Z 均分子量及均方回转半径等平均量随 $p$ 的变化 。

#### B1　Good 随机支化过程（Galton–Watson 分支过程）

最底层的概率模型：把一个单体看作顶点、已反应官能团看作后代，用**概率生成函数 (pgf)** 描述"从一个随机顶点出发能长出的树"。凝胶点即分支过程存活概率非零的临界条件。Gordon 的级联理论就是把它标准化到聚合体系上。

#### B2　Gordon 级联过程理论（cascade theory）

**路径**：构造各类型单体的 pgf（基本形式 $(1-\alpha)\theta_1+\alpha\theta_2$，$\alpha$ 衡量某官能度的转化）→ 用 pgf 复合/级联求各阶矩 → **直接得到数均与重均分子量、凝胶点、溶胶分数，无需显式写出分布，也无需做分布求和**；共聚体系需向量 pgf，凝胶点条件由 $s$ 阶行列式等于零给出 。

三个对当前情景特别值钱的能力：

- **可精确处理水脱除完全/部分的影响**，以及**伯羟基与仲羟基酯化速率差异** ——不同三元醇混用、或不同二元醇并用时，等活性假设最不可靠的地方正是这里 ；
- **明确给出 number-average**：后续级联理论工作反复给出"number- and weight-average molecular weight / DP"的解析式、溶胶分数、弹性有效链数，甚至凝胶前/后的均方回转半径与粒子散射因子 ；
- 取代效应与**环链竞争**可纳入理论，且 Gordon 在 1969 年 Essex 会议上强调 pgf 能把这类组合问题大幅简化，与多种聚合物体系实验吻合良好 。

**→ 这是 B 族里唯一能干净反推 **$N_t=N_0/X_n$** 的解析框架。**

#### B3　Miller–Macosko "in–out" 递归法 / 条件概率法

Macosko & Miller, *Macromolecules* **1976, 9(2): 199–206**（doi 10.1021/ma60050a003）：从初等概率出发，利用网络聚合物的**递归性质**，直接算 $M_w$、$M_z$ 与凝胶点，**既不需要先求分布、也不需要 pgf** 。后续 "in–out" 递推被推广到 Af 均聚、AfBg 型、Af+Bg+Ch 三元共聚以及多分散反应物的 Af+Bg 共聚，并给出凝胶中**可溶、悬垂、弹性有效**部分的质量分数，且有软件实现路径 。

**局限要说清**：它强在 $M_w$ 与凝胶点，**不直接给数均** $X_n$。因此用它算 $N_t$，数均那一侧仍要回到成键计数 $N_0-E_Ap$，递归法提供的是更可靠的 $p_c$ 与凝胶后溶胶/凝胶分配。

#### B4　唐敖庆理论、杨万泰理论（中文教材口径）

《高分子通报》"凝胶点预测"教学论文的表 1 并列了五种理论及公式，其中两条正好覆盖当前情景 ：

| 理论 | 表1公式 | 适用范围 |
| --- | --- | --- |
| Carothers | $p_c=2/\bar f$ | 通用 |
| Flory | $(p_A)_c=[r+r\rho(f-2)]^{-1/2}$ | **A₂–B₂–A_f 体系** |
| 唐敖庆理论 | $(a-1)(b-1)\,r\,p_A^2=1$ | **多元酸 A\_a 与多元醇 B\_b 的反应体系** |
| 杨万泰理论 | 关于 $p_{AC}$ 的高次方程 | **A₂–B₂–B₃ 体系** |
| Flory 修正式 | $p_c=\{r(1-\rho_{B1})[(1-\rho_{A1})+\rho_{Af}(f-2)]\}^{-0.5}$ | 考虑单官能团物质贡献 |

**这里有一个必须点破的限定，涉及前几轮的推导**：表1中 Flory 式标注适用于 **A₂–B₂–A_f**，即支化单元在**不过量（酸）侧**；取 $f=3$ 时它退化为 $p_c=1/\sqrt{r(1+\rho)}$，正是前几轮用的那个式子。而情形 I（三元醇、羟基过量侧支化）严格属 **A₂–B₂–B₃**，中文文献为此专门给了杨万泰理论；前几轮是靠"把 A/B 侧与 $r$、$p$ 的定义对调"来沿用同一形式，并用构造例验证过自洽，但**那是对称性延拓而非该式的原始适用区**。情形 II（三元酸支化）才落在 Flory 式的原生适用区。

唐敖庆式 $(a-1)(b-1)rp_A^2=1$ 则是把 Flory 条件推广到"酸、醇两侧各自都可带多官能团"的一般体系；在情景的第 3 条约束下 $a,b$ 必有一个退化为 2。**注意该式的 **$r$** 与 **$p_A$** 有原文自己的口径，不要与前几轮的 **$r=E_A/E_{OH}$** 直接等同套数值**。

另外，若配方含单官能团封端剂（脂肪酸、苯甲酸、醇酸树脂的单官能酸），还有专门修正式：有工作借用 Flory 支化系数定义推得含单官能团体系的凝胶点下限公式，并以醇酸树脂配方做算例；表1的 Flory 修正式亦属此类 。

#### B5　Whittle 聚类过程、Bruneau 随机图论、Fukui–Yamabe 连接图法

- **Whittle 聚类过程**：比 Flory–Stockmayer 与级联法更基本——把速率常数换成**转移概率强度**，聚合变成连续时间 **Markov 过程**，速率方程的角色由 pgf 的微分方程承担且与 Gibbs 分布一致，并对环化给出具量子算符式对易性质的形式化处理；其具体解与 FS / 级联法重合 。
- **Bruneau 随机图论**：更完整但极其复杂难用；**Fukui–Yamabe 连接图法**同属高分子反应统计理论谱系中的一支 。凝胶理论综述把 Carothers、Flory–Stockmayer、Gordon 级联、Miller–Macosko 递归、Bruneau 随机图论并列，并指出前两种因简洁而"在日常应用问题中持续被使用" 。
- **逾渗/临界现象视角**：Flory–Stockmayer 相当于 **Bethe 格点（无环树）上的逾渗**；真实三维格点上的逾渗要用格点枚举、自避行走精确计数或 Monte Carlo 推断渐近行为 。凝胶点附近簇尺寸分布呈幂律，粗粒化 MC 可给出"最大簇跨越盒子尺寸"的转化率判据，与流变 $G'=G''$ 交点对照 。


### 路线 C：分布动力学族（$N_t$ 是时间的函数，不是 $p$ 的静态函数）

#### C1　Smoluchowski 聚并方程 + 矩方法

**路径**：以 $P_r$（含 $r$ 个单体单元的分子浓度）为状态变量写聚并型微分方程

$\frac{d[P_r]}{dt}=\tfrac12\sum_{i+j=r}k_{ij}[P_i][P_j]-[P_r]\sum_j k_{rj}[P_j]\;(\pm\ \text{环化/链转移/终止项})$

→ 对分布取矩（**method of moments**），把无穷维方程压成几个低阶矩的 ODE → 零阶矩即分子数浓度，一阶矩即单元总数 → 直接得平均链长与凝胶前性质、预测凝胶点 。

**这是四族里最贴合"合成结束时"这个时间概念的**：$p_{\rm end}$ 不再是外部指定的参数，而是"温度程序 + 催化剂 + 真空脱醇 + 分批投料"共同积分出来的结果。真空抽出过量 EG、TMA/MDA 分五等份投料这类工艺，只有这一族能自然写进方程。

#### C2　直解动力学方程方法（唐敖庆、江元生）

谱系中与 Gordon / Macosko 并列的另一条中国学派路线，同样属于"以反应程度为序参量、直解动力学方程求平均高分子物理量"的框架 。它与 C1 的差别主要在求解策略（解析求解 vs 矩闭合/数值积分），可视为同一族的解析分支。


### 路线 D：数值模拟族（真正改变 $N_t$ 数值的一支）

#### D1　matrix-based kinetic Monte Carlo (kMC)

*Going Beyond the Carothers, Flory and Stockmayer Equation by Including Cyclization Reactions and Mobility Constraints* 这篇几乎是为你这个问题写的：明确指出基于 Carothers/Flory/Stockmayer 方程、假设等活性且忽略分子内反应的常规做法"**非常近似**，使用渐近极限是有偏的"；**链长分布及其平均（尤其是数均链长 **$x_n$**）主要受分子内反应影响**——分子内反应拉长官能团转化率区间、降低平均链长；当粘度上升带来扩散限制、迁移率受限时，$x_n$ 会出现复杂平台；该 kMC 框架还被用于**反推**高级（伪）解析方程、无量纲数与机理洞察 。

**→ 若目标是"实际合成结束时的大分子数"而非理论下限，这一支才给出实质修正。**

#### D2　动态晶格液体模型 (DLL) / 粗粒化 Monte Carlo

把"稀释、分子内环化、空间可达性"显式建模：DLL 模拟显示溶剂浓度上升时**凝胶点在更高转化率、更长时间才到达**，分子内交联占比上升从而抑制宏观凝胶，高稀释下甚至只得到微凝胶；而 Flory–Stockmayer 理论连稀释效应的定性趋势都无法复现 。另有 MC 研究指出环化在本体/低溶剂（\<10%）体系对凝胶点影响很小，在 40～90% 溶剂体系则显著推高凝胶点，且环化并非 FS 与实验偏差的唯一来源（还有空间限制与官能团不等活性） 。

关于"FS 与 MC 差多少"，有粗粒化 MC 给过 Flory 与含环化 MC 在环氧-胺体系的转化率对照量级，并用流变 $G'=G''$ 交点校验 。多乙烯基体系的 MC 研究亦表明：凝胶点前环化影响可忽略、与 FS 一致，凝胶点之上才显著 ——这恰好支持你前面那句"纯理论取 $p_{\rm end}=1$ 时两法 $N_t$ 一致"在**预凝胶、本体条件**下的合理性。


### 按当前情景的适配表

条件回顾：仅二元醇 $O_2$ / 三元醇 $O_3$ / 二元酸 $A_2$ / 三元酸 $A_3$；羟基过量；**只存在一种三元单体**。

| 理论 | 情形 I（$O_3>0$，三元醇支化，A₂–B₂–B₃） | 情形 II（$A_3>0$，三元酸支化，A₂–B₂–A₃） | 能否直接给 $N_t$ |
| --- | --- | --- | --- |
| Carothers / Flory | 对称性延拓 | **原生适用区**（$f=3$ 时即 $1/\sqrt{r(1+\rho)}$） | 经 $N_0-E_Ap$ |
| 唐敖庆 $(a-1)(b-1)rp_A^2=1$ | $a=2$ 退化 | $b=2$ 退化 | 间接（给 $p_c$） |
| 杨万泰理论 | **专门适用** | 不适用 | 间接（给 $p_c$） |
| Gordon 级联 pgf | ✔（可含伯/仲羟基不等活性、水脱除） | ✔ | **✔ 给 **$X_n$** 反推** |
| Miller–Macosko in–out | ✔（Af+Bg / Af+Bg+Ch 型） | ✔ | ✘ 强在 $X_w$，数均仍需成键计数 |
| Stockmayer 分布 / J–S 环链平衡 | ✔ | ✔ | ✔ 零阶矩 |
| Smoluchowski + 矩方法 | ✔（可写工艺时间程序） | ✔ | ✔ **直接** $N(t)$ |
| kMC / DLL / 逾渗 | ✔（环化、稀释、迁移率） | ✔ | **✔ 直接数分子** |

第 3 条约束"只含一种三元单体"仍是一个强简化：Flory 统计法本身就**只适用于有一种多官能团单体参与反应的场合，两种多官能团单体并存的体系不再适合** ；而 Gordon 的向量 pgf、Macosko 的 Af+Bg+Ch 推广、唐敖庆的 $(a-1)(b-1)$ 式，恰是为解除这一限制而存在的。也就是说，**若以后放开这条约束，首先该换的就是 Flory，升级到级联或递归法**。

---

### 落到"怎么选"

1. **只要理论界限、且$p_c>1$、取$p_{\rm end}=1$**：成键计数 $N_t=N_0-E_A$ 已足够，任何理论都给同一个数（上一轮结论）。别为算这个去上 pgf。
2. **要提高 **$p_c$** 精度、同时要 **$M_w$**、溶胶分数、弹性有效链**：Miller–Macosko 递归法性价比最高，解析、可软件化、覆盖 Af+Bg+Ch 与多分散反应物 。
3. **要处理 多元醇伯仲羟基不等活性+脱水程度+多类单元，且要**$X_n$：Gordon 级联 pgf，这是 B 族唯一直接给数均的解析框架 。
4. **要环化、溶剂稀释、粘度扩散限制对 **$N_t$** 的实质修正**：matrix-based kMC 或 DLL/粗粒化 MC；解析标度用 Jacobson–Stockmayer 环链平衡 。这也是唯一会**推翻**"$N_t=N_0-E_Ap$"的一条线。
5. **要把工艺动作（真空脱醇、分批投料、提前终点）写进计算**：Smoluchowski 型群体平衡 + 矩方法，让 $p_{\rm end}$ 由工艺积分出来而非人工指定 。
6. **越过凝胶点之后**：$N_t$ 要重定义为"溶胶部分分子数 + 1 个无限网络簇"，此时溶胶分数是 Gordon 与 Macosko 的强项 ；实测凝胶点仍靠气泡上升法（粘度突升、气泡难以上升）与酸值/粘度双跟踪标定 。

一句话收口：**Carothers 与 Flory 是"平均场 + 无环 + 等活性"这一角上的两个点；Gordon 级联和 Macosko 递归把同一角做精了，唐敖庆/杨万泰把它推广到不同单体拓扑，而真正改变"合成结束时大分子数"的，是环化/迁移率与分布动力学这两支。**


### 参考文献

**理论谱系与凝胶点公式总表**

1. 《唐敖庆先生与高分子反应统计理论》，*高分子通报* 2025：Flory–Stockmayer → Good 随机支化 → 唐敖庆/江元生直解动力学方程 → Gordon pgf → Fukui–Yamabe 连接图 → Miller–Macosko 条件概率 → 统计热力学
2. 《以问题为导向的"凝胶点预测"深度学习教学设计》，*高分子通报*：表1 五种理论及公式与适用范围（含唐敖庆、杨万泰、单官能团 Flory 修正式）
3. *Extension of simple polycondensation gelation theories...*, *J. Appl. Polym. Sci.*：Carothers / Flory–Stockmayer / Gordon cascade / Miller–Macosko / Bruneau 随机图论并列评述
4. 《单官能团物质的用量对体型缩聚凝胶点之影响》：借用 Flory 支化系数定义导出含单官能团体系的凝胶点下限式，附醇酸配方算例（前轮检索）

**分布与直接平均量**
5. Macosko C W, Miller D R. *A new derivation of average molecular weights of nonlinear polymers*, *Macromolecules 1976, 9(2):199–206*, doi 10.1021/ma60050a003
6. *"In–out" recursive probability modeling of branched step-growth polymerizations*, Wiley：Af / AfBg / Af+Bg+Ch / 多分散 Af+Bg 的 Mw、凝胶点、溶胶-悬垂-弹性有效组分
7. M. Gordon, *Good's theory of cascade processes applied to the statistics of polymer distributions*, **Proc. R. Soc. A 268(1333):240**：pgf 直接算分子量平均、凝胶点、溶胶分数；可处理脱水程度与伯/仲羟基速率差异；凝胶点为 s 阶行列式=0
8. *Polymers: Statistical Models*, **Nature 1969, 222(5188):14**：Gordon 级联、Whittle 聚类过程（连续时间 Markov 与 pgf 微分方程）、Domb 格点/自避行走枚举
9. *Gel formation with multiple interunit junctions. I*, *J. Polym. Sci. B* 2003：级联理论给出数均与重均分子量及凝胶点条件
10. *Conformational study of branched vinylpolymers. Cascade theory applied to chain transfer*：DPn/DPw、溶胶分数、弹性有效链数的解析式
11. *Extensions to Miller Macosko Theory and Validation by Means of Stockmayer's Equation*, *Macromol. Theory Simul.* 2025：以 Stockmayer 方程验证递归法，含支化与线型两阶段体系
12. *Theory of Step-Growth Ring Expansion Polymerization*, *Macromolecules*：Jacobson–Stockmayer 环链平衡 $X_n\sim n^{-5/2}$ 与开环扩链 $n^{-3/2}$ 标度



**动力学与数值模拟**
13. *Going Beyond the Carothers, Flory and Stockmayer Equation by Including Cyclization Reactions and Mobility Constraints*, PMC：matrix-based kMC，分子内反应显著改变链长分布与 $x_n$，CFS 渐近极限有偏
14. *Kinetic Modeling of Thiol-Ene Reactions with Both Step and Chain Growth Aspects*：Smoluchowski 聚并型微分方程 + 矩方法求平均链长与凝胶点
15. *Effect of dilution on branching and gelation...* (DLL 与 FS 模型) 与 *Influence of intramolecular crosslinking on gelation...*：稀释、环化、微凝胶对凝胶点转化率与时间的影响
16. *Can Flory-Stockmayer theory be applied to predict conventional free radical polymerization of multivinyl monomers?*, *Sci. China Chem.*：MC 含/不含环化模型与 FS、实验值对照
17. 《多乙烯基单体自由基聚合的机理研究：Monte Carlo模拟》：F-S 理论两条基本假设、环化与空间限制导致的偏差
18. 《2.7 体型缩聚和凝胶化》：Flory 统计法仅适用单一多官能团单体体系；气泡上升法测实测凝胶点

（注：文档部分内容可能由 AI 生成）

<details><summary>引用 16 篇资料作为参考</summary>

1. [Going Beyond the Carothers, Flory and Stockmayer Equation by Including Cyclization Reactions and Mobility Constraints](https://pmc.ncbi.nlm.nih.gov/articles/PMC8348631/)
2. [Good’s theory of cascade processes applied to the statistics of polymer distributions](https://royalsocietypublishing.org/rspa/article/268/1333/240/11255/Good-s-theory-of-cascade-processes-applied-to-the)
3. [Polymers: Statistical Models](http://archive.nstl.gov.cn/Archives/browse.do?action=viewDetail&articleID=95adf8694c9a5c66)
4. [“In-out” recursive probability modeling of branched step-growth polymerizations](https://onlinelibrary.wiley.com/doi/10.1002/pen.10217)
5. [Theory of Step-Growth Ring Expansion Polymerization](https://pubs.acs.org/mamobx/article-abstract/54/18/8548/460995/Theory-of-Step-Growth-Ring-Expansion?redirectedFrom=PDF)
6. [以问题为导向的“凝胶点预测”深度学习教学设计](https://www.gfztb.com/zh/article/doi/10.14028/j.cnki.1003-3726.2025.24.344)
7. [多乙烯基单体自由基聚合的机理研究:Monte Carlo模拟](https://search.napstic.cn/literature/degree/0620191200092796)
8. [非线性聚合物平均分子量的一种新推导方法｡](https://suppr.wilddata.cn/browses/detail/pubmed/1263575)
9. [Extensions to Miller Macosko Theory and Validation by Means of Stockmayer's Equation](https://lib.nefu.edu.cn/articlesearch/web_searchingDetail?id=2031608308001)
10. [胶粘剂-2.4_凝胶点:粗粒化 MC 算转化率-凝胶分数](https://www.kaisuanjisuan.com/articles/kr9by15lcvoacdi24inz885i)
11. [Macosko, C. W. & Miller, D. R. A new derivation of average molecular weights of nonlinear polymers. Macromolecules 9, 199-206](https://www.researchgate.net/publication/21891276_Macosko_C_W_Miller_D_R_A_new_derivation_of_average_molecular_weights_of_nonlinear_polymers_Macromolecules_9_199-206)
12. [Can Flory-Stockmayer theory be applied to predict conventional free radical polymerization of multivinyl monomers? A study via Monte Carlo simulations](https://www.sciengine.com/doi/10.1007/s11426-017-9146-6)
13. [Kinetic Modeling of Thiol-Ene Reactions with Both Step and Chain Growth Aspects](https://web.itu.edu.tr/okayo/pdf/05macroboulder2.pdf)
14. [Gel formation with multiple interunit junctions. I—Molecules carrying different functional groups](https://onlinelibrary.wiley.com/wol1/doi/10.1002/polb.10586/abstract)
15. [Conformational study of branched vinylpolymers. Cascade theory applied to chain transfer](https://doi.org/10.1039/DC9745700056)
16. [唐敖庆先生与高分子反应统计理论](https://www.gfztb.com/zh/article/doi/10.14028/j.cnki.1003-3726.2025.25.318)
<details>




