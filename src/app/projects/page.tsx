import { ProjectIndex } from '@/components/Listing';
import { PageIntro, Section } from '@/components/Section';
import { pageMetadata } from '@/lib/config/metadata';
import { getProjects } from '@/lib/content';

const description =
  'Things I have built: my own apps and tools, work on conversational AI and XR, games, machine-learning projects, and research.';

export const metadata = pageMetadata('Projects', description, '/projects');

// The order the groups appear in. A group not listed here is added at the end.
const groupOrder = [
  'Apps and tools',
  'Experiments',
  'Conversational AI and XR',
  'Games',
  'Machine learning',
  'Publications',
];

export default function ProjectsPage() {
  const projects = getProjects();
  const groups = [...new Set([...groupOrder, ...projects.map((project) => project.group)])].filter((group) =>
    projects.some((project) => project.group === group),
  );
  const years = projects.map((project) => project.year).sort();

  return (
    <>
      <PageIntro
        title="Projects"
        facts={[
          ['Entries', projects.length],
          ['Years', `${years[0]}–${years.at(-1)}`],
          ['Groups', groups.length],
        ]}
      >
        <p className="lede">{description}</p>
        <p className="body">
          The 2026 apps, tools, and experiments are personal prototypes. I built them with AI coding agents, and each
          write-up says what works and what is still untested.
        </p>
      </PageIntro>

      {groups.map((group, i) => (
        <Section key={group} label={group} tight>
          {/* Only the first group shows the column names; the columns are the same in all of them. */}
          <ProjectIndex projects={projects.filter((project) => project.group === group)} head={i === 0} />
        </Section>
      ))}
    </>
  );
}
