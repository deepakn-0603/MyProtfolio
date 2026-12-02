import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import { Toaster } from '@/components/ui/toaster';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

const SITE_URL = 'https://deepak-n-portfolio.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Deepak N | AI Software Engineer & Full-Stack Developer',
    template: '%s | Deepak N',
  },
  description:
    'Portfolio of Deepak N — AI Software Engineer & Full-Stack Developer with ~2 years of experience shipping Python/FastAPI APIs, LangGraph & MCP agents, AWS/Azure pipelines, and React/Next.js apps.',
  keywords: [
    'Deepak N',
    'AI Software Engineer',
    'Full-Stack Developer',
    'Python',
    'FastAPI',
    'Django REST',
    'LangGraph',
    'MCP',
    'AWS',
    'Azure AI',
    'PostgreSQL',
    'React',
    'Next.js',
    'VigilantOps',
    'Bengaluru',
  ],
  authors: [{ name: 'Deepak N', url: SITE_URL }],
  creator: 'Deepak N',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_URL,
    siteName: 'Deepak N — Portfolio',
    title: 'Deepak N | AI Software Engineer & Full-Stack Developer',
    description:
      'Building Production AI Agents, Resilient APIs & Cloud-Native Apps across Python, FastAPI, LangGraph, MCP, AWS & React/Next.js.',
    images: [
      {
        url: '/images/portfolio-A.png',
        width: 1200,
        height: 630,
        alt: 'Deepak N — AI Software Engineer & Full-Stack Developer Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Deepak N | AI Software Engineer & Full-Stack Developer',
    description:
      'Building Production AI Agents, Resilient APIs & Cloud-Native Apps across Python, FastAPI, LangGraph, MCP, AWS & React/Next.js.',
    images: ['/images/portfolio-A.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`dark scroll-smooth ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var stored = window.localStorage.getItem('theme');
                  var theme = stored === 'light' ? 'light' : 'dark';
                  var root = document.documentElement;
                  root.setAttribute('data-theme', theme);
                  if (theme === 'dark') {
                    root.classList.add('dark');
                  } else {
                    root.classList.remove('dark');
                  }
                  root.style.colorScheme = theme;
                } catch (e) {}

                var clean = function() {
                  document.querySelectorAll('[data-rdext-a11y]').forEach(function(el) {
                    el.removeAttribute('data-rdext-a11y');
                  });
                };
                clean();
                var obs = new MutationObserver(clean);
                obs.observe(document.documentElement, { attributes: true, subtree: true, attributeFilter: ['data-rdext-a11y'] });
                window.addEventListener('load', function() { setTimeout(function() { obs.disconnect(); }, 2000); });
              })();
            `,
          }}
        />
      </head>
      <body className="font-body antialiased" suppressHydrationWarning>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
