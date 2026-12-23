import { skillNotes, activity, stages, disciplines, projects, caseProjects, site } from "./content.mjs";

// Icons follow the same order as the keyboard and screen reader controls.
const symbols = [
  '<path d="M12 2v13m-5-5 5 5 5-5M4 14v6h16v-6"/>',
  '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0"/>',
  '<path d="M3 5h2c6 0 8 14 14 14h2m-4-4 4 4-4 4M3 19h2c2 0 3-1 5-4m4-6c2-3 3-4 5-4h2m-4-4 4 4-4 4"/>',
  '<path d="m12 2 8 3v6q0 6-8 11-8-5-8-11V5zM8 11l3 3 5-5"/>',
  '<path d="M4 20v-6m5 6V5m5 15V9m5 11V2"/>',
  '<path d="M3 3v17h18M6 14l5-6 4 3 6-7"/>'
];
const symbol = body => `<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
const readings=["ord_102 · $85","3 source rows","3 pairs","ord_902 ≠ ord_102","$285 = $285","1 mismatch"];
// Reduced motion and WebGL failure still have a distinct diagram for each stage.
function diagram(){
  const shape = (n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join("");
  const rows = (mismatch)=>shape(3,i=>`<g transform="translate(0 ${(i-1)*53})" stroke="${i===1&&mismatch?'var(--warn)':'currentColor'}">
    <rect x="-104" y="-14" width="55" height="28" rx="4"/><rect x="49" y="-14" width="55" height="28" rx="4"/>
    <path d="M-49 0H49" ${i===1&&mismatch?'stroke-dasharray="4 5"':''}/>
    <path d="M-93 0h31M60 0h${mismatch&&i===1?19:31}"/></g>`);
  const figures=[
    shape(3,i=>`<ellipse cx="0" cy="${(i-1)*49}" rx="87" ry="26"/><ellipse cx="0" cy="${(i-1)*49}" rx="68" ry="16" stroke-dasharray="2 3"/>`),
    rows(false),rows(true),
    shape(2,i=>`<g transform="translate(${i?61:-61} 0)"><circle r="46"/><text y="6">$285</text></g>`),
    [125,85,75].map((amount,i)=>`<rect x="${i*62-83}" y="${63-amount}" width="42" height="${amount}"/><text x="${(i-1)*62}" y="${53-amount}">$${amount}</text>`).join("")
  ];
  return `<svg viewBox="-150 -110 300 220" class="fallback" fill="none" stroke="currentColor" aria-hidden="true">${figures.map((body,i)=>`<g data-formation="${i+1}">${body}</g>`).join("")}</svg>`;
}

export function pipeline(){
  return `<figure class="scope" aria-label="Explore the data pipeline" data-index="0">
  <div class="universe">
    <picture><source media="(max-width: 760px)" srcset="/assets/images/cosmos-small.webp"><img class="still" data-render="dark" alt="" width="1430" height="1040" src="/assets/images/cosmos.webp" data-day="/assets/images/cosmos-light.webp" data-day-small="/assets/images/cosmos-light-small.webp" fetchpriority="high"></picture>
    <canvas aria-hidden="true" data-module="/assets/js/cosmos.mjs"></canvas>
    <svg class="orbit" viewBox="-220 -160 440 320" fill="none" aria-hidden="true">
      <g stroke="currentColor" stroke-width=".35" transform="rotate(-27)">
        <ellipse rx="203" ry="85" opacity=".6"/>
        <ellipse rx="212" ry="92" stroke-dasharray=".5 3.5"/>
        <ellipse rx="179" ry="142" opacity=".45" stroke-dasharray="1 4"/>
        <circle cx="203" r="2" fill="currentColor"/>
      </g>
      <path d="M-141 -96h7m-3.5 -3.5v7M150 86h8m-4 -4v8M-175 -49h6m-3 -3v6M112 115h6m-3 -3v6" stroke="currentColor" stroke-width=".65"/>
    </svg>
    ${diagram()}
    <div class="reading" aria-hidden="true">${readings.map((r,i)=>`<span ${i?'hidden':''}>${r}</span>`).join("")}</div>
    <button class="reset" hidden aria-label="Reset sculpture and return to ingestion" title="Reset sculpture">${symbol('<path d="M3 4v6h6M3 10a9 9 0 1 1 2 8"/>')}</button>
    <span class="drag" hidden>${symbol('<path d="M2 12h20m-4-4 4 4-4 4M6 8l-4 4 4 4"/>')} Drag to rotate</span>
  </div>
  <figcaption class="stage-panel">
    <div class="track" role="group" aria-label="Processing stages">
    ${stages.map(([name],i)=>`<button class="node" aria-label="${name}" aria-pressed="${!i}" aria-controls="stage-${i}" disabled>${symbol(symbols[i])}<span>${name}</span></button>`).join('<i aria-hidden="true"></i>')}
    </div>
    <div class="stage-copy" aria-live="polite" aria-atomic="true">
    ${stages.map(([name,desc],i)=>`<div id="stage-${i}" ${i?"hidden":""}><b><small>0${i+1} / 06</small> <span>${name}</span></b><span>${desc}</span></div>`).join("")}
    </div>
    <a class="trace-link" href="#compare-orders">Synthetic order <span>·</span> Prooflane ↗</a>
    <div class="step-controls" hidden>
      <button aria-label="Previous stage">${symbol('<path d="M21 12H3m7 7-7-7 7-7"/>')}</button><button aria-label="Next stage">${symbol('<path d="M3 12h18m-7-7 7 7-7 7"/>')}</button>
    </div>
    <noscript><details><summary>All stages</summary>${stages.slice(1).map(([name,desc])=>`<p>${name} · ${desc}</p>`).join('')}</details></noscript>
  </figcaption></figure>`;
}

const arrow=`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14" stroke="currentColor" fill="none" stroke-width="2"/></svg>`;
const links=slug=>`<a href="/projects/${slug}/">${caseProjects.find(p=>p.slug===slug).title} ${arrow}</a>`;
export function skills(){
  return `<section id="skills" class="wrap ruled">
  <div class="section-title"><h2>Skills</h2><a class="textlink" href="#github">Repositories ↓</a></div>
  <div class="network" hidden>
    <div class="clusters" role="group" aria-label="Skill categories">
    ${disciplines.map(([name],i)=>`<button aria-pressed="${i===0}"><small>0${i+1}</small>${name}</button>`).join("")}
    </div>
    <svg class="branches" viewBox="0 0 120 400" preserveAspectRatio="none" aria-hidden="true">
     ${disciplines.map((_,i)=>`<path d="M0 ${25+i*50}C60 ${25+i*50} 60 200 120 200"/>`).join("")}
    </svg>
    <div class="skill-detail" aria-live="polite">
      ${disciplines.map(([name,tools,slug],i)=>`<div ${i?"hidden":""}>
        <span class="index">${name}</span>
        <div class="technologies" role="group" aria-label="Select a technology">
          ${tools.split(" · ").map((t,j)=>`<button aria-pressed="${j===0}" data-note="${skillNotes[i][j+2]}">${t}</button>`).join("")}
        </div>
        <p class="relationship">${skillNotes[i][2]}</p>
        <p>${skillNotes[i][0]}</p>
        <div class="skill-example"><small>Related project</small>${links(slug)}</div>
        ${skillNotes[i][1] ? `<a class="job-link" href="#role-${skillNotes[i][1]}">View related experience ↑</a>`:""}
      </div>`).join("")}
    </div>
  </div>
  <details class="example" open><summary>Skills and project examples</summary>
    ${disciplines.map(([name,tools,slug],i)=>`<p><strong>${name}</strong> · ${tools} · ${links(slug)}</p><p>${skillNotes[i][0]}</p>`).join("")}
  </details></section>`;
}

