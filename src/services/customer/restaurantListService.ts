import axios from "axios";
import type { Restaurant } from "../../model/customer/Restaurant.ts";

export async function fetchRestaurants(params?: { cuisineType?: string; onlyOpen?: boolean }) {
    const response = await axios.get<Restaurant[]>("/api/customers/restaurants", { params });
    return response.data;
}
