import { cart, addToCart } from "../data/cart.js";
import { products, loadProducts } from "../data/products.js";
import { formatCurrency } from "./utils/money.js";

loadProducts(renderProductsGrid);

function renderProductsGrid() {
  // Build product grid HTML
  const productsHTML = products
    .map(
      (product) => `
    <div class="product-container">
      <div class="product-image-container">
        <img class="product-image" src="${product.image}">
      </div>

      <div class="product-name limit-text-to-2-lines">
        ${product.name}
      </div>

      <div class="product-rating-container">
        <img class="product-rating-stars" src="${product.getStarsUrl()}">
        <div class="product-rating-count link-primary">
          ${product.rating.count}
        </div>
      </div>

      <div class="product-price">
        ${product.getPrice()}
      </div>

      <div class="product-quantity-container">
        <select class="js-quantity-selector-${product.id}">
          ${[...Array(10)]
            .map(
              (_, i) => `
            <option value="${i + 1}" ${i === 0 ? "selected" : ""}>${
                i + 1
              }</option>
          `
            )
            .join("")}
        </select>
      </div>

      ${product.extraInfoHtml()}

      <div class="product-spacer"></div>

      <div class="added-to-cart js-added-to-cart-${product.id}">
        <img src="images/icons/checkmark.png"> Added
      </div>

      <button class="add-to-cart-button button-primary js-add-to-cart"
        data-product-id="${product.id}">
        Add to Cart
      </button>
    </div>
  `
    )
    .join("");

  document.querySelector(".js-products-grid").innerHTML = productsHTML;

  // Object to keep track of timeouts for each product
  const addedMessageTimeouts = {};

  // Function to update cart quantity display
  function updateCartQuantity() {
    const cartQuantity = cart.reduce((total, item) => total + item.quantity, 0);
    document.querySelector(".js-cart-quantity").innerHTML = cartQuantity;
  }

  // Add event listeners for "Add to Cart" buttons
  document.querySelectorAll(".js-add-to-cart").forEach((button) => {
    button.addEventListener("click", () => {
      const productId = button.dataset.productId;
      const quantitySelector = document.querySelector(
        `.js-quantity-selector-${productId}`
      );
      const quantity = parseInt(quantitySelector.value);

      addToCart(productId, quantity);
      updateCartQuantity();

      const addedMessage = document.querySelector(
        `.js-added-to-cart-${productId}`
      );
      addedMessage.classList.add("added-to-cart-visible");

      // Clear any existing timeout for this product
      if (addedMessageTimeouts[productId]) {
        clearTimeout(addedMessageTimeouts[productId]);
      }

      // Set new timeout to hide the message after 2 seconds
      addedMessageTimeouts[productId] = setTimeout(() => {
        addedMessage.classList.remove("added-to-cart-visible");
        delete addedMessageTimeouts[productId]; // clean up
      }, 2000);
    });
  });
}
