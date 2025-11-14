// recipes.js
document.addEventListener("DOMContentLoaded", function () {
  const modal = document.getElementById("recipeModal");
  const closeBtn = document.querySelector(".close-modal");

  const recipes = {
    1: {
      title: "Protein Overnight Oats",
      cal: "210 cal",
      protein: "25g",
      carbs: "28g",
      fats: "6g",
      img: "images/Menu/Protein Overnight Oats.avif",
      ingredients: ["40g rolled oats", "1 scoop whey protein", "1 banana", "200ml almond milk", "1 tsp chia seeds"],
      steps: ["Mix oats, protein, and milk in a jar.", "Slice banana on top.", "Refrigerate overnight.", "Add chia seeds before eating."]
    },
    2: {
      title: "Quinoa Power Bowl",
      cal: "280 cal",
      protein: "30g",
      carbs: "32g",
      fats: "10g",
      img: "images/Menu/Quinoa Power Bowl.avif",
      ingredients: ["50g dry quinoa", "100g grilled chicken", "½ avocado", "Cherry tomatoes", "Lime juice"],
      steps: ["Cook quinoa in water (15 min).", "Grill chicken with salt & pepper.", "Slice avocado and tomatoes.", "Mix with lime dressing."]
    },
    3: {
      title: "Herb-Grilled Sea Bass",
      cal: "280 cal",
      protein: "35g",
      carbs: "8g",
      fats: "12g",
      img: "images/Menu/Grilled Sea.avif",
      ingredients: ["150g sea bass fillet", "1 tsp olive oil", "Fresh thyme", "Lemon zest", "Sea salt"],
      steps: ["Marinate fish with oil, thyme, zest (15 min).", "Grill 6 min per side.", "Serve with lemon wedge."]
    },
    4: {
      title: "Green Detox Smoothie",
      cal: "150 cal",
      protein: "12g",
      carbs: "22g",
      fats: "3g",
      img: "images/Menu/Green Detox Smoothie.avif",
      ingredients: ["1 cup spinach", "1 banana", "100g Greek yogurt", "150ml almond milk"],
      steps: ["Add all to blender.", "Blend until smooth.", "Serve immediately."]
    },
    5: {
      title: "Kale & Chickpea Salad",
      cal: "220 cal",
      protein: "18g",
      carbs: "30g",
      fats: "7g",
      img: "images/Menu/Kale & Chickpea Salad.avif",
      ingredients: ["50g kale", "80g chickpeas", "1 tbsp tahini", "Lemon juice", "Olive oil"],
      steps: ["Massage kale with oil.", "Add chickpeas.", "Mix tahini dressing.", "Toss and serve."]
    },
    6: {
      title: "Greek Yogurt Parfait",
      cal: "140 cal",
      protein: "15g",
      carbs: "18g",
      fats: "4g",
      img: "images/Menu/Greek Yogurt Parfait.avif",
      ingredients: ["150g Greek yogurt", "½ cup pomegranate", "1 tsp honey", "10g almonds"],
      steps: ["Layer yogurt in glass.", "Add pomegranate.", "Drizzle honey.", "Top with almonds."]
    }
  };

  // Open Modal
  document.querySelectorAll(".btn-view").forEach(btn => {
    btn.addEventListener("click", function () {
      const id = this.getAttribute("data-id");
      const r = recipes[id];
      if (!r) return;

      document.getElementById("modalImg").src = r.img;
      document.getElementById("modalTitle").textContent = r.title;
      document.getElementById("modalCal").textContent = r.cal;
      document.getElementById("modalProtein").textContent = r.protein;
      document.getElementById("modalCarbs").textContent = r.carbs;
      document.getElementById("modalFats").textContent = r.fats;

      const ingList = document.getElementById("modalIngredients");
      ingList.innerHTML = "";
      r.ingredients.forEach(i => {
        const li = document.createElement("li");
        li.textContent = i;
        ingList.appendChild(li);
      });

      const stepList = document.getElementById("modalSteps");
      stepList.innerHTML = "";
      r.steps.forEach(s => {
        const li = document.createElement("li");
        li.textContent = s;
        stepList.appendChild(li);
      });

      modal.classList.add("active");
      document.body.style.overflow = "hidden";
    });
  });

  // Close Modal
  function closeModal() {
    modal.classList.remove("active");
    document.body.style.overflow = "auto";
  }

  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", function (e) {
    if (e.target === modal) closeModal();
  });

  // Filter
  document.querySelectorAll(".filters button").forEach(btn => {
    btn.addEventListener("click", function () {
      document.querySelectorAll(".filters button").forEach(b => b.classList.remove("active"));
      this.classList.add("active");

      const filter = this.dataset.filter;
      document.querySelectorAll(".recipe-card").forEach(card => {
        if (filter === "all" || card.dataset.category === filter) {
          card.style.display = "block";
        } else {
          card.style.display = "none";
        }
      });
    });
  });
});