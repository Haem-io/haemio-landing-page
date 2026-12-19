import ProjectPage from '../../../components/projects/ProjectPage';
import LabExample from './LabExample';

export const metadata = {
  title: 'haemOS | Laboratory reporting',
  description: 'See how a reporting clinician tracks results from different labs and signs off one blood cancer report.',
};

const project = {
  status: 'Prototype · Fictional case',
  title: 'haemOS brings several lab results into one report',
  summary: 'Maya’s doctor requests three tests after her leukaemia returns. The results arrive at different times. In haemOS, the reporting clinician can see what’s back, what’s missing and which lab sent each result.',
  workflowTitle: 'Who does what?',
  steps: [
    { title: 'The doctor refers a patient', text: 'The referral records the clinical question and the tests needed.' },
    { title: 'Labs send their results', text: 'Each lab checks its own result. The original stays linked to the case.' },
    { title: 'A specialist reviews the case', text: 'The specialist checks the findings together and writes an interpretation.' },
    { title: 'The clinician signs off', text: 'The referring doctor receives one report to use in the next discussion about care.' },
  ],
  context: 'We’re working with Manchester University NHS Foundation Trust to test whether haemOS could replace the software behind HODS, the regional blood cancer diagnostic service. This example runs entirely in your browser.',
  boundaries: [
    'Sandbox testing only. There is no live connection to the Trust’s systems.',
    'The prototype tests referrals through Epic SMART on FHIR and an external portal with NHS PDS test data.',
    'Users cannot edit the original lab results. Classification suggestions remain separate from those results.',
    'This prototype is not a medical device or for clinical use. A live rollout would require local approvals and technical assurance.',
  ],
  next: { href: '/projects/cambodia', label: 'Cambodia registry' },
};

export default function HaemosProjectPage() {
  return <ProjectPage project={project}><LabExample /></ProjectPage>;
}
