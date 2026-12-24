const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const SIZES = { desktop: [1440, 900], mobile: [390, 844] };
const RING = '<svg class="ring" viewBox="0 0 256 166" aria-hidden="true"><path d="M150 4C62-2 5 8 4 76c-1 70 48 86 128 86 84 0 121-18 120-84C251 14 196 1 92 9"/></svg>';
const ICON = {
  open: '<svg class="i" viewBox="0 0 24 24"><path d="M14 5h5v5m0-5-8 8M10 6H6a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-4"/></svg>',
  left: '<svg class="i" viewBox="0 0 24 24"><path d="m14 6-6 6 6 6"/></svg>',
  right: '<svg class="i" viewBox="0 0 24 24"><path d="m10 6 6 6-6 6"/></svg>',
  close: '<svg class="i" viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg>',
};
const allOf = (brief) => brief.rounds.flatMap((r) => r.variants);
const facts = (v) => [v.tag, v.time && `${v.time.toFixed(1)} min`, v.cost].filter(Boolean).join(', ');
const idsOf = (round) => round.open || [...round.variants.map((v) => v.id), ...(round.with || [])];
const narrow = matchMedia('(max-width: 760px)');
const startSize = () => (narrow.matches ? 'mobile' : 'desktop');
const link = (brief, ids, size = startSize()) => `#${brief.id}/${size}/${ids.join('+')}`;

/* Index */
const filter = $('#filter');
const ORDER = ['Opus', 'Sonnet', 'Astra', 'Sol', 'Gemini'];
const family = (m) => ORDER.findIndex((f) => m.includes(f));
const models = [...new Set(BRIEFS.flatMap(allOf).map((v) => v.model))]
  .sort((a, b) => family(a) - family(b) || b.localeCompare(a));
filter.innerHTML = ['', ...models].map((m) => `<label><input type="radio" name="model" value="${m}" ${m ? '' : 'checked'}>${m.replace('Claude ', '') || 'All'}</label>`).join('');

const AUDIT = `<section class="brief" data-audit><header><h2>Smart-contract audit</h2>
<p>Finding the five official high and medium issues in two closed Code4rena contests, without seeing the reports.</p></header>
<div class="scroller"><table><thead><tr><th>Model</th><th>Found</th><th>Submitted</th><th>Correct</th></tr></thead><tbody>
<tr data-model="Gemini 4 Neon"><td>Gemini 4 Neon</td><td>2 of 5</td><td>5</td><td>40%</td></tr>
<tr data-model="Claude Opus 5.5"><td>Claude Opus 5.5</td><td>1 of 5</td><td>1</td><td>100%</td></tr>
<tr data-model="GPT-6.2 Sol"><td>GPT-6.2 Sol</td><td colspan="3">Blocked by its provider’s cyber policy</td></tr></tbody></table></div></section>`;

const whyOf = (w) => {
  const full = Math.max(...w.rows.map((r) => r[1]));
  return `<h4>${esc(w.name)}</h4>${w.text.map((x) => `<p>${esc(x)}</p>`).join('')}
  <table class="steps"><caption>${esc(w.caption)}</caption><tbody>${w.rows.map(([label, v, own]) => `<tr${own ? ' class="lead"' : ''}><th scope="row">${esc(label)}</th><td>${v} s<i style="width:${100 * v / full}%"></i></td></tr>`).join('')}</tbody></table>
  <p>${esc(w.after)} <a href="${w.link[1]}" target="_blank">${esc(w.link[0])}</a></p>`;
};
const resultsOf = (r) => `<section class="round results"><header><div><h3>${esc(r.name)}</h3><time>${r.date}</time><span class="setup">, ${r.setup[0].toLowerCase() + r.setup.slice(1)}</span></div></header>
  <p>${esc(r.result)} <a href="${r.link[1]}" target="_blank">${esc(r.link[0])}</a></p>
  <table><thead><tr><td></td>${r.models.map((m) => `<th scope="col">${m.replace(/^\S+ /, (w) => `<span>${w}</span>`)}</th>`).join('')}</tr></thead>
  ${r.groups.map((g) => `<tbody><tr><th scope="rowgroup" colspan="${r.models.length + 1}">${esc(g.name)}</th></tr>${g.rows.map(([label, ...values]) => {
    const now = values.map((v) => [v].flat().at(-1)), top = Math.max(...now), unit = g.percent ? '%' : '';
    return `<tr><th scope="row">${esc(label)}</th>${values.map((v, i) => `<td${g.percent && now[i] === top ? ' class="lead"' : ''}>${[v].flat().join(' → ')}${unit}${g.percent ? [v].flat().map((x) => `<i style="width:${x}%"></i>`).join('') : ''}</td>`).join('')}</tr>`;
  }).join('')}</tbody>`).join('')}</table>${r.why ? whyOf(r.why) : ''}</section>`;

