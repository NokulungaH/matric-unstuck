# Unstuck

Live site: https://nokulungah.github.io/matric-unstuck/

Matric (Grade 12, CAPS) Mathematics, CAT and Physical Sciences explained in plain English. Plain HTML, CSS and JavaScript with no build step.

- `js/maths.js`, `js/cat.js`, `js/science.js`: all lessons
- `js/widgets.js`: the interactive pictures
- `js/app.js`: pages, search, quizzes and the word list (`WORDS`)
- `sw.js`: keeps an offline copy. Raise the number in `unstuck-4` when files are added or removed.
- `vendor/katex/`: draws the maths (MIT licence). Fonts in `assets/fonts/` use the SIL Open Font License.

## Add a subject

Copy `js/cat.js` to a new file, change the `id`, `name`, `papers` and `lessons`, then add its `<script>` tag to `index.html`, a menu link, and the file name to `sw.js`.

A lesson: `id`, `topic` (from `papers`), `t` title, `q` the question a learner would ask, `short` (one or two sentences, `<mark>` for the key words), `say` (plain-English paragraphs), optional `w` widget, `f` formulas and `tab` table, `ex` worked example (`q`, and steps `s` as [working, reason]), `slips`, and `quiz` as [question, options, index of the right one, why].

The one-page summaries are built from the lessons (`summary` in `js/app.js`), so they update by themselves. After adding lessons, check that each topic still fits on one A4 page.

Subjects with maths notation set `math: true`. Then `$...$`, formulas and worked steps are drawn as maths.

Marks per topic come from the 2021 DBE exam guidelines, which apply up to the May/June 2027 exams. Update them, and the `note` of each subject, when the new guidelines come out.

## Publish

Every push to `main` goes live through `.github/workflows/pages.yml`.
