import './globals.css';
import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import { cn } from '@/lib/utils';
import { ClientLayout } from '@/components/client-layout';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair-display',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'AIMS Qualifications | Transforming Future Professionals',
  description:
    'Explore programmes, scholarships, visa support, and global opportunities for Africans. Advance your career with AIMS Qualifications.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("!scroll-smooth", inter.variable, playfairDisplay.variable)}>
      <head/>
      <body className="prose-headings:font-headline">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
