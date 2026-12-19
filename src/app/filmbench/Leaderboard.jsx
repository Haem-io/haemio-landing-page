'use client';

import { useState } from 'react';
import styles from './FilmBench.module.css';

const tasks = {
  blast: {
    name: 'Blast detection', total: 25, metric: 'Balanced accuracy',
    question: 'Which models found blasts and avoided false alarms?',
    note: 'All models saw the same 200 cells and classified each as a blast or a non-blast. The published labels identify 25 as blasts (immature blood cells). A false alarm means the model called one of the other 175 cells a blast.',
  },
  cells: {
    name: 'Cell identification', total: 200, metric: 'Accuracy',
    question: 'Can a model distinguish eight cell types?',
    note: 'For each of 200 images, the model picks one of eight cell types. Each type appears 25 times. Accuracy is the percentage of answers that match the published label. OpenMorph only distinguishes blasts from other cells, so it does not take this test.',
  },
  focus: {
    name: 'Focus selection', total: 50, metric: 'Agreement',
    question: 'Which of three views looks sharpest?',
    note: 'Each of 50 sets shows the same cell at three focus settings in random order. The model picks one view. Agreement is the percentage of picks that match a computer measure of sharpness. A human expert might choose differently.',
  },
};

const combined = 'OpenMorph + GPT';
const methods = {
  [combined]: ['Exploratory combination', 'We combined the separate answers from OpenMorph (Fovea 1) and GPT-6.3 Astra. If either called a cell a blast, we counted it once, even when both agreed. Both found 15 blasts, OpenMorph alone found 4 and GPT alone found 5. They shared 3 false alarms.'],
  'Fovea 1': ['Haem.io specialist', 'OpenMorph (Fovea 1) looks at the whole cell image and gives extra attention to its centre. It averages several predictions and calls a cell a blast if the combined score passes a threshold set before testing.'],
  'SmolVLM 256M': ['Generalist', 'The model received one image and a fixed multiple-choice question. It selected the highest-scoring option letter. It always chose the second option. Its score depends on how often that option was correct.'],
  'Noise-adjusted contrast': ['Focus algorithm', 'The algorithm compares two levels of blur to estimate how much fine detail each view contains. It adjusts for noise and contrast, then picks the view with the most detail. The reference measure also favours fine detail.'],
};

const modelNames = {
  'Fovea 1': 'OpenMorph',
  'openai/gpt-6.3-astra': 'GPT-6.3 Astra',
  'anthropic/claude-opus-5.5': 'Claude Opus 5.5',
  'google/gemini-helium': 'Gemini Helium',
  'google/gemini-4-neon': 'Gemini 4 Neon',
};

function displayName(model) {
  return modelNames[model.replace(' [schema-v1]', '')] || model;
}

const readers = {
  'Prism 9B': 'Prism compares the centre of the cell with the surrounding ring and the whole image.',
  'Ruby 10': 'Ruby magnifies the centre and compares fine and coarse texture using the green channel.',
  'Mantle 11': 'Mantle learned to give consistent answers when the area around the cell centre was blurred during training.',
};

const thresholds = {
  Sensitive: 'We set the threshold to retain at least 95% of the additional blasts proposed by Relay in calibration.',
  Strict: 'The score must exceed the highest score among the non-blasts that Relay alone flagged in calibration.',
  Conservative: 'The score must exceed the highest score of any non-blast in the calibration set, including cells Relay did not flag.',
};

function method({ model, family, setting }) {
  if (family === 'Relay 8C') return ['Haem.io specialist', 'Relay 8C scored each image on its own and flagged cells with a score of at least 0.50. It found two blasts that OpenMorph missed and missed two that OpenMorph found.'];
  if (family) return ['Haem.io specialist · ' + setting,
    `We kept every OpenMorph alert. When Relay 8C alone flagged a cell, ${family} checked it before adding an alert. ${readers[family]} ${thresholds[setting]}`];
  if (model.endsWith(' [schema-v1]')) return ['Generalist · OpenRouter', 'The model saw one image and a fixed list of choices. We requested low reasoning effort and one answer letter in a structured response, with a 1,536-token limit. We kept the first valid answer and retried temporary service failures.'];
  if (methods[model]) return methods[model];
  return model.includes('/')
    ? ['Generalist · OpenRouter', 'The model received a single image and a fixed question. It had to return one option letter without examples or retries.']
    : ['Generalist · OpenAI', 'The model received one image at low detail and a fixed multiple-choice question with low reasoning effort. It had to return one option letter.'];
}

function score(row) {
  return row.task === 'blast'
    ? (row.hits / 25 + (175 - row.other) / 175) / 2
    : row.hits / tasks[row.task].total;
}

function Dots({ label, count, total, warning }) {
  return (
    <div className={styles.dots}>
      <div><span>{label}</span><strong>{count} / {total}</strong></div>
      <svg viewBox={`0 0 300 ${12 * total / 25}`} aria-hidden="true">
        {Array.from({ length: total }, (_, i) => (
          <circle key={i} cx={6 + i % 25 * 12} cy={6 + Math.floor(i / 25) * 12} r="3.65"
            fill={i >= count ? '#42615c' : warning ? '#ffbc83' : '#89efd1'} />
        ))}
      </svg>
    </div>
  );
}

