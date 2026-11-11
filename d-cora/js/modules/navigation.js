/**
 * Módulo de navegación: gestiona el desplazamiento suave (smooth scroll)
 * utilizando delegación de eventos.
 */
export function initSmoothNavigation(containerSelector = '.navbar__links') {
    const navContainer = document.querySelector(containerSelector);
    if (!navContainer) return;

    navContainer.addEventListener('click', (event) => {
        const button = event.target.closest('.btn-nav[data-target]');
        if (!button) return;

        const targetId = button.dataset.target;
        if (!targetId) return;

        const targetSection = document.getElementById(targetId);
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
}