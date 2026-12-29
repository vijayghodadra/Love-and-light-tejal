import type { Metadata } from 'next';
import './globals.css';
import ClientLayout from '@/components/ClientLayout';

export const metadata: Metadata = {
  title: 'LOVE AND LIGHT TEJAL | Transform Your Life',
  description: 'Premium group coaching for high-achieving professionals. Transform your health, relationships, and wealth.',
  icons: {
    icon: '/images/logo.jpeg',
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
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700&family=Great+Vibes&family=Playfair+Display:ital,wght@0,400;1,400&family=Alex+Brush&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
