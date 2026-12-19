'use client';

import { useState } from 'react';
import { cohorts, domains, getComparison } from './scoring.mjs';
import styles from './Results.module.css';

function CohortComparison({ cohort, comparison }) {
  return (
    <section className={styles.comparison}>
      <div className={styles.cohortLabel}>
        <h3>{cohort.label}</h3>
        <p className={styles.size}>{cohort.size} participants</p>
      </div>
      <div className={styles.scale} aria-hidden="true">
        <div className={styles.track}>
          <span className={styles.typicalBand} />
          <span className={styles.marker} style={{ left: `${comparison.centile}%` }} />
        </div>
        <div className={styles.scaleLabels}><span>Less fatigue</span><span>More fatigue</span></div>
      </div>
      <p className={styles.interpretation}>{comparison.heading}</p>
      <p className={styles.comment}>{comparison.comment}</p>
    </section>
  );
}

export default function FatigueResults({ scores, onEdit, onReset, isExample }) {
  const [domainId, setDomainId] = useState('total');
  const [exportState, setExportState] = useState('idle');
  async function exportReport() {
    setExportState('saving');
    try {
      const { saveScoreReport } = await import('./scoreReport.mjs');
      saveScoreReport(scores, isExample);
      setExportState('idle');
    } catch {
      setExportState('error');
    }
  }

  const selected = domains.find(domain => domain.id === domainId);
  const score = scores[domainId];

  return (
    <section className={styles.results} aria-labelledby="fatigue-results-title">
      <h2 id="fatigue-results-title" tabIndex={-1}>{isExample ? 'Example results' : 'Results'}</h2>

      <div className={styles.summary}>
        <fieldset className={styles.domain}>
          <legend>Score domain</legend>
          <div className={styles.options}>
            {domains.map(domain => (
              <label key={domain.id}>
                <input type="radio" name="score-domain" value={domain.id}
                  checked={domain.id === domainId} onChange={() => setDomainId(domain.id)} />
                <span>{domain.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div>
          <p className={styles.score} aria-live="polite" aria-atomic="true">
            {selected.label} score <strong>{score} out of {selected.max}</strong>
          </p>
          <p className={styles.note}>Higher scores reflect less fatigue.</p>
        </div>
      </div>

      <div className={styles.legend}>
        <span><i className={styles.legendMarker} aria-hidden="true" />Score position</span>
        <span><i className={styles.legendBand} aria-hidden="true" />Middle half of the group</span>
      </div>
      <div className={styles.comparisons}>
        {cohorts.map(cohort => (
          <CohortComparison key={cohort.id} cohort={cohort} comparison={getComparison(domainId, score, cohort.id)} />
        ))}
      </div>
      <p className={styles.note}>These comparisons show how your fatigue relates to that experienced by people who took part in our study.</p>
      <div className={styles.actions}>
        <button type="button" onClick={exportReport} disabled={exportState === 'saving'}>
          {exportState === 'saving' ? 'Preparing PDF…' : 'Save as PDF'}
        </button>
        <button type="button" onClick={onEdit}>{isExample ? 'Edit example answers' : 'Edit answers'}</button>
        <button type="button" onClick={onReset}>{isExample ? 'Back to questionnaire' : 'Start again'}</button>
      </div>
      {exportState === 'error' && <p role="alert">The PDF could not be created. Please try again.</p>}
    </section>
  );
}
