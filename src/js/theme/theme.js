'use strict';

export function theme() {
  const checkboxes = document.querySelectorAll('.switch-theme__input');

  if (!checkboxes.length) return;

  const getSavedTheme = () => {
    try {
      return localStorage.getItem('theme');
    } catch {
      return null;
    }
  };

  const applyTheme = themeName => {
    const isDark = themeName === 'theme-dark';

    document.documentElement.classList.toggle('theme-dark', isDark);
    document.documentElement.classList.toggle('root', !isDark);

    checkboxes?.forEach(checkbox => {
      checkbox.checked = !isDark;
    });

    try {
      localStorage.setItem('theme', themeName);
    } catch {
      // ignore errore
    }
  };

  const initialTheme = getSavedTheme() === 'theme-dark' ? 'theme-dark' : 'root';
  applyTheme(initialTheme);

  checkboxes?.forEach(checkbox => {
    checkbox.addEventListener('change', () => {
      applyTheme(checkbox.checked ? 'root' : 'theme-dark');
    });

    checkbox.addEventListener('keydown', e => {
      if (e.code === 'Enter') {
        e.preventDefault();
        checkbox.checked = !checkbox.checked;
        checkbox.dispatchEvent(new Event('change'));
      }
    });
  });
}
