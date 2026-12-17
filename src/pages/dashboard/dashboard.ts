export class DashboardPage {
    private navigationId = 0;

    constructor() {
        this.init();
    }

    private init(): void {
        this.bindEvents();
        this.navigate('overview');
    }

    private async navigate(page: string): Promise<void> {
        const pages = [
            'overview',
            'stock',
            'analytics',
            'instagram'
        ];

        if (!pages.includes(page)) return;

        const currentNavigation = ++this.navigationId;

        const container = document.getElementById('dashboard-content');

        if (!container) return;

        try {

            const response = await fetch(
                `./pages/dashboard/sections/${page}/${page}.html`
            );

            if (!response.ok) {
                throw new Error(`Erro HTTP: ${response.status}`);
            }

            const html = await response.text();

            if (currentNavigation !== this.navigationId) return;

            container.innerHTML = html;

        } catch (error) {

            if (currentNavigation !== this.navigationId) return;

            console.error('Erro ao carregar seção:', error);

            container.textContent =
                'Não foi possível carregar esta seção.';
        }
    }

    private bindEvents(): void {
        const buttons = document.querySelectorAll<HTMLButtonElement>(
            '[data-dashboard-page]'
        );

        buttons.forEach(button => {

            button.addEventListener('click', () => {

                const page = button.dataset.dashboardPage;

                if (page) {
                    this.navigate(page);
                }
            });
        });
    }
}