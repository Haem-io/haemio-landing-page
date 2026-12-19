import Link from 'next/link';
import styles from './filmbench/FilmBench.module.css';
import Ecosystem from '../components/homepage/Ecosystem';

const title = 'Haem.io | Connected haematology';
const description = 'Explore the software Haem.io is building with haematology teams, from laboratory reporting and specialist review to clinical trials and follow-up.';
const image = { url: '/haemio-cell.webp', alt: 'A blood cell traced in fine green filaments' };

export const metadata = {
  title: { absolute: title },
  description,
  keywords: ['Haem.io', 'haematology', 'laboratory reporting', 'clinical trials', 'blood cancer'],
  openGraph: { title, description, type: 'website', siteName: 'Haem.io', url: '/', images: [image] },
  twitter: { card: 'summary_large_image', title, description, images: [image] },
};

export default function Home() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        name: 'Haem.io',
        alternateName: 'Haemio',
        url: 'https://haem.io',
        logo: 'https://haem.io/brand/haemio-mark.svg',
        description
      },
      {
        '@type': 'WebSite',
        name: 'Haem.io',
        alternateName: 'Haemio',
        url: 'https://haem.io',
        description
      }
    ]
  };

  return (
    <div className="landing-home">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Ecosystem />
      <section className={styles.teaser} aria-labelledby="filmbench-title">
        <div className={styles.wrap}>
          <div>
            <span className={styles.kicker}>Research · FilmBench</span>
            <h2 id="filmbench-title">How well can AI read a blood film?</h2>
            <p>Compare which models found more blasts and how often they flagged other cells.</p>
          </div>
          <Link href="/filmbench">Explore FilmBench <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </div>
  );
}
