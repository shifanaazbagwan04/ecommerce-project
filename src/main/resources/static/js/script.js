let wishlistCount = 0;

document.addEventListener("DOMContentLoaded", function () {

    const productsContainer =
        document.getElementById("productsContainer");

    const cartSidebar =
        document.getElementById("cartSidebar");

    const cartItems =
        document.getElementById("cartItems");

    const sidebarTotal =
        document.getElementById("sidebarTotal");

    const closeCart =
        document.getElementById("closeCart");

    let total = 0;

    // FETCH PRODUCTS

    fetch("http://localhost:8080/products")

        .then(response => response.json())

        .then(data => {

            data.forEach(product => {

                productsContainer.innerHTML += `

                    <div class="product-card">

                        <div class="wishlist-icon">🤍</div>

                        <img src="${product.image}"
                             alt="${product.name}">

                        <h3>${product.name}</h3>

                        <p>₹${product.price}</p>

                        <h4>${product.brand}</h4>

                        <button class="cart-btn">
                            Add to Cart
                        </button>

                    </div>

                `;

            });

            // CART BUTTONS

            const cartButtons =
                document.querySelectorAll(".cart-btn");

            cartButtons.forEach((button, index) => {

                button.addEventListener("click", () => {

                    const product = data[index];

                    cartSidebar.classList.add("active");

                    total += product.price;

                    sidebarTotal.innerText =
                        "₹" + total;

                    cartItems.innerHTML += `

                        <div class="cart-item">

                            <img src="${product.image}">

                            <div>

                                <h4>${product.name}</h4>

                                <p>₹${product.price}</p>

                                <button class="remove-btn">
                                    Remove
                                </button>

                            </div>

                        </div>

                    `;

                    // REMOVE BUTTONS

                    const removeButtons =
                        document.querySelectorAll(".remove-btn");

                    removeButtons.forEach(button => {

                        button.addEventListener("click", () => {

                            const cartItem =
                                button.closest(".cart-item");

                            const priceText =
                                cartItem.querySelector("p").innerText;

                            const price =
                                parseInt(priceText.replace("₹", ""));

                            total -= price;

                            sidebarTotal.innerText =
                                "₹" + total;

                            cartItem.remove();

                        });

                    });

                });

            });

            // WISHLIST

            const wishlistButtons =
                document.querySelectorAll(".wishlist-icon");

            wishlistButtons.forEach(button => {

                button.addEventListener("click", () => {

                    if (button.innerText === "🤍") {

                        button.innerText = "❤️";

                        wishlistCount++;

                    } else {

                        button.innerText = "🤍";

                        wishlistCount--;

                    }

                    document.getElementById("wishlist-count")
                        .innerText = wishlistCount;

                });

            });

        });

    // CLOSE CART

    closeCart.addEventListener("click", () => {

        cartSidebar.classList.remove("active");

    });

    // PROFILE DROPDOWN

    const profileIcon =
        document.getElementById("profileIcon");

    const profileDropdown =
        document.getElementById("profileDropdown");

    profileIcon.addEventListener("click", () => {

        profileDropdown.classList.toggle("active");

    });

    // CHECKOUT MODAL

    const checkoutBtn =
        document.querySelector(".checkout-btn");

    const checkoutModal =
        document.getElementById("checkoutModal");

    const closeCheckout =
        document.getElementById("closeCheckout");

    const checkoutForm =
        document.getElementById("checkoutForm");

    checkoutBtn.addEventListener("click", () => {

        if (total === 0) {

            alert("Your cart is empty!");

        } else {

            checkoutModal.style.display = "flex";

        }

    });

    closeCheckout.addEventListener("click", () => {

        checkoutModal.style.display = "none";

    });

    checkoutForm.addEventListener("submit", (e) => {

        e.preventDefault();

        alert("Order Placed Successfully! 🎉");

        checkoutModal.style.display = "none";

        cartItems.innerHTML = "";

        total = 0;

        sidebarTotal.innerText = "₹0";

        cartSidebar.classList.remove("active");

    });

});