import type { Metadata } from 'next';
import { DM_Mono, DM_Sans, Playfair_Display } from 'next/font/google';
import './globals.css';

const dmSans = DM_Sans({ 
  subsets: ['latin'],
  variable: '--font-dm-sans',
});

const dmMono = DM_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-dm-mono',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
});

export const metadata: Metadata = {
  title: 'AROVEN Labs — Claims Intelligence for Insurers',
  description:
    'Turn fragmented digital evidence into an auditable, confidence-scored claim verdict in hours rather than weeks. Built for insurers, MGAs, and TPAs.',
  icons: {
    icon: '/aroven-logo.png',
    apple: '/aroven-logo.png',
  },
  openGraph: {
    title: 'AROVEN Labs — Claims Intelligence for Insurers',
    description:
      'Causal reconstruction, evidence cross-validation, and auditable verdicts for cyber, cloud, FinTech, and digital-risk claims.',
    type: 'website',
    siteName: 'AROVEN Labs',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AROVEN Labs — Claims Intelligence for Insurers',
    description:
      'Turn fragmented digital evidence into an auditable, confidence-scored claim verdict in hours rather than weeks.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="light">
      <head>
        <meta
          httpEquiv="Content-Security-Policy"
          content="default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self' data:; connect-src 'self' https://formspree.io; base-uri 'self'; form-action 'self' https://formspree.io;"
        />
        <meta name="referrer" content="strict-origin-when-cross-origin" />
      </head>
      <body className={`${dmSans.variable} ${dmMono.variable} ${playfair.variable} min-h-screen bg-surface text-on-surface`}>
        <main>{children}</main>
      </body>
    </html>
  );
}
