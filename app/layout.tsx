import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Space_Grotesk, Cairo } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/Providers';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
});
const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
});
const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cairo',
});

export const metadata: Metadata = {
  title: 'Vortex Group | Web Development',
  description: 'Building digital futures — web development, custom systems, e-commerce, and apps.',
  icons: {
    icon: '/img/img-artguru.png',
    shortcut: '/img/img-artguru.png',
    apple: '/img/img-artguru.png',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" data-lang="ar" className="light" suppressHydrationWarning>
      <body className={`${plusJakartaSans.variable} ${spaceGrotesk.variable} ${cairo.variable}`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
