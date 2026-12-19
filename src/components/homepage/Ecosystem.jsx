'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { Lens } from './CaseTrace';
import styles from './Ecosystem.module.css';

const stages = [
  {
    label: 'Laboratory', name: 'haemOS', image: '/ecosystem/lab.png',
    alt: 'Synthetic haemOS case with samples received and two investigations still outstanding',
    title: 'Three tests, one report',
    text: 'Maya’s doctor orders three bone marrow tests. The first result is back. In haemOS the lab can see which two are missing, then bring all three into one report for sign-off.',
    detail: 'The marrow aspirate is back. Flow cytometry and the biopsy are still outstanding. Once the labs return both results, the reporting clinician can review them together and sign the report.',
    link: ['Inside haemOS', '/projects/haemos'],
  },
  {
    label: 'Diagnostics', name: 'Haem.io Diagnostic', image: '/new-screenshots-for-landing/source-review-current.png',
    alt: 'A selected finding highlighted in the source report alongside the extracted results',
    title: 'What the lab found',
    text: <>The lab reports 22% blasts in Maya’s marrow. Her haematologist also confirms an <mark>IDH2 mutation</mark>. The referral carries the finding and a link to its source.</>,
    detail: 'Maya’s clinician checks the IDH2 finding listed under molecular findings. The original report stays available so the next team can verify what the lab actually reported.',
    link: ['Explore the criteria', '/interactive-classifier'],
  },
  {
    label: 'Specialist review', name: 'MDT portal', image: '/ecosystem/referral.png',
    alt: 'A fictional referral asking the specialist panel whether a local trial is available',
    title: 'Could Maya join a local trial?',
    text: <>The multidisciplinary team (MDT) sees the <mark>IDH2 mutation</mark> alongside Maya’s treatment history. They send the same referral to the trial team.</>,
    detail: 'The referring doctor supplies the treatment history. The lab supplies the molecular finding. The panel can send both to the trial team with the original question, without asking the doctor to write another referral.',
  },
  {
    label: 'Clinical trials', name: 'MDT portal', image: '/ecosystem/trial.png',
    alt: 'Trial screening panel with a fictional study and a button to flag the referral',
    title: 'A possible match close to home',
    text: <>A local study is looking for people in first relapse with an <mark>IDH2 mutation</mark>. The trial team can open Maya’s report from the referral and check the remaining criteria.</>,
    detail: 'SYN-AML-01 is an invented study. In Maya’s story, two screening criteria match. The trial team still needs to review the full protocol and discuss the options with Maya. A flag doesn’t mean she can enrol.',
    link: ['Browse clinical trials', '/clinical-trials'],
  },
  {
    label: 'Follow-up', name: 'ELN response tool', image: '/ecosystem/response.png',
    alt: 'A response assessment with fictional blood counts and marrow results',
    title: 'What changed after treatment?',
    text: 'Maya’s next marrow sample shows 2% blasts, down from 22% at relapse. Her clinician checks the new result alongside her blood counts and takes the assessment back to the MDT.',
    detail: 'The earlier report provides the comparison. The ELN response tool shows the new findings behind the assessment for clinical review. Maya’s follow-up doesn’t assume she joined the trial.',
    link: ['Inside the response tool', '/projects/eln-response'],
  },
];

function Arrow({ down = false }) {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none"
      stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d={down ? 'M10 2v15m-6-6 6 6 6-6' : 'M4 16 16 4M5 4h11v11'} />
    </svg>
  );
}

