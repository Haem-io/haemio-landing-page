'use client';

import { useState } from 'react';
import styles from './LabExample.module.css';

const tests = ['Bone marrow aspirate', 'Flow cytometry', 'Bone marrow biopsy'];

export default function LabExample() {
  const [received, setReceived] = useState(1);
  const complete = received === tests.length;

  return (
    <div className={styles.example}>
      <div className={styles.demo}>
        <strong>Maya’s referral</strong>
        <ul>
          {tests.map((test, index) => (
            <li key={test}>
              {test}
              <span data-ready={index < received}>{index < received ? '✓ Received' : 'Waiting'}</span>
            </li>
          ))}
        </ul>
        <div className={styles.progress} aria-live="polite">
          <strong>{received} of {tests.length} results received</strong>
          <span>{complete ? 'The clinician can now review all three results together. The report still needs sign-off.' : 'The report is still in progress.'}</span>
        </div>
        <button onClick={() => setReceived(complete ? 1 : received + 1)}>
          {complete ? 'Reset example' : 'Show next result →'}
        </button>
      </div>
      <figure>
        <a href="/ecosystem/lab.png" target="_blank" rel="noopener noreferrer" aria-label="Open full haemOS demonstration screenshot">
          <img src="/ecosystem/lab.png" width="1280" height="720" alt="haemOS demonstration showing the three investigations and their status" />
        </a>
        <figcaption>Starting point in haemOS · One result back, two outstanding.</figcaption>
      </figure>
    </div>
  );
}
