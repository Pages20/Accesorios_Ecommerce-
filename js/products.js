/* ============================================
   products.js
   Renderizado de productos y Vista Rápida (Quick View)
   ============================================ */

/* -------- Renderizar grilla de productos -------- */
function renderProducts() {
    const grid = document.getElementById('productsGrid');
    const noResults = document.getElementById('noResults');
    let filtered = currentFilter === 'todos'
        ? [...products]
        : products.filter(p => p.category === currentFilter);

    if (currentSort === 'price-asc')  filtered.sort((a, b) => a.price - b.price);
    else if (currentSort === 'price-desc') filtered.sort((a, b) => b.price - a.price);
    else if (currentSort === 'name')       filtered.sort((a, b) => a.name.localeCompare(b.name));

    if (filtered.length === 0) {
        grid.innerHTML = '';
        noResults.classList.remove('hidden');
        return;
    }
    noResults.classList.add('hidden');

    grid.innerHTML = filtered.map((product, index) => {
        const isWished = wishlist.includes(product.id);
        return `
        <div class="product-card bg-white rounded-3xl overflow-hidden shadow-sm group" style="animation:fadeInUp 0.5s ease-out ${index * 0.08}s both;">
            <div class="relative overflow-hidden bg-gradient-to-br from-rosa-50 to-lila-50 p-6 flex items-center justify-center cursor-pointer" style="aspect-ratio:1/1;" onclick="openQuickView(${product.id})">
                <img src="${product.image}" alt="${product.name}" class="product-img w-full max-w-[200px] object-contain">
                ${product.badge ? `<span class="badge text-white text-xs font-bold px-3 py-1.5 rounded-full absolute top-4 left-4 shadow-lg">${product.badge}</span>` : ''}
                <div class="product-actions absolute top-4 right-4 flex flex-col gap-2 opacity-0 translate-y-4">
                    <button onclick="event.stopPropagation(); toggleWishlistItem(${product.id})" class="wishlist-btn w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center ${isWished ? 'text-rosa-500' : 'text-gray-400 hover:text-rosa-500'}">
                        <svg class="w-5 h-5" fill="${isWished ? 'currentColor' : 'none'}" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>
                    </button>
                </div>
                <div class="absolute bottom-4 left-4 right-4 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    <button onclick="event.stopPropagation(); openQuickView(${product.id})" class="w-full bg-white/90 backdrop-blur text-gray-800 py-2.5 rounded-xl text-sm font-semibold hover:bg-white transition-colors shadow-lg">
                        👁 Vista Rápida
                    </button>
                </div>
            </div>
            <div class="p-5">
                <span class="text-xs text-lila-500 font-semibold uppercase tracking-wider">${product.category}</span>
                <h3 class="font-display text-lg font-bold text-gray-800 mt-1 mb-1">${product.name}</h3>
                <div class="flex items-center gap-1 mb-3">
                    <span class="text-yellow-400 text-xs">⭐</span>
                    <span class="text-sm text-gray-500">${product.rating} (${product.reviews})</span>
                </div>
                <div class="flex items-center justify-between">
                    <span class="text-2xl font-bold text-rosa-500">€${product.price.toFixed(2)}</span>
                    <button onclick="addToCart(${product.id})" class="bg-gradient-to-r from-rosa-500 to-lila-500 text-white w-12 h-12 rounded-full flex items-center justify-center hover:shadow-lg transition-all hover:scale-110 active:scale-95 shadow-md">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/></svg>
                    </button>
                </div>
            </div>
        </div>`;
    }).join('');
}

/* -------- Vista Rápida (Quick View) -------- */
function openQuickView(productId) {
    const product = products.find(p => p.id === productId);
    qvProductId = productId;
    qvQuantity = 1;

    document.getElementById('qvImage').src = product.image;
    document.getElementById('qvCategory').textContent = product.category;
    document.getElementById('qvName').textContent = product.name;
    document.getElementById('qvPrice').textContent = `€${product.price.toFixed(2)}`;
    document.getElementById('qvDescription').textContent = product.description;
    document.getElementById('qvQty').textContent = '1';

    const badgeEl = document.getElementById('qvBadge');
    if (product.badge) {
        badgeEl.textContent = product.badge;
        badgeEl.classList.remove('hidden');
    } else {
        badgeEl.classList.add('hidden');
    }

    document.getElementById('qvAddBtn').onclick = () => {
        for (let i = 0; i < qvQuantity; i++) addToCart(productId);
        closeQuickView();
    };

    document.getElementById('quickViewModal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeQuickView() {
    document.getElementById('quickViewModal').classList.add('hidden');
    document.body.style.overflow = '';
}

function changeQvQty(delta) {
    qvQuantity = Math.max(1, qvQuantity + delta);
    document.getElementById('qvQty').textContent = qvQuantity;
}

function selectAge(el) {
    document.querySelectorAll('.age-chip').forEach(c => c.classList.remove('selected'));
    el.classList.add('selected');
}
