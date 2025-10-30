import axios from "axios";
import type { CreateOrderRequest } from "../../model/customer/orderRequest/OrderRequest.ts";
import type { OrderDto } from "../../model/customer/orderDto/OrderDto.ts";
import type { OrderPaidDto } from "../../model/customer/orderDto/OrderPaidDto.ts";

const BACKEND_URL: string = import.meta.env.VITE_BACKEND_URL;

export async function createOrder(request: CreateOrderRequest) {
    const { data } = await axios.post<OrderDto>(`${BACKEND_URL}/api/orders`, request);
    return data;
}

export async function createPaymentSession(orderId: string) {
    const { data } = await axios.post<{ checkoutUrl: string }>(
        `${BACKEND_URL}/api/payments/order/${orderId}`
    );
    return data;
}

export async function getOrder(orderId: string): Promise<OrderPaidDto> {
    const { data } = await axios.get<OrderPaidDto>(`${BACKEND_URL}/api/orders/${orderId}`);
    return data;
}

export async function verifyPayment(orderId: string, sessionId: string): Promise<OrderPaidDto> {
    const { data } = await axios.get<OrderPaidDto>(
        `${BACKEND_URL}/api/payments/order/${orderId}/verify/${sessionId}`
    );
    return data;
}