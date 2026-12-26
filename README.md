# Vālmīki Rāmāyaṇa reader: site files

The files that the reader at <https://stephensiemens.com/ramayana/> loads from its WordPress media library. They are kept here so that
each release can be copied into the media library directly. Everything here is already public on the site.

`site/` holds the current release (app v37, 26 December 2026):

- `rce-app-vN.txt`: the reader program (one English header line, then the program, base64-encoded).
- For each book 1–7:
  - `rce-bookN-v17.txt`: the text (also in roman letters with the words divided), words, grammar and dictionary forms.
  - `rce-bookN-dict-v15.txt`: Monier-Williams entries, entries of other English dictionaries for words that have no meaning from Monier-Williams, and declension and conjugation tables.
  - `rce-bookN-changes-v9.txt`: every line that differs from GRETIL, with the reason, and every correction of the page images (with what the edition's own errata lists and printed copies have, where compared).
  - `rce-bookN-senses-v7.txt`: the senses that Monier-Williams and the Petersburg dictionary cite from the Rāmāyaṇa.
- For the whole text:
  - `rce-index-v10.txt`: every dictionary form, how often it occurs in each book, and where first.
  - `rce-alltext-v6.txt`: the reading text of all seven books, for search.
  - `rce-mwfull-v1.txt`: the long Monier-Williams entries in full (the dictionary files shorten them).

Each file is plain text: one English header line, then JSON (or base64 for the program).

Sources: the Baroda Critical Edition (1960–75), read from page images (printed copies are being compared; the edition's Errata of vol. I are applied in Book I); word analyses from the Digital Corpus of Sanskrit
(Oliver Hellwig, CC BY 4.0); Monier-Williams, *A Sanskrit–English Dictionary* (1899); Böhtlingk and Roth, *Sanskrit-Wörterbuch*
(1855–75); nine other English dictionaries (1832–1900) for words that have no meaning from Monier-Williams. Dictionary texts: Cologne Digital Sanskrit
Dictionaries. See the site's "Documentation" page for the full method and citations.

**Licence:** see [LICENSE.md](LICENSE.md): the project's own data under CC BY-NC-SA 4.0, the program under the MIT licence; the sources keep their own terms.

`devimahatmya/` held the same for stephensiemens.com/devimahatmya until 25 December 2026; that page now has its own repository, [stephensiemens/devimahatmya](https://github.com/stephensiemens/devimahatmya), on the shared reader [stephensiemens/sanskrit-reader](https://github.com/stephensiemens/sanskrit-reader).
