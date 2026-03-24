import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Toaster } from '@/components/ui/sonner';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://akshaymulgavkar.com'),
  title: {
    default: 'Akshay Mulgavkar | AI Systems Engineer & Digital Infrastructure Researcher',
    template: '%s | Akshay Mulgavkar'
  },
  description: 'AI Systems Engineer specializing in digital public infrastructure, sustainable AI, and agentic workflows. Building impactful systems across the Asia-Pacific region.',
  keywords: [
    'AI Systems Engineer',
    'Digital Infrastructure',
    'Sustainable AI',
    'AI Research',
    'Digital Public Infrastructure',
    'Machine Learning',
    'Full Stack Development',
    'React Native',
    'Asia-Pacific',
    'Technology for Social Impact'
  ],
  authors: [{ name: 'Akshay Mulgavkar' }],
  creator: 'Akshay Mulgavkar',
  publisher: 'Akshay Mulgavkar',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://akshaymulgavkar.com',
    title: 'Akshay Mulgavkar | AI Systems Engineer & Digital Infrastructure Researcher',
    description: 'AI Systems Engineer specializing in digital public infrastructure, sustainable AI, and agentic workflows. Building impactful systems across the Asia-Pacific region.',
    siteName: 'Akshay Mulgavkar Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Akshay Mulgavkar | AI Systems Engineer',
    description: 'Building AI systems and digital infrastructure for sustainable and inclusive technological development.',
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
  verification: {
    google: 'your-google-verification-code',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className={inter.className}>
        {children}
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
