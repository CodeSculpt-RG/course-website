import type { Metadata } from 'next';
import { Homemade_Apple, Inter, Poppins } from 'next/font/google';
import { JsonLd } from '@/components/JsonLd';
import {
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  getOrganizationSchema,
  getSiteUrl,
  getWebsiteSchema,
} from '@/lib/seo';
import './globals.css';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['200', '300', '400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const homemadeApple = Homemade_Apple({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-homemade-apple',
  display: 'swap',
});

const siteUrl = getSiteUrl();
const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();
const bingVerification = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION?.trim();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: '3D Printing Millionaire | Learn 3D Printing & Product Creation',
  description:
    'Explore 3D printing, practical product design, additive manufacturing and business opportunities with 3D Printing Millionaire.',
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: '3D Printing Millionaire | Learn 3D Printing & Product Creation',
    description:
      'Explore 3D printing, practical product design, additive manufacturing and business opportunities with 3D Printing Millionaire.',
    url: '/',
    type: 'website',
    siteName: SITE_NAME,
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        alt: '3D Printing Millionaire',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '3D Printing Millionaire | Learn 3D Printing & Product Creation',
    description:
      'Explore 3D printing, practical product design, additive manufacturing and business opportunities with 3D Printing Millionaire.',
    images: [DEFAULT_OG_IMAGE],
  },
  verification:
    googleVerification || bingVerification
      ? {
          google: googleVerification || undefined,
          other: bingVerification ? { 'msvalidate.01': bingVerification } : undefined,
        }
      : undefined,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${inter.variable} ${homemadeApple.variable}`}
    >
      <body className="antialiased">
        <JsonLd data={[getOrganizationSchema(), getWebsiteSchema()]} />
        {children}
      </body>
    </html>
  );
}
