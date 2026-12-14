#!/usr/bin/env node
/*
 * Builds index.html (the website) and resume.html (the printable resume)
 * from content.js. No dependencies — just Node.js.
 *
 *   node build.js
 *
 * To refresh the PDF afterwards, see README.md ("Updating the PDF").
 */
"use strict";
const fs = require("fs");
const path = require("path");

const dir = __dirname;
delete require.cache[require.resolve("./content.js")];
const C = require("./content.js");

const esc = (s) =>
  String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
// ==text== in content.js becomes a hand-drawn underline on the website (plain text in the PDF)
const plain = (s) => String(s == null ? "" : s).replace(/==(.+?)==/g, "$1");
const rich = (s) => esc(plain(s));

const urlLabel = (u) => u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

function chip(item) {
  const vars = [];
  if (item.c) vars.push(`--c:${item.c}`);
  if (item.ink) vars.push(`--ink:${item.ink}`);
  if (item.cd) vars.push(`--cd:${item.cd}`);
  if (item.inkd) vars.push(`--inkd:${item.inkd}`);
  const style = vars.length ? ` style="${vars.join(";")}"` : "";
  return `<li class="chip"${style}>${esc(item.n)}</li>`;
}

/* ---------------- Website ---------------- */
function buildSite() {
  const fullTitle = `${C.name} | ${C.title} & ${C.subtitle}, ${C.location.split(",")[0]}`;
  const year = new Date().getFullYear();

  const skills = C.skills
    .map(
      (g) => `
          <div>
            <dt class="has-chips">${esc(g.group)}</dt>
            <dd><ul class="chips">${g.items.map(chip).join("")}</ul></dd>
          </div>`
    )
    .join("");

  const proj = (p, n) => `
          <div class="project">
            <p class="project-no">Project ${n}</p>
            <h4>${esc(p.name)}</h4>
            ${p.role ? `<p class="org">${esc(p.role)}</p>` : ""}${p.about ? `
            <p class="about">${esc(p.about)}</p>` : ""}${p.stack && p.stack.length ? `
            <div class="stack"><span class="stack-label">Stack</span><ul class="chips">${p.stack.map(chip).join("")}</ul></div>` : ""}
            <ul class="points">
              ${p.points.map((x) => `<li>${rich(x)}</li>`).join("\n              ")}
            </ul>${p.impact ? `
            <p class="impact"><span class="impact-label">Impact</span>${rich(p.impact)}</p>` : ""}
          </div>`;

  const work = C.work
    .map((w) => {
      const notes = w.highlights && w.highlights.length
        ? `
          <div class="note-rail" aria-hidden="true"><aside class="note"><p class="note-title">Highlights</p><ul>${w.highlights
            .map((h) => `<li>${esc(h)}</li>`)
            .join("")}</ul></aside></div>`
        : "";
      return `
        <article class="role company">
          <div class="role-head"><h3>${esc(w.org)}${w.location ? ` <span class="loc">· ${esc(w.location)}</span>` : ""}</h3></div>
          <div class="role-head title-row"><p class="job">${esc(w.role)}</p><p class="dates">${esc(w.dates)}</p></div>${(w.projects || []).map((p, k) => proj(p, k + 1)).join("")}${notes}
        </article>`;
    })
    .join("");

  const projects = (C.projects || [])
    .map((p) => `
        <article class="role">
          <div class="role-head"><h3>${esc(p.name)}</h3></div>
          ${p.meta ? `<p class="org">${esc(p.meta)}</p>` : ""}${p.stack && p.stack.length ? `
          <div class="stack"><span class="stack-label">Stack</span><ul class="chips">${p.stack.map(chip).join("")}</ul></div>` : ""}
          <ul class="points">
            ${p.points.map((x) => `<li>${rich(x)}</li>`).join("\n            ")}
          </ul>
        </article>`)
    .join("");
  const hasProjects = projects.length > 0;

  const recognition = (C.recognition || [])
    .map(
      (r) => `
        <article class="school">
          <div class="role-head"><h3>${esc(r.title)}</h3>${r.year ? `<p class="dates">${esc(r.year)}</p>` : ""}</div>
          <p class="org">${esc(r.by)}</p>${r.note ? `
          <p class="about">${esc(r.note)}</p>` : ""}
        </article>`
    )
    .join("");

  const education = C.education
    .map(
      (e) => `
        <article class="school">
          <div class="role-head"><h3>${esc(e.degree)}</h3>${e.years ? `<p class="dates">${esc(e.years)}</p>` : ""}</div>
          <p class="org">${esc(e.school)}</p>${e.note ? `
          <p class="about">${esc(e.note)}</p>` : ""}
        </article>`
    )
    .join("");

  const k = C.contact || {};
  const rows = [];
  if (k.email)
    rows.push(`<div><dt>Email</dt><dd><a href="mailto:${esc(k.email)}">${esc(k.email)}</a><button type="button" class="copy" data-copy="${esc(k.email)}" aria-label="Copy email address"><span aria-live="polite">Copy</span></button></dd></div>`);
  if (k.phone)
    rows.push(`<div><dt>Phone</dt><dd><a href="tel:${esc(k.phone.replace(/[^+\d]/g, ""))}">${esc(k.phone)}</a></dd></div>`);
  rows.push(`<div><dt>Resume</dt><dd><a href="${esc(C.resume.file)}" download>Download PDF</a></dd></div>`);
  if (k.linkedin)
    rows.push(`<div><dt>LinkedIn</dt><dd><a class="out" href="${esc(k.linkedin)}" target="_blank" rel="noopener noreferrer">${esc(urlLabel(k.linkedin))}<span class="arrow" aria-hidden="true">→</span></a></dd></div>`);
  if (k.github)
    rows.push(`<div><dt>GitHub</dt><dd><a class="out" href="${esc(k.github)}" target="_blank" rel="noopener noreferrer">${esc(urlLabel(k.github))}<span class="arrow" aria-hidden="true">→</span></a></dd></div>`);

  const sameAs = [k.linkedin, k.github].filter(Boolean);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: C.name,
    jobTitle: `${C.title} / ${C.subtitle}`,
    address: { "@type": "PostalAddress", addressLocality: C.location.split(",")[0].trim(), addressCountry: "IN" },
    knowsAbout: C.skills.flatMap((g) => g.items.map((i) => i.n)),
  };
  if (k.email) jsonLd.email = `mailto:${k.email}`;
  if (C.siteUrl) jsonLd.url = C.siteUrl;
  if (sameAs.length) jsonLd.sameAs = sameAs;

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(fullTitle)}</title>
  <meta name="description" content="${esc(C.metaDescription)}">
  <meta name="author" content="${esc(C.name)}">
  <meta name="color-scheme" content="light dark">
  <meta name="theme-color" content="#fbfaf7" media="(prefers-color-scheme: light)">
  <meta name="theme-color" content="#151514" media="(prefers-color-scheme: dark)">
  <meta property="og:type" content="profile">
  <meta property="og:title" content="${esc(fullTitle)}">
  <meta property="og:description" content="${esc(C.metaDescription)}">${C.siteUrl ? `
  <meta property="og:url" content="${esc(C.siteUrl)}">
  <link rel="canonical" href="${esc(C.siteUrl)}">` : ""}
  <meta name="twitter:card" content="summary">
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='6' fill='%23a3401c'/%3E%3Ctext x='16' y='22' font-family='system-ui,sans-serif' font-size='15' font-weight='700' fill='%23fbfaf7' text-anchor='middle'%3ESK%3C/text%3E%3C/svg%3E">
  <script>document.documentElement.classList.add("js");setTimeout(function(){if(!window.__anim)document.documentElement.classList.add("no-anim")},2500)</script>
  <link rel="stylesheet" href="assets/style.css">
  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
