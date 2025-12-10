let cart = JSON.parse(localStorage.getItem("cart")) || [];

updateCartCount();

document.querySelectorAll(".add-to-cart").forEach(btn => {
    btn.addEventListener("click", () => {
        const name = btn.dataset.name;
        const price = Number(btn.dataset.price);

        let item = cart.find(p => p.name === name);

        if (item) item.qty++;
        else cart.push({ name, price, qty: 1 });

        saveCart();
        updateCartCount();
        alert("Добавлено в корзину!");
    });
});

function updateCartCount() {
    document.getElementById("cart-count").textContent = cart.length;
}

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function openCart() {
    document.getElementById("cart-modal").style.display = "flex";
    renderCart();
}

function closeCart() {
    document.getElementById("cart-modal").style.display = "none";
}

function renderCart() {
    const box = document.getElementById("cart-items");
    const totalBox = document.getElementById("cart-total");

    box.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price * item.qty;

        box.innerHTML += `
            <div class="cart-item">
                <span>${item.name}</span>

                <div class="qty-box">
                    <button class="qty-btn" onclick="changeQty(${index}, -1)">−</button>
                    <span>${item.qty}</span>
                    <button class="qty-btn" onclick="changeQty(${index}, 1)">+</button>
                </div>

                <button class="remove-btn" onclick="removeItem(${index})">×</button>
            </div>
        `;
    });

    totalBox.textContent = total;
}

function changeQty(i, amount) {
    cart[i].qty += amount;

    if (cart[i].qty <= 0) cart.splice(i, 1);

    saveCart();
    updateCartCount();
    renderCart();
}

function removeItem(i) {
    cart.splice(i, 1);
    saveCart();
    updateCartCount();
    renderCart();
}

function clearCart() {
    cart = [];
    saveCart();
    updateCartCount();
    renderCart();
}
