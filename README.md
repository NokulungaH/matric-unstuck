# Unstuck

Live site: https://nokulungah.github.io/matric-unstuck/

Matric (Grade 12, CAPS) Mathematics and CAT explained in plain English. Plain HTML, CSS and JavaScript with no build step.

- `js/maths.js`, `js/cat.js`: all lessons
- `js/widgets.js`: the interactive pictures
- `js/app.js`: pages, search, quizzes and the word list (`WORDS`)
- `sw.js`: keeps an offline copy. Raise the number in `unstuck-1` when files are added or removed.
- `vendor/katex/`: draws the maths (MIT licence). Fonts in `assets/fonts/` use the SIL Open Font License.

## Add a subject

Copy `js/cat.js` to a new file, change the `id`, `name`, `papers` and `lessons`, then add its `<script>` tag to `index.html`, a menu link, and the file name to `sw.js`.

A lesson: `id`, `topic` (from `papers`), `t` title, `q` the question a learner would ask, `short` (one or two sentences, `<mark>` for the key words), `say` (plain-English paragraphs), optional `w` widget, `f` formulas and `tab` table, `ex` worked example (`q`, and steps `s` as [working, reason]), `slips`, and `quiz` as [question, options, index of the right one, why].

## Publish

Repository Settings > Pages > Deploy from a branch > `main`, `/ (root)`.
