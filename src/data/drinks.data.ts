import { Drink, DrinkCategory } from "../interfaces/drink.interface.js";

export const drinksData: Drink[] = [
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
