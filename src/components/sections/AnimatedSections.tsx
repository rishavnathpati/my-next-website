'use client';

import dynamic from 'next/dynamic';
import AnimateOnScroll from '@/components/ui/AnimateOnScroll';
import { BlogPostMeta } from '@/lib/blog';

import {
  AboutSectionSkeleton,
  ExperienceSectionSkeleton,
  SkillsSectionSkeleton,
  PortfolioHighlightsSkeleton,
  BlogHighlightsSkeleton,
  ContactCTASkeleton
} from '@/components/SectionSkeleton';

const AboutSection = dynamic(() => import('./AboutSection').then(mod => ({ default: mod.AboutSection })), {
  loading: () => <AboutSectionSkeleton />,
  ssr: true
});

const ExperienceSection = dynamic(() => import('./ExperienceSection').then(mod => ({ default: mod.ExperienceSection })), {
  loading: () => <ExperienceSectionSkeleton />,
  ssr: false
});

const SkillsSection = dynamic(() => import('./SkillsSection').then(mod => ({ default: mod.SkillsSection })), {
  loading: () => <SkillsSectionSkeleton />,
  ssr: false
});

const PortfolioHighlights = dynamic(() => import('./PortfolioHighlights').then(mod => ({ default: mod.PortfolioHighlights })), {
  loading: () => <PortfolioHighlightsSkeleton />,
  ssr: false
});

const BlogHighlights = dynamic(() => import('./BlogHighlights').then(mod => ({ default: mod.BlogHighlights })), {
  loading: () => <BlogHighlightsSkeleton />,
  ssr: false
});

const ContactCTA = dynamic(() => import('./ContactCTA').then(mod => ({ default: mod.ContactCTA })), {
  loading: () => <ContactCTASkeleton />,
  ssr: false
});

interface AnimatedSectionsProps {
  recentPosts: BlogPostMeta[];
}

function AnimatedSectionsComponent({ recentPosts }: AnimatedSectionsProps) {
  return (
    <>
      <AnimateOnScroll>
        <AboutSection />
      </AnimateOnScroll>

      <AnimateOnScroll delay={0.15}>
        <ExperienceSection />
      </AnimateOnScroll>

      <AnimateOnScroll delay={0.3}>
        <SkillsSection />
      </AnimateOnScroll>

      <AnimateOnScroll delay={0.45}>
        <PortfolioHighlights />
      </AnimateOnScroll>

      <AnimateOnScroll delay={0.6}>
        <BlogHighlights recentPosts={recentPosts} />
      </AnimateOnScroll>

      <AnimateOnScroll delay={0.75}>
        <ContactCTA />
      </AnimateOnScroll>
    </>
  );
}

export const AnimatedSections = AnimatedSectionsComponent;
