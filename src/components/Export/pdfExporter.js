import { jsPDF } from 'jspdf';
import { saveAs } from 'file-saver';

const COLORS = {
  navy: [26, 26, 46],
  indigo: [79, 70, 229],
  slate: [71, 85, 105],
  light: [248, 250, 252],
  border: [226, 232, 240],
  text: [30, 41, 59],
  muted: [100, 116, 139],
};

function stripMarkdown(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/\*(.*?)\*/g, '$1');
}

export async function exportToPDF(doc, filename) {
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageW = pdf.internal.pageSize.getWidth();
  const pageH = pdf.internal.pageSize.getHeight();
  const marginL = 20;
  const marginR = 20;
  const marginT = 20;
  const marginB = 20;
  const contentW = pageW - marginL - marginR;

  let y = marginT;
  let pageNum = 1;

  const addPage = () => {
    pdf.addPage();
    pageNum++;
    y = marginT;
    addHeader();
    addFooter();
  };

  const checkPage = (needed = 10) => {
    if (y + needed > pageH - marginB) addPage();
  };

  const addHeader = () => {
    pdf.setFontSize(7);
    pdf.setTextColor(...COLORS.muted);
    pdf.text(doc.title, pageW - marginR, 10, { align: 'right' });
    pdf.setDrawColor(...COLORS.border);
    pdf.line(marginL, 13, pageW - marginR, 13);
  };

  const addFooter = () => {
    pdf.setFontSize(7);
    pdf.setTextColor(...COLORS.muted);
    pdf.text(`Page ${pageNum}`, pageW / 2, pageH - 8, { align: 'center' });
  };

  // Title page
  pdf.setFillColor(...COLORS.navy);
  pdf.rect(0, 0, pageW, 60, 'F');
  pdf.setTextColor(255, 255, 255);
  pdf.setFontSize(18);
  pdf.setFont('helvetica', 'bold');
  pdf.text(doc.title, pageW / 2, 30, { align: 'center', maxWidth: contentW });
  pdf.setFontSize(9);
  pdf.setFont('helvetica', 'normal');
  pdf.setTextColor(148, 163, 184);
  pdf.text(doc.subtitle, pageW / 2, 45, { align: 'center', maxWidth: contentW });

  y = 70;
  pdf.setTextColor(...COLORS.text);

  addFooter();

  // Sections
  for (let i = 0; i < doc.sections.length; i++) {
    const section = doc.sections[i];

    checkPage(20);

    // Section heading bar
    pdf.setFillColor(...COLORS.indigo);
    pdf.rect(marginL, y, contentW, 8, 'F');
    pdf.setTextColor(255, 255, 255);
    pdf.setFontSize(10);
    pdf.setFont('helvetica', 'bold');
    pdf.text(`${i + 1}. ${section.title}`, marginL + 3, y + 5.5);
    y += 12;

    // Table
    if (section.table) {
      for (const [k, v] of section.table) {
        checkPage(8);
        pdf.setFillColor(248, 250, 252);
        pdf.rect(marginL, y, contentW, 7, 'F');
        pdf.setDrawColor(...COLORS.border);
        pdf.rect(marginL, y, contentW, 7, 'S');
        pdf.setTextColor(...COLORS.slate);
        pdf.setFontSize(8);
        pdf.setFont('helvetica', 'bold');
        pdf.text(k, marginL + 2, y + 4.5);
        pdf.setFont('helvetica', 'normal');
        pdf.setTextColor(...COLORS.text);
        const vLines = pdf.splitTextToSize(v, contentW * 0.65);
        pdf.text(vLines[0], marginL + contentW * 0.32, y + 4.5);
        y += 8;
      }
      y += 4;
    }

    // Content
    if (section.content) {
      const lines = section.content.split('\n');
      for (const line of lines) {
        if (line.trim() === '') {
          y += 3;
          continue;
        }

        const isBullet = line.startsWith('- ') || line.startsWith('• ');
        const isBoldHeading = line.startsWith('**') && line.endsWith('**');

        if (isBoldHeading) {
          checkPage(8);
          pdf.setFont('helvetica', 'bold');
          pdf.setFontSize(9);
          pdf.setTextColor(...COLORS.navy);
          const text = line.slice(2, -2);
          pdf.text(text, marginL, y);
          y += 6;
          pdf.setTextColor(...COLORS.text);
        } else if (isBullet) {
          const text = stripMarkdown(line.slice(2));
          pdf.setFont('helvetica', 'normal');
          pdf.setFontSize(8.5);
          pdf.setTextColor(...COLORS.slate);
          const wrapped = pdf.splitTextToSize(text, contentW - 8);
          checkPage(wrapped.length * 4.5 + 2);
          pdf.text('•', marginL + 2, y);
          pdf.text(wrapped, marginL + 7, y);
          y += wrapped.length * 4.5 + 1;
          pdf.setTextColor(...COLORS.text);
        } else if (!line.startsWith('|')) {
          const text = stripMarkdown(line);
          pdf.setFont('helvetica', 'normal');
          pdf.setFontSize(8.5);
          pdf.setTextColor(...COLORS.text);
          const wrapped = pdf.splitTextToSize(text, contentW);
          checkPage(wrapped.length * 4.5 + 1);
          pdf.text(wrapped, marginL, y);
          y += wrapped.length * 4.5 + 1;
        }
      }
    }

    y += 8;
  }

  // Save
  const blob = pdf.output('blob');
  saveAs(blob, `${filename}.pdf`);
}
