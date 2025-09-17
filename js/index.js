/**
 * @function generateRandomString
 * @description Generates a random string by combining a random number and a fixed suffix.
 * @returns {string} A random string in the format of "<random_number>tuwo".
 */
const generateRandomString = () =>
  Math.floor(Math.random() * 100000) + "shpngcrt";

/**
 * array of products available on the shopping cart
 */
const products = [
  {
    id: generateRandomString(),
    productName: "Shoe",
    description: "This is a shoe",
    price: 100,
    imageUrl: "./assets/shoe.png",
    quantity: 0,
    isFavorite: false,
  },
  {
    id: generateRandomString(),
    productName: "Socks",
    description: "This is a socks",
    price: 20,
    imageUrl: "./assets/socks.png",
    quantity: 0,
    isFavorite: true,
  },

  {
    id: generateRandomString(),
    productName: "Bag",
    description: "This is a Bag",
    price: 50,
    imageUrl: "./assets/bag.png",
    quantity: 0,
    isFavorite: false,
  },
];

const productsContainer = document.querySelector(".list-products");
const totalPriceElement = document.querySelector(".total");

const renderCartProducts = () => {
  localStorage.setItem("cartProducts", JSON.stringify(products));
  let totalPrice = 0;
  productsContainer.innerHTML = "";
  // TODO
  // loop over the list of products
  for (let product of products) {
    totalPrice += product.price * product.quantity;
    const productCard = document.createElement("div");
    productCard.classList.add("card-body");

    productCard.innerHTML = `<div class="card" style="width: 18rem">
              <img
                src=${product.imageUrl}
                class="card-img-top"
                alt=${product.productName}
              />
              <div class="card-body">
                <h5 class="card-title">${product.productName}</h5>
                <p class="card-text">${product.description}</p>
                <h4 class="unit-price">${product.price} $</h4>
                <div>
                  <i class="fas fa-plus-circle" value=${product.id}></i>
                  <span class="quantity">${product.quantity}</span>
                  <i class="fas fa-minus-circle" value=${product.id}></i>
                </div>
                <div>
                  <i class="fas fa-trash-alt" value=${product.id}></i>

                  ${
                    !product.isFavorite
                      ? ` <i class="fas fa-heart" value=${product.id}></i>`
                      : ` <i class="fas fa-heart favorite" value=${product.id}></i>`
                  }
                 
                  
                </div>
              </div>
            </div>`;

    // display the total price of the products on the screen
    totalPriceElement.textContent = `$${totalPrice}`;
    // render each of the product on the products list to the screen
    // by appending the product card to the products container
    productsContainer.appendChild(productCard);
  }

  // select all the functional buttons on each of the product card
  const plusButtons = document.getElementsByClassName("fa-plus-circle");
  const minusButtons = document.getElementsByClassName("fa-minus-circle");
  const deleteButtons = document.getElementsByClassName("fa-trash-alt");
  const favoriteButtons = document.getElementsByClassName("fa-heart");

  const allIcons = [
    ...plusButtons,
    ...minusButtons,
    ...deleteButtons,
    ...favoriteButtons,
  ];

  for (let icon of allIcons) {
    if (icon.classList.contains("fa-plus-circle")) {
      icon.addEventListener("click", (event) =>
        increaseProductQuantity(event.target.getAttribute("value"))
      );
    } else if (icon.classList.contains("fa-minus-circle")) {
      icon.addEventListener("click", (event) =>
        decreaseProductQuantity(event.target.getAttribute("value"))
      );
    } else if (icon.classList.contains("fa-heart")) {
      icon.addEventListener("click", (event) =>
        toggleFavoriteProduct(event.target.getAttribute("value"))
      );
    } else {
      icon.addEventListener("click", (event) =>
        deleteProduct(event.target.getAttribute("value"))
      );
    }
  }
};

window.addEventListener("load", renderCartProducts);

/**
 * @function increaseProductQuantity
 * @description Increases the quantity of a product by 1 based on its ID.
 * @param {string} productId - The ID of the product to increase the quantity for.
 */
const increaseProductQuantity = (productId) => {
  if (!productId) return;

  const productIndex = products.findIndex(
    (product) => product.id === productId
  );

  if (productIndex < 0) return;

  products[productIndex].quantity += 1;

  return renderCartProducts();
};

/**
 * @function decreaseProductQuantity
 * @description Decreases the quantity of a product by 1 based on its ID, ensuring it doesn't go below 0.
 * @param {string} productId - The ID of the product to decrease the quantity for.
 */
const decreaseProductQuantity = (productId) => {
  if (!productId) return;
  const productIndex = products.findIndex(
    (product) => product.id === productId
  );

  if (productIndex < 0) return;

  if (products[productIndex].quantity <= 0) return;

  products[productIndex].quantity -= 1;

  return renderCartProducts();
};

/**
 * @function toggleFavoriteProduct
 * @description Toggles the favorite status of a product based on its ID.
 * @param {string} productId - The ID of the product to toggle the favorite status for.
 */
const toggleFavoriteProduct = (productId) => {
  if (!productId) return;

  const productIndex = products.findIndex(
    (product) => product.id === productId
  );

  if (productIndex < 0) return;

  if (products[productIndex].isFavorite) {
    products[productIndex].isFavorite = false;
  } else {
    products[productIndex].isFavorite = true;
  }

  return renderCartProducts();
};

/**
 * @function deleteProduct
 * @description Deletes a product from the products array based on its ID.
 * @param {string} productId - The ID of the product to delete.
 */
const deleteProduct = (productId) => {
  if (!productId) return;
  const productIndex = products.findIndex(
    (product) => product.id === productId
  );

  if (productIndex < 0) return;

  products.splice(productIndex, 1);

  return renderCartProducts();
};
