import type { OrderLine } from "./OrderLine";

export interface Order {
    orderId: string;

    street: string;
    number: string;
    postalCode: string;
    city: string;
    country: string;

    totalPrice: number;
    placedAt: string;

    status: string;
    rejectionReason?: string;

    acceptedAt?: string;
    readyAt?: string;
    rejectedAt?: string;
    pickedUpAt?: string;
    deliveredAt?: string;

    lines: OrderLine[];
}
