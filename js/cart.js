/* ============================================
   cart.js
   Carrito, Lista de Deseos (Wishlist) y Checkout
   ============================================ */

/* -------- Carrito: añadir / quitar / limpiar -------- */
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existing = cart.find(item => item.id === productId);
    if (existing) existing.quantity++;
    else cart.push({ ...product, quantity: 1 });
    updateCartUI();
    showToast('¡Añadido! ✨', `${product.name} está en el carrito`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

function updateQuantity(productId, delta) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeFromCart(productId);
            return;
        }
    }
    updateCartUI();
}

function clearCart() {
    cart = [];
    updateCartUI();
}

/* -------- Actualizar interfaz del carrito -------- */
function updateCartUI() {
    const countEl = document.getElementById('cartCount');
    const itemsEl = document.getElementById('cartItems');
    const emptyEl = document.getElementById('emptyCart');
    const footerEl = document.getElementById('cartFooter');
    const progressEl = document.getElementById('shippingProgress');
    const itemsCountEl = document.getElementById('cartItemsCount');

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal >= 25 ? 0 : 4.90;
    const total = subtotal + shipping;
    const remaining = Math.max(0, 25 - subtotal);
    const progress = Math.min(100, (subtotal / 25) * 100);

    countEl.textContent = totalItems;
    countEl.style.opacity = totalItems > 0 ? '1' : '0';
    if (totalItems > 0) {
        countEl.style.transform = 'scale(1.2)';
        setTimeout(() => countEl.style.transform = 'scale(1)', 200);
    }
    itemsCountEl.textContent = totalItems;

    if (cart.length === 0) {
        emptyEl.classList.remove('hidden');
        footerEl.classList.add('hidden');
        progressEl.classList.add('hidden');
        const cartItemDivs = itemsEl.querySelectorAll('.flex.gap-4');
        cartItemDivs.forEach(d => d.remove());
        return;
    }

    emptyEl.classList.add('hidden');
    footerEl.classList.remove('hidden');
    progressEl.classList.remove('hidden');

    const cartItemDivs = itemsEl.querySelectorAll('.flex.gap-4');
    cartItemDivs.forEach(d => d.remove());

    cart.forEach(item => {
        const div = document.createElement('div');
        div.className = 'flex gap-4 bg-gray-50 rounded-2xl p-4 animate-fade-in';
        div.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="w-20 h-20 object-contain bg-white rounded-xl">
            <div class="flex-1">
                <h4 class="font-semibold text-gray-800 text-sm">${item.name}</h4>
                <p class="text-rosa-500 font-bold mt-1">€${item.price.toFixed(2)}</p>
                <div class="flex items-center gap-3 mt-2">
                    <button onclick="updateQuantity(${item.id}, -1)" class="quantity-btn w-7 h-7 bg-white rounded-full border border-gray-200 flex items-center justify-center text-sm font-bold hover:border-rosa-300">−</button>
                    <span class="text-sm font-semibold">${item.quantity}</span>
                    <button onclick="updateQuantity(${item.id}, 1)" class="quantity-btn w-7 h-7 bg-white rounded-full border border-gray-200 flex items-center justify-center text-sm font-bold hover:border-rosa-300">+</button>
                    <button onclick="removeFromCart(${item.id})" class="ml-auto text-gray-400 hover:text-red-500 transition-colors">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                    </button>
                </div>
            </div>`;
        itemsEl.appendChild(div);
    });

    document.getElementById('cartSubtotal').textContent = `€${subtotal.toFixed(2)}`;
    document.getElementById('cartShipping').textContent = shipping === 0 ? 'Gratis 🎉' : `€${shipping.toFixed(2)}`;
    document.getElementById('cartShipping').className = shipping === 0 ? 'text-green-500 font-medium' : '';
    document.getElementById('cartTotal').textContent = `€${total.toFixed(2)}`;

    document.getElementById('shippingMsg').textContent = remaining > 0
        ? `¡Añade €${remaining.toFixed(2)} para envío gratis!`
        : '¡Envío gratis! 🎉';
    document.getElementById('shippingRemaining').textContent = remaining > 0 ? `€${remaining.toFixed(2)}` : '✓';
    document.getElementById('shippingBar').style.width = `${progress}%`;
}

/* -------- Abrir / cerrar carrito -------- */
function toggleCart() {
    const overlay = document.getElementById('cartOverlay');
    const sidebar = document.getElementById('cartSidebar');
    if (overlay.classList.contains('hidden')) {
        overlay.classList.remove('hidden');
        sidebar.style.transform = 'translateX(0)';
        document.body.style.overflow = 'hidden';
    } else {
        sidebar.style.transform = 'translateX(100%)';
        setTimeout(() => overlay.classList.add('hidden'), 400);
        document.body.style.overflow = '';
    }
}

/* -------- Wishlist -------- */
function toggleWishlistItem(productId) {
    const idx = wishlist.indexOf(productId);
    if (idx > -1) {
        wishlist.splice(idx, 1);
        showToast('Eliminado', 'Producto eliminado de la lista de deseos');
    } else {
        wishlist.push(productId);
        const product = products.find(p => p.id === productId);
        showToast('¡Añadido! 💜', `${product.name} está en la lista de deseos`);
    }
    updateWishlistUI();
    renderProducts();
}

function addToWishlistFromQv() {
    if (qvProductId) {
        toggleWishlistItem(qvProductId);
    }
}

function updateWishlistUI() {
    const countEl = document.getElementById('wishlistCount');
    const itemsEl = document.getElementById('wishlistItems');
    const emptyEl = document.getElementById('emptyWishlist');
    const itemsCountEl = document.getElementById('wishlistItemsCount');

    countEl.textContent = wishlist.length;
    countEl.classList.toggle('hidden', wishlist.length === 0);
    itemsCountEl.textContent = wishlist.length;

    if (wishlist.length === 0) {
        emptyEl.classList.remove('hidden');
        const items = itemsEl.querySelectorAll('.flex.gap-4');
        items.forEach(d => d.remove());
        return;
    }

    emptyEl.classList.add('hidden');
    const items = itemsEl.querySelectorAll('.flex.gap-4');
    items.forEach(d => d.remove());

    wishlist.forEach(id => {
        const product = products.find(p => p.id === id);
        const div = document.createElement('div');
        div.className = 'flex gap-4 bg-gray-50 rounded-2xl p-4 animate-fade-in';
        div.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="w-20 h-20 object-contain bg-white rounded-xl">
            <div class="flex-1">
                <h4 class="font-semibold text-gray-800 text-sm">${product.name}</h4>
                <p class="text-rosa-500 font-bold mt-1">€${product.price.toFixed(2)}</p>
                <div class="flex gap-2 mt-2">
                    <button onclick="addToCart(${product.id})" class="text-xs bg-gradient-to-r from-rosa-500 to-lila-500 text-white px-3 py-1.5 rounded-full font-semibold hover:shadow-md transition-all">🛒 Añadir</button>
                    <button onclick="toggleWishlistItem(${product.id})" class="text-xs text-gray-400 hover:text-red-500 px-2 py-1.5 transition-colors">✕</button>
                </div>
            </div>`;
        itemsEl.appendChild(div);
    });
}

