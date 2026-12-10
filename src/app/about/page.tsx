import Link from 'next/link';
import { Clock } from '@/components/Clock';
import { TimeIndex } from '@/components/Listing';
import { PageIntro, Section } from '@/components/Section';
import { pageMetadata } from '@/lib/config/metadata';
import { about } from '@/lib/data/about';
import { education, experience } from '@/lib/data/experience';
import { site } from '@/lib/data/site';
import { skillGroups } from '@/lib/data/skills';

export const metadata = pageMetadata(
  'About',
  'Software engineer at Convai, working mostly in Unity and C# on real-time interaction and embodied characters. Experience, education, and skills.',
  '/about',
);

export default function AboutPage() {
  const [job] = experience;

  return (
    <>
      <PageIntro
        title="About"
        facts={[
          ['Now', `${job.title}, ${job.company}`],
          ['Based', site.location],
          ['Local time', <Clock key="clock" />],
        ]}
      >
        <p className="pos">{about.headline}</p>
      </PageIntro>

      <Section label="Background">
        <div className="cols">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Section>

      <Section label="Experience">
        <TimeIndex
          heads={['Period', 'Role', 'Work']}
          items={experience.map(({ period, title, company, location, description }) => ({
            period,
            title,
            sub: `${company}, ${location}`,
            body: (
              <ul className="pts">
                {description.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            ),
          }))}
        />
      </Section>

      <Section label="Education">
        <TimeIndex
          heads={['Period', 'Course', 'Notes']}
          items={education.map(({ period, degree, institution, location, description }) => ({
            period,
            title: degree,
            sub: `${institution}, ${location}`,
            body: description,
          }))}
        />
      </Section>

      <Section label="Skills">
        <div className="cols four">
          {skillGroups.map(({ title, skills }) => (
            <div key={title} className="stack" data-reveal>
              <h3>{title}</h3>
              <ul>
                {skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section label="Contact">
        <a href={`mailto:${site.email}`} className="mail">
          {site.email}
        </a>
        <p className="body">
          Or see{' '}
          <Link href="/hire" className="link">
            what I take on as freelance work
          </Link>
          .
        </p>
      </Section>
    </>
  );
}
