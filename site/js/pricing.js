(() => {
  const PRICING_DATA = {
    title: "Pricing",
    taxNote: "Prices plus WA sales tax.",
    discount: {
      label: "Senior / veteran discount",
      sub: "10% off Standard Optimization and quoted jobs.",
      rate: 0.10,
      regularLabel: "Regular prices",
      discountLabel: "Senior / veteran prices"
    },
    categories: [
      {
        id: "it",
        label: "Computer & IT Help",
        layout: "list",
        items: [
          { name: "First phone consult", price: "Free" },
          { name: "On-site diagnostic", amount: 25, desc: "Credited toward approved work" },
          {
            name: "Standard Optimization",
            desc: "Up to 90 min",
            discount: true,
            rates: [
              { label: "Remote", amount: 59 },
              { label: "On-site", amount: 79 },
              { label: "Long trip", amount: 99 }
            ]
          },
          { name: "Follow-up consult", amount: 25, desc: "20 min" },
          { name: "Remote help or training", amount: 49, unit: "/hour" },
          { name: "3-hour prepaid block", amount: 135, desc: "Use within 6 months" },
          { name: "Care plan", amount: 29, unit: "/month", desc: "30 min/month" }
        ]
      },
      {
        id: "web",
        label: "Websites",
        layout: "cards",
        items: [
          { name: "Basic", amount: 500, desc: "3 pages" },
          { name: "Business", amount: 900, desc: "5 pages plus ordering or booking" },
          { name: "You Own Everything", amount: 1500 }
        ]
      }
    ],
    notes: [
      "Clients pay hosting and domain providers directly.",
      "10% senior/veteran discount on Standard Optimization and quoted jobs."
    ],
    call: { text: "Call or text (509) 557-7298", href: "tel:+15095577298" }
  };

  function money(n) {
    n = Math.round(n * 100) / 100;
    return "$" + (Number.isInteger(n) ? n.toLocaleString("en-US") : n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
  }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  }

  function priceHTML(item) {
    if (item.price) return '<div class="pricing__price pricing__price--free">' + esc(item.price) + "</div>";
    const unit = item.unit ? esc(item.unit) : "";
    return '<div class="pricing__price" data-amount="' + item.amount + '" data-unit="' + unit + '">' + money(item.amount) + unit + "</div>";
  }

  function renderPricing(root, data) {
    const uid = "pricing";
    let html = '<div class="pricing__head"><h2 id="pricing-h">' + esc(data.title) + "</h2>" + (data.taxNote ? '<p class="pricing__tax">' + esc(data.taxNote) + "</p>" : "") + "</div>";

    if (data.categories.length > 1) {
      html += '<nav class="pricing__jump" aria-label="Pricing sections"><span class="pricing__jump-label">On this page:</span>';
      data.categories.forEach((c) => {
        html += '<a href="#' + uid + "-" + esc(c.id) + '">' + esc(c.label) + "</a>";
      });
      html += "</nav>";
    }

    if (data.discount) {
      const d = data.discount;
      html += '<div class="discount"><p class="discount__title">' + esc(d.label) + '</p><p class="discount__sub">' + esc(d.sub) + "</p>" +
        '<div class="discount__choices" role="group" aria-label="' + esc(d.label) + '">' +
        '<button type="button" class="discount__choice" data-discount="off" aria-pressed="true">' + esc(d.regularLabel || "Regular prices") + "</button>" +
        '<button type="button" class="discount__choice" data-discount="on" aria-pressed="false">' + esc(d.discountLabel || "Discounted prices") + "</button>" +
        "</div>" +
        '<p class="discount__status" aria-live="polite">Showing <strong>regular prices</strong>.</p></div>';
    }

    data.categories.forEach((c) => {
      html += '<div class="pricing__group" id="' + uid + "-" + esc(c.id) + '">';
      html += '<h3 class="pricing__group-title">' + esc(c.label) + "</h3>";
      if (c.layout === "cards") {
        html += '<div class="plans">';
        c.items.forEach((it) => {
          html += '<div class="plan" data-discount="' + !!it.discount + '"><h4>' + esc(it.name) + (it.discount ? '<span class="badge" hidden>10% off</span>' : "") + "</h4>" + priceHTML(it) + (it.desc ? "<p>" + esc(it.desc) + "</p>" : "") + "</div>";
        });
        html += "</div>";
      } else {
        html += '<ul class="pricing__list">';
        c.items.forEach((it) => {
          html += '<li class="pricing__item' + (it.rates ? " pricing__item--rates" : "") + '" data-discount="' + !!it.discount + '">';
          html += "<div><div class=\"pricing__name\">" + esc(it.name) + (it.discount ? '<span class="badge" hidden>10% off</span>' : "") + "</div>" + (it.desc ? '<div class="pricing__desc">' + esc(it.desc) + "</div>" : "") + "</div>";
          if (it.rates) {
            html += '<div class="rates">' + it.rates.map((r) => '<div class="rate" data-amount="' + r.amount + '"><span>' + esc(r.label) + "</span><strong>" + money(r.amount) + "</strong></div>").join("") + "</div>";
          } else {
            html += priceHTML(it);
          }
          html += "</li>";
        });
        html += "</ul>";
      }
      html += "</div>";
    });

    if (data.notes && data.notes.length) html += '<div class="pricing__notes">' + data.notes.map((n) => "<p>" + esc(n) + "</p>").join("") + "</div>";
    if (data.call) html += '<div class="pricing__call"><a href="' + esc(data.call.href) + '">' + esc(data.call.text) + "</a></div>";
    root.innerHTML = html;

    const rate = data.discount ? data.discount.rate : 0;
    function setDiscount(on) {
      root.querySelectorAll(".discount__choice").forEach((b) => b.setAttribute("aria-pressed", String((b.dataset.discount === "on") === on)));
      const status = root.querySelector(".discount__status");
      if (status) {
        status.innerHTML = on
          ? "Showing <strong>senior / veteran prices</strong>. The crossed-out price is the regular price."
          : "Showing <strong>regular prices</strong>.";
      }
      root.querySelectorAll("[data-discount='true']").forEach((el) => {
        const badge = el.querySelector(".badge");
        if (badge) badge.hidden = !on;
        el.querySelectorAll(".rate").forEach((r) => {
          const a = Number(r.dataset.amount);
          r.querySelector("strong").innerHTML = (on ? '<span class="was">' + money(a) + "</span>" : "") + money(on ? a * (1 - rate) : a);
        });
        const p = el.querySelector(".pricing__price[data-amount]");
        if (p) {
          const a = Number(p.dataset.amount);
          const unit = p.dataset.unit || "";
          p.innerHTML = (on ? '<span class="was">' + money(a) + unit + "</span>" : "") + money(on ? a * (1 - rate) : a) + unit;
        }
      });
    }

    root.querySelectorAll(".discount__choice").forEach((b) => b.addEventListener("click", () => setDiscount(b.dataset.discount === "on")));
    if (new URLSearchParams(location.search).get("discount") === "on") setDiscount(true);
  }

  const start = () => {
    const root = document.getElementById("pricing");
    if (root) renderPricing(root, PRICING_DATA);
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
