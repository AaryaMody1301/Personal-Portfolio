import { pipeline, skills, repositories } from "./observatory.mjs";
import {
  site,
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
const projectArt = (p,hero=false) => {
  const base=`/assets/images/projects/${p.slug}`;
  return `<picture><source media="(max-width: 760px)" srcset="${base}-compact.webp"><img ${hero?'fetchpriority="high"':'loading="lazy"'} src="${base}.webp" alt="" width="1350" height="825"></picture>`;
};
const projectURL = (p) => `/projects/${p.slug}/`;
const sourceURL = (p, file) =>
  `${p.repo}/blob/${p.sourceRef || p.branch || "main"}/${file}`;
const resume = `<a class="resume" href="${site.resume}" download>Resume ${file}</a>`;
const sections = {hero:"Home",projects:"Work",experience:"Experience",skills:"Skills",about:"About",contact:"Contact"};
const nav = Object.entries(sections).map(([id,name])=>`<a href="/#${id}">${name}</a>`).join("");
const header = `<a href="#main-content" class="skip">Skip to content</a>
<header class="mast wrap"><a href="/" class="home" aria-label="Aarya Mody — Home">${mark}</a>

<div class="tools">
<button class="command" hidden aria-label="⌘ K · Open command palette" aria-keyshortcuts="Control+k Meta+k"><span>⌘</span> K</button>
<button class="pause" hidden aria-label="Pause motion">${icon('<path d="M8 5v14M16 5v14"/>')}${icon('<path d="m7 5 12 7-12 7z"/>')}</button>
<button class="theme" aria-label="Switch to light appearance" hidden>${moon}${sun}</button>
<a class="contact-link" href="/#contact">Contact ${arrow}</a>
<details class="mobile"><summary class="menu" aria-label="Toggle navigation" aria-controls="navigation">${icon('<path d="M3 8h18M3 16h18"/>')}</summary></details>
</div><nav id="navigation" class="desktop-nav" aria-label="Main navigation">${nav}</nav></header>
<dialog class="palette" aria-label="Command palette"><form method="dialog"><input type="search" aria-label="Search sections and projects" placeholder="Find a section or project…" autofocus><button aria-label="Close palette">Esc</button></form>
<div>${nav}<a href="/#github">GitHub repositories</a>
${caseProjects.map(p=>`<a href="${projectURL(p)}">${p.title}</a>`).join("")}
${resume}<a href="mailto:${site.email}">Email Aarya</a></div><p hidden>No matches</p></dialog>`;
const flow = (closing=false) => `<svg class="${closing?'converge':'ripple'}" viewBox="0 0 1200 280" preserveAspectRatio="none" aria-hidden="true" fill="none">
  ${Array.from({length:44},(_,i)=>{
    const y=i*5;
    return `<path stroke="hsl(${185+i*1.8} 95% 65%)" stroke-width=".8" d="${closing?
      `M0 ${y} C285 ${360-y},445 ${y},680 141 S1040 ${270-y*1.25},1200 ${y*.65}`:
      `M0 ${145+y*.3} Q210 ${110-y*.41},465 148 T870 ${65+y*.31} T1200 ${y}`}"/>`;
  }).join("")}</svg>`;
const replay = example=>`<details class="example replay" open>
  <summary>How I checked an order replay</summary>
  <p>In Databricks, I replayed an archived order with its live events. I checked the result against an independent calculation in a dry run and a sandbox.</p>
  <p class="micro">Illustrative amounts · Synthetic events</p>
  <div class="events" role="group" aria-label="Inspect replay events">
    ${example.events.map(([name,value],i)=>`<button disabled aria-pressed="${i===2}"><span>${name}</span><strong>${value}</strong></button>`).join("")}
  </div>
  <div class="balance"><div>Replay <b>$125</b></div><i><span></span></i><div>Reference <b>$125</b></div></div>
  <output>Replay and reference agree. The replacement counts once.</output>
