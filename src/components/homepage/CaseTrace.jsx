import styles from './Ecosystem.module.css';

// The two scales sit behind the specimen, like the edge of a microscope field.
export function Lens() {
  return (
    <svg className={styles.lens} viewBox="0 0 600 500" aria-hidden="true" fill="none" stroke="currentColor">
      <circle cx="300" cy="250" r="211" strokeOpacity=".28" strokeDasharray="1 5" />
      <circle cx="300" cy="250" r="196" strokeOpacity=".15" />
      {Array.from({ length: 120 }, (_, i) => (
        <path key={i} transform={`rotate(${3 * i} 300 250)`}
          d={i % 10 === 0 ? 'M300 28v16' : i % 5 === 0 ? 'M300 31v8' : 'M300 34v5'}
          strokeOpacity={i % 10 === 0 ? '.65' : '.3'} />
      ))}
    </svg>
  );
}
