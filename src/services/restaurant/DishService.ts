import axios from "axios";
import type { Dish } from "../../model/restaurant/Dish";
const BACKEND_URL: string = import.meta.env.VITE_BACKEND_URL

export async function fetchDishes(foodMenuId: string) {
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

    export async function applyPendingDishes(foodMenuId: string) {
        const {data} = await axios.post(
            `${BACKEND_URL}/api/foodmenus/${foodMenuId}/dishes/apply-pending`
        );
        return data;
}

export async function scheduleDishes(scheduleData: {
    restaurantId: string;
    dishIds: string[];
    publicationTime: string;
    stateToBecome: "PUBLISHED" | "UNPUBLISHED";
}) {
    const { data } = await axios.patch(`${BACKEND_URL}/api/foodmenus/dishes/schedule`, scheduleData);
    return data;
}


export async function markDishOutOfStock(foodMenuId: string, dishId: string) {
    const response = await axios.patch(`${BACKEND_URL}/api/foodmenus/${foodMenuId}/dishes/${dishId}/out-of-stock`);
    return response.data;
}

export async function markDishAvailable(foodMenuId: string, dishId: string) {
    const response = await axios.patch(`${BACKEND_URL}/api/foodmenus/${foodMenuId}/dishes/${dishId}/available`);
    return response.data;
}