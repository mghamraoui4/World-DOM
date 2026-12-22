// script.js
const totalEl = document.querySelector(".total");
const products = document.querySelectorAll(".list-products > .card-body");

// Met à jour le prix total : somme (prix unitaire × quantité) de chaque produit encore présent
function updateTotal() {
  let total = 0;
  document.querySelectorAll(".list-products .card").forEach((card) => {
    const price = parseFloat(card.querySelector(".unit-price").textContent);
    const qty = parseInt(card.querySelector(".quantity").textContent, 10);
    total += price * qty;
  });
  totalEl.textContent = `${total} $`;
}

products.forEach((product) => {
  const plus = product.querySelector(".fa-plus-circle");
  const minus = product.querySelector(".fa-minus-circle");
  const qtyEl = product.querySelector(".quantity");
  const trash = product.querySelector(".fa-trash-alt");
  const heart = product.querySelector(".fa-heart");

  // 1. Quantité : + et - (jamais en dessous de 0)
  plus.addEventListener("click", () => {
    qtyEl.textContent = parseInt(qtyEl.textContent, 10) + 1;
    updateTotal();
  });

  minus.addEventListener("click", () => {
    const qty = parseInt(qtyEl.textContent, 10);
    if (qty > 0) {
      qtyEl.textContent = qty - 1;
      updateTotal();
    }
  });

  // 2. Suppression du produit
  trash.addEventListener("click", () => {
    product.remove();
    updateTotal();
  });

  // 3. Like : le cœur passe du noir au rouge, et inversement
  heart.addEventListener("click", () => {
    const liked = heart.classList.toggle("liked");
    heart.style.color = liked ? "red" : "black";
  });
});

updateTotal();
