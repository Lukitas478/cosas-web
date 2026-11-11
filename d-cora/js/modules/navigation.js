/**
 * Módulo de navegación responsive y desplazamiento suave.
 */
export function initNavigation() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');

    // Manejo del menú hamburguesa en móviles
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('is-open');
            navToggle.classList.toggle('is-active');
            navToggle.setAttribute('aria-expanded', String(isOpen));
        });
    }

    // Delegación de eventos para scroll suave
    document.addEventListener('click', (event) => {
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

            // Si el menú móvil estaba abierto, se cierra al clickear
            if (navMenu && navMenu.classList.contains('is-open')) {
                navMenu.classList.remove('is-open');
                navToggle?.classList.remove('is-active');
                navToggle?.setAttribute('aria-expanded', 'false');
            }
        }
    });
}