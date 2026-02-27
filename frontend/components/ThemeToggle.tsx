
import React, { useEffect, useState } from 'react';
import { Theme } from '../types';

export const ThemeToggle: React.FC = () => {
  const [theme, setTheme] = useState<Theme>(
    (localStorage.getItem('theme') as Theme) || Theme.LIGHT
  );

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === Theme.DARK) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <button
      onClick={() => setTheme(theme === Theme.LIGHT ? Theme.DARK : Theme.LIGHT)}
      className="p-1 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
      title="Temayı Değiştir"
    >
      <i className="material-icons text-lg">
        {theme === Theme.LIGHT ? 'dark_mode' : 'light_mode'}
      </i>
    </button>
  );
};