</head>
<body>
  <a href="#main" class="skip">Skip to content</a>
  <div class="progress" aria-hidden="true"></div>
  <div class="page">
    <header>
      <h1 aria-label="${esc(C.name)}">${C.name.split(" ").map((w) => `<span class="word" aria-hidden="true"><span>${esc(w)}</span></span>`).join(" ")}</h1>
      <p class="tagline"><strong>${esc(C.title)}</strong><span class="sep" aria-hidden="true"> / </span>${esc(C.subtitle)}<span class="sep" aria-hidden="true"> / </span>${esc(C.location)}</p>
    </header>

    <nav aria-label="Sections">
      <a href="#skills">Skills</a>
      <a href="#work">Work</a>${hasProjects ? `
      <a href="#projects">Projects</a>` : ""}
${recognition ? `      <a href="#recognition">Recognition</a>
` : ""}      <a href="#education">Education</a>
      <a href="#contact">Contact</a>
      <span class="nav-ink" aria-hidden="true"></span>
      <a class="resume" href="${esc(C.resume.file)}" download title="Download resume (PDF)"><i></i><i></i><i></i><i></i><svg width="12" height="12" viewBox="0 0 14 14" aria-hidden="true"><path d="M7 1.5v7.5M3.6 5.8 7 9.2l3.4-3.4M2 12.5h10" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Resume</span><span class="resume-tag" aria-hidden="true">${esc(C.resume.tag)}</span></a>
    </nav>

    <main id="main">
      <section class="intro" aria-label="About">
        ${C.intro.map((p) => `<p>${rich(p)}</p>`).join("\n        ")}
      </section>

      <section id="skills" aria-labelledby="skills-h">
        <h2 id="skills-h">Skills</h2>
        <dl class="pairs">${skills}
        </dl>
      </section>

      <section id="work" aria-labelledby="work-h">
        <h2 id="work-h">Work</h2>${work}
      </section>

