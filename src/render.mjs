import { site, featured, archive, caseProjects, experience, legacyDestinations, repairEvidence } from "./content.mjs";
import { renderDemo } from "./demos.mjs";
import { renderHero } from "./hero.mjs";
import { prooflaneTranscript } from "./prooflane-transcript.mjs";
import drift from "./fixtures/drift.json" with { type: "json" };
import stock from "./fixtures/stock.json" with { type: "json" };
import forecast from "./fixtures/forecast.json" with { type: "json" };
import games from "./fixtures/games.json" with { type: "json" };
import prooflane from "./fixtures/prooflane.json" with { type: "json" };
const fixtures={driftdoctor:drift,stockpulse:stock,"sales-forecasting":forecast,"video-game-sales-dashboard":games};
const esc = value => String(value).replace(/[&<>"']/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
const icon = name => `<span data-icon="${name}" aria-hidden="true">${name==="download"?"↓":"↗"}</span>`;
const external = (href,label,cls="text-link") => `<a class="${cls}" href="${esc(href)}" target="_blank" rel="noopener noreferrer">${label} ${icon("arrow-up-right")}</a>`;
const tags = items => `<ul class="tags" aria-label="Technologies">${items.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`;
const aliases = p => (p.aliases||[]).map(id=>`<span class="anchor-alias" id="${id}"></span>`).join("");
const projectURL = p => `/projects/${p.slug}/`;
const sourceURL = (p,file) => `${p.repo}/blob/${p.sourceRef||p.branch||"main"}/${file}`;
const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 0 });