function toggleWishlistPanel() {
    const overlay = document.getElementById('wishlistOverlay');
    const panel = document.getElementById('wishlistPanel');
    if (overlay.classList.contains('hidden')) {
        overlay.classList.remove('hidden');
        panel.style.transform = 'translateX(0)';
        document.body.style.overflow = 'hidden';
    } else {
        panel.style.transform = 'translateX(100%)';
        setTimeout(() => overlay.classList.add('hidden'), 400);
        document.body.style.overflow = '';
    }
}

/* -------- Checkout (modal de pago) -------- */
function openCheckout() {
    toggleCart();
    setTimeout(() => {
        document.getElementById('checkoutModal').classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        goToStep(1);
        updateCheckoutSummary();
    }, 300);
}

function closeCheckout() {
    document.getElementById('checkoutModal').classList.add('hidden');
    document.body.style.overflow = '';
}

function goToStep(step) {
    ['checkoutStep1', 'checkoutStep2', 'checkoutStep3', 'checkoutSuccess'].forEach(id => {
        document.getElementById(id).classList.add('hidden');
    });

    for (let i = 1; i <= 3; i++) {
        const indicator = document.getElementById(`step${i}Indicator`);
        if (i < step) {
            indicator.className = 'w-10 h-10 rounded-full bg-gradient-to-r from-rosa-500 to-lila-500 text-white flex items-center justify-center font-bold text-sm shadow-lg';
            indicator.innerHTML = '✓';
        } else if (i === step) {
            indicator.className = 'w-10 h-10 rounded-full bg-gradient-to-r from-rosa-500 to-lila-500 text-white flex items-center justify-center font-bold text-sm shadow-lg';
            indicator.innerHTML = i;
        } else {
            indicator.className = 'w-10 h-10 rounded-full bg-gray-200 text-gray-500 flex items-center justify-center font-bold text-sm';
            indicator.innerHTML = i;
        }
    }

    document.getElementById('step1Progress').style.width = step > 1 ? '100%' : '0%';
    document.getElementById('step2Progress').style.width = step > 2 ? '100%' : '0%';

    document.getElementById(`checkoutStep${step}`).classList.remove('hidden');
    if (step === 2) updateCheckoutSummary();
    if (step === 3) updateConfirmation();
}

