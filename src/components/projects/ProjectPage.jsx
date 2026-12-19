import Link from 'next/link';
import styles from './ProjectPage.module.css';

export default function ProjectPage({ project, children }) {
  return (
    <article className={styles.page}>
      <div className={styles.container}>
        <div className={styles.nav}>
          <Link href="/#projects">← How the tools fit together</Link>
          <span>{project.status}</span>
        </div>
        <h1>{project.title}</h1>
        <p className={styles.lead}>{project.summary}</p>
        {children}
        <h2>{project.workflowTitle}</h2>
        <ol className={styles.steps}>
          {project.steps.map(({ title, text }, index) => (
            <li key={title}>
              <span aria-hidden="true">{index + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
        <div className={styles.notes}>
          <p>{project.context}</p>
          <details>
            <summary>Technical and clinical limits</summary>
            <ul>{project.boundaries.map(item => <li key={item}>{item}</li>)}</ul>
          </details>
        </div>
        <div className={styles.nav}>
          <Link href="/#projects">← Ecosystem</Link>
          <Link href={project.next.href}>{project.next.label} →</Link>
        </div>
      </div>
    </article>
  );
}
