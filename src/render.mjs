import {
  site,
  featured,
  summaries,
  archive,
  caseProjects,
  experience,
  legacyDestinations,
  repairEvidence,
} from "./content.mjs";
import { renderDemo } from "./demos.mjs";
import { monogram } from "./brand.mjs";
import { prooflaneTranscript } from "./prooflane-transcript.mjs";
import drift from "./fixtures/drift.json" with { type: "json" };
import stock from "./fixtures/stock.json" with { type: "json" };
import forecast from "./fixtures/forecast.json" with { type: "json" };
import games from "./fixtures/games.json" with { type: "json" };
import prooflane from "./fixtures/prooflane.json" with { type: "json" };
const fixtures = {
  driftdoctor: drift,
  stockpulse: stock,
  "sales-forecasting": forecast,
  "video-game-sales-dashboard": games,
};
const esc = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const icon = (paths, v = 24) =>
  `<svg width="20" height="20" viewBox="0 0 ${v} ${v}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
const arrow = icon('<path d="M5 19 19 5M5 5h14v14"/>'),
  down = icon('<path d="M12 3v17M5 13l7 7 7-7"/>'),
  right = icon('<path d="M3 12h17m-7-7 7 7-7 7"/>'),
  file = icon('<path d="M12 3v12M7 10l5 5 5-5M4 16v4h16v-4"/>');
const sun = icon(
  '<circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>',
);
const moon = icon(
  '<path d="M20.5 14a9 9 0 0 1-10.4-11A9.1 9.1 0 1 0 20.5 14Z"/>',
);
const mark = `<svg viewBox="0 0 66 40" class="mark" aria-hidden="true">${monogram()}</svg>`;
const external = (href, label) =>
  `<a href="${esc(href)}">${esc(label)} ${arrow}</a>`;
const aliases = (p) =>
  (p.aliases || [])
    .map((id) => `<span class="anchor-alias" id="${id}"></span>`)
    .join("");
const projectURL = (p) => `/projects/${p.slug}/`;
const sourceURL = (p, file) =>
  `${p.repo}/blob/${p.sourceRef || p.branch || "main"}/${file}`;
const resume = `<a class="resume" href="${site.resume}" download>Résumé ${file}</a>`;
const header = `<a href="#main-content" class="skip">Skip to content</a><header class="wrap mast"><a href="/" class="home" aria-label="Aarya Mody — Home">${mark}</a><nav class="desktop-nav" aria-label="Main navigation"><a href="/#projects">Work</a><a href="/#experience">Experience</a><a href="/#about">About</a><a href="/#contact">Contact</a></nav><div class="tools"><button class="theme" aria-label="Switch to dark appearance" hidden>${moon}${sun}</button>${resume}</div></header>`;
const footer = `<footer id="contact"><div class="wrap"><div class="contact-top"><div><h2>Get in touch</h2><a class="email" href="mailto:${site.email}">${site.email} ${arrow}</a><div class="copy"><button hidden class="copy-button" data-copy-email type="button"><span data-icon="copy" aria-hidden="true"></span> Copy email</button></div><div class="copy-feedback" id="copy-feedback" hidden><p role="status" id="copy-status"></p><label id="copy-fallback" hidden>Email address<input readonly value="${site.email}" aria-label="Email address to select and copy"></label><button type="button" id="copy-dismiss">Dismiss</button></div></div><div class="social"><a href="${site.github}">GitHub ${arrow}</a><a href="${site.linkedin}">LinkedIn ${arrow}</a><a href="tel:${site.phone}">+91 80003 34499</a>${resume}</div></div><div class="colophon"><span>© Aarya Mody 2026</span><label class="motion-control" hidden><span>Motion</span><select aria-label="Motion preference"><option value="system">System</option><option value="full">Full</option><option value="reduced">Reduced</option></select></label><a href="/assets/licenses/THIRD-PARTY-NOTICES.txt">Credits</a><a href="#top">Back to top ↑</a></div></div></footer>`;
function layout({ title, description, path = "/", body, project }) {
  if (!project)
    body = '<span class="anchor-alias" id="reading-content"></span>' + body;
  const canonical = site.origin + path,
    social = `/assets/images/${project ? `og-${project.slug}` : "og-image"}.jpg`;
  const person = {
    "@type": "Person",
    "@id": site.origin + "/#person",
    name: site.name,
    jobTitle: "Data Analyst I",
    url: site.origin + "/",
    email: site.email,
    telephone: "+91 80003 34499",
    worksFor: { "@type": "Organization", name: "Brentwood Industries, Inc." },
    sameAs: [site.linkedin, site.github],
  };
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      person,
      {
        "@type": "WebSite",
        "@id": site.origin + "/#website",
        url: site.origin + "/",
        name: "Aarya Mody — Data Analytics & Engineering",
        inLanguage: "en",
      },
      project
        ? {
            "@type": "CreativeWork",
            name: project.title,
            description,
            url: canonical,
            author: { "@id": site.origin + "/#person" },
            dateModified: site.date,
            isBasedOn: project.repo,
          }
        : {
            "@type": "ProfilePage",
            url: canonical,
            name: title,
            dateModified: site.date,
            mainEntity: { "@id": site.origin + "/#person" },
          },
    ],
  };
  return `<!doctype html>\n<html lang="en" id="top"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(title)}</title><meta name="description" content="${esc(description)}"><meta name="theme-color" content="#fbfcfe"><meta name="robots" content="index, follow"><meta name="author" content="Aarya Mody"><link rel="canonical" href="${canonical}"><link rel="icon" href="/assets/images/favicon.svg" type="image/svg+xml"><link rel="icon" href="/assets/brand/favicon-32.png" type="image/png" sizes="32x32"><link rel="alternate icon" href="/assets/brand/favicon.ico" type="image/vnd.microsoft.icon"><link rel="apple-touch-icon" href="/assets/brand/apple-touch-icon.png" sizes="180x180"><meta property="og:type" content="${project ? "article" : "website"}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${site.origin}${social}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(project ? project.title + " — a case study by Aarya Mody" : "Aarya Mody — Data Analytics & Engineering")}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(description)}"><meta name="twitter:image" content="${site.origin}${social}"><link rel="preload" href="/assets/fonts/dm-sans.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/assets/fonts/ibm-plex-mono.woff2" as="font" type="font/woff2" crossorigin><script>try{if(localStorage.getItem("am-appearance")==="dark"){document.documentElement.dataset.mode="dark";document.querySelector('meta[name="theme-color"]').content="#10131b"}}catch{}</script><link rel="stylesheet" href="/assets/css/style.css"><script src="/assets/js/app.js" defer></script><script type="application/ld+json">${JSON.stringify(schema).replace(/</g, "\\u003c")}</script></head>\n<body${project ? ' class="case-page"' : ""}>${header}<main id="main-content" tabindex="-1">${body}</main>${footer}<script type="application/json" id="legacy-destinations">${JSON.stringify(legacyDestinations)}</script></body></html>\n`;
}
const format = (n) => "$" + (n / 100).toLocaleString("en-US");
const total = (rows) =>
  format(rows.reduce((s, row) => s + row.revenueCents, 0));
const changed = prooflane.sourceRows.findIndex(
  (x, i) => x.orderId !== prooflane.deliveredRows[i].orderId,
);
const a = prooflane.sourceRows[changed],
  b = prooflane.deliveredRows[changed];
const graph = `<figure class="trace" data-check="ids"><div class="plot">
<div class="ticks" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
<div class="plot-label source">Source<span>${total(prooflane.sourceRows)}</span></div>
<div class="plot-label delivery">Delivery<span>${total(prooflane.deliveredRows)}</span></div>
<img class="threads all" src="/assets/images/trace-totals.svg" fetchpriority="high" alt="" width="900" height="510"><img class="threads difference" src="/assets/images/trace-ids.svg" fetchpriority="high" alt="" width="900" height="510">
<div class="id-tag lefttag" aria-hidden="true">${a.orderId}</div><div class="id-tag righttag" aria-hidden="true">${b.orderId}</div>
</div>
<figcaption><div class="plot-caption"><a class="micro plot-link" href="/projects/prooflane/">Prooflane · Synthetic orders ↗</a><div aria-live="polite" aria-atomic="true" class="message"><span class="mismatch">One ID changed. Both totals are ${total(prooflane.sourceRows)}.<span class="sr"> The source has ${a.orderId}. The delivery has ${b.orderId}.</span></span><span class="matching">The totals match. Try checking the order IDs.</span></div></div><div class="toggle" aria-label="Compare files by" role="group" hidden><button type="button" data-tab="total" aria-pressed="false">Totals</button><button type="button" data-tab="ids" aria-pressed="true">Order IDs</button></div></figcaption></figure>`;
function homepage() {
  const work = featured
    .map(
      (p) =>
        `<article id="${p.id}" class="project project-card">${aliases(p)}<a href="${projectURL(p)}"><div class="cover"><img loading="lazy" src="/assets/images/projects/${p.slug}.svg" alt="" width="660" height="400"></div><div class="heading"><h3>${p.title}</h3>${arrow}</div><p>${esc(summaries[p.slug][1])}</p></a></article>`,
    )
    .join("");

  const more = archive
    .map(
      (p) => `<li class="archive-item" id="${p.id}">${aliases(p)}
 <a class="archive-link" href="${p.slug ? projectURL(p) : p.repo}"><span>${esc(p.title)}</span><small>${esc(p.category)}</small>${p.slug ? right : arrow}</a>
 <p>${esc(p.summary)}</p><p class="archive-stack">${esc(p.stack.join(" · "))} · ${esc(p.status)}</p>
