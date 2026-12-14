import { Drink, DrinkCategory } from '../../interfaces/drink.interface.js'
import { drinksData } from '../../data/drinks.data.js'

export class DrinksPage {

    private drinksData: Drink[] = drinksData;

    constructor() {
        this.init();
    }

    private init(): void {
        this.bindEvents();
        this.renderDrinks(DrinkCategory.ALCOHOL);
    }

    public bindEvents(): void {

        const buttons =
            document.querySelectorAll<HTMLButtonElement>(
                '.drinks-nav button'
            );

        buttons.forEach(button => {

            button.addEventListener('click', () => {

                const category =
                    button.dataset.category as DrinkCategory;

                if (!Object.values(DrinkCategory).includes(category)) {
                    return;
                }

                buttons.forEach(btn => {
                    btn.classList.remove('active');
                });

                button.classList.add('active');

                this.renderDrinks(category);
            });

        });
    }

    public renderDrinks(category: DrinkCategory): void {

        const container =
            document.getElementById('drinks-list');

        if (!container) return;

        const filteredDrinks = this.drinksData
            .filter(drink => drink.category === category);

        if (filteredDrinks.length === 0) {
            container.textContent =
                'Nenhuma bebida cadastrada nesta categoria.';
            return;
        }

        container.replaceChildren();

        filteredDrinks.forEach(drink => {
            const card = document.createElement('article');
            card.className = 'drink-card';

            const image: HTMLImageElement = document.createElement('img');
            image.src = drink.image ?? '';
            image.alt = drink.name ?? '';
            image.loading = 'lazy';

            const info = document.createElement('div');
            info.className = 'drink-card__info';

            const title = document.createElement('h3');
            title.textContent = drink.name ?? '';

            const description = document.createElement('p');
            description.textContent = drink.description ?? '';

            const price = document.createElement('strong');
            price.textContent = drink.price?.toLocaleString('pt-BR', {
                style: 'currency',
                currency: 'BRL'
            }) ?? '';

            info.append(title, description, price);
            card.append(image, info);
            container.append(card);
        });
    }
}