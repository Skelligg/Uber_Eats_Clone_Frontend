import axios from "axios";
import type { Dish } from "../../model/restaurant/Dish";
const BACKEND_URL: string = import.meta.env.VITE_BACKEND_URL

export async function fetchDishes(foodMenuId: string = "11111111-1111-1111-1111-111111111111") {
    const {data} = await axios.get<Dish[]>(`${BACKEND_URL}/api/foodmenus/${foodMenuId}/dishes`);
    return data;
}

export async function addDish(dishData: any)  {
    const {data} = await axios.post(`${BACKEND_URL}/api/foodmenus/dishes`, dishData);
    return data;
}

export async function publishDish(restaurantId: string, dishId: string) {
    const {data} = await axios.patch(`${BACKEND_URL}/api/foodmenus/${restaurantId}/dishes/${dishId}/publish`);
    return data;
}

export async function unpublishDish(restaurantId: string, dishId: string) {
    const {data} = await axios.patch(`${BACKEND_URL}/api/foodmenus/${restaurantId}/dishes/${dishId}/unpublish`);
    return data;
}

export async function saveDishDraft(restaurantId:string, dishId: string, draftData: any) {
    const {data} = await axios.patch(
        `${BACKEND_URL}/api/foodmenus/${restaurantId}/dishes/${dishId}`,
        draftData
    );
    return data;
}