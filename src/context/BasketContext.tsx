import { createContext, useContext, useState, useEffect } from "react";
import type { ReactNode } from "react";
import type { PublishedDish } from "../model/customer/PublishedDish";

export interface BasketItem {
    dish: PublishedDish;
    quantity: number;
    restaurantId: string;
}

interface BasketContextType {
    items: BasketItem[];
    addItem: (dish: PublishedDish, quantity: number) => void;
    removeItem: (dishId: string) => void;
    clear: () => void;
    totalItems: number;
    totalPrice: number;
    restaurantId: string;
}

const BasketContext = createContext<BasketContextType | undefined>(undefined);

export const BasketProvider = ({
                                   children,
                                   restaurantId: initialRestaurantId,
                               }: {
    children: ReactNode;
    restaurantId: string; // now required
}) => {
    const [items, setItems] = useState<BasketItem[]>(() => {
        const saved = localStorage.getItem("basket");
        return saved ? JSON.parse(saved) : [];
    });

    const [restaurantId] = useState<string>(initialRestaurantId);

    // Persist basket & restaurantId
    useEffect(() => {
        localStorage.setItem("basket", JSON.stringify(items));
        localStorage.setItem("basketRestaurantId", restaurantId);
    }, [items, restaurantId]);

    // Clear basket if restaurantId changes externally (unlikely, but safe)
    useEffect(() => {
        const savedRestaurantId = localStorage.getItem("basketRestaurantId");
        if (savedRestaurantId && savedRestaurantId !== restaurantId) {
            setItems([]);
        }
    }, [restaurantId]);

    const addItem = (dish: PublishedDish, quantity: number) => {
        setItems((prev) => {
            const existing = prev.find((i) => i.dish.dishId === dish.dishId);
            if (existing) {
                return prev.map((i) =>
                    i.dish.dishId === dish.dishId
                        ? { ...i, quantity: Math.min(19, i.quantity + quantity) }
                        : i
                );
            }
            return [...prev, { dish, quantity, restaurantId }];
        });
    };

    const removeItem = (dishId: string) =>
        setItems((prev) => prev.filter((i) => i.dish.dishId !== dishId));

    const clear = () => {
        setItems([]);
        localStorage.removeItem("basket");
        localStorage.removeItem("basketRestaurantId");
    };

    const totalItems = items.reduce((acc, i) => acc + i.quantity, 0);
    const totalPrice = items.reduce((acc, i) => acc + i.dish.price * i.quantity, 0);

    return (
        <BasketContext.Provider
            value={{
                items,
                addItem,
                removeItem,
                clear,
                totalItems,
                totalPrice,
                restaurantId,
            }}
        >
            {children}
        </BasketContext.Provider>
    );
};

export const useBasket = () => {
    const context = useContext(BasketContext);
    if (!context) {
        throw new Error("useBasket must be used within a BasketProvider");
    }
    return context;
};
