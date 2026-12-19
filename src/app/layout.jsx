import './brand.css';
import './globals.css';
import { BrandLogo } from '../components/BrandLogo';
import Link from 'next/link';
import CookieBanner from '../components/CookieBanner';
import ConsentAnalytics from '../components/ConsentAnalytics';
import ComplianceFooter from '../components/ComplianceFooter';
import MobileNav from '../components/MobileNav';

export const metadata = {
  metadataBase: new URL('https://haem.io'),
  title: {
    default: 'Haem.io | Haematology Decision Support',
    template: '%s | Haem.io'
  },
  description: 'Haem.io builds clinician-reviewed tools for AML and MDS diagnostic workflows, with a particular focus on TP53-related complexity.',
  alternates: {
    canonical: '/'
  },
  keywords: [
    'Haem.io',
    'Haemio',
    'leukaemia decision support',
    'leukaemia classifier',
    'myeloid disease classification',
    'TP53',
    'haematology criteria review'
  ],
  openGraph: {
    type: 'website',
    url: 'https://haem.io',
    siteName: 'Haem.io',
    title: 'Haem.io | Haematology Decision Support',
    description: 'Clinician-reviewed tools for AML and MDS diagnostic workflows, with a particular focus on TP53-related complexity.',
    images: [
      {
        url: '/new-screenshots-for-landing/classification-result.png',
        width: 1200,
        height: 630,
        alt: 'Haem.io WHO 2022 and ICC 2022 leukaemia classification support with transparent reasoning',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Haem.io | Haematology Decision Support',
    description: 'Clinician-reviewed tools for AML and MDS diagnostic workflows, with a particular focus on TP53-related complexity.',
    images: ['/new-screenshots-for-landing/classification-result.png'],
  },
  robots: {
    index: true,
    follow: true
  },
  icons: {
    icon: [
      { url: '/favicon.ico?v=helix-2', sizes: '16x16 32x32 48x48', type: 'image/x-icon' },
      { url: '/favicon.svg?v=helix-2', sizes: 'any', type: 'image/svg+xml' },
    ],
    apple: [{ url: '/apple-touch-icon.png?v=helix-2', sizes: '180x180', type: 'image/png' }],
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <a href="#main-content" className="site-skip-link">Skip to main content</a>
        <header className="site-header">
          <div className="header-inner">
            <div className="site-logo">
              <Link href="/">
                <BrandLogo />
              </Link>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="desktop-nav" aria-label="Primary navigation">
              <ul>
                <li><Link href="/#projects">Ecosystem</Link></li>
                <li><Link href="/clinical-trials">Clinical trials</Link></li>
                <li><Link href="/benchmarking">Benchmarking</Link></li>
                <li><Link href="/articles">Articles</Link></li>
                <li><Link href="/team">Team</Link></li>
                <li><Link className="header-login" href="/products">Sign in</Link></li>
              </ul>
            </nav>

            {/* Mobile Navigation Component */}
            <MobileNav />
          </div>
        </header>
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <ConsentAnalytics />
        <ComplianceFooter />
        <CookieBanner />
      </body>
    </html>
  );
}
