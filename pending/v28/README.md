# pending/v28 (24 Dec 2026): not live yet

App v28 = v27 with the About page rewritten as "Documentation" (sources, process, results, revision history, open work; formal, third person).
Built in the cloud workspace while the Mac was not connected. To release: upload `rce-app-v28.txt` to WordPress Media, point page 73's loader
to v28 (v27 as fallback), move the file to `site/`, and copy the four source parts into `_work/cedb/web/` on the Mac (then `build_v4.sh 28`
must reproduce the same file; release.json app = 28).
