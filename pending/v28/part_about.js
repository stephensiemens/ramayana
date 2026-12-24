// ---------- "About this edition" ----------
const STATS = {"date": "24 December 2026", "books": [{"b": 1, "lines": 3946, "words": 26456, "grey": 55, "ours": 212, "nopage": 0, "faint": 0, "text": 201, "page": 199, "ocr": 0, "dcs": 0, "other": 2, "reading": 19}, {"b": 2, "lines": 6411, "words": 44970, "grey": 101, "ours": 409, "nopage": 0, "faint": 0, "text": 563, "page": 563, "ocr": 0, "dcs": 0, "other": 0, "reading": 162}, {"b": 3, "lines": 4213, "words": 29003, "grey": 98, "ours": 225, "nopage": 35, "faint": 9, "text": 299, "page": 293, "ocr": 0, "dcs": 1, "other": 5, "reading": 103}, {"b": 4, "lines": 4017, "words": 27521, "grey": 85, "ours": 155, "nopage": 53, "faint": 0, "text": 266, "page": 259, "ocr": 0, "dcs": 0, "other": 7, "reading": 102}, {"b": 5, "lines": 5044, "words": 35250, "grey": 145, "ours": 224, "nopage": 80, "faint": 7, "text": 375, "page": 356, "ocr": 0, "dcs": 4, "other": 15, "reading": 123}, {"b": 6, "lines": 8982, "words": 61266, "grey": 236, "ours": 194, "nopage": 613, "faint": 69, "text": 504, "page": 470, "ocr": 0, "dcs": 16, "other": 18, "reading": 104}, {"b": 7, "lines": 5439, "words": 37545, "grey": 135, "ours": 119, "nopage": 15, "faint": 0, "text": 214, "page": 199, "ocr": 0, "dcs": 1, "other": 14, "reading": 10}], "words": 262011, "lines": 38052, "grey": 855, "chk": {"C": 36398, "T": 172386, "I": 43199, "K": 7983, "M": 837, "H": 660, "v": 238, "n": 82, "g": 99, "x": 126, "r": 1, "o": 2}, "gaps": 6, "gap_lines": 5, "glosses": 1148, "gloss_share": 77, "lemmas": 11634, "senses": {"mw_tok": 41, "pwg_tok": 84, "any_tok": 89}, "second": {"H": 660, "relabel": 42, "lemrev": 114}, "dots": {"checked": 558, "missing": 430}, "metre": {"both": 23, "ours": 0}, "rt": {"asdcs": 30435, "back": 38044, "changed": 10403, "own": 172776, "tabled": 173551, "doubt": 775, "open": 8, "greyed": 307, "hiatus": 268}};
function aboutHTML() {
  const S = STATS, n = fmt, bk = S.books;
  const sum = k => bk.reduce((a, x) => a + x[k], 0);
  const rows = bk.map(x => `<tr><td>${ROMAN[x.b]}. ${BK[x.b].name}</td><td>${n(x.text)}</td><td>${n(x.page)}</td><td>${n(x.ocr)}</td><td>${n(x.dcs)}</td><td>${n(x.other)}</td><td>${n(x.reading)}</td></tr>`).join('');
  const wrows = bk.map(x => `<tr><td>${ROMAN[x.b]}. ${BK[x.b].name}</td><td>${n(x.words)}</td><td>${n(x.ours)}</td><td>${n(x.grey)}</td><td>${n(x.nopage)}</td></tr>`).join('');
  const c = S.chk, conf = (c.T || 0) + (c.K || 0) + (c.M || 0) + (c.I || 0) + (c.C || 0) + (c.H || 0), conf1 = conf - (c.H || 0), S2 = S.second || {};
  return `<a class="back" href="#">‹ Books</a>
<h1>Documentation</h1>
<p class="sub">Vālmīki-Rāmāyaṇa, Critical Edition (Baroda, 1960–1975): reading text with an analysis of every word. State of ${S.date}.</p>

<h2>1. Sources</h2>
<p>The short names in bold are used in the rest of this document.</p>
<h3>1.1 The printed edition</h3>
<p><b>The edition.</b> <i>The Vālmīki-Rāmāyaṇa: Critical Edition.</i> 7 vols. Baroda: Oriental Institute, 1960–1975. I Bālakāṇḍa, ed. G. H. Bhatt; II Ayodhyākāṇḍa, ed. P. L. Vaidya; III Araṇyakāṇḍa, ed. P. C. Divanji; IV Kiṣkindhākāṇḍa, ed. D. R. Mankad; V Sundarakāṇḍa, ed. G. C. Jhala; VI Yuddhakāṇḍa, ed. P. L. Vaidya; VII Uttarakāṇḍa, ed. U. P. Shah. It was consulted in page images (archive.org scans, 300 ppi). Only the constituted text is used; the critical apparatus and the starred passages are not included.</p>
<h3>1.2 Electronic texts</h3>
<p><b>GRETIL.</b> Vālmīki, <i>Rāmāyaṇa</i>, e-text based on the text entered by Muneo Tokunaga et al., revised by John Smith. Göttingen Register of Electronic Texts in Indian Languages. Book II: version of 6 July 2017; other books: the file of 2020.</p>
<p><b>DCS.</b> Oliver Hellwig, <i>The Digital Corpus of Sanskrit</i>, CoNLL-U data, licence CC BY 4.0. It supplies, for each word of its own text of the Rāmāyaṇa, a dictionary form, a part of speech and grammatical tags.</p>
<h3>1.3 Dictionaries</h3>
<p><b>MW.</b> Monier Monier-Williams, <i>A Sanskrit–English Dictionary</i>. Oxford: Clarendon Press, 1899. Digital text: Cologne Digital Sanskrit Dictionaries, University of Cologne.</p>
<p><b>PW.</b> Otto Böhtlingk and Rudolph Roth, <i>Sanskrit-Wörterbuch</i>. 7 vols. St. Petersburg: Kaiserliche Akademie der Wissenschaften, 1855–1875. Digital text: Cologne Digital Sanskrit Dictionaries.</p>
<h3>1.4 Grammar</h3>
<p><b>Oberlies.</b> Thomas Oberlies, <i>A Grammar of Epic Sanskrit</i>. Berlin: de Gruyter, 2003. It is cited for forms that the epic uses and Pāṇini's grammar does not generate.</p>
<h3>1.5 Software</h3>
<p><b>vidyut.</b> Arun Prasad, <i>vidyut</i> (Ambuda project), version 0.4.0; described in “A fast prakriyā generator”, Proceedings of the International Sanskrit Computational Linguistics Symposium, 2024. It generates declension and conjugation tables from Pāṇini's rules.</p>
<p><b>The OCR.</b> Mitra Sanskrit OCR, run on the page images. It was used only to select lines for checking; no reading rests on it alone.</p>

<h2>2. Process</h2>
<h3>2.1 The text</h3>
<p>The printed edition is the authority. The corpus records what the edition prints, including its misprints and the anusvāras whose dot it fails to print. The text shown on this site is a reading text: it restores each unprinted anusvāra and corrects each evident misprint, and every such change is recorded. A <span style="color:var(--green)">°</span> after a line marks a difference from GRETIL or from the printed page and opens a note giving both readings and the basis of the decision.</p>
<p><b>Book II</b> was read line by line from the page images (${n(bk[1].lines)} half-verses) and compared with GRETIL; every disagreement was settled on an enlargement of the page at 600 to 1,200 dpi. Sargas 1–35 had first been transcribed in an earlier phase of the project with ChatGPT (OpenAI) and were checked again against the page. A scan of the metre of every half-verse found 15 further errors, each confirmed on the page.</p>
<p><b>Books I and III–VII</b> were established from three witnesses: the OCR, GRETIL and the DCS. Where the three agree, the line was accepted. Where they disagree, the line was read on the page image; this includes every line in which the OCR and the DCS agree against GRETIL.</p>
<p><b>Lines without a page.</b> The scan has blank and duplicated pages. ${n(sum('nopage'))} lines have no usable page line (I ${bk[0].nopage}, III ${bk[2].nopage}, IV ${bk[3].nopage}, V ${bk[4].nopage}, VI ${bk[5].nopage}, VII ${bk[6].nopage}), and a few more are too faint to read. These rest on GRETIL and the DCS and are shaded in the text.</p>
<p><b>Unprinted anusvāras.</b> The printed page often lacks the dot of an anusvāra, usually beside an ī-hook or a reph. In Book II about 150 such places were found in the line-by-line reading. In Books III–VII every place where the OCR, GRETIL and the corpus disagree about an anusvāra was examined on the page (${n(S.dots.checked)} places); the dot is missing in ${n(S.dots.missing)}. In Book I the 33 such places were examined and the dot is printed in each.</p>
<p><b>Metre.</b> Every half-verse of Books III–VII was scanned and compared with the scansion of GRETIL's line. No line breaks the metre where GRETIL's does not; ${n(S.metre.both)} half-verses break it in both texts and are irregularities of the epic.</p>
<p>Lines that differ from GRETIL, by book. Spacing, punctuation and the spelling of nasals are disregarded.</p>
<table><tr><th>Book</th><th>differ from GRETIL</th><th>read on the page</th><th>OCR and DCS against GRETIL</th><th>DCS taken, no page line</th><th>numbering</th><th>reading text differs from the print</th></tr>
${rows}<tr class="tot"><td>All</td><td>${n(sum('text'))}</td><td>${n(sum('page'))}</td><td>${n(sum('ocr'))}</td><td>${n(sum('dcs'))}</td><td>${n(sum('other'))}</td><td>${n(sum('reading'))}</td></tr></table>

<h3>2.2 Word analysis</h3>
<p><b>Origin of the analyses.</b> The dictionary form and grammatical tags of each word are those of the DCS wherever its text agrees with the edition. The DCS text is close to GRETIL's and shares many of its errors of transcription; where it does, the DCS analyses a word that the edition does not print. For those places an analysis was written by the project (shown with a green dotted underline), and the word panel records what the DCS had.</p>
<p><b>First check: the table.</b> Every analysis, whether from the DCS or from the project, was tested against a source independent of it: the declension or conjugation table that vidyut generates for that analysis; the gerunds, infinitives and participles generated from the root; or the forms that MW lists. ${n(conf1)} of ${n(S.words)} words passed.</p>
<p><b>Strictness of the first check.</b> When 600 correctly analysed nouns were given a deliberately wrong case, 10 still passed, mostly where two cases share one form. When 400 verbs were given a wrong person, 106 passed, all because the first and third person singular of the perfect are identical; with the perfect excluded, 1 of 400 passed.</p>
<p><b>Second check: the printed letters.</b> The separated form that the DCS gives for a word is generated from its tags and is not read from the text; a form can therefore pass the first check without being the word that is printed. The separated forms of each line were joined again by the rules of sandhi and the result was compared with the printed line. ${n(S.rt.asdcs)} of ${n(S.lines)} lines were reproduced letter for letter from the forms of the DCS. Elsewhere the form that reproduces the printed letters was substituted (${n(S.rt.changed)} words; most often <i>me</i> and <i>tava</i>, for which the DCS gives <i>mama</i> and <i>te</i>, and vocatives, for which it gives instrumental plurals). ${n(S.rt.back)} lines are now reproduced; ${n(S.rt.open)} are not. Departures of the print from the rules are recorded and are not counted as differences: a hiatus is kept in ${n(S.rt.hiatus)} places.</p>
<p><b>Tables for the printed form.</b> The table of each word was then generated for the printed form. Of the ${n(S.rt.tabled)} words that have a table, ${n(S.rt.own)} are confirmed from the print: the form that the table gives for the word's case and number, or person and number, reproduces the printed letters. For ${n(S.rt.doubt)} it does not.</p>
<p><b>Review of the unconfirmed words.</b> The words left unconfirmed by the first check were reviewed by kind. ${n(S2.H || 0)} were found correct: chiefly forms that the epic uses and Pāṇini's grammar does not generate (a past tense without its augment, a gerund in -tvā after a prefix, a middle ending on an active verb; see Oberlies), and forms that PW quotes. ${n(S2.relabel || 0)} had a wrong tag in the DCS, which was corrected. ${n(S2.lemrev || 0)} dictionary forms that MW spells differently or lists inside another entry were matched to it by hand. The word panel gives the evidence for each.</p>
<p><b>Words shown in grey.</b> A word is grey when no second source confirms its analysis: ${n(S.grey)} words (${(100 * S.grey / S.words).toFixed(2)}%). ${n(S.rt.greyed)} of these passed the first check and failed the second. The word panel states the reason in each case. A word that fails the second check stays black where MW lists the printed form or the review above supports it.</p>
<p><b>Unanalysed letters.</b> ${n(S.gaps)} places in ${n(S.gap_lines)} lines have no analysis, because the DCS lacks the word. They are grey and have no word panel.</p>
<table><tr><th>Book</th><th>words</th><th>analyses by the project</th><th>not confirmed (grey)</th><th>lines missing from the scan</th></tr>${wrows}</table>

<h3>2.3 Meanings</h3>
<p>Every dictionary form is linked to its entry in MW, which the word panel shows in full. The short meaning beside a word is taken from the first of the following that applies, and each meaning is labelled with its origin.</p>
<ol>
<li><b>Epic sense.</b> For the ${n(S.glosses)} most frequent dictionary forms (${S.gloss_share}% of the running text) a meaning was chosen for the word's use in the epic, from the senses of MW and with the senses that MW and PW cite from the Rāmāyaṇa as evidence. The wording is mostly that of MW; names, pronouns, particles and words used at the end of compounds are glossed directly. The choice was made by Claude (see 2.5) in December 2026 and has not been checked by a scholar.</li>
<li><b>MW, fitting sense.</b> The sense in the word's entry that fits its gender and part of speech, passing over senses marked as Vedic only or as found only in the native lexicons; for the principal names, the sense that mentions the Rāmāyaṇa.</li>
<li><b>MW, first sense</b>, where nothing narrows the choice.</li>
<li><b>DCS word list.</b> Where MW has no entry for the form, as with many names and compounds, the meaning given in the word list of the DCS.</li>
<li><b>None.</b> A few hundred rare compounds are in neither. They are marked “none”, and their panels show the MW entries of their probable parts.</li>
</ol>
<p>Steps 2 to 5 are automatic.</p>
<p><b>Senses cited from the Rāmāyaṇa.</b> Under each word the panel lists the senses that MW cites from the Rāmāyaṇa and the senses of PW (in German) that cite it, each with its number of citations. MW cites the Rāmāyaṇa for some sense of the words that make up ${S.senses.mw_tok}% of the running text, PW for ${S.senses.pwg_tok}%. Both dictionaries cite nineteenth-century editions and not the Critical Edition; a citation therefore shows that a sense occurs in the epic, not at which verse of this text. PW treats a prefixed verb within the entry of its root; those sections are used, except for the causatives of prefixed verbs.</p>

<h3>2.4 Declension and conjugation tables</h3>
<p>Tables are generated by vidyut. Known slips of the generator are corrected before display: the neuter accusative plural; the stems <i>ahan</i>, <i>āśis</i>, <i>rāj</i> and <i>duh</i>; the nominative singular of feminines in -ī and -ā and of <i>strī</i>; the strong forms of stems in -mat, -vat and -īyas and of present participles. The form of the verse is marked in its table; where the table does not contain it, the word is grey (2.2).</p>

<h3>2.5 Responsibility</h3>
<p>Stephen Siemens directs the project and makes its editorial decisions. The page readings, comparisons, word analyses and choices of meaning described here were made by Claude, an AI model of Anthropic, working under his direction. They have not been checked by a scholar. Every decision is recorded with its basis in the change lists (3.2), so that it can be verified against the printed edition.</p>

<h2>3. Results</h2>
<h3>3.1 The reading text and the analyses</h3>
<p>The reading text of all seven books, with the analysis, meaning and table of every word, is this site. Each verse has a fixed address of the form <code>#book.sarga.verse</code>, for example <code>#1.49.3</code>. “Show parsing” lists the words of each verse with their analyses; “Split sandhi” shows the separated words under each line; “Vocabulary lists” produces printable lists for a passage or of the most frequent words.</p>
<h3>3.2 Change lists</h3>
<p>One table for each book (tab-separated): every line that differs from GRETIL, with both readings and the basis; every correction of the printed page in the reading text; and every analysis by the project, with the analysis of the DCS beside it.</p>
<div class="dl">${bk.map(x => `<button class="btn quiet dlchg" data-b="${x.b}">${ROMAN[x.b]}. ${BK[x.b].name}</button>`).join('')}</div>
<p class="note dlmsg"></p>
<h3>3.3 Data files</h3>
<p>The data files of each release are kept in a public Git repository, <a href="https://github.com/stephensiemens/ramayana">github.com/stephensiemens/ramayana</a> (folder <code>site</code>): for each book the text and the word analyses, the tables and dictionary entries, the change list and the cited senses; an index of the dictionary forms; and the whole text for searching. Each file consists of one descriptive line followed by JSON. The corpus tables, the word database and the programs that build these files are kept in the project archive and are not yet published.</p>
<h3>3.4 Licence and typeface</h3>
<p>The data of the DCS are used under CC BY 4.0. No licence has yet been declared for the corrections and analyses made by this project. Devanāgarī is set in Tiro Devanagari Sanskrit (Tiro Typeworks; SIL Open Font License).</p>

<h2>4. Revision history</h2>
<ul class="refs">
<li>9 December 2026. Published: reading text of all seven books; word analyses for Books I and II.</li>
<li>13 December 2026. The word analyses of all seven books tested against a second source; unconfirmed words shown in grey.</li>
<li>14–15 December 2026. Disagreements of the witnesses in Books III–VII read on the page. Senses cited from the Rāmāyaṇa in MW and PW added. Search of the whole text.</li>
<li>15–17 December 2026. Disagreements of the witnesses in Book I read on the page; 1.36.15c corrected. The origin of each meaning recorded and shown. Database rebuilt.</li>
<li>18 December 2026. Second check introduced: separated forms joined by sandhi and compared with the printed line.</li>
<li>24 December 2026. Tables generated for the printed form; <i>kaccit</i> refiled as a particle; words failing the second check returned to grey.</li>
</ul>

<h2>5. Open work</h2>
<ul>
<li>The lines without a usable page line have not been read by eye. They are to be checked against a printed copy of the edition.</li>
<li>The words shown in grey await review with the grammars of epic Sanskrit (Oberlies; L. A. van Daalen, <i>Vālmīki's Sanskrit</i>, Leiden: Brill, 1980). The meanings of steps 1 to 4 (2.3) await review by a scholar.</li>
<li>The critical apparatus and the starred passages of the edition are not included.</li>
</ul>`;
}
function showAbout() {
  $('.home').hidden = true; $('.bookview').hidden = true; $('.search').hidden = true;
  $('.credits').hidden = true;
  const a = $('.about'); a.hidden = false;
  if (!a.innerHTML) a.innerHTML = aboutHTML();
  document.title = 'Documentation – ' + TITLE_HOME;
  window.scrollTo(0, Math.max(0, ROOT.getBoundingClientRect().top + window.scrollY - 40));
  started = true;
}
async function downloadChanges(b) {
  const msg = $('.dlmsg'); msg.textContent = 'Preparing…';
  try {
    const [B, C] = await Promise.all([loadBook(b), loadChanges(b)]);
    if (!C) throw new Error('the change list could not load');
    const q = s => String(s == null ? '' : s).replace(/[\t\n\r]+/g, ' ');
    const out = [['line', 'level', 'original', 'this site', 'basis', 'note', 'evidence in the project archive', 'date'].join('\t')];
    const BN = { P: 'read on the printed page', L: 'corrected after a second look at the page', D: 'DCS taken; no page line in our scan', W: 'OCR of the page and DCS agree against GRETIL', A: 'missing from GRETIL; added from the page', O: 'numbering from the page' };
    C.raw.text.forEach(t => out.push([B.lines[t[0]][0], 'text vs ' + C.raw.gretil, t[1], t[2], BN[t[3]] || t[3], t[4], t[5], t[6]].map(q).join('\t')));
    C.raw.reading.forEach(t => out.push([B.lines[t[0]][0], 'reading text vs the printed page', t[1], t[2], t[3], '', '', ''].map(q).join('\t')));
    Object.keys(C.dcs).map(Number).sort((a, c) => a - c).forEach(li => {
      const dcs = C.dcs[li].map(([s, ws]) => s + ' = ' + ws.map(([f, l, u, ft]) => `${l} (${u}${ft ? ', ' + ft : ''})`).join(' + ')).join(' | ');
      const ours = B._wordsByLine[li].filter(wi => B.words[wi][9] === 1).map(wi => { const w = B.words[wi]; return `${w[3]} = ${B.lemmas[w[4]][0]} (${gramShort(w, B)})`; }).join(' | ');
      out.push([B.lines[li][0], 'word analysis vs DCS', dcs, ours, 'our analysis, checked against vidyut and Monier-Williams', '', '', ''].map(q).join('\t'));
    });
    const blob = new Blob(['﻿' + out.join('\n') + '\n'], { type: 'text/tab-separated-values;charset=utf-8' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `ramayana-ce-book${b}-changes.tsv`;
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
    msg.textContent = `Book ${ROMAN[b]}: ${out.length - 1} rows.`;
  } catch (err) { msg.textContent = 'Could not prepare the list (' + err.message + ').'; }
}
