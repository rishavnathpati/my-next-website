import Link from 'next/link';
import { Clock } from '@/components/Clock';
import { PageIntro, Section } from '@/components/Section';
import { pageMetadata } from '@/lib/config/metadata';
import { faqs, services, steps } from '@/lib/data/services';
import { site } from '@/lib/data/site';

const description = 'Freelance Unity engineering: architecture, AI and voice pipelines, networking, XR, SDKs, and tooling.';

export const metadata = pageMetadata('Hire', description, '/hire');

export default function HirePage() {
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent('Project brief')}`;

  return (
    <>
      <PageIntro
        title="Freelance Unity engineering"
        facts={[
          ['Based', site.location],
          ['Local time', <Clock key="clock" />],
          ['Reply', 'Usually within a day'],
        ]}
      >
        <p className="lede">
          I take on Unity projects where the hard part is the system underneath: architecture, AI and voice pipelines,
          networking, XR, and the tools other developers build on.
        </p>
        <p className="mt-8">
          <a href={mailto} className="btn">
            Email a brief{' '}
            <span className="arr up" aria-hidden="true">
              ↗
            </span>
          </a>
        </p>
      </PageIntro>

      <Section label="Why hire me">
        <ul className="offer">
          <li data-reveal>
            <h3>Conversational AI in Unity</h3>
            <p>
              I have worked on Convai&rsquo;s Unity client since 2022: streaming speech, gRPC services, editor tooling
              for designers, and performance work for Quest-class hardware. The{' '}
              <Link href="/about" className="link">
                About page
              </Link>{' '}
              has the full history.
            </p>
          </li>
          <li data-reveal>
            <h3>Prototype to release</h3>
            <p>
              Before that I built mobile games in Unity, first at a studio and then freelance, where I took iOS and
              Android games from prototype to release.
            </p>
          </li>
          <li data-reveal>
            <h3>Written down</h3>
            <p>
              I write down what I build, including what doesn&rsquo;t work yet. The write-ups for{' '}
              <Link href="/projects/inkbed" className="link">
                Inkbed
              </Link>{' '}
              and{' '}
              <Link href="/projects/twenty-nine" className="link">
                Twenty Nine
              </Link>{' '}
              show how I document a system, and the rest are under{' '}
              <Link href="/projects" className="link">
                Projects
              </Link>
              .
            </p>
          </li>
        </ul>
      </Section>

      <Section label="Services">
        <ul className="offer">
          {services.map(({ title, description }) => (
            <li key={title} data-reveal>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section label="How it works">
        <ol className="cols four steps">
          {steps.map(({ title, description }) => (
            <li key={title} className="stack" data-reveal>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section label="Questions">
        <dl className="offer">
          {faqs.map(({ question, answer }) => (
            <div key={question} data-reveal>
              <dt>{question}</dt>
              <dd>{answer}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section label="Start">
        <a href={mailto} className="mail">
          {site.email}
        </a>
        <p className="body">
          Send a short brief: what the system has to do, the platforms you target, and your timeline. I usually reply
          within a day.
        </p>
      </Section>
    </>
  );
}