</details>`;
const architectures={
  prooflane:["Source + delivery","ID and total checks","Review receipt","Checkout gate"],
  driftdoctor:["dbt contract","Reference diff","Oracle checks","Human review"],
  stockpulse:["Filing facts","PostgreSQL","Period comparison","Evidence trail"],
  "sales-forecasting":["Weekly medians","Training window","Four-week holdout","MAE / RMSE"],
  "video-game-sales-dashboard":["Game records","Cohort filters","Regional totals","Chart + CSV"]
};
function architecture(slug){
  return `<ol class="architecture" aria-label="Data flow">${architectures[slug].map((step,i)=>`<li><span>0${i+1}</span>${step}</li>`).join("")}</ol>`;
}

const footer = `<footer id="contact">${flow(true)}<div class="wrap"><div class="signature" aria-hidden="true">${mark}</div><div class="contact-top"><div><p class="contact-prompt">Have a number you can’t explain?</p><h2>Let’s talk<span>.</span></h2><a class="email" href="mailto:${site.email}">${site.email} ${arrow}</a><div class="copy"><button hidden class="copy-button" data-copy-email type="button"><span data-icon="copy" aria-hidden="true"></span> Copy email</button></div><div class="copy-feedback" id="copy-feedback" hidden><p role="status" id="copy-status"></p><label id="copy-fallback" hidden>Email address<input readonly value="${site.email}" aria-label="Email address to select and copy"></label><button type="button" id="copy-dismiss">Dismiss</button></div></div><div class="social"><a href="${site.github}">GitHub ${arrow}</a><a href="${site.linkedin}">LinkedIn ${arrow}</a><a href="tel:${site.phone}">+91 80003 34499</a>${resume}</div></div><div class="colophon"><span>© Aarya Mody 2026</span><label class="motion-control" hidden><span>Motion</span><select aria-label="Motion preference"><option value="system">System</option><option value="full">Full</option><option value="reduced">Reduced</option></select></label><a href="/assets/licenses/THIRD-PARTY-NOTICES.txt">Credits</a><a href="#top">Back to top ↑</a></div></div></footer>`;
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
        name: "Aarya Mody — From Data to Decisions",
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
  return `<!doctype html>\n<html data-mode="dark" lang="en" id="top"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(title)}</title><meta name="description" content="${esc(description)}"><meta name="theme-color" content="#05070d"><meta name="robots" content="index, follow"><meta name="author" content="Aarya Mody"><link rel="canonical" href="${canonical}"><link rel="icon" href="/assets/images/favicon.svg" type="image/svg+xml"><link rel="icon" href="/assets/brand/favicon-32.png" type="image/png" sizes="32x32"><link rel="alternate icon" href="/assets/brand/favicon.ico" type="image/vnd.microsoft.icon"><link rel="apple-touch-icon" href="/assets/brand/apple-touch-icon.png" sizes="180x180"><meta property="og:type" content="${project ? "article" : "website"}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${site.origin}${social}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(project ? project.title + " — a case study by Aarya Mody" : "Aarya Mody — From Data to Decisions")}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(description)}"><meta name="twitter:image" content="${site.origin}${social}"><link rel="preload" href="/assets/fonts/dm-sans.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/assets/fonts/ibm-plex-mono.woff2" as="font" type="font/woff2" crossorigin><script>try{if(localStorage.getItem("am-appearance")==="light"){document.documentElement.dataset.mode="light";document.querySelector('meta[name="theme-color"]').content="#fbfcfe"}}catch{}</script><link rel="stylesheet" href="/assets/css/style.css"><script src="/assets/js/app.js" defer></script><script type="application/ld+json">${JSON.stringify(schema).replace(/</g, "\\u003c")}</script></head>\n<body${project ? ' class="case-page"' : ""}>${header}<main id="main-content" tabindex="-1">${body}</main>${footer}<script type="application/json" id="legacy-destinations">${JSON.stringify(legacyDestinations)}</script></body></html>\n`;
}
const format = (n) => "$" + (n / 100).toLocaleString("en-US");
const total = (rows) =>
  format(rows.reduce((s, row) => s + row.revenueCents, 0));
const changed = prooflane.sourceRows.findIndex(
  (x, i) => x.orderId !== prooflane.deliveredRows[i].orderId,
);
const a = prooflane.sourceRows[changed],
  b = prooflane.deliveredRows[changed];
// The comparison stays readable without script. JS enables selection and review.
const graph = `<figure class="trace" id="compare-orders" data-check="ids">
<figcaption>
  <div class="plot-caption"><span class="micro">Synthetic orders</span>
    <div aria-live="polite" aria-atomic="true" class="message">
      <span class="mismatch">One ID changed. Both totals are ${total(prooflane.sourceRows)}.</span>
      <span class="matching">The totals match. Try checking the order IDs.</span>
    </div>
  </div>
  <div class="toggle" aria-label="Compare files by" role="group" hidden>
    <button type="button" data-tab="total" aria-pressed="false">Totals</button>
    <button type="button" data-tab="ids" aria-pressed="true">Order IDs</button>
  </div>
