const UNC = {
  p: 'Not confirmed: the table gives another form for this case and number than the word printed here. The table may lack an epic form, or the label may be wrong.',
  t: 'Not confirmed: the word printed here stands in another cell of its table than the one this label names. The label may be wrong.',
  l: 'Not confirmed: joined again by the rules of sandhi, the words of this line do not give the printed line at this place.',
  x: 'Not confirmed: the form printed here is not in the table generated for this analysis, and Monier-Williams does not list it. It may be an epic form, or the analysis may be wrong.',
  n: 'Not confirmed: no table could be generated for this analysis, and Monier-Williams does not list the form.',
  g: 'Not confirmed: this form is not among those generated from the dictionary form, and Monier-Williams does not list it. It may be an epic form.',
  r: 'Not confirmed: the form is in the table of a different tense or mood from the one given here.',
  v: 'Not confirmed: Monier-Williams has no sure entry for this dictionary form, so the meaning is uncertain.'
};
function paradigmHTML(B, w) {
  if (!B.par) return '<p class="note">Loading the declension table…</p>';
  if (w[11] < 0 || !B.par[w[11]]) return '';
  const [kind, meta, cells] = B.par[w[11]], hit = w[12];
  const rows = kind === 'tin' ? ['3rd', '2nd', '1st'] : ['nom.', 'acc.', 'ins.', 'dat.', 'abl.', 'gen.', 'loc.', 'voc.'];
  const title = kind === 'tin'
    ? `√${sk(slp2iast(meta.root || ''))} · ${(LAK[meta.lak] || [meta.lak])[0]} · ${meta.pr === 'karmaRi' ? 'passive' : meta.pada === 'A' ? 'ātmanepada' : meta.pada === 'P' ? 'parasmaipada' : ''}`
    : `${meta.stem ? sk(slp2iast(meta.stem)) + ' · ' : ''}${{Pum: 'masculine', Stri: 'feminine', Napumsaka: 'neuter'}[meta.g] || ''}`;
  let h = `<h3>${kind === 'tin' ? 'Conjugation' : 'Declension'}</h3><div class="note">${title}${w[13] === 1 ? ' · the verse has a variant of the table form' : w[13] === 0 ? ' · the verse form is not in this table' : ''}</div>
    <table class="par"><tr><th></th><th>sg.</th><th>du.</th><th>pl.</th></tr>`;
  cells.forEach((row, r) => { h += `<tr><th>${rows[r]}</th>${row.map((c, k) => `<td class="${r * 3 + k === hit ? 'hit' : ''}">${c.split('/').map(sk).join(' / ')}</td>`).join('')}</tr>`; });
  return h + '</table>';
}
function mwHTML(B, e, open) {
  if (!B.mw) return '';
  const m = B.mw[e]; if (!m) return '';
  return `<details class="mw"${open ? ' open' : ''}><summary><u>${sk(m[0])}</u> ${esc(m[1])} — ${esc(m[2])}</summary>${esc(m[3])} <span class="note">(MW p. ${esc(m[4])})</span></details>`;
}
function wordEntry(B, w, opts) {
  // one word: dictionary form, grammar, meaning, Monier-Williams, table
  const L = B.lemmas[w[4]];
  let h = `<div><span class="form">${sk(w[3])}</span> → ${sk(L[0])} <span class="note">${UPOS[L[2]] || L[2]}${L[7] ? ' · with ' + L[7] : ''}</span></div>`;
  const gl = gramLong(w, B);
  if (gl && w[5].case !== 'Cpd') h += `<div class="gram">${gl}</div><div class="gram skt">${gramSkt(w, B)}</div>`;
  h += glossLine(L);
  h += sensesHTML(B, w[4]);
  h += B.mw ? partsNote(L) + L[4].map(e => mwHTML(B, e)).join('') : '<p class="note">Loading Monier-Williams…</p>';
  if (w[9] === 1) h += oursNote(B, w);
  if (w[16]) h += `<div class="note unc">${w[16] === 'o' ? `Not confirmed. ${esc(w[10] || 'The DCS reads differently here')}, and this analysis belongs to that reading: it does not produce the form printed in the Critical Edition.` : esc(UNC[w[16]] || 'Not confirmed.')}${w[17] ? ' ' + esc(w[17]) : ''}</div>`;
  else if (w[17]) h += `<div class="note chkd" style="margin-top:4px">Confirmed on a second look: ${esc(w[17])}</div>`;
  if (L[9]) h += `<div class="note" style="margin-top:4px">${esc(L[9])}</div>`;
  if (opts.table) h += paradigmHTML(B, w);
  h += `<div class="note" style="margin-top:6px"><button class="lnk" data-lem="${w[4]}">${L[5]}× in this book</button></div>`;
  return h;
}
// the senses that Monier-Williams and the Petersburg dictionary cite from the Rāmāyaṇa (folded: a second level of detail)
function sensesHTML(B, li) {
  const S = B.senses && B.senses[li]; if (!S) return '';
  let h = '';
  if (S[0].length) h += `<details class="rsn"><summary>In the Rāmāyaṇa: ${S[0].length === 1 ? 'the sense' : S[0].length + ' senses'} Monier-Williams cites from it</summary><ul>${S[0].map(s => `<li>${esc(s)}</li>`).join('')}</ul></details>`;
  if (S[1].length) h += `<details class="pwg"><summary>Petersburg dictionary (German): ${S[2]} citation${S[2] === 1 ? '' : 's'} from the Rāmāyaṇa</summary><ul>${S[1].map(([hom, lab, g, n]) => `<li>${hom ? hom + '. ' : ''}${esc(lab)} ${esc(g)} <span class="note">(${n}×)</span></li>`).join('')}</ul></details>`;
  return h;
}
function glossSrc(L) {
  // where the short meaning comes from: L[8] reviewed; L[10] = m (a Monier-Williams sense), f (its first sense), d (the DCS word list)
  const t = (label, title) => `<span class="note" title="${title}">· ${label}</span>`;
  if (L[8]) return t('epic sense', 'Chosen for the epic sense by Claude, from Monier-Williams and the Petersburg dictionary; not yet checked by a scholar');
  if (L[10] === 'd') return t('DCS word list', 'The meaning given in the word list of the Digital Corpus of Sanskrit. Monier-Williams has no entry for this form, or none that fits');
  if (L[10] === 'm') return t('Monier-Williams', 'The sense in Monier-Williams that fits this word (not always its first); not yet chosen for this text');
  return t('Monier-Williams’ first sense', 'The first sense Monier-Williams gives; not yet chosen for this text');
}
// the meaning line of a dictionary form; a form with no dictionary meaning says so
function glossLine(L, style) {
  if (L[3]) return `<div class="gram"${style || ''}>${esc(L[3])} ${glossSrc(L)}</div>`;
  return L[10] === 'p' ? `<div class="note"${style || ''}>Meaning: none. No dictionary we use gives this word as a whole.</div>` : '';
}
// before the Monier-Williams entries, when they are those of the word's parts
function partsNote(L) {
  return L[11] ? '<div class="note" style="margin-top:6px">Monier-Williams has no entry for the whole word. Entries of its likely parts, found automatically:</div>' : '';
}
function dcsWords(ch) {
  // the DCS's own analysis of a stretch it reads differently: surface = lemma (grammar) + …
  return ch.map(([surf, ws]) => `<i>${esc(surf)}</i> = ` + ws.map(([f, l, u, ft]) => `${esc(l)} (${esc((UPOS[u] || u || '').toLowerCase())}${ft ? ', ' + esc(ft) : ''})`).join(' + ')).join('; ');
}
function oursNote(B, w) {
  const ch = B._chg && B._chg.dcs[w[0]];
  let h = `<div class="note" style="margin-top:6px">Our analysis.${w[10] ? ' ' + esc(w[10]) + '.' : ''} `;
  if (ch && ch.length) h += `In this line the DCS analyses a different text, which does not match the letters the Critical Edition prints:</div><div class="dcsorig">DCS: ${dcsWords(ch)}</div><div class="note">This analysis was written for the edition's text and checked against the generated tables and Monier-Williams.</div>`;
  else h += `The DCS reads differently here, so this analysis was written for the edition's text and checked against the generated tables and Monier-Williams.</div>`;
  return h;
}
// mark the letters in which two readings differ (spaces are not marked)
function markDiff(a, b) {
  const n = a.length, m = b.length;
  if (n * m > 40000) return [esc(a), esc(b)];
  const D = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) D[i][j] = a[i] === b[j] ? D[i + 1][j + 1] + 1 : Math.max(D[i + 1][j], D[i][j + 1]);
  const ka = new Array(n).fill(false), kb = new Array(m).fill(false);
  let i = 0, j = 0;
  while (i < n && j < m) { if (a[i] === b[j]) { ka[i] = kb[j] = true; i++; j++; } else if (D[i + 1][j] >= D[i][j + 1]) i++; else j++; }
  const out = (s, k) => { let o = '', run = ''; for (let x = 0; x < s.length; x++) { if (!k[x] && s[x] !== ' ') run += s[x]; else { if (run) { o += `<mark>${esc(run)}</mark>`; run = ''; } o += esc(s[x]); } } return o + (run ? `<mark>${esc(run)}</mark>` : ''); };
  return [out(a, ka), out(b, kb)];
}
const BASIS = {
  P: 'Read on the printed page of the Critical Edition.',
  L: 'Settled on a second look at the printed page (our earlier reading → the page):',
  D: 'Our scan lacks this line of the page. GRETIL’s form is a typing error, so the DCS reading was taken; still to be confirmed on the printed page.',
  W: 'The OCR of the printed page agrees with the DCS against GRETIL. Not yet read by eye.',
  A: 'This line is printed in the Critical Edition but missing from GRETIL; added from the page.',
  O: ''
};
const KIND = { anusvara: 'an anusvāra the page does not print (restored)', misprint: 'a misprint (corrected)', reading: 'a correction' };
function lineNotes(li) {
  const B = DATA._cur; if (!B || !B._chg) return;
  const l = B.lines[li], t = B._chg.text[li], r = B._chg.reading[li];
  let h = `<h3 style="margin-top:0">Notes on ${l[0]}</h3>`;
  if (t) {
    const [ga, ca] = markDiff(t[1], t[2]);
    h += `<div class="cmp"><span class="lab">${esc(B._chg.raw.gretil)}</span>${ga || '<span class="note">(no such line)</span>'}</div><div class="cmp"><span class="lab">Critical Edition, as printed</span>${ca}</div>`;
    h += `<div class="basis">${BASIS[t[3]] || ''}${t[4] && t[3] !== 'W' && t[3] !== 'A' && t[4] !== BASIS[t[3]] ? `<br><span class="note">${esc(t[4])}</span>` : ''}${t[5] ? `<br><span class="note">Evidence in the project archive: ${esc(t[5])}${t[6] ? ' (' + esc(t[6]) + ')' : ''}</span>` : ''}</div>`;
  }
  if (r) {
    const [pa, ra] = markDiff(d2i(r[1]).replace(/[।॥].*$/, '').trim(), d2i(r[2]).replace(/[।॥].*$/, '').trim());
    h += `<div class="cmp"><span class="lab">As printed in the Critical Edition</span>${pa}</div><div class="cmp"><span class="lab">Reading text (shown here)</span>${ra}</div>`;
    h += `<div class="basis">The printed page has ${r[3].split(',').map(k => KIND[k] || k).join(' and ')}.</div>`;
  }
  h += `<p class="note" style="margin-top:12px"><a href="#about">Documentation</a></p>`;
  ROOT.querySelectorAll('.w.sel, .chg.sel').forEach(x => x.classList.remove('sel'));
  const btn = ROOT.querySelector(`.chg[data-li="${li}"]`); if (btn) btn.classList.add('sel');
  $('.pbody').innerHTML = h; $('.panel').classList.add('open'); $('.panel').scrollTop = 0;
}
function showWords(ids) {
  const B = DATA._cur; if (!B) return;
  const first = B.words[ids[0]], l = B.lines[first[0]];
  const text = l[4].slice(Math.min(...ids.map(i => B.words[i][1])), Math.max(...ids.map(i => B.words[i][2])));
  let h = `<h2>${st.script === 'iast' ? d2i(text) : text}</h2><div class="note">${l[0]}</div>`;
  // split the clicked unit into compounds and single words, in text order
  const units = [];
  for (const wi of ids) {
    const w = B.words[wi], u = units[units.length - 1];
    if (w[6] && u && u.cpd === w[6]) u.ws.push(wi); else units.push({ cpd: w[6] || 0, ws: [wi] });
  }
  for (const u of units) {
    if (!u.cpd || u.ws.length < 2) { h += `<div class="entry">${wordEntry(B, B.words[u.ws[0]], { table: true })}</div>`; continue; }
    const parts = u.ws.map(i => B.words[i]), head = parts[parts.length - 1];
    const whole = parts.map(p => sk(p[3])).join(' + ');
    h += `<div class="entry cpd"><div class="cpdhead">Compound (samāsa), ${parts.length} parts</div><div class="cpdparts">${whole}</div>`;
    const gl = gramLong(head, B);
    if (gl) h += `<div class="gram">The compound is ${gl}<span class="skt"> (${gramSkt(head, B)})</span>, from its last part.</div>`;
    if (head[14]) h += `<div class="note" style="margin-top:4px">The whole compound in Monier-Williams:</div>` + mwHTML(B, head[14], true);
    parts.forEach((p, k) => {
      const last = k === parts.length - 1;
      h += `<div class="part"><div class="partno">${k + 1}${last ? ' · last part (declined)' : ''}</div>${wordEntry(B, p, { table: last })}</div>`;
    });
    h += `</div>`;
  }
  $('.pbody').innerHTML = h;
  $('.panel').classList.add('open');
  $('.panel').scrollTop = 0;
  if (!B.mw) loadDict(st.book).then(() => { if (ROOT.querySelector('.w.sel')) showWords(ids); });
}
ROOT.addEventListener('click', e => {
  if (e.target.closest('.close')) { $('.panel').classList.remove('open'); return; }
  const t = e.target.closest('.w'); if (!t) return;
  e.stopPropagation();
  ROOT.querySelectorAll('.w.sel').forEach(x => x.classList.remove('sel')); t.classList.add('sel');
  showWords(t.dataset.w.split(',').map(Number));
});
ROOT.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('w')) { e.preventDefault(); e.target.click(); } });

