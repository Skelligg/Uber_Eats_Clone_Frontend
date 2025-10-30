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
    restaurantId: string | null;
}

const BasketContext = createContext<BasketContextType | undefined>(undefined);

export const BasketProvider = ({ children }: { children: ReactNode }) => {
    // ✅ Load both basket and restaurantId from localStorage immediately
    const [items, setItems] = useState<BasketItem[]>(() => {
        const saved = localStorage.getItem("basket");
        return saved ? JSON.parse(saved) : [];
    });

    const [restaurantId, setRestaurantId] = useState<string | null>(() => {
        return localStorage.getItem("basketRestaurantId");
    });

    // ✅ Keep basket + restaurantId in sync with localStorage
    useEffect(() => {
        localStorage.setItem("basket", JSON.stringify(items));
        if (restaurantId) {
            localStorage.setItem("basketRestaurantId", restaurantId);
        } else {
            localStorage.removeItem("basketRestaurantId");
        }
    }, [items, restaurantId]);

    const addItem = (dish: PublishedDish, quantity: number) => {
        setItems((prev) => {
            // If basket belongs to a different restaurant → reset it
            if (restaurantId && restaurantId !== dish.foodMenuId) {
                localStorage.removeItem("basket");
                localStorage.removeItem("basketRestaurantId");
                setRestaurantId(dish.foodMenuId);
                return [{ dish, quantity, restaurantId: dish.foodMenuId }];
            }

            // If basket empty, set the restaurantId
            if (!restaurantId) {
                setRestaurantId(dish.foodMenuId);
            }

            // If dish already exists, just increment
            const existing = prev.find((i) => i.dish.dishId === dish.dishId);
            if (existing) {
                return prev.map((i) =>
                    i.dish.dishId === dish.dishId
                        ? { ...i, quantity: Math.min(19, i.quantity + quantity) }
                        : i
                );
            }

            // Otherwise, add as new item
            return [...prev, { dish, quantity, restaurantId: dish.foodMenuId }];
        });
    };

    const removeItem = (dishId: string) =>
        setItems((prev) => prev.filter((i) => i.dish.dishId !== dishId));

    const clear = () => {
        setItems([]);
        setRestaurantId(null);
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