export default function Leaderboard({ results }) {
  const [key, setKey] = useState('blast');
  const [name, setName] = useState(null);
  const task = tasks[key];
  const blast = key === 'blast';
  const rows = results.filter(row => row.task === key).sort((a, b) => score(b) - score(a));
  const selected = rows.find(row => row.model === name) || rows[0];
  const [type, text] = method(selected);
  const missed = task.total - selected.hits;
  const percent = (a, b) => (100 * a / b).toFixed(1) + '%';
  return (
    <>
      <div className={styles.chooser} role="group" aria-label="Choose a benchmark">
        {Object.entries(tasks).map(([id, item]) => (
          <button key={id} type="button" aria-pressed={key === id}
            onClick={() => { setKey(id); setName(null); }}>{item.name}</button>
        ))}
      </div>
      <div className={styles.results}>
        <div>
          <h2>{task.question}</h2>
          <p>{task.note}</p>
          {blast && <p className={styles.explanation}><strong>Balanced accuracy</strong> averages two percentages, giving equal weight to finding blasts and correctly ruling them out. A model that never calls a cell a blast scores 50%.</p>}
          {blast && <p className={styles.retest}>The 11 Haem.io results include OpenMorph (Fovea 1), Relay 8C and three settings each for Prism, Ruby and Mantle. Each setting changes how readily a model adds alerts. <a href="/filmbench-openmorph-pilot.csv" download>Download all 11 results (CSV)</a></p>}
          <table id="scores" aria-label={task.name + ' leaderboard'}>
            <thead><tr>
              <th scope="col">Model</th>
              <th scope="col">{blast ? 'Blasts found' : key === 'focus' ? 'Matching views' : 'Correct cells'}</th>
              <th scope="col">{blast ? 'Blasts missed' : key === 'focus' ? 'Different choices' : 'Incorrect cells'}</th>
              {blast && <th scope="col">False alarms</th>}
              <th scope="col">{task.metric}</th>
            </tr></thead>
            <tbody>{rows.map(row => (
              <tr key={row.model} data-active={selected === row}>
                <th scope="row">
                  <button type="button" aria-pressed={selected === row} aria-controls="method"
                    onClick={() => {
                      setName(row.model);
                      if (window.matchMedia('(max-width: 950px)').matches) {
                        document.getElementById('method').focus();
                      }
                    }}>{displayName(row.model)}</button>
                </th>
                <td>{row.hits}/{task.total}</td>
                <td>{task.total - row.hits}</td>
                {blast && <td>{row.other}/175</td>}
                <td>{(score(row) * 100).toFixed(1)}%</td>
              </tr>
            ))}</tbody>
          </table>
          <small>{rows.length > 1 ? 'Select a model to see its results and how it works.' : 'Only one model has completed this test.'} {blast && 'Each dot represents one cell. Green shows blasts found and orange shows false alarms.'}</small>
          {blast && <div className={styles.tradeoff}>
            <h3>What changes when we combine OpenMorph and GPT?</h3>
            <p>We flag a cell if <strong>either model</strong> calls it a blast. That caught 24 of 25 blasts, but also flagged 34 of 175 other cells (19.4%).</p>
            <ul>
              <li>Compared with OpenMorph alone, we found <strong>5 more blasts</strong> and raised <strong>21 more false alarms</strong>.</li>
              <li>Compared with GPT alone, we found <strong>4 more blasts</strong> and raised <strong>10 more false alarms</strong>.</li>
            </ul>
            <p>We tried this rule after seeing the individual results. It still needs testing on new cases.</p>
          </div>}
        </div>
        <aside id="method" tabIndex={-1} className={styles.method} aria-live="polite">
          <span className={styles.kicker}>{type}</span>
          <h3>{displayName(selected.model)}</h3>
          <p className={styles.summary}>{blast
            ? `Found ${selected.hits} of 25 blasts, missed ${missed} and raised ${selected.other} false alarms among the 175 remaining cells.`
            : key === 'cells'
              ? `Identified ${selected.hits} of 200 cells correctly and gave the wrong cell type for ${missed}.`
              : `Chose the same view as the sharpness calculation in ${selected.hits} of 50 sets and a different view in ${missed}.`}</p>
          <Dots count={selected.hits} total={task.total} label={blast ? 'Blasts found' : key === 'cells' ? 'Correct answers' : 'Matching views'} />
          {blast && <Dots count={selected.other} total={175} label="False alarms" warning />}
          {blast && <p className={styles.breakdown}>Found {percent(selected.hits, 25)} of blasts and correctly ruled out {175 - selected.other} of 175 other cells ({percent(175 - selected.other, 175)}). The average is <strong>{percent(score(selected), 1)}</strong>.</p>}
          <h4>How it works</h4>
          <p>{text}</p>
          {blast && selected.model !== combined && <p>{type.startsWith('Generalist')
            ? 'For each 368 × 368 pixel image we asked “Is the central target a blast?” The two choices were “Blast” and “Not a blast”. We scored these answers separately from the eight cell types.'
            : 'All Haem.io specialists used the same cell images resized to 128 × 128 pixels.'}</p>}
          <a className={styles.back} href="#scores">Back to results ↑</a>
        </aside>
      </div>
    </>
  );
}
