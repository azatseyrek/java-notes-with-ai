# Note-taking methods and knowledge organization: what the evidence supports

Research date: 2026-11-25. Context for inferences: an experienced software developer learning Java / Spring Boot from video tutorials, with an AI assistant that answers questions and writes the topic notes, glossary and flashcards into a local knowledge base.

Verification tags used on every finding:
- **[FULL]** = text of the paper extracted and read directly.
- **[PAGE]** = the paper's page/abstract/HTML was fetched (read through a summarising fetch tool).
- **[SEARCH]** = seen only in search-result text/summary of the publisher page or abstract; re-check before quoting precisely.
- **[2ND]** = secondhand (another paper, review, blog or news item reporting it).

## KQ1. What do meta-analyses and core studies report (note-taking vs review, maps, generative learning, question-based notes, outlining, video pausing)?

### Takeaway
The best-supported practices are learner-generated processing (explaining, self-testing, building concept maps or comparison matrices, generating questions) and actually reviewing notes; the effect of merely taking notes is positive but modest. Learner-controlled pausing of video has weaker support than designer-made segmentation, and I found no meta-analysis testing outlining or "pause to take notes" specifically.

### Cited Findings

**Taking vs reviewing notes**
- Kobayashi (2005), meta-analysis of 57 note-taking vs no-note-taking comparison studies (encoding effect, i.e. no review); the abstract frames the encoding effect as positive but modest on the basis of prior meta-analyses. [SEARCH] — [ScienceDirect](https://www.sciencedirect.com/science/article/abs/pii/S0361476X04000621)
- A pooled weighted effect of 0.22 (131 independent samples) is attributed to Kobayashi 2005 in a search summary; I could not confirm it against the paper (publisher page returned 403). [2ND, unverified] — [ScienceDirect](https://www.sciencedirect.com/science/article/abs/pii/S0361476X04000621)
- Kobayashi (2006, Educational Psychology 26:459-477), combined note-taking/reviewing: citing sources conflict. Some attribute d = 0.75-0.77 to note-taking plus review vs listening/reading only; a search summary reports 0.36 (95% CI .26-.46) as a mean in the 2006 paper, and a thesis attaches .36 to the effect of interventions on spontaneous note-taking/reviewing. Do not quote either number without the paper. [2ND, conflicting] — [ResearchGate listing](https://www.researchgate.net/publication/247513702_Combined_Effects_of_Note-Taking-Reviewing_on_Learning_and_the_Enhancement_through_Interventions_A_meta-analytic_review); [SJSU thesis](https://scholarworks.sjsu.edu/cgi/viewcontent.cgi?article=4925&context=etd_theses)
- The literature summarised by Flanigan et al. (2024): students who take AND review notes tend to achieve more than those who take but do not review, indicating the primary benefit comes from review (citing Armbruster 2000; Kiewra 1985; Knight & McKelvie 1986; Luo et al. 2018). [FULL for the summary; underlying studies 2ND] — [Flanigan et al. 2024, PDF copy](https://utstat.toronto.edu/reid/sta2212s/lecturenotesmeta.pdf), DOI 10.1007/s10648-024-09914-w

**Concept / knowledge maps**
- Nesbit & Adesope (2006, Review of Educational Research 76:413-448): 67 effect sizes, 55 studies, 5,818 participants; concept maps associated with increased knowledge retention; effects ranged small to large depending on use and comparison treatment. [SEARCH, abstract] — [author page](https://sfu.ca/~jcnesbit/articles/nesbitadesope2006.htm)
- Same review, as quoted by Fiorella & Mayer: average weighted d = 0.87 favouring self-generated concept maps. [2ND] — [Fiorella & Mayer 2016, PDF copy](https://bootcampmilitaryfitnessinstitute.com/wp-content/uploads/2016/01/eight-ways-to-promote-generative-learning-fiorella-mayer-2015.pdf)
- Schroeder, Nesbit, Anguiano & Adesope (2018, Educ Psychol Rev 30): 142 independent effect sizes, n = 11,814; overall g = 0.58 (p < .001); constructing maps g = 0.72 vs studying ready-made maps g = 0.43 (each against its own comparison conditions); benefit in STEM and non-STEM. [SEARCH, abstract] — [Springer](https://link.springer.com/doi/10.1007/s10648-017-9403-9); [SFU repository](https://summit.sfu.ca/item/17789)
- A 2024 science-achievement meta-analysis of concept mapping reports a mean effect g = 0.776. [SEARCH] — [Springer](https://link.springer.com/article/10.1007/s10648-024-09877-y)

**Generative learning strategies (Fiorella & Mayer 2016, "Eight ways", Table 1)**
- Positive comparisons / median d: summarizing 26 of 30, 0.50; concept mapping 23 of 25, 0.62; knowledge mapping 5 of 6, 0.43; matrix organizer 8 of 8, 1.07; drawing 26 of 28, 0.40; imagining 16 of 22, 0.65; self-testing 70 of 76, 0.57; self-explaining 44 of 54, 0.61; teaching 17 of 19, 0.77; enacting 36 of 49, 0.51. These are median effects from the authors' narrative review (table from Fiorella & Mayer 2015 book), not a formal meta-analysis. [FULL] — [PDF copy](https://bootcampmilitaryfitnessinstitute.com/wp-content/uploads/2016/01/eight-ways-to-promote-generative-learning-fiorella-mayer-2015.pdf), DOI [10.1007/s10648-015-9348-9](https://link.springer.com/doi/10.1007/s10648-015-9348-9)
- Boundary conditions from the same paper: summarizing works best for short, non-spatial expository material and may need substantial training; mapping may need pretraining and guidance; many strategies (summarizing, mapping, drawing, self-explaining) tend to help less-skilled / low-prior-knowledge learners most; effectiveness depends on the quality of what the learner generates. [FULL] — [PDF copy](https://bootcampmilitaryfitnessinstitute.com/wp-content/uploads/2016/01/eight-ways-to-promote-generative-learning-fiorella-mayer-2015.pdf)
- One study reported there (Ponce & Mayer 2014): filling in a comparison matrix while reading beat conventional note-taking on summary and cloze tests, d = 1.10. [2ND, single study] — same PDF
- Self-explanation prompts, Bisra et al. (2018): 69 effect sizes from 64 reports, g = 0.55. [SEARCH, abstract] — [Springer](https://link.springer.com/article/10.1007/s10648-018-9434-x)
- Text-generation tasks vs reading (Schindler & Richter 2023, multilevel meta-analysis): g = 0.41; larger when the generation task adds processing the text does not already stimulate. This is generation in general, not note-taking. [SEARCH] — [Springer](https://link.springer.com/article/10.1007/s10648-023-09758-w)

**Question-based notes**
- Ebersbach, Feierabend & Barzagar Nazari (2020, Applied Cognitive Psychology 34:724-736): 82 university students randomly assigned; after one week, writing one's own test questions and being tested both beat restudy and did not differ from each other. [SEARCH] — [Univ. Kassel repository](https://kobra.bibliothek.uni-kassel.de/handle/123456789/11565); percentages (56% vs 42%) via [Edutopia](https://www.edutopia.org/article/using-student-generated-questions-promote-deeper-thinking) [2ND]

**Video lectures, pausing and segmenting**
- Rey et al. (2019) segmenting meta-analysis (56 investigations, 88 comparisons): overall retention d = 0.32, transfer d = 0.36, lower cognitive load d = 0.23, more learning time (d = -0.92 in the paper's sign convention). [FULL] — [PDF](https://maria-wirzberger.de/wp-content/uploads/2019/01/Rey2019_Article_AMeta-analysisOfTheSegmentingE.pdf), DOI 10.1007/s10648-018-9456-4
- Same paper, split by control: system-paced segmentation retention d = 0.42, transfer d = 0.35; learner-paced retention d = 0.19 (p = .10, not significant), transfer d = 0.45 (significant), cognitive load d = 0.08 (ns). [FULL] — same PDF
- Same paper, prior knowledge (retention): high d = 0.73 (only k = 7), none d = 0.29, low d = -0.12 (ns). The authors note high-prior-knowledge learners benefited more, contrary to their hypothesis. [FULL] — same PDF
- Online field experiment, 59 psychology students, short how-to (plumbing) video: note-takers scored higher on the posttest, mediated by engagement; logged time could not separate note-taking from pausing or off-task behaviour. [SEARCH] — [Scientific Reports 2024](https://www.nature.com/articles/s41598-024-67898-7)
- A 2024 Cognitive Science Society proceedings study found no significant effect of note-taking on learning from video, and most learners paused little. [SEARCH] — [eScholarship](https://escholarship.org/content/qt70s0949g/qt70s0949g.pdf)
- Note-taking showed a memory benefit (laptop or longhand) while memory fell as lecture speed increased. [SEARCH] — [Chen et al. 2024, Applied Cognitive Psychology](https://onlinelibrary.wiley.com/doi/10.1002/acp.4166)

### Inferences
- "Take notes" is not itself the active ingredient. The defensible routine is: produce something that requires selecting and reorganising (own-words explanation, comparison matrix, small concept map, self-written questions), then come back and retrieve from it.
- For this learner, comparison matrices (e.g. annotation vs behaviour vs when to use; Spring concept vs equivalent in the framework already known) and relationship maps (bean wiring, request lifecycle) are better-supported formats than linear transcription. The transfer from school-text studies to framework learning is untested.
- Pausing at natural boundaries and then explaining or predicting is a reasonable use of video control, but the pause alone has only mixed learner-paced evidence.
- The low-prior-knowledge advantage reported for generative strategies and the high-prior-knowledge advantage for segmenting point in different directions; an expert in programming but novice in Spring is not cleanly either group.

### Gaps
- No outlining-specific meta-analysis or strong experiment retrieved.
- No meta-analysis of "pause the video to take notes" retrieved. The results of Merkt & Bodemer's 2024 pause-button experiment ([JCAL](https://onlinelibrary.wiley.com/doi/full/10.1111/jcal.13044)) were not retrieved.
- Kobayashi 2005/2006 pooled values not verified against primary text.
- No meta-analysis specifically on learner-generated questions retrieved (Rosenshine et al. 1996 not retrieved).
- Retrieval practice, spacing and flashcard literature was not researched here beyond what is listed.

## KQ2. What is the replication status of Mueller & Oppenheimer 2014 (longhand vs laptop)?

### Takeaway
The word-count/verbatim difference replicates; the immediate-test longhand advantage did not in a direct replication. Meta-analyses disagree: some find little or no medium effect, while Flanigan et al. (2024) find a small longhand advantage (g = 0.25) that is larger when notes are reviewed.

### Cited Findings
- Original (Psychological Science 2014): across three studies, laptop note-takers did worse on conceptual questions; authors attributed this to verbatim transcription. [SEARCH] — [PubMed](https://pubmed.ncbi.nlm.nih.gov/24760141/); [paper copy](https://linguistics.ucla.edu/people/hayes/Teaching/papers/MuellerAndOppenheimer2014OnTakingNotesByHand.pdf)
- Urry et al. (2021, Psychological Science 32(3):326-339), direct replication of Study 1, 145 Tufts students (vs 67 Princeton originally): typed notes had more words and more verbatim overlap; quiz differences by medium small and non-significant, including conceptual items. Word count correlated positively and verbatim overlap negatively with quiz scores (correlational). [PAGE, APS summary] — [APS Observer](https://www.psychologicalscience.org/observer/writing-notes)
- Urry et al.'s mini meta-analysis of 8 similar studies: large medium effects on word count and verbatim overlap, near-zero on quiz performance; the authors note estimates could be biased if unpublished replications mostly favoured longhand. [SEARCH] — [paper listing](https://www.scienceopen.com/document?vid=700b63ae-664e-42ce-a6e3-1294e401fc50)
- Morehead, Dunlosky & Rawson (2019, Educ Psychol Rev 31:753-780) replicated and extended (added eWriter and no-notes groups); authors cautioned it was too early for definite prescriptions. Secondary summaries of its factual vs conceptual results contradict each other, so none are reported here. [SEARCH / 2ND] — [Springer DOI](https://www.doi.org/10.1007/s10648-019-09468-2); [Learning Scientists summary](https://www.learningscientists.org/blog/2019/2/21-1)
- Voyer, Ronis & Byers (2022, Contemp Educ Psychol 68:102025), 39 experimental studies, secondary and postsecondary: note-taking medium had little influence on achievement. [2ND, as described in Flanigan et al. full text] — [Flanigan PDF](https://utstat.toronto.edu/reid/sta2212s/lecturenotesmeta.pdf). Other summaries add "when distractions are controlled" [2ND, unverified].
- Flanigan, Wheeler, Colliot, Lu & Kiewra (2024, Educ Psychol Rev 36:78): 24 studies in 21 articles, college students; achievement favoured handwritten g = 0.248 (p < .001); note volume favoured typing g = 0.919. [FULL] — [PDF](https://utstat.toronto.edu/reid/sta2212s/lecturenotesmeta.pdf)
- Flanigan moderators: formal review period g = 0.421 [0.287, 0.554]; no review g = 0.208 [0.124, 0.292]; optional g = 0.195 [0.067, 0.323]; Q(2) = 7.94, p = .019. Test timing was not a significant moderator. [FULL] — same PDF
- Flanigan's discussion of conflicts: Lau (2022; 36 studies) instead found the longhand advantage disappeared when notes were reviewed; Allen et al. (2020; 14 studies incl. surveys) found a typing disadvantage; differences may stem from populations, inclusion rules and outcome types. All studies in Flanigan's analysis used a single lecture, so its course-grade illustration is an extrapolation. [FULL] — same PDF

### Inferences
- Medium is a second-order choice. For a developer who must type code and works with a digital knowledge base, the evidence does not justify switching to paper; the actionable part is avoiding transcription (and, by extension, copy-paste) and reviewing.
- The lecture-note literature does not test coding along with a tutorial or notes containing code.

### Gaps
- Voyer et al. abstract and effect size not retrieved.
- Morehead et al. numerical results not verified (publisher access blocked).

## KQ3. Is there real experimental evidence for Cornell notes, mind maps (distinct from concept maps), and Zettelkasten / linked notes?

### Takeaway
Concept maps have strong meta-analytic support; mind maps have positive but weaker and more heterogeneous evidence; Cornell has only small, mixed studies; for Zettelkasten / linked notes I found essentially no controlled evidence.

### Cited Findings

**Cornell**
- Yıldırım, Frontiers in Psychology vol. 16 (published 2026): randomized, 134 pre-service teachers; Cornell (n = 32), Parallel two-column (33), digital (33), sentence-method control (36); 5 weeks, retention 4 weeks after post-test. Group effect F(3,129) = 5.62, p = .001, partial eta-squared .116; no time x group interaction (p = .146); no post-test pairwise difference survived correction; at retention only Cornell vs Sentence was significant (adjusted means 15.0 vs 12.4). Limits: one university, researcher-made test, no power analysis; some table significance labels conflict with the text. [PAGE; last part of page unread] — [Frontiers](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2025.1697151/full)
- A 15-week study of 77 EFL students reported larger reading-comprehension gains for Cornell than for a "personal note" method (randomisation not verified). [SEARCH] — [Springer](https://link.springer.com/article/10.1186/s40862-025-00347-8)
- A 2012 high-school action-research project found no positive impact and some student resistance. [SEARCH] — [J. Family & Consumer Sciences Education](https://natefacs-ojs-ttu.tdl.org/natefacs/article/download/61/58/123)
- No meta-analysis of the Cornell method appeared in searches.

**Mind maps**
- Farrand, Hussain & Hennessy (2002, Medical Education): 50 medical students, randomized, 600-word text; factual recall at one week 10% higher with mind maps after baseline adjustment (95% CI -1% to 22%, includes zero); adjusting for lower motivation in the mind-map group, 15% (3% to 27%). [SEARCH, abstract] — [PubMed](https://pubmed.ncbi.nlm.nih.gov/12028392/)
- Shi et al. (2022, Asia Pacific Education Review), 21 studies: mind-mapping-based instruction beat traditional instruction; subject and education level moderated (larger in lower grades and STEM). Pooled effect not retrieved. [SEARCH] — [DOI](https://www.doi.org/10.1007/s12564-022-09746-9)
- Batdi (2015) mind-map meta-analysis reported random-effects values of 1.057 (achievement), 0.627 (attitude), 0.431 (retention); study quality and inclusion criteria not checked. [SEARCH, low confidence] — [copy](https://www.scribd.com/document/578957727/batdi2015)

**Zettelkasten / linked notes**
- Searches returned mostly forum posts, blogs and vendor pages making benefit claims without data. [SEARCH] — examples: [Zettelkasten forum](https://forum.zettelkasten.de/discussion/2768/zettelkasten-connections-and-medical-learning), [Adobe](https://www.adobe.com/acrobat/resources/zettelkasten-method.html)
- One journal paper tests a digital model combining Zettelkasten with spaced repetition with students; sample, design and effects not verified, and a combined intervention cannot isolate linking. [SEARCH, unverified] — [Emerging Science Journal](https://www.ijournalse.org/index.php/ESJ/article/download/1614/pdf/4988)

### Inferences
- Linking notes can be defended only by analogy to elaboration/concept mapping, and only if the learner decides and labels the relation. Auto-generated links or graph views have no demonstrated learning benefit in anything found here.
- Cornell's plausible active part is the cue column used as self-test questions plus a summary, both of which have better evidence individually than the page layout; the component analysis itself was not found.
- Farrand and most mind-map studies involve students and school-type material with traditional instruction as comparison; large pooled values should not be read as superiority over self-testing or concept mapping.

### Gaps
- No controlled study of Zettelkasten alone (learning, creativity or retrieval of knowledge for later use) found. Searches were limited; absence in these searches is not proof none exists.
- No direct head-to-head meta-analysis of mind maps vs concept maps found.
- Evidence on knowledge-base organisation for later lookup/reuse (as opposed to test performance) was not found.

## KQ4. What does 2023-2026 research show about learning with generative AI (answers vs guidance, unaided performance, generation effect, offloading, AI-written notes)?

### Takeaway
Several studies show AI help raising practice performance or convenience while leaving unaided learning flat or worse, especially when it supplies solutions; learners' own note-taking and conceptual questioning mitigate this. Well-designed tutors can produce large immediate gains, but delayed-retention evidence is thin and "hints are better than answers" is not uniformly supported.

### Cited Findings

**Peer-reviewed**
- Bastani et al. (PNAS 2025), field experiment, nearly 1,000 high-school maths students in Turkey: GPT-4 raised practice performance 48% (GPT Base, chat-like) and 127% (GPT Tutor, hint-based with teacher inputs); on the later unassisted exam GPT Base was 17% below control (-0.054 on a 0-1 scale) and GPT Tutor was indistinguishable from control (-0.004), i.e. harm mitigated but no gain. Short-term outcomes; students often just asked GPT Base for the answer. Numbers read from the authors' working-paper version, not the PNAS typeset version. [FULL, working paper] — [author PDF](https://hamsabastani.github.io/education_llm.pdf); [PNAS](https://www.pnas.org/doi/10.1073/pnas.2422633122)
- Kreijkes et al. (Computers & Education 243, 105514), pre-registered randomized experiment, 405 students aged 14-15 in England (344 analysed), tests 3 days later. Versus LLM alone: own note-taking d = 0.44 literal retention, 0.38 comprehension, 0.21 free recall; LLM + notes d = 0.13, 0.14, -0.02 (ns). Note-taking alone had a significantly larger coefficient than LLM + notes (relative to the common LLM reference; the two were in different participant groups). [FULL] — [PDF copy](https://researchdmr.com/files/LLM_Notes_Reading_Comp.pdf); [publisher](https://www.sciencedirect.com/science/article/pii/S0360131525002829)
- Same study: in the LLM + notes condition 25.63% of students had >70% trigram overlap with LLM output in their notes and 16.25% >90%; most students preferred the LLM and rated it more helpful although note-taking scored better. [FULL] — same PDF
- Kestin et al. (Scientific Reports 2025), crossover RCT, 194 Harvard intro-physics students: purpose-built AI tutor (sequenced steps, pre-written solutions, active-engagement prompting) beat in-class active learning on immediate post-test; effect 0.63 (linear regression) or 0.73-1.3 SD (quantile regression, due to ceiling); median time 49 min vs assumed 60. No delayed retention measure. [PAGE] — [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12179260/)
- Randomized CS1 trial (ACM, 2026; 178 students over two semesters): Socratic hints cost more time and attempts than targeted hints, with no evidence of better long-term outcomes. [SEARCH] — [DOI](https://doi.org/10.1145/3770761.3777327)
- A November 2026 vocational-education study reports unassisted retention 4.1 points lower after LLM-assisted practice (d = -0.31, p = .006; cluster-robust p = .030); its title calls the delayed cost "unresolved". Design not verified (403). [SEARCH] — [MDPI Computers](https://www.mdpi.com/2073-431X/15/11/827)
- Fan et al. (BJET 56(2):489-530, 2025), "metacognitive laziness": cited as finding ChatGPT users wrote better essays without gaining more knowledge or transfer. [2ND] — DOI [10.1111/bjet.13544](https://doi.org/10.1111/bjet.13544)

**Preprints (not peer reviewed unless stated)**
- Shen & Tamkin, "How AI Impacts Skill Formation" (arXiv 2601.20245, January 2026; Anthropic Fellows work, i.e. vendor-affiliated; an ICLR 2026 listing also exists, review track not verified). Most relevant analogue: developers learning an unfamiliar Python library (Trio); randomized, 52 analysed (26 per arm); GPT-4o chat assistant vs docs/web search; unaided quiz 4.15 of 27 points lower with AI (about 17%), d = 0.738, p = .010; no significant time saving; largest gap on debugging questions. [PAGE] — [arXiv](https://arxiv.org/html/2601.20245v1)
- Group means are described as about 50% (AI) vs about 67% (no AI); mostly junior engineers. [PAGE] — [Anthropic summary](https://www.anthropic.com/research/AI-assistance-coding-skills)
- Same study, interaction patterns (AI arm, very small non-randomized subgroups): low quiz (<40%) for full delegation (n = 4), progressive reliance (n = 4), iterative AI debugging (n = 4); high (65%+) for generate-then-ask-to-understand (n = 2), code-with-explanation requests (n = 3), conceptual questions only while fixing errors oneself (n = 7). Manually retyping AI code did not notably differ from pasting on quiz score. Authors state the patterns are associations, not causal. One-hour, single-library, chat-only study. [PAGE] — [arXiv](https://arxiv.org/html/2601.20245v1)
- Cao et al. (2026, arXiv preprint): 199 college students; immediate GPT-5 answers with explanations gave higher post-test scores than layered encouragement/hints before answers (multimedia-principle tasks). Contradicts a simple "hints beat answers" rule. [2ND; effect sizes not reported] — [Stanford SCALE review, Nov 2026](https://scale.stanford.edu/ai/evidence-base-review/evidence-base-ai-k12-november-review)
- Rismanchian et al. (arXiv 2605.21629, May 2026; four of five authors at McGraw Hill): quasi-experimental ALEKS log analysis; study time on AI-susceptible problems down about 27% (College Algebra) and 31% (high school); proctored retention odds ratio 0.75 (95% CI 0.56-0.98, p = .037). AI use not directly observed. [PAGE, partial] — [arXiv](https://arxiv.org/html/2605.21629v1)
- Kosmyna et al., "Your Brain on ChatGPT" (arXiv 2506.08872, v2 Dec 2025): 54 participants (18 in the fourth session), essay writing; LLM users struggled to quote their own work. Still listed as preprint. [PAGE] — [arXiv](https://arxiv.org/abs/2506.08872). A published critique raises methodological concerns: [arXiv 2601.00856](https://arxiv.org/pdf/2601.00856) [SEARCH]

**Evidence-quality warnings**
- Jin Wang & Wenxiang Fan's widely cited meta-analysis claiming ChatGPT boosts learning (Humanities & Social Sciences Communications, May 2025; 51 studies) was retracted on 22 April 2026 over discrepancies undermining confidence in it; do not cite it. [2ND news coverage] — [GovTech](https://www.govtech.com/education/nature-retracts-oft-cited-paper-on-positive-impact-of-chatgpt); [Plagiarism Today](https://www.plagiarismtoday.com/2026/07/15/study-claiming-ai-helps-students-learn-retracted/)
- A 2026 synthesis preprint on LLM tutors reports that evidence for transfer or delayed retention is much thinner than for immediate performance, and benefits depend on pedagogical structure, engagement and measurement. [SEARCH] — [arXiv 2610.15692](https://arxiv.org/abs/2610.15692v2)

### Inferences
- The current setup (assistant writes topic notes, glossary and flashcards) removes the generative step that most of the KQ1 benefits depend on. This is an inference: no study found tests an AI-maintained personal knowledge base. The AI-written files are plausibly useful as reference/external storage, but should not be counted as the learner's learning.
- A defensible redesign: (1) learner explains or notes the idea from memory first, then the AI corrects and expands; (2) learner drafts at least some flashcard questions; (3) during hands-on work, ask the AI conceptual "why/how" questions or request explanations with code, and attempt debugging before delegating; (4) check understanding with tool-closed retrieval or a small build task after a delay; (5) do not paste AI text into "own notes".
- Self-rated helpfulness is an unreliable guide (Kreijkes preference vs performance), so progress should be judged by unaided tests.
- Withholding answers is not automatically better. For an expert programmer, direct answers with explanations may be efficient for lookup; the risk is concentrated where the learner skips their own attempt on material they need to retain.

### Gaps
- No study found that isolates AI-written vs self-written notes (or AI- vs self-written flashcards) with delayed testing; one [registered biochemistry flashcard trial](https://clinicaltrials.gov/study/NCT07835217) showed no results in search.
- No study of experienced developers learning a new framework over weeks, nor of agentic coding tools' effect on learning.
- TUM CS1 three-arm RCT (N = 275), titled "Less stress, better scores, same learning" ([ScienceDirect](https://www.sciencedirect.com/science/article/pii/S2666920X25001778)), appears relevant but returned 403; only title and design snippet seen.
- Generation effect classics and a dedicated cognitive-offloading meta-analysis were not retrieved.
