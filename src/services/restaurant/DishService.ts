import axios from "axios";
import type { Dish } from "../../model/restaurant/Dish";

export async function fetchDishes(foodMenuId: string = "11111111-1111-1111-1111-111111111111") {
    const response = await axios.get<Dish[]>(`/api/foodmenus/${foodMenuId}/dishes`);
    return response.data;
}

export async function addDish(dishData: any)  {
    const response = await axios.post(`/api/foodmenus/dishes`, dishData);
    return response.data;
}

export async function publishDish(restaurantId: string, dishId: string) {
    const response = await axios.patch(`/api/foodmenus/${restaurantId}/dishes/${dishId}/publish`);
    return response.data;
}

export async function unpublishDish(restaurantId: string, dishId: string) {
    const response = await axios.patch(`/api/foodmenus/${restaurantId}/dishes/${dishId}/unpublish`);
    return response.data;
}

export async function saveDishDraft(restaurantId:string, dishId: string, draftData: any) {
    const response = await axios.patch(
        `/api/foodmenus/${restaurantId}/dishes/${dishId}`,
        draftData
    );
    return response.data;
}