# al-Lalaka'i, the source edition (decision 1.1, 2026-12-10) — pending, not published

`lalakai-source.zip` is the folder the book's quiz was written from
(`D:/2/zad-books-1-16/6 - العقيدة/شرح أصول اعتقاد أهل السنة والجماعة`, 27 chapters, generated 2026-11-13),
zipped byte for byte by `deen/tools/quizzes/make_book_zip.py` (same folder, same file):
35 files, 1,279,392 bytes, sha256 `2650d1b1a30fd41264c31ffb1307eb0635302e2bca284c24c9e7ff5ff6971547`.

Why: the live `lalakai.zip` (526 chapters, 2026-11-29) is another edition. Two passages the questions cite
are not in it at all, so its questions could not be tied to their chapters. On this edition all 288 are
placed and all 36 stages are locked by their chapters.

To publish (the owner, in this order, after the app version that moves reading progress is out):
1. upload `lalakai-source.zip` to the `library-v1` release;
2. in the dashboard, set the book's file to it (fileUrl, sha256 from `library-entry.pending.json`);
3. publish the quiz with refs `exact` (quiz-book-map.json in deen).
