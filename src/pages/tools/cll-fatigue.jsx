import Head from 'next/head';
import FatigueQuestionnaire from '../../app/tools/cll-fatigue/FatigueQuestionnaire';

// This standalone questionnaire has its own document head and no marketing-site shell.
export default function CllFatiguePage() {
  return (
    <>
      <Head>
        <title>CLL-15 · Fatigue questionnaire</title>
        <meta name="description" content="Complete the 15-item CLL fatigue questionnaire and compare example scores with the study groups." />
        <meta name="robots" content="noindex,nofollow" />
        <meta name="theme-color" content="#343863" />
        <link rel="icon" href="/cll-15-icon.svg" type="image/svg+xml" />
      </Head>
      <main lang="en-GB"><FatigueQuestionnaire /></main>
    </>
  );
}
