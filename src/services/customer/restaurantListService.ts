import axios from "axios";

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

export async function fetchRestaurants(params?: { cuisineType?: string; onlyOpen?: boolean }) {
    const response = await axios.get<Restaurant[]>("/api/customers/restaurants", { params });
    return response.data;
}
