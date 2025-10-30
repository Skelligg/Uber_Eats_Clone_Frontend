import axios from "axios";
import type { RestaurantProjection } from "../../model/customer/RestaurantProjection.ts";
import type {PublishedDish} from "../../model/customer/PublishedDish.ts";
const BACKEND_URL: string = import.meta.env.VITE_BACKEND_URL

export async function fetchRestaurants(params?: { cuisineType?: string; priceRange?: string }) {
    const {data} = await axios.get<RestaurantProjection[]>(`${BACKEND_URL}/api/customers/restaurants`, { params });
    return data;
}

export async function fetchRestaurantDishes(restaurantId: string) {
    const { data } = await axios.get<PublishedDish[]>(`${BACKEND_URL}/api/customers/restaurants/${restaurantId}/dishes`);
    return data;
}