function drawIndex() {
  const only = $(':checked', filter).value;
  $('#briefs').innerHTML = BRIEFS.map((b) => {
    const rounds = b.rounds.map((r) => {
      const shown = r.variants.filter((v) => !only || v.model === only);
      if (!shown.length) return '';
      return `<section class="round"><header><div><h3>${esc(r.name)}</h3><time>${r.date}</time>${r.setup ? `<span class="setup">, ${r.setup[0].toLowerCase() + r.setup.slice(1)}</span>` : ''}</div>
        <a class="button" href="${link(b, idsOf(r))}" aria-label="Compare ${esc(b.name)}, ${esc(r.name)}">Compare</a></header>
        <ul class="sheet">${shown.map((v) => `<li><a href="${link(b, [v.id])}"><img src="thumbs/${b.id}/${v.id}.webp" width="720" height="450" loading="lazy" alt="">${v.pick ? RING : ''}<strong>${v.model}</strong><span>${facts(v)}</span>${v.pick ? '<em>Lukas’s pick</em>' : ''}</a></li>`).join('')}</ul>
        ${r.result && !only ? `<p class="result">${esc(r.result)}</p>` : ''}</section>`;
    }).join('');
    const results = b.results && (!only || b.results.models.includes(only)) ? resultsOf(b.results) : '';
    return rounds && `<section class="brief"><header><h2>${esc(b.name)}</h2><p>${esc(b.about)}</p><a href="briefs/${b.id}.txt" target="_blank">Read the brief</a></header><div class="rounds">${rounds}${results}</div></section>`;
  }).join('') + AUDIT;
  const rows = [...document.querySelectorAll('[data-audit] tbody tr')];
  for (const row of rows) row.hidden = only && row.dataset.model !== only;
  $('[data-audit]').hidden = rows.every((r) => r.hidden);
}
filter.addEventListener('change', (e) => {
  drawIndex();
  e.target.parentNode.scrollIntoView({ block: 'nearest', inline: 'center' });
});

/* Compare */
const form = $('form.bar'), stage = $('.stage'), picker = $('.picker');
form.brief.innerHTML = BRIEFS.map((b) => `<option value="${b.id}">${esc(b.name)}</option>`).join('');
let started = false, brief, chosen = [], blindOrder = null, leader = null, indexScroll = 0;

const nameOf = (v) => (blindOrder ? `Design ${String.fromCharCode(65 + blindOrder.indexOf(v.id))}` : v.model);
const shuffle = (list) => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};

/* Phones keep one row: the options move into the designs menu. */
const options = $('.options');
const placeOptions = () => (narrow.matches ? $('.panel').prepend(options) : picker.after(options));
narrow.addEventListener('change', placeOptions);
placeOptions();

function drawPicker() {
  $('summary span').textContent = chosen.length === 1 ? '1 design' : `${chosen.length} designs`;
  const row = (v) => `<label class="check"><input type="checkbox" name="design" value="${v.id}" ${chosen.includes(v.id) ? 'checked' : ''}>${nameOf(v)}${blindOrder ? '' : ` <small>${facts(v)}</small>`}</label>`;
  $('.options').classList.toggle('single', chosen.length < 2);
  $('.list').innerHTML = blindOrder
    ? blindOrder.map((id) => row(allOf(brief).find((v) => v.id === id))).join('')
    : brief.rounds.map((r) => `<h3>${esc(r.name)}</h3>${r.variants.map(row).join('')}`).join('');
}

