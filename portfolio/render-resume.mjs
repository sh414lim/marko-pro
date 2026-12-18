import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { experience, featured, githubProfile, resumePdf, skillGroups } from './data/featured.ts';
import { profile } from './data/profile.ts';

// Run with Node 22+: node --experimental-strip-types render-resume.mjs [Chrome executable]
const chrome = process.argv[2] ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const site = 'https://marko-pro.vercel.app';
const output = fileURLToPath(new URL(`./public${resumePdf}`, import.meta.url));
const escape = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;');

const employment = experience.map(({ company, role, start, end, work }) => `
  <section class="job">
    <header><h3>${escape(company)}</h3><span>${start.replace('-', '.')} - ${end ? end.replace('-', '.') : '재직 중'}</span></header>
    <p class="role">${escape(role)}</p>
    <ul>${work.map(({ name, description }) => `<li><strong>${escape(name)}</strong> · ${escape(description)}</li>`).join('')}</ul>
  </section>`).join('');

function projectFigure(project) {
  if (!project.image) {
    return `<ol class="print-flow">${project.flow.map((step) => `<li>${escape(step)}</li>`).join('')}</ol>`;
  }
  const source = new URL(`./public${project.image.src}`, import.meta.url);
  const type = source.pathname.endsWith('.png') ? 'png' : 'jpeg';
  const encoded = readFileSync(source).toString('base64');
  return `<figure>
    <img src="data:image/${type};base64,${encoded}" alt="${escape(project.image.alt)}">
    <figcaption>${escape(project.image.caption)}</figcaption>
  </figure>`;
}

function projectCase(project) {
  return `<article class="print-case case-${project.id}">
    <header>
      <p class="role">${escape(project.company)} · ${escape(project.kind)}</p>
      <h2>${escape(project.name)}</h2>
      <p>${escape(project.subtitle)}</p>
    </header>
    <div class="print-case-grid">
      <div>
        <h3>문제와 담당 범위</h3>
        <p>${escape(project.problem)} ${escape(project.role)}</p>
        <h3>설계와 구현</h3>
        <p>${escape(project.architecture)}</p>
        <p class="technology">${escape(project.tech.join(' · '))}</p>
        <h3>검증 결과</h3>
        <ul>${project.checks.map(({ title, description }) => `<li><strong>${escape(title)}</strong> · ${escape(description)}</li>`).join('')}</ul>
      </div>
      ${projectFigure(project)}
    </div>
    <p class="case-evidence"><a href="${site}/work/${project.id}">웹 상세 사례</a>
      ${project.link ? ` · <a href="${escape(project.link.href)}">${escape(project.link.label)}</a>` : ''}
    </p>
  </article>`;
}

const [ax, ...otherProjects] = featured;

