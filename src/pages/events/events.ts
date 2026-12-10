import { Event } from "../../interfaces/event.interface.js";
import { eventsData } from "../../data/events.data.js";

export class EventsPage {
    private eventsData: Event[] = eventsData;

    constructor() {
        this.init();
    }

    private init(): void {
        this.renderNextEvent();
        this.renderGallery();
        this.bindEvents();
    }

    private renderNextEvent(): void {
        // Renderiza o próximo evento
    }

    private renderGallery(): void {
        // Renderiza as capas dos álbuns
    }

    private openAlbum(eventId: string): void {
        // Localiza o evento e exibe suas fotos
    }

    private closeAlbum(): void {
        // Fecha o dialog
    }

    private bindEvents(): void {
        // Configura os cliques
    }
}