function header(casePage) {
 return `<header class="site-header"><div class="container header-inner"><a class="brand" href="/#hero" aria-label="Aarya Mody — Home"><img class="brand-symbol" src="/assets/brand/monogram.svg" width="42" height="42" alt=""><img class="brand-name" src="/assets/brand/wordmark.svg" width="145" height="31" alt=""></a><nav class="desktop-nav" aria-label="Main navigation"><a href="/#projects"${casePage?' aria-current="location"':""}>Work</a><a href="/#experience">Experience</a><a href="/#about">About</a><a href="/#contact">Contact</a></nav><label class="motion-control" hidden><span>Motion</span><select aria-label="Motion preference"><option value="system">System</option><option value="full">Full</option><option value="reduced">Reduced</option></select></label><a class="header-resume" href="${site.resume}" download>Resume ${icon("download")}</a><details class="mobile-menu"><summary>Menu <span aria-hidden="true">+</span></summary><nav aria-label="Mobile navigation"><a href="/#projects">Work</a><a href="/#experience">Experience</a><a href="/#about">About</a><a href="/#contact">Contact</a><a href="${site.resume}" download>Download resume</a></nav></details></div><div class="reading-progress" aria-hidden="true"><span></span></div></header>`;
}
function contact() {
 return `<section class="contact-section" id="contact" aria-labelledby="contact-title"><div class="container"><div class="contact-heading"><h2 id="contact-title">Contact</h2><p>For data engineering and analytics roles or project questions, reach me by email.</p></div><div class="contact-actions"><a class="email-link" href="mailto:${site.email}">${site.email} ${icon("arrow-up-right")}</a><button class="copy-button" data-copy-email type="button">${icon("copy")} Copy email</button></div><div class="copy-feedback" id="copy-feedback" hidden><p role="status" id="copy-status"></p><label id="copy-fallback" hidden>Email address<input readonly value="${site.email}" aria-label="Email address to select and copy"></label><button type="button" id="copy-dismiss">Dismiss</button></div><div class="contact-bottom"><p><span class="status-dot" aria-hidden="true"></span>Remote from India · On-site / hybrid in Surat</p><div>${external(site.linkedin,"LinkedIn")}${external(site.github,"GitHub")}<a href="tel:${site.phone}">+91 80003 34499</a><a href="${site.resume}" download>Resume ${icon("download")}</a></div></div></div></section>`;
}
function footer() {
 return `<footer class="site-footer"><div class="container footer-top"><a class="footer-name" href="/#hero" aria-label="Aarya Mody — Home"><img src="/assets/brand/logo-reversed.svg" width="220" height="42" alt=""></a><p>Careful foundations. Useful outcomes.</p><a href="#main-content">Back to top ↑</a></div><div class="container footer-bottom"><p>© 2026 Aarya Mody</p><details id="credits"><summary>Design &amp; credits</summary><p>Original AM identity and interactive design. Type: <a href="https://github.com/productiontype/Newsreader">Newsreader</a> and <a href="https://rsms.me/inter/">Inter</a>. Icons: <a href="https://lucide.dev/">Lucide</a>. Motion: <a href="https://gsap.com/">GSAP</a>. Demonstrations use pinned source evidence and labelled fixtures. <a href="/assets/licenses/THIRD-PARTY-NOTICES.txt">Full license notices</a>.</p></details><p>Built with purpose, in Surat.</p></div></footer>`;
}
function layout({title,description,path="/",body,project}) {
 if(!project)body='<span class="anchor-alias" id="reading-content"></span>'+body;
 const canonical=site.origin+path, social=`/assets/images/${project?`og-${project.slug}`:"og-image"}.jpg`;
 const person={"@type":"Person","@id":site.origin+"/#person",name:site.name,jobTitle:"Data Analyst I",url:site.origin+"/",email:site.email,telephone:"+91 80003 34499",worksFor:{"@type":"Organization",name:"Brentwood Industries, Inc."},sameAs:[site.linkedin,site.github]};
 const schema={"@context":"https://schema.org","@graph":[person,{"@type":"WebSite","@id":site.origin+"/#website",url:site.origin+"/",name:"Aarya Mody — Data Analytics & Engineering",inLanguage:"en"},project?{"@type":"CreativeWork",name:project.title,description,url:canonical,author:{"@id":site.origin+"/#person"},dateModified:site.date,isBasedOn:project.repo}:{"@type":"ProfilePage",url:canonical,name:title,dateModified:site.date,mainEntity:{"@id":site.origin+"/#person"}}]};
 return `<!doctype html>\n<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(title)}</title><meta name="description" content="${esc(description)}"><meta name="theme-color" content="#F7F5EF"><meta name="robots" content="index, follow"><meta name="author" content="Aarya Mody"><link rel="canonical" href="${canonical}"><link rel="icon" href="/assets/images/favicon.svg" type="image/svg+xml"><link rel="icon" href="/assets/brand/favicon-32.png" type="image/png" sizes="32x32"><link rel="alternate icon" href="/assets/brand/favicon.ico" type="image/vnd.microsoft.icon"><link rel="apple-touch-icon" href="/assets/brand/apple-touch-icon.png" sizes="180x180"><meta property="og:type" content="${project?"article":"website"}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${site.origin}${social}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(project?project.title+' — a case study by Aarya Mody':'Aarya Mody — Data Analytics & Engineering')}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(description)}"><meta name="twitter:image" content="${site.origin}${social}"><link rel="preload" href="/assets/fonts/newsreader-latin-variable.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/assets/fonts/inter-latin-variable.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/assets/css/style.css"><script src="/assets/js/app.js" defer></script><script type="application/ld+json">${JSON.stringify(schema).replace(/</g,"\\u003c")}</script></head>\n<body${project?' class="case-page"':""}><a class="skip-link" href="#main-content">Skip to content</a>${header(!!project)}<main id="main-content" tabindex="-1">${body}${contact()}</main>${footer()}<script type="application/json" id="legacy-destinations">${JSON.stringify(legacyDestinations)}</script></body></html>\n`;
}
function prooflanePreview() {
 const sourceIds = new Set(prooflane.sourceRows.map(row => row.orderId));
 const deliveredIds = new Set(prooflane.deliveredRows.map(row => row.orderId));
 const files = [
  ["Source CSV", prooflane.sourceRows, deliveredIds, "Missing from delivery"],
  ["Delivered CSV", prooflane.deliveredRows, sourceIds, "Unexpected order"],
 ];
 return `<figure class="prooflane-preview" aria-label="Prooflane source comparison">
  <p class="prooflane-result"><strong>Checkout blocked.</strong> The totals match, but the order IDs differ.</p>
  <div class="prooflane-files">${files.map(([label, rows, expected, difference]) => {
   const changed = rows.find(row => !expected.has(row.orderId));
   const total = rows.reduce((sum, row) => sum + row.revenueCents, 0);
   return `<div class="prooflane-file"><p>${label}</p><dl>
    <div class="prooflane-changed"><dt>${difference}</dt><dd><code>${esc(changed.orderId)}</code></dd></div>
    <div><dt>File total</dt><dd>${currency.format(total / 100)}</dd></div>
   </dl></div>`;
  }).join("")}</div>
  <figcaption class="prooflane-caption">Comparison from the published synthetic CSVs.</figcaption>
 </figure>`;
}
function projectCard(p) {
 const lead = p.slug === "prooflane";
 const capability = p.slug === "stockpulse" ? "evidence analytics" : "evidence";
 return `<article class="project-card project-chapter${lead ? " project-lead prooflane-lead" : ""}" id="${p.id}" data-project="${p.slug}" data-capability-evidence="${capability}">${aliases(p)}
  <div class="project-card-content">
   <p class="eyebrow">${esc(p.category)}</p>
   <h3 class="chapter-title"><a href="${projectURL(p)}">${esc(p.title)} ${icon("arrow-up-right")}</a></h3>
   <p class="chapter-headline">${esc(p.headline)}</p>
   <p class="card-evidence">${esc(lead ? p.summary : p.evidence)}</p>
   <div class="chapter-actions"><a class="text-link" href="${projectURL(p)}" aria-label="Read ${esc(p.title)} case study">Read case study ${icon("arrow-right")}</a></div>
  </div>
  <div class="chapter-media${lead ? " prooflane-media" : ""}">${lead ? prooflanePreview() : renderDemo(p.slug, fixtures[p.slug])}</div>
 </article>`;
}
function workExample(example) {
 return `<article class="work-example" aria-labelledby="work-example-title">
  <p class="eyebrow">Work example</p>
  <h3 id="work-example-title">${esc(example.title)}</h3>
  <p>${esc(example.summary)}</p>
  <ol class="replay-events" aria-label="Synthetic order replay">${example.events.map(([label, value])=>`<li><span>${esc(label)}</span><strong>${esc(value)}</strong></li>`).join("")}</ol>
  <p>${esc(example.outcome)}</p><p class="work-example-qualification">${esc(example.qualification)}</p>
 </article>`;
}
function experienceSection() {
 return `<section class="section experience-section" id="experience" aria-labelledby="experience-title"><div class="container">
  <span class="anchor-alias" id="proof"></span><span class="anchor-alias" id="systems"></span><span class="anchor-alias" id="cases"></span>
  <div class="section-heading"><h2 id="experience-title">Experience</h2></div>
  <div class="experience-list"><span class="experience-line" aria-hidden="true"></span>${experience.map((job,i)=>`<article class="experience-item" id="role-${i}" data-capability-evidence="foundations analytics">
   <div class="experience-meta"><p>${esc(job.dates)}</p><p>${esc(job.location)}</p></div>
   <details class="role-details"${job.current?" open":""}><summary><span><span class="role-title">${esc(job.title)}</span><span class="company">${esc(job.company)}</span></span><span class="role-toggle" aria-hidden="true">+</span></summary>
    <div class="role-content">${job.context?`<p class="role-context">${esc(job.context)}</p>`:""}<ul>${job.bullets.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>${job.example ? workExample(job.example) : ""}</div>
   </details>
  </article>`).join("")}</div>
 </div></section>`;
}
function capabilities() {
 const cards=[["foundations","In professional work","Dependable data","SQL, Python, PySpark, Azure Databricks, Delta Lake, Unity Catalog, CDC, dimensional modeling, schema validation, reconciliation.","#experience","See my experience"],["analytics","In professional work","Useful analytics","Power BI, DAX, Power Query, Tabular Editor, forecasting workflows, Git, Azure DevOps, delivery documentation.","/projects/sales-forecasting/","Explore forecasting"],["evidence","Through personal projects","Evidence-led systems","dbt, DuckDB, PostgreSQL, SQLite, TypeScript, React, Next.js, Rust, bounded AI workflows, scikit-learn, and executable tests.","/projects/stockpulse/","Explore StockPulse"]];
 return `<div class="capability-explorer" id="skills"><span class="anchor-alias" id="credentials"></span><div class="capability-controls" role="group" aria-label="Highlight capability evidence" hidden>${cards.map(([key,,title])=>`<button type="button" data-capability="${key}" aria-pressed="false">${title} <span aria-hidden="true">↗</span></button>`).join("")}</div><div class="capabilities">${cards.map(([key,context,title,text,href,label])=>`<div class="capability" data-capability-target="${key}"><p class="eyebrow">${context}</p><h3>${title}</h3><p>${text}</p><a class="text-link" href="${href}">${label} ${icon("arrow-right")}</a></div>`).join("")}</div><p class="capability-feedback sr-only" role="status"></p></div>`;
}
function homepage() {
 const [lead, ...supporting] = featured;
 const body=`<section class="hero hero-refresh container" id="hero" aria-labelledby="hero-title"><div class="hero-copy">
  <div class="hero-identity"><p class="hero-name">Aarya Mody</p><h1 id="hero-title">I build data pipelines you can verify.</h1></div>
  <div class="hero-context"><p class="current-role"><span class="status-dot" aria-hidden="true"></span>Data Analyst I <span aria-hidden="true">/</span> Brentwood Industries, Inc.</p><p class="hero-intro">I integrate ERP data into Databricks, validate it with SQL and Python, and reconcile the results with Power BI.</p><div class="hero-actions"><a class="button" href="#projects">View selected work ${icon("arrow-down")}</a><a class="text-link" href="${site.resume}" download>Download resume ${icon("download")}</a></div></div>
 </div></section>
 <section class="section-work work-refresh section container" id="projects" aria-labelledby="projects-title">
  <div class="section-heading"><h2 id="projects-title">Selected work</h2></div>
  ${projectCard(lead)}
  <div class="projects-grid project-supporting">${supporting.map(projectCard).join("")}</div>
  <a class="text-link work-archive-link" href="#archive">Explore the project archive ${icon("arrow-right")}</a>
 </section>
 ${experienceSection()}
 <section class="section container" id="about" aria-labelledby="about-title"><div class="about-layout"><figure class="portrait"><picture><source srcset="/assets/images/portrait-small.webp" media="(max-width: 600px)"><img src="/assets/images/portrait.webp" width="1100" height="1467" alt="Aarya Mody" loading="lazy"></picture><figcaption>Aarya Mody <span>Surat, India</span></figcaption></figure><div class="about-copy"><h2 id="about-title">About</h2><p>I'm a data analyst based in Surat, India. I'm interested in how teams can check where data came from, how it changed, and which decisions it supports.</p><p>I explore those questions through my work in Databricks and Power BI and through personal projects on data contracts, provenance, and applied AI.</p></div></div>
 ${capabilities()}
 <div class="about-pipeline">${renderHero()}</div>
 <details class="education"><summary>Education, leadership &amp; professional development <span aria-hidden="true">+</span></summary><div class="education-grid"><div><h3>B.Sc. in Information Technology</h3><p>Parul University, Gujarat, India<br> 2020–2023 · GPA 8.73 / 10</p><p>Google Developer Student Club Lead; organized a technology hackathon.</p><p>English C2 and German A2 (self-assessed). Hindi and Gujarati (native).</p></div><div><h3>Selected professional development</h3><ul><li>Regression Analysis Fundamentals — LinkedIn Learning, Apr 2026</li><li>ETL in Python and SQL — LinkedIn Learning, Aug 2025</li><li>Data Visualization for Data Analysts and Analytics — LinkedIn Learning, Aug 2025</li><li>PL-300 Cert Prep by Microsoft Press — LinkedIn Learning, Apr 2025; exam-preparation course</li><li>SQL for Data Analysis — Luke Barousse, Mar 2025</li></ul></div></div></details></section>
 <section class="section archive-section container" aria-labelledby="archive-title"><span class="anchor-alias" id="more-projects"></span>
  <div class="section-heading"><h2 id="archive-title">Project archive</h2></div>
  <details class="project-archive" id="archive" open><summary><span>Browse projects <span class="archive-count">${archive.length} projects</span></span><span class="disclosure-symbol" aria-hidden="true">+</span></summary>
   <div class="archive-list">${archive.map(p=>`<article class="archive-item" id="${p.id}">${aliases(p)}
    <div><p class="eyebrow">${esc(p.category)}</p><h3>${p.slug ? `<a class="archive-link" href="${projectURL(p)}">${esc(p.title)} ${icon("arrow-right")}</a>` : external(p.repo,esc(p.title),"archive-link")}</h3><p>${esc(p.summary)}</p><p class="archive-stack">${esc(p.stack.join(" · "))}</p><p class="project-status">${esc(p.status)}</p></div>${p.proofLinks?.length ? `\n    <div class="archive-evidence">${p.proofLinks.map(([label, url]) => external(url, esc(label))).join("")}</div>` : ""}
   </article>`).join("")}</div>
  </details></section>`;
 return layout({title:"Aarya Mody — Data Analytics & Engineering",description:site.description,body});
}
function recordedDemo(p) {
 return `<figure class="recorded-demo">
  <video controls preload="none" playsinline width="1440" height="810" poster="/assets/images/projects/prooflane-source-failure.png" aria-label="Prooflane recorded workflow">
   <source src="/assets/media/prooflane-demo.mp4" type="video/mp4">
   <track kind="captions" src="/assets/media/prooflane-demo.en.vtt" srclang="en" label="English">
   ${external(sourceURL(p,"submission/media/prooflane-demo.mp4"),"Open the original recording")}
  </video>
  <figcaption>Original Prooflane recording with English captions. The poster shows a substituted synthetic order with an unchanged total. The recording includes a USD 1.00 PayPal sandbox run.</figcaption>
 </figure>
 <details class="demo-transcript"><summary>Read the video transcript <span aria-hidden="true">+</span></summary><ol>${prooflaneTranscript.map(cue=>`<li><span class="transcript-time">${esc(cue.start)}–${esc(cue.end)}</span><p>${esc(cue.text)}</p></li>`).join("")}</ol></details>`;
}
function caseDiagram(p) {
 return `<figure class="case-figure"><div class="case-graphic" tabindex="0" role="region" aria-label="${esc(p.title)} diagram; scroll horizontally to explore"><img src="/assets/images/projects/${p.slug}.svg" width="960" height="640" alt="${esc(p.mediaAlt)}" loading="lazy"><ol class="mobile-workflow" aria-label="Source-derived approach">${p.steps.map(([title,text],i)=>`<li><p class="eyebrow">0${i+1}</p><strong>${esc(title)}</strong><p>${esc(text)}</p></li>`).join("")}</ol></div><figcaption>${esc(p.mediaCaption)} <span class="diagram-hint">Scroll across the diagram to inspect each step.</span><a href="/assets/images/projects/${p.slug}.svg">Open full-size graphic ↗</a></figcaption></figure>`;
}
function caseStudy(p) {
 const recording = p.slug === "prooflane";
 const demoLabel = recording ? "Recorded demo" : "Try the demo";
 const repair = repairEvidence[p.slug];
 const fixtureLinks = recording ? external(prooflane.source.originalUrl, "Source CSV") + external(prooflane.source.deliveredUrl, "Delivered CSV") : "";
 const artifact = repair ? `<article class="repair-evidence"><p class="eyebrow">Published synthetic repair evidence</p><h3>${esc(repair.title)}</h3><p>${esc(repair.context)}</p><div class="repair-sql"><p>Before</p><pre><code>${esc(repair.before)}</code></pre><p>After</p><pre><code>${esc(repair.after)}</code></pre></div><ul>${repair.results.map(text=>`<li>${esc(text)}</li>`).join("")}</ul><p class="repair-qualification">${esc(repair.qualification)}</p></article>` : "";
 const body = `<section class="case-hero container"><a class="back-link" href="/#projects">← Selected work</a><p class="eyebrow">${esc(p.category)} / Case study</p><h1>${esc(p.title)} <span>${esc(p.headline)}</span></h1><p class="case-deck">${esc(p.summary)}</p><div class="case-hero-bottom">${tags(p.stack)}${external(p.repo,"View repository","button")}</div><p class="project-status">${esc(p.status)}</p></section>
 <div class="case-layout container"><nav class="case-nav" aria-label="Case study sections"><p class="eyebrow">In this case study</p><a href="#overview">Overview</a><a href="#problem">The problem</a><a href="#contribution">My contribution</a><a href="#approach">Approach</a><a href="#demo">${demoLabel}</a><a href="#evidence">Evidence</a><a href="#limitations">Limitations</a></nav><div class="case-article">
  <section id="overview" aria-labelledby="overview-title"><h2 id="overview-title">Overview</h2><p class="article-lede">${esc(p.overview)}</p></section>
  <section id="problem" aria-labelledby="problem-title"><h2 id="problem-title">The problem</h2><p>${esc(p.problem)}</p></section>
  <section id="contribution" aria-labelledby="contribution-title"><h2 id="contribution-title">My contribution</h2><p>${esc(p.contribution)}</p></section>
  <section id="approach" aria-labelledby="approach-title"><h2 id="approach-title">Approach</h2><ol class="approach-list">${p.steps.map(([title,text],i)=>`<li><span aria-hidden="true">0${i+1}</span><div><h3>${esc(title)}</h3><p>${esc(text)}</p></div></li>`).join("")}</ol></section>
  <section class="case-demo-section" id="demo" aria-labelledby="demo-title"><h2 id="demo-title">${demoLabel}</h2>${recording ? recordedDemo(p) : renderDemo(p.slug,fixtures[p.slug],true)}</section>${recording ? "" : `\n  ${caseDiagram(p)}`}
  <section id="evidence" aria-labelledby="evidence-title"><h2 id="evidence-title">Evidence</h2>${artifact}<ul class="evidence-list">${p.findings.map(text=>`<li>${esc(text)}</li>`).join("")}</ul><div class="source-links">${fixtureLinks}${p.sources.map(([label,file])=>external(sourceURL(p,file),esc(label))).join("")}</div></section>
  <section class="limitations" id="limitations" aria-labelledby="limitations-title"><h2 id="limitations-title">Scope and limitations</h2><p>${esc(p.limitations)}</p></section>
  <p class="case-lesson">${esc(p.lesson)}</p><div class="case-end"><a class="text-link" href="/#projects">← Back to selected work</a>${external(p.repo,"Explore the source")}</div>
 </div></div>`;
 return layout({title:`${p.title} — Aarya Mody`,description:p.summary,path:projectURL(p),body,project:p});
}
export function renderPages() {return new Map([["index.html",homepage()],...caseProjects.map(p=>[`projects/${p.slug}/index.html`,caseStudy(p)])]);}
