import { getDataFromLS, setDataToLs, LS_KEYS } from './local-storage-api';
import refs from './refs';

const { bodyEl, toggleThemeBtnEl } = refs;

const themeClasses = {
  light: 'theme-light',
  dark: 'theme-dark',
};

initThemeState();

//!======================================================
toggleThemeBtnEl.addEventListener('click', () => {
  toggleTheme();
});

window
  .matchMedia('(prefers-color-scheme: dark)')
  .addEventListener('change', e => {
    const newTheme = e.matches ? themeClasses.dark : themeClasses.light;
    toggleThemeClass(newTheme);
    setDataToLs(LS_KEYS.theme, newTheme);
  });

//!======================================================
function initThemeState() {
  const { dark, light } = themeClasses;
  const data = getDataFromLS(LS_KEYS.theme, '');

  try {
    if (data && typeof data === 'string') {
      const isDark = data === dark;
      const themeClass = isDark ? dark : light;

      toggleThemeClass(themeClass);
    } else {
      const prefersDark = window.matchMedia(
        '(prefers-color-scheme: dark)'
      ).matches;
      const themeClass = prefersDark ? dark : light;
      toggleThemeClass(themeClass);
    }
  } catch (error) {
    console.warn('Failed to parse LS or restore form state', error);
  }
}

function toggleTheme() {
  const { dark, light } = themeClasses;
  const isDarkTheme = bodyEl.classList.contains(dark);
  const newTheme = isDarkTheme ? light : dark;

  toggleThemeClass(newTheme);
  setDataToLs(LS_KEYS.theme, newTheme);
}

function toggleThemeClass(themeClass) {
  Object.values(themeClasses).forEach(cls => bodyEl.classList.remove(cls));
  bodyEl.classList.add(themeClass);
}
