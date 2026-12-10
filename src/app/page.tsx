import { HeroSection } from '@/components/sections/HeroSection';
import { AnimatedSections } from '@/components/sections/AnimatedSections';
import { getSortedPostsData } from '@/lib/blog';

export default function Home() {
  const recentPosts = getSortedPostsData().slice(0, 3);

  return (
    <div className="flex flex-col">
      <HeroSection />
      <AnimatedSections recentPosts={recentPosts} />

      <div className="h-20" />
    </div>
  );
}
