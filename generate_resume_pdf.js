const { PDFDocument, StandardFonts, rgb, degrees } = require('pdf-lib');
const fs = require('fs');
const path = require('path');

async function createResume() {
  const pdfDoc = await PDFDocument.create();
  
  // A4 size: 595.28 x 841.89 points
  const pageWidth = 595.28;
  const pageHeight = 841.89;
  const page = pdfDoc.addPage([pageWidth, pageHeight]);

  const timesRoman = await pdfDoc.embedFont(StandardFonts.TimesRoman);
  const timesBold = await pdfDoc.embedFont(StandardFonts.TimesRomanBold);
  const timesItalic = await pdfDoc.embedFont(StandardFonts.TimesRomanItalic);
  const helvetica = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const helveticaBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  const marginX = 45;
  const contentWidth = pageWidth - marginX * 2;
  let currentY = pageHeight - 48;

  const textColor = rgb(0.1, 0.1, 0.1);
  const subtextColor = rgb(0.2, 0.2, 0.2);
  const lineCol = rgb(0.2, 0.2, 0.2);
  const bulletColor = rgb(0.1, 0.1, 0.1);

  // --- HEADER ---
  page.drawText('John Kurian', {
    x: marginX,
    y: currentY,
    size: 24,
    font: timesBold,
    color: textColor,
  });
  currentY -= 17;

  page.drawText('Computer Science Undergraduate \u2014 Data Science', {
    x: marginX,
    y: currentY,
    size: 10,
    font: timesRoman,
    color: subtextColor,
  });
  currentY -= 14;

  const contactItems = [
    { label: 'Email: ', val: 'johnkurian0823@gmail.com', link: 'mailto:johnkurian0823@gmail.com' },
    { label: 'Phone: ', val: '+91 9497457871', link: 'tel:+919497457871' },
    { label: 'GitHub: ', val: 'github.com/johnkurian261', link: 'https://github.com/johnkurian261' },
    { label: 'Portfolio: ', val: 'https://portfolio-kurian.vercel.app/', link: 'https://portfolio-kurian.vercel.app/' },
    { label: 'LinkedIn: ', val: 'linkedin.com/in/john-kurian-4475903a0', link: 'https://linkedin.com/in/john-kurian-4475903a0' },
  ];

  for (const item of contactItems) {
    page.drawText(item.label + item.val, {
      x: marginX,
      y: currentY,
      size: 9,
      font: timesRoman,
      color: subtextColor,
    });
    currentY -= 12;
  }

  currentY -= 6;

  // Helper for section titles
  function drawSectionHeader(title) {
    currentY -= 4;
    page.drawText(title, {
      x: marginX,
      y: currentY,
      size: 13,
      font: timesBold,
      color: textColor,
    });
    currentY -= 5;
    page.drawLine({
      start: { x: marginX, y: currentY },
      end: { x: marginX + contentWidth, y: currentY },
      thickness: 0.75,
      color: lineCol,
    });
    currentY -= 13;
  }

  // Helper for wrapped text
  function drawWrappedText(text, font, size, color, indent = 0, lineSpacing = 12) {
    const words = text.split(' ');
    let line = '';
    const maxWidth = contentWidth - indent;

    for (let n = 0; n < words.length; n++) {
      const testLine = line + (line === '' ? '' : ' ') + words[n];
      const testWidth = font.widthOfTextAtSize(testLine, size);
      if (testWidth > maxWidth && n > 0) {
        page.drawText(line, {
          x: marginX + indent,
          y: currentY,
          size: size,
          font: font,
          color: color,
        });
        line = words[n];
        currentY -= lineSpacing;
      } else {
        line = testLine;
      }
    }
    if (line !== '') {
      page.drawText(line, {
        x: marginX + indent,
        y: currentY,
        size: size,
        font: font,
        color: color,
      });
      currentY -= lineSpacing;
    }
  }

  // --- PROFILE ---
  drawSectionHeader('Profile');
  drawWrappedText(
    'Final-year Computer Science undergraduate seeking opportunities in Frontend Development, UI/UX Design, Product Design, and Software Testing. Passionate about building responsive web applications, creating intuitive user experiences, and ensuring software quality through effective testing and problem solving.',
    timesRoman,
    9.5,
    textColor,
    0,
    13
  );
  currentY -= 5;

  // --- EDUCATION ---
  drawSectionHeader('Education');
  page.drawText('Mar Athanasius College of Engineering', {
    x: marginX,
    y: currentY,
    size: 10,
    font: timesBold,
    color: textColor,
  });
  const dateStr = '2023\u20132027';
  const dateWidth = timesRoman.widthOfTextAtSize(dateStr, 9.5);
  page.drawText(dateStr, {
    x: marginX + contentWidth - dateWidth,
    y: currentY,
    size: 9.5,
    font: timesRoman,
    color: textColor,
  });
  currentY -= 12;

  page.drawText('B.Tech Computer Science with Data Science', {
    x: marginX,
    y: currentY,
    size: 9.5,
    font: timesRoman,
    color: textColor,
  });
  currentY -= 11;

  page.drawText('CGPA: 7.2', {
    x: marginX,
    y: currentY,
    size: 9.5,
    font: timesRoman,
    color: textColor,
  });
  currentY -= 12;

  // --- EXPERIENCE ---
  drawSectionHeader('Experience');

  // Job 1
  page.drawText('Machine Learning Intern', {
    x: marginX,
    y: currentY,
    size: 10,
    font: timesBold,
    color: textColor,
  });
  const mlWidth = timesBold.widthOfTextAtSize('Machine Learning Intern', 10);
  page.drawText(' \u2014 Jyesta Corporation', {
    x: marginX + mlWidth,
    y: currentY,
    size: 10,
    font: timesRoman,
    color: textColor,
  });
  currentY -= 12;

  const mlBullets = [
    'Worked on data preprocessing, feature engineering, machine learning model development and evaluation.',
    'Assisted in improving model performance using Python-based ML workflows.',
  ];
  for (const b of mlBullets) {
    page.drawText('\u2022', { x: marginX + 6, y: currentY, size: 8, font: timesBold, color: bulletColor });
    drawWrappedText(b, timesRoman, 9.5, textColor, 18, 12);
  }
  currentY -= 3;

  // Job 2
  page.drawText('Design Head', {
    x: marginX,
    y: currentY,
    size: 10,
    font: timesBold,
    color: textColor,
  });
  const dhWidth = timesBold.widthOfTextAtSize('Design Head', 10);
  page.drawText(' \u2014 Telei, TAKSHAK\u201925', {
    x: marginX + dhWidth,
    y: currentY,
    size: 10,
    font: timesRoman,
    color: textColor,
  });
  currentY -= 12;

  const designBullets = [
    'Led branding and UI/UX design for the flagship automobile showcase.',
    'Coordinated with media, logistics and technical teams.',
  ];
  for (const b of designBullets) {
    page.drawText('\u2022', { x: marginX + 6, y: currentY, size: 8, font: timesBold, color: bulletColor });
    drawWrappedText(b, timesRoman, 9.5, textColor, 18, 12);
  }
  currentY -= 6;

  // --- TECHNICAL SKILLS ---
  drawSectionHeader('Technical Skills');

  const techRows = [
    { label: 'Languages: ', val: 'Python, Java, C, SQL, HTML' },
    { label: 'Tools: ', val: 'Git, GitHub, VS Code' },
    { label: 'Domains: ', val: 'Machine Learning, AI, Data Science, Data Analytics, IoT' },
  ];
  for (const row of techRows) {
    page.drawText(row.label, {
      x: marginX,
      y: currentY,
      size: 9.5,
      font: timesBold,
      color: textColor,
    });
    const labelW = timesBold.widthOfTextAtSize(row.label, 9.5);
    page.drawText(row.val, {
      x: marginX + labelW,
      y: currentY,
      size: 9.5,
      font: timesRoman,
      color: textColor,
    });
    currentY -= 12;
  }
  currentY -= 4;

  // --- PROJECTS ---
  drawSectionHeader('Projects');

  // Project 1
  page.drawText('ESP32 Plant Health Monitoring System', {
    x: marginX,
    y: currentY,
    size: 10,
    font: timesBold,
    color: textColor,
  });
  currentY -= 12;

  const espBullets = [
    'Developed an ESP32-based IoT monitoring system for plant health.',
    'Detected dehydration, stress and pest attack indicators.',
    'Presented the project at IEEE .hack 2025.',
  ];
  for (const b of espBullets) {
    page.drawText('\u2022', { x: marginX + 6, y: currentY, size: 8, font: timesBold, color: bulletColor });
    drawWrappedText(b, timesRoman, 9.5, textColor, 18, 12);
  }
  currentY -= 3;

  // Project 2
  page.drawText('Blink Translator \u2013 Python-Based Morse Code Translator', {
    x: marginX,
    y: currentY,
    size: 10,
    font: timesBold,
    color: textColor,
  });
  currentY -= 12;

  const blinkBullets = [
    'Developed a Python application to encode plain text into Morse code and decode Morse code back into readable text.',
    'Implemented efficient dictionary-based translation using Python data structures and string manipulation techniques.',
    'Built a simple command-line interface for fast and accurate real-time translation.',
  ];
  for (const b of blinkBullets) {
    page.drawText('\u2022', { x: marginX + 6, y: currentY, size: 8, font: timesBold, color: bulletColor });
    drawWrappedText(b, timesRoman, 9.5, textColor, 18, 12);
  }
  page.drawText('\u2022', { x: marginX + 6, y: currentY, size: 8, font: timesBold, color: bulletColor });
  page.drawText('GitHub: ', {
    x: marginX + 18,
    y: currentY,
    size: 9.5,
    font: timesBold,
    color: textColor,
  });
  const ghLabelW = timesBold.widthOfTextAtSize('GitHub: ', 9.5);
  page.drawText('github.com/johnkurian261/blink-translator', {
    x: marginX + 18 + ghLabelW,
    y: currentY,
    size: 9.5,
    font: timesRoman,
    color: textColor,
  });
  currentY -= 16;

  // --- SOFT SKILLS ---
  drawSectionHeader('Soft Skills');
  drawWrappedText(
    'Leadership, Teamwork, Problem Solving, Creativity, Adaptability, Continuous Learning',
    timesRoman,
    9.5,
    textColor,
    0,
    12
  );
  currentY -= 6;

  // --- LANGUAGES ---
  drawSectionHeader('Languages');
  const langBullets = [
    'English \u2013 Professional Working Proficiency',
    'Malayalam \u2013 Native Proficiency',
  ];
  for (const b of langBullets) {
    page.drawText('\u2022', { x: marginX + 6, y: currentY, size: 8, font: timesBold, color: bulletColor });
    page.drawText(b, {
      x: marginX + 18,
      y: currentY,
      size: 9.5,
      font: timesRoman,
      color: textColor,
    });
    currentY -= 12;
  }

  const pdfBytes = await pdfDoc.save();
  const outputPath = path.join(__dirname, 'public', 'resume.pdf');
  fs.writeFileSync(outputPath, pdfBytes);
  console.log('Successfully generated public/resume.pdf at', outputPath, 'size:', pdfBytes.length);
}

createResume().catch(console.error);
