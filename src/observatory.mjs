import { activity, stages, disciplines, projects, caseProjects, site } from "./content.mjs";

const repeat = (n, fn) => Array.from({length:n}, (_,i)=>fn(i)).join("");
const signal = (x,y,length) => `<path d="M${x} ${y}v${length}" />`;

export function pipeline(){
  return `<figure class="scope" aria-label="Illustrative data pipeline">
  <div class="model">
  <svg class="orbit" viewBox="0 0 720 620" aria-hidden="true" fill="none" stroke="currentColor">
    <g transform="translate(320 312) rotate(-24)">
    ${[365,400,434].map((r,i)=>`<ellipse rx="${r}" ry="${r*.58}" opacity="${i===1?.46:.22}" stroke-dasharray="${i===1?'2 6':'none'}"/>`).join("")}
    <circle cx="365" r="3" fill="currentColor"/><circle cx="-400" r="3" fill="currentColor"/></g>
    ${repeat(8,i=>`<path d="M${[70,232,536,610,220,20,555,98][i]} ${[90,24,72,355,580,363,534,520][i]}h10m-5 -5v10"/>`)}
  </svg>
  ${repeat(4,i=>`<img class="plane" fetchpriority="${i===0?'high':'auto'}" srcset="/assets/images/plane-${i}-small.webp 480w, /assets/images/plane-${i}.webp 810w" sizes="(max-width:600px) 44vw, 65vw" style="--level:${i}" src="/assets/images/plane-${i}.webp" width="810" height="432" alt="">`)}
  <svg class="signals" viewBox="0 0 720 620" fill="none" aria-hidden="true">
    ${repeat(3,i=>`<g transform="translate(320 ${130+i*114})">${repeat(13,k=>signal(k*26-154,Math.round(62-Math.abs(k-6)*9),114))}</g>`)}
  </svg>
  </div>
  <figcaption>
  ${stages.map(([name,desc],i)=>`<button disabled style="--level:${i}" aria-expanded="false" aria-controls="stage-${i}">${name}</button><span id="stage-${i}" hidden>${desc}</span>`).join("")}
  </figcaption></figure>`;
}

export function skills(){
  const link = slug => `<a href="/projects/${slug}/">${caseProjects.find(p=>p.slug===slug).title} ↗︎</a>`;
  return `<section id="skills" class="wrap ruled">
  <div class="section-title"><h2>Skills</h2><a class="textlink" href="#github">Repositories ↓</a></div>
  <p>At work I use Databricks, SQL, PySpark and Power BI. Explore related techniques in my personal projects.</p>
  <div class="network" hidden>
    <div>${disciplines.map(([name,,slug],i)=>`<button data-target="${slug}" aria-pressed="${i===0}">${name}</button>`).join("")}</div>
    <svg viewBox="0 0 400 336" preserveAspectRatio="none" aria-hidden="true">${disciplines.map(([,tools,slug],i)=>{
      const y=24+i*48, end=(caseProjects.findIndex(p=>p.slug===slug)+.5)*336/5;
      return `<path d="M0 ${y} C215 ${y} 185 ${end} 400 ${end}"/>`;
    }).join("")}</svg>
    <div>${caseProjects.map(p=>link(p.slug)).join("")}</div>
    <output></output>
  </div>
  <details class="example" open><summary>Skills and project examples</summary>
    ${disciplines.map(([name,tools,slug])=>`<p><strong>${name}</strong> · ${tools} · ${link(slug)}</p>`).join("")}
  </details></section>`;
}

export function repositories(){
  return `<section id="github" class="wrap ruled"><div class="section-title"><h2>GitHub</h2><a class="textlink" href="${site.github}">@AaryaMody1301 ↗︎</a></div>
  <div class="repo-grid"><div><h3>Portfolio commits</h3>
  <div class="history">${activity.map((count,i)=>{
    const date=new Date(Date.UTC(2025,i+5,1)).toLocaleDateString("en-US",{month:"short",year:"numeric",timeZone:"UTC"});
    return `<button style="--height:${100*count/Math.max(...activity)}%" aria-label="${date} · ${count} commit${count===1?"":"s"}"></button>`;
  }).join("")}</div>
  <output class="month">Jun 2025 – Dec 2026</output>
  <p>My non-merge commits to <a href="${site.github}/Personal-Portfolio/commits/183ee02570bbda21e0d9cc0ad963c0939fc2f4b1/">this portfolio</a> through Dec 14, 2026.</p></div>
  <div class="repos"><label hidden>Technology <select><option value="">All technologies</option>${[...new Set(projects.flatMap(p=>p.stack))].sort().map(t=>`<option>${t}</option>`).join("")}</select></label>
  <div>${projects.map(p=>`<a href="${p.repo}" data-stack="${p.stack.join('|')}">${p.title} ↗︎<small>${p.stack.join(' · ')}</small></a>`).join("")}</div></div>
  </div></section>`;
}
