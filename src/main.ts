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

handleRoute();