function drawPanes() {
  for (const pane of [...stage.children]) if (!chosen.includes(pane.dataset.id) || pane.dataset.brief !== brief.id) pane.remove();
  const order = blindOrder ? blindOrder.filter((id) => chosen.includes(id)) : chosen;
  for (const id of order) {
    const v = allOf(brief).find((x) => x.id === id);
    const src = `sites/${brief.id}/${id}/index.html`;
    let pane = [...stage.children].find((p) => p.dataset.id === id);
    if (!pane) {
      pane = document.createElement('section');
      pane.className = 'pane'; pane.dataset.id = id; pane.dataset.brief = brief.id;
      pane.innerHTML = `<header><h2></h2><p></p><div class="tools"><a href="${src}" target="_blank">${ICON.open}</a><button type="button">${ICON.close}</button><button type="button" class="step" data-step="-1" aria-label="Previous design">${ICON.left}</button><button type="button" class="step" data-step="1" aria-label="Next design">${ICON.right}</button></div></header><div class="frame"><iframe data-src="${src}"></iframe></div>`;
      for (const b of pane.querySelectorAll('.step')) b.onclick = () => step(pane, +b.dataset.step);
      $('button', pane).onclick = () => go(chosen.filter((x) => x !== id));
      const frame = $('iframe', pane);
      frame.addEventListener('load', () => watch(frame));
      stage.append(pane);
      near.observe(pane);
    }
    const name = nameOf(v);
    $('h2', pane).textContent = name;
    $('p', pane).textContent = blindOrder ? '' : facts(v);
    $('iframe', pane).title = `${brief.name} by ${name}`;
    $('.tools a', pane).ariaLabel = `Open ${name} in a new tab`;
    $('.tools a', pane).hidden = !!blindOrder;
    $('.tools button', pane).ariaLabel = `Remove ${name}`;
    $('.tools button', pane).hidden = chosen.length < 2;
    const at = order.indexOf(id);
    pane.style.order = at;
    $('[data-step="-1"]', pane).disabled = !at;
    $('[data-step="1"]', pane).disabled = at === order.length - 1;
  }
}

/* Phones cannot run many 3D pages at once, so a design runs only while it is on screen or next to it. */
const near = new IntersectionObserver((entries) => {
  for (const { target, isIntersecting } of entries) {
    const frame = $('iframe', target);
    if (isIntersecting || !narrow.matches) { if (!frame.hasAttribute('src')) frame.src = frame.dataset.src; }
    else frame.removeAttribute('src');
  }
}, { rootMargin: '50%' });

/* Designs with drag controls swallow swipes, so phones also get arrows. */
function step(pane, by) {
  const next = [...stage.children].find((p) => +p.style.order === +pane.style.order + by);
  next?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'nearest', inline: 'center' });
}

/* The pane under the pointer leads; the others follow by proportion, since page lengths differ. */
let progress = 0;
function follow(frame) {
  const el = frame.contentDocument?.scrollingElement;
  el?.scrollTo({ top: progress * (el.scrollHeight - frame.contentWindow.innerHeight), behavior: 'instant' });
}
function watch(frame) {
  const w = frame.contentWindow;
  if (!frame.hasAttribute('src')) return;
  if (form.sync.checked && progress && leader !== frame) follow(frame);
  try {
    for (const type of ['wheel', 'pointerdown', 'pointermove', 'touchstart', 'keydown'])
      w.addEventListener(type, () => { leader = frame; }, { passive: true, capture: true });
    w.addEventListener('scroll', () => {
      if (!form.sync.checked || leader !== frame) return;
      const el = w.document.scrollingElement;
      progress = el.scrollTop / Math.max(1, el.scrollHeight - w.innerHeight);
      for (const other of stage.querySelectorAll('iframe')) if (other !== frame) follow(other);
    }, { passive: true });
  } catch { /* Opened from disk, where frames cannot see each other. */ }
}

/* Safari before 26.2 makes a select as wide as its longest option. */
function sizeSelect() {
  if (CSS.supports('field-sizing', 'content') || !brief) return;
  const pen = document.createElement('canvas').getContext('2d');
  pen.font = "700 18px 'Familjen Grotesk', sans-serif";
  form.brief.style.width = narrow.matches ? `${Math.ceil(pen.measureText(brief.name).width) + 30}px` : '';
}
document.fonts?.ready.then(sizeSelect);
narrow.addEventListener('change', sizeSelect);

