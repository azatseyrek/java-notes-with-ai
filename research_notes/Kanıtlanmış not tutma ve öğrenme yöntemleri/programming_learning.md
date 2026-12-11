# How experienced programmers best learn a new language or framework (context: frontend developer learning Java / Spring Boot from video tutorials)

Compiled 2026-11-25. Verification tags on findings:
- **[FT]** = checked in the full text (or the relevant sections of it)
- **[Page]** = checked on an abstract, official documentation page or other directly fetched page (small-model summary of the page)
- **[2nd]** = secondhand: seen only in a search-result summary, a blog or a citing source. Verify before quoting numbers.

## 1. Instructional methods (worked examples, completion/faded, Parsons, PRIMM, tracing, building) and expertise reversal

### Takeaway
Most programming-specific evidence is from novices; it favours guided practice with feedback over watching, and shows Parsons problems mainly save time rather than add learning. The expertise reversal effect is meta-analytically supported (general domains): as relevant prior knowledge rises, heavy guidance stops helping and begins to hurt, so an experienced developer should fade guidance quickly on familiar concepts and keep it for unfamiliar ones.

### Cited Findings

**Expertise reversal**
- [2nd] Meta-analysis (60 experimental studies, 176 effect sizes, 5,924 participants): low-prior-knowledge learners learned more from high-assistance instruction (d = 0.505); high-prior-knowledge learners learned more from low-assistance instruction (d = −0.428). Moderators: how prior knowledge was assessed, educational level, content domain. Tetzlaff, Simonsmeier, Peters & Brod 2025, *Learning and Instruction* 98 — [pedocs record](https://www.pedocs.de/frontdoor.php?la=en&source_opus=34113&nr=1&anker=start&zeitschriftentitel=Learning+and+instruction&zeitschriftenjahr=2025&zeitschriftenband=98) (direct fetch failed; numbers come from the search summary of this record)
- [2nd] Kalyuga, Chandler, Tuovinen & Sweller 2001 (*J. Educ. Psych.* 93:579–588): worked examples were more efficient for inexperienced learners at first; as experience grew, the problem-solving group improved more. Participants were trade apprentices, not programmers — [search listing](https://www.bohrium.com/paper-details/when-problem-solving-is-superior-to-studying-worked-examples/812134562300690433-11152)
- [Page] MIT Open Learning summary: worked examples are most effective for non-experts, experts benefit more from attempting problems; worked examples need learner self-explanation and several varied examples; fade support by having learners solve more of the steps — [MIT Open Learning](https://openlearning.mit.edu/mit-faculty/research-based-learning-findings/worked-and-faded-examples)

**Worked examples, subgoal labels**
- [FT] Semester-long CS1 study, 265 students, half with subgoal-labeled worked examples: average quiz score 48% vs 41% (d = 0.44); total quiz score d = 0.42; average exam score 75% vs 72% (d = 0.20, p = .24, not significant); total exam score 140.3 vs 128.2 of 200 (d = 0.26, p = .04, driven by more exams taken). Among students who took all exams, scoring ≤70% average was 44% (control) vs 25% (subgoal). Benefit concentrated in fewer dropouts/fails, not a higher exam average — [Margulieux, Morrison & Decker 2020 (author PDF)](https://par.nsf.gov/servlets/purl/10171482)
- [FT] A computing-education review states that the worked-example effect shrinks and can reverse as expertise rises, and that learning is best when worked examples are interleaved with similar practice problems — [Ericson et al. 2022 ITiCSE working group](https://acris.aalto.fi/ws/portalfiles/portal/131069230/Parsons_Problems_and_Beyond_-_Systematic_Literature_Review_and_Empirical_Study_Designs_.pdf)

**Parsons problems (reorder scrambled code blocks)**
- [FT] In the 2022 review, 11 papers gave speed evidence: Parsons problems were significantly faster than completing a tutorial, fixing buggy code, writing code, or assembling a blocks-based solution; one study found no speed advantage when the required solution differed from the common student solution — [Ericson et al. 2022](https://acris.aalto.fi/ws/portalfiles/portal/131069230/Parsons_Problems_and_Beyond_-_Systematic_Literature_Review_and_Empirical_Study_Designs_.pdf)
- [FT] Only two randomized controlled studies (at that date) compared learning gains of Parsons vs writing equivalent code, both with undergraduates in Python — [same review](https://acris.aalto.fi/ws/portalfiles/portal/131069230/Parsons_Problems_and_Beyond_-_Systematic_Literature_Review_and_Empirical_Study_Designs_.pdf)
- [FT, citing a study not read] One study (Fabic et al. 2017, mobile Python tutor) found Parsons problems helped novices while fix-and-write activities helped more advanced students more; the review flags possible expertise reversal as under-studied — [same review](https://acris.aalto.fi/ws/portalfiles/portal/131069230/Parsons_Problems_and_Beyond_-_Systematic_Literature_Review_and_Empirical_Study_Designs_.pdf)
- [2nd] Follow-up working group summary: Parsons problems are typically easier and faster than writing from scratch, with equivalent learning gains — [Ericson et al. 2023](https://strathprints.strath.ac.uk/86100/1/Ericson_etal_ITiCSE_2023_Conducting_multi_institutional_studies_of_Parsons_problems.pdf)

**PRIMM (Predict, Run, Investigate, Modify, Make)**
- [Page] Controlled mixed-methods study, 493 students aged 11–14, 13 schools, 8–12 weeks: PRIMM classes did better on the post-test than controls. Effect size and p-value were not available on the page — [Sentance, Waite & Kallia 2019 record](https://eprints.gla.ac.uk/229013)

**Tracing vs writing vs watching**
- [FT] Preregistered online experiment, N = 250 adults (mean age 39; mixed background, from about 27% with no programming experience to about 21% self-taught and 8% with a CS-related degree), one short Python lesson, three arms: 5-minute video (n=50), nine PythonTutor-traced worked examples (n=100), nine code-writing tasks with AI feedback (n=100). On novel code-writing questions both practice arms beat video (b = 6.15, p < .001) and writing beat tracing (b = 11.99, p < .001). Video and tracing learners overestimated their performance; writers underestimated it. Instruction time did not differ significantly between video and practice (pooled), but writing took longer than tracing. Video learners reported more distraction. Post-lesson judgments of learning did not differ by format. Caveats: immediate test, single brief session, final test resembled the writing task, feedback quality not manipulated, no experienced developers as a group — [Gold, Tjaden & Carvalho 2026, CogSci proceedings](https://escholarship.org/uc/item/6vq9j198)

**Attempting before instruction; self-explanation (not programming-specific)**
- [2nd] Productive-failure meta-analysis (53 studies, 166 comparisons of problem-solving-then-instruction vs the reverse): favours problem-solving first, Hedges' g about 0.37–0.58 when implemented with high fidelity to productive-failure design; a publication-bias-corrected estimate up to g = 0.87 is also reported — [Sinha & Kapur 2021 listing](https://ouci.dntb.gov.ua/works/4KnMgZq7)
- [2nd] Self-explanation meta-analysis (69 effect sizes, 64 reports): g = 0.55 — [Bisra et al. 2018](https://doi.org/10.1007/s10648-018-9434-x)

### Inferences
- Expertise is concept-specific. A senior frontend developer is plausibly "high prior knowledge" for control flow, functions, HTTP, JSON, async concepts and testing ideas, but closer to novice for JVM execution, Java nominal typing and generics, annotations, dependency injection, JPA/transactions and build tooling. Expertise reversal therefore argues for variable pacing: skim or attempt-first on the former, study worked examples with self-explanation then fade on the latter.
- The Tetzlaff effects compare assistance levels within general instructional research; applying them to "tutorial vs build it yourself" for developers is an extrapolation.
- Parsons problems and PRIMM are scaffolds validated on beginners. For an experienced developer their useful residue is probably "predict before run" and "modify before make", not block reordering.
- A completion/fading sequence for Spring (watch one full controller/service/repository slice; rebuild the next with gaps; write the third from a spec) follows from the fading and expertise-reversal logic, but this exact sequence has not been tested.

### Gaps
- No controlled study found testing any of these methods on experienced developers learning a second stack.
- Completion problems and faded examples: primary programming evidence (e.g. van Merriënboer 1990; Renkl & Atkinson fading studies) was not retrieved or verified. Treat claims about their effect sizes as unverified here.
- PRIMM effect size not retrieved. Effect sizes for Parsons vs writing (Ericson et al. 2017, 2018) not retrieved; only the "equal learning, often faster" direction.
- Code-tracing research beyond the one 2026 experiment (e.g. Lister, Xie et al.) was not reviewed.
- Retrieval practice and spacing specifically in programming were not searched.

## 2. Transfer from prior languages: positive and negative transfer, and using JavaScript/TypeScript analogies

### Takeaway
Prior knowledge transfers on surface similarity: it helps when syntax and meaning both match, misleads when syntax matches but meaning differs, and often fails to activate when meaning matches but syntax differs. Explicit side-by-side comparison, especially of the "looks the same, behaves differently" cases, has the best (still limited) support.

### Cited Findings

**Experienced programmers (Shrestha, Botta, Barik & Parnin, ICSE 2020)**
- [FT] Manual coding of 450 Stack Overflow posts (30 per language pair, 15 pairs, 18 languages): 276 (61%) of cross-language posts contained incorrect assumptions traced to the prior language, 174 (39%) correct ones (Cohen's κ = 0.89). The authors caution this shows interference occurs; it does not mean programmers are wrong 61% of the time. Share of posts with correct assumptions for pairs involving Java (the pair notation does not by itself give the direction of transfer): <Kotlin, Java> 20%, <Scala, Java> 27%, <Clojure, Java> 33%, <Java, C#> 53%, <PHP, Java> 53%; no JavaScript/TypeScript–Java pair is listed — [full paper](https://par.nsf.gov/servlets/purl/10139116)
- [FT] Interviews with 16 professionals (5–31 years' experience, mean 12.8; 14 language transitions; switched within the past 6 months): they mostly learned on their own, used just-in-time opportunistic learning (docs, video tutorials, search, colleagues), and related new features to known ones. The text says every participant used just-in-time learning, although its theme table lists only seven for that theme — [paper](https://par.nsf.gov/servlets/purl/10139116)
- [FT] Five difficulty themes: old habits needing suppression; paradigm "mindshifts"; little or no mapping to known features; difficulty searching for terms and documentation; retooling (IDE, build). Some participants deliberately treated the new language as brand new when mapping was more trouble than help — [paper](https://par.nsf.gov/servlets/purl/10139116)
- [FT] Authors' conclusion: relating new to known is expedient but causes interference when the languages differ in major ways; informal approaches can leave an incomplete understanding. They suggest resources that teach via a known language are useful, and cite earlier work (Bower & McIver, "continual and explicit comparison", C++→Java) in which students benefited. This is a qualitative/observational study, not a test of an intervention — [paper](https://par.nsf.gov/servlets/purl/10139116)

**Semantic transfer model (Tshukudu & Cutts; Tshukudu PhD thesis, Glasgow 2022; relative novices, Python→Java)**
- [FT] Three construct types: True Carryover (TCC: similar syntax, same semantics, e.g. while loop) gives positive transfer; False Carryover (FCC: similar syntax, different semantics, e.g. integer division) gives negative transfer; Abstract True Carryover (ATCC: different syntax, same underlying semantics, e.g. Java objects vs Python dictionaries) gets little or no transfer because it is perceived as new — [thesis](https://theses.gla.ac.uk/82984/1/2022TshukuduPhD.pdf); associated paper: Tshukudu & Cutts, ICER 2020, pp. 227–237
- [FT] First-encounter Java quiz, N = 46 (mean out of 3): TCC 2.08, FCC 0.14, ATCC 0.58; FCC fell from 2.41 on the Python version to 0.14 in Java. Examples (proportion correct Python → Java): string equality .86 → .04; variable reassignment/typing .91 → .09; block scoping .63 → .01 — [thesis](https://theses.gla.ac.uk/82984/1/2022TshukuduPhD.pdf)
- [FT] Replication, N = 101: TCC 2.14, FCC 0.25, ATCC 0.71 (out of 3) — [thesis](https://theses.gla.ac.uk/82984/1/2022TshukuduPhD.pdf)
- [FT] Short intervention, students randomly allocated to seminar groups (47 intervention, 50 control): 10 minutes on how transfer misleads plus 40 minutes of paired Java↔Python mapping vs ordinary Java problem solving. Post-quiz FCC mean 3.10 vs 1.53 (p < .001); TCC 4.22 vs 3.98 (p = .164). Integer division correct .96 vs .19. One discussion sentence in the thesis says the intervention group "still performed lower" on these concepts, contradicting its own table (apparent error) — [thesis](https://theses.gla.ac.uk/82984/1/2022TshukuduPhD.pdf)
- [FT] Course-level pedagogy (predict via "guess quiz", feedback, explicit compare-and-correct for FCC, compare-and-connect bridging for ATCC), week-3 Java quiz (out of 4), control cohort 2019 n = 30 vs intervention cohort 2020 n = 32: TCC 3.47 vs 3.55 (p = .525); FCC 1.10 vs 2.75 (p = .001); ATCC 1.70 vs 2.41 (p = .020). Not randomized; cohorts also differed in face-to-face vs online delivery — [thesis](https://theses.gla.ac.uk/82984/1/2022TshukuduPhD.pdf)
- [FT] In that cohort 85% agreed or strongly agreed that showing differences helped, 78% for similarities, 47% for the dictionary↔object analogy (50% undecided) — [thesis](https://theses.gla.ac.uk/82984/1/2022TshukuduPhD.pdf)

**Concrete TypeScript ↔ Java / Spring mismatches from official docs**
- [Page] Java/C# types are nominal and exist at runtime; TypeScript's type system is structural and fully erased (structurally identical classes are interchangeable; generic type arguments are unavailable at runtime). Free functions are the preferred model in JavaScript, and singletons/static classes as used in Java/C# are unnecessary in TypeScript — [TypeScript handbook for Java/C# programmers](https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes-oop.html)
- [Page] Spring's default bean scope is singleton, meaning one instance per bean definition per IoC container, which differs from the Gang-of-Four singleton (one per class per ClassLoader) — [Spring Framework reference: bean scopes](https://docs.spring.io/spring-framework/reference/core/beans/factory-scopes.html)

### Inferences
- Use a three-column habit for each new concept: "same (TCC)", "false friend (FCC)", "new look, old idea (ATCC)". Spend little time on the first, write a failing/passing test for each of the second, and explicitly build the bridge for the third (the thesis shows learners will not do it spontaneously).
- Candidate JS/TS→Java false friends to verify against Java documentation and by running code (based on general language knowledge, not on any study retrieved here): `==` on strings/objects (reference identity in Java vs value comparison for JS strings); integer division (`7/2`); `var` and `final` vs `var`/`const`; lambdas capturing only effectively final locals; interfaces and generics (nominal vs structural, with erasure in both but different consequences); `null` vs `undefined`.
- Candidate partial analogies that need an explicit "where it breaks" line: Promise vs CompletableFuture (and the default blocking request-per-thread style of Spring MVC vs the event loop); npm vs Maven/Gradle; Express middleware vs servlet filters/interceptors; decorators vs annotations (annotations are metadata processed by the framework, not wrapping functions per se); Angular/NestJS DI vs Spring DI. These are unresearched hypotheses, not findings.
- Where there is no mapping (e.g. checked exceptions, transaction propagation, JPA persistence context, thread safety of singleton beans), forced analogies are a risk; Shrestha's participants sometimes did better treating such things as new.

### Gaps
- No study found on JavaScript/TypeScript→Java or on framework transfer (e.g. React/Node→Spring).
- The MPLT quantitative evidence is on students (largely Python→Java), not experienced professionals; effects for experts are unknown.
- Intervention effects were measured by code-comprehension quizzes shortly after teaching; no long-term retention or code-writing outcomes retrieved.

## 3. Passive video watching vs active engagement (ICAP, segmenting, pausing, interactivity)

### Takeaway
Doing something generative with a video (explaining, comparing, answering, writing code) is better supported than watching or merely pausing; segmenting gives a small-to-medium benefit. Watching alone can leave learners overconfident.

### Cited Findings
- [FT] ICAP classifies engagement by overt behaviour and predicts learning rises Passive < Active < Constructive < Interactive — [Chi & Wylie 2014, *Educational Psychologist* 49(4):219–243](https://education.asu.edu/sites/default/files/lcl/chiwylie2014icap_2.pdf)
- [FT] ICAP's examples for observing a video: Passive = watching without doing anything else; Active = pausing, playing, fast-forwarding, rewinding; Constructive = explaining concepts in the video, comparing and contrasting with prior knowledge or other materials; Interactive = debating justifications or discussing similarities and differences with a peer. Verbatim note-taking and copying solution steps are listed as Active; notes in one's own words and self-explaining are Constructive. Constructive output must contain ideas beyond what was given — [Chi & Wylie 2014](https://education.asu.edu/sites/default/files/lcl/chiwylie2014icap_2.pdf)
- [FT] In one study cited in the paper (Menekse et al. 2013, materials science with text/graphs, not video), learning improved roughly 8–10% with each step up the modes. Not a general effect size. The authors also acknowledge deep covert processing can occur while someone appears passive — [Chi & Wylie 2014](https://education.asu.edu/sites/default/files/lcl/chiwylie2014icap_2.pdf)
- [2nd] A 2018 classroom study by Chi and colleagues found significantly more learning from Constructive than Active activities, while teachers struggled to design Constructive/Interactive tasks — [Chi et al. 2018, *Cognitive Science*](https://education.asu.edu/sites/default/files/lcl/chi_et_al-2018-cognitive_science.pdf)
- [2nd] Segmenting meta-analysis (56 investigations, 88 comparisons): significant small-to-medium benefits for retention and transfer, reduced cognitive load; for retention, learners with high prior knowledge benefited more than those with little or none — [Rey et al. 2019, *Educ. Psych. Review* 31:389–419](https://is.tuebingen.mpg.de/publications/rey2018segmenting) (exact d values not verified; publisher pages blocked automated access)
- [2nd] Interpolating memory tests into recorded lectures reduced mind wandering, increased note-taking and improved learning (two experiments; general lecture content, not programming) — [Szpunar, Khan & Schacter 2013, PNAS](https://pmc.ncbi.nlm.nih.gov/articles/PMC3631699)
- [FT] Programming: video-only learners scored lower on code writing than both code-tracing and code-writing learners, and overestimated their performance (design and caveats in section 1) — [Gold et al. 2026](https://escholarship.org/uc/item/6vq9j198)
- [2nd] Counter-evidence from software training: a report on video-based software training notes that in an earlier study a video-only group reached outcomes comparable to video-plus-practice groups — [STC *Technical Communication*](https://www.stc.org/techcomm/?p=28981) (details not verified)
- [FT] Analysis of 30 popular online coding tutorials (2017; mostly interactive tutorials, games, MOOCs, web references): most offered goal-directed practice with immediate but shallow feedback; almost half gave no feedback on errors; few adapted to prior coding knowledge; only five explained when and why to use a command or function; none gave detailed systematic problem-solving instruction — [Kim & Ko, SIGCSE 2017](https://faculty.washington.edu/ajko/papers/Kim2017CodingTutorialEvaluation.pdf)

### Inferences
- Pausing and typing along verbatim is "Active" in ICAP terms, not "Constructive". To become constructive, add prediction, a self-explanation, a TS↔Java comparison, or an unshown modification.
- Pause at conceptual boundaries (one annotation, one layer, one request flow), because segmenting evidence concerns meaningful segments plus processing time; no evidence fixes a segment length.
- Since Kim & Ko found tutorials rarely explain when/why or adapt to prior knowledge, the learner has to supply "when would I use this, and what is the alternative?" and skip known material.
- A peer or an AI used as a questioning partner might approximate the Interactive mode only if both sides contribute substantively; this was not tested for AI in the sources retrieved.

### Gaps
- No controlled study found that isolates pause-and-code-along vs watch-then-rebuild for programming videos, or that involves professional developers watching tutorials.
- A search summary mentioned an experimental test finding the reverse of ICAP's ordering (passive best), suggesting boundary conditions such as task complexity and preparedness; the specific source could not be identified, so verify before citing.
- Playback speed, captions and video length were not searched.

## 4. Deliberate practice, project-based practice, and "tutorial hell": evidence vs popular claims

### Takeaway
Practice matters but "deliberate practice explains expertise" is overstated, and there is little direct experimental evidence on deliberate or project-based practice for professional developers. "Tutorial hell" is a popular label for which no research was found; the nearest evidence is that watching inflates self-assessment relative to producing code.

### Cited Findings
- [2nd] Meta-analysis (total N = 11,135): deliberate practice explained 26% of performance variance in games, 21% in music, 18% in sports, 4% in education and less than 1% in professions — [Macnamara, Hambrick & Oswald 2014 (abstract record)](https://pubmed.ncbi.nlm.nih.gov/24986855/), quoted via a [2019 review](https://frontiersin.org/article/10.3389/fpsyg.2019.02396/full); about 12% overall per [Princeton news](https://www.princeton.edu/news/2014/07/03/becoming-expert-takes-more-practice)
- [2nd] The estimate is disputed: critics argue the inclusion criteria and measures understate the role of deliberate practice (see the [2019 review](https://frontiersin.org/article/10.3389/fpsyg.2019.02396/full))
- [Page] Grounded theory from a mixed-methods survey of 335 developers: self-assessed expertise is context-dependent, and years of experience do not necessarily indicate expertise — [Baltes & Diehl, ESEC/FSE 2018](https://arxiv.org/abs/1807.06087)
- [Page] Same paper: 38.7% of 204 respondents said they regularly monitor their development activity; feedback comes mainly from co-workers/supervisors; 54.3% (of two of the samples) reported a mentor; 41.5% of 205 had observed performance decline over time, with unchallenging routine work the most common demotivator mentioned (8 mentions). It cites Zhou & Mockus: performance improves when developers keep taking on tasks of increasing difficulty and centrality. Self-report data, not causal — [ar5iv full text](https://ar5iv.arxiv.org/html/1807.06087)
- [FT] Kim & Ko treat writing code with goals and targeted feedback as the basis for deliberate practice and found tutorial feedback rarely precise enough — [Kim & Ko 2017](https://faculty.washington.edu/ajko/papers/Kim2017CodingTutorialEvaluation.pdf)
- [FT] Writing code with elaborated feedback produced the highest immediate performance and removed overconfidence (it produced underconfidence) in a short novice-level lesson — [Gold et al. 2026](https://escholarship.org/uc/item/6vq9j198)

### Inferences
- A defensible version of "deliberate practice" for this context: a specific sub-skill slightly beyond current ability, an attempt without the tutorial open, fast precise feedback (compiler, tests, logs, reviewer), then a corrected retry. "Build projects" alone does not guarantee these features.
- "Tutorial hell" can be restated testably: can the learner rebuild the feature, or adapt it to a new requirement, without the video? If not, the session produced familiarity rather than demonstrated skill.
- Professional-domain results (<1% variance) mostly reflect hard-to-measure practice and performance; they should not be read as "practice does not matter" at work.

### Gaps
- No controlled or longitudinal study found on project-based learning for experienced developers adopting a framework, and no meta-analysis of project-based programming instruction was searched.
- No peer-reviewed research on "tutorial hell" surfaced (single targeted search, so absence is not established).
- Macnamara et al. abstract could not be fetched directly (cookie wall).

## 5. Evidence-based session protocol (before, during, after a tutorial)

### Takeaway
A sensible protocol is attempt/predict first, watch in conceptual segments while generating explanations and TS↔Java contrasts, then rebuild and modify without the video with real feedback. Each component has some support, but the assembled protocol has not been tested, particularly on experienced developers.

### Cited Findings
Evidence basis for the steps (details and caveats in sections 1–4):
- [2nd] Less assistance suits high-prior-knowledge learners (d = −0.428 direction); more suits low (d = 0.505) — [Tetzlaff et al. 2025](https://www.pedocs.de/frontdoor.php?la=en&source_opus=34113&nr=1&anker=start&zeitschriftentitel=Learning+and+instruction&zeitschriftenjahr=2025&zeitschriftenband=98)
- [2nd] Problem-solving before instruction can beat the reverse order — [Sinha & Kapur 2021](https://ouci.dntb.gov.ua/works/4KnMgZq7)
- [FT] Predict ("guess quiz"), feedback, then explicit comparison/bridging improved false-carryover and abstract-carryover understanding (non-randomized cohorts) — [Tshukudu thesis](https://theses.gla.ac.uk/82984/1/2022TshukuduPhD.pdf)
- [Page] Predict → Run → Investigate → Modify → Make improved post-test results in school pupils — [Sentance et al. 2019](https://eprints.gla.ac.uk/229013)
- [2nd] Segmenting helps retention and transfer — [Rey et al. 2019](https://is.tuebingen.mpg.de/publications/rey2018segmenting)
- [2nd] Interpolated memory tests improve lecture learning and attention — [Szpunar et al. 2013](https://pmc.ncbi.nlm.nih.gov/articles/PMC3631699)
- [2nd] Self-explanation g = 0.55 — [Bisra et al. 2018](https://doi.org/10.1007/s10648-018-9434-x)
- [FT] Comparing video content with prior knowledge is a Constructive activity; pausing/rewinding is only Active — [Chi & Wylie 2014](https://education.asu.edu/sites/default/files/lcl/chiwylie2014icap_2.pdf)
- [FT] Code writing with feedback beat tracing, which beat video; video learners overestimated themselves — [Gold et al. 2026](https://escholarship.org/uc/item/6vq9j198)

### Inferences
Proposed protocol (a synthesis; time limits and counts are practical defaults, not research findings).

**Before (about 5–10 minutes)**
1. Pick one capability as the goal ("expose a validated POST endpoint with a service and a test"). Basis: goal-directed practice (Kim & Ko framing; weak/indirect).
2. Sort the tutorial's topics into familiar vs unfamiliar. Skim or skip familiar ones; plan full study for unfamiliar ones. Basis: expertise reversal (moderate, extrapolated).
3. Attempt the task or sketch the design from TS/Node knowledge before watching; time-box it. Basis: productive failure (moderate, not tested on developers).
4. Write predictions: "In TS this is X; I expect Java/Spring to do Y." Mark suspected false friends. Basis: MPLT guess-quiz pedagogy (moderate, students).

**During**
5. Stop at each conceptual boundary. Before the presenter runs code or reveals the next step, predict output, error or next line. Basis: PRIMM predict, segmenting (moderate/indirect).
6. Close or hide the code and answer from memory: what did this do, why is it needed, when would I not use it? Basis: interpolated testing and self-explanation (moderate, non-programming).
7. Keep a contrast table: concept | TS analogue | same / false friend / new | where the analogy breaks. Write it in own words; no verbatim transcription. Basis: ICAP constructive, MPLT (moderate).
8. Type code mainly for unfamiliar constructs, and then change something the video did not show (rename, break an annotation, send bad input) with a prediction first. Basis: PRIMM investigate/modify; code writing with feedback (moderate).

**After**
9. Without the video, rebuild the slice from a short spec; use compiler, tests and docs as feedback; consult the video only after a genuine attempt. Basis: writing practice with feedback (moderate, novices, immediate outcomes).
10. Add one requirement the tutorial did not cover (transfer test). For familiar territory go straight here; for new territory first do a partially completed version (fading). Basis: expertise reversal and fading (indirect).
11. Verify each suspected false friend with a tiny test and record the result. Basis: explicit compare-and-correct (moderate).
12. Calibrate: before running the tests, predict whether they will pass and rate confidence; note gaps. Basis: overconfidence after watching (single study).
13. Schedule a short from-memory rebuild or recall of the contrast table a few days later. Basis: general retrieval/spacing literature, which was outside this note's searches (no source verified here).

Success criterion: the feature can be rebuilt and modified without the video, and each false friend can be explained.

### Gaps
- No study validates this protocol or any complete tutorial-session protocol for experienced developers.
- No evidence retrieved on optimal segment length, session length, watch-to-build ratio, time-box for the initial attempt, or review intervals.
- The role of AI assistants during learning (beyond the AI-feedback condition in Gold et al.) was not researched.
