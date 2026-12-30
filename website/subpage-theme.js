(() => {
  const THEME_KEY = 'kp-theme';
  const isZh = document.documentElement.lang.toLowerCase().startsWith('zh');
  const themeBtn = document.getElementById('theme-toggle');
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const mqlDark = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  const getSavedTheme = () => {
    try {
      const v = localStorage.getItem(THEME_KEY);
      return v === 'dark' || v === 'light' ? v : null;
    } catch {
      return null;
    }
  };

  const applyTheme = (theme, persist = false) => {
    const mode = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.dataset.theme = mode;
    if (themeMeta) {
      themeMeta.setAttribute('content', mode === 'dark' ? '#000000' : '#ffffff');
    }
    if (themeBtn) {
      themeBtn.setAttribute('aria-pressed', String(mode === 'dark'));
      const label = mode === 'dark'
        ? (isZh ? '切换为浅色模式' : 'Switch to light mode')
        : (isZh ? '切换为深色模式' : 'Switch to dark mode');
      themeBtn.setAttribute('aria-label', label);
      themeBtn.setAttribute('title', label);
    }
    if (persist) {
      try {
        localStorage.setItem(THEME_KEY, mode);
      } catch {
        // ignore storage restrictions
      }
    }
  };

  const initialTheme = getSavedTheme()
    || (document.documentElement.dataset.theme === 'dark' || document.documentElement.dataset.theme === 'light'
      ? document.documentElement.dataset.theme
      : (mqlDark && mqlDark.matches ? 'dark' : 'light'));
  applyTheme(initialTheme, false);

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme(next, true);
    });
  }
  if (mqlDark && mqlDark.addEventListener) {
    mqlDark.addEventListener('change', (e) => {
      if (!getSavedTheme()) {
        applyTheme(e.matches ? 'dark' : 'light', false);
      }
    });
  }
})();