function fit() {
  if (!brief) return;
  const size = form.size.value, [w, h] = SIZES[size], n = chosen.length, GAP = 14, HEAD = narrow.matches ? 48 : 40;
  const swipe = narrow.matches && size === 'mobile';
  stage.classList.toggle('swipe', swipe);
  const pad = narrow.matches ? 24 : 32;
  const width = document.documentElement.clientWidth - pad;
  const height = innerHeight - $('.bar').offsetHeight - 24;
  let best = { scale: 0, cols: 1 };
  let tall = h;
  // Fill the phone's width and show as much of the page as fits below, like the browser itself would.
  if (swipe) {
    best.scale = Math.min((width - (n > 1 ? 30 : 0)) / w, 1);
    tall = Math.min(h, Math.max(320, height - HEAD) / best.scale);
  }
  else for (let cols = 1; cols <= n; cols++) {
    const rows = Math.ceil(n / cols);
    const byWidth = (width - GAP * (cols - 1)) / cols / w;
    const byHeight = ((height - GAP * (rows - 1)) / rows - HEAD) / h;
    const scale = Math.min(1, byWidth, byHeight);
    if (scale > best.scale) best = { scale, cols };
  }
  // Too small to judge: let the page scroll instead.
  const least = size === 'desktop' ? 0.3 : 0.5;
  if (!swipe && best.scale < least) {
    const cols = Math.max(1, Math.min(n, Math.floor((width + GAP) / (w * least + GAP))));
    best = { cols, scale: Math.min(1, (width - GAP * (cols - 1)) / cols / w, Math.max(least, (height - HEAD) / h)) };
  }
  stage.style.gridTemplateColumns = `repeat(${best.cols}, auto)`;
  for (const box of stage.querySelectorAll('.frame')) {
    box.style.width = `${Math.floor(w * best.scale)}px`; box.style.height = `${Math.floor(tall * best.scale)}px`;
    box.parentElement.style.width = box.style.width;
    Object.assign(box.firstElementChild.style, { width: `${w}px`, height: `${Math.round(tall)}px`, transform: `scale(${best.scale})` });
  }
}

function go(ids, id = brief.id) {
  history.replaceState(null, '', `#${id}/${form.size.value}/${ids.join('+')}`);
  route();
}

/* Back returns to the index already in the history instead of adding another. */
let cameFromIndex = false;
$('.back').addEventListener('click', (e) => {
  e.preventDefault();
  if (cameFromIndex) history.back();
  else { history.replaceState(null, '', location.pathname); route(); }
});

function route() {
  const [id, size, list = ''] = decodeURIComponent(location.hash.slice(1)).split('/');
  const next = BRIEFS.find((b) => b.id === id);
  const was = !!brief;
  if (!was && next) { indexScroll = scrollY; cameFromIndex = started; }
  started = true;
  $('#index').hidden = !!next; $('#compare').hidden = !next;
  document.body.classList.toggle('comparing', !!next);
  $('meta[name=theme-color]').content = next ? '#e4e5e4' : '#c4122f';
  document.title = next ? `${next.name}, AI design comparisons` : 'AI design comparisons';
  if (!next) {
    brief = null; blindOrder = null; form.blind.checked = false; stage.replaceChildren(); picker.open = false;
    if (was) scrollTo(0, indexScroll);
    return;
  }
  if (brief !== next) { progress = 0; blindOrder = null; form.blind.checked = false; }
  brief = next; form.brief.value = id; sizeSelect();
  form.size.value = SIZES[size] ? size : startSize();
  const known = allOf(next).map((v) => v.id);
  chosen = [...new Set(list.split('+').filter((x) => known.includes(x)))];
  if (!chosen.length) chosen = idsOf(next.rounds[0]);
  if (chosen.length < 2) { blindOrder = null; form.blind.checked = false; }
  $('#brieflink').href = `briefs/${id}.txt`;
  drawPicker(); drawPanes(); fit();
  if (!was) scrollTo(0, 0);
}

form.addEventListener('change', (e) => {
  const t = e.target;
  if (t.name === 'brief') go(idsOf(BRIEFS.find((b) => b.id === t.value).rounds[0]), t.value);
  if (t.name === 'size') go(chosen);
  if (t.name === 'blind') {
    blindOrder = t.checked ? shuffle(chosen) : null;
    drawPicker(); drawPanes(); fit();
    stage.scrollTo({ left: 0, behavior: 'instant' });
  }
  if (t.name === 'design') {
    const ids = [...form.querySelectorAll('[name=design]:checked')].map((i) => i.value);
    if (!ids.length) { t.checked = true; return; }
    // Keep the order on screen; newly ticked designs go last.
    go([...chosen.filter((x) => ids.includes(x)), ...ids.filter((x) => !chosen.includes(x))]);
  }
});
form.addEventListener('submit', (e) => e.preventDefault());
document.addEventListener('pointerdown', (e) => { if (!picker.contains(e.target)) picker.open = false; });
addEventListener('blur', () => { if (document.activeElement?.tagName === 'IFRAME') picker.open = false; });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && picker.open) { picker.open = false; $('summary').focus(); } });
addEventListener('hashchange', route);
addEventListener('resize', fit);
drawIndex(); route();
