import { Events } from "../../interfaces/events.interface.js";
import { navigate, Routes } from '../../router.js';

export class Home {
    eventsData: Events[] = [
        {
            _id: '1',
            title: 'Evento 1',
            image: 'https://picsum.photos/id/1060/400/250'
        },
        {
            _id: '2',
            title: 'Evento 2',
            image: 'https://picsum.photos/id/292/400/250'
        },
        {
            _id: '3',
            title: 'Evento 3',
            image: 'https://picsum.photos/id/431/400/250'
        }
    ]; 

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