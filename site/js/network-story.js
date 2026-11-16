(() => {
  const steps = [...document.querySelectorAll(".net-step[data-step]")];
  const nodes = [...document.querySelectorAll(".net-node[data-step], .wire[data-step]")];
  if (!steps.length) return;

  const setActive = (n) => {
    steps.forEach((el) => {
      const s = Number(el.dataset.step);
      el.classList.toggle("is-active", s === n);
    });
    nodes.forEach((el) => {
      const s = Number(el.dataset.step);
      el.classList.toggle("is-active", s === n);
      el.classList.toggle("is-done", s < n);
    });
  };

  if (!("IntersectionObserver" in window)) {
    setActive(1);
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(Number(visible.target.dataset.step));
    },
    { rootMargin: "-35% 0px -40% 0px", threshold: [0.2, 0.5, 0.8] },
  );

  steps.forEach((s) => io.observe(s));
  setActive(1);
})();
