import {
  ABOUT_DATA,
  CONTACT_CHANNELS,
  HERO_DATA,
  PROJECTS,
  SKILL_CATEGORIES,
} from '../data/portfolioData';

function escapePdfText(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)')
    .replace(/[^\x20-\x7E]/g, '-');
}

function wrapLine(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ` ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) {
    lines.push(current);
  }
  return lines;
}

export function generateResumePdfBlob(): Blob {
  const commands: string[] = [];
  let y = 754;
  const minY = 82;

  const pushText = (
    text: string,
    x: number,
    fontSize: number,
    font: 'F1' | 'F2' | 'F3' = 'F1',
    rgb: [number, number, number] = [0.1, 0.14, 0.22],
    lineStep = fontSize + 5
  ) => {
    if (y < minY) return;
    commands.push('BT');
    commands.push(`/${font} ${fontSize} Tf`);
    commands.push(`${rgb[0]} ${rgb[1]} ${rgb[2]} rg`);
    commands.push(`1 0 0 1 ${x} ${y} Tm`);
    commands.push(`(${escapePdfText(text)}) Tj`);
    commands.push('ET');
    y -= lineStep;
  };

  const pushRule = (yPos: number) => {
    commands.push('0.78 0.83 0.92 RG');
    commands.push('0.75 w');
    commands.push(`54 ${yPos} m 558 ${yPos} l S`);
  };

  const contactLine = [
    ABOUT_DATA.education.location,
    ...CONTACT_CHANNELS.map((c) => c.displayValue),
  ].join('  |  ');

  // Header
  pushText('SURYA S', 54, 22, 'F2', [0.04, 0.08, 0.16], 26);
  pushText(
    'BTech Computer Science Engineering (AI & ML) | Aspiring Software Developer',
    54,
    10.5,
    'F2',
    [0.14, 0.35, 0.72],
    15
  );
  pushText(contactLine, 54, 9.5, 'F1', [0.32, 0.37, 0.46], 16);

  pushRule(y + 4);
  y -= 14;

  // Profile Summary
  pushText('PROFILE', 54, 11, 'F2', [0.14, 0.35, 0.72], 15);
  for (const line of wrapLine(HERO_DATA.bio, 92)) {
    pushText(line, 54, 10, 'F1', [0.15, 0.18, 0.25], 14);
  }
  y -= 8;

  // Education
  pushText('EDUCATION', 54, 11, 'F2', [0.14, 0.35, 0.72], 15);
  pushText(
    `${ABOUT_DATA.education.degree}  -  ${ABOUT_DATA.education.institution}`,
    54,
    10.5,
    'F2',
    [0.08, 0.11, 0.18],
    14
  );
  pushText(
    `${ABOUT_DATA.education.status}  |  ${ABOUT_DATA.education.location}`,
    54,
    9.5,
    'F1',
    [0.32, 0.37, 0.46],
    16
  );
  y -= 6;

  // Technical Skills
  pushText('TECHNICAL SKILLS', 54, 11, 'F2', [0.14, 0.35, 0.72], 15);
  for (const cat of SKILL_CATEGORIES) {
    const line = `${cat.title}: ${cat.skills.join(', ')}`;
    for (const wrapped of wrapLine(line, 90)) {
      pushText(wrapped, 54, 10, 'F1', [0.15, 0.18, 0.25], 14);
    }
  }
  y -= 8;

  // Projects
  pushText('PROJECTS', 54, 11, 'F2', [0.14, 0.35, 0.72], 14);
  for (const project of PROJECTS) {
    const projectMeta =
      project.tags.length > 0
        ? project.tags.join(', ')
        : [project.category, project.status].filter(Boolean).join(' - ');
    pushText(
      projectMeta ? `${project.title}  (${projectMeta})` : project.title,
      54,
      10,
      'F2',
      [0.08, 0.11, 0.18],
      13
    );
    for (const line of wrapLine(project.fullDescription, 92)) {
      pushText(line, 62, 9, 'F1', [0.22, 0.26, 0.34], 12);
    }
    for (const bullet of project.highlights) {
      for (const wrappedBullet of wrapLine(`- ${bullet}`, 90)) {
        pushText(wrappedBullet, 66, 8.5, 'F1', [0.3, 0.35, 0.44], 11.5);
      }
    }
    y -= 4;
  }

  // Availability footer
  pushRule(72);
  commands.push('BT');
  commands.push('/F1 8.5 Tf');
  commands.push('0.4 0.45 0.55 rg');
  commands.push('1 0 0 1 54 56 Tm');
  commands.push(`(${escapePdfText(HERO_DATA.availability)}) Tj`);
  commands.push('ET');

  const streamContent = commands.join('\n');

  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R /F3 6 0 R >> >> /Contents 7 0 R >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    '6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Courier >>\nendobj\n',
    `7 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];

  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }

  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

  return new Blob([pdf], { type: 'application/pdf' });
}

export function triggerResumeDownload(): boolean {
  try {
    const blob = generateResumePdfBlob();
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'Surya_S_Resume.pdf';
    anchor.style.display = 'none';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    window.setTimeout(() => URL.revokeObjectURL(url), 10000);
    return true;
  } catch {
    return false;
  }
}
