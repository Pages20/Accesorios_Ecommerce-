/* ============================================
   navigation.js
   Navbar, menú móvil, barra de búsqueda y botón "volver arriba"
   ============================================ */

/* -------- Efecto de reducción del navbar al hacer scroll -------- */
function setupNavbarScroll() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;
    window.addEventListener('scroll', () => {
        if (window.scrollY > 60) {
            navbar.classList.add('navbar-small');
        } else {
            navbar.classList.remove('navbar-small');
        }
    });
}

/* -------- Menú móvil -------- */
function toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    menu.classList.toggle('hidden');
}

/* -------- Barra de búsqueda -------- */
function toggleSearch() {
    const bar = document.getElementById('searchBar');
    bar.classList.toggle('hidden');
    if (!bar.classList.contains('hidden')) {
        document.getElementById('searchInput').focus();
    }
}

/* -------- Botón "volver arriba" -------- */
function setupBackToTop() {
    const btn = document.getElementById('backToTop');
    if (!btn) return;
    window.addEventListener('scroll', () => {
        if (window.scrollY > 600) {
            btn.classList.remove('opacity-0', 'translate-y-4');
            btn.classList.add('opacity-100', 'translate-y-0');
        } else {
            btn.classList.add('opacity-0', 'translate-y-4');
            btn.classList.remove('opacity-100', 'translate-y-0');
        }
    });
}
