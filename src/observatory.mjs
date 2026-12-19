import { skillNotes, activity, stages, disciplines, projects, caseProjects, site } from "./content.mjs";

const phases = [2.99,3.97,5.43,6.29,7.4,8.39];
function waypoint(angle,index){
  const u=1.74*Math.cos(angle),v=.78*Math.sin(angle);
  const x=u*Math.cos(.44)+v*Math.sin(.44), y=v*Math.cos(.44)-u*Math.sin(.44);
  return `<button type="button" class="node" style="left:${50+x/4.4*100}%;top:${50+y/3.2*100}%" data-x="${x}" data-y="${y}" aria-label="${stages[index][0]}" aria-pressed="${index===0}" aria-controls="stage-${index}" disabled><span aria-hidden="true">0${index+1}</span></button>`;
}
export function pipeline(){
  return `<figure class="scope" aria-label="Explore the data pipeline">
  <div class="universe">
    <picture><source media="(max-width: 760px)" srcset="/assets/images/cosmos-small.webp"><img class="still" alt="" width="1430" height="1040" src="/assets/images/cosmos.webp" fetchpriority="high"></picture>
    <canvas aria-hidden="true" data-module="/assets/js/cosmos.mjs"></canvas>
    <svg class="orbit" viewBox="-220 -160 440 320" fill="none" aria-hidden="true">
      <g stroke="currentColor" stroke-width=".32" transform="rotate(-25.21)">
        <ellipse rx="187" ry="88" opacity=".65" stroke-dasharray="1 2"/>
        <ellipse rx="174" ry="78" opacity=".8"/>
        <ellipse rx="205" ry="93" opacity=".35"/>
        <ellipse rx="164" ry="69" opacity=".44"/>
      </g>
      <circle r="119" stroke="currentColor" stroke-dasharray=".35 4" opacity=".62"/>
      <path d="M-116 -92h8m-4 -4v8M150 86h8m-4 -4v8M-150 -45h5m-2.5 -2.5v5M108 116h5m-2.5 -2.5v5" stroke="currentColor" stroke-width=".65"/>
    </svg>
    ${phases.map(waypoint).join("")}
  </div>
  <figcaption class="stage-panel">
    <div class="step-controls" hidden>
      <button aria-label="Previous stage">←</button><button aria-label="Next stage">→</button>
    </div>
    <div class="stage-copy" aria-live="polite" aria-atomic="true">
    ${stages.map(([name,desc],i)=>`<div id="stage-${i}" ${i?"hidden":""}><b><small>0${i+1} / 06</small> ${name}</b><span>${desc}</span></div>`).join("")}
    </div>
    <noscript><details><summary>All stages</summary>${stages.slice(1).map(([name,desc])=>`<p>${name} · ${desc}</p>`).join('')}</details></noscript>
  </figcaption></figure>`;
}

const arrow=`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14" stroke="currentColor" fill="none" stroke-width="2"/></svg>`;
const links=slug=>`<a href="/projects/${slug}/">${caseProjects.find(p=>p.slug===slug).title} ${arrow}</a>`;
export function skills(){
  const coords=disciplines.map((_,i)=>{
    const angle=2*Math.PI*i/7-Math.PI/2;
    return [50+Math.cos(angle)*35,50+Math.sin(angle)*37];
  });
  return `<section id="skills" class="wrap ruled">
  <div class="section-title"><h2>Skills</h2><a class="textlink" href="#github">Repositories ↓</a></div>
  <div class="network" hidden>
    <div class="constellation">
      <svg viewBox="0 0 100 100" aria-hidden="true" fill="none" stroke-width=".2">
        <circle cx="50" cy="50" r="36"/><circle cx="50" cy="50" r="45" stroke-dasharray=".45 1.8"/>
        <circle cx="50" cy="50" r="16"/>
        ${coords.map(([x,y])=>`<path d="M50 50Q${x} 50 ${x} ${y}"/>`).join("")}
      </svg>
      <div class="core">AM</div>
      ${disciplines.map(([name,,slug],i)=>`<button style="left:${coords[i][0]}%;top:${coords[i][1]}%" data-target="${slug}" aria-pressed="${i===0}">${name}</button>`).join("")}
    </div>
    <div class="skill-detail" aria-live="polite">
      ${disciplines.map(([name,tools,slug],i)=>`<div ${i?"hidden":""}>
        <span class="index">0${i+1} / 07</span><h3>${name}</h3>
        <p>${skillNotes[i][0]}</p><p class="stack">${tools}</p>
        <div class="skill-example"><small>Related project</small>${links(slug)}</div>
${skillNotes[i][1] ? `<a class="job-link" href="#role-${skillNotes[i][1]}">View related experience ↓</a>`:""}
      </div>`).join("")}
    </div>
  </div>
  <details class="example" open><summary>Skills and project examples</summary>
    ${disciplines.map(([name,tools,slug])=>`<p><strong>${name}</strong> · ${tools} · ${links(slug)}</p>`).join("")}
  </details></section>`;
}

export function repositories(){
  return `<section id="github" class="wrap ruled"><div class="section-title"><h2>GitHub</h2><a class="textlink" href="${site.github}">@AaryaMody1301 ${arrow}</a></div>
  <div class="repo-grid"><div><h3>Portfolio commits</h3>
  <div class="history">${activity.map((count,i)=>{
    const date=new Date(Date.UTC(2025,i+5,1)).toLocaleDateString("en-US",{month:"short",year:"numeric",timeZone:"UTC"});
    return `<button style="--height:${100*count/Math.max(...activity)}%" aria-label="${date} · ${count} commit${count===1?"":"s"}"></button>`;
  }).join("")}</div>
  <output class="month">Jun 2025 – Dec 2026</output>
  <p>My non-merge commits to <a href="${site.github}/Personal-Portfolio/commits/183ee02570bbda21e0d9cc0ad963c0939fc2f4b1/">this portfolio</a> through Dec 14, 2026.</p></div>
  <div class="repos"><div class="repo-filters" hidden><input type="search" aria-label="Search repositories" placeholder="Search repositories…"><label><span class="sr">Technology</span> <select><option value="">All technologies</option>${[...new Set(projects.flatMap(p=>p.stack))].sort().map(t=>`<option>${t}</option>`).join("")}</select></label></div><output class="found" hidden></output>
  <div class="results">${projects.map(p=>`<a href="${p.repo}" data-stack="${p.stack.join('|')}"><small>${p.category}</small><b>${p.title} ${arrow}</b><span>${p.summary}</span><small>${p.stack.join(' · ')}</small></a>`).join("")}</div></div>
  </div></section>`;
}
