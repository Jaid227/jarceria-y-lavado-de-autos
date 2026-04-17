// Interacciones para la tienda comunitaria - Jarcería y Lavado de Autos

document.addEventListener('DOMContentLoaded', () => {
    console.log('🛒 Tienda Jarcería & Servicios de Lavado de Autos - Atendido por Francisco');

    // Efecto sutil en tarjetas de productos
    const productCards = document.querySelectorAll('.producto-card');
    productCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transition = 'all 0.2s ease';
        });
    });

    // Efecto sutil en tarjetas de servicios
    const serviceCards = document.querySelectorAll('.servicio-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transition = 'all 0.2s ease';
        });
    });

    // Botón único de WhatsApp - seguimiento
    const waBtn = document.querySelector('.btn-whatsapp');
    if (waBtn) {
        waBtn.addEventListener('click', () => {
            console.log('📱 Click a WhatsApp - Contacto con Francisco (número: 5641111051)');
        });
    }

    // Tooltip para el enlace de mapa
    const mapLink = document.querySelector('.map-link');
    if(mapLink){
        mapLink.setAttribute('title', 'Abrir ubicación exacta en Google Maps - Tienda Don Francisco');
    }

    console.log('✅ Página lista | Servicios de lavado disponibles | Catálogo completo | Visítanos en Maps');
});