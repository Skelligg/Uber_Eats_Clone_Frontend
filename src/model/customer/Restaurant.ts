export interface Restaurant {
    restaurantId: string;
    name: string;
    cuisineType: string;
    city: string;
    country: string;
    pictures: string[];
    minPrepTime: number;
    maxPrepTime: number;
    emailAddress: string;
}