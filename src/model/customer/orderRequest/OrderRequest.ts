import type { AddressRequest } from "./AddressRequest.ts";
import type { OrderLineRequest } from "./OrderLineRequest.ts";

export interface CreateOrderRequest {
    restaurantId: string;
    lines: OrderLineRequest[];
    totalPrice: number;
    customerName: string;
    customerEmail: string;
    deliveryAddress: AddressRequest;
    placedAt: string; // ISO string from LocalDateTime.now()
}
