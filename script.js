document.addEventListener("DOMContentLoaded", () => {
  const cards = Array.from(document.querySelectorAll(".card"));
  const radios = Array.from(document.querySelectorAll('input[name="units"]'));
  const totalEl = document.getElementById("total");

  // price map matches screenshot
  const prices = { 1: 10.0, 2: 18.0, 3: 24.0 };

  // initialize from selected card (card with .selected)
  const initial = document.querySelector(".card.selected")?.dataset.id || "2";
  setSelected(initial, false);

  // click card to select (but ignore clicks inside selects)
  cards.forEach((card) => {
    card.addEventListener("click", (e) => {
      const tag = e.target.tagName.toLowerCase();
      if (tag === "select" || tag === "option") return;
      const id = card.dataset.id;
      setSelected(id, true);
    });
  });

  // radio change
  radios.forEach((r) => {
    r.addEventListener("change", (e) => {
      if (e.target.checked) setSelected(e.target.value, true);
    });
  });

  // core selection handler
  function setSelected(id, focus = false) {
    cards.forEach((c) => {
      const is = c.dataset.id === id;
      c.classList.toggle("selected", is);
      c.setAttribute("aria-expanded", is ? "true" : "false");
      const radio = c.querySelector('input[type="radio"]');
      if (radio) radio.checked = is;
    });
    // update total displayed
    const p = prices[id] ?? prices["2"];
    totalEl.textContent = `$${p.toFixed(2)} USD`;

    if (focus) {
      const r = document.querySelector(`input[name="units"][value="${id}"]`);
      if (r) r.focus({ preventScroll: true });
    }
  }
});
