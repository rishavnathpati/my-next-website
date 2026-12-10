import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

// Blog posts and project write-ups are MDX files under src/content. The file name is the URL slug.

export interface Post {
  slug: string;
  title: string;
  date: string; // YYYY-MM-DD
  excerpt: string;
  image?: string;
  imageAlt?: string;
  minutes: number;
  content: string;
}

export interface Project {
  slug: string;
  title: string;
  summary: string;
  year: string;
  group: string;
  stack: string[];
  kind?: string;
  status?: string;
  url?: string;
  repo?: string;
  featured: boolean;
  image?: string;
  imageAlt?: string;
  content: string;
  // Where the title links to: the write-up if there is one, else wherever the project lives online.
  href?: string;
}

function readFiles(folder: string) {
  const directory = path.join(process.cwd(), 'src/content', folder);
  // Git does not keep an empty folder, so a section with no files yet has no folder either.
  if (!fs.existsSync(directory)) return [];
  return fs
    .readdirSync(directory)
    .filter((name) => name.endsWith('.mdx'))
    .map((name) => {
      const { data, content } = matter(fs.readFileSync(path.join(directory, name), 'utf8'));
      const require = (field: string) => {
        if (data[field] === undefined || data[field] === '') {
          throw new Error(`src/content/${folder}/${name}: frontmatter is missing "${field}"`);
        }
      };
      return { slug: name.replace(/\.mdx$/, ''), data, content: content.trim(), require };
    });
}

// Newest first.
export function getPosts(): Post[] {
  return readFiles('blog')
    .map(({ slug, data, content, require }) => {
      ['title', 'excerpt', ...(data.image ? ['imageAlt'] : [])].forEach(require);
      // YAML turns an unquoted date into a Date and a quoted one into a string; accept both.
      const date = new Date(data.date);
      if (Number.isNaN(date.getTime())) {
        throw new Error(`src/content/blog/${slug}.mdx: frontmatter needs a valid "date" (YYYY-MM-DD)`);
      }
      return {
        slug,
        title: data.title,
        date: date.toISOString().slice(0, 10),
        excerpt: data.excerpt,
        image: data.image,
        imageAlt: data.imageAlt,
        minutes: Math.max(1, Math.round(content.split(/\s+/).length / 220)),
        content,
      };
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

// Featured first, then newest first.
export function getProjects(): Project[] {
  return readFiles('projects')
    .map(({ slug, data, content, require }) => {
      // A featured project is drawn as a card on the home page, which needs a cover.
      ['title', 'summary', 'year', 'group', ...(data.featured ? ['image'] : []), ...(data.image ? ['imageAlt'] : [])].forEach(
        require,
      );
      return {
        slug,
        title: data.title,
        summary: data.summary,
        year: String(data.year),
        group: data.group,
        stack: data.stack ?? [],
        kind: data.kind,
        status: data.status,
        url: data.url,
        repo: data.repo,
        featured: data.featured === true,
        image: data.image,
        imageAlt: data.imageAlt,
        content,
        href: content ? `/projects/${slug}` : data.url ?? data.repo,
      };
    })
    .sort((a, b) => Number(b.featured) - Number(a.featured) || b.year.localeCompare(a.year));
}
