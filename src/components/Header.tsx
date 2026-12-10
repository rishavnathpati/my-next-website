import Link from 'next/link';
import { getPosts } from '@/lib/content';
import { site } from '@/lib/data/site';
import { Nav } from './Nav';

export function Header() {
  return (
    <header className="top">
      <div className="wrap top-in">
        <Link href="/" className="brand">
          {site.name}
        </Link>
        <Nav blog={getPosts().length > 0} />
        <a href={`mailto:${site.email}`} className="btn">
          Email{' '}
          <span className="arr up" aria-hidden="true">
            ↗
          </span>
        </a>
      </div>
    </header>
  );
}
