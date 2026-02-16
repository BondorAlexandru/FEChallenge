import type { Metadata } from 'next';
import { Barlow } from 'next/font/google';
import StyledComponentsRegistry from '@/lib/registry';
import './globals.css';

/**
 * Barlow font configuration from Google Fonts
 * Using font-display: swap for optimal performance
 */
const barlow = Barlow({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  display: 'swap',
});

/**
 * Metadata for the application
 * Used for SEO and social media sharing
 */
export const metadata: Metadata = {
  title: 'Live Score - Sports Matches',
  description: 'Real-time live score updates for sports matches worldwide. Track football matches with live scores, results, and upcoming fixtures.',
  keywords: ['live score', 'sports', 'football', 'matches', 'results', 'fixtures'],
};

/**
 * Root layout component for the Next.js application
 * Includes font configuration and styled-components registry
 */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={barlow.className}>
        <StyledComponentsRegistry>{children}</StyledComponentsRegistry>
      </body>
    </html>
  );
}