${p.proofLinks?.length ? `<div class="source-links">${p.proofLinks.map(([label, url]) => external(url, label)).join("")}</div>` : ""}
</li>`,
    )
    .join("");
  const jobs = experience
    .map(
      (job) =>
        `<article class="job"><div class="dates">${job.dates}</div><div><h3>${job.title}</h3><div class="workplace">${job.company}</div><p>${esc(job.summary)}</p>${job.example ? `<details class="example"><summary>How I checked an order replay</summary><p>To check that archived and current events produced the same total, I built a replay in Databricks and compared it with an independent calculation in a dry run and a sandbox.</p><p class="micro">Illustrative amounts · Synthetic events</p><ol>${job.example.events.map((row) => `<li><span>${row[0]}</span><b>${row[1]}</b></li>`).join("")}<li><span>Replay and reference agree</span><b>$125</b></li></ol></details>` : ""}</div></article>`,
    )
    .join("");
  const body = `
<section class="hero wrap" id="hero"><div class="intro">
<div class="role"><span class="blue-dot"></span>Data analytics &amp; engineering</div>
<h1>Aa<span class="kern">r</span>ya<br> <span class="surname">Mody</span></h1>
<p>I’m a data analyst at <strong>Brentwood Industries.</strong> I build Databricks pipelines and trace the numbers in Power BI back to their source.</p>
<div class="actions"><a class="primary" href="#projects">Selected work ${down}</a><a class="email-link" href="mailto:${site.email}">Email me ${arrow}</a></div>
</div>${graph}</section>
<section id="projects" class="wrap ruled"><div class="section-title"><h2>Selected work</h2><a class="textlink" href="${site.github}">GitHub ${arrow}</a></div>
<div class="features">${work}</div>
<span id="more-projects"></span><details id="archive" open><summary>Explore ${archive.length} more projects</summary><ul>${more}</ul></details></section>
<section id="experience" class="wrap ruled split"><h2>Experience</h2><div>${jobs}</div></section>
<section id="about" class="wrap ruled split"><h2>About me</h2><div class="about"><picture><source srcset="/assets/images/portrait-small.webp" media="(max-width: 600px)"><img src="/assets/images/portrait.webp" alt="Aarya Mody" width="1100" height="1467" loading="lazy"></picture><div><p>I'm based in Surat, India. I started out cleaning data and documenting how fields moved between systems. Today I work on the pipelines behind the reports.</p><p>One question connects my projects. If a number changes, which record, join or business rule explains it? My side projects explore ways to make those answers easier to check.</p><p class="edu">B.Sc. in Information Technology<br>Parul University, Gujarat · 2023</p>
<details class="example" id="skills"><summary>Skills and project examples</summary>
<p><a href="/projects/prooflane/">Data validation ${arrow}</a>Python, SQL, CSV reconciliation</p>
<p><a href="/projects/driftdoctor/">Analytics engineering ${arrow}</a>dbt, DuckDB, model testing</p>
<p><a href="/projects/video-game-sales-dashboard/">Reporting ${arrow}</a>Power BI at work, interactive dashboards in my projects</p>
</details>
<details class="example education"><summary>Education and training</summary><div class="education-grid"><div><h3>B.Sc. in Information Technology</h3><p>Parul University, Gujarat, India<br> 2020–2023 · GPA 8.73 / 10</p><p>As Google Developer Student Club Lead, I organized a technology hackathon.</p><p>English C2 and German A2 (self-assessed). Hindi and Gujarati (native).</p></div><div><h3>Selected professional development</h3><ul><li>Regression Analysis Fundamentals — LinkedIn Learning, Apr 2026</li><li>ETL in Python and SQL — LinkedIn Learning, Aug 2025</li><li>Data Visualization for Data Analysts and Analytics — LinkedIn Learning, Aug 2025</li><li>PL-300 Cert Prep by Microsoft Press — LinkedIn Learning, Apr 2025, exam-preparation course</li><li>SQL for Data Analysis — Luke Barousse, Mar 2025</li></ul></div></div></details>
</div></div></section>`;
  return layout({
    title: "Aarya Mody — Data Analytics & Engineering",
    description: site.description,
    body,
  });
}
function recordedDemo(p) {
  return `<figure class="recorded-demo">
  <video controls preload="none" playsinline width="1440" height="810" poster="/assets/images/projects/prooflane-source-failure.png" aria-label="Prooflane recorded workflow">
   <source src="/assets/media/prooflane-demo.mp4" type="video/mp4">
   <track kind="captions" src="/assets/media/prooflane-demo.en.vtt" srclang="en" label="English">
   ${external(sourceURL(p, "submission/media/prooflane-demo.mp4"), "Open the original recording")}
  </video>
  <figcaption>Original Prooflane recording with English captions. The poster shows a substituted synthetic order with an unchanged total. The recording includes a USD 1.00 PayPal sandbox run.</figcaption>
 </figure>
 <details class="demo-transcript transcript"><summary>Read the video transcript</summary><ol>${prooflaneTranscript.map((cue) => `<li><span class="transcript-time">${esc(cue.start)}–${esc(cue.end)}</span><p>${esc(cue.text)}</p></li>`).join("")}</ol></details>`;
}
const checks = prooflane.sourceRows
  .map((x, i) => {
    const y = prooflane.deliveredRows[i];
    return `<tr ${i === changed ? 'class="bad"' : ""}><td>${x.orderId}</td><td>${y.orderId}</td><td>${format(x.revenueCents)}</td><td>${x.orderId === y.orderId ? "Match" : "ID changed"}</td></tr>`;
  })
  .join("");
const orders = `<h2>Check the three orders</h2><p>These synthetic CSVs contain the same three amounts. Comparing each identifier exposes a substitution in the ${format(a.revenueCents)} row.</p><table><thead><tr><th>Source</th><th>Delivery</th><th>Amount</th><th>Result</th></tr></thead><tbody>${checks}</tbody></table><p><strong>Checkout blocked.</strong> The source contains <code>${a.orderId}</code>. The delivered file replaces it with <code>${b.orderId}</code>. Both files still add up to ${total(prooflane.sourceRows)}.</p><h2>What I built</h2><p>Gemini drafts checks for a person to review. Python then compares the files. Approval is tied to the exact version that passes. A separate verifier checks the exported evidence against the CSVs, even without the original SQLite database.</p>`;
const prompts = {
  driftdoctor:
    "The order model references stg_orders, a table that disappeared. Try each proposed replacement and check which one meets the business rules.",
  stockpulse:
    "Choose a metric and quarter for a fictional company. Follow the percentage change back to the two figures used to calculate it.",
  "sales-forecasting":
    "Switch between RMSE and MAE to see how larger misses affect the rankings. Choose a fold to inspect the four weeks held back for testing.",
  "video-game-sales-dashboard":
    "Filter a sample of 30 games, compare platforms and export the matching records as a CSV.",
};
function caseStudy(p) {
  const [category, question, answer] = summaries[p.slug];
  const next =
    caseProjects[(caseProjects.indexOf(p) + 1) % caseProjects.length];
  const recording = p.slug === "prooflane";
  const demoLabel = recording ? "Recorded demo" : "Try the demo";
  const repair = repairEvidence[p.slug];
  const fixtureLinks = recording
    ? external(prooflane.source.originalUrl, "Source CSV") +
      external(prooflane.source.deliveredUrl, "Delivered CSV")
    : "";
  const artifact = repair
    ? `<article class="repair-evidence"><p class="micro">Published synthetic repair evidence</p><h3>${esc(repair.title)}</h3><p>${esc(repair.context)}</p><div class="repair-sql"><p>Before</p><pre><code>${esc(repair.before)}</code></pre><p>After</p><pre><code>${esc(repair.after)}</code></pre></div><ul>${repair.results.map((text) => `<li>${esc(text)}</li>`).join("")}</ul><p class="repair-qualification">${esc(repair.qualification)}</p></article>`
    : "";

  const body = `<div class="wrap case">
 <a class="back" href="/#projects">← Selected work</a>
 <section id="overview" class="case-intro${p.title.length > 13 ? " long-title" : ""}"><div>
 <div class="role">${esc(category)}</div><h1>${esc(p.title)}</h1><p class="case-lead">${esc(question)}</p><p>${esc(answer)}</p>
 <div class="case-links"><a class="textlink" href="#demo">${demoLabel} ${down}</a><a class="textlink" href="${p.repo}">View on GitHub ${arrow}</a></div></div>
 <img src="/assets/images/projects/${p.slug}.svg" alt="" width="660" height="400"></section>
 <article class="story">
