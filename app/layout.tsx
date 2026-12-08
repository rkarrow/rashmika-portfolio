import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: 'Rashmika Kavindu | Motion Graphic Designer & Graphic Designer | 3D & Video Editor',
  description:
    'Creative portfolio of Rashmika Kavindu - specializing in broadcast motion graphics, brand graphic design, and interactive 3D works & commercial video editing.',
  keywords: [
    'Rashmika Kavindu',
    'Motion Graphic Designer',
    'Graphic Designer',
    'After Effects',
    'Photoshop',
    'Illustrator',
    '3D Artist',
    'Maya',
    'Video Editor',
    'Premiere Pro',
    'Sri Lanka',
    'SLIIT',
  ],
  authors: [{ name: 'Rashmika Kavindu' }],
  openGraph: {
    title: 'Rashmika Kavindu | Motion Graphics & Graphic Design Portfolio',
    description: 'Explore broadcast motion graphics, brand graphic design, 3D real-time works, and commercial video editing.',
    images: ['/images/rashmika-avatar.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="bg-background text-foreground antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
