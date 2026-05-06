#!/usr/bin/env node
import fs from 'fs';
import { marked } from 'marked';

// Configure marked
marked.setOptions({ gfm: true });

// Cayman theme template — same CSS GitHub Pages serves
const wrap = (title, body) => `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title} | Pot Hole Hound</title>
  <link rel="stylesheet" href="https://pages-themes.github.io/cayman/assets/css/style.css">
  <style>
    .page-header .btn { margin: 0 4px; }
  </style>
</head>
<body>
  <section class="page-header">
    <h1 class="project-name">Pot Hole Hound</h1>
    <h2 class="project-tagline">${title === 'Pot Hole Hound' ? 'Crowdsourced road damage map' : title}</h2>
    <a href="index.html" class="btn">Home</a>
    <a href="privacy.html" class="btn">Privacy</a>
    <a href="support.html" class="btn">Support</a>
  </section>
  <section class="main-content">
${body}
  </section>
</body>
</html>`;

const pages = [
  { src: 'index.md', out: 'preview/index.html', title: 'Pot Hole Hound' },
  { src: 'privacy/index.md', out: 'preview/privacy.html', title: 'Privacy Policy' },
  { src: 'support/index.md', out: 'preview/support.html', title: 'Support' },
];

for (const p of pages) {
  const md = fs.readFileSync(p.src, 'utf8');
  const stripFirstHeading = md.replace(/^#\s.+\n+/, '');
  const fixedMd = stripFirstHeading
    .replace(/]\(\/\)/g, '](index.html)')
    .replace(/]\(\/privacy\/\)/g, '](privacy.html)')
    .replace(/]\(\/support\/\)/g, '](support.html)');
  const body = marked.parse(fixedMd);
  const html = wrap(p.title, body);
  fs.writeFileSync(p.out, html);
  console.log('Wrote', p.out);
}