${recording ? orders : ""}
 <section id="demo" aria-labelledby="demo-title"><h2 id="demo-title">${recording ? "Watch the workflow" : demoLabel}</h2>
 ${recording ? recordedDemo(p) : `<p class="prompt">${prompts[p.slug]}</p>${renderDemo(p.slug, fixtures[p.slug], true)}`}</section>
 <section id="approach"><h2>How it works</h2>
 <ol class="steps">${p.steps.map(([title, text]) => `<li><h3>${esc(title)}</h3><p>${esc(text)}</p></li>`).join("")}</ol>
 <details class="example project-details"><summary>Project details</summary>
 <p id="problem">${esc(p.problem)}</p><p id="contribution">${esc(p.contribution)}</p><p>${esc(p.status)}</p>
 <p class="micro">${esc(p.stack.join(" · "))}</p></details></section>
 <section id="evidence"><h2>What I found</h2>${artifact}
 <ul class="evidence-list">${p.findings.map((text) => `<li>${esc(text)}</li>`).join("")}</ul></section>
 <section id="limitations"><h2>Scope and limitations</h2><p>${esc(p.limitations)}</p></section>
 <h2>Source files</h2><div class="source-links">${fixtureLinks}${p.sources.map(([label, file]) => external(sourceURL(p, file), label)).join("")}</div>
 </article><a class="next" href="${projectURL(next)}">Next project <strong>${esc(next.title)} ${right}</strong></a></div>`;
  return layout({
    title: `${p.title} — Aarya Mody`,
    description: p.summary,
    path: projectURL(p),
    body,
    project: p,
  });
}
export function renderPages() {
  return new Map([
    ["index.html", homepage()],
    ...caseProjects.map((p) => [`projects/${p.slug}/index.html`, caseStudy(p)]),
  ]);
}
