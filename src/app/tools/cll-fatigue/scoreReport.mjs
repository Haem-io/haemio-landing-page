import { jsPDF } from 'jspdf';
import { cohorts, domains, getComparison } from './scoring.mjs';

export function saveScoreReport(scores, isExample) {
  const pdf = new jsPDF({ unit: 'mm', format: 'a4' });
  const title = isExample ? 'CLL-15 example results' : 'CLL-15 fatigue results';
  pdf.setProperties({ title });
  pdf.setTextColor('#292c40');
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(21);
  pdf.text(title, 16, 21);
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(11);
  pdf.text('Research prototype. Higher questionnaire scores reflect less fatigue.', 16, 30);
  pdf.text('On each scale, fatigue increases from left to right. The band marks the middle half', 16, 38);
  pdf.text('of the study group. The dot marks the score position.', 16, 44);

  domains.forEach((domain, index) => {
    const top = 54 + index * 45;
    const score = scores[domain.id];
    pdf.setDrawColor('#c9cad7');
    pdf.line(16, top, 194, top);
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(14);
    pdf.text(domain.label, 16, top + 7);
    pdf.text(`${score} out of ${domain.max}`, 194, top + 7, { align: 'right' });
    cohorts.forEach((cohort, column) => {
      const x = 16 + column * 93;
      const width = 84;
      const comparison = getComparison(domain.id, score, cohort.id);
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(10);
      pdf.text(`${cohort.label} (n = ${cohort.size})`, x, top + 15);
      pdf.setFillColor('#e8e8f0');
      pdf.rect(x, top + 19, width, 2, 'F');
      pdf.setFillColor('#b3b3d4');
      pdf.rect(x + width / 4, top + 19, width / 2, 2, 'F');
      pdf.setFillColor('#464a80');
      pdf.circle(x + width * comparison.centile / 100, top + 20, 1.45, 'F');
      pdf.setFont('helvetica', 'normal');
      pdf.text(pdf.splitTextToSize(comparison.comment, width), x, top + 28);
    });
  });
  pdf.save(isExample ? 'CLL-15-example-results.pdf' : 'CLL-15-results.pdf');
}
