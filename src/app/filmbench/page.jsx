import BenchmarkNav from '../benchmarking/BenchmarkNav';
import Leaderboard from './Leaderboard';
import binary from './binary.json';
import pilot from './pilot.json';
import styles from './FilmBench.module.css';

const title = 'FilmBench | Blood film AI benchmark';
const description = 'Compare models on blast detection, blood cell identification and focus selection. Explore results, methods and limitations from the Haem.io research pilot.';

export const metadata = {
  title, description,
  alternates: { canonical: '/filmbench' },
  openGraph: { title, description, type: 'website', url: '/filmbench', images: ['/haemio-cell.webp'] },
  twitter: { card: 'summary_large_image', title, description, images: ['/haemio-cell.webp'] },
};

// The original snapshot includes blast calls inferred from eight-way answers.
// Only dedicated binary runs belong on the blast leaderboard.
const published = [...binary, ...pilot.results.filter(row => row.task !== 'blast')];

export default function FilmBench() {
  const date = new Date(pilot.date).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  });
  return (
    <article className={styles.page}>
      <div className={styles.wrap}>
        <BenchmarkNav current="FilmBench" />
        <div className={styles.top}>
          <span className={styles.kicker}>Research pilot · Results as of <time dateTime={pilot.date}>{date}</time></span>
          <h1>FilmBench</h1>
          <p>We show AI models individual blood cells and compare their answers with published labels. A separate test asks them to choose the sharpest of three views.</p>
        </div>
        <Leaderboard results={published} />
        <div className={styles.notes}>
          <div>
            <h2>How to interpret the results</h2>
            <p>Each model sees the same cases for its test. We score each cell or set of views once. Only completed runs appear here. The test does not measure how well a model searches a whole slide or interprets a patient’s film.</p>
            <p>The 200 cells came from 52 donor groups, but all 25 blasts came from just three. One extra blast found changes balanced accuracy by two percentage points. We compared the specialist settings on the same cells using thresholds set before this run. Mantle 11 and Prism 9B each found two additional blasts at the sensitive setting. Both extra blasts came from one donor group. The source labels await independent review. These exploratory results cannot support clinical decisions.</p>
          </div>
          <div>
            <h2>Try FilmBench locally</h2>
            <p><a href="https://github.com/Haem-io/filmbench">Get the code and practice kit on GitHub</a> to run a virtual microscope, test a local model and score synthetic examples. Practice scores stay on your computer. The research images and model weights are separate.</p>
            <p>The code is available under <a href="https://github.com/Haem-io/filmbench/blob/main/LICENSE">PolyForm Noncommercial 1.0.0</a>. For commercial use outside those terms, <a href="mailto:robert.lee@haem.io?subject=FilmBench%20commercial%20licence">request a commercial licence</a>.</p>
            <h2>Image sources</h2>
            <p><a href="https://doi.org/10.5281/zenodo.17333317">KU-Optofil · Yarıkan et al.</a> We converted the images to RGB PNG and selected 25 cells in each of eight classes from the donor-grouped test split. <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></p>
            <p><a href="https://doi.org/10.6084/m9.figshare.26781052.v1">Multi-focus white blood cells · Park et al.</a> We combined three focal planes in shuffled order for each of 50 slide groups. Donor independence is unknown. <a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0</a></p>
          </div>
        </div>
      </div>
    </article>
  );
}
