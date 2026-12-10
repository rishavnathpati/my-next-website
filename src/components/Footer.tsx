import { site } from '@/lib/data/site';

export function Footer() {
  return (
    <footer className="wrap">
      <div className="foot">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <ul>
          {[...site.links, { label: 'RSS', href: '/feed.xml' }].map(({ label, href }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
