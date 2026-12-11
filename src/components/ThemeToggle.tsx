'use client';

import { useSyncExternalStore, type MouseEvent } from 'react';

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

function save(theme: string) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem('theme', theme);
  } catch {
    // Storage can be blocked; the choice then lasts until the page is left.
  }
}

function toggle(event: MouseEvent<HTMLButtonElement>) {
  const next = isDark() ? 'light' : 'dark';
  const html = document.documentElement;
  if (!('startViewTransition' in document)) {
    save(next);
    return;
  }

  // The new theme grows out of the button in a circle until it covers the window.
  // With reduced motion asked for, it fades in instead, as the system's own setting does.
  const box = event.currentTarget.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pseudoElement = '::view-transition-new(root)';

  html.dataset.switching = '';
  const transition = document.startViewTransition(() => save(next));
  transition.ready
    .then(() =>
      reduce
        ? html.animate({ opacity: [0, 1] }, { duration: 400, easing: 'ease', pseudoElement })
        : html.animate(
            { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
            { duration: 650, easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)', pseudoElement },
          ),
    )
    .catch(() => {}); // Skipped by a second click; the theme is still saved.
  transition.finished.finally(() => delete html.dataset.switching);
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
