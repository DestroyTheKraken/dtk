(() => {
  const PRICING_DATA = {
    discount: {
      rate: 0.10
    }
  };

  const money = (n) => {
    n = Math.round(n * 100) / 100;
    return "$" + (Number.isInteger(n) ? n.toLocaleString("en-US") : n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
  };

  const root = document.getElementById("pricing");
  if (!root) return;

  const rate = PRICING_DATA.discount.rate;

  const setDiscount = (on) => {
    root.querySelectorAll(".discount__choice").forEach((btn) => {
      btn.setAttribute("aria-pressed", String((btn.dataset.discount === "on") === on));
    });
    const status = root.querySelector(".discount__status");
    if (status) {
      status.innerHTML = on
        ? "Showing <strong>senior / veteran prices</strong>. The crossed-out price is the regular price."
        : "Showing <strong>regular prices</strong>.";
    }
    root.querySelectorAll("[data-discount='true']").forEach((el) => {
      const badge = el.querySelector(".badge");
      if (badge) badge.hidden = !on;
      el.querySelectorAll(".rate").forEach((row) => {
        const amount = Number(row.dataset.amount);
        const strong = row.querySelector("strong");
        if (!strong) return;
        strong.innerHTML = (on ? '<span class="was">' + money(amount) + "</span>" : "") + money(on ? amount * (1 - rate) : amount);
      });
    });
  };

  root.querySelectorAll(".discount__choice").forEach((btn) => {
    btn.addEventListener("click", () => setDiscount(btn.dataset.discount === "on"));
  });

  const params = new URLSearchParams(location.search);
  if (params.get("discount") === "on") setDiscount(true);
})();
