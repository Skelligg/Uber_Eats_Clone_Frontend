import axios from "axios";
import type { Order } from "../../model/restaurant/Order";

const BACKEND_URL: string = import.meta.env.VITE_BACKEND_URL;

export async function fetchOrders(restaurantId: string) {
    const { data } = await axios.get<Order[]>(`${BACKEND_URL}/api/restaurants/${restaurantId}/orders`);
    return data;
}

export async function acceptOrder(orderId: string) {
    const { data } = await axios.patch(`${BACKEND_URL}/api/restaurants/orders/${orderId}/accept`);
    return data;
}

export async function rejectOrder(orderId: string, reason: string) {
    const { data } = await axios.patch(
        `${BACKEND_URL}/api/restaurants/orders/${orderId}/reject`,
        { reason },
        { headers: { "Content-Type": "application/json" } }
    );
    return data;
}

export async function markOrderReadyForPickup(orderId: string) {
    const { data } = await axios.patch(`${BACKEND_URL}/api/restaurants/orders/${orderId}/readyforpickup`);
    return data;
}
