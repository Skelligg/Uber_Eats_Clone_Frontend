import axios from "axios";
import type { Restaurant } from "../../model/restaurant/Restaurant.ts";

const BACKEND_URL: string = import.meta.env.VITE_BACKEND_URL;

export async function createRestaurant(restaurant: Restaurant): Promise<Restaurant> {
    const { data } = await axios.post<Restaurant>(
        `${BACKEND_URL}/api/restaurants`,
        restaurant
    );
    return data;
}

export async function getRestaurant(): Promise<Restaurant> {
    const { data } = await axios.get<Restaurant>(`${BACKEND_URL}/api/restaurants`);
    return data;
}