export default function Ecosystem() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const viewer = useRef(null);
  const stage = stages[active];

  function showStage(index) {
    setActive(index);
    if (!viewer.current.open) viewer.current.showModal();
    viewer.current.scrollTop = 0;
  }

  return (
    <>
      <section className={styles.hero} aria-labelledby="home-heading" data-paused={paused}>
        <div className={styles.inner}>
          <div className={styles.intro}>
            <h1 id="home-heading">Haematology, <span>connected.</span></h1>
            <p>We’re building software so the lab, blood cancer specialists and clinical trial teams can all work from the same report.</p>
            <a className={styles.primary} href="#projects">Follow Maya’s case <Arrow down /></a>
          </div>

          <div className={styles.cell} role="group" aria-label="Explore a stage of care">
            <Lens />
            <div className={styles.specimen} aria-hidden="true">
              <Image src="/haemio-cell.webp" alt="" width={1460} height={1217} unoptimized priority />
              <svg className={styles.dust} viewBox="0 0 600 500" fill="#e2fff5">
                {Array.from({ length: 42 }, (_, i) => (
                  <circle key={i} cx={Math.round(300 + (70 + i * 31 % 113) * Math.cos(i * 2.4))}
                    cy={Math.round(250 + (50 + i * 17 % 85) * Math.sin(i * 2.4))} r={i % 3 ? 1 : 1.6} />
                ))}
              </svg>
            </div>
            {stages.map(({ label }, i) => (
              <button key={label} type="button" className={styles.marker} onClick={() => showStage(i)}
                aria-haspopup="dialog">
                <span aria-hidden="true" />{label}
              </button>
            ))}
          </div>
        </div>
        <button type="button" className={styles.motion} onClick={() => setPaused(!paused)}
          aria-label={paused ? 'Play cell animation' : 'Pause cell animation'}>
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            <path d={paused ? 'M4 2L14 8 4 14Z' : 'M4 3h2.5v10H4zm5.5 0H12v10H9.5z'} />
          </svg>
        </button>
      </section>

      <section className={styles.journey} id="projects" aria-labelledby="journey-heading">
        <div className={styles.guide}>
          <div className={styles.kicker}>Fictional patient and study · Proposed workflow</div>
          <h2 id="journey-heading">Maya’s leukaemia has come back</h2>
          <p>Maya is 42. Her acute myeloid leukaemia (AML) has returned for the first time after chemotherapy. She asks her doctor, “Is there a trial I could join close to home?”</p>
          <div className={styles.map}>
            {stages.map(({ label, name, title, text, image, alt, link }, i) => (
              <article key={label} className={styles.node} data-step={i}>
                <div className={styles.story}>
                  <span className={styles.name}>0{i + 1}　{name}{i === 3 && ' · Trial matching'}</span>
                  <h3 className={styles.caption}>{title}</h3>
                  <p>{text}</p>
                  {link && <Link className={styles.more} href={link[1]}>{link[0]} <Arrow /></Link>}
                </div>
                <button onClick={() => showStage(i)} aria-haspopup="dialog" aria-label={`Enlarge ${label} screenshot`}>
                  <span className={styles.frame}>
                    <img src={image} alt={alt} loading="lazy" />
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M5 10V5H10 M14 5H19V10 M19 14V19H14 M10 19H5V14" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                  </span>
                </button>
              </article>
            ))}
          </div>
          <div className={styles.note}>The tools run separately today. We’re building the links so Maya’s team can reuse a verified result without retyping it or chasing a copy of the report.</div>
        </div>
      </section>
      <dialog className={styles.viewer} ref={viewer} aria-labelledby="viewer-heading"
        onClick={event => { if (event.target === viewer.current) viewer.current.close(); }}>
        <div className={styles.sheet}>
          <div className={styles.bar}>
            <h2 id="viewer-heading">Maya · {stage.name} · {active + 1}/5</h2>
            <button type="button" onClick={() => viewer.current.close()} aria-label="Close screenshot">×</button>
          </div>
          <div key={active} className={styles.zoom} data-wide={active < 2}><img src={stage.image} alt={stage.alt} /></div>
          <p aria-live="polite">{stage.detail}</p>
          <div className={styles.turn}>
            <button disabled={!active} onClick={() => showStage(active - 1)}>← Back</button>
            <button onClick={() => showStage((active + 1) % stages.length)}>{active === 4 ? 'Start again' : stages[active + 1].label} →</button>
          </div>
          {stage.link && <Link href={stage.link[1]}>{stage.link[0]} <Arrow /></Link>}
        </div>
      </dialog>

      <section className={styles.field}>
        <div className={styles.split}>
          <div>
            <div className={styles.eyebrow}>In practice</div>
            <h2>Manchester and Phnom Penh</h2>
          </div>
          <div>
            <p>In Manchester we’re testing how to bring results from several labs into one report. At Calmette Hospital in Cambodia, our registry helps clinicians search tumour board records and trace each entry back to its original form.</p>
            <div className={styles.links}>
              <Link href="/projects/cambodia">Inside the Cambodia registry <Arrow /></Link>
              <Link href="/team">Meet the team <Arrow /></Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
