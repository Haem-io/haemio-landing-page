import Link from 'next/link';
import BenchmarkNav from './BenchmarkNav';
import styles from '../filmbench/FilmBench.module.css';
import s from './Benchmark.module.css';

export const metadata = {
  title: 'Benchmarking | FilmBench and ClassBench',
  description: 'Explore two haematology research pilots covering blood film images and AML and MDS classification from written reports.',
  alternates: { canonical: '/benchmarking' },
};

export default function Benchmarking() {
  return (
    <article className={styles.page}>
      <div className={styles.wrap}>
        <BenchmarkNav current="Benchmarking" />
        <header className={styles.top}>
          <h1>Benchmarking</h1>
          <p>How well can AI recognise a cell in a blood film or interpret a complex haematology report? Our two research pilots test these skills separately.</p>
        </header>
        <div className={s.cards}>
          <Link href="/filmbench">
            <span className={styles.kicker}>Image interpretation · Pilot results</span>
            <h2>FilmBench</h2>
            <p>Compare how often models find blasts, identify cell types and pick the sharpest view of a blood film.</p>
            <strong>Explore results <span aria-hidden="true">→</span></strong>
          </Link>
          <Link href="/classbench">
            <span className={styles.kicker}>Report interpretation · Under review</span>
            <h2>ClassBench</h2>
            <p>See how we test AML and MDS classification across 150 synthetic reports using two classification systems.</p>
            <strong>Explore the study <span aria-hidden="true">→</span></strong>
          </Link>
        </div>
      </div>
    </article>
  );
}
