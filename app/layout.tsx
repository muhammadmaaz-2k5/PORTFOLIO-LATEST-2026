import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import CustomCursor from '@/components/CustomCursor';
import { DEVELOPER_PROFILE } from '@/data/portfolioData';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#090a0f' },
    { media: '(prefers-color-scheme: light)', color: '#f8fafc' },
  ],
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://muhammadmaaz.dev'),
  title: `${DEVELOPER_PROFILE.name} | ${DEVELOPER_PROFILE.title} (4+ Yrs Exp)`,
  description: `${DEVELOPER_PROFILE.name} is a Full-Stack Software Engineer with 4+ years experience specializing in React, Next.js, Node.js, Nest.js, Flutter, PostgreSQL, and Google Play Store mobile apps.`,
  keywords: [
    'Muhammad Maaz',
    'Full-Stack Software Engineer',
    'Full Stack Developer Pakistan',
    'React Developer',
    'Next.js Developer',
    'Node.js Nest.js Backend',
    'Flutter Android Developer',
    'Upwork Top Rated Developer',
    'Notion AI Clone',
    'PakChess Multiplayer',
    'Portfolio Website',
  ],
  authors: [{ name: DEVELOPER_PROFILE.name, url: DEVELOPER_PROFILE.githubUrl }],
  creator: DEVELOPER_PROFILE.name,
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://muhammadmaaz.dev',
    title: `${DEVELOPER_PROFILE.name} — Full-Stack Software Engineer`,
    description: DEVELOPER_PROFILE.bioShort,
    siteName: `${DEVELOPER_PROFILE.name} Portfolio`,
    images: [
      {
        url: '/images/og_banner.jpg',
        width: 1200,
        height: 630,
        alt: `${DEVELOPER_PROFILE.name} Portfolio Banner`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${DEVELOPER_PROFILE.name} — Full-Stack Software Engineer`,
    description: DEVELOPER_PROFILE.bioShort,
    images: ['/images/og_banner.jpg'],
    creator: '@muhammadmaaz',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Structured JSON-LD Data for SEO
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: DEVELOPER_PROFILE.name,
    jobTitle: DEVELOPER_PROFILE.title,
    description: DEVELOPER_PROFILE.bioDetailed,
    email: DEVELOPER_PROFILE.email,
    telephone: DEVELOPER_PROFILE.phone,
    url: 'https://muhammadmaaz.dev',
    sameAs: [
      DEVELOPER_PROFILE.githubUrl,
      DEVELOPER_PROFILE.linkedinUrl,
      DEVELOPER_PROFILE.playStoreUrl,
    ],
    knowsAbout: [
      'React',
      'Next.js',
      'TypeScript',
      'Node.js',
      'Nest.js',
      'Flutter',
      'PostgreSQL',
      'MongoDB',
      'Docker',
      'WebSockets',
      'Full-Stack Architecture',
    ],
  };

  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased selection:bg-purple-500/30 selection:text-purple-200`}
      >
        <script
          id="schema-org"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider>
          <CustomCursor />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
