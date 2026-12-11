(() => {
  const view = document.getElementById('view');
  if (!window.NOTES) {
    view.textContent = 'data.js bulunamadı. Proje klasöründe "node build.mjs" çalıştır.';
    return;
  }
  const files = window.NOTES.files;

  /* ---------- yardımcılar ---------- */
  const esc = (s) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const norm = (s) => s.replace(/İ/g, 'i').toLowerCase().replace(/ı/g, 'i');
  const words = (s) => norm(s).split(/[^a-z0-9çğöşü]+/).filter((w) => w && w !== 've' && w !== 'and');
  const plain = (s) => s.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[`*]/g, '');
  const store = {
    get(key, fallback) {
      try { return JSON.parse(localStorage.getItem('sb:' + key)) ?? fallback; } catch { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem('sb:' + key, JSON.stringify(value)); } catch { /* depolama kapalı */ }
      if (key === 'cards' || key === 'topics') sync.track(key, value);
    },
  };

  /* ---------- sunucu eşitlemesi ----------
     http(s) ile açılınca ilerleme sunucudaki veritabanında tutulur (GET/POST /api/progress);
     localStorage önbellektir. file:// ile açılınca yalnız bu tarayıcı kullanılır. */
  const sync = {
    api: /^https?:$/.test(location.protocol) ? location.origin + '/api/' : null,
    on: false,
    snap: { cards: {}, topics: {} },
    pending() { return store.get('pending', null) || { cards: {}, topics: {}, log: [] }; },
    keep(p) { try { localStorage.setItem('sb:pending', JSON.stringify(p)); } catch { /* depolama kapalı */ } },
    track(kind, next) {
      if (!this.on) return;
      const prev = this.snap[kind] || {};
      const p = this.pending();
      for (const k of new Set([...Object.keys(prev), ...Object.keys(next || {})])) {
        const v = next?.[k] ?? null;
        if (JSON.stringify(prev[k] ?? null) !== JSON.stringify(v)) p[kind][k] = v;
      }
      this.snap[kind] = JSON.parse(JSON.stringify(next || {}));
      this.keep(p);
      this.flush();
    },
    log(entry) {
      if (!this.on) return;
      const p = this.pending();
      p.log.push(entry);
      this.keep(p);
      this.flush();
    },
    replace(data) {
      if (!this.on) return;
      this.snap = { cards: JSON.parse(JSON.stringify(data.cards)), topics: JSON.parse(JSON.stringify(data.topics)) };
      this.keep({ replace: true, cards: data.cards, topics: data.topics, log: data.log });
      this.flush();
    },
    async request(path, body) {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 5000);
      try {
        const res = await fetch(this.api + path, body === undefined ? { cache: 'no-store', signal: ctrl.signal }
          : { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: ctrl.signal });
        if (!res.ok) throw new Error(String(res.status));
        return await res.json();
      } finally { clearTimeout(timer); }
    },
    busy: null,
    flush() {
      if (!this.on || this.busy) return this.busy;
      const p = this.pending();
      if (!p.replace && !Object.keys(p.cards).length && !Object.keys(p.topics).length && !p.log.length) return null;
      this.keep({ cards: {}, topics: {}, log: [] });
      this.busy = this.request('progress', p).then(
        () => { this.busy = null; return this.flush(); }, // gönderim sırasında biriken değişiklikler
        () => {
          // Gönderilemedi: yeni değişikliklerle birleştirip sonra tekrar dene.
          const now = this.pending();
          this.keep({ ...p, cards: { ...p.cards, ...now.cards }, topics: { ...p.topics, ...now.topics }, log: [...p.log, ...now.log] });
          this.busy = null;
        });
      return this.busy;
    },
    async pull() {
      await this.flush();
      const left = this.pending();
      if (left.replace || Object.keys(left.cards).length || Object.keys(left.topics).length || left.log.length) return false; // hâlâ gönderilmemiş değişiklik var
      const remote = await this.request('progress');
      this.snap = { cards: remote.cards || {}, topics: remote.topics || {} };
      try {
        localStorage.setItem('sb:cards', JSON.stringify(this.snap.cards));
        localStorage.setItem('sb:topics', JSON.stringify(this.snap.topics));
        localStorage.setItem('sb:log', JSON.stringify(remote.log || []));
      } catch { /* depolama kapalı */ }
      return true;
    },
    async start() {
      if (!this.api) return;
      try {
        const remote = await this.request('progress');
        const empty = !Object.keys(remote.cards || {}).length && !Object.keys(remote.topics || {}).length && !(remote.log || []).length;
        const local = { cards: store.get('cards', {}), topics: store.get('topics', {}), log: store.get('log', []) };
        const hasLocal = Object.keys(local.cards).length || Object.keys(local.topics).length || local.log.length;
        this.on = true;
        if (empty && hasLocal) this.replace(local); // ilk kez: bu tarayıcıdaki ilerlemeyi sunucuya taşı
        else await this.pull();
      } catch { this.on = false; /* sunucu yok: yalnız bu tarayıcı */ }
    },
  };
  const day = (offset = 0) => {
    const d = new Date();
    d.setDate(d.getDate() + offset);
    return d.toLocaleDateString('sv-SE');
  };

  /* ---------- markdown ---------- */
  const href = (target) => {
    if (/^https?:\/\//.test(target)) return target;
    const name = target.split('#')[0].split('/').pop().replace(/\.md$/, '');
    if (name === 'SOZLUK') return '#/sozluk';
    if (name === 'ZIHIN-HARITASI') return '#/harita';
    if (name === 'INDEX') return '#/';
    if (name === 'KARTLAR') return '#/tekrar';
    if (name === 'CALISMA-PROTOKOLU') return '#/protokol';
    if (/^\d{4}-\d\d-\d\d$/.test(name)) return '#/gunluk';
    return '#/konu/' + encodeURIComponent(name);
  };

  const inline = (text) =>
    text.split(/(`[^`]*`)/).map((part) => {
      if (part.length > 1 && part.startsWith('`') && part.endsWith('`')) return `<code>${esc(part.slice(1, -1))}</code>`;
      return esc(part)
        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
        .replace(/^_(.+)_$/, '<em>$1</em>');
    }).join('')
      .replace(/\[((?:[^\]]|<\/?code>)*?)\]\(([^)\s]+)\)/g, (_, label, target) => `<a href="${href(target.replace(/&#38;/g, '&'))}">${label}</a>`);

  const KEYWORDS = new Set('public private protected class interface extends implements return new final static void for if else boolean int long const let import package this true false null'.split(' '));
  const highlight = (code, lang) => {
    if (lang !== 'java' && lang !== 'javascript') return esc(code);
    return code.split(/(\/\/[^\n]*|"(?:[^"\\\n]|\\.)*"|@\w+|\b\w+\b)/).map((tok, i) => {
      if (!(i % 2)) return esc(tok);
      const cls = tok.startsWith('//') ? 'com' : tok.startsWith('"') ? 'str' : tok.startsWith('@') ? 'ann'
        : KEYWORDS.has(tok) ? 'key' : /^\d/.test(tok) ? 'num' : /^[A-Z]/.test(tok) ? 'typ' : '';
      return cls ? `<span class="t-${cls}">${esc(tok)}</span>` : esc(tok);
    }).join('');
  };

  const cells = (row) => row.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());

  const markdown = (src) => {
    const lines = src.split('\n');
    const out = [];
    let i = 0;
    const isBlock = (l) => /^(#{1,3} |```|\||- |\d+\. )/.test(l);
    while (i < lines.length) {
      const line = lines[i];
      if (!line.trim()) { i++; continue; }
      if (line.startsWith('```')) {
        const lang = line.slice(3).trim();
        const body = [];
        for (i++; i < lines.length && !lines[i].startsWith('```'); i++) body.push(lines[i]);
        i++;
        out.push(`<div class="code"><button class="copy">Kopyala</button><pre><code>${highlight(body.join('\n'), lang)}</code></pre></div>`);
      } else if (/^#{1,3} /.test(line)) {
        const level = line.indexOf(' ');
        out.push(`<h${level}>${inline(line.slice(level + 1))}</h${level}>`);
        i++;
      } else if (line.startsWith('|')) {
        const rows = [];
        while (i < lines.length && lines[i].startsWith('|')) rows.push(cells(lines[i++]));
        const row = (r, tag) => `<tr>${r.map((c) => `<${tag}>${inline(c)}</${tag}>`).join('')}</tr>`;
        out.push(`<div class="table"><table><thead>${row(rows[0], 'th')}</thead><tbody>${rows.slice(2).map((r) => row(r, 'td')).join('')}</tbody></table></div>`);
      } else if (/^(- |\d+\. )/.test(line)) {
        const tag = line.startsWith('-') ? 'ul' : 'ol';
        const marker = tag === 'ul' ? /^- / : /^\d+\. /;
        const items = [];
        while (i < lines.length && marker.test(lines[i])) {
          const item = lines[i++].replace(marker, '');
          const task = item.match(/^\[([ x])\] (.*)/);
          items.push(task
            ? `<li class="task"><input type="checkbox" disabled ${task[1] === 'x' ? 'checked' : ''}> ${inline(task[2])}</li>`
            : `<li>${inline(item)}</li>`);
        }
        out.push(`<${tag}>${items.join('')}</${tag}>`);
      } else {
        const para = [lines[i++]];
        while (i < lines.length && lines[i].trim() && !isBlock(lines[i])) para.push(lines[i++]);
        const text = para.join(' ');
        const cls = /^\*\*(Frontend karşılığı|Kendi cümlemle)/.test(text) ? 'callout fe' : /^\*\*(Dikkat|Önemli|Yanlış:|Nerede bozulur)/.test(text) ? 'callout warn' : '';
        out.push(`<p${cls ? ` class="${cls}"` : ''}>${inline(text)}</p>`);
      }
    }
    return out.join('\n');
  };

  /* ---------- veri modeli ---------- */
  const META = /^\*\*(Dal|İlişkili konular|Kaynak):\*\*\s*(.*)$/;
  const topics = Object.entries(files)
    .filter(([path]) => path.startsWith('konular/'))
    .map(([path, src]) => {
      const meta = {};
      const body = [];
      let title = '';
      for (const line of src.split('\n')) {
        const m = line.match(META);
        if (m) meta[m[1]] = m[2];
        else if (!title && line.startsWith('# ')) title = line.slice(2).trim();
        else body.push(line);
      }
      const id = path.slice('konular/'.length, -3);
      const related = [...(meta['İlişkili konular'] || '').matchAll(/\]\(([^)]+)\.md\)/g)].map((m) => m[1].split('/').pop());
      return { id, title, branch: meta['Dal'] || 'Diğer', source: meta['Kaynak'] || '', related, body: body.join('\n'), src };
    });
  const byId = new Map(topics.map((t) => [t.id, t]));

  const terms = (files['SOZLUK.md'] || '').split('\n')
    .filter((l) => l.startsWith('|'))
    .slice(2)
    .map(cells)
    .filter((c) => c.length >= 3)
    .map((c) => ({
      term: c[0], def: c[1],
      hint: c.length > 3 ? c[2] : '', // "Akılda tut" column'u: günlük örnek veya mini kod
      key: plain(c[0]),
      topic: (c[c.length - 1].match(/([\w-]+)\.md/) || [])[1],
    }));

  const mapSrc = files['ZIHIN-HARITASI.md'] || '';
  const block = (kind) => (mapSrc.match(new RegExp('```mermaid\\s*\\n' + kind + '[^\\n]*\\n([\\s\\S]*?)```')) || [])[1] || '';

  const tree = (() => {
    const top = { children: [] };
    const stack = [{ depth: -1, node: top }];
    for (const line of block('mindmap').split('\n').filter((l) => l.trim())) {
      const depth = line.search(/\S/);
      const label = line.trim().replace(/^\w*\(\((.*)\)\)$/, '$1');
      const node = { label, children: [] };
      while (stack[stack.length - 1].depth >= depth) stack.pop();
      stack[stack.length - 1].node.children.push(node);
      stack.push({ depth, node });
    }
    return top.children[0];
  })();

  const branchOrder = tree ? tree.children.map((c) => c.label) : [];
  const rank = (b) => { const i = branchOrder.indexOf(b); return i < 0 ? 99 : i; };
  const branches = [...new Set(topics.map((t) => t.branch))].sort((a, b) => rank(a) - rank(b));
  const inBranch = (b) => topics.filter((t) => t.branch === b);

  const logs = Object.entries(files)
    .filter(([p]) => p.startsWith('gunluk/'))
    .map(([p, src]) => ({ date: p.slice(7, -3), src }))
    .sort((a, b) => b.date.localeCompare(a.date));

  /* ---------- ilerleme ---------- */
  const INTERVALS = [1, 3, 7, 14, 30, 60, 120]; // kart tekrar günleri
  const TOPIC_INTERVALS = [2, 7, 30]; // konu anlatma tekrar günleri
  const NEW_PER_DAY = 10;
  const cardState = () => store.get('cards', {});

  const logReview = (entry) => {
    const row = { at: new Date().toISOString(), ...entry };
    store.set('log', [...store.get('log', []), row].slice(-3000));
    sync.log(row);
  };

  const appCards = (files['KARTLAR.md'] || '').split(/^## /m).slice(1).map((chunk) => {
    const [head, ...rest] = chunk.split('\n');
    const raw = rest.join('\n');
    const topic = (raw.match(/^\*\*Konu:\*\*.*?([\w-]+)\.md/m) || [])[1];
    const type = (raw.match(/^\*\*Tip:\*\*\s*(.*)$/m) || [])[1] || 'Uygulama';
    const [front, back = ''] = raw.replace(/^\*\*(Konu|Tip):\*\*.*$/gm, '').split(/^\*\*Cevap:\*\*\s*$/m);
    return { id: head.trim(), topic, type, front, back };
  });

  const deck = [
    ...appCards.map((a) => ({ key: 'app:' + a.id, kind: 'app', topic: a.topic, app: a })),
    ...terms.map((t) => ({ key: t.key, kind: 'term', topic: t.topic, t })),
    // Ters yön ayrı planlanır; term kartı daha önceki bir günde görülmüş olmalı.
    ...terms.map((t) => ({ key: 'rev:' + t.key, kind: 'rev', topic: t.topic, t, after: t.key })),
  ];

  const dueCards = () => {
    const state = cardState();
    const today = day();
    const reviews = deck.filter((c) => state[c.key] && state[c.key].due <= today);
    const introduced = Object.values(state).filter((x) => x.first === today).length;
    const eligible = deck.filter((c) => !state[c.key] && (!c.after || (state[c.after] && state[c.after].first !== today)));
    const groups = ['app', 'rev', 'term'].map((k) => eligible.filter((c) => c.kind === k));
    const mixed = [];
    for (let i = 0; groups.some((g) => i < g.length); i++) groups.forEach((g) => g[i] && mixed.push(g[i]));
    return [...reviews, ...mixed.slice(0, Math.max(0, NEW_PER_DAY - introduced))];
  };

  const topicState = () => {
    const saved = store.get('topics', null);
    if (saved) return saved;
    // Eski "Öğrendim / Tekrar etmeliyim" işaretlerini taşı.
    const migrated = {};
    Object.entries(store.get('status', {})).forEach(([id, v]) => {
      migrated[id] = v === 'learned' ? { stage: 1, due: day(2) } : { stage: 0, due: day() };
    });
    store.set('topics', migrated);
    return migrated;
  };

  const visit = (id) => {
    const s = topicState();
    if (s[id]) return;
    s[id] = { stage: 0, seen: day(), due: day(1) };
    store.set('topics', s);
  };

  const gradeTopic = (id, ok) => {
    const s = topicState();
    const x = s[id] || { stage: 0, seen: day(), due: day() };
    let message;
    logReview({ key: 'topic:' + id, ok, box: x.stage });
    if (!ok) {
      s[id] = { ...x, stage: 0, due: day(1) };
      message = 'Sorun değil. Konu yarın tekrar gelecek.';
    } else if (x.seen === day()) {
      s[id] = { ...x, due: day(1) };
      message = 'Güzel. Konuyu ilk gördüğün gün sayılmıyor; yarın bir kez daha anlat.';
    } else if (x.due > day()) {
      message = 'Zamanı gelmeden yapılan tekrar planı değiştirmez.';
    } else {
      const gap = TOPIC_INTERVALS[Math.min(x.stage, TOPIC_INTERVALS.length - 1)];
      s[id] = { ...x, stage: x.stage + 1, due: day(gap) };
      message = `Anlattın. ${gap} gün sonra tekrar sorulacak.`;
    }
    store.set('topics', s);
    return message;
  };

  /* ---------- sayfalar ---------- */
  const isDue = (id) => { const x = topicState()[id]; return Boolean(x && x.due <= day()); };
  const dot = (id) => `<span class="dot ${isDue(id) ? 'review' : topicState()[id]?.stage ? 'learned' : ''}"></span>`;
  const topicLink = (t, cls = '') => `<a class="${cls}" href="#/konu/${t.id}">${dot(t.id)}<span>${esc(t.title)}</span></a>`;

  const sidebar = () => {
    const path = location.hash || '#/';
    const nav = (to, label, count) =>
      `<a href="${to}" ${path === to ? 'aria-current="page"' : ''}>${label}${count ? `<span class="count">${count}</span>` : ''}</a>`;
    document.getElementById('sidebar').innerHTML =
      nav('#/', 'Ana sayfa') + nav('#/tekrar', 'Tekrar kartları', dueCards().length) + nav('#/protokol', 'Ders protokolü') +
      nav('#/harita', 'Zihin haritası') + nav('#/sozluk', 'Sözlük') + nav('#/gunluk', 'Günlük') +
      branches.map((b) => `<h2>${esc(b)}</h2>` + inBranch(b).map((t) =>
        topicLink(t).replace('<a ', path === `#/konu/${t.id}` ? '<a aria-current="page" ' : '<a ')).join('')).join('');
  };

  const backup = {
    save() {
      const data = Object.fromEntries(['cards', 'topics', 'log'].map((k) => [k, store.get(k, k === 'log' ? [] : {})]));
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
      a.download = `spring-notlar-ilerleme-${day()}.json`;
      a.click();
      URL.revokeObjectURL(a.href);
    },
    async load(file) {
      try {
        const data = JSON.parse(await file.text());
        const isObject = (v) => v && typeof v === 'object' && !Array.isArray(v);
        if (!isObject(data.cards) || !isObject(data.topics) || !Array.isArray(data.log)) throw new Error('format');
        if (!confirm('Bu tarayıcıdaki ilerleme, dosyadakiyle değiştirilecek. Devam edilsin mi?')) return;
        sync.replace(data);
        ['cards', 'topics', 'log'].forEach((k) => store.set(k, data[k]));
        route();
      } catch {
        alert('Dosya okunamadı. Bu uygulamadan indirilen ilerleme dosyasını seç.');
      }
    },
  };

  const home = () => {
    const s = topicState();
    const explained = topics.filter((t) => s[t.id]?.stage > 0).length;
    const waiting = topics.filter((t) => isDue(t.id));
    const due = dueCards().length;
    const older = logs.some((l) => l.date < day());
    const roadmap = ((files['INDEX.md'] || '').split(/^## Öğrenme sırası$/m)[1] || '').split(/^## /m)[0];
    view.innerHTML = `<div class="page">
      <h1>Bugün neyi pekiştiriyoruz?</h1>
      <p class="lead">${topics.length} konu, ${deck.length} kart. Son güncelleme: ${new Date(window.NOTES.builtAt).toLocaleString('tr-TR', { dateStyle: 'long', timeStyle: 'short' })}</p>
      <div class="card hero">
        <div><strong>${due ? `${due} kart tekrar bekliyor` : 'Bugünlük kart tekrarı tamam'}</strong>Cevabı görmeden önce kendin hatırlamayı dene.</div>
        <a class="btn primary" href="#/tekrar">Tekrara başla</a>
      </div>
      <p><a href="#/protokol">Derse başlamadan önce protokole bak</a>${older ? ' · <a href="#/gunluk">Önceki soruları cevapla</a>' : ''}</p>
      <div>${explained}/${topics.length} konu sonraki bir günde kaynaksız anlatıldı
        <div class="progress"><i style="width:${topics.length ? (explained / topics.length) * 100 : 0}%"></i></div></div>
      ${waiting.length ? `<h2>Bugün anlatman gereken konular</h2><div class="grid">${waiting.map((t) => topicLink(t, 'card')).join('')}</div>` : ''}
      ${branches.map((b) => `<h2>${esc(b)}</h2><div class="grid">${inBranch(b).map((t) => topicLink(t, 'card')).join('')}</div>`).join('')}
      ${roadmap.trim() ? `<h2>Öğrenme sırası</h2>${markdown(roadmap)}` : ''}
      <h2>İlerleme yedeği</h2>
      <p class="lead">${sync.on ? 'İlerleme sunucudaki veritabanında saklanır; bu adresi açan her cihaz aynı ilerlemeyi görür.' : 'İlerleme yalnızca bu tarayıcıda saklanır. Ara sıra yedek al.'}</p>
      <div class="related"><button class="btn" id="save">İlerlemeyi indir</button>
        <label class="btn">İlerlemeyi yükle<input type="file" id="load" accept=".json,application/json" hidden></label></div>
    </div>`;
    view.querySelector('#save').onclick = backup.save;
    view.querySelector('#load').onchange = (e) => e.target.files[0] && backup.load(e.target.files[0]);
  };

  const topicPage = (id, message = '') => {
    const t = byId.get(id);
    if (!t) return notFound();
    visit(id);
    const x = topicState()[id];
    const related = [...new Set([...t.related, ...topics.filter((o) => o.related.includes(id)).map((o) => o.id)])]
      .map((r) => byId.get(r)).filter(Boolean);
    const apply = appCards.filter((a) => a.topic === id);
    const quiz = terms.filter((q) => q.topic === id);
    view.innerHTML = `<div class="topic">
      <article>
        <span class="chip">${esc(t.branch)}</span>
        <h1>${inline(t.title)}</h1>
        <div class="status">
          <button class="btn" id="recall">✎ Kaynaksız anlat</button>
          <span class="lead">${isDue(id) ? 'Tekrar zamanı: notu okumadan önce anlat.' : `Sıradaki tekrar: ${x.due}`}</span>
        </div>
        ${message ? `<p class="callout fe" role="status">${esc(message)}</p>` : ''}
        ${markdown(t.body)}
        ${apply.length || quiz.length ? '<h2>Kendini sına</h2><p class="lead">Cevabını aklından kur veya yaz, sonra aç.</p>' : ''}
        ${apply.map((a) => `<details><summary>${esc(a.type)}: ${esc(a.id)}</summary>${markdown(a.front)}<details><summary>Cevabı göster</summary>${markdown(a.back)}</details></details>`).join('')}
        ${quiz.map((q) => `<details><summary>${inline(q.term)} nedir?</summary>${q.hint ? `<p class="hint">${inline(q.hint)}</p>` : ''}<p>${inline(q.def)}</p></details>`).join('')}
        ${related.length ? `<h2>İlişkili konular</h2><div class="related">${related.map((r) => `<a class="btn" href="#/konu/${r.id}">${esc(r.title)}</a>`).join('')}</div>` : ''}
        ${t.source ? `<p class="lead"><small>Kaynak: ${inline(t.source)}</small></p>` : ''}
      </article>
      <aside class="toc" aria-label="Bu sayfada"></aside>
    </div>`;
    const toc = view.querySelector('.toc');
    view.querySelectorAll('article > h2').forEach((h) => {
      const b = document.createElement('button');
      b.textContent = h.textContent;
      b.onclick = () => window.scrollTo({ top: h.getBoundingClientRect().top + scrollY - 72, behavior: 'smooth' });
      toc.append(b);
    });
    view.querySelector('#recall').onclick = () => recall(t);
  };

  const recall = (t) => {
    view.innerHTML = `<div class="page">
      <span class="chip">${esc(t.branch)}</span>
      <h1>${inline(t.title)}</h1>
      <p>Notu açmadan anlat: <strong>ne, neden, ne zaman kullanılmaz?</strong> Küçük bir kod örneği de yaz.</p>
      <textarea class="answer" rows="12" aria-label="Anlatımın" placeholder="Kendi cümlelerinle yaz veya sesli anlat"></textarea>
      <div class="actions"><button class="btn primary" id="compare">Notla karşılaştır</button></div>
    </div>`;
    window.scrollTo(0, 0);
    view.querySelector('.answer').focus();
    view.querySelector('#compare').onclick = () => {
      const mine = view.querySelector('.answer').value.trim();
      view.innerHTML = `<div class="page">
        <h1>${inline(t.title)}</h1>
        ${mine ? `<h3>Senin anlatımın</h3><p class="mine">${esc(mine)}</p>` : ''}
        <h3>Not</h3>${markdown(t.body)}
        <p class="lead">Ana fikirleri eksiksiz ve doğru söyleyebildin mi?</p>
        <div class="actions"><button class="btn" data-ok="">Zorlandım</button><button class="btn primary" data-ok="1">Anlatabildim</button></div>
      </div>`;
      window.scrollTo(0, 0);
      view.querySelectorAll('[data-ok]').forEach((b) => {
        b.onclick = () => {
          const message = gradeTopic(t.id, Boolean(b.dataset.ok));
          sidebar();
          topicPage(t.id, message);
          window.scrollTo(0, 0);
        };
      });
    };
  };

  const glossary = () => {
    view.innerHTML = `<div class="page"><h1>Sözlük</h1>
      <input class="filter" type="search" placeholder="Terim filtrele" aria-label="Terim filtrele">
      <div class="table"><table class="glossary"><thead><tr><th>Terim</th><th>Tanım</th><th>Akılda tut</th><th>Konu</th></tr></thead><tbody>
      ${terms.map((t) => `<tr><td class="term">${inline(t.term)}</td><td data-label="Tanım">${inline(t.def)}</td><td data-label="Akılda tut">${inline(t.hint)}</td><td data-label="Konu">${byId.has(t.topic) ? `<a href="#/konu/${t.topic}">${esc(byId.get(t.topic).title)}</a>` : ''}</td></tr>`).join('')}
      </tbody></table></div></div>`;
    view.querySelector('.filter').oninput = (e) => {
      const q = norm(e.target.value);
      view.querySelectorAll('tbody tr').forEach((r) => { r.hidden = !norm(r.textContent).includes(q); });
    };
  };

  // Önce sözlükteki birebir terim, yoksa etiketi en dar kapsayan konu başlığı.
  const findTopic = (label) => {
    const term = terms.find((x) => norm(x.key) === norm(label));
    if (term && byId.has(term.topic)) return byId.get(term.topic);
    const w = words(label);
    return topics
      .filter((t) => { const tw = words(t.title); return w.every((x) => tw.includes(x)); })
      .sort((a, b) => words(a.title).length - words(b.title).length)[0];
  };

  const mindmap = () => {
    // Eşleşmeyen alt düğümler üst düğümün konusuna bağlanır.
    const node = (n, parent) => {
      const t = findTopic(n.label) || parent;
      const el = t ? `<a class="node" href="#/konu/${t.id}">${esc(n.label)}</a>` : `<span class="node">${esc(n.label)}</span>`;
      return `<li>${el}${n.children.length ? `<ul>${n.children.map((c) => node(c, n === tree ? null : t)).join('')}</ul>` : ''}</li>`;
    };
    const labels = {};
    const links = block('flowchart').split('\n').map((line) => {
      const m = line.match(/^\s*(\w+)(?:\[(.*?)\])?\s*-->(?:\|(.*?)\|)?\s*(\w+)(?:\[(.*?)\])?/);
      if (!m) return null;
      if (m[2]) labels[m[1]] = m[2];
      if (m[5]) labels[m[4]] = m[5];
      return { from: m[1], to: m[4], why: m[3] };
    }).filter(Boolean);
    const named = (key) => {
      const label = labels[key] || key;
      const t = findTopic(label);
      return t ? `<a href="#/konu/${t.id}">${esc(label)}</a>` : esc(label);
    };
    view.innerHTML = `<div class="page"><h1>Zihin haritası</h1>
      <p class="lead">Konuların büyük resimdeki yeri. Düğüme tıklayıp konuya git.</p>
      <p><button class="btn" id="hide" aria-pressed="false">Hatırlama modu</button> <span class="lead">Dal adları kalır; alt konuları kâğıda yaz, sonra karşılaştır.</span></p>
      <div class="scroll-x">${tree ? `<ul class="tree">${node(tree, null)}</ul>` : 'Harita boş.'}</div>
      ${links.length ? `<h2>Bağlantılar</h2><ul class="links">${links.map((l) => `<li>${named(l.from)} → ${l.why ? `<em>${esc(l.why)}</em> → ` : ''}${named(l.to)}</li>`).join('')}</ul>` : ''}
    </div>`;
    view.querySelector('#hide').onclick = (e) => {
      const on = view.querySelector('.page').classList.toggle('hidden-map');
      e.currentTarget.setAttribute('aria-pressed', on);
    };
  };

  const journal = () => {
    const entry = (c) => {
      const [question, answer = '', link = ''] = c;
      return `<details><summary>${inline(question)}</summary><p>${inline(answer)}</p><p>${inline(link.replace('../', ''))}</p></details>`;
    };
    view.innerHTML = `<div class="page"><h1>Günlük</h1>
      ${logs.length ? '<p class="lead">Cevabı açmadan önce kendin yanıtla.</p>' + logs.map((l) =>
        `<h2>${esc(l.date)}</h2>${l.src.split('\n').filter((r) => r.startsWith('|')).slice(2).map((r) => entry(cells(r))).join('')}`).join('')
        : '<p class="lead">Henüz günlük kaydı yok. İlk ders sorunu sorduğunda burada görünecek.</p>'}</div>`;
  };

  const protocol = () => {
    view.innerHTML = `<div class="page">${markdown(files['CALISMA-PROTOKOLU.md'] || '# Ders protokolü bulunamadı')}</div>`;
  };

  /* ---------- tekrar kartları (Leitner) ---------- */
  let session = null;

  const review = (all = false) => {
    const pool = all ? [...deck] : dueCards();
    session = { queue: pool.sort(() => Math.random() - 0.5), total: pool.length, done: 0, shown: false, all, answer: '', missed: new Set() };
    card();
  };

  const faces = (c) => {
    if (c.kind === 'app') {
      return { label: c.app.type, front: `<strong>${esc(c.app.id)}</strong>${markdown(c.app.front)}`, back: markdown(c.app.back) };
    }
    const hint = c.t.hint ? `<span class="hint">${inline(c.t.hint)}</span>` : '';
    return c.kind === 'rev'
      ? { label: 'Tanımdan terime', front: `<span class="hint">${inline(c.t.def)}</span><span class="lead">Bu hangi terim?</span>`, back: `<span class="term">${inline(c.t.term)}</span>${hint}` }
      : { label: 'Terimden tanıma', front: `<span class="term">${inline(c.t.term)}</span><span class="lead">Bu nedir? Kendi cümlenle söyle.</span>`, back: `${hint}<span class="def">${inline(c.t.def)}</span>` };
  };

  const card = () => {
    const c = session.queue[0];
    if (!c) {
      view.innerHTML = `<div class="page"><h1>Tekrar kartları</h1>
        <div class="card flash"><span class="term">${session.total ? 'Tur bitti 🎉' : 'Bugün tekrar edilecek kart yok'}</span>
        <span>Kartlar, hatırlama durumuna göre ileri bir günde tekrar gelir. Günde en fazla ${NEW_PER_DAY} yeni kart açılır.</span></div>
        <div class="actions"><button class="btn" data-act="all">Tüm kartları çalış</button></div></div>`;
    } else {
      const t = byId.get(c.topic);
      const f = faces(c);
      view.innerHTML = `<div class="page"><h1>Tekrar kartları</h1>
        <div>${session.done}/${session.total}<div class="progress"><i style="width:${(session.done / session.total) * 100}%"></i></div></div>
        ${session.all ? '<p class="lead">Serbest çalışma: zamanı gelmemiş kartlarda "Bildim" planı değiştirmez.</p>' : ''}
        <div class="card flash ${c.kind}"><span class="chip">${esc(f.label)}</span><div class="face">${f.front}</div>
          ${session.shown
            ? `${session.answer ? `<p class="mine"><strong>Senin cevabın:</strong> ${esc(session.answer)}</p>` : ''}<hr><div class="face">${f.back}</div>${t ? `<a href="#/konu/${t.id}">Konuyu aç: ${esc(t.title)}</a>` : ''}`
            : '<textarea class="answer" rows="3" aria-label="Cevabın" placeholder="Cevabını yaz (isteğe bağlı, ⌘Enter ile aç)"></textarea>'}
        </div>
        ${session.shown ? '<p class="lead center">Cevaptaki tüm ana noktaları söylediysen "Bildim".</p>' : ''}
        <div class="actions">${session.shown
          ? '<button class="btn" data-act="no">Bilemedim <kbd>1</kbd></button><button class="btn primary" data-act="yes">Bildim <kbd>2</kbd></button>'
          : '<button class="btn primary" data-act="show">Cevabı göster <kbd>Boşluk</kbd></button>'}</div></div>`;
      const box = view.querySelector('.answer');
      if (box) box.onkeydown = (e) => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); act('show'); } };
    }
    view.querySelectorAll('[data-act]').forEach((b) => { b.onclick = () => act(b.dataset.act); });
  };

  const act = (what) => {
    if (what === 'all') return review(true);
    if (what === 'show') {
      session.answer = view.querySelector('.answer')?.value.trim() || '';
      session.shown = true;
      card();
      view.focus({ preventScroll: true });
      return;
    }
    const c = session.queue.shift();
    const state = cardState();
    const prev = state[c.key];
    const first = prev ? prev.first : day();
    // Serbest çalışmada bilinen yeni kart plana eklenmez; günlük yeni kart limiti korunur.
    const wasDue = prev ? prev.due <= day() : !session.all;
    logReview({ key: c.key, ok: what === 'yes', box: prev?.box ?? null, due: wasDue });
    if (what === 'no') {
      session.missed.add(c.key);
      state[c.key] = { box: 0, due: day(), first };
      session.queue.push(c);
    } else {
      // Bu turda kaçırılan kart yarın tekrar gelir; zamanı gelmemiş kart yükselmez.
      if (session.missed.has(c.key)) state[c.key] = { box: 1, due: day(1), first };
      else if (wasDue) {
        const box = prev?.box ?? 0;
        state[c.key] = { box: Math.min(box + 1, INTERVALS.length - 1), due: day(INTERVALS[box]), first };
      }
      session.done++;
    }
    store.set('cards', state);
    session.shown = false;
    session.answer = '';
    sidebar();
    card();
  };

  const notFound = () => { view.innerHTML = '<div class="page"><h1>Sayfa bulunamadı</h1><p><a href="#/">Ana sayfaya dön</a></p></div>'; };

  /* ---------- arama ---------- */
  const dialog = document.getElementById('search');
  const input = document.getElementById('search-input');
  const results = document.getElementById('search-results');
  let active = 0;

  const search = (q) => {
    const n = norm(q.trim());
    if (!n) return topics.map((t) => ({ to: `#/konu/${t.id}`, title: t.title, hint: t.branch }));
    const hits = [];
    for (const t of terms) {
      if (norm(t.key).includes(n)) hits.push({ to: `#/konu/${t.topic}`, title: t.key, hint: plain(t.def), score: norm(t.key).startsWith(n) ? 0 : 1 });
    }
    for (const t of topics) {
      const inTitle = norm(t.title).includes(n);
      const line = t.body.split('\n').find((l) => norm(l).includes(n));
      if (inTitle || line) hits.push({ to: `#/konu/${t.id}`, title: t.title, hint: line ? plain(line).replace(/\|/g, ' ') : t.branch, score: inTitle ? 2 : 3 });
    }
    return hits.sort((a, b) => a.score - b.score).slice(0, 20);
  };

  const showResults = () => {
    const hits = search(input.value);
    active = 0;
    results.innerHTML = hits.length
      ? hits.map((h, i) => `<li><a href="${h.to}" class="${i ? '' : 'active'}">${esc(h.title)}<small>${esc(h.hint)}</small></a></li>`).join('')
      : '<li class="empty">Sonuç yok. Bu konuyu henüz sormamış olabilirsin.</li>';
  };

  const openSearch = () => { input.value = ''; showResults(); dialog.showModal(); input.focus(); };
  document.getElementById('search-open').onclick = openSearch;
  input.oninput = showResults;
  dialog.onclick = (e) => { if (e.target === dialog || e.target.closest('a')) dialog.close(); };
  input.onkeydown = (e) => {
    const links = [...results.querySelectorAll('a')];
    if (!links.length) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      active = (active + (e.key === 'ArrowDown' ? 1 : -1) + links.length) % links.length;
      links.forEach((a, i) => a.classList.toggle('active', i === active));
      links[active].scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter') {
      e.preventDefault();
      links[active].click();
    }
  };

  /* ---------- genel ---------- */
  const route = () => {
    const [, page = '', id] = (location.hash || '#/').split('/');
    document.body.classList.remove('menu-open');
    sidebar();
    if (!page) home();
    else if (page === 'konu') topicPage(decodeURIComponent(id || ''));
    else if (page === 'sozluk') glossary();
    else if (page === 'harita') mindmap();
    else if (page === 'gunluk') journal();
    else if (page === 'tekrar') review();
    else if (page === 'protokol') protocol();
    else notFound();
    window.scrollTo(0, 0);
    view.focus({ preventScroll: true });
  };

  view.addEventListener('click', (e) => {
    const button = e.target.closest('.copy');
    if (!button) return;
    navigator.clipboard?.writeText(button.nextElementSibling.textContent)
      .then(() => { button.textContent = 'Kopyalandı'; })
      .catch(() => { button.textContent = 'Kopyalanamadı'; })
      .finally(() => setTimeout(() => { button.textContent = 'Kopyala'; }, 1500));
  });

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); if (!dialog.open) openSearch(); return; }
    if (dialog.open || e.metaKey || e.ctrlKey || e.target.matches('input, textarea')) return;
    if (e.key === '/') { e.preventDefault(); openSearch(); return; }
    if (location.hash !== '#/tekrar' || !session?.queue.length) return;
    if (!session.shown && e.key === ' ' && !e.target.closest('button, a')) { e.preventDefault(); act('show'); }
    else if (session.shown && (e.key === '1' || e.key === '2')) act(e.key === '1' ? 'no' : 'yes');
  });

  document.getElementById('menu').onclick = () => document.body.classList.toggle('menu-open');

  const setTheme = (t) => { document.documentElement.dataset.theme = t; };
  setTheme(store.get('theme', matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
  document.getElementById('theme').onclick = () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    store.set('theme', next);
  };

  window.addEventListener('hashchange', route);
  // Başka cihazdaki tekrarları görmek için sekmeye dönünce sunucudan tazele (tekrar sırasında değil).
  document.addEventListener('visibilitychange', async () => {
    if (document.visibilityState !== 'visible' || !sync.on) return;
    try { if (await sync.pull() && location.hash !== '#/tekrar') route(); } catch { /* çevrimdışı */ }
  });
  sync.start().finally(route);
})();
