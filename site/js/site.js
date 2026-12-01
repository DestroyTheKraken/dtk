(() => {
  const year = document.getElementById("y");
  if (year) year.textContent = String(new Date().getFullYear());

  const slideOk = window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches;
  if (slideOk) {
    document.querySelectorAll(".band").forEach((band) => {
      band.addEventListener("pointerenter", () => {
        band.classList.add("is-slide");
      });
      band.addEventListener("pointerleave", () => {
        band.classList.remove("is-slide");
      });
    });
  }

  const form = document.getElementById("contact-form");
  if (!form) return;

  const a = 2 + Math.floor(Math.random() * 8);
  const b = 2 + Math.floor(Math.random() * 8);
  const sum = a + b;
  const question = document.getElementById("math-q");
  const check = document.getElementById("human-check");
  const status = document.getElementById("form-status");
  const submitBtn = form.querySelector("[type=submit]");

  if (question) question.textContent = `${a} + ${b}`;
  if (check) check.required = true;

  const markMath = (ok) => {
    if (!check) return;
    if (ok) {
      check.setCustomValidity("");
      check.removeAttribute("aria-invalid");
      return;
    }
    check.setCustomValidity("That total does not match. Try the addition again.");
    check.setAttribute("aria-invalid", "true");
  };

  if (check) {
    check.addEventListener("input", () => {
      markMath(true);
    });
    check.addEventListener("blur", () => {
      if (check.value.trim() === "") {
        markMath(true);
        return;
      }
      const ok = check.value.trim() === String(sum);
      markMath(ok);
      if (!ok) check.reportValidity();
    });
  }

  const say = (message) => {
    if (status) status.textContent = message;
  };

  form.addEventListener("submit", (event) => {
    const honey = form.querySelector("[name=dtk_hp]");
    if (honey && honey.value.trim() !== "") {
      event.preventDefault();
      say("Thanks. If this note was meant for me, write to destroythekraken@gmail.com.");
      form.reset();
      if (question) question.textContent = `${a} + ${b}`;
      return;
    }

    const answer = check ? check.value.trim() : "";
    if (answer !== String(sum)) {
      event.preventDefault();
      markMath(false);
      if (check) {
        check.reportValidity();
        check.focus();
      }
      say("Check the addition and try again.");
      return;
    }

    markMath(true);
    if (!form.checkValidity()) {
      event.preventDefault();
      form.reportValidity();
      const first = form.querySelector(":invalid");
      if (first) first.focus();
      return;
    }

    event.preventDefault();
    if (submitBtn) submitBtn.disabled = true;

    const about = form.querySelector("input[name=about]:checked");
    const offer = form.querySelector("input[name=offer]:checked");
    const body = [
      `Name: ${form.name.value.trim()}`,
      `Email: ${form.email.value.trim()}`,
      `Offer: ${offer ? offer.value : ""}`,
      `About: ${about ? about.value : ""}`,
      "",
      form.message.value.trim(),
    ].join("\n");

    const url =
      "mailto:destroythekraken@gmail.com" +
      `?subject=${encodeURIComponent(offer && offer.dataset.subject ? offer.dataset.subject : "Note from the website")}` +
      `&body=${encodeURIComponent(body)}`;

    say("Your email app should open with this note. If it does not, write to destroythekraken@gmail.com.");
    window.location.href = url;
    window.setTimeout(() => {
      if (submitBtn) submitBtn.disabled = false;
    }, 1500);
  });
})();
