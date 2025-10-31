import type {Day} from "../restaurant/Restaurant.ts";

export interface RestaurantProjection {
    restaurantId: string;
    name: string;
    cuisineType: string;
    city: string;
    country: string;
    pictures: string[];
    minPrepTime: number;
    maxPrepTime: number;
    emailAddress: string;
    openingTime: string;
    closingTime: string;
    openDays: Day[];
}