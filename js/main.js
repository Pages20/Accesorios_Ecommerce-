/* ============================================
   main.js
   Estado global e inicialización de la aplicación
   ============================================ */

/* -------- Catálogo de productos -------- */
const products = [
    {
        id: 1,
        name: "Moño de Seda Rosa",
        price: 8.90,
        category: "lazos",
        image: "https://image.qwenlm.ai/public_source/983d250f-9d57-4c55-b043-6eef9a65ac9a/17d43b825-0ac2-4108-a729-48a005547aca.png",
        description: "Espléndido moño de seda rosa con perla central. Perfecto para ocasiones especiales y para el día a día.",
        badge: "Más Vendido",
        colors: ["Rosa", "Lila", "Blanco"],
        rating: 4.9,
        reviews: 42
    },
    {
        id: 2,
        name: "Clip Floral Lila",
        price: 6.50,
        category: "clips",
        image: "https://image.qwenlm.ai/public_source/983d250f-9d57-4c55-b043-6eef9a65ac9a/137548d0a-33aa-4f8e-8b33-d0e472c2fc1c.png",
        description: "Clip de tejido con flor artesanal en tonalidad lila. Sujeción delicada ideal para cabellos finos.",
        badge: "Nuevo",
        colors: ["Lila", "Rosa"],
        rating: 4.8,
        reviews: 28
    },
    {
        id: 3,
        name: "Diadema con Flores",
        price: 12.90,
        category: "diademas",
        image: "https://image.qwenlm.ai/public_source/983d250f-9d57-4c55-b043-6eef9a65ac9a/151c86e1f-200f-4105-8a2c-3cca23087ba6.png",
        description: "Diadema elástica con flores de tejido rosa y lila. Cómoda y delicada para bebés.",
        badge: "",
        colors: ["Rosa/Lila"],
        rating: 4.9,
        reviews: 56
    },
    {
        id: 4,
        name: "Coletero de Raso",
        price: 5.90,
        category: "scrunchies",
        image: "https://image.qwenlm.ai/public_source/983d250f-9d57-4c55-b043-6eef9a65ac9a/1a010c5c2-ff25-4485-846d-c6923d6e2938.png",
        description: "Coletero (scrunchie) de raso en tonos pastel. No daña el cabello y es perfecto para coletas.",
        badge: "",
        colors: ["Rosa", "Lila", "Blanco"],
        rating: 4.7,
        reviews: 35
    },
    {
        id: 5,
        name: "Set Clips con Perlas",
        price: 11.50,
        category: "clips",
        image: "https://image.qwenlm.ai/public_source/983d250f-9d57-4c55-b043-6eef9a65ac9a/1485699e5-e18b-4ed7-9af4-82972577e1be.png",
        description: "Set de 6 clips con moñitos de tela y perlas. Elegantes para el día a día o para eventos.",
        badge: "Oferta",
        colors: ["Rosa", "Lila"],
        rating: 4.8,
        reviews: 67
    },
    {
        id: 6,
        name: "Moño Grande Rosa",
        price: 9.90,
        category: "lazos",
        image: "https://image.qwenlm.ai/public_source/983d250f-9d57-4c55-b043-6eef9a65ac9a/1a01970ec-4957-45fa-a276-034b597b8452.png",
        description: "Moño grande de raso rosa. Un clásico que nunca pasa de moda para cualquier ocasión.",
        badge: "",
        colors: ["Rosa", "Blanco"],
        rating: 4.6,
        reviews: 31
    },
    {
        id: 7,
        name: "Diadema Clásica Lila",
        price: 10.50,
        category: "diademas",
        image: "https://image.qwenlm.ai/public_source/983d250f-9d57-4c55-b043-6eef9a65ac9a/1a01970ec-4957-45fa-a276-034b597b8452.png",
        description: "Diadema clásica en color lila con acabado suave. Perfecta para niñas de 2 a 8 años.",
        badge: "",
        colors: ["Lila", "Rosa"],
        rating: 4.9,
        reviews: 48
    },
    {
        id: 8,
        name: "Pack 3 Coleteros",
        price: 14.90,
        category: "scrunchies",
        image: "https://image.qwenlm.ai/public_source/983d250f-9d57-4c55-b043-6eef9a65ac9a/1a010c5c2-ff25-4485-846d-c6923d6e2938.png",
        description: "Pack de 3 coleteros de raso rosa, lila y blanco. Ideales para el colegio y el juego.",
        badge: "Pack",
        colors: ["Rosa", "Lila", "Blanco"],
        rating: 4.8,
        reviews: 89
    }
];

/* -------- Estado global de la aplicación -------- */
let cart = [];
let wishlist = [];
let selectedPayment = 'card';
let qvProductId = null;
let qvQuantity = 1;
let currentFilter = 'todos';
let currentSort = 'default';

/* -------- Inicialización -------- */
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    setupScrollAnimations();
    setupCounters();
    setupBackToTop();
    setupNavbarScroll();
});