</figcaption>
<div class="ledger"><span class="plot-label">Source <b>${total(prooflane.sourceRows)}</b></span><span class="plot-label">Delivered <b>${total(prooflane.deliveredRows)}</b></span></div>
<div class="sums"><span>${prooflane.sourceRows.map(x=>format(x.revenueCents)).join(" + ")}</span><span>${prooflane.deliveredRows.map(x=>format(x.revenueCents)).join(" + ")}</span></div>
<div class="compare">
<div role="group" aria-label="Synthetic source orders">
${prooflane.sourceRows.map((row,i)=>{
  const delivered=prooflane.deliveredRows[i];
  const same=row.orderId===delivered.orderId;
  return `<button disabled aria-pressed="${i===changed}" data-match="${same}" data-result="${row.orderId} → ${delivered.orderId} · ${format(row.revenueCents)} · ${same?'IDs match':'ID mismatch. Hold for review.'}">
    <span>${row.orderId}</span><i><b>${format(row.revenueCents)}</b></i><span>${delivered.orderId}</span></button>`;
}).join("")}</div>
<output hidden></output></div>
<details class="review"><summary>Review checkout</summary>
  <p>Checkout is blocked. ${a.orderId} is missing and ${b.orderId} was never ordered. Ask for a corrected file and run the checks again before approving its receipt.</p>
  <button hidden type="button">Request correction</button><p role="status"></p>
</details></figure>`;
const invitations=["Compare orders","Repair a reference","Inspect a filing","Compare models","Filter sales"];
function homepage() {
  const work = caseProjects.map((p,i)=>`
  <article id="${p.id}" class="project project-card">${aliases(p)}
    <a href="${projectURL(p)}" class="spotlight">
      ${i?`<div class="cover">${projectArt(p)}</div>`:""}
      <div class="brief"><span class="micro">0${i+1} &nbsp; / &nbsp; ${summaries[p.slug][0]}</span>
      <div class="heading"><h3>${p.title}</h3>${arrow}</div><p>${esc(summaries[p.slug][1])}</p>
      ${i?"":`<p class="why">A checkout check should catch a missing order even when another row carries the same amount. Select a pair to see which one fails.</p>`}
      <small>${esc(p.stack.join(" · "))}</small></div>
    </a>
    <div class="work-links"><a href="${projectURL(p)}">Case study ${right}</a><a href="${p.repo}">GitHub ${arrow}</a></div>
    ${i===0 ? graph : `<details class="try"><summary>${invitations[i]}<span class="sr"> in ${p.title}</span></summary>
    ${renderDemo(p.slug,fixtures[p.slug])}
    <a class="textlink" href="${projectURL(p)}#demo">Open full investigation ${arrow}</a></details>`}
  </article>`).join("");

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
      (job,i) =>
        `<article class="job" id="role-${i+1}"><div class="dates">${job.dates}</div><div><h3>${job.title}</h3><div class="workplace">${job.company}</div>
<div class="process">${[["ERP","Databricks","Power BI"],["ERP + CRM","Python + SQL","Forecasts"],["Cleaning","Validation","Mapping"]][i].join(" &nbsp;→&nbsp; ")}</div><p>${esc(job.summary)}</p><details class="example"><summary>Responsibilities</summary><ul>${job.bullets.map(t=>`<li>${esc(t)}</li>`).join("")}</ul></details>${job.example ? replay(job.example) : ""}</div></article>`,
    )
    .join("");
  const body = `
<section class="hero wrap" id="hero"><div class="intro">
<div class="eyebrow">From data to decisions</div>
<h1>Aarya <span>Mody</span></h1>
<div class="position">Data Analyst <span>&amp;</span> Analytics Engineer</div>
<p>I trace the numbers in Power BI back to the records behind them. At <strong>Brentwood Industries</strong>, I build Databricks pipelines with SQL and PySpark.</p>
<div class="actions"><a class="primary" href="#projects">Selected work ${down}</a>${resume}</div>
<div class="channels"><a href="${site.github}" aria-label="GitHub profile">${icon('<path d="M9 22v-3.5c-3.5 1-4-1.5-5-2M15 22v-4c0-1-.2-1.5-.7-2 3.4-.4 6.1-1.6 6.1-6.4 0-1.4-.5-2.6-1.4-3.5.3-1 .4-2.1-.2-3.7-1.7-.3-3.7 1-4.2 1.3a12 12 0 0 0-5.5 0c-.5-.3-2.6-1.6-4.2-1.3-.6 1.6-.5 2.7-.2 3.7a5.1 5.1 0 0 0-1.4 3.5c0 4.8 2.7 6 6.1 6.4-.5.5-.7 1.1-.7 2v4"/>')}<span>GitHub</span></a>
<a href="${site.linkedin}" aria-label="LinkedIn profile">${icon('<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7 10v7m0-10v.1M11 17v-7m0 3a3 3 0 0 1 6 0v4"/>')}<span>LinkedIn</span></a>
<a href="mailto:${site.email}" aria-label="Email me">${icon('<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/>')}<span>Email</span></a>
</div>
</div>${pipeline()}</section>
<section id="projects" class="wrap ruled"><div class="section-title"><h2>Selected work</h2><a class="textlink" href="#github">Explore GitHub ${arrow}</a></div>
${flow()}<div class="features">${work}</div>
<span id="more-projects"></span><details id="archive" open><summary>Explore ${archive.length} more projects</summary><ul>${more}</ul></details></section>
<section id="experience" class="wrap ruled split"><div class="career"><h2>Experience</h2>
  <nav aria-label="Career timeline">${experience.map((job,i)=>`<a href="#role-${i+1}"><small>${job.dates.split(" — ")[0]}</small>${job.title}</a>`).join("")}</nav></div><div class="milestones">${jobs}</div></section>