// ---------- print view ----------
const PARTICLES = new Set(['PART', 'CONJ', 'SCONJ', 'INTJ', 'ADP']);
async function makeList() {
  if (!$('.cM').checked && !$('.cG').checked) $('.cM').checked = true;   // something must be shown
  const det = $('.cMW').checked ? 3 : 2;
  const B = det >= 3 ? await loadDict(st.book) : await loadBook(st.book);
  const from = +$('.pFrom').value || 1, more = $('.pMore').checked, to = more ? Math.max(from, +$('.pTo').value || from) : from;
  const fromV = +$('.pFromV').value || 1, toV = more ? 1e9 : (+$('.pToV').value || 1e9);
  const inSpan = (s, v) => !((s === from && v < fromV) || (s === to && v > toV));
  const mode = $('.cM').checked && $('.cG').checked ? 'both' : $('.cG').checked ? 'gram' : 'mean';
  const showVerse = $('.pVerse').checked, splitCpd = $('.pCpd').checked, newOnly = $('.cFirst').checked ? 'range' : 'all', skip = $('.cSkip').checked ? (+$('.pSkip').value || 0) : 0, noInd = $('.pInd').checked;
  pg.textContent = `@page { size: ${$('.pPage').value}; margin: 0.5in 0.45in 0.55in 0.55in; }`;
  const seen = new Set();
  const keep = w => {
    const L = B.lemmas[w[4]];
    if (B._rank[w[4]] < skip) return false;
    if (noInd && PARTICLES.has(L[2])) return false;
    if (newOnly === 'book' && L[6] !== w[0]) return false;
    if (newOnly === 'range' && seen.has(w[4])) return false;
    seen.add(w[4]); return true;
  };
  const gloss = L => L[3] ? esc(L[3]) : (!L[11] && L[10] !== 'p' && B.mw && L[4][0] && B.mw[L[4][0]] ? esc(B.mw[L[4][0]][2]) : L[10] === 'p' ? NONE : '');
  const lemLine = (L, w) => {
    let s = `<span class="lem">${sk(L[0])}</span>`;
    if (det >= 2) s += ` <i>${UPOS[L[2]] || ''}${L[2] === 'NOUN' && w && w[5].gender ? ' ' + GEN[w[5].gender][2] : ''}${L[7] ? ', with ' + L[7] : ''}</i>`;
    s += ` — ${gloss(L)}`;
    if (det >= 3 && B.mw && L[4][0] && B.mw[L[4][0]]) s += `<div class="pv-mw">${esc(B.mw[L[4][0]][3].slice(0, 420))}…</div>`;
    return s;
  };
  let h = `<div style="font-size:12pt;margin-bottom:8px">${B.name} ${more && to > from ? `${from}.${fromV} to the end of ${to}` : `${from}.${fromV}–${toV < 1e9 ? toV : 'end'}`} · ${mode === 'mean' ? 'meanings' : mode === 'gram' ? 'grammar' : 'meanings and grammar'}</div>`, n = 0;
  for (let s = from; s <= to; s++) {
    const verses = new Map();
    B.lines.forEach((l, li) => { if (l[1] === s && inSpan(s, l[2])) { if (!verses.has(l[2])) verses.set(l[2], []); verses.get(l[2]).push(li); } });
    if (!verses.size) continue;
    h += `<div class="pv-sarga">Sarga ${s}</div>`;
    for (const [vn, lis] of verses) {
      let rows = '';
      for (const li of lis) for (const wi of B._wordsByLine[li]) {
        const w = B.words[wi];
        if (!splitCpd && w[6] && !w[8]) continue;
        if (!keep(w)) continue;
        const L = B.lemmas[w[4]];
        const q = w[16] ? ' <span class="pv-q">(?)</span>' : '';
        if (mode === 'mean') { rows += `<div class="pv-lem">${lemLine(L, w)}${q}</div>`; n++; continue; }
        const gr = det === 3 ? gramLong(w, B) + (gramSkt(w, B) ? ' (' + gramSkt(w, B) + ')' : '') : gramShort(w, B);
        rows += mode === 'gram'
          ? `<div class="pv-row"><span>${sk(w[3])}</span><span>${sk(L[0])}</span><span>${gr}${q}</span></div>`
          : `<div class="pv-row"><span>${sk(w[3])}</span><span>${det >= 2 ? gr : ''}${q}</span><span>${lemLine(L, w)}</span></div>`;
        n++;
      }
      if (mode === 'mean') { h += rows; continue; }
      if (!rows && !showVerse) continue;
      h += `<div class="pv-verse">` + (showVerse ? `<div class="pv-text">${lis.map(li => st.script === 'iast' ? d2i(B.lines[li][4]) : B.lines[li][4]).join('<br>')}</div>` : '') + rows + `</div>`;
    }
  }
  if (h.includes('pv-q')) h += `<div class="pv-q" style="margin-top:10px">(?) The analysis of this word could not be confirmed from a second source.</div>`;
  $('.out').innerHTML = h; $('.out').style.display = 'block';
  $('.pInfo').textContent = `${n} ${n === 1 ? 'entry' : 'entries'}`;
}


