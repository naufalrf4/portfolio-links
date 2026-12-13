import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

export function ThemeToggler() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    setIsDark(document.documentElement.dataset.theme !== 'light');
  }, []);

  function toggleTheme() {
    const next = isDark ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    setIsDark(next === 'dark');
    try {
      localStorage.setItem('theme', next);
    } catch {
      // The theme still applies when storage is unavailable.
    }
  }

  const Icon = isDark ? Sun : Moon;
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle theme"
      aria-pressed={!isDark}
      className="inline-flex size-11 shrink-0 items-center justify-center shape-inner text-text-primary hover:text-teal active:bg-bg-elevated"
    >
      <Icon size={20} aria-hidden="true" />
    </button>
  );
}
