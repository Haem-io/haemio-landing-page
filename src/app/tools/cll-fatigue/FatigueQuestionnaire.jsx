'use client';

import { useEffect, useRef, useState } from 'react';
import FatigueResults from './FatigueResults';
import { questions, responseLabels, scoreAnswers } from './scoring.mjs';
import styles from './Questionnaire.module.css';

// Fictional responses that reproduce the 40/60 example in the study brief.
const exampleAnswers = [1, 2, 2, 1, 2, 3, 3, 1, 2, 1, 1, 1, 2, 1, 3];
const blankAnswers = () => questions.map(() => null);

export default function FatigueQuestionnaire() {
  const [screen, setScreen] = useState('worksheet');
  const [ready, setReady] = useState(false);
  const [answers, setAnswers] = useState(blankAnswers);
  const [sample, setSample] = useState(exampleAnswers);
  const previousScreen = useRef(screen);
  const isExample = screen === 'example-results' || screen === 'example-worksheet';
  const showResults = screen === 'results' || screen === 'example-results';
  const responses = isExample ? sample : answers;
  const nextUnanswered = responses.indexOf(null);
  const count = responses.filter(answer => answer !== null).length;
  const scores = scoreAnswers(responses);

  // Only enable submission once the local scoring handler is attached.
  useEffect(() => setReady(true), []);

  useEffect(() => {
    if (previousScreen.current !== screen) {
      const title = showResults ? 'fatigue-results-title' : 'fatigue-title';
      document.getElementById(title)?.focus();
      previousScreen.current = screen;
    }
  }, [screen, showResults]);

  function record(index, value) {
    const update = isExample ? setSample : setAnswers;
    update(current => current.map((answer, i) => i === index ? value : answer));
  }

  function calculate(event) {
    event.preventDefault();
    if (scores) {
      setScreen(isExample ? 'example-results' : 'results');
    } else {
      focusUnanswered(event.currentTarget)?.reportValidity();
    }
  }

  // A phone picker and the desktop radios share an answer. Focus the visible control.
  function focusUnanswered(form) {
    const control = Array.from(form.querySelectorAll(':required:invalid'))
      .find(element => element.getClientRects().length);
    if (control) {
      control.closest('fieldset').scrollIntoView({ block: 'center', behavior: 'instant' });
      control.focus({ preventScroll: true });
    }
    return control;
  }

  function returnToWorksheet() {
    if (!isExample) setAnswers(blankAnswers());
    setScreen('worksheet');
  }

  return (
    <div className={styles.sheet}>
      <div className={styles.pageLinks}>
        <span className={styles.identity}><img src="/cll-15-icon.svg" width="30" height="30" alt="" />CLL-15</span>
        {!showResults && (isExample ? (
          <button type="button" className={styles.textButton} onClick={returnToWorksheet}>Back to questionnaire</button>
        ) : (
          <button type="button" className={styles.textButton} onClick={() => {
            setSample(exampleAnswers);
            setScreen('example-results');
          }}>View worked example</button>
        ))}
      </div>
      <h1 id="fatigue-title" tabIndex={-1}>CLL fatigue questionnaire</h1>

      {showResults && scores ? (
        <FatigueResults scores={scores} isExample={isExample}
          onEdit={() => setScreen(isExample ? 'example-worksheet' : 'worksheet')}
          onReset={returnToWorksheet} />
      ) : (
        <form noValidate onSubmit={calculate} aria-label={isExample ? 'Example responses' : 'Questionnaire responses'}>
          <p className={styles.instructions}>
            {isExample ? 'Edit the fictional example and recalculate its score.' : 'Select one response per statement. Use fictional answers for this prototype.'}
          </p>
          <div className={styles.toolbar}>
            <span role="status">{count} of {questions.length} answered</span>
            {count === questions.length ? (
              <button className={styles.phoneAction} type="submit" disabled={!ready}>View score</button>
            ) : count > 0 && (
              <button className={styles.phoneAction} type="button" onClick={event => focusUnanswered(event.currentTarget.form)}>Next unanswered</button>
            )}
            <progress className={styles.phoneProgress} aria-hidden="true" value={count} max={questions.length} />
          </div>
          <div className={styles.columnLabels} aria-hidden="true">
            <span>Statement</span>
            {responseLabels.map(label => <span key={label}>{label}</span>)}
          </div>

          {questions.map((question, index) => (
            <fieldset className={styles.question} key={question.text}
              aria-current={index === nextUnanswered ? 'step' : undefined}>
              <legend id={`statement-${index + 1}`} className={styles.srOnly}>{index + 1}. {question.text}</legend>
              <div className={styles.row}>
                <div className={styles.statement} aria-hidden="true">
                  <span>{index + 1}.</span>{question.text}
                </div>
                <select className={styles.phoneResponse} required aria-labelledby={`statement-${index + 1}`}
                  value={responses[index] ?? ''} onChange={event => record(index, Number(event.target.value))}>
                  <option value="" disabled>Choose a response</option>
                  {responseLabels.map((label, value) => <option key={label} value={value}>{label}</option>)}
                </select>
                {responseLabels.map((label, value) => (
                  <label key={label} className={styles.choice}>
                    <input type="radio" name={`question-${index + 1}`} value={value} required
                      checked={responses[index] === value} onChange={() => record(index, value)} />
                    <span>{label}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          ))}

          <div className={styles.actions}>
            <button className={styles.calculate} type="submit" disabled={!ready}>Calculate score</button>
            <span>Answers clear when you refresh.</span>
            <noscript>Enable JavaScript to calculate a score in this tab.</noscript>
          </div>
        </form>
      )}
    </div>
  );
}