${hasProjects ? `      <section id="projects" aria-labelledby="projects-h">
        <h2 id="projects-h">Projects</h2>${projects}
      </section>

` : ""}${recognition ? `      <section id="recognition" aria-labelledby="recognition-h">
        <h2 id="recognition-h">Recognition</h2>${recognition}
      </section>

` : ""}      <section id="education" aria-labelledby="education-h">
        <h2 id="education-h">${esc(C.educationTitle || "Education")}</h2>${education}
      </section>

      <section id="contact" aria-labelledby="contact-h">
        <h2 id="contact-h">Contact</h2>
        <dl class="pairs">
          ${rows.join("\n          ")}
        </dl>
      </section>
    </main>

    <footer><p>© ${year} ${esc(C.name)}</p></footer>
  </div>
  <script src="assets/main.js" defer></script>
</body>
</html>
`;
}

/* ---------------- Printable resume (A4, one page) ---------------- */
function buildResume() {
  const k = C.contact || {};
  const link = (href, text) => `<a href="${esc(href)}">${esc(text)}</a>`;
  const bits = [];
  if (k.email) bits.push(link(`mailto:${k.email}`, k.email));
  if (k.phone) bits.push(link(`tel:${k.phone.replace(/[^+\d]/g, "")}`, k.phone));
  bits.push(esc(C.location));
  const links = [];
  if (k.linkedin) links.push(link(k.linkedin, urlLabel(k.linkedin)));
  if (k.github) links.push(link(k.github, urlLabel(k.github)));
  // Optional QR code: portfolio-qr.svg next to this file (see README)
  const qrFile = path.join(dir, "portfolio-qr.svg");
  const qr = C.siteUrl && fs.existsSync(qrFile)
    ? `<a class="qr" href="${esc(C.siteUrl)}"><img src="portfolio-qr.svg" alt="QR code for ${esc(urlLabel(C.siteUrl))}"><span>Scan for portfolio</span></a>`
    : "";
  const portfolio = C.siteUrl
    ? `<div class="pf"><span class="pf-label">Portfolio</span><a class="pf-link" href="${esc(C.siteUrl)}">${esc(urlLabel(C.siteUrl))} <span class="pf-arrow">↗</span></a>${C.portfolioBlurb ? `<span class="pf-blurb">${esc(C.portfolioBlurb)}</span>` : ""}</div>`
    : "";

  const list = (pts) => (pts && pts.length ? `<ul>${pts.map((p) => p.startsWith("__IMPACT__") ? `<li class="imp"><strong>Impact:</strong> ${esc(plain(p.slice(10)))}</li>` : `<li>${esc(plain(p))}</li>`).join("")}</ul>` : "");
  const stackLine = (st) => (st && st.length ? `<p class="tech">${st.map((i) => esc(i.n)).join(" · ")}</p>` : "");

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${esc(C.name)} — ${esc(C.title)} Resume</title>
<meta name="author" content="${esc(C.name)}">
<style>
  @page { size: A4; margin: 11mm 13mm 10mm; }
  :root { --text:#1c1b19; --muted:#5e5b55; --rule:#dcd8ce; --accent:#a3401c;
          --sans: "Segoe UI", Roboto, "Helvetica Neue", Arial, "Liberation Sans", sans-serif;
          --mono: ui-monospace, Menlo, Consolas, "DejaVu Sans Mono", monospace; }
  * { box-sizing: border-box; }
  html, body { margin: 0; color: var(--text); font-family: var(--sans); font-size: 9.3pt; line-height: 1.36; background: #fff; }
  a { color: inherit; text-decoration: none; }
  .links a, .contact a { text-decoration: underline; text-decoration-color: var(--accent); text-underline-offset: 1.5pt; }
  h1 { margin: 0; font-size: 20pt; font-weight: 700; letter-spacing: -0.02em; line-height: 1.1; }
  .tagline { margin: 2pt 0 0; font-size: 10.5pt; }
  .tagline .sep { color: #b9b4a8; }
  .contact, .links { margin: 3pt 0 0; color: var(--muted); font-size: 8.9pt; }
  .contact span + span::before, .links span + span::before { content: "  ·  "; color: #b9b4a8; white-space: pre; }
  .top { display: flex; justify-content: space-between; align-items: flex-start; gap: 10pt; }
  .qr { display: flex; flex-direction: column; align-items: center; gap: 1.5pt; text-decoration: none; }
  .qr img { width: 19mm; height: 19mm; display: block; }
  .qr span { font: 6.3pt var(--mono); color: var(--muted); letter-spacing: 0.04em; }
  .pf { display: flex; align-items: baseline; flex-wrap: wrap; gap: 0 7pt; margin-top: 6pt; padding: 4pt 7pt;
        border-left: 2pt solid var(--accent); background: #f8f1ec; }
  .pf-label { font: 600 7.4pt var(--mono); letter-spacing: 0.1em; text-transform: uppercase; color: var(--accent); }
  .pf-link { font-weight: 700; font-size: 10pt; color: var(--text); text-decoration: underline; text-decoration-color: var(--accent); text-underline-offset: 1.5pt; }
  .pf-arrow { color: var(--accent); text-decoration: none; display: inline-block; }
  .pf-blurb { color: var(--muted); font-size: 8.6pt; }
  h3 a { text-decoration: none; }
  .edu + .edu, .edu-note + .edu { margin-top: 2pt; }
  .company + .company { margin-top: 7pt; }
  .company > .head h3 { font-size: 10.3pt; }
  .job { font-weight: 600; }
  .proj { margin-top: 4pt; }
  .ptitle { font-weight: 700; font-size: 9.6pt; }
  .ptitle a { text-decoration: none; }
  .pno { color: var(--accent); }
  li.imp::marker { color: var(--accent); }
  .rec { margin-top: 0; }
  .edu-note { color: var(--muted); font-size: 8.8pt; }
  h3 .ext { color: var(--accent); font-weight: 400; font-size: 8.5pt; }
  h2 { margin: 8pt 0 4pt; padding-top: 4pt; border-top: 0.75pt solid var(--rule);
       font: 600 7.8pt/1 var(--mono); letter-spacing: 0.1em; text-transform: uppercase; color: var(--accent); }
  p { margin: 0; }
  .summary p + p { margin-top: 2.5pt; }
  .skills { display: grid; grid-template-columns: 29mm 1fr; gap: 1pt 6pt; margin: 0; }
  .skills dt { color: var(--muted); }
  .skills dd { margin: 0; }
  .role + .role { margin-top: 5pt; }
  .head { display: flex; justify-content: space-between; align-items: baseline; gap: 8pt; }
  h3 { margin: 0; font-size: 9.9pt; font-weight: 700; }
  h3 .org { font-weight: 400; color: var(--muted); }
  .dates { font: 8.2pt var(--mono); color: var(--muted); white-space: nowrap; }
  .about { margin-top: 1pt; color: var(--muted); font-style: italic; }
  .tech { margin-top: 1pt; font: 7.9pt var(--mono); color: var(--accent); }
  ul { margin: 2pt 0 0; padding-left: 11pt; }
  li { padding-left: 1pt; }
  li + li { margin-top: 1pt; }
  li::marker { color: var(--muted); }
</style>
</head>
<body>
  <div class="top">
    <div>
      <h1>${esc(C.name)}</h1>
      <p class="tagline"><strong>${esc(C.title)}</strong><span class="sep"> / </span>${esc(C.subtitle)}</p>
      <p class="contact">${bits.map((b) => `<span>${b}</span>`).join("")}</p>
      ${links.length ? `<p class="links">${links.map((b) => `<span>${b}</span>`).join("")}</p>` : ""}
    </div>
    ${qr}
  </div>
  ${portfolio}

  <h2>Professional summary</h2>
  <div class="summary">${C.intro.map((p) => `<p>${esc(plain(p))}</p>`).join("")}</div>

  <h2>Technical skills</h2>
  <dl class="skills">${C.skills.map((g) => `<dt>${esc(g.group)}</dt><dd>${g.items.map((i) => esc(i.n)).join(", ")}</dd>`).join("")}</dl>

  <h2>Professional experience</h2>
  ${C.work
    .map(
      (w) => `<div class="company">
    <div class="head"><h3>${esc(w.org)}${w.location ? `, ${esc(w.location)}` : ""}</h3></div>
    <div class="head"><span class="job">${esc(w.role)}</span><span class="dates">${esc(w.dates)}</span></div>
    ${(w.projects || [])
      .map(
        (p, k) => `<div class="proj">
      <p class="ptitle"><span class="pno">Project ${k + 1}:</span> ${C.siteUrl ? `<a href="${esc(C.siteUrl)}#work">${esc(p.name)}</a>` : esc(p.name)}${p.role ? ` <span class="org">| ${esc(p.role)}</span>` : ""}</p>
      ${stackLine(p.stack)}
      ${list(p.points.concat(p.impact ? ["__IMPACT__" + p.impact] : []))}
    </div>`
      )
      .join("")}
  </div>`
    )
    .join("\n  ")}

  ${(C.recognition || []).length ? `<h2>Awards and recognition</h2>
  <ul class="rec">${C.recognition
    .map((r) => `<li><strong>${esc(r.title)}</strong> – ${esc(r.by)}${r.year ? `, ${esc(r.year)}` : ""}${r.note ? `<br><span class="edu-note">${esc(r.note)}</span>` : ""}</li>`)
    .join("")}</ul>` : ""}

  <h2>${esc(C.educationTitle || "Education")}</h2>
  ${C.education
    .map(
      (e) => `<div class="head edu"><span><strong>${esc(e.degree)}</strong> <span class="org">· ${esc(e.school)}</span></span>${e.years ? `<span class="dates">${esc(e.years)}</span>` : ""}</div>${e.note ? `<p class="edu-note">${esc(e.note)}</p>` : ""}`
    )
    .join("\n  ")}
</body>
</html>
`;
}

fs.writeFileSync(path.join(dir, "index.html"), buildSite());
fs.writeFileSync(path.join(dir, "resume.html"), buildResume());
console.log("Built index.html and resume.html in " + dir);
