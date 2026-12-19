import ProjectPage from '../../../components/projects/ProjectPage';

export const metadata = {
  title: 'Cambodia AML Data Project',
  description: 'Deterministic, source-linked extraction and cohort exploration for Cambodian AML proformas.',
};

const project = {
  status: 'Calmette Hospital · Cambodia',
  title: 'Finding a patient’s treatment history across tumour board forms',
  summary: 'To see which patients received a treatment and who had follow-up, a clinician might have to open dozens of forms. The registry makes those records searchable and keeps a link to each original document.',
  workflowTitle: 'How a form becomes a searchable record',
  steps: [
    { title: 'Import the form', text: 'Staff upload a supported tumour board or CanReg PDF.' },
    { title: 'Check the entry', text: 'A reviewer compares each value with the source document and corrects any errors.' },
    { title: 'Approve the record', text: 'The reviewed entry joins the shared register. The team can see who changed it and why.' },
    { title: 'Find similar cases', text: 'Clinicians can filter records by treatment or follow-up and check the original evidence.' },
  ],
  context: 'In Phnom Penh, the team can keep using familiar forms while building a history of care for patients with acute myeloid leukaemia (AML).',
  boundaries: [
    'Synthetic documents and records are used in development',
    'Unsupported scans fail closed rather than being guessed',
    'The optional language assistant never receives patient records and cannot execute queries',
    'Go-live requires local governance, security, storage and recovery controls',
  ],
  next: { href: '/projects/eln-response', label: 'AML treatment response' },
};

export default function CambodiaProjectPage() {
  return <ProjectPage project={project} />;
}
