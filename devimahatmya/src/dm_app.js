/* Devī Māhātmya, stephensiemens.com/devimahatmya. v1 (25 Dec 2026): the start page only; the reading text is in preparation.
   Made on the model of the Rāmāyaṇa page (stephensiemens.com/ramayana): the same root element (#rce), the same styles for the start page,
   the same loader. The next version replaces this file; nothing else on the WordPress page needs to change but the file name in the loader. */
(function () {
'use strict';
const ROOT = document.getElementById('rce');
if (!ROOT) return;
const font = document.createElement('link');
font.rel = 'stylesheet';
font.href = 'https://fonts.googleapis.com/css2?family=Tiro+Devanagari+Sanskrit:ital@0;1&family=Manrope:wght@300;400;500;600&display=swap';
document.head.appendChild(font);
const css = `
#rce { --ink:#141414; --text:#3a3a3a; --soft:#6b6b6b; --faint:#a2a2a2; --green:#26725e; --green-ink:#1d5a4a; --rule:#eaeaea; --paper:#fff;
  --sans: var(--wp--preset--font-family--manrope, "Manrope"), "Helvetica Neue", Arial, sans-serif;
  --skt: "Tiro Devanagari Sanskrit", "Noto Serif Devanagari", Georgia, serif;
  font: 17px/1.6 var(--sans); color: var(--text); background: var(--paper); text-align: left; }
#rce * { box-sizing: border-box; letter-spacing: normal; }
h1.wp-block-post-title { display: none !important; }
#rce a { color: var(--green); text-decoration: none; }
#rce a:hover { text-decoration: underline; text-underline-offset: 3px; text-decoration-thickness: 1px; }
#rce p { margin: 0; }
#rce .home { max-width: 680px; margin: 0 auto; padding: 0 24px 64px; }
#rce .hero { text-align: center; padding: 44px 0 0; }
#rce .hero h1 { font: 400 76px/1.15 var(--sans); color: var(--ink); margin: 0; letter-spacing: 0; }
#rce .hero .sub { font-size: 22px; font-weight: 300; color: #555; margin: 8px 0 0; }
#rce .hero hr { width: 330px; max-width: 60%; height: 0; border: 0; border-top: 1px solid var(--rule); margin: 30px auto 26px; background: none; }
#rce .hero .lede { max-width: 31em; margin: 0 auto; font-size: 16.5px; line-height: 1.6; color: var(--text); }
#rce .hero .lede + .lede { margin-top: 12px; }
#rce .hero .also { margin-top: 30px; font-size: 15px; color: var(--soft); }
@media (max-width: 640px) { #rce .hero h1 { font-size: 46px; } #rce .hero .sub { font-size: 19px; } }
`;
const style = document.createElement('style'); style.textContent = css; document.head.appendChild(style);
document.title = document.title.replace(/\s*[-–|]\s*$/, '');
ROOT.innerHTML = `
<main class="home">
  <header class="hero">
    <h1 lang="sa">देवीमाहात्म्यम्</h1>
    <p class="sub">Devī Māhātmya</p>
    <hr>
    <p class="lede">The Devī Māhātmya is the thirteen chapters of the Mārkaṇḍeya Purāṇa in praise of the Goddess.</p>
    <p class="lede">A reading text, collated from printed editions, is in preparation.</p>
    <p class="also">See also: <a href="/ramayana/">Vālmīki Rāmāyaṇa</a></p>
  </header>
</main>`;
})();
