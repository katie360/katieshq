(() => {
  const toggle = document.getElementById('darkModeToggle');
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  let preference = null;
  try {
    preference = localStorage.getItem('darkMode');
  } catch {
    // Theme switching still works when storage is unavailable.
  }

  const applyTheme = () => {
    const dark = preference === null ? systemTheme.matches : preference === 'enabled';
    document.body.classList.toggle('dark-mode', dark);
    toggle.setAttribute('aria-pressed', String(dark));
  };

  applyTheme();
  systemTheme.addEventListener('change', applyTheme);
  toggle.addEventListener('click', () => {
    preference = document.body.classList.contains('dark-mode') ? 'disabled' : 'enabled';
    applyTheme();
    try {
      localStorage.setItem('darkMode', preference);
    } catch {
      // Keep the selected theme for the current page.
    }
  });
})();
