/* Rāmāyaṇa CE study, stephensiemens.com/ramayana. All seven books, with clickable words and glossaries. Built from the PT3 corpus and word database, 14 Dec 2026 (v17: a simpler start: parsing starts off and is called Show parsing; Vocabulary lists; shorter hints. v15: Books III-VII checked on the page; grey words given a second look; search, frequency lists, counts in every book, each switchable in CONFIG.features). */
(function () {
'use strict';
const BASE = window.RCE_BASE || './';
const ROOT = document.getElementById('rce');
if (!ROOT) return;
// book, IAST name, Devanāgarī name, sargas, verses, vocabulary tools
const BOOKS = [
  [1, 'Bālakāṇḍa', 'बालकाण्ड', 76, 1941, true],
  [2, 'Ayodhyākāṇḍa', 'अयोध्याकाण्ड', 111, 3160, true],
  [3, 'Araṇyakāṇḍa', 'अरण्यकाण्ड', 71, 2060, true],
  [4, 'Kiṣkindhākāṇḍa', 'किष्किन्धाकाण्ड', 66, 1985, true],
  [5, 'Sundarakāṇḍa', 'सुन्दरकाण्ड', 66, 2487, true],
  [6, 'Yuddhakāṇḍa', 'युद्धकाण्ड', 116, 4435, true],
  [7, 'Uttarakāṇḍa', 'उत्तरकाण्ड', 100, 2688, true]];
const BK = {}; BOOKS.forEach(b => BK[b[0]] = { n: b[0], name: b[1], dev: b[2], sargas: b[3], verses: b[4], words: b[5] });
const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];
// ---------- this text, and the site's optional features ----------
// Everything that names this text is in BOOKS above, the CONFIG below and the page text further down. A page can switch a feature off,
// or change a setting, before the app loads:  window.RCE_CONFIG = { features: { search: false } }
const CONFIG = Object.assign({
  short: 'Rāmāyaṇa',                 // the text's name in running prose
  part: 'book', parts: 'books',      // what its major divisions are called
  features: {}
}, window.RCE_CONFIG || {});
const FEAT = Object.assign({
  wordByWord: true,   // the "Word by word" toggle under each verse
  glossary: true,     // printable glossaries for a passage
  frequency: true,    // printable lists of the most frequent words, of a book or of the whole text
  concordance: true,  // in a word's panel, how often it occurs in every book, with links
  search: true        // searching the whole text for a word or phrase
}, CONFIG.features || {});
const VER = /*VERSIONS*/{ words: 5, changes: 3, senses: 3, index: 1, alltext: 1 };
const FILE = {
  words: b => `rce-book${b}-v${VER.words}.txt?v=${VER.words}`,
  dict: b => `rce-book${b}-dict-v${VER.dict || VER.words}.txt?v=${VER.dict || VER.words}`,   // its own number: the tables change less often than the words
  text: b => `rce-text${b}-v1.txt?v=1`,
  changes: b => `rce-book${b}-changes-v${VER.changes}.txt?v=${VER.changes}`,
  senses: b => `rce-book${b}-senses-v${VER.senses}.txt?v=${VER.senses}`,
  index: () => `rce-index-v${VER.index}.txt?v=${VER.index}`,          // every dictionary form: how often in each book, and where first
  alltext: () => `rce-alltext-v${VER.alltext}.txt?v=${VER.alltext}` }; // the reading text of all books, for searching
const fmt = n => n.toLocaleString('en-US');
const TOTAL = BOOKS.reduce((s, b) => s + b[4], 0);

// ---------- styles (scoped to #rce) ----------
const font = document.createElement('link');
font.rel = 'stylesheet';
font.href = 'https://fonts.googleapis.com/css2?family=Tiro+Devanagari+Sanskrit:ital@0;1&family=Manrope:wght@300;400;500;600&display=swap';
document.head.appendChild(font);
const css = `
#rce { --ink:#141414; --text:#3a3a3a; --soft:#6b6b6b; --faint:#a2a2a2; --unc:#8e8e8e; --green:#26725e; --green-ink:#1d5a4a; --green-soft:#e3ece8;
  --field:#f5f1e8; --wash:#faf8f3; --rule:#eaeaea; --paper:#fff;
  --sans: var(--wp--preset--font-family--manrope, "Manrope"), "Helvetica Neue", Arial, sans-serif;
  --skt: "Tiro Devanagari Sanskrit", "Noto Serif Devanagari", Georgia, serif;
  font: 17px/1.6 var(--sans); color: var(--text); background: var(--paper); text-align: left; }
#rce * { box-sizing: border-box; letter-spacing: normal; }
#rce [hidden] { display: none !important; }
h1.wp-block-post-title { display: none !important; }
#rce a { color: var(--green); text-decoration: none; }
#rce p { margin: 0; }
#rce button, #rce select, #rce input { font: 15px/1.4 var(--sans); color: var(--ink); margin: 0; text-transform: none; box-shadow: none; letter-spacing: normal; }
#rce select, #rce input[type=number] { background: var(--field); border: 0; border-radius: 8px; padding: 7px 10px; min-height: 38px; }
#rce select { padding-right: 28px; }
#rce input[type=number] { width: 5.2em; }
#rce input[type=radio], #rce input[type=checkbox] { width: auto; min-height: 0; padding: 0; margin: 0 6px 0 0; vertical-align: -2px; accent-color: var(--green); }
#rce .btn { background: var(--green); color: #fff; border: 0; border-radius: 8px; padding: 10px 20px; font-size: 16px; font-weight: 500; cursor: pointer; }
#rce .btn:hover { background: var(--green-ink); }
#rce .btn.quiet { background: var(--field); color: var(--ink); font-weight: 400; }
#rce .btn.quiet:hover { background: #ece6d8; }
#rce :focus-visible { outline: 2px solid var(--green); outline-offset: 2px; }

/* home */
#rce .home { max-width: 680px; margin: 0 auto; padding: 0 24px 20px; }
#rce .hero { text-align: center; padding: 44px 0 0; }
#rce .hero h1 { font: 400 76px/1.15 var(--sans); color: var(--ink); margin: 0; letter-spacing: 0; }
#rce .hero .sub { font-size: 22px; font-weight: 300; color: #555; margin: 8px 0 0; }
#rce .hero hr { width: 330px; max-width: 60%; height: 0; border: 0; border-top: 1px solid var(--rule); margin: 30px auto 26px; background: none; }
#rce .hero .lede { max-width: 31em; margin: 0 auto; font-size: 16.5px; line-height: 1.6; color: var(--text); }
#rce .hero .lede + .lede { margin-top: 12px; }
#rce .sec.books { border-top: 0; padding-top: 0; margin-top: 36px; }
#rce .resume { margin: 18px 0 0; font-size: 15px; }
#rce .resume a { text-decoration: underline; text-underline-offset: 3px; text-decoration-thickness: 1px; }
#rce .sec { border-top: 1px solid var(--rule); margin-top: 38px; padding-top: 28px; }
#rce .sec h2 { font: 500 20px/1.3 var(--sans); color: var(--green); margin: 0 0 16px; letter-spacing: 0; }
#rce .kandas { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--rule); }
#rce .kandas li { margin: 0; padding: 0; }
#rce a.kanda { display: grid; grid-template-columns: 2.6rem minmax(0, 1fr) auto; align-items: center; gap: 0 14px; padding: 14px 12px 15px 8px;
  border-bottom: 1px solid var(--rule); color: inherit; text-decoration: none; transition: background-color .15s; }
#rce a.kanda:hover { background: var(--wash); }
#rce .kn { font-size: 14px; color: var(--faint); text-align: right; font-variant-numeric: lining-nums; align-self: start; padding-top: 15px; }
#rce .kdev { display: block; font: 400 30px/1.4 var(--skt); color: var(--ink); }
#rce .kmeta { display: block; font-size: 14.5px; line-height: 1.4; color: var(--soft); }
#rce .kiast { color: var(--text); }
#rce .kst { font-size: 13px; line-height: 1; padding: 7px 12px; border-radius: 999px; background: var(--green-soft); color: var(--green-ink); white-space: nowrap; }
#rce a.kanda:hover .kst { background: var(--green); color: #fff; }
#rce .textonly .kdev { color: #a8a8a8; }
#rce .textonly .kiast { color: var(--soft); }
#rce .textonly .kmeta { color: var(--faint); }
#rce .textonly .kst, #rce a.kanda.textonly:hover .kst { background: transparent; color: #8a8a8a; box-shadow: inset 0 0 0 1px #dcdcdc; }
#rce .sec .note { font-size: 13.5px; line-height: 1.55; color: var(--soft); margin: 14px 0 0; }
#rce .item { margin: 0 0 16px; }
#rce .item h3 { font: 500 16.5px/1.4 var(--sans); color: var(--ink); margin: 0 0 3px; letter-spacing: 0; }
#rce .item p { font-size: 15px; line-height: 1.6; color: var(--soft); }

/* book */
#rce .bar { position: sticky; top: var(--wp-admin--admin-bar--height, 0px); z-index: 20; background: rgba(255,255,255,.97); border-bottom: 1px solid var(--rule);
  padding: 10px max(24px, calc((100% - 1240px) / 2)); display: flex; flex-wrap: wrap; gap: 8px 12px; align-items: center; }
#rce .bar .back { font-size: 15px; padding: 6px 2px; margin-right: 4px; white-space: nowrap; }
#rce .bar .back:hover { text-decoration: underline; text-underline-offset: 3px; }
#rce .bar .grow { flex: 1 1 0; }
#rce .sgrp { display: inline-flex; align-items: center; gap: 2px; }
#rce .nav { background: transparent; border: 0; border-radius: 8px; width: 30px; height: 38px; font-size: 20px; line-height: 1; color: var(--green); cursor: pointer; padding: 0; }
#rce .nav:hover { background: var(--field); }
#rce .nav:disabled { color: #cfcfcf; cursor: default; background: transparent; }
#rce .find { margin: 0; }
#rce .find .q, #rce .goto .gq { background: var(--field); border: 0; border-radius: 8px; padding: 7px 12px; min-height: 38px; width: 11.5em; }
#rce .find .q::placeholder, #rce .goto .gq::placeholder { color: #8d8a82; }
#rce .tabs { display: flex; gap: 4px; background: var(--field); border-radius: 10px; padding: 3px; }
#rce .tabs button { background: transparent; border: 0; border-radius: 8px; padding: 5px 13px; cursor: pointer; color: var(--soft); min-width: 38px; }
#rce .tabs button[aria-pressed="true"] { background: #fff; color: var(--green); box-shadow: 0 1px 2px rgba(0,0,0,.08); }
#rce .tgl { background: var(--field); border: 0; border-radius: 8px; padding: 8px 14px; min-height: 38px; cursor: pointer; color: var(--ink); }
#rce .tgl:hover { background: #ece6d8; }
#rce .tgl[aria-pressed="true"] { background: var(--green); color: #fff; }
#rce .qmsg { margin: 0; padding: 10px max(24px, calc((100% - 1240px) / 2)); font-size: 14px; color: var(--soft); background: var(--wash); border-bottom: 1px solid var(--rule); }
#rce .goto { display: flex; gap: 8px; justify-content: center; margin: 24px 0 0; }
#rce .goto .gq { width: 15em; font-size: 16px; min-height: 42px; }
#rce .goto .btn { padding: 8px 20px; }
#rce .goto .bad { box-shadow: inset 0 0 0 2px #c9a227; }
/* reading */
#rce .main { display: grid; grid-template-columns: minmax(0, 1fr) 460px; max-width: 1288px; margin: 0 auto; }
#rce .main.solo { grid-template-columns: minmax(0, 1fr); }
#rce .main.solo .panel { display: none !important; }
#rce .text { container-type: inline-size; padding: 22px 40px 90px 24px; max-width: none; scroll-margin-top: calc(var(--wp-admin--admin-bar--height, 0px) + 62px); }
#rce .main.solo .text { margin: 0 auto; width: 100%; max-width: 50rem; }
#rce .head { margin: 6px 0 24px; display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; }
#rce .head h2 { font: 500 21px/1.3 var(--sans); color: var(--ink); margin: 0; letter-spacing: 0; }
#rce .head span { font-size: 13.5px; color: var(--soft); }
#rce .notice { font-size: 14px; line-height: 1.55; color: var(--soft); background: var(--wash); border-radius: 8px; padding: 10px 14px; margin: -8px 0 24px; }
#rce .notice .mark { background: #efe9db; border-radius: 3px; padding: 1px 6px; color: var(--text); }
#rce .verse { display: grid; grid-template-columns: 3.6em minmax(0, 1fr); gap: 0 14px; margin: 0 0 18px; scroll-margin-top: 130px; }
#rce .vn { color: var(--soft); font-size: 12px; padding-top: 9px; text-align: right; font-variant-numeric: tabular-nums; }
#rce button.vn { background: none; border: 0; font-size: 12px; color: var(--soft); cursor: pointer; align-self: start; padding: 9px 0 4px; border-radius: 4px; }
#rce button.vn:hover, #rce button.vn[aria-expanded="true"] { color: var(--green); }
#rce .vw { margin: 6px 0 10px; padding: 8px 0 8px 12px; border-left: 2px solid var(--green-soft); }
#rce .vwr { display: grid; grid-template-columns: 9em 7.5em 6.5em minmax(0, 1fr); gap: 0 12px; font-size: 14px; line-height: 1.45; padding: 2px 6px 2px 0; cursor: pointer; border-radius: 4px; }
#rce .vwr:hover { background: var(--wash); }
#rce .vwr .f, #rce .vwr .l { font-family: var(--skt); font-size: 16px; color: var(--ink); }
#rce .vwr .l { color: var(--green-ink); }
#rce .vwr .g { color: var(--soft); font-size: 13px; padding-top: 2px; }
#rce .vwr.cp .f { padding-left: .9em; }
#rce .iast .vwr .f, #rce .iast .vwr .l { font-size: 14.5px; }
#rce .w.hl { box-shadow: inset 0 -2px 0 var(--green); }
#rce .lnk { background: none; border: 0; padding: 0; color: var(--green); cursor: pointer; font: inherit; text-decoration: underline; text-underline-offset: 3px; text-decoration-thickness: 1px; }
#rce .res { display: block; width: 100%; text-align: left; background: none; border: 0; border-top: 1px solid var(--rule); padding: 9px 2px; cursor: pointer; font-size: 14.5px; line-height: 1.45; color: var(--text); }
#rce .res:hover { background: var(--wash); }
#rce .res b { font: 400 18px/1.3 var(--skt); color: var(--ink); margin-right: 6px; }
#rce .res i { font-style: normal; color: var(--soft); font-size: 13px; float: right; margin-left: 8px; }
#rce .occs { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 2px 14px; margin-top: 6px; }
#rce a.occ { display: flex; gap: 8px; align-items: baseline; padding: 2px 4px; border-radius: 4px; color: var(--ink); }
#rce a.occ:hover { background: var(--wash); }
#rce a.occ span { font-size: 12.5px; color: var(--green); min-width: 3.6em; font-variant-numeric: tabular-nums; }
#rce a.occ em { font: 400 16px/1.4 var(--skt); font-style: normal; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
#rce .ln { font-family: var(--skt); font-size: 24px; line-height: 1.7; color: var(--ink); padding-left: 1.1em; text-indent: -1.1em; }
#rce .ln.f1, #rce .ln.f2 { background: #f6f2e8; border-radius: 4px; margin-left: -8px; padding-left: calc(1.1em + 8px); padding-right: 8px; width: fit-content; max-width: calc(100% + 8px); }
#rce .verse.hit .ln { background: #eef4f1; border-radius: 4px; margin-left: -8px; padding-left: calc(1.1em + 8px); }
#rce .iast .ln { font-size: 20px; }
#rce .w { cursor: pointer; border-radius: 4px; padding: 0 1px; transition: background-color .12s; }
#rce .w:hover { background: var(--field); }
#rce .w.sel { background: var(--green-soft); color: #1f4a3e; }
#rce .w.ours { text-decoration: underline dotted #9bb9b0; text-underline-offset: 7px; }
#rce .w.unc { color: var(--unc); }
#rce .uncx { color: var(--unc); }
#rce .gap { color: var(--unc); }
#rce .w.unc.sel { color: #5d5d5d; }
#rce .vwr.unc .f, #rce .vwr.unc .l, #rce .vwr.unc .g, #rce .vwr.unc .m { color: var(--unc); }
#rce .note.unc { color: #555; background: #f1f1f1; border-radius: 6px; padding: 6px 9px; margin-top: 6px; }
#rce .pv-q { color: #8c8c8c; font-size: 85%; }
#rce .note.warn { color: #8a6a00; background: #fbf6e6; border-radius: 6px; padding: 6px 9px; margin-top: 6px; }
#rce .snav { display: flex; justify-content: space-between; gap: 12px; border-top: 1px solid var(--rule); margin: 34px 0 0; padding: 22px 0 0 calc(3.6em + 14px); }
#rce .snav .btn { font-size: 15px; padding: 9px 16px; }
#rce .snav .next { margin-left: auto; }
#rce .panel { border-left: 1px solid var(--rule); padding: 22px 24px 60px; position: sticky; top: calc(var(--wp-admin--admin-bar--height, 0px) + 60px);
  align-self: start; max-height: calc(100vh - 76px); overflow: auto; font-size: 15.5px; }
#rce .close { display: none; }
#rce .panel h2 { font: 400 26px/1.3 var(--skt); color: var(--ink); margin: 0; }
#rce .panel h3 { font: 500 15px/1.3 var(--sans); color: var(--green); margin: 18px 0 6px; }
#rce .entry { border-top: 1px solid var(--rule); padding-top: 12px; margin-top: 14px; }
#rce .form { font-family: var(--skt); font-size: 21px; color: var(--ink); }
#rce .gram { margin: 3px 0; }
#rce .skt, #rce .note { color: var(--soft); }
#rce .note { font-size: 13.5px; }
#rce .cpdhead { font-size: 13px; color: var(--green); }
#rce .cpdparts { font-family: var(--skt); font-size: 23px; color: var(--ink); margin: 2px 0 6px; }
#rce .part { margin: 12px 0 0; padding: 8px 0 0 14px; border-left: 2px solid var(--green-soft); }
#rce .partno { font-size: 12.5px; color: var(--soft); }
#rce details.mw { font-size: 14px; line-height: 1.55; margin: 6px 0; color: var(--text); }
#rce details.mw summary { cursor: pointer; }
#rce details.mw summary u { text-decoration: none; color: var(--green); }
#rce table.par { border-collapse: collapse; font-size: 14px; margin: 4px 0 0; width: auto; border: 0; }
#rce table.par td, #rce table.par th { border: 1px solid var(--rule); padding: 3px 8px; text-align: left; font-weight: 400; background: none; }
#rce table.par td { font-family: var(--skt); font-size: 15.5px; color: var(--ink); }
#rce table.par th { color: var(--soft); font-size: 12.5px; }
#rce table.par td.hit { background: var(--green-soft); color: #1f4a3e; }
#rce .hint { color: var(--soft); font-size: 15px; }
#rce .chg { background: none; border: 0; padding: 0 2px 0 4px; margin: 0; font: 600 15px/1 var(--sans); vertical-align: 0.45em; white-space: nowrap; min-height: 0; height: auto; color: var(--green); cursor: pointer; opacity: .7; text-indent: 0; }
#rce .chg:hover, #rce .chg.sel { opacity: 1; }
#rce .cmp { margin: 10px 0 4px; font-size: 15px; line-height: 1.5; color: var(--ink); }
#rce .cmp .lab { display: block; font-size: 12.5px; color: var(--soft); }
#rce .cmp mark { background: #f7e7b4; color: inherit; padding: 0 1px; border-radius: 2px; }
#rce .basis { margin: 8px 0 0; font-size: 14px; line-height: 1.55; color: var(--text); background: var(--wash); border-radius: 6px; padding: 7px 10px; }
#rce .dcsorig { margin: 4px 0 0 0; font-size: 13.5px; color: var(--soft); }
#rce .dcsorig i { color: var(--text); }
#rce details.rsn, #rce details.pwg { font-size: 14px; line-height: 1.55; margin: 6px 0; color: var(--text); }
#rce details.rsn summary, #rce details.pwg summary { cursor: pointer; color: var(--green); }
#rce details.rsn ul, #rce details.pwg ul { margin: 4px 0 6px 1.1em; padding: 0; }
#rce details.rsn li, #rce details.pwg li { margin: 0 0 3px; }
#rce .about { max-width: 46rem; margin: 0 auto; padding: 22px 24px 40px; font-size: 16px; line-height: 1.65; color: var(--text); }
#rce .about .back { font-size: 15px; }
#rce .about h1 { font: 400 34px/1.25 var(--sans); color: var(--ink); margin: 18px 0 6px; letter-spacing: 0; }
#rce .about h2 { font: 500 19px/1.3 var(--sans); color: var(--green); margin: 32px 0 8px; letter-spacing: 0; }
#rce .about h3 { font: 500 16px/1.35 var(--sans); color: var(--ink); margin: 22px 0 6px; letter-spacing: 0; }
#rce .about ol { margin: 0 0 12px 1.4em; padding: 0; }
#rce .about p { margin: 0 0 10px; }
#rce .about ul { margin: 0 0 12px 1.2em; padding: 0; }
#rce .about li { margin: 0 0 6px; }
#rce .about .sub { color: var(--soft); font-size: 14px; }
#rce .about table { border-collapse: collapse; font-size: 14px; margin: 6px 0 14px; width: 100%; border: 0; }
#rce .about td, #rce .about th { border: 0; border-bottom: 1px solid var(--rule); padding: 5px 8px; text-align: right; font-weight: 400; background: none; font-variant-numeric: tabular-nums; }
#rce .about th:first-child, #rce .about td:first-child { text-align: left; }
#rce .about th { color: var(--soft); font-size: 12.5px; vertical-align: bottom; }
#rce .about tr.tot td { font-weight: 600; }
#rce .about .refs li { font-size: 14.5px; line-height: 1.55; }
#rce .about .dl { display: flex; flex-wrap: wrap; gap: 8px; margin: 8px 0 4px; }
#rce .about .dl .btn { font-size: 14px; padding: 7px 12px; }
#rce .about code { font-size: 13px; background: var(--wash); padding: 1px 4px; border-radius: 3px; }
/* print vocabulary */
#rce .printui { max-width: 920px; margin: 0 auto; padding: 26px 24px 10px; display: none; }
#rce .printui section { border-top: 1px solid var(--rule); padding: 16px 0 18px; }
#rce .printui h3 { font: 500 17px/1.3 var(--sans); color: var(--green); margin: 0 0 12px; }
#rce .pintro { font-size: 15.5px; color: var(--text); margin: 0 0 18px; }
#rce .checks { display: grid; gap: 9px; font-size: 15.5px; color: var(--text); }
#rce .checks label { display: block; position: relative; padding-left: 28px; line-height: 1.5; cursor: pointer; }
#rce .checks input[type=checkbox] { position: absolute; left: 0; top: 3px; width: 17px; height: 17px; margin: 0; }
#rce .checks input[type=number] { width: 4.6em; min-height: 30px; padding: 2px 8px; margin: 0 4px; }
#rce .row { display: flex; flex-wrap: wrap; gap: 10px 26px; align-items: center; font-size: 15px; }
#rce .row span { display: inline-flex; align-items: center; gap: 8px; flex-wrap: wrap; }
#rce .out { max-width: 920px; margin: 0 auto; padding: 10px 24px 60px; display: none; }
#rce .modeT button { padding: 6px 14px; color: var(--ink); white-space: nowrap; }
#rce .modeT button[aria-pressed="true"] { background: var(--green); color: #fff; box-shadow: none; }
#rce .printui { padding-top: 22px; }
#rce .pcard { background: var(--wash); border: 1px solid var(--rule); border-radius: 14px; padding: 20px 24px 18px; }
#rce .kindT { display: inline-flex; background: #efe9dc; margin-bottom: 14px; }
#rce .kindT button { padding: 6px 14px; white-space: nowrap; }
#rce .pcard .pintro { margin: 0 0 14px; }
#rce .prow { display: grid; grid-template-columns: 6.2em minmax(0, 1fr); gap: 6px 14px; padding: 13px 0; border-top: 1px solid var(--rule); align-items: start; }
#rce .plab { font: 500 15.5px/1.5 var(--sans); color: var(--green); padding-top: 5px; }
#rce .prow .checks .plab { padding-top: 0; }
#rce .prow .checks { padding-top: 5px; }
#rce .pcard input[type=number], #rce .pcard select { background: #fff; border: 1px solid #e2ddd0; border-radius: 8px; min-height: 34px; padding: 3px 8px; }
#rce .pcard input[type=number] { width: 4.6em; }
#rce .pcard input:disabled { opacity: .45; }
#rce .thru { display: inline-flex; align-items: center; gap: 8px; cursor: pointer; flex-wrap: wrap; }
#rce .thru.off select { opacity: .5; }
#rce .pfoot { border-top: 1px solid var(--rule); padding-top: 16px; }
#rce .checks label.num input[type=checkbox] { top: 10px; }
#rce .pp { font-family: var(--skt); font-size: 16.5px; line-height: 1.5; color: var(--green-ink); margin: 0 0 10px; }
#rce .iast .pp { font-size: 15px; }
#rce .pp .w.unc { color: var(--unc); }
#rce .nomean { color: var(--faint); font-style: italic; }
@media (max-width: 560px) { #rce .prow { grid-template-columns: 1fr; } #rce .pcard { padding: 16px 14px 14px; } #rce .modeT button, #rce .kindT button { padding: 6px 10px; } }
#rce .pv-sarga { font: 500 19px/1.3 var(--sans); color: var(--green); margin: 22px 0 10px; break-after: avoid; }
#rce .pv-verse { margin: 0 0 12px; }
#rce .pv-text { font-family: var(--skt); font-size: 19px; line-height: 1.55; color: var(--ink); margin-bottom: 3px; break-after: avoid; }
#rce .pv-row { display: grid; grid-template-columns: 9.5em 8em minmax(0, 1fr); gap: 0 12px; font-size: 14px; line-height: 1.4; padding: 1px 0; break-inside: avoid; }
#rce .pv-row span:first-child, #rce .pv-lem .lem { font-family: var(--skt); font-size: 15.5px; color: var(--ink); }
#rce .pv-lem { font-size: 14px; line-height: 1.45; margin: 0 0 4px; padding-left: 1.2em; text-indent: -1.2em; break-inside: avoid; }
#rce .pv-mw { font-size: 12px; color: var(--soft); text-indent: 0; }
#rce .credits { max-width: 62rem; margin: 0 auto; text-align: center; font-size: 12.5px; line-height: 1.7; color: var(--faint); padding: 22px 24px 44px; }
#rce .credits p { margin: 0; }
#rce .credits a { color: var(--soft); text-decoration: underline; text-underline-offset: 3px; text-decoration-thickness: 1px; }
#rce .credits a:hover { color: var(--green); }
#rce .sec.edition { border-top: 0; margin-top: 46px; padding-top: 0; }
#rce .sec.edition h2 { margin-bottom: 10px; }
#rce .sec.edition p { font-size: 15.5px; line-height: 1.65; color: var(--soft); margin: 0 0 10px; }
#rce .sec.edition .deg { color: var(--green); font-weight: 600; }
#rce .sec.edition .more { margin-top: 14px; }
#rce .sec.edition .more a { text-decoration: underline; text-underline-offset: 3px; text-decoration-thickness: 1px; }
/* whole-text search, counts in every book, frequency lists */
#rce .search { max-width: 52rem; margin: 0 auto; padding: 22px 24px 40px; }
#rce .search .back { font-size: 15px; }
#rce .search h1 { font: 400 30px/1.25 var(--sans); color: var(--ink); margin: 16px 0 12px; letter-spacing: 0; }
#rce .sform { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; margin: 0 0 6px; }
#rce .sform .sq { background: var(--field); border: 0; border-radius: 8px; padding: 7px 12px; min-height: 42px; width: 22em; max-width: 100%; font-size: 16px; }
#rce .shelp { font-size: 14px; color: var(--soft); margin: 0 0 18px; }
#rce .sbook { font: 500 18px/1.3 var(--sans); color: var(--green); margin: 26px 0 8px; }
#rce .sbook .note { font-weight: 400; }
#rce .sline { display: grid; grid-template-columns: 5.6em minmax(0, 1fr); gap: 0 12px; padding: 3px 0; border-top: 1px solid var(--rule); align-items: baseline; }
#rce .sline a { font-size: 13px; font-variant-numeric: tabular-nums; }
#rce .sline .st { font-size: 15.5px; line-height: 1.5; color: var(--ink); }
#rce .sline .st.dev { font: 400 18px/1.55 var(--skt); }
#rce .sline mark, #rce .slem mark { background: #f7e7b4; color: inherit; padding: 0 1px; border-radius: 2px; }
#rce .slem { padding: 8px 0 10px; border-top: 1px solid var(--rule); font-size: 15px; }
#rce .slem b { font: 400 19px/1.3 var(--skt); color: var(--ink); margin-right: 6px; }
#rce .allb { display: flex; flex-wrap: wrap; gap: 4px 6px; margin: 6px 0 2px; font-size: 13.5px; }
#rce .allb a, #rce .allb span { padding: 2px 8px; border-radius: 6px; background: var(--wash); color: var(--green); font-variant-numeric: tabular-nums; }
#rce .allb span { color: var(--faint); }
#rce .allb a.cur { background: var(--green-soft); }
#rce .fq-row { display: grid; grid-template-columns: 3em 10em minmax(0, 1fr) 4em; gap: 0 12px; font-size: 14px; line-height: 1.45; padding: 1px 0; break-inside: avoid; }
#rce .fq-row .n, #rce .fq-row .c { text-align: right; color: var(--soft); font-variant-numeric: tabular-nums; }
#rce .fq-row .lem { font-family: var(--skt); font-size: 15.5px; color: var(--ink); }
#rce .chkd { color: var(--soft); }
@container (max-width: 640px) {
  #rce .vwr { grid-template-columns: auto auto minmax(0, 1fr); gap: 0 10px; padding: 4px 0; }
  #rce .vwr .m { grid-column: 1 / -1; }
}
@media (max-width: 1180px) and (min-width: 901px) {
  #rce .bar { gap: 8px 8px; }
  #rce .bar .book { max-width: 10.5em; }
  #rce .find .q { width: 8.5em; }
  #rce .tgl { padding: 8px 11px; }
}
@media (max-width: 900px) {
  #rce .hero h1 { font-size: 60px; }
  #rce .hero .sub { font-size: 19px; }
  #rce .main { grid-template-columns: 1fr; }
  #rce .text { padding: 16px 16px 70vh; }
  #rce .main.solo .text { padding-bottom: 60px; }
  #rce .bar { padding: 8px 12px; gap: 8px 12px; }
  #rce .panel { display: none; position: fixed; left: 0; right: 0; bottom: 0; top: auto; max-height: 60vh; border-left: 0; border-top: 1px solid var(--rule);
    border-radius: 16px 16px 0 0; background: #fff; z-index: 50; padding: 14px 18px 40px; box-shadow: 0 -8px 30px rgba(0,0,0,.12); }
  #rce .panel.open { display: block; }
  #rce .close { display: block; position: sticky; top: 0; float: right; }
  #rce .verse { grid-template-columns: 2.6em minmax(0, 1fr); gap: 0 10px; }
  #rce .snav { padding-left: 0; }
  #rce .ln { font-size: 20px; }
  #rce .iast .ln { font-size: 17.5px; }
}
@media (max-width: 560px) {
  #rce .home { padding: 0 16px 10px; }
  #rce .hero { padding-top: 30px; }
  #rce .hero h1 { font-size: 42px; }
  #rce .hero .sub { font-size: 17.5px; }
  #rce a.kanda { grid-template-columns: 1.9rem minmax(0, 1fr); padding: 12px 6px 13px 2px; gap: 0 10px; }
  #rce .kst { grid-column: 2; justify-self: start; margin-top: 7px; padding: 5px 10px; font-size: 12.5px; }
  #rce .kdev { font-size: 26px; }
  #rce .bar { position: static; padding: 8px 12px 10px; gap: 8px 8px; }
  #rce .bar .grow { display: none; }
  #rce .bar .book { flex: 1 1 150px; min-width: 0; }
  #rce .find { flex: 1 1 120px; }
  #rce .find .q { width: 100%; }
  #rce .tgl { padding: 8px 11px; }
  #rce .vwr { grid-template-columns: auto auto minmax(0, 1fr); gap: 0 10px; padding: 4px 0; }
  #rce .vwr .m { grid-column: 1 / -1; }
  #rce .goto .gq { width: 100%; flex: 1; }
}
@media print {
  body * { visibility: hidden !important; }
  #rce .out, #rce .out * { visibility: visible !important; }
  #rce .out { position: absolute; left: 0; top: 0; width: 100%; max-width: none; display: block !important; padding: 0; }
  #rce { font-size: 10.5pt; }
  #rce .pv-row, #rce .pv-lem { font-size: 9pt; }
  #rce .pv-row span:first-child, #rce .pv-lem .lem { font-size: 10.5pt; }
  #rce .pv-text { font-size: 12.5pt; }
  #rce .pv-sarga { color: #000; }
  #rce .pv-mw { font-size: 8pt; }
  #rce .fq-row { font-size: 9pt; }
  #rce .fq-row .lem { font-size: 10.5pt; }
}`;
const st0 = document.createElement('style'); st0.textContent = css; document.head.appendChild(st0);
const pg = document.createElement('style'); pg.textContent = '@page { size: 5.5in 8.5in; margin: 0.5in 0.45in 0.55in 0.55in; }'; document.head.appendChild(pg);

const kandaRow = k => `<li><a class="kanda ${k.words ? 'live' : 'textonly'}" href="#${k.n}">
  <span class="kn">${ROMAN[k.n]}</span>
  <span class="kt"><span class="kdev" lang="sa">${k.dev}</span><span class="kmeta"><span class="kiast">${k.name}</span>, ${k.sargas} sargas, ${fmt(k.verses)} verses</span></span>
  ${k.words ? '' : '<span class="kst">Text only</span>'}</a></li>`;

const HINT = '<p class="hint" style="font-size:16px;color:var(--ink)">Click any word to see its meaning and grammar.</p><p class="hint" style="margin-top:10px">Click a verse number for all of its words.</p><p class="hint" style="margin-top:10px"><span class="uncx">Grey</span> words are not yet confirmed. A <span style="color:var(--green)">°</span> after a line opens a note on its reading.</p>';
ROOT.innerHTML = `
<div class="home" hidden>
  <header class="hero">
    <h1 lang="sa">वाल्मीकि रामायण</h1>
    <p class="sub">Vālmīki Rāmāyaṇa, Critical Edition</p>
    <hr>
    <p class="lede">Read Vālmīki's Rāmāyaṇa in the Baroda Critical Edition. Click any word for its meaning and grammar, search the whole text, or print vocabulary lists for any passage.</p>
    <form class="goto" role="search"><input type="text" class="gq" placeholder="${FEAT.search ? 'A verse (2.34.5) or a word' : 'Go to a verse, e.g. 2.34.5'}" aria-label="${FEAT.search ? 'Go to a verse (book.sarga.verse), or search the text for a word' : 'Go to a verse: book, sarga, verse'}"><button class="btn" type="submit">Go</button></form>
    <p class="resume" hidden><a href="#"></a></p>
  </header>
  <section class="sec books" aria-label="The seven books">
    <ol class="kandas">${BOOKS.map(b => kandaRow(BK[b[0]])).join('')}</ol>
  </section>
  <section class="sec edition" aria-labelledby="rce-ed">
    <h2 id="rce-ed">About this edition</h2>
    <p>The text is the Critical Edition of the Rāmāyaṇa, published in Baroda between 1960 and 1975, checked against the printed volumes. A small <span class="deg">°</span> after a line marks a place where it differs from the usual online text or corrects a misprint. Click it to see why.</p>
    <p>Every word has its grammar and dictionary meanings a click away. Words in <span class="uncx">grey</span> are ones whose grammar hasn't been confirmed yet.</p>
    <p class="more"><a href="#about">Documentation ›</a></p>
  </section>
</div>
<div class="bookview" hidden>
  <div class="bar">
    <a class="back" href="#">‹ Books</a>
    <select class="book" aria-label="Book"></select>
    <div class="tabs modeT" role="group" aria-label="Read the text, or make vocabulary lists"><button data-view="read" title="Read the text">Read</button><button data-view="print" title="Printable vocabulary lists: the words of a passage, or the most frequent words">Vocabulary lists</button></div>
    <span class="sgrp"><button class="nav prevS" aria-label="Previous sarga">‹</button><select class="sarga" aria-label="Sarga"></select><button class="nav nextS" aria-label="Next sarga">›</button></span>
    <form class="find" role="search"><input type="search" class="q" placeholder="Verse or word" aria-label="Go to a verse, or look up a word"></form>
    <span class="grow"></span>
    <button class="tgl splitT" aria-pressed="false" title="Show the words of each line separately, with the sandhi undone">Split sandhi</button>
    <button class="tgl wordsT" aria-pressed="false" title="Show each word's dictionary form, grammar and meaning under its verse">Show parsing</button>
    <div class="tabs" role="group" aria-label="Script: Devanāgarī or roman letters"><button data-sc="dev" lang="sa" title="Show the text in Devanāgarī">अ</button><button data-sc="iast" title="Show the text in roman letters (IAST)">a</button></div>
  </div>
  <p class="qmsg" hidden></p>
  <div class="printui" aria-label="Vocabulary lists">
   <div class="pcard">
    <div class="tabs kindT" role="group" aria-label="Which list"><button data-kind="glo">Words of a passage</button><button data-kind="freq">Most frequent words</button></div>
    <div class="glo">
      <p class="pintro">Every word of a passage, in reading order. The list below changes as you choose.</p>
      <div class="prow"><span class="plab">Passage</span><div class="row">
        <span>Sarga <select class="pFrom" aria-label="Sarga"></select></span>
        <span>verses <input type="number" class="pFromV" min="1" value="1" aria-label="First verse"> to <input type="number" class="pToV" min="1" aria-label="Last verse"></span>
        <label class="thru off"><input type="checkbox" class="pMore"> and on to the end of sarga <select class="pTo" aria-label="Last sarga"></select></label>
      </div></div>
      <div class="prow"><span class="plab">Show</span><div class="checks">
        <label><input type="checkbox" class="cM" checked>Meaning</label>
        <label><input type="checkbox" class="cG" checked>Grammar (case, number, gender; person and tense)</label>
        <label><input type="checkbox" class="cMW">The full Monier-Williams entry</label>
        <label><input type="checkbox" class="pCpd" checked>Compounds split into their parts</label>
        <label><input type="checkbox" class="pVerse" checked>The verse above its words</label>
      </div></div>
      <div class="prow"><span class="plab">Skip</span><div class="checks">
        <label><input type="checkbox" class="cFirst" checked>Repeated words (list each word once)</label>
        <label class="num"><input type="checkbox" class="cSkip">The <input type="number" class="pSkip" min="25" value="300" step="25" aria-label="How many of the most frequent words to skip"> most frequent words of the ${CONFIG.part}</label>
        <label><input type="checkbox" class="pInd">Particles (ca, tu, hi, iti …)</label>
      </div></div>
    </div>
    <div class="freq">
      <p class="pintro">A list to learn from: the words that occur most often, most frequent first.</p>
      <div class="prow"><span class="plab">Words</span><div class="row">
        <span>The <input type="number" class="fN" min="50" max="3000" step="50" value="300" aria-label="How many words"> most frequent words of
        <select class="fScope" aria-label="Of which part of the text"><option value="book">this ${CONFIG.part}</option><option value="all">all ${BOOKS.length} ${CONFIG.parts}</option></select></span>
      </div></div>
      <div class="prow"><span class="plab">Skip</span><div class="checks">
        <label><input type="checkbox" class="fInd" checked>Particles (ca, tu, hi, iti …)</label>
      </div></div>
    </div>
    <div class="pfoot row">
      <button class="btn pPrint">Print</button>
      <span>Paper <select class="pPage" aria-label="Paper size"><option value="5.5in 8.5in">5.5 × 8.5 in</option><option value="letter">Letter</option><option value="A4">A4</option></select></span>
      <span class="hint pInfo"></span>
    </div>
   </div>
  </div>
  <div class="main">
    <div class="text" aria-live="polite"><p class="hint">Loading the text…</p></div>
    <aside class="panel" aria-label="Word"><button class="btn quiet close" aria-label="Close">Close</button><div class="pbody">${HINT}</div></aside>
  </div>
  <div class="out"></div>
</div>
<div class="about" hidden></div>
<div class="search" hidden></div>
<div class="credits" hidden>
  <p>Baroda Critical Edition · word analyses from the Digital Corpus of Sanskrit (CC BY 4.0) · meanings from Monier-Williams · <a href="#about">Documentation</a></p>
</div>`;
const $ = s => ROOT.querySelector(s);

const st = { book: 1, sarga: 1, script: 'dev', view: 'read', words: false, last: {} };
let HL = -1;
try { Object.assign(st, JSON.parse(localStorage.getItem('rce-state') || '{}')); } catch (e) {}
st.view = 'read';   // the page always opens on the text
st.words = false;   // parsing is a choice for the visit: every visit starts with the plain text
if (!st.last || typeof st.last !== 'object') st.last = {};
function save() { try { localStorage.setItem('rce-state', JSON.stringify(st)); } catch (e) {} }

