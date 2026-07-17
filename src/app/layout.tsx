import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({
  variable: '--font-sans',
  subsets: ['latin'],
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Vidhubala | Full Stack Developer & ML Enthusiast',
  description: 'Portfolio website of Vidhubala, a B.Tech Information Technology student with hands-on experience in full-stack web development (MERN), machine learning, and Android development.',
  keywords: [
    'Vidhubala',
    'Full Stack Developer',
    'ML Enthusiast',
    'MERN Stack',
    'Android Developer',
    'Portfolio',
    'India',
  ],
  authors: [{ name: 'Vidhubala' }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} scroll-smooth`}>
      <body className="font-sans antialiased bg-gray-950 text-white min-h-screen">
        {children}
      </body>
    </html>
  );
}
