// dm_release_helpers.js -- the helpers Claude pastes into the built-in browser's script tool (browser_repl) to publish the
// Devi Mahatmya page (stephensiemens.com/devimahatmya, WordPress page 424). Made on the model of the Ramayana page's
// release_helpers.js (PT3/_work/tools/). They run in a tab opened on https://stephensiemens.com/robots.txt and use the WordPress
// session of that browser. Stephen signs in himself; Claude never types or sees a password.
//
// Order: git push the files to stephensiemens/ramayana (folder devimahatmya/site/), then up() for each file, pre() to test,
// sw() to switch the page. A script may run 45 s: upload large files in loops of about 20 s (up() can be run again safely).
//
//   var tab = await browser.tabs.create("https://stephensiemens.com/robots.txt");
//   var BASE = '/wp-content/uploads/2026/12/';   // WordPress stores an upload in the folder of the month it is uploaded in:
//                                                // read the real address from what up() prints, and give the loader that folder.
//   var PAGE = 424;

// loader(N, FB, base): the whole content of the WordPress page. N = the app version to load, FB = the version to fall back on (or null).
var loader = (N, FB, base) => `<!-- wp:html -->
<div id="rce"><p>Loading the Devī Māhātmya…</p></div>
<script>
(function(){var b='${base}';window.RCE_BASE=b;window.RCE_VER=2;function get(n){return fetch(b+n+'?v=${N}').then(function(r){if(!r.ok)throw new Error(r.status);return r.text();});}get('dm-app-v${N}.txt')${FB ? `.catch(function(){return get('dm-app-v${FB}.txt');})` : ''}.then(function(t){var s=atob(t.slice(t.indexOf('\\n')+1).trim()),u=new Uint8Array(s.length);for(var i=0;i<s.length;i++)u[i]=s.charCodeAt(i);(new Function(new TextDecoder().decode(u)))();}).catch(function(e){document.getElementById('rce').textContent='The Devī Māhātmya page could not load ('+e.message+').';});})();
</script>
<!-- /wp:html -->

<!-- wp:html -->
<style>#rce{left:auto!important;width:auto!important;max-width:none!important;margin-left:calc(50% - 50vw)!important;margin-right:calc(50% - 50vw)!important}</style>
<!-- /wp:html -->
`;

// up(name, sha256, commit): fetch devimahatmya/site/<name> from GitHub at <commit>, check its hash, upload it to the Media Library,
// check the stored copy without the session. If the file is there already with the same content, it does nothing.
var up = async (name, sha, commit) => tab.page.evaluate(async ({name, sha, commit, BASE}) => {
  const hex = async buf => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', buf))).map(b => b.toString(16).padStart(2,'0')).join('');
  const ex = await fetch(BASE + name + '?c=' + Date.now(), {credentials:'omit', cache:'no-store'});
  if (ex.ok) { const h = await hex(await ex.arrayBuffer()); return h === sha ? 'already there, same' : 'EXISTS WITH OTHER CONTENT ' + h; }
  const src = await fetch('https://raw.githubusercontent.com/stephensiemens/ramayana/' + commit + '/devimahatmya/site/' + name, {cache:'no-store'});
  if (!src.ok) return 'source ' + src.status;
  const buf = await src.arrayBuffer(); const h = await hex(buf); if (h !== sha) return 'source hash differs ' + h;
  const nonce = (await (await fetch('/wp-admin/admin-ajax.php?action=rest-nonce', {credentials:'include'})).text()).trim();
  if (!/^[0-9a-f]{10}$/.test(nonce)) return 'no nonce (not signed in?) ' + nonce.slice(0,40);      // "0" = the session has expired: ask Stephen to sign in
  const fd = new FormData(); fd.append('file', new Blob([buf], {type:'text/plain'}), name);
  const r = await fetch('/wp-json/wp/v2/media', {method:'POST', credentials:'include', headers:{'X-WP-Nonce': nonce}, body: fd});
  if (!r.ok) return 'upload ' + r.status + ' ' + (await r.text()).slice(0,200);
  const j = await r.json(); const chk = await fetch(j.source_url + '?c=' + Date.now(), {credentials:'omit', cache:'no-store'});
  const h2 = await hex(await chk.arrayBuffer());
  return (h2 === sha ? 'uploaded ok ' : 'UPLOADED BUT HASH DIFFERS ') + j.source_url + ' id ' + j.id;
}, {name, sha, commit, BASE});

