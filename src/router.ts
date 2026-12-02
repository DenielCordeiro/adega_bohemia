export enum Routes {
    HOME = 'home',
    USERS = 'users',
    PRODUCTS = 'products',
    CART = 'cart',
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
}