const html = `<!doctype html>
<html lang="ko">
<meta charset="utf-8">
<title>${escape(profile.name)} | ${escape(profile.role)} 이력서</title>
<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; }
  body { margin: 0; color: #161c32; font: 10.5pt/1.55 system-ui, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif; word-break: keep-all; print-color-adjust: exact; -webkit-print-color-adjust: exact; }
  .sheet { display: grid; grid-template-columns: 143mm 67mm; min-height: 296mm; background: #fff; }
  main { padding: 15mm 10mm 11mm 13mm; }
  aside { padding: 18mm 8mm; background: #202955; color: #fff; }
  h1, h2, h3, p { margin: 0; }
  h1 { font-size: 31pt; line-height: 1.1; letter-spacing: -.04em; }
  .title { color: #3746a9; font-size: 15pt; font-weight: 700; margin-top: 2mm; }
  h2 { margin: 7mm 0 2.5mm; border-bottom: 1px solid #cbd3ec; padding-bottom: 1.4mm; font-size: 13pt; letter-spacing: -.025em; }
  aside h2 { margin-top: 0; border-color: #7180a9; }
  aside h2:not(:first-child) { margin-top: 8mm; }
  .job { break-inside: avoid; margin-top: 4mm; }
  .job header { display: flex; justify-content: space-between; align-items: baseline; gap: 2mm; }
  .job header span { color: #4d576e; white-space: nowrap; font-size: 9pt; }
  h3 { font-size: 11.5pt; }
  .role { color: #3746a9; font-size: 9.4pt; font-weight: 650; }
  ul { margin: 1mm 0 0; padding-left: 4mm; }
  li + li { margin-top: 1mm; }
  dt { margin-top: 3mm; font-weight: 720; color: #e1e8ff; }
  dd { margin: 0; font-size: 10pt; }
  a { color: inherit; text-underline-offset: 2px; }
  aside p + p { margin-top: 2mm; }
  .portfolio-page { break-before: page; padding: 14mm 13mm; }
  .portfolio-page > h1 { font-size: 18pt; color: #202955; margin-bottom: 6mm; }
  .print-case { break-inside: avoid; }
  .print-case + .print-case { margin-top: 7mm; border-top: 1px solid #cbd3ec; padding-top: 6mm; }
  .print-case h2 { border: 0; margin: 0; padding: 0; font-size: 19pt; }
  .print-case h3 { font-size: 10.5pt; margin: 2.6mm 0 1mm; }
  .print-case h3:first-child { margin-top: 0; }
  .print-case-grid { display: grid; grid-template-columns: 2.35fr 1fr; gap: 4mm; margin-top: 3mm; align-items: start; }
  .print-case-grid > div { font-size: 9.6pt; }
  .technology { color: #3746a9; margin-top: 1mm; font-size: 8.6pt; }
  .print-case-grid figure, .print-flow { margin: 0; padding: 2.5mm; border-radius: 2mm; background: #e9edfb; text-align: center; }
  .print-case-grid figure img { display: block; margin-inline: auto; width: 100%; height: 68mm; object-fit: contain; }
  .print-case-grid figcaption { margin-top: 1.5mm; font-size: 8pt; color: #34437b; }
  .case-timefit-ax .print-case-grid { grid-template-columns: 1.55fr 1fr; gap: 7mm; margin-top: 5mm; }
  .case-timefit-ax .print-case-grid > div { font-size: 10.5pt; }
  .case-timefit-ax .print-case-grid figure img { height: 112mm; }
  .print-flow { list-style: none; font-size: 8.5pt; }
  .print-flow li { border: 1px solid #bcc7ef; border-radius: 1.5mm; padding: 1.4mm; margin-bottom: 1.5mm; }
  .print-flow li:last-child { margin-bottom: 0; }
  .case-evidence { color: #3746a9; margin-top: 3mm; font-size: 9pt; }
</style>
<div class="sheet">
  <main>
    <header><h1>${escape(profile.name)}</h1><p class="title">${escape(profile.role)}</p></header>
    <h2>소개</h2>
    <p>${escape(profile.intro)}</p>
    <h2>회사 경력</h2>
    ${employment}
  </main>
  <aside>
    <h2>핵심 기술</h2>
    <dl>${skillGroups.map(({ label, items }) => `<dt>${escape(label)}</dt><dd>${escape(items)}</dd>`).join('')}</dl>
    <h2>연락처와 링크</h2>
    <p><a href="mailto:${escape(profile.email)}">${escape(profile.email)}</a></p>
    <p><a href="${site}">웹 포트폴리오</a></p>
    <p><a href="${escape(githubProfile)}">GitHub</a></p>
  </aside>
</div>
<section class="portfolio-page">
  <h1>프로젝트 포트폴리오</h1>
  ${projectCase(ax)}
</section>
<section class="portfolio-page">
  <h1>프로젝트 포트폴리오</h1>
  ${otherProjects.map(projectCase).join('')}
</section>
</html>`;

const temporaryDirectory = mkdtempSync(join(tmpdir(), 'marko-resume-'));
try {
  const source = join(temporaryDirectory, 'resume.html');
  writeFileSync(source, html);
  execFileSync(chrome, [
    '--headless', '--no-pdf-header-footer', '--disable-background-networking',
    `--user-data-dir=${join(temporaryDirectory, 'chrome')}`, `--print-to-pdf=${output}`,
    pathToFileURL(source).href,
  ], { timeout: 30_000 });
} finally {
  rmSync(temporaryDirectory, { recursive: true, force: true });
}
