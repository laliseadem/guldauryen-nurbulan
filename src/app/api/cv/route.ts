import { readFile } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";
import {
  PDFDocument,
  StandardFonts,
  rgb,
  pushGraphicsState,
  popGraphicsState,
  moveTo,
  appendBezierCurve,
  closePath,
  clip,
  endPath,
  type PDFFont,
  type PDFPage,
} from "pdf-lib";
import { PROFILE } from "@/data/profile";
import { getPublicCertifications, getPublicProjects } from "@/lib/data";

export const runtime = "nodejs";

// Standard PDF Helvetica uses WinAnsi encoding; transliterate characters outside WinAnsi.
function sanitize(text: string): string {
  return text
    .replace(/İ/g, "I")
    .replace(/ı/g, "i")
    .replace(/Ğ/g, "G")
    .replace(/ğ/g, "g")
    .replace(/Ş/g, "S")
    .replace(/ş/g, "s")
    .replace(/Ł/g, "L")
    .replace(/ł/g, "l")
    .replace(/ț/g, "t")
    .replace(/Ț/g, "T")
    .replace(/ș/g, "s")
    .replace(/Ș/g, "S")
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/[–—]/g, "-")
    .replace(/•/g, "*")
    .replace(/[^\x20-\x7E\xA0-\xFF]/g, "");
}

