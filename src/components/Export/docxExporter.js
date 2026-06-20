import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  AlignmentType,
  BorderStyle,
  Table,
  TableRow,
  TableCell,
  WidthType,
  ShadingType,
  Header,
  Footer,
  PageNumber,
} from 'docx';
import { saveAs } from 'file-saver';

const COLORS = {
  navy: '1a1a2e',
  indigo: '4f46e5',
  indigo_light: 'eef2ff',
  emerald: '10b981',
  slate: '475569',
  lightGray: 'f8fafc',
  border: 'e2e8f0',
  white: 'ffffff',
};

function bold(text, size = 22, color = '1e293b') {
  return new TextRun({ text, bold: true, size, color, font: 'Calibri' });
}

function normal(text, size = 20, color = '475569') {
  return new TextRun({ text, size, color, font: 'Calibri' });
}

function parseContentToParagraphs(content) {
  if (!content) return [];
  const lines = content.split('\n');
  const paragraphs = [];

  for (const line of lines) {
    if (line.trim() === '') {
      paragraphs.push(new Paragraph({ text: '', spacing: { after: 100 } }));
      continue;
    }

    // Bullet line
    if (line.startsWith('- ') || line.startsWith('• ')) {
      const text = line.slice(2).trim();
      const parts = parseBold(text);
      paragraphs.push(
        new Paragraph({
          bullet: { level: 0 },
          children: parts,
          spacing: { after: 60 },
        })
      );
      continue;
    }

    // Bold heading line **...**
    if (line.startsWith('**') && line.endsWith('**')) {
      paragraphs.push(
        new Paragraph({
          children: [bold(line.slice(2, -2), 22, '1e293b')],
          spacing: { before: 200, after: 80 },
        })
      );
      continue;
    }

    // Table header/row lines — skip (tables handled separately)
    if (line.startsWith('|')) {
      continue;
    }

    // Normal text with possible inline bold
    const parts = parseBold(line);
    paragraphs.push(
      new Paragraph({
        children: parts,
        spacing: { after: 80 },
      })
    );
  }

  return paragraphs;
}

function parseBold(text) {
  const parts = [];
  const segments = text.split(/(\*\*[^*]+\*\*)/g);
  for (const seg of segments) {
    if (seg.startsWith('**') && seg.endsWith('**')) {
      parts.push(bold(seg.slice(2, -2), 20, '1e293b'));
    } else if (seg) {
      parts.push(normal(seg));
    }
  }
  return parts.length ? parts : [normal(text)];
}

function buildTable2Col(rows) {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: rows.map(([k, v], i) =>
      new TableRow({
        children: [
          new TableCell({
            children: [new Paragraph({ children: [bold(k, 19, '1e293b')], spacing: { before: 60, after: 60 } })],
            width: { size: 30, type: WidthType.PERCENTAGE },
            shading: { type: ShadingType.SOLID, color: i % 2 === 0 ? 'f8fafc' : 'ffffff' },
            borders: {
              top: { style: BorderStyle.SINGLE, size: 1, color: 'e2e8f0' },
              bottom: { style: BorderStyle.SINGLE, size: 1, color: 'e2e8f0' },
              left: { style: BorderStyle.SINGLE, size: 1, color: 'e2e8f0' },
              right: { style: BorderStyle.SINGLE, size: 1, color: 'e2e8f0' },
            },
          }),
          new TableCell({
            children: [new Paragraph({ children: [normal(v, 19)], spacing: { before: 60, after: 60 } })],
            width: { size: 70, type: WidthType.PERCENTAGE },
            shading: { type: ShadingType.SOLID, color: i % 2 === 0 ? 'f8fafc' : 'ffffff' },
            borders: {
              top: { style: BorderStyle.SINGLE, size: 1, color: 'e2e8f0' },
              bottom: { style: BorderStyle.SINGLE, size: 1, color: 'e2e8f0' },
              left: { style: BorderStyle.SINGLE, size: 1, color: 'e2e8f0' },
              right: { style: BorderStyle.SINGLE, size: 1, color: 'e2e8f0' },
            },
          }),
        ],
      })
    ),
  });
}

function buildSectionElements(section, index) {
  const elements = [];

  // Section heading
  elements.push(
    new Paragraph({
      children: [
        new TextRun({
          text: `${index + 1}. ${section.title}`,
          bold: true,
          size: 24,
          color: COLORS.navy,
          font: 'Calibri',
        }),
      ],
      spacing: { before: 300, after: 120 },
      border: {
        bottom: { style: BorderStyle.SINGLE, size: 4, color: COLORS.indigo },
      },
    })
  );

  // Table (vendor assurance etc)
  if (section.table) {
    elements.push(buildTable2Col(section.table));
    elements.push(new Paragraph({ text: '', spacing: { after: 120 } }));
  }

  // Content paragraphs
  if (section.content) {
    elements.push(...parseContentToParagraphs(section.content));
  }

  return elements;
}

export async function exportToDocx(doc, filename) {
  const allElements = [];

  // Title page elements
  allElements.push(
    new Paragraph({
      children: [
        new TextRun({
          text: doc.title.toUpperCase(),
          bold: true,
          size: 36,
          color: COLORS.navy,
          font: 'Calibri',
        }),
      ],
      alignment: AlignmentType.CENTER,
      spacing: { before: 400, after: 200 },
    }),
    new Paragraph({
      children: [normal(doc.subtitle, 20, '64748b')],
      alignment: AlignmentType.CENTER,
      spacing: { after: 600 },
    }),
    new Paragraph({
      border: {
        bottom: { style: BorderStyle.SINGLE, size: 6, color: COLORS.indigo },
      },
      spacing: { after: 400 },
    })
  );

  // Sections
  for (let i = 0; i < doc.sections.length; i++) {
    allElements.push(...buildSectionElements(doc.sections[i], i));
  }

  const document = new Document({
    sections: [
      {
        properties: {
          page: {
            margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 },
          },
        },
        headers: {
          default: new Header({
            children: [
              new Paragraph({
                children: [
                  new TextRun({
                    text: doc.title,
                    size: 16,
                    color: '94a3b8',
                    font: 'Calibri',
                  }),
                ],
                alignment: AlignmentType.RIGHT,
              }),
            ],
          }),
        },
        footers: {
          default: new Footer({
            children: [
              new Paragraph({
                children: [
                  new TextRun({ text: 'Page ', size: 16, color: '94a3b8', font: 'Calibri' }),
                  new TextRun({ children: [PageNumber.CURRENT], size: 16, color: '94a3b8', font: 'Calibri' }),
                  new TextRun({ text: ' of ', size: 16, color: '94a3b8', font: 'Calibri' }),
                  new TextRun({ children: [PageNumber.TOTAL_PAGES], size: 16, color: '94a3b8', font: 'Calibri' }),
                ],
                alignment: AlignmentType.CENTER,
              }),
            ],
          }),
        },
        children: allElements,
      },
    ],
  });

  const buffer = await Packer.toBlob(document);
  saveAs(buffer, `${filename}.docx`);
}