export function repositories(){
  const months=activity.map((count,i)=>{
    const date=new Date(Date.UTC(2025,i+5,1)).toLocaleDateString("en-US",{month:"short",year:"numeric",timeZone:"UTC"});
    return `${date} · ${count} commit${count===1?"":"s"}`;
  });
  const last=months.length-1;
  return `<section id="github" class="wrap ruled"><div class="section-title"><h2>GitHub</h2><a class="textlink" href="${site.github}">@AaryaMody1301 ${arrow}</a></div>
  <div class="repo-grid"><div><h3>Portfolio commits</h3>
  <div class="history" style="--months:${months.length}">
    ${activity.map((count,i)=>`<span aria-hidden="true" data-month="${months[i]}" style="--height:${100*count/Math.max(...activity)}%"></span>`).join("")}
    <input hidden id="activity-month" type="range" min="0" max="${last}" value="${last}" aria-label="Portfolio commits by month" aria-valuetext="${months[last]}">
  </div>
  <div class="month-controls" hidden>
    <output class="month" for="activity-month">${months[last]}</output>
    <button aria-label="Previous month">${symbol('<path d="M21 12H3m7 7-7-7 7-7"/>')}</button>
    <button aria-label="Next month">${symbol('<path d="M3 12h18m-7-7 7 7-7 7"/>')}</button>
  </div>
  <noscript><details><summary>Monthly commit counts</summary><ul>${months.map(month=>`<li>${month}</li>`).join("")}</ul></details></noscript>
  <p>My non-merge commits to <a href="${site.github}/Personal-Portfolio/commits/183ee02570bbda21e0d9cc0ad963c0939fc2f4b1/">this portfolio</a> through Dec 14, 2026.</p></div>
  <div class="repos"><div class="repo-filters" hidden><input type="search" aria-label="Search repositories" placeholder="Search repositories…"><label><span class="sr">Technology</span> <select><option value="">All technologies</option>${[...new Set(projects.flatMap(p=>p.stack))].sort().map(t=>`<option>${t}</option>`).join("")}</select></label></div><output class="found" hidden></output>
  <div class="results" tabindex="0" role="region" aria-label="Filtered repositories">${projects.map(p=>`<a href="${p.repo}" data-stack="${p.stack.join('|')}"><small>${p.featured?"Featured work · ":""}${p.category}</small><b>${p.title} ${arrow}</b><span>${p.summary}</span><small>${p.stack.join(' · ')}</small></a>`).join("")}</div></div>
  </div></section>`;
}
