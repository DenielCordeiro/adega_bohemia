import type { Event } from "../../interfaces/event.interface.js";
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

    private formatDate(date: string): string {
        const [year, month, day] = date.split('-');
        return `${day}/${month}/${year}`;
    }

    private cloneTemplate(id: string): DocumentFragment | null {
        const template = document.getElementById(id);

        if (!(template instanceof HTMLTemplateElement)) {
            return null;
        }

        return template.content.cloneNode(true) as DocumentFragment;
    }

    private renderNextEvent(): void {
        const container = document.getElementById('event-highlight');

        if (!container) return;

        const today = new Date();

        const todayString = [
            today.getFullYear(),
            String(today.getMonth() + 1).padStart(2, '0'),
            String(today.getDate()).padStart(2, '0')
        ].join('-');

        const nextEvent = this.eventsData
            .filter(event => typeof event.date === 'string' && event.date >= todayString)
            .sort((a, b) => typeof a.date === 'string' && typeof b.date === 'string' ? a.date.localeCompare(b.date) : 0)[0];

        if (!nextEvent) {
            container.textContent = 'Nenhum evento programado no momento.';
            return;
        }

        const fragment = this.cloneTemplate('next-event-template');
        if (!fragment) return;

        const image = fragment.querySelector<HTMLImageElement>('.next-event-image');
        const title = fragment.querySelector<HTMLElement>('.next-event-title');
        const date = fragment.querySelector<HTMLElement>('.next-event-date');
        const description = fragment.querySelector<HTMLElement>('.next-event-description');

        if (!image || !title || !date || !description) return;

        image.src = nextEvent.image ?? '';
        image.alt = nextEvent.title ?? '';

        title.textContent = nextEvent.title ?? '';
        date.textContent = nextEvent.date ? this.formatDate(nextEvent.date) : '';
        description.textContent = nextEvent.description ?? '';

        container.replaceChildren(fragment);
    }

    private renderGallery(): void {
        const container = document.getElementById('events-gallery');
        if (!container) return;

        const today = new Date();
        const todayString = [
            today.getFullYear(),
            String(today.getMonth() + 1).padStart(2, '0'),
            String(today.getDate()).padStart(2, '0')
        ].join('-');

        const pastEvents = this.eventsData
            .filter(event => typeof event.date === 'string' && event.date < todayString)
            .sort((a, b) => typeof b.date === 'string' && typeof a.date === 'string' ? b.date.localeCompare(a.date) : 0);

        container.replaceChildren();

        for (const event of pastEvents) {

            const fragment = this.cloneTemplate('event-card-template');
            if (!fragment) continue;

            const card = fragment.querySelector<HTMLButtonElement>('.event-card');
            const image = fragment.querySelector<HTMLImageElement>('.event-card-image');
            const title = fragment.querySelector<HTMLElement>('.event-card-title');
            const date = fragment.querySelector<HTMLElement>('.event-card-date');

            if (!card || !image || !title || !date) continue;

            card.dataset.eventId = event._id;

            image.src = event.image ?? '';
            image.alt = event.title ?? '';
            title.textContent = event.title ?? '';

            date.textContent = event.date ? this.formatDate(event.date) : '';

            container.appendChild(fragment);
        }
    }

    private openAlbum(eventId: string): void {
        const event = this.eventsData.find(
            item => item._id === eventId
        );

        if (!event) return;

        const dialog = document.getElementById('event-dialog');
        const title = document.getElementById('dialog-event-title');
        const date = document.getElementById('dialog-event-date');
        const photos = document.getElementById('dialog-event-photos');

        if (!(dialog instanceof HTMLDialogElement) ||
            !title || !date || !photos) return;

        title.textContent = event.title ?? '';
        date.textContent = event.date ? this.formatDate(event.date) : '';

        photos.replaceChildren();

        for (const photo of event.photos ?? []) {

            const fragment = this.cloneTemplate('event-photo-template');
            if (!fragment) continue;

            const image = fragment.querySelector<HTMLImageElement>('.event-photo');
            if (!image) continue;

            image.src = photo;
            image.alt = `Fotografia do evento ${event.title}`;

            photos.appendChild(fragment);
        }

        dialog.showModal();
    }

    private closeAlbum(): void {

        const dialog = document.getElementById('event-dialog');

        if (dialog instanceof HTMLDialogElement) {
            dialog.close();
        }
    }

    private bindEvents(): void {

        const gallery = document.getElementById('events-gallery');

        gallery?.addEventListener('click', (event) => {

            if (!(event.target instanceof Element)) return;

            const card = event.target.closest<HTMLElement>('[data-event-id]');
            const eventId = card?.dataset.eventId;

            if (eventId) {
                this.openAlbum(eventId);
            }
        });

        const closeButton = document.getElementById('close-event-dialog');

        closeButton?.addEventListener('click', () => {
            this.closeAlbum();
        });
    }
}