function updateCheckoutSummary() {
    const container = document.getElementById('checkoutItems');
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = total >= 25 ? 0 : 4.90;
    container.innerHTML = cart.map(item => `
        <div class="flex justify-between text-sm">
            <span class="text-gray-600">${item.name} × ${item.quantity}</span>
            <span class="font-semibold">€${(item.price * item.quantity).toFixed(2)}</span>
        </div>
    `).join('') + (shipping > 0
        ? `<div class="flex justify-between text-sm"><span class="text-gray-600">Envío</span><span>€${shipping.toFixed(2)}</span></div>`
        : '');
    document.getElementById('checkoutTotal').textContent = `€${(total + shipping).toFixed(2)}`;
}

function updateConfirmation() {
    const name = document.getElementById('shipName').value;
    const lastname = document.getElementById('shipLastname').value;
    const email = document.getElementById('shipEmail').value;
    const address = document.getElementById('shipAddress').value;
    const zip = document.getElementById('shipZip').value;
    const city = document.getElementById('shipCity').value;
    const province = document.getElementById('shipProvince').value;

    document.getElementById('confirmAddress').textContent = `${name} ${lastname}\n${address}\n${zip} ${city} (${province}), Italia`;
    document.getElementById('confirmEmail').textContent = email;

    const paymentNames = {
        'card':     '💳 Tarjeta de Crédito/Débito',
        'paypal':   'PayPal',
        'apple':    'Apple Pay',
        'bancomat': 'Bancomat',
        'transfer': 'Transferencia Bancaria'
    };
    document.getElementById('confirmPayment').textContent = paymentNames[selectedPayment] || selectedPayment;

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = total >= 25 ? 0 : 4.90;

    document.getElementById('confirmItems').innerHTML = cart.map(item => `
        <div class="flex justify-between text-sm">
            <span class="text-gray-600">${item.name} × ${item.quantity}</span>
            <span class="font-semibold">€${(item.price * item.quantity).toFixed(2)}</span>
        </div>
    `).join('') + (shipping > 0
        ? `<div class="flex justify-between text-sm"><span class="text-gray-600">Envío</span><span>€${shipping.toFixed(2)}</span></div>`
        : '<div class="flex justify-between text-sm"><span class="text-gray-600">Envío</span><span class="text-green-500">Gratis</span></div>')
        + `<div class="border-t pt-2 flex justify-between font-bold text-lg"><span>Total</span><span class="gradient-text">€${(total + shipping).toFixed(2)}</span></div>`;

    document.getElementById('confirmTotal').textContent = `€${(total + shipping).toFixed(2)}`;
}

function selectPayment(element, method) {
    selectedPayment = method;
    document.querySelectorAll('.payment-method').forEach(el => el.classList.remove('selected'));
    element.classList.add('selected');
    document.getElementById('cardDetails').classList.toggle('hidden', method !== 'card');
}

function processPayment() {
    const payBtn = document.getElementById('payButton');
    payBtn.disabled = true;
    payBtn.innerHTML = '<svg class="animate-spin w-5 h-5 inline mr-2" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg> Procesando...';

    setTimeout(() => {
        document.getElementById('checkoutStep3').classList.add('hidden');
        document.getElementById('checkoutSuccess').classList.remove('hidden');
        document.getElementById('orderNumber').textContent = 'DC-' + Date.now().toString(36).toUpperCase();
        createConfetti();
        payBtn.disabled = false;
        payBtn.innerHTML = '🔒 Pagar Ahora';
    }, 2000);
}
