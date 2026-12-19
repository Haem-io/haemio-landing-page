import BenchmarkNav from '../benchmarking/BenchmarkNav';
import styles from '../filmbench/FilmBench.module.css';
import s from '../benchmarking/Benchmark.module.css';

export const metadata = {
  title: 'ClassBench | AML and MDS classification benchmark',
  description: 'Study design for a research benchmark of WHO and ICC classification using 150 synthetic haematology reports.',
  alternates: { canonical: '/classbench' },
};

export default function ClassBench() {
  return (
    <article className={styles.page}>
      <div className={styles.wrap}>
        <BenchmarkNav current="ClassBench" />
        <header className={styles.top}>
          <span className={styles.kicker}>Research pilot · Reference labels under review</span>
          <h1>ClassBench</h1>
          <p>Can a system classify acute myeloid leukaemia (AML) and myelodysplastic neoplasms (MDS) from a written report, and recognise when evidence is missing?</p>
        </header>
        <div className={s.study}>
          <section>
            <h2>150 synthetic reports</h2>
            <p>We wrote fictional adult cases that put pressure on diagnostic decisions. They include rare genetic findings, blast counts near classification thresholds and reports where a later result corrects an earlier one.</p>
            <h2>Two decisions per report</h2>
            <p>We ask for separate classifications under the fifth edition of the World Health Organization classification (WHO) and the 2022 International Consensus Classification (ICC). A system can defer either decision when the evidence is incomplete.</p>
          </section>
          <aside className={styles.method}>
            <span className={styles.kicker}>Comparison design</span>
            <h2>One report, two approaches</h2>
            <p><b>Haem.io</b> extracts findings from the report, then applies classification rules and review checks.</p>
            <p><b>Language models</b> receive the report directly and make both decisions without access to Haem.io’s findings or answers.</p>
            <p>We review disagreements to distinguish a missed finding from a difference in how the rules were applied.</p>
          </aside>
        </div>
        <div className={styles.notes}>
          <section><h2>What stays private</h2><p>We keep the reports, reference answers and individual predictions private. We have not published scores while the reference answers are under review.</p></section>
          <section><h2>How to interpret the pilot</h2><p>We selected difficult cases and used some to improve Haem.io. This pilot cannot establish performance on unseen patients or support clinical decisions.</p></section>
        </div>
      </div>
    </article>
  );
}
