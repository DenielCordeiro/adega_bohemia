import {Drink, DrinkCategory} from '../../interfaces/drink.interface.js'

export class Drinks {

    private drinksData: Drink[] = [
        {
            _id: '1',
            name: 'Caipirinha',
            description: 'Limão, açúcar, gelo e cachaça.',
            price: 18,
            image: 'https://picsum.photos/id/431/400/300',
            category: DrinkCategory.ALCOHOL
        },
        {
            _id: '2',
            name: 'Mojito',
            description: 'Hortelã, limão, rum e água com gás.',
            price: 24,
            image: 'https://picsum.photos/id/292/400/300',
            category: DrinkCategory.ALCOHOL
        },
        {
            _id: '3',
            name: 'Drink Tropical',
            description: 'Frutas tropicais e água com gás.',
            price: 16,
            image: 'https://picsum.photos/id/1060/400/300',
            category: DrinkCategory.NON_ALCOHOL
        },
        {
            _id: '4',
            name: 'Dose de Whisky',
            description: 'Dose individual de whisky.',
            price: 22,
            image: 'https://picsum.photos/id/326/400/300',
            category: DrinkCategory.SHOTS
        },
        {
            _id: '5',
            name: 'Especial Bohemia',
            description: 'Uma combinação exclusiva da casa.',
            price: 28,
            image: 'https://picsum.photos/id/429/400/300',
            category: DrinkCategory.SPECIAL
        }
    ];

    constructor() {
        this.init();
    }

    private init(): void {
        this.bindEvents();
        this.renderDrinks(DrinkCategory.ALCOHOL);
    }

    private bindEvents(): void {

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

    private renderDrinks(category: DrinkCategory): void {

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