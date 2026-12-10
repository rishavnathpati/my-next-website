'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

// Elements marked `data-reveal` fade up the first time they scroll into view. Only elements
// below the fold are hidden, and only once this script runs, so nothing on screen flickers
// and a page without scripts shows everything. The styles are in globals.css.
export function Reveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach(({ target }, i) => {
            const element = target as HTMLElement;
            // Elements that arrive together fade in one after another.
            element.style.setProperty('--i', String(Math.min(i, 6)));
            element.dataset.reveal = '';
            observer.unobserve(element);
          });
      },
      { rootMargin: '0px 0px -8% 0px' },
    );

    document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((element) => {
      if (element.getBoundingClientRect().top > innerHeight) {
        element.dataset.reveal = 'wait';
        observer.observe(element);
      }
    });

    // Keyboard focus can land on a link before its row has scrolled far enough to reveal.
    // Show the row at once, so the focused link is never invisible.
    const focus = (event: FocusEvent) => {
      let element = (event.target as Element).closest<HTMLElement>('[data-reveal="wait"]');
      while (element) {
        element.removeAttribute('data-reveal');
        observer.unobserve(element);
        element = element.closest<HTMLElement>('[data-reveal="wait"]');
      }
    };
    document.addEventListener('focusin', focus);

    return () => {
      observer.disconnect();
      document.removeEventListener('focusin', focus);
    };
  }, [pathname]);

  return null;
}
