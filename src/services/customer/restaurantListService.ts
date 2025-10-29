import axios from "axios";
import type { RestaurantProjection } from "../../model/customer/RestaurantProjection.ts";
const BACKEND_URL: string = import.meta.env.VITE_BACKEND_URL

export async function fetchRestaurants(params?: { cuisineType?: string; onlyOpen?: boolean }) {
    const {data} = await axios.get<RestaurantProjection[]>(`${BACKEND_URL}/api/customers/restaurants`, { params });
    return data;
}
