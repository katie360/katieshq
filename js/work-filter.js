const workIndex = document.querySelector('[data-work-index]');
const filterBar = workIndex.querySelector('.portfolio-filters');
const filterButtons = [...filterBar.querySelectorAll('[data-work-filter]')];
const groups = [...workIndex.querySelectorAll('[data-work-group]')].map(section => ({
  section,
  projects: [...section.querySelectorAll('[data-work-categories]')],
}));
const status = workIndex.querySelector('.portfolio-filter-status');

filterBar.hidden = false;
filterBar.addEventListener('click', event => {
  const selected = event.target.closest('[data-work-filter]');
  if (!selected || selected.getAttribute('aria-pressed') === 'true') return;

  const category = selected.dataset.workFilter;
  let visible = 0;
  filterButtons.forEach(button => button.setAttribute('aria-pressed', String(button === selected)));
  groups.forEach(({ section, projects }) => {
    let groupCount = 0;
    projects.forEach(project => {
      const matches = category === 'all' || project.dataset.workCategories.split(' ').includes(category);
      project.hidden = !matches;
      if (matches) groupCount++;
    });
    section.hidden = groupCount === 0;
    visible += groupCount;
  });
  status.textContent = visible === 1 ? '1 project shown' : `${visible} projects shown`;
});
