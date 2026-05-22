/* ============================================
   forms.js
   Formularios (contacto, newsletter), validaciones
   y notificaciones tipo Toast
   ============================================ */

/* -------- Notificación Toast -------- */
function showToast(title, message) {
    const toast = document.getElementById('toast');
    document.getElementById('toastTitle').textContent = title;
    document.getElementById('toastMessage').textContent = message;
    toast.classList.remove('hidden');
    setTimeout(() => toast.classList.add('hidden'), 3000);
}

/* -------- Formulario de contacto -------- */
function handleContact(e) {
    e.preventDefault();
    showToast('¡Mensaje Enviado! ✉️', 'Te responderemos lo antes posible');
    e.target.reset();
}

/* -------- Formulario de newsletter -------- */
function handleNewsletter(e) {
    e.preventDefault();
    showToast('¡Suscripción Completada! 🎉', 'Descuento del 10% enviado a tu email');
    e.target.reset();
}

/* -------- Formato del número de tarjeta -------- */
function formatCardNumber(input) {
    let value = input.value.replace(/\D/g, '');
    value = value.replace(/(.{4})/g, '$1 ').trim();
    input.value = value;
}

/* -------- Formato de la fecha de caducidad (MM/AA) -------- */
function formatExpiry(input) {
    let value = input.value.replace(/\D/g, '');
    if (value.length >= 2) value = value.substring(0, 2) + '/' + value.substring(2);
    input.value = value;
}
