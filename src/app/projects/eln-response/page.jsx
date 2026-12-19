import ProjectPage from '../../../components/projects/ProjectPage';

export const metadata = {
  title: 'AML Treatment Response Project',
  description: 'An auditable ELN 2017 and 2022 AML treatment response calculator developed for internal clinical evaluation with The Christie.',
};

const project = {
  status: 'The Christie · Internal evaluation',
  title: 'Checking how a patient responded to AML treatment',
  summary: 'The response tool shows clinicians which blood counts and marrow findings support a treatment response assessment, alongside any missing information.',
  workflowTitle: 'How the team checks an assessment',
  steps: [
    { title: 'Choose the criteria', text: 'The clinician selects the 2017 or 2022 European LeukemiaNet (ELN) criteria for the assessment.' },
    { title: 'Add the results', text: 'Enter the marrow findings and blood counts. Check the dates against the assessment window.' },
    { title: 'Review the evidence', text: 'The clinician can see which criteria were met and which findings are missing or uncertain.' },
    { title: 'Share the assessment', text: 'The team can export the same evidence and criteria checks as a PDF for clinical review.' },
  ],
  context: 'The responsible clinician interprets the result in the context of the patient and the treatment protocol. Missing values stay visible.',
  boundaries: [
    'Internal trial-coordination aid; not a medical device',
    'Results require clinical and protocol review',
    'Borderline or regenerating cases still require interpretation',
    'Clinical-logic changes require governed review and updated tests',
  ],
  next: { href: '/projects/haemos', label: 'haemOS' },
};

export default function ElnResponseProjectPage() {
  return <ProjectPage project={project}>
    <figure style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', gap: 18, padding: 14, background: '#082e2b', borderRadius: 9 }}>
      <a href="/ecosystem/response.png" aria-label="Open the full example response assessment">
        <img src="/ecosystem/response.png" alt="Example response assessment showing the blood and marrow results used" style={{ width: 268, maxWidth: '100%', display: 'block' }} />
      </a>
      <figcaption style={{ maxWidth: '34ch', color: 'white', fontSize: 14 }}>In Maya’s fictional case, marrow blasts fell from 22% to 2% after treatment. Her clinician can check the new marrow result and blood counts behind the assessment. The residual disease field shows that it was not assessed.</figcaption>
    </figure>
  </ProjectPage>;
}
