'use client';

import { useSyncExternalStore } from 'react';

const system = '(prefers-color-scheme: dark)';

// A saved choice sits on <html data-theme> (set before paint in layout.tsx).
// Without one, the page follows the system setting.
function isDark() {
  const chosen = document.documentElement.dataset.theme;
  return chosen ? chosen === 'dark' : matchMedia(system).matches;
}

function subscribe(onChange: () => void) {
  const media = matchMedia(system);
  const observer = new MutationObserver(onChange);
  media.addEventListener('change', onChange);
  observer.observe(document.documentElement, { attributeFilter: ['data-theme'] });
  return () => {
    media.removeEventListener('change', onChange);
    observer.disconnect();
  };
}

function toggle() {
  const next = isDark() ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  try {
    localStorage.setItem('theme', next);
  } catch {
    // Storage can be blocked; the choice then lasts until the page is left.
  }
}

export function ThemeToggle() {
  // Unknown on the server, so aria-pressed is filled in after hydration.
  const dark = useSyncExternalStore(subscribe, isDark, () => undefined);

  return (
    <button type="button" className="btn theme" aria-label="Dark mode" aria-pressed={dark} onClick={toggle}>
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
        <circle cx="8" cy="8" r="6.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8 1.75a6.25 6.25 0 0 1 0 12.5z" fill="currentColor" />
      </svg>
    </button>
  );
}