// ---------- vocabulary lists: the form ----------
// The list is redrawn whenever the form changes; there is no separate "make" step.
let listFor = '', listTimer = 0;
function setKind(kd) {
  if (!FEAT.glossary) kd = 'freq'; else if (!FEAT.frequency) kd = 'glo';
  st.kind = kd;
  ROOT.querySelectorAll('.kindT [data-kind]').forEach(b => b.setAttribute('aria-pressed', b.dataset.kind === kd));
  $('.kindT').hidden = !(FEAT.glossary && FEAT.frequency);
  $('.glo').hidden = kd !== 'glo'; $('.freq').hidden = kd !== 'freq';
}
async function lastVerse(s) { const B = await loadBook(st.book); let m = 1; for (const l of B.lines) if (l[1] === s && l[2] > m) m = l[2]; return m; }
async function setVerses(s) { $('.pFromV').value = 1; $('.pToV').value = $('.pToV').max = $('.pFromV').max = await lastVerse(s); }
function syncPassage() {
  const on = $('.pMore').checked, last = BK[st.book].sargas;
  if (on && +$('.pTo').value <= +$('.pFrom').value) $('.pTo').value = Math.min(last, +$('.pFrom').value + 1);
  $('.pToV').disabled = on; $('.thru').classList.toggle('off', !on);
}
async function setPassage(s) {
  const k = BK[st.book], opts = Array.from({ length: k.sargas }, (_, i) => `<option>${i + 1}</option>`).join('');
  $('.pFrom').innerHTML = opts; $('.pTo').innerHTML = opts;
  $('.pFrom').value = s; $('.pTo').value = Math.min(k.sargas, s + 1);
  $('.pMore').checked = false; syncPassage();
  await setVerses(s);
}
function refreshList() { return st.kind === 'freq' ? makeFreq() : makeList(); }
function refreshSoon() { clearTimeout(listTimer); listTimer = setTimeout(refreshList, 250); }
async function openLists() {
  setKind(st.kind || 'glo');
  const key = st.book + '.' + st.sarga;
  if (key !== listFor) { listFor = key; $('.out').innerHTML = ''; await setPassage(st.sarga); }
  if (st.view === 'print') await refreshList();
}
