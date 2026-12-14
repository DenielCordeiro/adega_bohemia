import { HomePage } from "./pages/home/home.js";
import { DrinksPage } from "./pages/drinks/drinks.js";
import { EventsPage } from "./pages/events/events.js";
import { DashboardPage } from "./pages/dashboard/dashboard.js";

export enum Routes {
    HOME = 'home',
    USERS = 'users',
    DRINKS = 'drinks',
    EVENTS = 'events',
    DASHBOARD = 'dashboard'
}

export async function navigate(page: Routes) {

    const response =
        await fetch(`./pages/${page}/${page}.html`);

    const html =
        await response.text();

    const app =
        document.getElementById('app');

    if (app) {
        app.innerHTML = html;
    }

    switch (page) {
        case Routes.HOME:
            new HomePage();
            break;
        
        case Routes.DRINKS:
            new DrinksPage();
            break;

        case Routes.EVENTS:
            new EventsPage();
            break;

        case Routes.DASHBOARD:
            new DashboardPage();
            break;

        default: 
            new HomePage();
            break;
    }
}