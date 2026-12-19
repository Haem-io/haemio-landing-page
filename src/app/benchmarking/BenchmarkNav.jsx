import Link from 'next/link';
import styles from './Benchmark.module.css';

export default function BenchmarkNav({ current }) {
  return (
    <nav aria-label="Benchmarking" className={styles.nav}>
      {['Benchmarking', 'FilmBench', 'ClassBench'].map(name => (
        <Link key={name} href={'/' + name.toLowerCase()} aria-current={name === current ? 'page' : undefined}>
          {name}
        </Link>
      ))}
    </nav>
  );
}
