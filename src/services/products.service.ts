export class ProductsService {
    static async getAll() {
        const response = await fetch(
            'SUA_WEBAPP_URL?action=users'
        );

        return response.json();
    }
}