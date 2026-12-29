(() => {
  'use strict';
  const { academicPublications, academicBibliography } = globalThis;
  if (!academicPublications?.length || !academicBibliography) return;
  const { bibtex, doiLink, order } = academicBibliography;
  const entries = order(academicPublications);
  const byId = (id) => document.getElementById(id);
  const alias = /^(?:Fiseha(?: Berhanu| B\.)? Tesema|Tesema Fiseha Berhanu|Fiseha Berhanu)$/i;
  const normalise = (text) => text.toLowerCase().normalize('NFKD').replace(/\p{M}/gu, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function link(text, href) {
    const node = element('a', text);
    node.href = href;
    return node;
  }

  function showBibTeX(entry, container) {
    const details = element('details', '', 'bib-details');
    const summary = element('summary', 'BibTeX text');
    const field = element('textarea');
    field.readOnly = true;
    field.value = bibtex(entry);
    field.setAttribute('aria-label', `BibTeX for ${entry.title}`);
    details.append(summary, field);
    container.append(details);
    return { details, field };
  }

  function publication(entry) {
    const item = element('li');
    item.id = `pub-${entry.id}`;
    const meta = element('div', '', 'publication-meta');
    meta.append(element('p', String(entry.year ?? 'Undated'), 'publication-year'), element('span', entry.type));
    if (entry.selected) meta.append(element('span', 'Selected', 'publication-key'));

    const body = element('div');
    const href = entry.doi ? doiLink(entry.doi) : entry.url;
    const heading = element('h3');
    heading.append(link(entry.title, href));
    const authors = element('p', '', 'publication-authors');
    entry.authors.forEach((author, index) => {
      if (index > 0) authors.append(document.createTextNode(', '));
      authors.append(alias.test(author) ? element('strong', author) : document.createTextNode(author));
    });
    const volume = entry.volume ? `${entry.volume}${entry.issue ? `(${entry.issue})` : ''}` : '';
    const venue = [entry.venue, volume, entry.pages].filter(Boolean).join(', ');
    body.append(heading, authors, element('p', [venue, entry.note].filter(Boolean).join(' · '), 'publication-venue'));

    const actions = element('div', '', 'publication-actions');
    actions.append(link(entry.doi ? 'DOI ↗' : 'Source ↗', href));
    if (entry.related) actions.append(link(entry.related.label, entry.related.url));
    const copy = element('button', 'Copy BibTeX', 'quiet-button');
    copy.type = 'button';
    copy.setAttribute('aria-label', `Copy BibTeX for ${entry.title}`);
    actions.append(copy);
    body.append(actions);
    let fallback;
    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(bibtex(entry));
        copy.textContent = 'Copied';
        byId('clipboard-status').textContent = `Copied BibTeX for ${entry.title}.`;
      } catch {
        fallback ??= showBibTeX(entry, body);
        fallback.details.open = true;
        fallback.field.focus();
        fallback.field.select();
        byId('clipboard-status').textContent = 'BibTeX is selected and ready to copy.';
      }
    });
    item.append(meta, body);
    return item;
  }

  const selected = entries.filter((entry) => entry.selected);
  const strip = element('div', '', 'selected-strip');
  strip.append(element('h3', 'Selected work'));
  for (const id of ['tesema2026lgps', 'tesema2023audiovisual', 'shen2026pvaustralia']) {
    const entry = selected.find((record) => record.id === id);
    if (!entry) continue;
    const cell = element('div');
    cell.append(link(entry.title, `#pub-${entry.id}`), element('p', `${entry.venue}, ${entry.year}`));
    strip.append(cell);
  }
  if (strip.childElementCount > 1) byId('publication-highlight').append(strip);

  const search = byId('publication-search');
  const type = byId('publication-type');
  const year = byId('publication-year');
  const selectedOnly = byId('publication-selected');
  const reset = byId('publication-reset');
  const results = element('ol', '', 'publication-list');
  results.setAttribute('role', 'list');
  const empty = element('p', 'No publications match these filters.');
  byId('publications-content').replaceChildren(results, empty);
  for (const kind of [...new Set(entries.map((entry) => entry.type))].sort()) type.add(new Option(kind, kind));
  for (const value of new Set(entries.map((entry) => entry.year))) year.add(new Option(value ?? 'Undated', value ?? 'undated'));

  const records = entries.map((entry) => ({
    entry,
    row: publication(entry),
    words: normalise([entry.title, ...entry.authors, entry.venue, entry.doi, entry.topic, entry.year, 'Fiseha Berhanu Tesema'].join(' ')),
  }));
  results.append(...records.map(({ row }) => row));

  function filter() {
    const tokens = normalise(search.value).split(' ').filter(Boolean);
    let count = 0;
    for (const { entry, row, words } of records) {
      row.hidden = (type.value !== '' && entry.type !== type.value)
        || (year.value !== '' && String(entry.year ?? 'undated') !== year.value)
        || (selectedOnly.checked && !entry.selected)
        || !tokens.every((token) => words.includes(token));
      if (!row.hidden) count++;
    }
    empty.hidden = count > 0;
    byId('publication-count').textContent = `${count} of ${entries.length} publications`;
    reset.disabled = !(search.value || type.value || year.value || selectedOnly.checked);
  }

  function clear() {
    search.value = '';
    type.value = '';
    year.value = '';
    selectedOnly.checked = false;
    filter();
  }

  function revealCitation() {
    const id = location.hash.slice(1);
    if (!id.startsWith('pub-')) return;
    const row = byId(id);
    if (!row) return;
    if (row.hidden) clear();
    row.scrollIntoView({ block: 'start' });
  }

  search.addEventListener('input', filter);
  for (const control of [type, year, selectedOnly]) control.addEventListener('change', filter);
  reset.addEventListener('click', () => { clear(); search.focus(); });
  window.addEventListener('hashchange', revealCitation);
  document.addEventListener('click', (event) => {
    const anchor = event.target.closest('a[href^="#pub-"]');
    if (!anchor) return;
    const row = byId(anchor.hash.slice(1));
    if (row?.hidden) clear();
  });
  byId('publication-controls').hidden = false;
  byId('publication-results-bar').hidden = false;
  filter();
  revealCitation();
})();
