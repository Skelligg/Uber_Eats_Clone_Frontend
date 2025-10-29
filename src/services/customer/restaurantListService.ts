import axios from "axios";
import type { Restaurant } from "../../model/customer/Restaurant.ts";
const BACKEND_URL: string = import.meta.env.VITE_BACKEND_URL

export async function fetchRestaurants(params?: { cuisineType?: string; onlyOpen?: boolean }) {
    const {data} = await axios.get<Restaurant[]>(`${BACKEND_URL}/api/customers/restaurants`, { params });
    return data;
}
