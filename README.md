# Vālmīki Rāmāyaṇa reader: site files

The files that the reader at <https://stephensiemens.com/ramayana/> loads from its WordPress media library. They are kept here so that
each release can be copied into the media library directly. Everything here is already public on the site.

`site/` holds the current release (app v34, 26 December 2026):

- `rce-app-vN.txt`: the reader program (one English header line, then the program, base64-encoded).
- For each book 1–7:
  - `rce-bookN-v15.txt`: the text, words, grammar and dictionary forms.
  - `rce-bookN-dict-v13.txt`: Monier-Williams entries and declension and conjugation tables.
  - `rce-bookN-changes-v7.txt`: every line that differs from GRETIL, with the reason, and every correction of the page images.
  - `rce-bookN-senses-v6.txt`: the senses that Monier-Williams and the Petersburg dictionary cite from the Rāmāyaṇa.
- For the whole text:
  - `rce-index-v8.txt`: every dictionary form, how often it occurs in each book, and where first.
  - `rce-alltext-v4.txt`: the reading text of all seven books, for search.

Each file is plain text: one English header line, then JSON (or base64 for the program).

Sources: the Baroda Critical Edition (1960–75), read from page images (printed copies are being compared); word analyses from the Digital Corpus of Sanskrit
(Oliver Hellwig, CC BY 4.0); Monier-Williams, *A Sanskrit–English Dictionary* (1899); Böhtlingk and Roth, *Sanskrit-Wörterbuch*
(1855–75). See the site's "Documentation" page for the full method and citations.

`devimahatmya/` held the same for stephensiemens.com/devimahatmya until 25 December 2026; that page now has its own repository, [stephensiemens/devimahatmya](https://github.com/stephensiemens/devimahatmya), on the shared reader [stephensiemens/sanskrit-reader](https://github.com/stephensiemens/sanskrit-reader).
