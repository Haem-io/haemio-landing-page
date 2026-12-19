'use client';

import { useState } from 'react';
import styles from './FilmBench.module.css';

const tasks = {
  blast: {
    name: 'Blast detection', total: 25, metric: 'Balanced accuracy',
    question: 'How many blasts did each reader flag?',
    note: 'Of 200 cells from 52 donor groups, 25 were labelled as blasts. Those 25 came from just three groups. Balanced accuracy gives equal weight to finding blasts and correctly passing other cells.',
  },
  cells: {
    name: 'Cell identification', total: 200, metric: 'Accuracy',
    question: 'Can a model distinguish eight cell types?',
    note: 'Each class contributes 25 images. The score counts exact matches to the published label. The specialist blast readers give a binary answer, so only the generalist took this test.',
  },
  focus: {
    name: 'Focus selection', total: 50, metric: 'Agreement',
    question: 'Which of three views looks sharpest?',
    note: 'Each choice is compared with a sharpness calculation based on changes in brightness after smoothing. This measures agreement with a technical reference. Expert focus preferences may differ.',
  },
};

const methods = {
  'Fovea 1': ['Specialist', 'A frozen vision transformer describes the whole crop and its central 5 × 5 patches. Several classifiers combine that information to score blasts against lymphocytes and other cells. The alert threshold was fixed before this run.'],
  'Iris 1': ['Specialist', 'Iris compares features at the centre with features around the edge. During training its linear classifier was penalised for changing its answer when the centre or edge was blurred. This run used a single unblurred view.'],
  'Duplex 3 pooled': ['Specialist', 'The reader rotates each crop through four quarter-turn positions and averages the features. A ranking model then scores the combined view against its fixed alert threshold.'],
  'Duplex 3 add': ['Combined rule', 'This rule keeps every Fovea alert and adds any further alerts from Duplex 3 pooled. It reuses both readers. On this sample it added one alert on a reactive lymphocyte and found no additional blasts.'],
  'SmolVLM 256M': ['Generalist', 'The model received one image and a fixed multiple-choice question. It selected the highest-scoring option letter. It chose B every time, so its score reflects the position of the answers.'],
  'Noise-adjusted contrast': ['Focus algorithm', 'The algorithm subtracts two differently blurred versions of each view, corrects for image noise and scales by contrast. It chooses the highest score. Both the algorithm and the reference measure image detail.'],
};

function method(model) {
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
  const [type, text] = method(selected.model);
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
          <table aria-label={task.name + ' leaderboard'}>
            <thead><tr>
              <th scope="col">Reader</th><th scope="col">{blast ? 'Blasts flagged' : 'Matches'}</th>
              {blast && <th scope="col">Other flags</th>}
              <th scope="col">{task.metric}</th>
            </tr></thead>
            <tbody>{rows.map(row => (
              <tr key={row.model} data-active={selected === row}>
                <th scope="row">
                  <button type="button" aria-pressed={selected === row} aria-controls="method"
                    onClick={() => setName(row.model)}>{row.model}</button>
                </th>
                <td>{row.hits}/{task.total}</td>
                {blast && <td>{row.other}/175</td>}
                <td>{(score(row) * 100).toFixed(1)}%</td>
              </tr>
            ))}</tbody>
          </table>
          <small>{rows.length > 1 && 'Select a reader to explore its method. '}{blast && 'Other flags are alerts on cells labelled as something other than a blast.'}</small>
        </div>
        <aside id="method" className={styles.method} aria-live="polite">
          <span className={styles.kicker}>{type} · Method</span>
          <h3>{selected.model}</h3>
          <Dots count={selected.hits} total={task.total} label={blast ? 'Blasts flagged' : 'Reference matches'} />
          {blast && <Dots count={selected.other} total={175} label="Other cells flagged" warning />}
          <p>{text}</p>
          {blast && <p>{type.startsWith('Generalist')
            ? 'Only a “blast” answer on the eight-class task counts as an alert here.'
            : 'The specialists classified preselected 128 × 128 pixel crops.'}</p>}
        </aside>
      </div>
    </>
  );
}
