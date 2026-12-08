const article = document.querySelector('[data-journal-article]');
const prose = article.querySelector('.journal-prose');
const contents = article.querySelector('.journal-contents');
const headings = [...prose.querySelectorAll('h2[id]')];
const wordCount = prose.textContent.trim().split(/\s+/).length;

if (headings.length >= 5 && wordCount >= 700) {
  const list = contents.querySelector('ol');
  for (const heading of headings) {
    const item = document.createElement('li');
    const link = document.createElement('a');
    link.href = location.pathname + '#' + encodeURIComponent(heading.id);
    link.textContent = heading.textContent.trim();
    item.append(link);
    list.append(item);
  }
  contents.hidden = false;
}

for (const table of prose.querySelectorAll('table')) {
  const wrapper = document.createElement('div');
  wrapper.className = 'journal-table-scroll';
  wrapper.tabIndex = 0;
  wrapper.setAttribute('role', 'region');
  wrapper.setAttribute('aria-label', table.caption?.textContent.trim() || 'Article table');
  table.before(wrapper);
  wrapper.append(table);
}

for (const script of prose.querySelectorAll('script[type^="math/tex"]')) {
  const display = script.type.includes('mode=display');
  script.replaceWith(document.createTextNode(display
    ? `\\[${script.textContent}\\]`
    : `\\(${script.textContent}\\)`));
}

const copyLink = article.querySelector('.journal-copy-link');
const copyStatus = article.querySelector('.journal-copy-status');
if (navigator.clipboard?.writeText) {
  for (const block of prose.querySelectorAll('pre > code')) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'journal-copy-code';
    button.textContent = 'Copy code';
    block.parentElement.before(button);
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(block.textContent);
        button.textContent = 'Copied';
      } catch {
        button.textContent = 'Copy failed';
      }
    });
  }

  copyLink.hidden = false;
  copyLink.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(location.origin + location.pathname);
      copyStatus.textContent = 'Article link copied.';
    } catch {
      copyStatus.textContent = 'Could not copy. You can copy the address from your browser.';
    }
  });
}
