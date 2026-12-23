/* Portfolio — Taha Yassine TOURBI. Vanilla JS, données dans data/projects.json */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const PROFILES = { de: 'Data Engineering', fs: 'Full Stack', da: 'Data & IA' };
  const COLORS = { de: '#5ec4b6', fs: '#a99cf0', da: '#e8b04b' };
  const TYPE_LABEL = { pro: 'Pro', perso: 'Perso', but: 'BUT' };
  const SVGNS = 'http://www.w3.org/2000/svg';

  /* ---------- CV dropdown ---------- */
  const cvBtn = $('#cvBtn'), cvMenu = $('#cvMenu');
  cvBtn.addEventListener('click', e => { e.stopPropagation(); const o = cvMenu.classList.toggle('open'); cvBtn.setAttribute('aria-expanded', o); });
  document.addEventListener('click', () => { cvMenu.classList.remove('open'); cvBtn.setAttribute('aria-expanded', false); });

  /* ---------- SQL typing ---------- */
  const SQL = [
    ['c', '-- 2 ans d\'alternance, rentrée 2027\n'],
    ['k', 'SELECT'], ['', ' candidat, profils, contrat, début\n'],
    ['k', 'FROM'], ['', ' alternants\n'],
    ['k', 'WHERE'], ['', ' formation '], ['k', 'IN'], ['', ' ('], ['s', "'Ingé Data & IA'"], ['', ', '], ['s', "'Master'"], [' ', ')\n'],
    ['k', '  AND'], ['', ' ville = '], ['s', "'Lille'"], ['', '\n'],
    ['k', '  AND'], ['', ' stack '], ['k', '@>'], ['', ' '], ['s', "'{sql, python, dbt, js}'"], ['', ';']
  ];
  const sqlEl = $('#sql');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  (async function type() {
    let html = '';
    for (const [cls, txt] of SQL) {
      for (let i = 1; i <= txt.length; i++) {
        const part = esc(txt.slice(0, i));
        sqlEl.innerHTML = html + (cls.trim() ? `<span class="${cls}">${part}</span>` : part) + '<span class="caret">&nbsp;</span>';
        if (!reduce) await new Promise(r => setTimeout(r, 14));
      }
      html += cls.trim() ? `<span class="${cls}">${esc(txt)}</span>` : esc(txt);
    }
    sqlEl.innerHTML = html;
    if (!reduce) await new Promise(r => setTimeout(r, 250));
    $('#result').hidden = false;
  })();

  /* ---------- helpers SVG ---------- */
  function svg(w, h, attrs = {}) {
    const s = document.createElementNS(SVGNS, 'svg');
    s.setAttribute('viewBox', `0 0 ${w} ${h}`);
    for (const k in attrs) s.setAttribute(k, attrs[k]);
    return s;
  }
  function el(tag, attrs = {}, text) {
    const e = document.createElementNS(SVGNS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (text != null) e.textContent = text;
    return e;
  }

  /* ---------- Parcours (pipeline) ---------- */
  const STEPS = [
    { y: '2022', kind: 'source', h: 'Bac général', p: 'Lycée Émile Zola, Wattrelos' },
    { y: '2022 → 2024', kind: 'extract', h: 'Licence MIASHS', p: 'Université de Lille · maths & sciences sociales' },
    { y: '2024 → 2027', kind: 'transform', h: 'BUT Science des Données', p: 'IUT de Lille, Roubaix · 3e année en alternance' },
    { y: 'avr. → sept. 2026', kind: 'load', h: 'Stage Data Analyst', p: 'ADULM · Observatoire de l\'emploi' },
    { y: '2026 → 2027', kind: 'serve', h: 'Alternant Data & IA', p: 'ADULM · données + assistant IA', now: true },
    { y: '2027 → 2029', kind: 'next', h: 'Ingé ISIA ou Master Data & IA', p: 'en alternance · recherche entreprise', target: true }
  ];
  const pipe = $('#pipeline');
  STEPS.forEach((s, i) => {
    if (i) pipe.insertAdjacentHTML('beforeend', '<div class="edge"></div>');
    pipe.insertAdjacentHTML('beforeend', `<div class="node${s.now ? ' now' : ''}${s.target ? ' target' : ''}">
      <div class="kind">${s.kind}${s.now ? ' · en cours' : ''}</div><div class="y">${s.y}</div><h4>${esc(s.h)}</h4><p>${esc(s.p)}</p></div>`);
  });

  /* ---------- Gantt expérience ---------- */
  (function gantt() {
    const start = new Date(2024, 8, 1), end = new Date(2029, 8, 1);
    const W = 1000, H = 150, L = 150, R = 20;
    const x = d => L + (d - start) / (end - start) * (W - L - R);
    const s = svg(W, H, { role: 'img', 'aria-label': 'Frise chronologique formation et expérience' });
    for (let y = 2025; y <= 2029; y++) {
      const xx = x(new Date(y, 0, 1));
      s.append(el('line', { x1: xx, x2: xx, y1: 8, y2: H - 22, stroke: '#27303a' }));
      s.append(el('text', { x: xx, y: H - 6, 'text-anchor': 'middle' }, y));
    }
    const rows = [
      ['BUT SD', new Date(2024, 8, 1), new Date(2027, 7, 31), '#efcdba', 1],
      ['Stage ADULM', new Date(2026, 3, 1), new Date(2026, 8, 1), '#5ec4b6', 1],
      ['Alternance ADULM', new Date(2026, 8, 1), new Date(2027, 7, 31), '#5ec4b6', 1],
      ['Alternance visée', new Date(2027, 8, 1), new Date(2029, 7, 31), '#efcdba', 0]
    ];
    rows.forEach(([label, a, b, c, solid], i) => {
      const yy = 12 + i * 28;
      s.append(el('text', { x: 0, y: yy + 13 }, label));
      const r = el('rect', { x: x(a), y: yy, width: Math.max(4, x(b) - x(a)), height: 18, rx: 5, fill: solid ? c : 'transparent', stroke: c, 'stroke-dasharray': solid ? '' : '5 4', opacity: solid ? .9 : 1 });
      s.append(r);
    });
    const now = new Date();
    if (now > start && now < end) {
      const xx = x(now);
      s.append(el('line', { x1: xx, x2: xx, y1: 4, y2: H - 22, stroke: '#e8b04b', 'stroke-width': 1.5, 'stroke-dasharray': '3 3' }));
      s.append(el('text', { x: xx + 5, y: 10, fill: '#e8b04b' }, "aujourd'hui"));
    }
    $('#gantt').append(s);
  })();

  /* ---------- Données projets ---------- */
  let DATA = [];
  const state = { profile: 'all', type: 'all', q: '', view: 'cards', sort: null };

  fetch('data/projects.json').then(r => r.json()).then(d => { DATA = d; kpis(); render(); charts(); })
    .catch(() => { $('#cards').innerHTML = '<p class="empty">-- impossible de charger data/projects.json (ouvrir le site via un serveur web)</p>'; });

  function origin(p) { return p.type === 'but' ? p.level : p.type; }
  function match(p) {
    if (state.profile !== 'all' && !p.profiles.includes(state.profile)) return false;
    if (state.type !== 'all' && origin(p) !== state.type) return false;
    if (state.q) {
      const hay = [p.title, p.short, p.category, p.stack.join(' '), p.level, p.context].join(' ').toLowerCase();
      return state.q.toLowerCase().split(/\s+/).filter(Boolean).every(t => hay.includes(t));
    }
    return true;
  }

  function kpis() {
    const techs = new Set(DATA.flatMap(p => p.stack));
    const repos = DATA.filter(p => p.url).length;
    const months = Math.max(1, Math.round((new Date() - new Date(2026, 3, 1)) / (30.44 * 864e5)));
    const by = id => DATA.filter(p => p.profiles.includes(id)).length;
    const items = [
      [DATA.length, 'projets documentés', spark([by('de'), by('fs'), by('da')])],
      [repos, 'dépôts GitHub publics', ''],
      [techs.size, 'technologies utilisées', ''],
      [months, 'mois d\'expérience en entreprise', '']
    ];
    $('#kpis').innerHTML = items.map(([v, l]) => `<div class="kpi"><div class="v" data-v="${v}">0</div><div class="l">${l}</div></div>`).join('');
    $('#kpis .kpi').insertAdjacentHTML('beforeend', items[0][2]);
    document.querySelectorAll('.kpi .v').forEach(n => {
      const target = +n.dataset.v; let i = 0; const steps = reduce ? 1 : 30;
      const t = setInterval(() => { i++; n.textContent = Math.round(target * i / steps); if (i >= steps) clearInterval(t); }, 25);
    });
  }
  function spark(vals) {
    const max = Math.max(...vals);
    const keys = ['de', 'fs', 'da'];
    return `<svg width="120" height="22" viewBox="0 0 120 22" aria-hidden="true">${vals.map((v, i) =>
      `<rect x="${i * 40}" y="${22 - v / max * 20}" width="34" height="${v / max * 20}" rx="2" fill="${COLORS[keys[i]]}"><title>${PROFILES[keys[i]]} : ${v}</title></rect>`).join('')}</svg>`;
  }

  function bar(p) { return `<div class="bar">${p.profiles.map(k => `<i style="background:${COLORS[k]}"></i>`).join('')}</div>`; }
  function badge(p) { return `<span class="badge ${p.type}">${p.type === 'but' ? esc(p.level) : TYPE_LABEL[p.type]}</span>`; }
  function links(p) {
    return [p.url && `<a href="${p.url}" target="_blank" rel="noopener" onclick="event.stopPropagation()">code ↗</a>`,
      p.demo && `<a href="${p.demo}" target="_blank" rel="noopener" onclick="event.stopPropagation()">démo ↗</a>`].filter(Boolean).join('');
  }

  function render() {
    const rows = DATA.filter(match);
    if (state.sort) {
      const { key, dir } = state.sort;
      rows.sort((a, b) => String(a[key]).localeCompare(String(b[key]), 'fr', { numeric: true }) * dir);
    }
    $('#count').textContent = `-- ${rows.length} ligne${rows.length > 1 ? 's' : ''}`;
    const cards = $('#cards'), table = $('#table');
    cards.hidden = state.view !== 'cards'; table.hidden = state.view !== 'table';
    if (!rows.length) { cards.innerHTML = table.innerHTML = '<p class="empty">-- 0 ligne : essayez un autre filtre</p>'; return; }

    cards.innerHTML = rows.map(p => `<article class="card" data-id="${p.id}" tabindex="0">
      ${bar(p)}
      <div class="meta"><span>${esc(p.category)}</span>${badge(p)}</div>
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.short)}</p>
      <div class="stack">${p.stack.slice(0, 6).map(s => `<span>${esc(s)}</span>`).join('')}</div>
      <div class="mini">${p.kpis.map(([v, l]) => `<div><b>${esc(v)}</b>${esc(l)}</div>`).join('')}</div>
      ${links(p) ? `<div class="links">${links(p)}</div>` : ''}
    </article>`).join('');

    const cols = [['title', 'projet'], ['category', 'catégorie'], ['level', 'origine'], ['date', 'date'], ['stack', 'stack']];
    table.innerHTML = `<table><thead><tr>${cols.map(([k, l]) => `<th data-k="${k}">${l}${state.sort && state.sort.key === k ? (state.sort.dir > 0 ? ' ▲' : ' ▼') : ''}</th>`).join('')}<th>lien</th></tr></thead>
      <tbody>${rows.map(p => `<tr data-id="${p.id}"><td>${bar(p).replace('class="bar"', 'class="bar" style="display:none"')}<b>${esc(p.title)}</b></td>
      <td>${esc(p.category)}</td><td>${badge(p)}</td><td class="mono">${esc(p.date)}</td>
      <td class="mono">${esc(p.stack.join(', '))}</td><td class="mono">${p.url ? `<a href="${p.url}" target="_blank" rel="noopener" onclick="event.stopPropagation()">github ↗</a>` : '—'}</td></tr>`).join('')}</tbody></table>`;
  }

  /* filtres */
  function chips(id, key) {
    $(id).addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      $(id).querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
      state[key] = b.dataset.v; render();
    });
  }
  chips('#chipsProfile', 'profile'); chips('#chipsType', 'type');
  $('#search').addEventListener('input', e => { state.q = e.target.value; render(); });
  $('#viewCards').onclick = () => { state.view = 'cards'; $('#viewCards').classList.add('on'); $('#viewTable').classList.remove('on'); render(); };
  $('#viewTable').onclick = () => { state.view = 'table'; $('#viewTable').classList.add('on'); $('#viewCards').classList.remove('on'); render(); };
  $('#table').addEventListener('click', e => {
    const th = e.target.closest('th[data-k]');
    if (th) { const k = th.dataset.k; state.sort = { key: k, dir: state.sort && state.sort.key === k ? -state.sort.dir : 1 }; render(); return; }
    const tr = e.target.closest('tr[data-id]'); if (tr) open(tr.dataset.id);
  });
  $('#cards').addEventListener('click', e => { const c = e.target.closest('.card'); if (c) open(c.dataset.id); });
  $('#cards').addEventListener('keydown', e => { if (e.key === 'Enter') { const c = e.target.closest('.card'); if (c) open(c.dataset.id); } });

  /* modal */
  const modal = $('#modal');
  function open(id) {
    const p = DATA.find(x => x.id === id); if (!p) return;
    $('#modalBody').innerHTML = `
      <div class="meta mono muted" style="font-size:12px">${esc(p.category)} · ${esc([p.level, p.semester, p.date].filter(Boolean).join(' · '))}</div>
      <h3>${esc(p.title)}</h3>
      <div class="roles">${p.profiles.map(k => `<span class="tag ${k}">${PROFILES[k]}</span>`).join('')}</div>
      <h4>Contexte</h4><p>${esc(p.context)}</p>
      <h4>Réalisations</h4><ul>${p.bullets.map(b => `<li>${esc(b)}</li>`).join('')}</ul>
      <h4>En chiffres</h4><div class="mini">${p.kpis.map(([v, l]) => `<div><b>${esc(v)}</b>${esc(l)}</div>`).join('')}</div>
      <h4>Stack</h4><div class="stack">${p.stack.map(s => `<span>${esc(s)}</span>`).join('')}</div>
      <p class="muted" style="font-size:13px">${esc(p.team)}</p>
      <div class="cta">${p.url ? `<a class="btn" href="${p.url}" target="_blank" rel="noopener">Voir le code sur GitHub ↗</a>` : ''}${p.demo ? `<a class="btn ghost" href="${p.demo}" target="_blank" rel="noopener">Voir la démo ↗</a>` : ''}</div>`;
    modal.showModal();
  }
  $('#modalClose').onclick = () => modal.close();
  modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });

  /* ---------- graphiques compétences ---------- */
  function charts() {
    // bar chart : fréquence des technologies (alias regroupés)
    const alias = { 'T-SQL': 'SQL', 'SQL Server': 'SQL', 'Oracle': 'SQL', 'PostgreSQL': 'SQL', 'MS Access': 'SQL', 'Modélisation en étoile': 'Modèle en étoile', 'PROC CORRESP': 'SAS', 'PROC REG': 'SAS', 'PROC SGPLOT': 'SAS', 'HTML5': 'HTML / CSS', 'CSS3': 'HTML / CSS', 'pandas': 'Python', 'SQLAlchemy': 'Python', 'Jupyter': 'Python' };
    const count = {};
    DATA.forEach(p => new Set(p.stack.map(s => alias[s] || s)).forEach(s => count[s] = (count[s] || 0) + 1));
    const top = Object.entries(count).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 14);
    const W = 560, rowH = 26, L = 150, H = top.length * rowH + 6, max = top[0][1];
    const s = svg(W, H, { role: 'img', 'aria-label': 'Technologies les plus utilisées', width: '100%' });
    top.forEach(([name, v], i) => {
      const y = i * rowH;
      const w = (W - L - 40) * v / max;
      s.append(el('text', { x: L - 10, y: y + 16, 'text-anchor': 'end', fill: '#cfc8c1' }, name === 'SQL' ? 'SQL (tous SGBD)' : name));
      s.append(el('rect', { x: L, y: y + 4, width: W - L - 40, height: 16, rx: 4, fill: '#1b2129' }));
      const r = el('rect', { x: L, y: y + 4, width: 0, height: 16, rx: 4, fill: i < 3 ? '#efcdba' : '#b08f7c' });
      r.append(el('animate', { attributeName: 'width', from: 0, to: w, dur: reduce ? '0.01s' : '0.9s', fill: 'freeze', begin: `${i * 0.04}s` }));
      s.append(r);
      s.append(el('text', { x: L + w + 8, y: y + 16, fill: '#96a0ab' }, v));
    });
    $('#barchart').append(s);

    // donut : projets par profil
    const keys = ['de', 'fs', 'da'];
    const vals = keys.map(k => DATA.filter(p => p.profiles.includes(k)).length);
    const tot = vals.reduce((a, b) => a + b, 0);
    const D = svg(290, 170, { role: 'img', 'aria-label': 'Projets par profil', width: 300 });
    const cx = 80, cy = 85, R0 = 70, R1 = 44;
    let a0 = -Math.PI / 2;
    vals.forEach((v, i) => {
      const a1 = a0 + v / tot * Math.PI * 2, large = a1 - a0 > Math.PI ? 1 : 0;
      const P = (r, a) => `${cx + r * Math.cos(a)} ${cy + r * Math.sin(a)}`;
      D.append(el('path', { d: `M${P(R0, a0)} A${R0} ${R0} 0 ${large} 1 ${P(R0, a1)} L${P(R1, a1)} A${R1} ${R1} 0 ${large} 0 ${P(R1, a0)}Z`, fill: COLORS[keys[i]], stroke: '#151a21', 'stroke-width': 2 }));
      D.append(el('rect', { x: 170, y: 52 + i * 26, width: 10, height: 10, rx: 2, fill: COLORS[keys[i]] }));
      D.append(el('text', { x: 186, y: 61 + i * 26, fill: '#cfc8c1', 'font-size': 12 }, `${v} · ${['DE', 'Full Stack', 'Data/IA'][i]}`));
      a0 = a1;
    });
    D.append(el('text', { x: cx, y: cy + 2, 'text-anchor': 'middle', fill: '#efcdba', 'font-size': 22, 'font-weight': 600 }, DATA.length));
    D.append(el('text', { x: cx, y: cy + 18, 'text-anchor': 'middle', fill: '#96a0ab', 'font-size': 10 }, 'projets'));
    $('#donut').append(D);
  }
})();
