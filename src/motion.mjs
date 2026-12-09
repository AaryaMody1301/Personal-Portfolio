import { heroStages, heroPositions } from "./hero.mjs";

export function initializeMotion() {
  const preference = document.querySelector(".motion-control select");
  const system = matchMedia("(prefers-reduced-motion: reduce)");
  const story = document.querySelector("[data-hero-story]");
  let choice = "system";
  let stage = 0;

  try {
    const saved = localStorage.getItem("portfolio-motion");
    if (["system", "full", "reduced"].includes(saved)) choice = saved;
  } catch {}

  function reduced() {
    return choice === "reduced" || (choice === "system" && system.matches);
  }

  function configure() {
    document.documentElement.dataset.motion = reduced() ? "reduced" : "full";
    document.documentElement.dataset.motionReady = "true";
    preference.value = choice;
    if (reduced()) {
      for (const animation of document.getAnimations()) animation.cancel();
    }
  }

  function transform(position) {
    return `translate(${position.x}px, ${position.y}px) rotate(${position.rotation}deg) scale(${position.scaleX}, ${position.scaleY})`;
  }

  function setStage(index) {
    const previous = heroPositions(stage);
    const positions = heroPositions(index);
    stage = index;
    story.dataset.stage = String(index);
    story.querySelector(".pipeline-count").textContent = `0${index + 1} / 04`;
    story.querySelector(".pipeline-label").textContent = heroStages[index][1];
    story.querySelector(".pipeline-detail").textContent = heroStages[index][2];
    story.querySelector("#pipeline-description").textContent = `${heroStages[index][0]}. ${heroStages[index][2]} Conceptual synthetic illustration.`;
    for (const button of story.querySelectorAll("[data-hero-stage]")) {
      button.setAttribute("aria-pressed", String(Number(button.dataset.heroStage) === index));
    }
    story.querySelectorAll("[data-record]").forEach((node, i) => {
      for (const animation of node.getAnimations()) animation.cancel();
      node.style.transformOrigin = "0 0";
      node.style.transformBox = "view-box";
      node.style.transform = transform(positions[i]);
      if (!reduced()) {
        node.animate(
          [{ transform: transform(previous[i]) }, { transform: transform(positions[i]) }],
          { duration: 320, easing: "ease-in-out" },
        );
      }
      const rectangle = node.querySelector("rect");
      rectangle.setAttribute("fill", index === 3 ? "#244B3B" : "#F7F5EF");
      rectangle.setAttribute("stroke", index === 1 ? "#244B3B" : "#BFCBBB");
      node.querySelector("text").style.opacity = index === 3 ? "0" : "1";
      node.querySelector(".record-check").style.opacity = index === 1 ? "1" : "0";
    });
    story.querySelector(".pipeline-model-guide").style.opacity = index === 2 ? "1" : "0";
    story.querySelector(".pipeline-axis").style.opacity = index === 3 ? "1" : "0";
  }

  if (story) {
    story.querySelector(".pipeline-stage-buttons").hidden = false;
    story.addEventListener("click", event => {
      const button = event.target.closest("[data-hero-stage]");
      if (button) setStage(Number(button.dataset.heroStage));
    });
  }

  preference.closest("label").hidden = false;
  preference.addEventListener("change", () => {
    choice = preference.value;
    try { localStorage.setItem("portfolio-motion", choice); } catch {}
    configure();
  });
  system.addEventListener("change", () => {
    if (choice === "system") configure();
  });
  configure();

  document.addEventListener("demo:change", event => {
    if (reduced() || document.hidden) return;
    for (const panel of event.target.querySelectorAll(".demo-big-number,.drift-panel,.demo-empty")) {
      panel.animate([{ opacity: 0.65 }, { opacity: 1 }], { duration: 180 });
    }
  });
}
