const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const site = path.resolve(__dirname, '../site');
require(path.join(site, 'publications-data.js'));
require(path.join(site, 'bibliography.js'));
const { bibtex, order } = globalThis.academicBibliography;
const publications = order(globalThis.academicPublications);
const ids = new Set();
const dois = new Set();
for (const record of publications) {
  assert(record.id && !ids.has(record.id), `Duplicate or missing key: ${record.id}`);
  assert(record.title && record.type && record.venue && record.evidence.startsWith('https://'), record.id);
  assert(record.authors.some((author) => /Fiseha/i.test(author)), `Missing profile author: ${record.id}`);
  ids.add(record.id);
  if (record.doi) {
    const doi = record.doi.toLowerCase();
    assert(/^10\.\d{4,9}\/\S+$/.test(doi) && !dois.has(doi), `Duplicate or invalid DOI: ${doi}`);
    dois.add(doi);
  } else {
    assert(record.url?.startsWith('https://'), `Missing canonical link: ${record.id}`);
  }
}
fs.writeFileSync(path.join(site, 'publications.json'), `${JSON.stringify({ author: 'Fiseha Berhanu Tesema', orcid: '0000-0002-7472-4007', publications }, null, 2)}\n`);
fs.writeFileSync(path.join(site, 'publications.bib'), `${publications.map(bibtex).join('\n\n')}\n`);
console.log(`Exported ${publications.length} citations (${dois.size} with DOIs).`);
