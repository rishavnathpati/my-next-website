import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Contents, Mdx } from '@/components/mdx';
import { Facts, PageIntro, Section } from '@/components/Section';
import { pageMetadata } from '@/lib/config/metadata';
import { getProjects } from '@/lib/content';

type Props = { params: Promise<{ slug: string }> };

// Only projects with a write-up get a page; the rest link straight out from the list.
const getPages = () => getProjects().filter((project) => project.content);

export const dynamicParams = false;

export function generateStaticParams() {
  return getPages().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getPages().find((item) => item.slug === slug);
  return project
    ? pageMetadata(project.title, project.summary, `/projects/${slug}`, project.image, project.imageAlt)
    : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const pages = getPages();
  const index = pages.findIndex((item) => item.slug === slug);
  if (index < 0) notFound();

  const project = pages[index];
  const next = pages[(index + 1) % pages.length];
  const links = [project.url, project.repo].filter((href) => href !== undefined);

  return (
    <article>
      <PageIntro
        title={project.title}
        back={{ href: '/projects', label: 'Projects' }}
        image={project.image}
        imageAlt={project.imageAlt}
        facts={[
          ['Year', project.year],
          ...(project.kind ? [['Kind', project.kind] as [string, string]] : []),
          ...(project.status ? [['Status', project.status] as [string, string]] : []),
        ]}
      >
        <p className="lede">{project.summary}</p>
        {links.length > 0 && (
          <ul className="links">
            {links.map((href) => (
              <li key={href}>
                <a href={href} className="link">
                  {new URL(href).hostname.replace(/^www\./, '')}{' '}
                  <span className="arr up" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </PageIntro>

      <Section
        rail={
          <>
            <Facts items={[['Built with', project.stack.join(', ')]]} />
            <Contents source={project.content} />
          </>
        }
      >
        <div className="prose">
          <Mdx source={project.content} />
        </div>
      </Section>

      <Section rail={<p className="mono muted">Next project</p>}>
        <Link href={`/projects/${next.slug}`} className="mail">
          {next.title}{' '}
          <span className="arr" aria-hidden="true">
            →
          </span>
        </Link>
        <p className="body">{next.summary}</p>
      </Section>
    </article>
  );
}
