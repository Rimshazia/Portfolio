import { useEffect, useState } from 'react';

export const THEME_NAMES = { lavender: 'Lavender night', blush: 'Blush' };

export default function useTheme() {
  const [theme, setTheme] = useState(() =>
    document.documentElement.dataset.theme === 'blush' ? 'blush' : 'lavender',
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // Storage can be blocked (private mode); the toggle still works.
    }
  }, [theme]);

  const toggleTheme = () => {
    // Colors only ease while switching, so it never slows down other interactions.
    const root = document.documentElement;
    root.classList.add('theme-transition');
    window.setTimeout(() => root.classList.remove('theme-transition'), 500);
    setTheme((t) => (t === 'lavender' ? 'blush' : 'lavender'));
  };

  return { theme, toggleTheme };
}
