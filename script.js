// The links use native fragment navigation. This only highlights the destination.
(() => {
  const page = document.getElementById("mm-editorial");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  page.querySelectorAll('a[href^="#"]').forEach((link) => {
    const section = document.getElementById(link.hash.slice(1));
    if (!section) return;

    link.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      page.querySelector(".jump")?.classList.remove("jump");
      if (section.id !== "mm-top" && !reduceMotion.matches) {
        section.classList.add("jump");
      }
    });
  });

  page.addEventListener("animationend", (event) => {
    if (event.animationName === "mm-section-ink") {
      event.target.closest(".jump")?.classList.remove("jump");
    }
  });
})();
