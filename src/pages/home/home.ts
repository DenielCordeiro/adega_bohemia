import { navigate, Routes } from '../../router.js';
import { Event } from "../../interfaces/event.interface.js";
import { eventsData } from "../../data/events.data.js";

export class HomePage {
    private eventsData: Event[] = eventsData;

    constructor() {
        this.init();
    }

    private init(): void {
        this.renderEvents();
        this.openMenu();
    }

    public renderEvents(): void {
        const container = document.getElementById('carousel');

        if (!container) {
            return;
        }

        container.innerHTML = this.eventsData
            .map(event => `<img src="${event.image}" alt="${event.title}">`)
            .join('');
    }

    public openMenu(): void {
        document.querySelector('.open-menu-button')?.addEventListener('click', () => {
            window.location.hash = '#drinks';
            navigate(Routes.DRINKS);
        });
    }
}