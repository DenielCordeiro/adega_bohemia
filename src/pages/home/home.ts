import { Events } from "../../interfaces/events.interface.js";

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
        this.renderEvents();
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
}