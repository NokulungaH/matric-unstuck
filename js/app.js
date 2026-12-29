// Pages, search, lessons, quizzes. Progress stays in this browser.
const $ = s => document.querySelector(s), esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const store = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem('mu-' + k)); localStorage.setItem('mu-' + k, JSON.stringify(v)); } catch (e) { return null; } };
const tex = (s, big) => { s = s.replace(/(\d),(\d)/g, '$1{,}$2'); return window.katex ? katex.renderToString(s, { displayMode: !!big, throwOnError: false }) : esc(s); };
const md = (s, on = true) => on ? s.replace(/\$([^$]+)\$/g, (_, m) => tex(m)) : s;
const WORDS = [['Asymptote', 'A line the graph gets closer and closer to but does not touch.', 'maths-shift'], ['Converge', 'The total settles down to one number.', 'maths-infinity'], ['Derivative', 'How steep a graph is at one exact point.', 'maths-derive'], ['Concave up or down', 'Bends like a bowl, or bends like a hill.', 'maths-cubic'], ['Point of inflection', 'Where the bend switches over.', 'maths-cubic'], ['Inverse', 'The undo version of a function.', 'maths-logs'], ['Logarithm', 'The power you need.', 'maths-logs'], ['Annuity', 'Equal payments made at regular times.', 'maths-annuity'], ['Factorial (!)', 'Multiply all the way down to 1. The number of ways to line things up.', 'maths-count'], ['Mutually exclusive', 'They cannot both happen.', 'maths-prob'], ['Standard deviation', 'How far, typically, the data sits from the mean.', 'maths-spread'], ['Correlation (r)', 'How tightly the dots hug a straight line.', 'maths-spread'], ['Extrapolation', 'Guessing outside the range of your data. Risky.', 'maths-spread'], ['Cyclic quad', 'A four-sided shape with all its corners on one circle.', 'maths-theorems'], ['Tangent', 'A line that touches a curve at one spot. In a circle it is 90° to the radius.', 'maths-circle'], ['General solution', 'Every answer, including all the repeats.', 'maths-general'],
['Absolute reference', 'A cell reference pinned with $ so it does not move when copied.', 'cat-dollar'], ['Nested function', 'A function inside another function.', 'cat-ifs'], ['Wildcard', 'A symbol such as * that stands for anything.', 'cat-query'], ['Primary key', 'The field that is different for every record.', 'cat-query'], ['Mail merge', 'One letter filled in from a list, once per person.', 'cat-word'], ['Attribute', 'Extra detail inside an HTML tag, such as src or href.', 'cat-html'], ['Volatile', 'Loses its contents when the power goes.', 'cat-ram'], ['Cache', 'Small, very fast memory for things used all the time.', 'cat-ram'], ['Bandwidth', 'How much data can flow at once.', 'cat-speed'], ['Latency', 'The delay before data starts to arrive.', 'cat-speed'], ['Router', 'Joins your network to other networks.', 'cat-network'], ['Internet of Things', 'Ordinary objects that are connected and share data.', 'cat-cloud'], ['Pharming', 'Being sent to a fake site even though you typed the right address.', 'cat-phish'], ['Social engineering', 'Tricking the person instead of breaking the computer.', 'cat-phish'], ['Validation', 'Checks whether data is allowed.', 'cat-info'], ['Verification', 'Checks whether data is correct.', 'cat-info'], ['GIGO', 'Garbage in, garbage out.', 'cat-info'], ['Surd', 'A root that does not come out as a neat number.', 'maths-expo'], ['Discriminant (Δ)', 'The part under the root. It tells you what kind of answers to expect.', 'maths-roots'], ['Effective rate', 'The interest you really get in a year.', 'maths-rates'], ['Reducing balance', 'Losing the same percentage of what is left each time.', 'maths-rates'], ['Sigma (Σ)', 'Add these up.', 'maths-sigma'], ['Ogive', 'A graph of a running total.', 'maths-quart'], ['Outlier', 'A value far away from the others.', 'maths-quart'], ['Inclination', 'The angle a line makes with the positive x-axis.', 'maths-lines'], ['Identity', 'Two expressions that are always equal.', 'maths-identity'], ['Amplitude and period', 'How tall the wave is, and how far before it repeats.', 'maths-trigraph'], ['Converse', 'A theorem used backwards.', 'maths-cyclic'], ['Input mask', 'A pattern that shows how data must be typed.', 'cat-forms'], ['Citation', 'A short note in the text that names your source.', 'cat-refs'], ['Driver', 'Software that lets the computer talk to a device.', 'cat-software'], ['Open source', 'You may see and change the program’s code.', 'cat-software'], ['VoIP', 'Phone calls over the internet.', 'cat-online'], ['POPIA', 'South Africa’s law that protects personal information.', 'cat-law'], ['Ergonomics', 'Setting up your workspace to fit your body.', 'cat-health'], ['UPS', 'A battery that gives you time to save when the power fails.', 'cat-health'], ['Net force', 'What is left after forces in opposite directions cancel.', 'science-newton'], ['Isolated system', 'No net outside force acts on it.', 'science-momentum'], ['Impulse', 'Force times time. It equals the change in momentum.', 'science-momentum'], ['Emf', 'All the volts a battery has to offer.', 'science-circuits'], ['Work function', 'The least energy needed to free an electron from a metal.', 'science-photo'], ['Photon', 'One packet of light.', 'science-photo'], ['Mole', 'A counting word for a very large number of particles.', 'science-moles'], ['Limiting reagent', 'The one that runs out first.', 'science-moles'], ['Functional group', 'The part of a molecule that decides how it behaves.', 'science-naming'], ['Intermolecular forces', 'The grip between one molecule and the next.', 'science-boiling'], ['Activation energy', 'The least energy a collision needs to work.', 'science-rate'], ['Le Chatelier’s principle', 'The system fights your change.', 'science-equil'], ['Anode and cathode', 'Oxidation happens at the anode, reduction at the cathode.', 'science-electro']];
// Slow steps: PLAIN.<subject> is plain text, see README.md
for (const s of SUBJECTS) for (const part of (PLAIN[s.id] || '').split(/^# /m).slice(1)) {
  const [id, ...L] = part.trim().split('\n'), l = s.lessons.find(x => x.id === id.trim()), p = { need: [], words: [], steps: [] };
  for (const r of L) { const t = r.slice(2), i = t.indexOf(' | '), pair = [t.slice(0, i), t.slice(i + 3)]; if (r[0] === '+') p.need = t.trim().split(' ').map(x => x.includes('-') ? x : `${s.id}-${x}`); if (r[0] === '=') p.words.push(pair); if (r[0] === '>') p.steps.push(pair); }
  if (l) l.plain = p;
  for (const r of L) if (r[0] === '?') l.quiz[r[2] - 1][3] = r.slice(6);
}
const ALL = SUBJECTS.flatMap(s => s.lessons.map(l => ({ ...l, sub: s, h: `${s.id}-${l.id}` })));
let done = store('done') || {};
const mark = h => done[h] === 'got' ? '<em class="got">Got it</em>' : done[h] === 'fog' ? '<em class="fog">Still foggy</em>' : '';
const row = l => `<a class="lesson" href="#${l.h}"><b>${l.t}</b><span>${l.q}</span>${mark(l.h)}</a>`;

function home() {
  const fog = ALL.filter(l => done[l.h] === 'fog'), last = ALL.find(l => l.h === store('last'));
  $('#carry').hidden = !last; if (last) $('#carry').innerHTML = `<h2>Carry on</h2><div class="list">${[last, ...fog.filter(l => l !== last).slice(0, 3)].map(row).join('')}</div>`;
  $('#subs').innerHTML = SUBJECTS.map(s => { const g = s.lessons.filter(l => done[`${s.id}-${l.id}`] === 'got').length; return `<section class="${s.id}"><h2>${s.name}</h2><p>${g ? `${g} of ${s.lessons.length} sorted.` : `${s.lessons.length} ideas explained.`}</p><ul>${s.lessons.slice(0, 5).map(l => `<li><a href="#${s.id}-${l.id}">${l.t}</a></li>`).join('')}</ul><p class="row"><a class="go" href="#${s.id}">See all of ${s.name}</a><a class="go alt" href="#quiz-${s.id}">Quick quiz</a></p></section>`; }).join('');
}
function subject(s) {
  $('#subject').className = s.id;
  $('#subject').innerHTML = `<section class="band field"><h1>${s.name}</h1><p>${s.blurb}</p><p class="row"><a class="go" href="#quiz-${s.id}">Quick quiz</a><a class="go alt" href="#sum-${s.id}">Print all summaries</a></p></section>` + s.papers.map(p => `<section class="band"><h2>${p.t}</h2>${p.n ? `<p class="pnote">${p.n}</p>` : ''}${p.topics.map(([id, n, m]) => `<div class="topic"><div><h3>${n}</h3><a class="onepage" href="#sum-${s.id}-${id}">One-page summary</a>${m ? `<div class="marks"><i style="width:${m * 1.5}%"></i><span>about ${m} marks</span></div>` : ''}</div><div class="list">${ALL.filter(l => l.sub === s && l.topic === id).map(row).join('')}</div></div>`).join('')}</section>`).join('') + `<section class="band"><p class="note">${s.note}</p></section>`;
}
const quizHtml = (Q, math, n) => `<fieldset class="ask"><legend>${md(Q[0], math)}</legend>${Q[1].map((a, i) => `<button data-q="${n}" data-i="${i}">${md(a, math)}</button>`).join('')}<p role="status"></p></fieldset>`;
function wireQuiz(el, qs, end) {
  let left = qs.length, right = 0;
  el.querySelectorAll('.ask button').forEach(b => b.onclick = () => {
    const f = b.closest('fieldset'), { Q, math } = qs[b.dataset.q]; if (f.dataset.done) return; f.dataset.done = 1; const ok = +b.dataset.i === Q[2]; right += ok;
    f.querySelectorAll('button').forEach((x, i) => { x.setAttribute('aria-disabled', 'true'); if (i === Q[2]) x.classList.add('yes'); }); if (!ok) b.classList.add('no');
    f.querySelector('p').innerHTML = `<b>${ok ? 'Yes.' : 'Not this one.'}</b> ${md(Q[3], math)}`; if (!--left && end) end(right);
  });
}
function lesson(l) {
  const M = !!l.sub.math, L = l.sub.lessons, i = L.findIndex(x => x.id === l.id), P = l.plain, code = s => M ? /^\\text\{[^{}]*\}$/.test(s) ? `<strong>${s.slice(6, -1)}</strong>` : tex(s, 1) : /^(=|&lt;|IF\()/.test(s) ? `<code>${s}</code>` : `<strong>${s}</strong>`, m = s => md(s, M); store('last', l.h);
  const nb = (x, t) => x ? `<a href="#${l.sub.id}-${x.id}"><span>${t}</span><b>${x.t}</b></a>` : '<span></span>';
  $('#lesson').className = l.sub.id;
  $('#lesson').innerHTML = `<section class="band field"><p class="crumb"><a href="#${l.sub.id}">${l.sub.name}</a></p><h1>${l.t}</h1><p class="q">${l.q}</p><p class="short">${m(l.short)}</p></section>
  <article class="band">${P ? `<section class="first"><h2>What the words and signs mean</h2><dl>${P.words.map(w => `<div><dt>${m(w[0])}</dt><dd>${m(w[1])}</dd></div>`).join('')}</dl>${P.need.length ? `<p class="need">Never done this before? Read first: ${P.need.map(h => ALL.find(x => x.h === h)).map(x => `<a href="#${x.h}">${x.t}</a>`).join(', ')}.</p>` : ''}</section>` : ''}<section class="say"><h2>In plain English</h2>${l.say.map(p => `<p>${m(p)}</p>`).join('')}</section>
  ${l.w ? `<section class="play"><h2>Play with it</h2><div id="w"></div></section>` : ''}
  ${l.tab ? `<section><h2>Side by side</h2><div class="scroll"><table class="tab"><thead><tr>${l.tab[0].map(c => `<th>${c}</th>`).join('')}</tr></thead><tbody>${l.tab[1].map(r => `<tr>${r.map((c, j) => j ? `<td>${c}</td>` : `<th scope="row">${c}</th>`).join('')}</tr>`).join('')}</tbody></table></div></section>` : ''}
  ${l.f ? `<section><h2>The formulas, translated</h2><dl class="forms">${l.f.map(f => `<div><dt>${M ? tex(f[0], 1) : `<code>${f[0]}</code>`}</dt><dd>${f[1]}</dd></div>`).join('')}</dl></section>` : ''}
  <section class="steps"><h2>Do one together</h2><p class="prob">${m(l.ex.q)}</p><ol>${(P ? P.steps : l.ex.s).map((s, k) => `<li${k ? ' hidden' : ''}><div class="work">${code(s[0])}</div><p>${M ? md(s[1]) : s[1]}</p></li>`).join('')}</ol><p class="row"><button class="go" id="next">Show the next step</button><button class="go alt" id="allsteps">Show all steps</button></p></section>
  ${P ? `<section class="exam"><h2>${l.sub.id === 'cat' ? 'The same answer, in short' : 'What you write in the exam'}</h2><p>Once you understand the slow way, this is all you need.</p><ol>${l.ex.s.map(s => `<li><div class="work">${code(s[0])}</div><p>${m(s[1])}</p></li>`).join('')}</ol></section>` : ''}
  <section class="slips"><h2>Where marks slip away</h2><ul>${l.slips.map(s => `<li>${m(s)}</li>`).join('')}</ul></section>
  <section id="try"><h2>Your turn</h2>${l.quiz.map((Q, n) => quizHtml(Q, M, n)).join('')}</section>
  <section class="feel"><h2>How does it feel now?</h2><div class="row"><button class="go alt" data-f="got">Got it</button><button class="go alt" data-f="fog">Still foggy, remind me</button></div><p role="status" id="felt"></p></section></article>
  <nav class="band near" aria-label="Other lessons">${nb(L[i - 1], 'Before this')}${nb(L[i + 1], 'After this')}</nav>`;
  if (l.w) mountWidget($('#w'), l.w);
  const li = [...document.querySelectorAll('.steps li')], show = n => { li.forEach((x, k) => { if (k < n) x.hidden = false; }); if (li.every(x => !x.hidden)) { $('#next').parentElement.hidden = true; } };
  $('#next').onclick = () => { const n = li.filter(x => !x.hidden).length; show(n + 1); }; $('#allsteps').onclick = () => show(99);
  wireQuiz($('#try'), l.quiz.map(Q => ({ Q, math: M })));
  const paint = () => document.querySelectorAll('[data-f]').forEach(b => b.setAttribute('aria-pressed', done[l.h] === b.dataset.f)); paint();
  document.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { done[l.h] = b.dataset.f; store('done', done); paint(); $('#felt').textContent = b.dataset.f === 'got' ? 'Saved. On to the next one.' : 'Saved. It will wait for you on the home page.'; });
}
function quiz(s) {
  const pool = s.lessons.flatMap(l => l.quiz.map(Q => ({ Q, math: !!s.math, l }))); for (let i = pool.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [pool[i], pool[j]] = [pool[j], pool[i]]; } const qs = pool.slice(0, 8);
  $('#quiz').className = s.id;
  $('#quiz').innerHTML = `<section class="band field"><p class="crumb"><a href="#${s.id}">${s.name}</a></p><h1>Quick quiz</h1><p>Eight questions from anywhere in ${s.name}. No timer.</p></section><section class="band"><div>${qs.map((q, n) => quizHtml(q.Q, q.math, n) + `<p class="from">From <a href="#${s.id}-${q.l.id}">${q.l.t}</a></p>`).join('')}</div><div id="score" role="status"></div></section>`;
  wireQuiz($('#quiz'), qs, r => { $('#score').innerHTML = `<h2>${r} out of 8</h2><p>${r > 6 ? 'You know this work.' : 'The link under each question takes you to the explanation.'}</p><p class="row"><button class="go" id="again">Another eight</button></p>`; $('#again').onclick = () => { quiz(s); scrollTo(0, 0); }; });
}
// Printable one-page summaries, built from the lessons so they never go out of date
function summary(s, only) {
  const M = !!s.math, m = x => md(x, M), T = s.papers.flatMap(p => p.topics.map(t => [p.t, ...t])).filter(t => !only || t[1] === only);
  const page = ([paper, id, name]) => { const L = s.lessons.filter(l => l.topic === id); return `<section class="sumpage${L.length > 4 ? ' tight' : ''}"><header><h2>${name}</h2><p>${s.name}, ${paper.split(':')[0]}</p></header><div class="cols">${L.map(l => `<div class="sum"><h3>${l.t}</h3><p>${m(l.short)}</p>${l.f ? `<div class="sf">${l.f.map(f => `<div>${M ? tex(f[0]) : `<code>${f[0]}</code>`}<i class="fd">${f[1]}</i></div>`).join('')}</div>` : ''}${l.tab ? `<table class="st"><tr>${l.tab[0].map(c => `<th>${m(c)}</th>`).join('')}</tr>${l.tab[1].map(r => `<tr>${r.map(c => `<td>${m(c)}</td>`).join('')}</tr>`).join('')}</table>` : ''}<p class="eg"><b>Example.</b> ${m(l.ex.q)}</p><ol>${l.ex.s.map(x => `<li>${M ? tex(x[0]) : /^(=|&lt;|IF\()/.test(x[0]) ? `<code>${x[0]}</code>` : x[0]}</li>`).join('')}</ol><p class="eg"><b>Careful.</b> ${m(l.slips[0])}</p></div>`).join('')}</div><footer>Unstuck: nokulungah.github.io/matric-unstuck</footer></section>`; };
  $('#sums').className = s.id;
  $('#sums').innerHTML = `<section class="band field noprint"><p class="crumb"><a href="#${s.id}">${s.name}</a></p><h1>${only ? 'One-page summary' : `${s.name} summaries`}</h1><p>${only ? 'Fits on one A4 page.' : `${T.length} pages, one for each topic.`} To keep a copy on your phone, choose “Save as PDF” when you print.</p><p class="row"><button class="go" id="doprint">Print or save as PDF</button>${only ? `<a class="go alt" href="#sum-${s.id}">All ${s.name} summaries</a>` : ''}</p><p role="status" id="pnote"></p></section><div class="band sheets">${T.map(page).join('')}</div>`;
  $('#doprint').onclick = () => { if (self !== top) $('#pnote').textContent = 'Printing is turned off in this preview. It works on the live website.'; else document.fonts.ready.then(() => print()); };
}
function words() { $('#wordlist').innerHTML = [...WORDS].sort((a, b) => a[0].localeCompare(b[0])).map(w => `<div><dt>${w[0]}</dt><dd>${w[1]} <a href="#${w[2]}">Explain it<span class="vh"> (${w[0]})</span></a></dd></div>`).join(''); }
function find() {
  const v = $('#find').value.trim().toLowerCase(), box = $('#hits'); if (!v) { box.innerHTML = ''; return; }
  const T = v.split(/\s+/), hit = s => { s = s.toLowerCase(); return T.every(t => s.includes(t)); }, W = WORDS.filter(w => hit(w[0])).map(w => w[2]);
  const R = ALL.map(l => [l, hit(l.t) ? 3 : W.includes(l.h) ? 2 : hit(l.t + l.q + l.short + l.say.join(' ') + l.slips.join(' ') + (l.plain ? l.plain.words.join(' ') : '') + (l.f || []).join(' ') + l.sub.name + l.sub.papers.flatMap(p => p.topics).find(t => t[0] === l.topic)[1] + JSON.stringify(l.tab || '')) ? 1 : 0]).filter(r => r[1]).sort((a, b) => b[1] - a[1]).slice(0, 6);
  box.innerHTML = R.length ? `<div class="list">${R.map(r => row(r[0])).join('')}</div>` : '<p>Nothing on that yet. Try a shorter word, such as “log” or “tangent”.</p>';
}
// The string: tangled on the left, clean on the right. The slider moves the join.
function string(u) {
  let d = ''; const N = 700; for (let i = 0; i <= N; i++) { const t = i / N, x = 20 + 600 * t, y = 350 - 300 * (1 - ((t - .5) / .5) ** 2), k = 1 / (1 + Math.exp((t - u) * 15)), a = t * 36, X = x + k * (95 * (1 - t) + 62 * Math.sin(a * 1.31) + 22 * Math.cos(a * 2.3)), Y = y * (1 - k * .55) + k * .55 * 205 + k * (88 * Math.cos(a) + 34 * Math.sin(a * 1.9)); d += (i ? 'L' : 'M') + Math.max(14, X).toFixed(1) + ' ' + Math.min(372, Math.max(14, Y)).toFixed(1); }
  $('#str').setAttribute('d', d); $('#strs').setAttribute('d', d);
}
function route() {
  const h = location.hash.slice(1) || 'home', l = ALL.find(x => x.h === h), s = SUBJECTS.find(x => x.id === h), sm = h.startsWith('sum-') && SUBJECTS.find(x => x.id === h.split('-')[1]), q = h.startsWith('quiz-') && SUBJECTS.find(x => x.id === h.slice(5));
  const v = l ? 'lesson' : s ? 'subject' : q ? 'quiz' : sm ? 'sums' : h === 'words' ? 'wordpage' : 'homepage';
  document.querySelectorAll('main > div').forEach(e => e.hidden = e.id !== v);
  if (l) lesson(l); else if (s) subject(s); else if (q) quiz(q); else if (sm) summary(sm, sm.papers.flatMap(p => p.topics).some(t => t[0] === h.split('-')[2]) ? h.split('-')[2] : ''); else if (v === 'homepage') home();
  document.title = l ? `${l.t} | Unstuck` : s ? `${s.name} | Unstuck` : sm ? `${sm.name} summaries | Unstuck` : 'Unstuck';
  const cur = l ? l.sub.id : s ? s.id : q ? q.id : sm ? sm.id : h; document.querySelectorAll('header nav a').forEach(a => a.hash === '#' + cur ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  if (h !== 'main') scrollTo(0, 0);
}
words(); $('#find').oninput = find; $('#untangle').oninput = e => string(1.15 - e.target.value / 100 * 1.4); string(1.15 - .42 * 1.4);
addEventListener('hashchange', route); route();
// Keep a copy on the phone so it opens without data. Skipped in previews and when opened from a folder.
if ('serviceWorker' in navigator && location.protocol === 'https:' && self === top) navigator.serviceWorker.register('sw.js').catch(() => { });
