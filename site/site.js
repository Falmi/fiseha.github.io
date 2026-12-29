(() => {
  'use strict';

  const profile = window.academicProfile;
  if (!profile) return;

  const byId = (id) => document.getElementById(id);
  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function safeHref(value, allowEmail = false) {
    if (typeof value !== 'string') return '';
    const url = value.trim();
    if (/^https?:\/\/[^/\s]+/i.test(url) || /^\.\/assets\/[\w./%-]+$/i.test(url) || /^#[\w-]+$/.test(url)) return url;
    if (allowEmail && /^mailto:[^\s@?]+@[^\s@?]+$/i.test(url)) return url;
    return '';
  }

  function anchor(label, href) {
    const node = element('a', label);
    node.href = href;
    return node;
  }

  function loadImage(asset, onLoad) {
    const src = safeHref(asset?.src);
    if (!src || !asset.alt?.trim()) return;
    const image = element('img');
    image.alt = asset.alt;
    image.addEventListener('load', () => onLoad(image), { once: true });
    image.src = src;
  }

  if (profile.name?.trim()) {
    const name = byId('profile-name');
    name.textContent = profile.name;
    name.classList.add('populated');
    byId('footer-name').textContent = profile.name;
    document.title = `${profile.name} | Computer Science`;
  }
  const affiliation = [profile.title, profile.institution].filter(Boolean);
  if (affiliation.length) byId('affiliation').replaceChildren(...affiliation.map((line) => element('span', line)));
  if (profile.biography?.length) {
    byId('biography').replaceChildren(...profile.biography.map((paragraph) => element('p', paragraph)));
  }
  loadImage(profile.portrait, (image) => {
    byId('portrait-art').replaceWith(image);
    const caption = byId('portrait-caption');
    caption.textContent = profile.portrait.credit || '';
    caption.hidden = !profile.portrait.credit;
  });

  const research = (profile.research ?? []).filter((entry) => entry.title);
  if (research.length) {
    const list = element('ul', '', 'research-list');
    for (const entry of research) {
      const item = element('li');
      const statusClass = entry.status === 'Emerging' ? 'theme-status emerging' : 'theme-status';
      item.append(element('span', entry.status, statusClass));
      const detail = element('div');
      detail.append(element('h3', entry.title));
      if (entry.description) detail.append(element('p', entry.description));
      const href = safeHref(entry.url);
      if (href && entry.evidenceLabel) {
        const evidence = anchor(entry.evidenceLabel, href);
        evidence.className = 'theme-evidence';
        detail.append(evidence);
      }
      item.append(detail);
      loadImage(entry.figure, (image) => {
        const figure = element('figure');
        figure.append(image);
        if (entry.figure.caption) figure.append(element('figcaption', entry.figure.caption));
        item.append(figure);
      });
      list.append(item);
    }
    const researchContent = byId('research-content');
    researchContent.replaceChildren(list);
  }

  for (const key of ['projects', 'teaching', 'news', 'service']) {
    const list = element('ul', '', 'evidence-list');
    for (const entry of profile[key] ?? []) {
      const item = element('li');
      const heading = element('h3', entry.title);
      const href = safeHref(entry.url);
      if (href) heading.replaceChildren(anchor(entry.title, href));
      if (entry.date) {
        const time = element('time', entry.dateLabel);
        time.dateTime = entry.date;
        item.append(time);
      }
      item.append(heading);
      if (entry.description) item.append(element('p', entry.description));
      list.append(item);
    }
    if (list.childElementCount) byId(`${key}-content`).replaceChildren(list);
  }

  const menu = document.querySelector('.site-menu');
  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) menu.open = false;
  });
  menu.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !menu.open) return;
    menu.open = false;
    menu.querySelector('summary').focus();
  });

  const cv = safeHref(profile.cv);
  if (cv) byId('cv-content').replaceChildren(anchor('View CV (PDF)', cv));

  const links = element('ul', '', 'profile-links');
  for (const link of profile.links ?? []) {
    const href = safeHref(link.url, true);
    if (!link.label || !href) continue;
    const item = element('li');
    item.append(anchor(link.label, href));
    links.append(item);
  }
  if (links.childElementCount) byId('contact-content').replaceChildren(links);
})();
