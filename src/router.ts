import { Home } from "./pages/home/home.js";
import { Drinks } from "./pages/drinks/drinks.js";

export enum Routes {
    HOME = 'home',
    USERS = 'users',
    DRINKS = 'drinks',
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
            new Home();
            break;
        
        case Routes.DRINKS:
            new Drinks();
            break;

        default: 
            new Home();
            break;
    }
}