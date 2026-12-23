import { createElement, Copy } from "lucide";
import { canonicalLegacyURL } from "./routes.mjs";
import { initializeDemo } from "./demos.mjs";
import { initializeMotion } from "./motion.mjs";
document
  .querySelector('[data-icon="copy"]')
  .replaceChildren(
    createElement(Copy, { "aria-hidden": "true", width: 16, height: 16 }),
  );
document.querySelector("[data-copy-email]").hidden = false;
const destinations = JSON.parse(
  document.getElementById("legacy-destinations").textContent,
);
const archive = document.getElementById("archive");
function route(initial = false) {
  const url = canonicalLegacyURL(location.href, destinations);
  if (url.pathname !== location.pathname) {
    location.replace(url.href);
    return;
  }
  const changed = url.href !== location.href;
  if (changed) history.replaceState(history.state, "", url);
  let id;
  try {
    id = decodeURIComponent(url.hash.slice(1));
  } catch {
    return;
  }
  const target = document.getElementById(id);
  const inArchive = target && (target === archive || archive?.contains(target));
  if (initial && archive && !inArchive) archive.open = false;
  if (target) {
    let ancestor = target;
    while (ancestor) {
      if (ancestor.tagName === "DETAILS") ancestor.open = true;
      ancestor = ancestor.parentElement;
    }
    if (initial || changed)
      requestAnimationFrame(() =>
        target.scrollIntoView({ block: "start", behavior: "instant" }),
      );
  }
}
route(true);
window.addEventListener("hashchange", () => route());
window.addEventListener("popstate", () => route());
window.addEventListener("pageshow", () => route());
let copyInvoker;
const feedback = document.getElementById("copy-feedback"),
  fallback = document.getElementById("copy-fallback");
document
  .querySelector("[data-copy-email]")
  .addEventListener("click", async (event) => {
    copyInvoker = event.currentTarget;
    const input = fallback.querySelector("input");
    fallback.hidden = true;
    feedback.hidden = false;
    try {
      await navigator.clipboard.writeText(input.value);
      document.getElementById("copy-status").textContent =
        "Email address copied.";
    } catch {
      document.getElementById("copy-status").textContent =
        "Select and copy the email address below.";
      fallback.hidden = false;
      input.focus();
      input.select();
    }
  });
document.getElementById("copy-dismiss").addEventListener("click", () => {
  feedback.hidden = true;
  copyInvoker?.focus();
});

const demos = document.querySelectorAll("[data-demo]");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries)
        if (entry.isIntersecting) {
          initializeDemo(entry.target);
          observer.unobserve(entry.target);
        }
    },
    { rootMargin: "250px" },
  );
  for (const demo of demos) {
    // A direct link can receive keyboard input before the first intersection callback.
    if (demo.closest("#demo") || location.hash === "#"+demo.id) initializeDemo(demo);
    else observer.observe(demo);
  }
} else for (const demo of demos) initializeDemo(demo);

for(const preview of document.querySelectorAll(".try")){
  preview.addEventListener("toggle",()=>{
    if(!preview.open)return;
    initializeDemo(preview.querySelector("[data-demo]"));
    requestAnimationFrame(()=>preview.scrollIntoView({block:"start",behavior:"instant"}));
  });
}
const mode = document.querySelector(".theme");
function syncTheme() {
  const dark = document.documentElement.dataset.mode === "dark";
  document.querySelector('meta[name="theme-color"]').content = dark
    ? "#05070d"
    : "#fbfcfe";
  mode.setAttribute(
    "aria-label",
    "Switch to " + (dark ? "light" : "dark") + " appearance",
  );
}
if (mode) {
  mode.hidden = false;
  syncTheme();
  mode.addEventListener("click", () => {
    const root = document.documentElement;
    root.dataset.mode = root.dataset.mode === "dark" ? "light" : "dark";
    try {
      localStorage.setItem("am-appearance", root.dataset.mode);
    } catch {}
    syncTheme();
  });
}
function pressed(group, target) {
  group
    .querySelectorAll("button")
    .forEach((b) => b.setAttribute("aria-pressed", String(b === target)));
}
const graph = document.querySelector(".trace");
if (graph) {
  const compare = graph.querySelector(".compare");
  compare.querySelectorAll("button").forEach(button=>button.disabled=false);
  compare.querySelector("output").hidden=false;
  const review = graph.querySelector(".review button");
  review.hidden=false;
  review.addEventListener("click",()=>{
    review.nextElementSibling.textContent="Simulated request recorded. Checkout stays on hold until a corrected file passes review.";
  });
  function inspect(order){
    pressed(compare,order);
    compare.querySelector("output").textContent=order.dataset.result;
    compare.dataset.match=order.dataset.match;
  }
  inspect(compare.querySelector('[aria-pressed="true"]'));
  compare.addEventListener('click',event=>{
    const order=event.target.closest("button");
    if(order)inspect(order);
  });
  const controls = graph.querySelector(".toggle");
  controls.hidden = false;
  controls.addEventListener("click", (event) => {
    const b = event.target.closest("button");
    if (!b) return;
    pressed(controls, b);
    graph.dataset.check = b.dataset.tab;
    compare.hidden = b.dataset.tab==="total";
  });
}
const navLinks = [...document.querySelectorAll(".desktop-nav a")];
if (document.body.classList.contains("case-page")) navLinks.find(link=>link.hash==="#projects").setAttribute("aria-current","location");
let scrollQueued = false;
function updateReading() {
  document.documentElement.classList.toggle("scrolled",scrollY>18);
  const links=document.querySelectorAll(".career a");
  let active=links[0];
  for(const link of links)
    if(document.querySelector(link.hash).getBoundingClientRect().top<innerHeight*.48)active=link;
  for(const link of links){
    if(link===active)link.setAttribute("aria-current","step");
    else link.removeAttribute("aria-current");
  }
  scrollQueued = false;
  if (!document.body.classList.contains("case-page")) {
    let current = "hero";
    for (const id of ["hero", "projects", "experience", "skills", "about", "github", "contact"])
      if (
        document.getElementById(id)?.getBoundingClientRect().top <
        innerHeight * 0.45
      )
        current = id;
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2) current = "contact";
    for (const link of navLinks) {
      if (link.hash === `#${current}` || (current === "github" && link.hash === "#projects"))
        link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
  }
}
function queueReading() {
  if (!scrollQueued) {
    scrollQueued = true;
    requestAnimationFrame(updateReading);
  }
}
addEventListener("scroll", queueReading, { passive: true });
addEventListener("resize", queueReading);
addEventListener("pageshow", queueReading);
updateReading();
initializeMotion();
import { initializeControls } from "./controls.mjs";
initializeControls();

// Pause the closing stream while it's outside the viewport.
if ("IntersectionObserver" in window) {
  new IntersectionObserver(([entry])=>{
    entry.target.classList.toggle("in-view",entry.isIntersecting);
  }).observe(document.querySelector("footer"));
}