function wrapText(
  text: string,
  font: PDFFont,
  size: number,
  maxWidth: number
): string[] {
  const safe = sanitize(text);
  const words = safe.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (font.widthOfTextAtSize(candidate, size) <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function drawCircleClipPath(
  page: PDFPage,
  cx: number,
  cy: number,
  r: number
) {
  // Cubic bezier approximation of a circle (kappa = 0.5522847498)
  const k = 0.5522847498 * r;
  page.pushOperators(
    pushGraphicsState(),
    moveTo(cx, cy + r),
    appendBezierCurve(cx + k, cy + r, cx + r, cy + k, cx + r, cy),
    appendBezierCurve(cx + r, cy - k, cx + k, cy - r, cx, cy - r),
    appendBezierCurve(cx - k, cy - r, cx - r, cy - k, cx - r, cy),
    appendBezierCurve(cx - r, cy + k, cx - k, cy + r, cx, cy + r),
    closePath(),
    clip(),
    endPath()
  );
}

function drawSidebarHeading(
  page: PDFPage,
  title: string,
  x: number,
  y: number,
  width: number,
  fontBold: PDFFont
): number {
  page.drawText(sanitize(title.toUpperCase()), {
    x,
    y,
    size: 10,
    font: fontBold,
    color: rgb(1, 1, 1),
  });
  const lineY = y - 5;
  page.drawLine({
    start: { x, y: lineY },
    end: { x: x + width, y: lineY },
    thickness: 0.75,
    color: rgb(0.75, 0.84, 0.9),
  });
  return lineY - 14;
}

function drawMainHeading(
  page: PDFPage,
  title: string,
  x: number,
  y: number,
  width: number,
  fontBold: PDFFont,
  navy: ReturnType<typeof rgb>
): number {
  page.drawText(sanitize(title.toUpperCase()), {
    x,
    y,
    size: 10.5,
    font: fontBold,
    color: navy,
  });
  const lineY = y - 5;
  page.drawLine({
    start: { x, y: lineY },
    end: { x: x + width, y: lineY },
    thickness: 0.9,
    color: navy,
  });
  return lineY - 15;
}

export async function GET() {
  const [projects, certifications] = await Promise.all([
    getPublicProjects(),
    getPublicCertifications(),
  ]);

  const pdf = await PDFDocument.create();
  pdf.setTitle(`${PROFILE.fullName} - CV`);
  pdf.setAuthor(PROFILE.fullName);
  pdf.setSubject(
    "Molecular Biology and Genetics Student | Forensic & Medical Genetics"
  );

  const fontRegular = await pdf.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdf.embedFont(StandardFonts.HelveticaBold);

  // Colors matching inspiration template
  const navy = rgb(0.086, 0.22, 0.325); // #163853
  const navyLightText = rgb(0.84, 0.89, 0.93);
  const slateDark = rgb(0.21, 0.25, 0.31); // #364150
  const bodyColor = rgb(0.25, 0.29, 0.34);
  const muted = rgb(0.45, 0.49, 0.55);
  const lineGray = rgb(0.68, 0.72, 0.76);
  const white = rgb(1, 1, 1);

  const pageWidth = 595.28; // A4
  const pageHeight = 841.89;
  const sidebarWidth = 198;
  const sideX = 24;
  const sideContentW = sidebarWidth - sideX * 2;
  const mainX = sidebarWidth + 30;
  const mainRightMargin = 32;
  const mainW = pageWidth - mainX - mainRightMargin;

  // Load portrait photo
  let portraitImage: Awaited<ReturnType<typeof pdf.embedJpg>> | null = null;
  try {
    const imgPath = path.join(process.cwd(), "public", "profile.jpg");
    const imgBytes = await readFile(imgPath);
    portraitImage = await pdf.embedJpg(imgBytes);
  } catch {
    portraitImage = null;
  }

  const createStyledPage = (): PDFPage => {
    const p = pdf.addPage([pageWidth, pageHeight]);
    p.drawRectangle({
      x: 0,
      y: 0,
      width: sidebarWidth,
      height: pageHeight,
      color: navy,
    });
    return p;
  };

  // =========================================================================
  // PAGE 1
  // =========================================================================
  const page1 = createStyledPage();

  // --- LEFT SIDEBAR (PAGE 1) ---
  let sy = pageHeight - 40;

  // Circular portrait with crisp white ring
  const avatarRadius = 56;
  const avatarCx = sidebarWidth / 2;
  const avatarCy = pageHeight - 98;

  page1.drawCircle({
    x: avatarCx,
    y: avatarCy,
    size: avatarRadius + 4.5,
    color: white,
  });

  if (portraitImage) {
    drawCircleClipPath(page1, avatarCx, avatarCy, avatarRadius);
    const imgSize = avatarRadius * 2;
    page1.drawImage(portraitImage, {
      x: avatarCx - avatarRadius,
      y: avatarCy - avatarRadius,
      width: imgSize,
      height: imgSize,
    });
    page1.pushOperators(popGraphicsState());
  } else {
    page1.drawCircle({
      x: avatarCx,
      y: avatarCy,
      size: avatarRadius,
      color: rgb(0.13, 0.31, 0.44),
    });
    page1.drawText("GN", {
      x: avatarCx - 20,
      y: avatarCy - 10,
      size: 28,
      font: fontBold,
      color: white,
    });
  }

  sy = avatarCy - avatarRadius - 36;

  // CONTACT
  sy = drawSidebarHeading(page1, "Contact", sideX, sy, sideContentW, fontBold);
  const contactLines = [
    PROFILE.email,
    PROFILE.location,
    "linkedin.com/in/guldauryen-nurbulan",
  ];
  for (const item of contactLines) {
    const wrapped = wrapText(item, fontRegular, 8.2, sideContentW - 8);
    for (let i = 0; i < wrapped.length; i++) {
      if (i === 0) {
        page1.drawCircle({
          x: sideX + 2.5,
          y: sy + 2.6,
          size: 1.5,
          color: rgb(0.65, 0.82, 0.88),
        });
      }
      page1.drawText(wrapped[i], {
        x: sideX + 9,
        y: sy,
        size: 8.2,
        font: fontRegular,
        color: navyLightText,
      });
      sy -= 11.5;
    }
    sy -= 2.5;
  }

  // EDUCATION
  sy -= 12;
  sy = drawSidebarHeading(
    page1,
    "Education",
    sideX,
    sy,
    sideContentW,
    fontBold
  );
  for (const edu of PROFILE.education) {
    page1.drawText(sanitize(edu.period.toUpperCase()), {
      x: sideX,
      y: sy,
      size: 7.4,
      font: fontBold,
      color: rgb(0.76, 0.86, 0.92),
    });
    sy -= 10;

    const instLines = wrapText(
      edu.institution.toUpperCase(),
      fontBold,
      8.1,
      sideContentW
    );
    for (const line of instLines) {
      page1.drawText(line, {
        x: sideX,
        y: sy,
        size: 8.1,
        font: fontBold,
        color: white,
      });
      sy -= 10;
    }

    const degLines = wrapText(
      `${edu.degree} - ${edu.field}`,
      fontRegular,
      7.9,
      sideContentW - 8
    );
    for (let i = 0; i < degLines.length; i++) {
      if (i === 0) {
        page1.drawCircle({
          x: sideX + 2,
          y: sy + 2.5,
          size: 1.3,
          color: navyLightText,
        });
      }
      page1.drawText(degLines[i], {
        x: sideX + 8,
        y: sy,
        size: 7.9,
        font: fontRegular,
        color: navyLightText,
      });
      sy -= 10;
    }

    if (edu.grade) {
      page1.drawCircle({
        x: sideX + 2,
        y: sy + 2.5,
        size: 1.3,
        color: navyLightText,
      });
      page1.drawText(sanitize(`Grade: ${edu.grade}`), {
        x: sideX + 8,
        y: sy,
        size: 7.9,
        font: fontRegular,
        color: navyLightText,
      });
      sy -= 10;
    }
    sy -= 7;
  }

  // SKILLS
  sy -= 8;
  sy = drawSidebarHeading(page1, "Skills", sideX, sy, sideContentW, fontBold);
  const sidebarSkills = [
    ...PROFILE.skills.scientific,
    "Leadership",
    "Project Coordination",
    "Public Speaking",
    "Teamwork",
  ];
  for (const skill of sidebarSkills) {
    if (sy < 118) break;
    page1.drawCircle({
      x: sideX + 2,
      y: sy + 2.5,
      size: 1.4,
      color: white,
    });
    page1.drawText(sanitize(skill), {
      x: sideX + 9,
      y: sy,
      size: 8.2,
      font: fontRegular,
      color: navyLightText,
    });
    sy -= 12.2;
  }

  // LANGUAGES
  sy -= 12;
  sy = drawSidebarHeading(
    page1,
    "Languages",
    sideX,
    sy,
    sideContentW,
    fontBold
  );
  for (const lang of PROFILE.languages) {
    if (sy < 30) break;
    page1.drawCircle({
      x: sideX + 2,
      y: sy + 2.5,
      size: 1.4,
      color: white,
    });
    page1.drawText(sanitize(`${lang.name} (${lang.proficiency})`), {
      x: sideX + 9,
      y: sy,
      size: 8,
      font: fontRegular,
      color: navyLightText,
    });
    sy -= 12;
  }

  // --- RIGHT MAIN COLUMN (PAGE 1) ---
  let y = pageHeight - 76;

  // Name: Bold first name + regular navy surname (matches inspiration!)
  const firstName = "GULDAURYEN ";
  const lastName = "NURBULAN";
  page1.drawText(firstName, {
    x: mainX,
    y,
    size: 24,
    font: fontBold,
    color: slateDark,
  });
  const firstNameW = fontBold.widthOfTextAtSize(firstName, 24) + 4;
  page1.drawText(lastName, {
    x: mainX + firstNameW,
    y,
    size: 24,
    font: fontRegular,
    color: navy,
  });

  y -= 18;
  page1.drawText("MOLECULAR BIOLOGY & GENETICS STUDENT  |  4TH YEAR", {
    x: mainX,
    y,
    size: 9.2,
    font: fontRegular,
    color: muted,
  });

  y -= 11;
  page1.drawRectangle({
    x: mainX,
    y,
    width: 44,
    height: 2.8,
    color: navy,
  });

  y -= 36;

  // PROFILE
  y = drawMainHeading(page1, "Profile", mainX, y, mainW, fontBold, navy);
  const profileSummary = PROFILE.summaryParagraphs.slice(0, 3).join(" ");
  const profileLines = wrapText(profileSummary, fontRegular, 9, mainW);
  for (const line of profileLines) {
    page1.drawText(line, {
      x: mainX,
      y,
      size: 9,
      font: fontRegular,
      color: bodyColor,
    });
    y -= 13;
  }

  y -= 20;

  // WORK EXPERIENCE (with vertical timeline line & dots matching inspiration)
  y = drawMainHeading(
    page1,
    "Experience & Leadership",
    mainX,
    y,
    mainW,
    fontBold,
    navy
  );

  const timelineX = mainX + 4;
  const textX = mainX + 16;
  const textW = mainW - 16;
  const timelineStartY = y + 2;
  let timelineEndY = timelineStartY;

  const dotPositions: number[] = [];

  for (const exp of PROFILE.experience) {
    if (y < 68) break;

    dotPositions.push(y + 2.8);
    timelineEndY = y - 10;

    // Right-aligned period
    const periodText = sanitize(exp.period);
    const periodW = fontRegular.widthOfTextAtSize(periodText, 7.6);
    page1.drawText(periodText, {
      x: mainX + mainW - periodW,
      y: y + 0.5,
      size: 7.6,
      font: fontRegular,
      color: muted,
    });

    // Organization bold (truncated cleanly if overlapping date)
    const maxOrgW = mainW - 16 - periodW - 8;
    const orgLines = wrapText(exp.organization, fontBold, 9.2, maxOrgW);
    for (const line of orgLines) {
      page1.drawText(line, {
        x: textX,
        y,
        size: 9.2,
        font: fontBold,
        color: slateDark,
      });
      y -= 11.5;
    }

    // Role subtitle
    const roleLines = wrapText(
      `${exp.role}${exp.location ? `  |  ${exp.location}` : ""}`,
      fontRegular,
      8.3,
      textW
    );
    for (const line of roleLines) {
      page1.drawText(line, {
        x: textX,
        y,
        size: 8.3,
        font: fontRegular,
        color: navy,
      });
      y -= 11;
    }

    // Bullet description
    const descLines = wrapText(exp.description, fontRegular, 8.2, textW - 9);
    for (let i = 0; i < descLines.length; i++) {
      if (i === 0) {
        page1.drawCircle({
          x: textX + 2.5,
          y: y + 2.5,
          size: 1.3,
          color: slateDark,
        });
      }
      page1.drawText(descLines[i], {
        x: textX + 9,
        y,
        size: 8.2,
        font: fontRegular,
        color: bodyColor,
      });
      y -= 11;
      timelineEndY = y + 6;
    }

    if (exp.note) {
      const noteLines = wrapText(`Note: ${exp.note}`, fontRegular, 7.6, textW - 9);
      for (const line of noteLines) {
        page1.drawText(line, {
          x: textX + 9,
          y,
          size: 7.6,
          font: fontRegular,
          color: muted,
        });
        y -= 10;
        timelineEndY = y + 6;
      }
    }

    y -= 11;
  }

  // Draw vertical timeline rail first, then dots cleanly on top
  if (timelineEndY < timelineStartY) {
    page1.drawLine({
      start: { x: timelineX, y: dotPositions[0] ?? timelineStartY },
      end: { x: timelineX, y: timelineEndY },
      thickness: 0.75,
      color: lineGray,
    });
  }
  for (const dotY of dotPositions) {
    page1.drawCircle({
      x: timelineX,
      y: dotY,
      size: 2.8,
      color: navy,
    });
  }

  // =========================================================================
  // PAGE 2 (Cohesive continuation with navy sidebar)
  // =========================================================================
  const page2 = createStyledPage();

  // --- LEFT SIDEBAR (PAGE 2) ---
  let s2y = pageHeight - 54;
  s2y = drawSidebarHeading(
    page2,
    "Focus Areas",
    sideX,
    s2y,
    sideContentW,
    fontBold
  );
  for (const area of PROFILE.focusAreas) {
    page2.drawCircle({ x: sideX + 2, y: s2y + 2.5, size: 1.4, color: white });
    page2.drawText(sanitize(area), {
      x: sideX + 9,
      y: s2y,
      size: 8.4,
      font: fontRegular,
      color: navyLightText,
    });
    s2y -= 13;
  }

  s2y -= 16;
  s2y = drawSidebarHeading(
    page2,
    "Additional Skills",
    sideX,
    s2y,
    sideContentW,
    fontBold
  );
  for (const skill of [
    "Intercultural Communication",
    "Event Organization",
    "Volunteering",
    "Microsoft Office",
  ]) {
    page2.drawCircle({ x: sideX + 2, y: s2y + 2.5, size: 1.4, color: white });
    page2.drawText(sanitize(skill), {
      x: sideX + 9,
      y: s2y,
      size: 8.1,
      font: fontRegular,
      color: navyLightText,
    });
    s2y -= 12.5;
  }

  s2y -= 16;
  s2y = drawSidebarHeading(
    page2,
    "Highlights",
    sideX,
    s2y,
    sideContentW,
    fontBold
  );
  for (const stat of PROFILE.stats) {
    page2.drawText(sanitize(stat.value), {
      x: sideX,
      y: s2y,
      size: 11,
      font: fontBold,
      color: white,
    });
    s2y -= 11;
    page2.drawText(sanitize(stat.label), {
      x: sideX,
      y: s2y,
      size: 7.8,
      font: fontRegular,
      color: navyLightText,
    });
    s2y -= 18;
  }

  // Footer note at bottom of page 2 sidebar
  page2.drawText("References available upon request.", {
    x: sideX,
    y: 44,
    size: 7.5,
    font: fontRegular,
    color: rgb(0.68, 0.78, 0.85),
  });

  // --- RIGHT MAIN COLUMN (PAGE 2) ---
  let y2 = pageHeight - 54;

  // HONORS & AWARDS
  y2 = drawMainHeading(
    page2,
    "Honors & Awards",
    mainX,
    y2,
    mainW,
    fontBold,
    navy
  );
  for (const award of PROFILE.awards) {
    const dateW = fontRegular.widthOfTextAtSize(sanitize(award.dateLabel), 7.8);
    page2.drawText(sanitize(award.dateLabel), {
      x: mainX + mainW - dateW,
      y: y2,
      size: 7.8,
      font: fontRegular,
      color: muted,
    });
    const tLines = wrapText(award.title, fontBold, 9.3, mainW - dateW - 10);
    for (const line of tLines) {
      page2.drawText(line, {
        x: mainX,
        y: y2,
        size: 9.3,
        font: fontBold,
        color: slateDark,
      });
      y2 -= 11.5;
    }
    const issLines = wrapText(award.issuer, fontRegular, 8.2, mainW);
    for (const line of issLines) {
      page2.drawText(line, {
        x: mainX,
        y: y2,
        size: 8.2,
        font: fontRegular,
        color: navy,
      });
      y2 -= 10.5;
    }
    const dLines = wrapText(award.description, fontRegular, 8.3, mainW);
    for (const line of dLines) {
      page2.drawText(line, {
        x: mainX,
        y: y2,
        size: 8.3,
        font: fontRegular,
        color: bodyColor,
      });
      y2 -= 11;
    }
    y2 -= 10;
  }

  // PROJECTS
  if (projects.length > 0) {
    y2 -= 10;
    y2 = drawMainHeading(
      page2,
      "Projects & Initiatives",
      mainX,
      y2,
      mainW,
      fontBold,
      navy
    );
    for (const proj of projects) {
      const tfText = sanitize(proj.timeframe || "");
      const tfW = tfText ? fontRegular.widthOfTextAtSize(tfText, 7.8) : 0;
      if (tfText) {
        page2.drawText(tfText, {
          x: mainX + mainW - tfW,
          y: y2,
          size: 7.8,
          font: fontRegular,
          color: muted,
        });
      }
      const pLines = wrapText(proj.title, fontBold, 9.2, mainW - tfW - 10);
      for (const line of pLines) {
        page2.drawText(line, {
          x: mainX,
          y: y2,
          size: 9.2,
          font: fontBold,
          color: slateDark,
        });
        y2 -= 11.5;
      }
      const meta = [proj.role, proj.association].filter(Boolean).join(" | ");
      if (meta) {
        page2.drawText(sanitize(meta), {
          x: mainX,
          y: y2,
          size: 8.1,
          font: fontRegular,
          color: navy,
        });
        y2 -= 10.5;
      }
      const sLines = wrapText(proj.summary, fontRegular, 8.2, mainW);
      for (const line of sLines) {
        page2.drawText(line, {
          x: mainX,
          y: y2,
          size: 8.2,
          font: fontRegular,
          color: bodyColor,
        });
        y2 -= 11;
      }
      y2 -= 9;
    }
  }

  // VOLUNTEERING
  y2 -= 10;
  y2 = drawMainHeading(
    page2,
    "Volunteering",
    mainX,
    y2,
    mainW,
    fontBold,
    navy
  );
  for (const vol of PROFILE.volunteering) {
    const vpW = fontRegular.widthOfTextAtSize(sanitize(vol.period), 7.8);
    page2.drawText(sanitize(vol.period), {
      x: mainX + mainW - vpW,
      y: y2,
      size: 7.8,
      font: fontRegular,
      color: muted,
    });
    page2.drawText(sanitize(`${vol.role} - ${vol.organization}`), {
      x: mainX,
      y: y2,
      size: 9.2,
      font: fontBold,
      color: slateDark,
    });
    y2 -= 12;
    for (const bullet of vol.bullets) {
      const bLines = wrapText(bullet, fontRegular, 8.2, mainW - 10);
      for (let i = 0; i < bLines.length; i++) {
        if (i === 0) {
          page2.drawCircle({
            x: mainX + 2.5,
            y: y2 + 2.5,
            size: 1.3,
            color: slateDark,
          });
        }
        page2.drawText(bLines[i], {
          x: mainX + 9,
          y: y2,
          size: 8.2,
          font: fontRegular,
          color: bodyColor,
        });
        y2 -= 11;
      }
    }
    y2 -= 9;
  }

  // CERTIFICATIONS
  if (certifications.length > 0) {
    y2 -= 10;
    y2 = drawMainHeading(
      page2,
      "Licenses & Certifications",
      mainX,
      y2,
      mainW,
      fontBold,
      navy
    );
    for (const cert of certifications) {
      if (y2 < 46) break;
      const dText = sanitize(cert.dateLabel || "");
      const dW = dText ? fontRegular.widthOfTextAtSize(dText, 7.6) : 0;
      if (dText) {
        page2.drawText(dText, {
          x: mainX + mainW - dW,
          y: y2,
          size: 7.6,
          font: fontRegular,
          color: muted,
        });
      }
      const cLines = wrapText(cert.title, fontBold, 8.6, mainW - dW - 10);
      for (const line of cLines) {
        page2.drawText(line, {
          x: mainX,
          y: y2,
          size: 8.6,
          font: fontBold,
          color: slateDark,
        });
        y2 -= 10.5;
      }
      if (cert.issuer) {
        const iLines = wrapText(cert.issuer, fontRegular, 7.9, mainW);
        for (const line of iLines) {
          page2.drawText(line, {
            x: mainX,
            y: y2,
            size: 7.9,
            font: fontRegular,
            color: navy,
          });
          y2 -= 10;
        }
      }
      y2 -= 5;
    }
  }

  const bytes = await pdf.save();

  return new NextResponse(Buffer.from(bytes), {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition":
        'attachment; filename="Guldauryen-Nurbulan-CV.pdf"',
      "Cache-Control": "no-store",
    },
  });
}
