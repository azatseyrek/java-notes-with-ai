# AI asistanla öğrenme: kanıt ve bu repoya uygulanan değişiklikler (2026-12-11)

Önceki rapor: `Kanıtlanmış not tutma ve öğrenme yöntemleri.md`. Bu rapor onu tekrar etmez, AI asistan kullanımına odaklanır. Bulguların çoğu preprint ya da küçük örneklemli; deneyimli developer'lar üzerinde doğrudan kanıt yok.

## Kanıt
- **Açıklama için kullanmak öğretir, işi devretmek öğretmez.** LLM'i tutor gibi kullanıp açıklama isteyenler kazançlı, problemi LLM'e devredenler kayıpta; yalnız devretmenin görüldüğü veride uzun vadeli öğrenme düştü (preprint). [Lehmann, Cornelius & Sting](https://arxiv.org/abs/2409.09047)
- **Etkileşim biçimi belirleyici.** Yeni bir library öğrenen developer'larda kavramsal soru soranlar, kodla açıklama isteyenler ve üretilen kodu anlamak için soru soranlar quiz'de %65-86; kodu tamamen AI'a yazdıranlar ve debug'ı sürekli AI'a yaptıranlar %40 altı (küçük gruplar, randomize değil). [Shen & Tamkin 2026](https://arxiv.org/html/2601.20245v1)
- **Ürün iyileşir, öğrenme iyileşmeyebilir.** ChatGPT grubu essay puanını artırdı, bilgi kazancı ve transfer farkı çıkmadı. [Fan et al., BJET 2025](https://arxiv.org/abs/2412.09315)
- **Yeterlilik yanılsaması.** Zorlanan novice programcılar GenAI ile kendini olduğundan iyi sandı (nitel, n=21). [Prather et al., ICER 2024](https://arxiv.org/abs/2405.17739)
- **Yanlışı söyleyip çürüten metin (refutation) işe yarar:** 44 karşılaştırma, g = 0,41. [Schroeder & Kucera 2022](https://link.springer.com/article/10.1007/s10648-021-09656-z), [Danielson et al. 2024](https://par.nsf.gov/biblio/10629626)
- **AI'ın notları kullanması:** uzun context'in ortasındaki bilgi daha kötü kullanılır ([Liu et al., TACL 2024](https://aclanthology.org/2024.tacl-1.9/)); küçük, odaklı, yüksek sinyalli notlar ve gerektiğinde yükleme önerilir ([Anthropic, vendor rehberi](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)).

## Uygulanan (2026-12-11)
- Cevap kalıbı: kod + neden, minimal örnek, "nerede bozulur"; hatada düzeltme + kök neden + tanıma sinyali (`CLAUDE.md`).
- Konu şablonu: `**Nerede bozulur:**`, `**Projemde:**`, `## Yanlış sandıklarım` (`**Yanlış:** … **Doğrusu:** …`), `**Kendi cümlemle:**`. Uygulama bunları renkli kutu gösterir.
- "Anladım" ≠ öğrendim: öğrenme sırası kutusu gecikmeli kaynaksız anlatım ya da Kur kartından sonra işaretlenir.
- Her yeni konuya bir **Kur** kartı (videoya bakmadan küçük bir görev + kontrol listesi).
- Tercihle çelişen iki yer temizlendi (şablondaki "Frontend karşılığı", protokoldeki TS/NestJS tahmini).

## Sonraki adımlar (henüz yapılmadı)
- "Yanlış sandıklarım" maddelerinden uygulamada "Doğru mu yanlış mı, neden?" kartı üretmek (orta efor).
- Kartlara başlıktan bağımsız sabit kimlik (`**ID:**`), konu dosyalarına kısa frontmatter (`id, status, updated, code_refs`).
- 1-2 ay tekrar log'u birikince Leitner yerine FSRS ([ts-fsrs](https://github.com/open-spaced-repetition/ts-fsrs), sunucusuz) değerlendirmek; daha iyi öğrettiğine dair RCT yok.
