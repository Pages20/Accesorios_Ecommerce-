/* ============================================
   filters.js
   Filtros por categoría, ordenamiento y búsqueda
   ============================================ */

/* -------- Filtrar por categoría -------- */
function filterProducts(category) {
    currentFilter = category;
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.filter === category);
    });
    renderProducts();
}

/* -------- Filtrar haciendo clic desde tarjetas de categoría -------- */
function filterByCategory(category) {
    document.getElementById('productos').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => filterProducts(category), 500);
}

/* -------- Ordenar productos -------- */
function sortProducts(value) {
    currentSort = value;
    renderProducts();
}

/* -------- Buscar productos -------- */
function searchProducts(query) {
    const results = document.getElementById('searchResults');
    if (query.length < 2) {
        results.innerHTML = '';
        return;
    }
    const q = query.toLowerCase();
    const filtered = products.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );

    results.innerHTML = filtered.length === 0
        ? '<p class="text-sm text-gray-500 p-3">Sin resultados</p>'
        : filtered.map(p => `
            <div onclick="openQuickView(${p.id}); toggleSearch();" class="flex items-center gap-3 p-3 hover:bg-rosa-50 rounded-xl cursor-pointer transition-colors">
                <img src="${p.image}" class="w-10 h-10 object-contain bg-rosa-50 rounded-lg">
                <div>
                    <p class="text-sm font-semibold text-gray-800">${p.name}</p>
                    <p class="text-xs text-rosa-500 font-bold">€${p.price.toFixed(2)}</p>
                </div>
            </div>
        `).join('');
}
