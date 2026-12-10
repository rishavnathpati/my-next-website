import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Contents, Mdx } from '@/components/mdx';
import { PageIntro, Section } from '@/components/Section';
import { pageMetadata } from '@/lib/config/metadata';
import { getPosts } from '@/lib/content';
import { formatDate } from '@/lib/formatters';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPosts().find((item) => item.slug === slug);
  if (!post) return {};

  const metadata = pageMetadata(post.title, post.excerpt, `/blog/${slug}`, post.image, post.imageAlt);
  return {
    ...metadata,
    openGraph: { ...metadata.openGraph, type: 'article', publishedTime: post.date },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const posts = getPosts();
  const index = posts.findIndex((item) => item.slug === slug);
  if (index < 0) notFound();

  const post = posts[index];
  // Posts are sorted newest first, so the next one in the list was written earlier.
  const earlier = posts[index + 1];

  return (
    <article>
      <PageIntro
        title={post.title}
        back={{ href: '/blog', label: 'Blog' }}
        image={post.image}
        imageAlt={post.imageAlt}
        facts={[
          [
            'Published',
            <time key="date" dateTime={post.date}>
              {formatDate(post.date)}
            </time>,
          ],
          ['Reading time', `${post.minutes} min`],
        ]}
      >
        <p className="lede">{post.excerpt}</p>
      </PageIntro>

      <Section rail={<Contents source={post.content} />}>
        <div className="prose">
          <Mdx source={post.content} />
        </div>
      </Section>

      {earlier && (
        <Section rail={<p className="mono muted">Earlier post</p>}>
          <Link href={`/blog/${earlier.slug}`} className="mail">
            {earlier.title}{' '}
            <span className="arr" aria-hidden="true">
              →
            </span>
          </Link>
          <p className="body">{earlier.excerpt}</p>
        </Section>
      )}
    </article>
  );
}
