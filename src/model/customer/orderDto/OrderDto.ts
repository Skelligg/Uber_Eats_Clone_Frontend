import type { OrderLineDto } from "./OrderLineDto";
import type { AddressDto } from "./AddressDto";

export interface OrderDto {
    orderId: string;
    restaurantId: string;
    lines: OrderLineDto[];
    totalPrice: number;
    customerName: string;
    customerEmail: string;
    deliveryAddress: AddressDto;
    placedAt: string; // ISO date
    orderStatus: string;
}
