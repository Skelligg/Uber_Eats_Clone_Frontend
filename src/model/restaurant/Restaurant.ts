import type { DAYS} from "../../constants/DaysConst.ts";
import type {CUISINE_TYPES} from "../../constants/RestaurantFiltering.ts";

export type Day = typeof DAYS[number];
export type CuisineType = typeof CUISINE_TYPES[number];

export interface Address {
    street: string;
    number: string;
    postalCode: string;
    city: string;
    country: string;
}

export interface Restaurant {
    id: string;
    name: string;
    address: Address;
    emailAddress: string;
    pictureList: string[];
    cuisineType: CuisineType;
    minPrepTime: number;
    maxPrepTime: number;
    openingTime: string;
    closingTime: string;
    openDays: Day[];
}
