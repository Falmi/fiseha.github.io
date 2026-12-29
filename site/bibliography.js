{
  const typeNames = {
    'Journal article': 'article', 'Conference paper': 'inproceedings',
    'Book chapter': 'incollection', 'Thesis': 'mastersthesis',
  };
  const texEscapes = { '\\': '\\textbackslash{}', '&': '\\&', '%': '\\%', '#': '\\#', '_': '\\_', '$': '\\$', '{': '\\{', '}': '\\}' };
  const escapeTeX = (text) => String(text).replace(/[\\&%#_${}]/g, (char) => texEscapes[char]);
  const doiLink = (doi) => `https://doi.org/${doi.split('/').map(encodeURIComponent).join('/')}`;

  function bibtex(entry) {
    const venueField = {
      'Journal article': 'journal', 'Conference paper': 'booktitle', 'Book chapter': 'booktitle',
      'Thesis': 'school', 'Preprint': 'howpublished', 'Professional article': 'howpublished', 'Dataset': 'howpublished',
    }[entry.type];
    const fields = {
      title: `{${escapeTeX(entry.title)}}`,
      author: entry.authors.map(escapeTeX).join(' and '),
    };
    if (venueField) fields[venueField] = escapeTeX(entry.venue);
    for (const [name, value] of Object.entries({ year: entry.year, volume: entry.volume, number: entry.issue, pages: entry.pages?.replace(/–/g, '--'), publisher: entry.publisher, doi: entry.doi, url: entry.url, note: entry.note })) {
      if (value) fields[name] = ['doi', 'url'].includes(name) ? String(value) : escapeTeX(value);
    }
    const lines = Object.entries(fields).map(([name, value]) => `  ${name} = {${value}}`);
    return `@${typeNames[entry.type] ?? 'misc'}{${entry.id},\n${lines.join(',\n')}\n}`;
  }

  function order(entries) {
    return [...entries].sort((a, b) => (b.year ?? 0) - (a.year ?? 0) || a.title.localeCompare(b.title));
  }

  globalThis.academicBibliography = { bibtex, doiLink, order };
}