// pre(N, FB, sel): load the loader for version N in a hidden frame (the public page is not changed) and report what it shows.
// sel = a CSS selector that exists once the app has drawn its page ('#rce .hero h1' for the start page).
var pre = async (N, FB, sel) => tab.page.evaluate(async ({html, sel}) => {
  const i = html.indexOf('<div id="rce">'), j = html.indexOf('</style>', i); const frag = html.slice(i, j + 8);
  const f = document.createElement('iframe'); f.style.cssText = 'position:fixed;left:-3000px;top:0;width:1100px;height:900px';
  f.srcdoc = '<!doctype html><html><head><meta charset="utf-8"><title>Devī Māhātmya -</title><base href="https://stephensiemens.com/devimahatmya/"></head><body>' + frag + '</body></html>';
  document.body.appendChild(f); const sleep = ms => new Promise(r => setTimeout(r, ms)); let el = null;
  for (let k = 0; k < 60 && !el; k++) { await sleep(250); try { el = f.contentDocument.querySelector(sel); } catch (e) {} }
  const tx = (f.contentDocument.querySelector('#rce') || f.contentDocument.body).innerText.replace(/\s+/g, ' ');
  f.remove(); return (el ? 'drawn: ' : 'NOT DRAWN: ') + tx.slice(0, 300) + ' | undefined/NaN ' + /undefined|NaN/.test(tx);
}, {html: loader(N, FB, BASE), sel});

// sw(N, FB): write the loader for version N (fallback FB) as the content of page PAGE; then read the public page without the session.
// The page holds nothing but the loader, so the whole content is written; the content before is printed first (WordPress also keeps revisions).
var sw = async (N, FB) => tab.page.evaluate(async ({neu, PAGE}) => {
  const nonce = (await (await fetch('/wp-admin/admin-ajax.php?action=rest-nonce', {credentials:'include'})).text()).trim();
  if (!/^[0-9a-f]{10}$/.test(nonce)) return 'no nonce (not signed in?)';
  const H = {'X-WP-Nonce': nonce, 'Content-Type': 'application/json'};
  const pg = await (await fetch('/wp-json/wp/v2/pages/' + PAGE + '?context=edit', {credentials:'include', headers: H})).json();
  if (pg.slug !== 'devimahatmya') return 'page ' + PAGE + ' is not the devimahatmya page: ' + pg.slug;
  const raw = (pg.content && pg.content.raw) || '';
  const was = 'was: ' + (raw.match(/dm-app-v\d+\.txt/g) || []).join(',') + ' ' + ((raw.match(/\?v=\d+/) || [])[0] || '') + ' (' + raw.length + ' chars)';
  if (raw === neu) return was + ' | the page has this content already; nothing written';
  if ((raw.match(/<!-- wp:html -->/g) || []).length !== 2 || !raw.includes('<div id="rce">')) return was + ' | page content is not the loader alone; not overwritten';
  const r = await fetch('/wp-json/wp/v2/pages/' + PAGE, {method:'POST', credentials:'include', headers: H, body: JSON.stringify({content: neu})});
  if (!r.ok) return was + ' | save failed ' + r.status + ' ' + (await r.text()).slice(0, 200);
  const t = await (await fetch('/devimahatmya/?c=' + Date.now(), {credentials:'omit', cache:'no-store'})).text();
  return was + ' | saved | public page now loads: ' + (t.match(/dm-app-v\d+\.txt/g) || []).join(',') + ' with ' + (t.match(/\?v=\d+/) || [])[0];
}, {neu: loader(N, FB, BASE), PAGE});
