const buttons = document.querySelectorAll("[data-f]");
buttons.forEach(button => button.addEventListener("click", () => {
  const want = button.dataset.f;
  buttons.forEach(b => b.setAttribute("aria-pressed", b === button));
  document.querySelectorAll(".card").forEach(card => {
    card.hidden = want !== "all" && card.dataset.type !== want;
  });
}));
