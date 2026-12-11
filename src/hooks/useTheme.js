import { useEffect } from 'react';
import { useLocalStorage } from './useLocalStorage';

export function useTheme() {
  const [theme, setTheme] = useLocalStorage('uslub_theme_v2', { t: 'auto' }, 'uslub_T2');

  useEffect(() => {
    const root = document.documentElement;
    const apply = (mode) => {
      const isDark =
        mode === 'dark' ||
        (mode === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches);
      root.classList.toggle('dark', isDark);
    };

    apply(theme.t);

    if (theme.t === 'auto') {
      const mq = window.matchMedia('(prefers-color-scheme: dark)');
      const onChange = () => apply('auto');
      mq.addEventListener('change', onChange);
      return () => mq.removeEventListener('change', onChange);
    }
  }, [theme.t]);

  return [theme, setTheme];
}
