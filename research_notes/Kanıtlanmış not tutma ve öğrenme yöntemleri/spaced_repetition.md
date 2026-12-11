# Spaced repetition scheduling, flashcard design and self-assessment

Research date: 2026-11-25. Tags: **[PR]** peer reviewed; **[PRE]** preprint; **[VENDOR]** self-published, community or vendor source; **[EXPERT]** expert advice, not an experiment; **[ABS]** only the abstract was checked; **[FULL]** relevant full text or source file checked; **[2ND]** secondhand, not checked against the primary source.

System under review: about 40 term-to-definition cards, daily-life analogy on the answer side, "knew / did not know" self-rating, Leitner-like intervals 1, 3, 7, 14, 30 days, missed cards repeated within the session.

## Q1. Optimal spacing intervals; expanding vs equal schedules

### Takeaway
Spacing retrieval clearly beats massing it, but expanding intervals have no reliable overall advantage over equal ones. The best gap depends on how long the material must be remembered, so no single interval ladder is "optimal".

### Cited Findings
- Cepeda et al. 2008 (1,354 subjects, facts, one review after a gap of up to 3.5 months, final test up to 1 year later): final performance first rose and then fell as the gap grew. The optimal gap rose with retention interval (RI) but fell as a proportion of it, from about 20-40% of a 1-week RI to about 5-10% of a 1-year RI. [PR][ABS] — [PubMed 19076480](https://pubmed.ncbi.nlm.nih.gov/19076480/)
- Same study, full text: for RIs of 7, 35, 70, 350 days the best tested gaps for **recall** were 1, 11, 21, 21 days; spline-interpolated optima were about 3, 8, 12, 27 days (43%, 23%, 17%, 8%). Recall improved over a zero-day gap by 10, 59, 111 and 77%. For recognition the best tested gaps were 1, 7, 7, 21 days. [PR][FULL] — [Cepeda et al. PDF](https://www.evullab.org/pdf/CepedaVulRohrerWixtedPashler-PS-2008.pdf)
- Latimier, Peyre & Ramus meta-analysis (29 studies; online 2020, Educational Psychology Review): spaced vs massed retrieval practice g = 0.74 (39 effect sizes); expanding vs uniform g = 0.034, not significant (54 effect sizes). Moderator: the more times an item was tested, the more the expanding schedule helped relative to uniform. The authors say the results do not support the belief that intervals should progressively increase. [PR][ABS] — [Springer](https://link.springer.com/article/10.1007/s10648-020-09572-8)
- Karpicke & Roediger 2007 (vocabulary pairs): expanding practice helped at 10 minutes, equal spacing was better 2 days later, with and without feedback. Delaying the first retrieval improved long-term retention regardless of later spacing; expansion itself had little effect across 3 experiments. [PR][ABS] — [DOI](https://doi.org/10.1037/0278-7393.33.4.704)
- Karpicke & Roediger 2010 (text passages, 1-week test): repeated testing beat a single test, feedback beat no feedback, and expanding vs equal made no difference. [PR][ABS] — [PubMed 19966244](https://pubmed.ncbi.nlm.nih.gov/19966244/)
- Karpicke & Bauernschmidt 2011: long absolute spacing among 3 repeated retrievals gave a 200% improvement in long-term retention over no spacing; no relative schedule (expanding, equal, contracting) was inherently superior. [PR][ABS] — [DOI](https://doi.org/10.1037/a0023436)
- Mettler, Massey & Kellman 2016: an adaptive scheduler using accuracy and response time beat fixed expanding and fixed equal schedules at immediate and delayed tests; yoked controls showed the gain came from adapting to items and learners. No expanding-vs-equal difference. [PR][ABS] — [DOI](https://doi.org/10.1037/xge0000170)
- Lindsey et al. 2014 (semester-long middle-school foreign-language course, time-matched): personalized review gave 16.5% better course retention than massed study and 10.0% better than one-size-fits-all spacing. [PR][ABS] — [DOI](https://doi.org/10.1177/0956797613504302)

### Inferences
- The 1/3/7/14/30 ladder is a reasonable spaced schedule. Nothing found shows it is optimal or inferior to a nearby alternative; the expanding shape is mainly a workload convenience.
- A correct answer minutes after seeing the card should not count as promotion evidence; the first scored retrieval that matters should be delayed (next day or later), consistent with Karpicke & Roediger 2007.
- If the goal is retention for a year or more, adding 60 and 120+ day boxes is sensible. This is an extrapolation: Cepeda studied one review, not a repeated ladder.
- Adapting to the item (lapses push a card back) matters more than fine-tuning the interval numbers.

### Gaps
- No study found that tests the exact 1/3/7/14/30 sequence.
- No evidence found on whether a missed card should reset to box 1 or drop one box.
- Spacing studies used mostly word pairs, facts and texts; none found on spacing of Java/Spring concept cards.

## Q2. Leitner vs SM-2 vs FSRS: evidence, benchmarks, FSRS in plain JavaScript

### Takeaway
FSRS leads SM-2/HLR-type models on **predicting** recall in community-run benchmarks; no study found shows that FSRS makes people learn more than Leitner or SM-2. FSRS-6 with default parameters is about 40 lines of JavaScript and works with two buttons (Again = 1, Good = 3), but a 40-card deck cannot support parameter optimization.

### Cited Findings
Peer-reviewed or academic evidence
- Settles & Meeder 2016 (ACL; authors from Duolingo, so vendor-affiliated), 12.9 million practice traces, mean absolute error in predicting recall: half-life regression (HLR) 0.128, Leitner (fixed weights) 0.235, Pimsleur 0.445, constant-average baseline 0.175. AUC: Leitner 0.542, HLR 0.538. A six-week live test of HLR vs Leitner changed daily retention (user return, not memory) by +0.3% any activity, +0.3% lessons, -7.3% practice sessions; a later HLR variant improved engagement over the first HLR. [PR][FULL] — [ACL P16-1174](https://aclanthology.org/P16-1174.pdf)
- Reddy et al. (accepted KDD 2016): queueing model of the Leitner system; a Mechanical Turk experiment confirmed a sharp drop-off in learning outcomes when new items are introduced too fast. [PR conference; arXiv copy][ABS] — [arXiv 1602.07032](https://arxiv.org/abs/1602.07032)
- Tabibian et al. 2019 (PNAS): MEMORIZE (review rate driven by recall probability) was associated with better memorization than heuristic schedules in a Duolingo **natural experiment** (not randomized). [PR][ABS] — [DOI](https://doi.org/10.1073/pnas.1815156116)

SM-2 (original description) [VENDOR][EXPERT] — [super-memory.com SM-2](https://super-memory.com/english/ol/sm2.htm)
- Initial E-Factor 2.5; I(1)=1 day, I(2)=6 days, I(n)=I(n-1)×EF (rounded up). Grades 0-5. EF' = EF + (0.1 − (5−q)(0.08 + (5−q)×0.02)), floor 1.3. If q < 3, restart the repetition sequence without changing EF. At session end, repeat items scoring below 4 until they reach 4.

FSRS benchmark [VENDOR/community: run by the FSRS organisation itself, not peer reviewed] — [srs-benchmark README](https://github.com/open-spaced-repetition/srs-benchmark)
- Data: Anki logs from 10k users (about 727 million reviews); time-series train/test split; metrics log loss, RMSE(bins) (a metric designed for this benchmark), AUC. Evaluation: 9,999 collections / 349,923,850 reviews without same-day reviews.
- Log loss / RMSE(bins) / AUC, without same-day reviews (lower, lower, higher is better):

| Model | Params | Log loss | RMSE | AUC |
|---|---|---|---|---|
| RWKV-Instant (neural) | 2,762,884 | 0.2773 | 0.0250 | 0.8329 |
| FSRS-7 recency | 34 | 0.3370 | 0.0593 | 0.7220 |
| MOVING-AVG | 0 | 0.3369 | 0.0592 | 0.7001 |
| FSRS-6 | 21 | 0.3460 | 0.0653 | 0.7034 |
| FSRS-7 default params | 0 | 0.3620 | 0.0910 | 0.7029 |
| FSRS-4.5 | 17 | 0.3625 | 0.0764 | 0.6891 |
| AVG (constant) | 0 | 0.3945 | 0.1034 | 0.4997 |
| HLR | 3 | 0.4694 | 0.1275 | 0.6369 |
| Ebisu v2 | 0 | 0.4989 | 0.1627 | 0.6051 |

- With same-day reviews included (10,000 collections, 519,296,315 reviews), log loss: FSRS-7 recency 0.3178, FSRS-7 default 0.3399, AVG 0.3816, **FSRS-6 0.3842 (worse than the constant baseline on log loss, though AUC 0.683 vs 0.501)**, FSRS-5 0.4565, HLR 0.705.
- The README results tables read on 2026-11-25 contain **no SM-2 or Leitner rows**.
- A blog by community contributor "Expertium" states FSRS-6 (recency) has lower log loss than Anki SM-2 for 99.6% of users, and cautions that no fully fair FSRS vs SM-2 comparison is possible because SM-2 does not output probabilities and an added converter is needed. [VENDOR][FULL page text; tables are images] — [Expertium benchmark](https://expertium.github.io/Benchmark.html)
- Anki manual: FSRS desired retention default 0.90; workload rises steeply toward 100%, keep below 0.97; optimizing on fewer than a few hundred reviews can fit poorly; re-optimize about monthly; never press Hard for a forgotten card; keep learning/relearning steps under one day and few. [VENDOR official docs][FULL] — [Anki deck options](https://docs.ankiweb.net/deck-options.html)

FSRS versions and formulas — [official algorithm wiki](https://github.com/open-spaced-repetition/awesome-fsrs/wiki/The-Algorithm) [VENDOR][FULL] and [py-fsrs scheduler.py](https://github.com/open-spaced-repetition/py-fsrs/blob/main/fsrs/scheduler.py) (main branch; latest release v6.3.3, 2026-11-13) [VENDOR][FULL]
- Newest version in the wiki is **FSRS-7**: 34 parameters, two stabilities (long and short), 11-parameter forgetting curve, fractional-day intervals, no closed-form interval (solved iteratively). py-fsrs still implements **FSRS-6** (21 parameters). The FSRS-7 default arrays printed in the wiki and in the benchmark README differ.
- FSRS-6 default w: `[0.212, 1.2931, 2.3065, 8.2956, 6.4133, 0.8334, 3.0194, 0.001, 1.8722, 0.1666, 0.796, 1.4835, 0.0614, 0.2629, 1.6483, 0.6014, 1.8729, 0.5425, 0.0912, 0.0658, 0.1542]`
- State per card: stability S (days until recall probability R falls to 0.9), difficulty D in [1,10], last review date. Ratings 1 Again, 2 Hard, 3 Good, 4 Easy.
  - R(t,S) = (1 + F·t/S)^(−w20), F = 0.9^(−1/w20) − 1
  - Interval for desired retention r: I = (S/F)·(r^(−1/w20) − 1), rounded, min 1 day, max 36500
  - First review: S0 = w[G−1]; D0 = w4 − e^(w5·(G−1)) + 1, clamped to [1,10]
  - Difficulty: ΔD = −w6(G−3); D' = D + ΔD·(10−D)/9; D'' = w7·D0(4) + (1−w7)·D', clamped (D0(4) unclamped here)
  - Success (G≥2): S' = S·(1 + e^(w8)·(11−D)·S^(−w9)·(e^(w10(1−R)) − 1)·[w15 if Hard]·[w16 if Easy])
  - Lapse (G=1): S' = min( w11·D^(−w12)·((S+1)^(w13) − 1)·e^(w14(1−R)), S / e^(w17·w18) )
  - Same-day review (<1 day elapsed): inc = e^(w17(G−3+w18))·S^(−w19); if G≥2, inc = max(inc,1); S' = S·inc
  - S has a floor of 0.001. Use pre-update D in the stability formulas, then update D.
- py-fsrs defaults additionally use learning steps 1 min and 10 min, relearning step 10 min, and interval fuzz.

Plain JavaScript port of the formulas above (transcribed by the researcher, executed in Node; **not** cross-checked against py-fsrs output; omits learning steps and fuzz):

```js
const W=[0.212,1.2931,2.3065,8.2956,6.4133,0.8334,3.0194,0.001,1.8722,0.1666,0.796,1.4835,0.0614,0.2629,1.6483,0.6014,1.8729,0.5425,0.0912,0.0658,0.1542];
const DECAY=-W[20], FACTOR=Math.pow(0.9,1/DECAY)-1;
const clampD=d=>Math.min(10,Math.max(1,d)), clampS=s=>Math.max(0.001,s);
const R=(t,S)=>Math.pow(1+FACTOR*t/S,DECAY);
const interval=(S,r=0.9,max=36500)=>Math.min(max,Math.max(1,Math.round(S/FACTOR*(Math.pow(r,1/DECAY)-1))));
const D0=G=>W[4]-Math.exp(W[5]*(G-1))+1;
function nextD(D,G){const d=D+(-W[6]*(G-3))*(10-D)/9;return clampD(W[7]*D0(4)+(1-W[7])*d);}
function recallS(D,S,r,G){const h=G===2?W[15]:1,e=G===4?W[16]:1;
  return S*(1+Math.exp(W[8])*(11-D)*Math.pow(S,-W[9])*(Math.exp((1-r)*W[10])-1)*h*e);}
function forgetS(D,S,r){const long=W[11]*Math.pow(D,-W[12])*(Math.pow(S+1,W[13])-1)*Math.exp((1-r)*W[14]);
  return Math.min(long,S/Math.exp(W[17]*W[18]));}
function sameDayS(S,G){let inc=Math.exp(W[17]*(G-3+W[18]))*Math.pow(S,-W[19]);if(G>=2)inc=Math.max(inc,1);return S*inc;}
// card: null for new, else {S,D,last}; G: 1..4; day: integer day number
function review(card,G,day){
  if(!card) return {S:clampS(W[G-1]),D:clampD(D0(G)),last:day};
  const t=day-card.last;
  const S=t<1?sameDayS(card.S,G):G===1?forgetS(card.D,card.S,R(t,card.S)):recallS(card.D,card.S,R(t,card.S),G);
  return {S:clampS(S),D:nextD(card.D,G),last:day};
}
// due day = card.last + interval(card.S, desiredRetention)
```

Output of that script (researcher's run, reviews exactly on due date)
- Always Good, r=0.90: intervals 2, 11, 46, 163, 497 days.
- Always Good, r=0.95: 1, 3, 8, 19, 43 days. r=0.85: 4, 31, 173, 773, 2859 days.
- First Again, then Good, r=0.90: 1, 2, 6, 17, 44 days.
- Three Goods then Again: next intervals 3, then 8, 19 days; D jumps from about 2.1 to 7.4 and barely falls with later Goods.

### Inferences
- At r = 0.95 default FSRS-6 (1, 3, 8, 19, 43) resembles the current ladder; at 0.90 it stretches much faster. The current ladder is therefore on the conservative (more reviews, higher expected retention) side **under the FSRS model's assumptions**.
- With two buttons, Good never lowers D except through a tiny mean reversion (w7 = 0.001), so a lapsed card stays "hard". This follows from the formulas and the run above.
- With about 40 cards, workload savings from FSRS are likely small. A cheap path: keep Leitner, log every review (card id, date, grade, elapsed days), add 60/120-day boxes; switch to FSRS-6 default parameters later if wanted, replaying the log to initialize S and D.
- Benchmark scores measure calibration/discrimination on Anki users' logs, not exam or job performance, and "FSRS-6" rows are per-user optimized, so they do not describe default-parameter FSRS-6.

### Gaps
- No peer-reviewed randomized comparison of FSRS vs SM-2 vs Leitner on learning outcomes was found.
- No default-parameter FSRS-6 benchmark row in the README. Superiority percentages there are images.
- Third-party figures circulating for Leitner/SM-2 log loss (blogs, library READMEs) conflicted widely and could not be verified; omitted.
- Peer-reviewed publications by the FSRS author on predecessor models were not checked.
- The Anki manual section read does not explicitly endorse using only Again/Good.

## Q3. Successive relearning: how many correct recalls, within and across sessions

### Takeaway
The best-known prescription is to recall each item correctly 3 times in the first session, then relearn it to 1 correct recall in 3 later, widely spaced sessions. Later relearning matters much more than extra first-session repetitions, whose advantage largely disappears.

### Cited Findings
- Rawson & Dunlosky 2011 (3 experiments, 533 students, conceptual material, 100,000+ hand-scored short-answer responses, tests 1-4 months later): initial criterion 1-4 correct recalls and 1-5 relearning sessions had subadditive effects; relearning had pronounced effects at small cost. Prescription: **3 correct initially, then relearn 3 times at widely spaced intervals**. [PR][ABS] — [DOI](https://doi.org/10.1037/a0023956)
- Vaughn et al. 2016 (Swahili-English pairs; initial criterion 1-7, then relearning to 1 correct at 1-week intervals over 4-5 sessions): benefits of a higher initial criterion did not persist; extra time is better spent on later spaced sessions. [PR][ABS] — [DOI](https://doi.org/10.3758/s13421-016-0606-y)
- Rawson et al. 2018: successive relearning beat single-session learning, ds = 1.52 to 4.19; initial-lag effects (d = 1.07 to 1.87) shrank after relearning (d = −.20 to .38). [PR][ABS] — [DOI](https://doi.org/10.1037/xap0000146)
- Educator guide by Dunlosky, Rawson and colleagues (2023), describing the method: test, check, drop the card for the session if correct; if wrong, study the answer and put it at the end of the stack; continue until each is recalled once; repeat in 2 or more later sessions. Classroom studies used 3+ sessions at least a day apart and stacks of 6-8 concepts, with learners self-scoring meaning in their own words. [PR-edited book chapter][FULL] — [UNH hosted chapter](https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-successive-relearning-dunlosky-greve-badali-wissman-rawson.pdf)
- Same chapter on Rawson et al. 2013 (intro psychology): exam performance over 10% above business-as-usual; on a definition test 24 days after the exam, over 60% vs under 20%. Exam questions required applying concepts, not reciting definitions (near transfer). Primary paper not read. [2ND, by original authors] — [same chapter](https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-successive-relearning-dunlosky-greve-badali-wissman-rawson.pdf)
- Same chapter: initial learning of 8-10 lengthy definitions may take 30-40 minutes, the first relearning about 15, the next likely under 5. For probability problem solving (new isomorphic problem each attempt, 3 sessions vs 1 session to 3 correct) the advantage was small (d = .28) and performance about 50% or less. [2ND, by original authors] — [same chapter](https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-successive-relearning-dunlosky-greve-badali-wissman-rawson.pdf)
- Higham et al. 2022 (university course): successive relearning with feedback beat time-matched restudy at semester end. [PR][ABS] — [DOI](https://doi.org/10.1037/edu0000693). Per the chapter above, the benefit held for repeated questions at 42 and 68 days but was minimal for transfer and new questions. [2ND] — [chapter](https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-successive-relearning-dunlosky-greve-badali-wissman-rawson.pdf)
- Karpicke & Roediger 2008: after first correct recall, further restudy had no effect on delayed recall while further testing had a large positive effect. [PR][ABS] — [PubMed 18276894](https://pubmed.ncbi.nlm.nih.gov/18276894/)
- Kornell & Bjork 2008: letting learners drop flashcards they thought they knew had small but consistently negative effects. [PR][ABS] — [PubMed 18286417](https://pubmed.ncbi.nlm.nih.gov/18286417/)

### Inferences
- The current "repeat missed cards in session" matches the method's core. Make the exit rule explicit: a missed card stays in the queue (after other cards, never immediately) until recalled once; for brand-new cards, optionally require up to 3 spaced correct recalls on day one.
- Do not spend much effort on high same-day criteria; make sure each card gets at least 3 successful recalls on separate days, and never "retire" a card after one success.
- A same-session success after a miss should not promote the card; schedule it for the next day.
- For problem-solving or code skills, flashcard-style relearning alone is likely insufficient.

### Gaps
- Rawson, Dunlosky & Sciartelli 2013 full text/abstract numbers not accessed ([DOI](https://doi.org/10.1007/s10648-013-9240-4)).
- The "3 + 3" prescription comes from student samples; no study found on adult self-learners of programming.
- A frequently quoted "1 recall in 3 sessions beats 3 recalls in 1 session (68% vs 26%)" figure surfaced only in a search summary; not verified, do not cite.

## Q4. Card design: minimum information, direction, production vs recognition, application/code questions, transfer, feedback

### Takeaway
Keep cards atomic and answer by producing the answer; practise each direction you need, because term-definition retrieval transfers poorly to the reverse direction. Definition cards alone should not be expected to build application ability: add application/code questions with the same kind of answers you want later, plus explanation, and show the correct answer afterwards.

### Cited Findings
Minimum information principle
- Wozniak's "Twenty rules" (1999): minimum information per item, cloze deletion, avoid sets and long enumerations, fight interference, use examples; two-way card pairs are acceptable redundancy. The article cites **no experimental studies**; evidence is the author's observations. [EXPERT][VENDOR][FULL] — [SuperMemo](https://www.supermemo.com/en/blog/twenty-rules-of-formulating-knowledge)

Direction
- Pan & Rickard 2017, term-definition facts, 4 experiments, multiple-choice training with feedback, tests at 48 h: vs restudy, retrieval practice consistently improved **term** retrieval, improved **definition** retrieval only after repeated practice, and gave **at best minimal transfer in either direction**. (Transfer did occur vs no training.) [PR][ABS] — [DOI](https://doi.org/10.1037/xap0000124)
- Steinel et al. 2007 (129 students, 20 second-language idioms): direction of learning mattered; on production tests productive learners had a sizable advantage, on recognition receptive learners did better. Different material type. [PR][ABS] — [DOI](https://doi.org/10.1017/s0272263107070271)
- Pan & Rickard 2018, stimulus-response rearrangement category (k=33): d = 0.22, CI [−0.02, 0.45]; **paired associates about 0.72, non-paired-associate materials about 0.06**. [PR][FULL] — [PDF](https://sc-pan.github.io/pdf/PR_2018.pdf)

Production vs recognition
- Rowland 2014 meta-analysis: initial recall tests produced larger testing effects than recognition tests. [PR][ABS] — [DOI](https://doi.org/10.1037/a0037559)
- Simulated-classroom study (2007), final test after 1 month: initial short-answer testing improved recall more than multiple-choice testing or restudy. [PR][ABS] — [DOI](https://doi.org/10.1080/09541440701326097)
- A 2023 online study (Swahili-English, 3 preregistered experiments) found covert vs overt responding made no difference to recall; surprisingly, when a memory rating was required on every trial, restudy beat retrieval, and without ratings retrieval beat restudy. [PR][ABS] — [DOI](https://doi.org/10.1007/s10648-023-09809-2)

Transfer and application questions
- Pan & Rickard 2018 (192 effect sizes, 122 experiments, N = 10,382): transfer vs nontesting reexposure d = 0.40, 95% CI [0.31, 0.50]. By category: test-format change 0.58; mediator/related cues 0.61; application and inference 0.32 [0.09, 0.56]; problem-solving 0.29 (not significant; worked examples about 0.05); rearrangement 0.22 (ns); untested-but-studied material 0.16 (ns). [PR][FULL] — [PDF](https://sc-pan.github.io/pdf/PR_2018.pdf)
- Same: same correct response at practice and final test added d = 0.35; elaborated retrieval practice (e.g. explanations/elaborative feedback or methods) added 0.22; both together 0.78; neither 0.21. In publication-bias (PEESE) analysis the baseline with neither dropped to about zero while moderator effects held. [PR][FULL] — [PDF](https://sc-pan.github.io/pdf/PR_2018.pdf)
- Agarwal 2019 (middle-school and college students): retrieval practice beat rereading/no quiz; **higher-order and mixed quizzes improved higher-order test performance, fact quizzes did not**. [PR][ABS] — [DOI](https://doi.org/10.1037/edu0000282)
- Gold, Tjaden & Carvalho 2026 (preregistered, N = 250, intro programming): code tracing and code writing with AI feedback beat video on a novel code-generation test, writing code best; video and tracing led to overconfidence, writing to underconfidence. Compares instruction formats, not flashcards. [PRE][2ND-level page summary of abstract] — [OSF/sciety](https://sciety.org/articles/activity/10.31234/osf.io/p428m_v1)
- Preprint on variability (2026): after initial instruction, retrieval practice generalized better than worked examples; without instruction, worked examples won with repeated items, and retrieval matched them when items were varied. [PRE][ABS] — [DOI](https://doi.org/10.31234/osf.io/473zy_v2)

Feedback
- Pashler et al. 2005 (258 subjects, Luganda-English pairs): showing the correct answer after an error increased 1-week retention by 494%; feedback after correct responses made little difference. [PR][ABS] — [PubMed 15641900](https://pubmed.ncbi.nlm.nih.gov/15641900/)
- Butler, Karpicke & Roediger 2008: feedback **doubled** retention of correct but low-confidence answers (multiple-choice, general knowledge). This qualifies the Pashler result. [PR][ABS] — [PubMed 18605878](https://pubmed.ncbi.nlm.nih.gov/18605878/)
- Feedback after multiple-choice tests (immediate or delayed) increased correct answers and reduced intrusion of wrong options. [PR][ABS] — [PubMed 18491500](https://pubmed.ncbi.nlm.nih.gov/18491500/); another study found delayed beat immediate feedback, and answer-until-correct equalled showing the answer. [PR][ABS] — [PubMed 18194050](https://pubmed.ncbi.nlm.nih.gov/18194050/)
- In Pan & Rickard's application/inference subset, a multivariable model associated correct-answer feedback with **less** transfer (−0.49); the authors warn this p value is unreliable (insufficient degrees of freedom). [PR][FULL] — [PDF](https://sc-pan.github.io/pdf/PR_2018.pdf)

### Inferences
- Add definition-to-term cards as **separate, separately scheduled** cards. Producing a short term is easy to self-grade; term-to-definition is the harder direction and needs repeated practice.
- Require a typed or spoken answer before reveal where practical (for a checkable record and self-grading discipline), though one study found covert and overt recall equivalent.
- Add application cards: "which annotation/bean scope/transaction behaviour applies here, and why?", "predict the output", "fix this snippet", "write the method signature". Use several varied scenarios per concept so the scenario is not memorized.
- Show on the answer side: the correct definition (idea units), a one-line why, and a minimal code example. Actual coding practice is still needed; the meta-analysis does not support expecting flashcards alone to yield problem-solving skill.
- Split long definitions into atomic cards (plausible and common practice, but expert advice).

### Gaps
- No controlled test of the minimum information principle itself was found (not searched exhaustively).
- No peer-reviewed study found on retrieval-practice flashcards for Java/Spring, or definition cards vs code cards in adult programmers.
- No direct evidence found on cloze vs question-answer cards for this material.

## Q5. Self-grading, delayed JOLs, confidence, hypercorrection, keyword/analogy aids

### Takeaway
Self-grading of recalled definitions is systematically overconfident; comparing the answer against listed idea units reduces (does not remove) the error, and judging after a delay is far more accurate than judging right after study. Analogies can aid inference but can cost literal accuracy and seed misconceptions; keyword mnemonics fade quickly.

### Cited Findings
Self-grading accuracy
- Rawson & Dunlosky 2007: students recalling key-term definitions and self-scoring (wrong/partial/correct) were overconfident for objectively incorrect answers; showing the correct definition during scoring improved accuracy, but some overconfidence remained. [PR][ABS] — [DOI](https://doi.org/10.1080/09541440701326022)
- Idea-unit study (QJEP, online 2010/2011): students often judged even commission errors fully or partly correct; judging whether each idea unit of the correct answer was present reduced overconfidence; self-generated idea units also helped; students were overconfident even grading others' answers. [PR][ABS] — [DOI](https://doi.org/10.1080/17470218.2010.502239)
- Dunlosky & Rawson 2012: greater self-monitoring accuracy was associated with better retention; overconfidence leads to ending practice too early. [PR, but 2ND: search-summary only] — [DOI](https://doi.org/10.1016/j.learninstruc.2011.08.003)
- Karpicke & Roediger 2008: students' performance predictions were uncorrelated with actual performance. [PR][ABS] — [PubMed 18276894](https://pubmed.ncbi.nlm.nih.gov/18276894/)

Delayed judgments of learning
- Rhodes & Tauber 2011 meta-analysis: delayed vs immediate JOLs greatly improved relative accuracy (g = 0.93; 4,554 participants, 112 effect sizes) with a small memory benefit (g = 0.08; 3,807 participants, 98 effect sizes). [PR][ABS] — [DOI](https://doi.org/10.1037/a0021705)

Confidence and hypercorrection
- Butterfield & Metcalfe 2001: high-confidence errors were the **most** likely to be corrected after feedback. [PR][ABS] — [PubMed 11713883](https://pubmed.ncbi.nlm.nih.gov/11713883/)
- Butler, Fazio & Marsh 2011: hypercorrection persisted after 1 week, but correction declined with delay and high-confidence errors were more likely than low-confidence ones to **return** if the correct answer was forgotten. [PR][ABS] — [PubMed 21989771](https://pubmed.ncbi.nlm.nih.gov/21989771/)

Mnemonics and analogies
- Dunlosky et al. 2013 review: the keyword mnemonic is hard to implement in some contexts and appears to help only limited materials and short retention intervals (contrast: practice testing is recommended). [PR][ABS] — [PubMed 26173288](https://pubmed.ncbi.nlm.nih.gov/26173288/)
- Wang & Thomas 1995 (3 experiments): keyword method beat semantic-context learning immediately but reversed after 2 days; extra study opportunities helped keyword learners' retention. [PR][ABS summary] — [UCF repository](https://stars.library.ucf.edu/facultybib1990/1498)
- Donnelly & McDaniel 1993 (4 experiments, scientific concepts): **literal** wording gave better basic-level (detail) answers; **analogy** gave better inferential answers; the pattern was strongest in science novices. [PR][ABS] — [PubMed 8345330](https://pubmed.ncbi.nlm.nih.gov/8345330/)
- Follow-up (2000): with prior knowledge engaged, analogy **decreased** performance; it helped when contact with prior knowledge was discouraged. [PR][ABS] — [PubMed 11082862](https://pubmed.ncbi.nlm.nih.gov/11082862/)
- Spiro, Feltovich & Coulson (1989 chapter): single analogies often produce entrenched wrong knowledge and tempt learners to reduce a concept to the analogy's mapping; they propose multiple analogies. Mainly theoretical/case-based argument. [scholarly chapter][ABS] — [DOI](https://doi.org/10.1017/cbo9780511529863.023)

### Inferences
- Change "knew / did not know" grading to a checklist: before reveal, commit to an answer; on reveal, show 2-4 required idea units; count "knew" only if all are present. Partial counts as a miss (strictness rule is a design choice, not tested here).
- Optionally capture confidence (sure / unsure) before reveal. Sure-but-wrong: show a contrast explanation and schedule an early re-check (next day), since such errors can return. Unsure-but-right: show feedback and consider not promoting aggressively. Neither scheduling rule has been directly tested in the sources found.
- The spaced review itself already supplies a delayed judgment; do not let learners mark cards "known" or retire them right after studying.
- Keep the analogy as a secondary element below the literal definition, labelled with where it breaks down; grade against the literal idea units, never the analogy. Consider hiding it behind a toggle or showing it mainly on misses, and rewrite or add a second analogy for cards with repeated errors.

### Gaps
- No evidence found specifically on binary vs multi-level self-rating and its effect on learning in flashcard schedulers.
- No evidence found on daily-life analogies placed on the answer side of programming flashcards; the analogy studies used science texts.
- Hypercorrection studies mainly use general-knowledge facts; transfer to technical concept definitions is untested here.
