// menu.js
document.addEventListener("DOMContentLoaded", () => {
  const filters = document.querySelectorAll(".filters button");
  const cards = document.querySelectorAll(".menu-card");

  filters.forEach(btn => {
    btn.addEventListener("click", () => {
      filters.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.getAttribute("data-filter");
      cards.forEach(card => {
        const category = card.getAttribute("data-category");
        if (filter === "all" || category === filter) {
          card.style.display = "block";
          card.style.animation = "scaleIn 0.5s ease";
        } else {
          card.style.display = "none";
        }
      });
    });
  });

  // Add to cart animation
  document.querySelectorAll(".add-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const card = e.target.closest(".menu-card");
      const cal = card.getAttribute("data-calories");
      alert(`Added! ${cal} calories`);
      btn.style.background = "#27ae60";
      btn.innerHTML = "✓";
      setTimeout(() => {
        btn.innerHTML = "+";
        btn.style.background = "var(--accent)";
      }, 1000);
    });
  });
});