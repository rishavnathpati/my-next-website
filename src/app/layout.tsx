import type { ReactNode } from 'react';
import type { Viewport } from 'next';
import { IBM_Plex_Mono, Inter_Tight } from 'next/font/google';
import './globals.css';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { Preview } from '@/components/Preview';
import { Reveal } from '@/components/Reveal';
import { siteMetadata } from '@/lib/config/metadata';

const sans = Inter_Tight({ subsets: ['latin'], variable: '--font-inter-tight' });
const mono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-plex-mono' });

export const metadata = siteMetadata;

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f4f3ef' },
    { media: '(prefers-color-scheme: dark)', color: '#141413' },
  ],
};

// Applies a saved light/dark choice before the first paint, so the other theme never flashes.
const themeScript = `try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main" className="wrap">
          {children}
        </main>
        <Footer />
        <Reveal />
        <Preview />
      </body>
    </html>
  );
}
