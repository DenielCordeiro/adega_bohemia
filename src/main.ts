import { navigate, Routes } from './router.js';

window.addEventListener('hashchange', handleRoute);

function handleRoute(): void {

    const hash = window.location.hash.replace('#', '');

    switch (hash) {
        case Routes.HOME:
            navigate(Routes.HOME);
            break;

        case Routes.DRINKS:
            navigate(Routes.DRINKS);
            break;

        case Routes.EVENTS:
            navigate(Routes.EVENTS);
            break;

        case Routes.DASHBOARD:
            navigate(Routes.DASHBOARD);
            break;

        default:
            navigate(Routes.HOME);
            break;
    }
}

function initMobileNavigation(): void {

    const header = document.getElementById('header');
    const toggle = document.getElementById('nav-toggle');
    const overlay = document.getElementById('nav-overlay');
    const links = document.getElementById('nav-links');

    if (!header || !toggle || !overlay || !links) return;

    const openMenu = (): void => {
        header.classList.add('nav--open');

        toggle.setAttribute('aria-expanded', 'true');
        toggle.setAttribute('aria-label', 'Fechar menu');
    };

    const closeMenu = (): void => {
        header.classList.remove('nav--open');

        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Abrir menu');
    };

    toggle.addEventListener('click', () => {

        const isOpen = header.classList.contains('nav--open');

        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    overlay.addEventListener('click', closeMenu);

    links.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {

        if (event.key === 'Escape') {
            closeMenu();
        }
    });

    window.matchMedia('(min-width: 1200px)')
        .addEventListener('change', (event) => {

            if (event.matches) {
                closeMenu();
            }
        });
}

initMobileNavigation();
handleRoute();