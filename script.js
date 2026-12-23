const calm = matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window);
function fadeIn(el, delay = 0) {
  el.style.opacity = "";
  if (!calm && el.animate) el.animate(
    [{opacity: 0, transform: "translateY(24px)"}, {opacity: 1, transform: "none"}],
    {duration: 600, delay: delay, easing: "ease-out", fill: "backwards"});
}
let observer;
if (!calm) {
  observer = new IntersectionObserver(entries => {
    entries.filter(e => e.isIntersecting).forEach((e, i) => {
      observer.unobserve(e.target);
      fadeIn(e.target, i * 90);
    });
  }, {threshold: 0.1});
  document.querySelectorAll("h2, .about, section ul, .filters, .card, .mail, footer").forEach(el => {
    el.style.opacity = "0";
    observer.observe(el);
  });
}
const buttons = document.querySelectorAll("[data-f]");
buttons.forEach(button => button.addEventListener("click", () => {
  const want = button.dataset.f;
  buttons.forEach(b => b.setAttribute("aria-pressed", b === button));
  let shown = 0;
  document.querySelectorAll(".card").forEach(card => {
    card.hidden = want !== "all" && card.dataset.type !== want;
    if (!card.hidden) {
      if (observer) observer.unobserve(card);
      fadeIn(card, shown++ * 90);
    }
  });
}));
