import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/config/metadata';
import { getPosts, getProjects } from '@/lib/content';

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPosts();
  return [
    ...['', '/projects', ...(posts.length ? ['/blog'] : []), '/about', '/hire'].map((path) => ({ url: `${siteUrl}${path}` })),
    ...getProjects()
      .filter((project) => project.content)
      .map(({ slug }) => ({ url: `${siteUrl}/projects/${slug}` })),
    ...posts.map(({ slug, date }) => ({ url: `${siteUrl}/blog/${slug}`, lastModified: date })),
  ];
}
