import { navigate, Routes } from './router.js';

window.addEventListener('hashchange', handleRoute);

function handleRoute(): void {

    const hash = window.location.hash.replace('#', '');

    switch (hash) {

        case Routes.DRINKS:
            navigate(Routes.DRINKS);
            break;

        case Routes.USERS:
            navigate(Routes.USERS);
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