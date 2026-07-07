import { useEffect, useState } from 'react';

const storageKey = 'portfolio-theme';

export function useTheme(copy) {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') {
      return 'dark';
    }

    const storedTheme = window.localStorage.getItem(storageKey);

    if (storedTheme === 'light' || storedTheme === 'dark') {
      return storedTheme;
    }

    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  });

  useEffect(() => {
    const themeMeta = document.querySelector("meta[name='theme-color']");

    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem(storageKey, theme);

    if (themeMeta) {
      themeMeta.setAttribute('content', theme === 'light' ? '#f7f8fb' : '#101114');
    }
  }, [theme]);

  const isLight = theme === 'light';

  return {
    theme,
    isLight,
    icon: isLight ? 'bx-sun' : 'bx-moon',
    ariaLabel: isLight ? copy.theme.useDark : copy.theme.useLight,
    toggleTheme: () => setTheme((current) => (current === 'light' ? 'dark' : 'light')),
  };
}
