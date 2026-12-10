import type { Metadata } from 'next';
import { Homemade_Apple, Inter, Poppins } from 'next/font/google';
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

export const metadata: Metadata = {
  title: '3D Printing Millionaire | Learn 3D Printing & Product Creation',
  description: 'Explore 3D printing, practical product design, additive manufacturing and business opportunities with 3D Printing Millionaire.',
  openGraph: {
    title: '3D Printing Millionaire | Learn 3D Printing & Product Creation',
    description: 'Explore 3D printing, practical product design, additive manufacturing and business opportunities with 3D Printing Millionaire.',
    type: 'website',
    siteName: '3D Printing Millionaire',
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
      className={`${poppins.variable} ${inter.variable} ${homemadeApple.variable}`}
    >
      <body className="antialiased">{children}</body>
    </html>
  );
}
