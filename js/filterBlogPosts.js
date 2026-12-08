const archive = document.querySelector('[data-journal-archive]');
const form = archive.querySelector('form');
const query = form.elements.q;
const topic = form.elements.topic;
const sort = form.elements.sort;
const results = archive.querySelector('#archive-results');
const status = archive.querySelector('[role="status"]');
const pagination = archive.querySelector('.journal-archive-pagination');
const previous = pagination.querySelector('[data-archive-prev]');
const next = pagination.querySelector('[data-archive-next]');
const pageLabel = pagination.querySelector('[data-archive-page]');
const pageSize = 7;

const normalize = text => text.normalize('NFKD').replace(/\p{Mark}/gu, '').toLowerCase().trim();
const entries = [...results.querySelectorAll('article')].map(node => ({
  node,
  topic: node.dataset.topic,
  tags: node.dataset.tags.split('|').filter(Boolean).map(normalize),
  text: normalize(node.textContent + ' ' + node.dataset.tags),
}));

const params = new URLSearchParams(location.search);
query.value = params.get('q') || '';
topic.value = params.get('topic') || '';
if (topic.selectedIndex < 0) topic.value = '';
sort.value = params.get('sort') === 'oldest' ? 'oldest' : 'newest';
let tag = params.get('tag') || '';
let page = Math.max(1, Number.parseInt(params.get('page'), 10) || 1);
let renderedSort = 'newest';

function render() {
  const terms = normalize(query.value).split(/\s+/).filter(Boolean);
  const activeTag = normalize(tag);
  const ordered = sort.value === 'oldest' ? [...entries].reverse() : entries;
  const matching = ordered.filter(entry =>
    (!topic.value || entry.topic === topic.value) &&
    (!activeTag || entry.tags.includes(activeTag)) &&
    terms.every(term => entry.text.includes(term))
  );
  const pageCount = Math.max(1, Math.ceil(matching.length / pageSize));
  page = Math.min(page, pageCount);
  const visible = new Set(matching.slice((page - 1) * pageSize, page * pageSize));

  ordered.forEach(entry => {
    entry.node.hidden = !visible.has(entry);
  });
  if (sort.value !== renderedSort) {
    results.append(...ordered.map(entry => entry.node));
    renderedSort = sort.value;
  }
  const count = matching.length;
  const qualifier = activeTag ? ` tagged “${tag}”` : '';
  status.textContent = count
    ? `${count} ${count === 1 ? 'article' : 'articles'}${qualifier}`
    : `No articles found${qualifier}. Try changing or resetting your filters.`;
  pagination.hidden = pageCount <= 1;
  previous.disabled = page <= 1;
  next.disabled = page >= pageCount;
  pageLabel.textContent = `Page ${page} of ${pageCount}`;

  const values = { q: query.value.trim(), topic: topic.value, sort: sort.value === 'oldest' ? 'oldest' : '',
                   tag, page: page > 1 ? String(page) : '' };
  for (const [key, value] of Object.entries(values)) {
    if (value) params.set(key, value);
    else params.delete(key);
  }
  const url = new URL(location.href);
  url.search = params.toString();
  if (url.href !== location.href) history.replaceState(history.state, '', url);
}

const filter = () => {
  page = 1;
  render();
};

form.hidden = false;
form.addEventListener('submit', event => {
  event.preventDefault();
  filter();
});
form.addEventListener('input', filter);
form.addEventListener('reset', () => {
  tag = '';
  queueMicrotask(filter);
});
results.addEventListener('click', event => {
  const link = event.target.closest('[data-archive-tag]');
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  tag = link.dataset.archiveTag;
  filter();
  query.focus();
});
for (const [button, increment] of [[previous, -1], [next, 1]]) {
  button.addEventListener('click', () => {
    page += increment;
    render();
    status.textContent += ` · ${pageLabel.textContent}`;
    results.querySelector('article:not([hidden]) h2 a')?.focus();
  });
}
render();
