import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/config/metadata';
import { getPosts, getProjects } from '@/lib/content';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...['', '/projects', '/blog', '/about', '/hire'].map((path) => ({ url: `${siteUrl}${path}` })),
    ...getProjects()
      .filter((project) => project.content)
      .map(({ slug }) => ({ url: `${siteUrl}/projects/${slug}` })),
    ...getPosts().map(({ slug, date }) => ({ url: `${siteUrl}/blog/${slug}`, lastModified: date })),
  ];
}
