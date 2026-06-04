import type {Metadata} from 'next';
import './globals.css'; // Global styles
import { Inter, JetBrains_Mono } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: 'Monish M | Full Stack Developer & Software Engineer',
  description: 'Award-winning personal portfolio website of Monish M, a Full Stack Developer specializing in premium web experiences.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} scroll-smooth`}>
      <body suppressHydrationWarning className="bg-[#050505] text-[#F3F4F6] antialiased selection:bg-[#3B82F6]/30 selection:text-[#3B82F6] overflow-x-hidden">{children}</body>
    </html>
  );
}

