export function initializeMotion() {
  const preference = document.querySelector(".motion-control select");
  const system = matchMedia("(prefers-reduced-motion: reduce)");
  let choice = "system";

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
      panel.animate([{ translate: "0 3px" }, { translate: "0" }], { duration: 180, easing: "ease-out" });
    }
  });
}
