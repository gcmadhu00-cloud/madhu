import { jsPDF } from 'jspdf';
import {
  EDUCATION_TIMELINE,
  FOCUS_AREAS,
  PORTFOLIO_PROFILE,
  PROJECTS,
  SkillCategory,
  TECHNICAL_SKILLS,
} from '../data/portfolioData';

export function generateResumePdf(): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const marginX = 18;
  const contentWidth = pageWidth - marginX * 2;
  let y = 20;

  const ensureSpace = (neededMm: number) => {
    if (y + neededMm > 276) {
      doc.addPage();
      y = 20;
    }
  };

  // Header
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(24, 20, 38);
  doc.text(PORTFOLIO_PROFILE.name.toUpperCase(), marginX, y);

  y += 6.5;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.setTextColor(91, 33, 182);
  doc.text(PORTFOLIO_PROFILE.roleLine, marginX, y, { maxWidth: contentWidth });

  y += 6;
  doc.setFontSize(9.5);
  doc.setTextColor(60, 60, 75);
  doc.text(`Email: ${PORTFOLIO_PROFILE.email}`, marginX, y);

  y += 4;
  doc.setDrawColor(124, 58, 237);
  doc.setLineWidth(0.5);
  doc.line(marginX, y, pageWidth - marginX, y);
  y += 8;

  const drawSectionHeading = (title: string) => {
    ensureSpace(14);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(24, 20, 38);
    doc.text(title.toUpperCase(), marginX, y);
    y += 1.8;
    doc.setDrawColor(210, 208, 222);
    doc.setLineWidth(0.3);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += 5.5;
  };

  // Profile Summary
  drawSectionHeading('Profile Summary');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(45, 45, 58);
  const bioLines = doc.splitTextToSize(PORTFOLIO_PROFILE.aboutBiography, contentWidth);
  doc.text(bioLines, marginX, y);
  y += bioLines.length * 4.5 + 5;

  // Education
  drawSectionHeading('Education');
  for (const edu of EDUCATION_TIMELINE) {
    ensureSpace(18);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(24, 20, 38);
    doc.text(`${edu.degree} – ${edu.fullTitle}`, marginX, y);

    const statusText = edu.expectedGraduation
      ? `${edu.status} (Expected ${edu.expectedGraduation})`
      : edu.status;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(16, 130, 95);
    doc.text(statusText, pageWidth - marginX, y, { align: 'right' });

    y += 4.5;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(70, 66, 90);
    const subline = edu.specialization
      ? `${edu.institution} | Specialization: ${edu.specialization}`
      : edu.institution;
    doc.text(subline, marginX, y);
    y += 6.5;
  }
  y += 2;

  // Technical Skills
  drawSectionHeading('Technical Skills');
  const categories: SkillCategory[] = [
    'Programming',
    'Database Management',
    'Data Analytics',
    'Artificial Intelligence',
  ];
  for (const category of categories) {
    ensureSpace(8);
    const names = TECHNICAL_SKILLS.filter((s) => s.category === category)
      .map((s) => s.name)
      .join(', ');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(24, 20, 38);
    doc.text(`${category}:`, marginX, y);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(55, 55, 70);
    doc.text(names, marginX + 44, y, { maxWidth: contentWidth - 44 });
    y += 5.5;
  }
  y += 3;

  // Projects
  drawSectionHeading('Projects');
  for (const project of PROJECTS) {
    ensureSpace(24);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(24, 20, 38);
    doc.text(project.title, marginX, y);
    y += 4.5;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(55, 55, 70);
    const descLines = doc.splitTextToSize(project.description, contentWidth);
    doc.text(descLines, marginX, y);
    y += descLines.length * 4.2 + 2;

    if (project.technologies.length > 0) {
      doc.setFont('helvetica', 'italic');
      doc.setFontSize(8.5);
      doc.setTextColor(91, 33, 182);
      doc.text(`Focus / Stack: ${project.technologies.join(' · ')}`, marginX, y);
      y += 5.5;
    } else {
      y += 2;
    }
  }

  // Areas of Focus
  drawSectionHeading('Areas of Interest');
  const areasText = FOCUS_AREAS.map((a) => `${a.title} (${a.description})`).join('\n');
  const areaLines = doc.splitTextToSize(areasText, contentWidth);
  ensureSpace(areaLines.length * 4.3 + 4);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(55, 55, 70);
  doc.text(areaLines, marginX, y);

  doc.save('Madhu_GC_Resume.pdf');
}