${skills()}
<section id="about" class="wrap ruled"><div class="about"><picture><source srcset="/assets/images/portrait-small.webp" media="(max-width: 600px)"><img src="/assets/images/portrait.webp" alt="Aarya Mody" width="1100" height="1467" loading="lazy"></picture><div><div class="place">Surat, India <time></time></div><h2>About me</h2><p>I'm based in Surat, India. I started out cleaning data and documenting how fields moved between systems. Today I work on the pipelines behind the reports.</p><blockquote>I like to start with a single number. If it changes, which record, join or business rule explains it?</blockquote><p>My side projects explore ways to make those answers easier to check.</p><p class="edu">B.Sc. in Information Technology<br>Parul University, Gujarat · 2023</p>
<details class="example education"><summary>Education and training</summary><div class="education-grid"><div><h3>B.Sc. in Information Technology</h3><p>Parul University, Gujarat, India<br> 2020–2023 · GPA 8.73 / 10</p><p>As Google Developer Student Club Lead, I organized a technology hackathon.</p><p>English C2 and German A2 (self-assessed). Hindi and Gujarati (native).</p></div><div><h3>Selected professional development</h3><ul><li>Regression Analysis Fundamentals — LinkedIn Learning, Apr 2026</li><li>ETL in Python and SQL — LinkedIn Learning, Aug 2025</li><li>Data Visualization for Data Analysts and Analytics — LinkedIn Learning, Aug 2025</li><li>PL-300 Cert Prep by Microsoft Press — LinkedIn Learning, Apr 2025, exam-preparation course</li><li>SQL for Data Analysis — Luke Barousse, Mar 2025</li></ul></div></div></details>
</div></div></section>${repositories()}`;
  return layout({
    title: "Aarya Mody — From Data to Decisions",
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

  const body = `<div class="wrap case" data-project="${p.slug}">
 <a class="back" href="/#projects">← Selected work</a>
 <section id="overview" class="case-intro${p.title.length > 13 ? " long-title" : ""}"><div>
 <div class="role">0${caseProjects.indexOf(p)+1} &nbsp;/&nbsp; ${esc(category)}</div><h1>${esc(p.title)}</h1><p class="case-lead">${esc(question)}</p><p>${esc(answer)}</p>
 <div class="case-links"><a class="textlink" href="#demo">${demoLabel} ${down}</a><a class="textlink" href="${p.repo}">View on GitHub ${arrow}</a></div></div>
 ${projectArt(p,true)}</section>${architecture(p.slug)}
 <nav class="case-index" aria-label="Case study"><a href="#demo">${demoLabel}</a><a href="#approach">Approach</a><a href="#evidence">Evidence</a><a href="#limitations">Scope</a></nav>
 <article class="story">
${recording ? orders + graph : ""}
 <section id="demo" aria-labelledby="demo-title"><h2 id="demo-title">${recording ? "Watch the workflow" : demoLabel}</h2>
 ${recording ? recordedDemo(p) : `<p class="prompt">${prompts[p.slug]}</p>${renderDemo(p.slug, fixtures[p.slug], true)}`}</section>
 <section id="approach"><h2>How it works</h2><p id="problem">${esc(p.problem)}</p><p>${esc(p.overview)}</p><p class="tech">${esc(p.stack.join(" · "))}</p>
 <ol class="steps">${p.steps.map(([title, text]) => `<li><h3>${esc(title)}</h3><p>${esc(text)}</p></li>`).join("")}</ol>
 <details class="example project-details"><summary>Project details</summary>
 <p id="contribution">${esc(p.contribution)}</p><p>${esc(p.status)}</p>
 <p class="micro">${esc(p.stack.join(" · "))}</p></details></section>
 <section id="evidence"><h2>What I found</h2>${artifact}
 <ul class="evidence-list">${p.findings.map((text) => `<li>${esc(text)}</li>`).join("")}</ul></section>
 <section id="limitations"><h2>Scope and limitations</h2><p>${esc(p.limitations)}</p></section>
 <h2>What I learned</h2><blockquote>${esc(p.lesson)}</blockquote><h2>Source files</h2><div class="source-links">${fixtureLinks}${p.sources.map(([label, file]) => external(sourceURL(p, file), label)).join("")}</div>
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
