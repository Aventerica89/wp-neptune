import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'WP Neptune CSS Generator',
  description: 'Generate Control Panel Pattern CSS components from screenshots using AI',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased bg-gray-50">
        {children}
      </body>
    </html>
  );
}
