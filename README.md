# Unstuck

Live site: https://nokulungah.github.io/matric-unstuck/

Matric (Grade 12, CAPS) Mathematics, CAT and Physical Sciences explained in plain English. Plain HTML, CSS and JavaScript with no build step.

- `js/maths.js`, `js/cat.js`, `js/science.js`: all lessons
- `js/widgets.js`: the interactive pictures
- `js/app.js`: pages, search, quizzes and the word list (`WORDS`)
- `sw.js`: keeps an offline copy. Raise the number in `unstuck-6` when files are added or removed.
- `vendor/katex/`: draws the maths (MIT licence). Fonts in `assets/fonts/` use the SIL Open Font License.

## Add a subject

Copy `js/cat.js` to a new file, change the `id`, `name`, `papers` and `lessons`, then add its `<script>` tag to `index.html`, a menu link, and the file name to `sw.js`.

A lesson: `id`, `topic` (from `papers`), `t` title, `q` the question a learner would ask, `short` (one or two sentences, `<mark>` for the key words), `say` (plain-English paragraphs), optional `w` widget, `f` formulas and `tab` table, `ex` worked example (`q`, and steps `s` as [working, reason]), `slips`, and `quiz` as [question, options, index of the right one, why].

The one-page summaries are built from the lessons (`summary` in `js/app.js`), so they update by themselves. After adding lessons, check that each topic still fits on one A4 page.

Subjects with maths notation set `math: true`. Then `$...$`, formulas and worked steps are drawn as maths.

### Slow steps

Write for someone who has never done the subject. `js/plain-<subject>.js` holds, for each lesson:

```
# lesson id
+ ids of lessons to read first
= word or sign | what it means
> working | what we did and why, in plain words
? 1 | a fuller explanation for quiz question 1 (optional)
```

One small move per step. Never skip arithmetic, and never use a word that was not explained. The short `ex.s` steps in the lesson file are shown below it as "What you write in the exam", and are used in the printed summaries. The basics lessons have no slow version, because their own steps are already slow.

Marks per topic come from the 2021 DBE exam guidelines, which apply up to the May/June 2027 exams. Update them, and the `note` of each subject, when the new guidelines come out.

## Publish

Every push to `main` goes live through `.github/workflows/pages.yml`.
