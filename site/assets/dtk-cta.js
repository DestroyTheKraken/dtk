/* Destroy the Kraken · nav toggle + offer preselect (no dependencies).
   Load with: <script src="assets/dtk-cta.js" defer></script> */
(() => {
  document.documentElement.classList.add("dtk-js");

  // [DTK-NAV] mobile toggle
  const toggle = document.querySelector(".dtk-nav-toggle");
  const nav = toggle && document.getElementById(toggle.getAttribute("aria-controls"));
  if (toggle && nav) {
    const set = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);
    };
    toggle.addEventListener("click", () => set(toggle.getAttribute("aria-expanded") !== "true"));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        set(false);
        toggle.focus();
      }
    });
    window.matchMedia("(min-width: 45.0625rem)").addEventListener("change", (m) => {
      if (m.matches) set(false);
    });
  }

  // [DTK-CONTACT] preselect ?offer=call|diagnostic on the contact form
  const form = document.getElementById("contact-form");
  if (!form) return;
  const pick = (offer) => {
    if (offer !== "call" && offer !== "diagnostic") return false;
    const radio = form.querySelector(`input[name="offer"][data-offer="${offer}"]`);
    if (!radio) return false;
    radio.checked = true;
    const support = form.querySelector("#about-support");
    if (support) support.checked = true;
    return true;
  };
  const params = new URLSearchParams(window.location.search);
  if (params.has("offer")) pick(params.get("offer"));

  // CTA links on the contact page itself: select the offer instead of reloading
  document.querySelectorAll('a[href^="/contact?offer="]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const offer = new URL(link.href, window.location.href).searchParams.get("offer");
      if (pick(offer)) {
        e.preventDefault();
        history.replaceState(null, "", `?offer=${offer}`);
        form.scrollIntoView({ block: "start" });
        const name = form.querySelector("#name");
        if (name) name.focus({ preventScroll: true });
      }
    });
  });
})();
