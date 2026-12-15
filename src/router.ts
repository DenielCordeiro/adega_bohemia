import { HomePage } from "./pages/home/home.js";
import { DrinksPage } from "./pages/drinks/drinks.js";
import { EventsPage } from "./pages/events/events.js";
import { DashboardPage } from "./pages/dashboard/dashboard.js";

export enum Routes {
    HOME = 'home',
    DRINKS = 'drinks',
    EVENTS = 'events',
    DASHBOARD = 'dashboard'
}

let navigationId = 0;

export async function navigate(page: Routes): Promise<void> {

    const currentNavigation = ++navigationId;

    const validRoutes = Object.values(Routes);

    if (!validRoutes.includes(page)) {
        page = Routes.HOME;
    }

    try {

        const response = await fetch( `./pages/${page}/${page}.html` );

        if (!response.ok) {
            throw new Error(
                `Erro ao carregar ${page}: ${response.status}`
            );
        }

        const html = await response.text();

        if (currentNavigation !== navigationId) {
            return;
        }

        const app = document.getElementById('app');

        if (!app) {
            console.error("Elemento #app não encontrado.");
            return;
        }

        app.innerHTML = html;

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
        }

    } catch (error) {

        if (currentNavigation !== navigationId) {
            return;
        }

        console.error("Erro na navegação:", error);

        const app = document.getElementById('app');

        if (app) {
            app.textContent = "Não foi possível carregar a página. Tente novamente.";
        }
    }
}