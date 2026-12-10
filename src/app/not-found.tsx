import Link from 'next/link';
import { PageIntro } from '@/components/Section';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <PageIntro title="Page not found" facts={[['Error', '404']]}>
      <p className="lede">
        This page does not exist. Try the{' '}
        <Link href="/" className="link">
          home page
        </Link>
        , the{' '}
        <Link href="/projects" className="link">
          projects
        </Link>{' '}
        or the{' '}
        <Link href="/blog" className="link">
          blog
        </Link>
        .
      </p>
    </PageIntro>
  );
}
