'use client';

import { useSyncExternalStore } from 'react';
import { site } from '@/lib/data/site';

const format = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: site.timeZone });

const subscribe = (update: () => void) => {
  const timer = setInterval(update, 10_000);
  return () => clearInterval(timer);
};

// The time where I am, so a visitor can tell whether I am likely to be awake.
// The server, and a page without scripts, shows the UTC offset instead.
export function Clock() {
  const time = useSyncExternalStore(
    subscribe,
    () => format.format(new Date()),
    () => '',
  );

  return time ? <span className="live">{time} IST</span> : site.utcOffset;
}
