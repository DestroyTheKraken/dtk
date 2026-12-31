(() => {
  const root = document.documentElement;
  const KEY = "dtk-lite";

  const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const slow = Boolean(
    connection &&
      (connection.saveData ||
        connection.effectiveType === "2g" ||
        connection.effectiveType === "slow-2g" ||
        connection.effectiveType === "3g")
  );

  const storedLite = (() => {
    try {
      return localStorage.getItem(KEY) === "1";
    } catch (e) {
      return false;
    }
  })();

  const setLite = (on) => {
    root.classList.toggle("dtk-lite", on);
    root.classList.toggle("dtk-no-art", on || slow);
    const btn = document.querySelector(".lite-toggle");
    if (btn) {
      btn.setAttribute("aria-pressed", String(on));
      btn.textContent = on ? "Lite mode on" : "Lite mode";
    }
    try {
      localStorage.setItem(KEY, on ? "1" : "0");
    } catch (e) {}
  };

  const hydrateArt = () => {
    if (root.classList.contains("dtk-no-art") || root.classList.contains("dtk-lite")) return;
    document.querySelectorAll(".edge-art source[data-srcset]").forEach((source) => {
      source.srcset = source.getAttribute("data-srcset");
    });
    document.querySelectorAll(".edge-art img[data-src]").forEach((img) => {
      img.src = img.getAttribute("data-src");
    });
  };

  if (storedLite || slow) {
    root.classList.add("dtk-no-art");
    if (storedLite) root.classList.add("dtk-lite");
  }

  const start = () => {
    setLite(storedLite);
    if (!storedLite && !slow) hydrateArt();
    const btn = document.querySelector(".lite-toggle");
    if (btn) {
      btn.hidden = false;
      btn.addEventListener("click", () => {
        const next = !root.classList.contains("dtk-lite");
        setLite(next);
        if (!next && !slow) hydrateArt();
      });
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
