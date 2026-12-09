export enum DrinkCategory {
    ALCOHOL = 'alcohol',
    NON_ALCOHOL = 'non-alcohol',
    SHOTS = 'shots',
    SPECIAL = 'special'
}

export interface Drink {
    _id?: string;
    name?: string;
    description?: string;
    price?: number;
    image?: string;
    category?: DrinkCategory;
}