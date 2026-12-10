import { getPostData, getAllPostSlugs } from '@/lib/blog';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import Link from 'next/link';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CalendarDays, Clock, ArrowLeft } from 'lucide-react';
import rehypePrettyCode from 'rehype-pretty-code';
import remarkGfm from 'remark-gfm';
import { ProseTerminal } from '@/components/ui/prose-terminal';
import AnimateOnScroll from '@/components/ui/AnimateOnScroll';
import { formatDate } from '@/lib/formatters';
import { siteUrl } from '@/lib/config/metadata';

import { Card as MdxCard } from '@/components/ui/mdx/Card';
import { Note } from '@/components/ui/mdx/Note';
import { Steps, Step } from '@/components/ui/mdx/Steps';
import { Terminal, Package, Shell, Wrench, Plug } from 'lucide-react';

type Props = {
  params: Promise<{ slug: string }>;
};

export const revalidate = 3600;

export async function generateStaticParams() {
  const paths = getAllPostSlugs();
  return paths.slice(0, 5).map(path => ({ slug: path.params.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostData(slug);

  if (!post) {
    return { title: 'Post Not Found' };
  }

  const ogImageUrl = post.imageUrl.startsWith('/') ? `${siteUrl}${post.imageUrl}` : post.imageUrl;


  return {
    metadataBase: new URL(siteUrl),
    title: `${post.title} | Rishav Nath Pati Notes`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `/blog/${slug}`,
      images: [{ url: ogImageUrl, alt: post.title }],
      type: 'article',
      publishedTime: post.date,
      authors: ['Rishav Nath Pati'],
      tags: post.tags,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: [ogImageUrl],
    },
  };
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

interface PrettyCodeOptions {
  theme: string;
  keepBackground: boolean;
}

const prettyCodeOptions: PrettyCodeOptions = {
  theme: 'one-dark-pro',
  keepBackground: true,
};

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPostData(slug);

  if (!post) {
     notFound();
   }
 
    const components = {
      Card: MdxCard,
      Note,
      Steps,
      Step,
      Terminal,
      Package,
      Shell,
      Wrench,
      Plug,
    };
  
    return (
      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-12 xl:px-16 py-12 sm:py-16 lg:py-24 lg:max-w-5xl xl:max-w-6xl">
      <AnimateOnScroll>
        <div className="mb-6 sm:mb-8">
          <Button variant="outline" size="sm" asChild className="font-mono hover:bg-primary/10 transition-colors">
            <Link href="/blog">
              <ArrowLeft className="mr-2 h-4 w-4" /> Back to Notes
            </Link>
          </Button>
        </div>
      </AnimateOnScroll>

      <article>
        <AnimateOnScroll>
          <header className="mb-8 sm:mb-10 border-b border-border pb-6 sm:pb-8">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold mb-4 sm:mb-6 font-mono text-foreground leading-tight">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground mb-4 font-mono">
              <span className="flex items-center gap-1.5">
                <CalendarDays className="w-4 h-4" /> {formatDate(post.date)}
              </span>
              {post.readTimeMinutes && (
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4" /> {post.readTimeMinutes} min read
                </span>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {post.tags?.map((tag) => (
                <Badge key={tag} variant="outline" className="font-mono text-xs">{tag}</Badge>
              ))}
            </div>
          </header>
        </AnimateOnScroll>

        <AnimateOnScroll delay={0.05}>
          <div className="w-full">
            <ProseTerminal className="
               prose-code:before:content-none prose-code:after:content-none
               prose-pre:my-6 sm:prose-pre:my-8 prose-pre:rounded-lg prose-pre:shadow-lg
               prose-img:rounded-lg prose-img:shadow-md
               prose-sm sm:prose-base lg:prose-lg
               prose-headings:scroll-mt-20">
              <MDXRemote
                source={post.content}
                options={{
                  // Posts are files in this repo, not user input, and one uses JSX
                  // expression props (icon={<Terminal />}). blockDangerousJS stays on.
                  blockJS: false,
                  mdxOptions: {
                    remarkPlugins: [remarkGfm],
                    rehypePlugins: [[rehypePrettyCode, prettyCodeOptions]],
                  },
                }}
                  components={components}
               />
             </ProseTerminal>
          </div>
        </AnimateOnScroll>
      </article>
    </div>
  );
}
