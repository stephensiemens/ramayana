#!/bin/bash
# Write the upload file of the Devi Mahatmya page from its program:  ./build_dm.sh 1  ->  dm-app-v1.txt
# (one English header line, then the program, base64-encoded; the same form as the Ramayana page's rce-app-vN.txt).
# Change the header line when the page is more than the start page.
N=${1:-1}
cd "$(dirname "$0")"
node -e "new Function(require('fs').readFileSync('dm_app.js','utf8'))" 2>/dev/null; node --check dm_app.js || exit 1
{ echo "Devi Mahatmya (stephensiemens.com/devimahatmya), v$N: the start page only; the reading text is in preparation. Plain text: one header line, then the program, base64-encoded."; base64 -w 0 dm_app.js; echo; } > "dm-app-v$N.txt"
sha256sum "dm-app-v$N.txt"
