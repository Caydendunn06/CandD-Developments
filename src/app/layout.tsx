import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'C&D Developments | Custom Software Development',
  description: 'Professional custom software development services for businesses of all sizes. We build custom web applications, mobile apps, APIs, and cloud solutions.',
  keywords: ['software development', 'custom software', 'web development', 'mobile apps', 'API development', 'cloud solutions'],
  authors: [{ name: 'C&D Developments' }],
  openGraph: {
    title: 'C&D Developments | Custom Software Development',
    description: 'Professional custom software development services for businesses of all sizes.',
    type: 'website',
    locale: 'en_US',
  },
  robots: {
    index: true,
    follow: true,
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
  return (
    <html lang="en">
      <body className="font-sans bg-black text-white">{children}</body>
    </html>
  );
}
