export interface DishVersion {
    name: string;
    description: string;
    price: number;
    pictureUrl: string;
    tags: string;
    dishType: string;
}

export interface Dish {
    dishId: string;
    publishedVersion?: DishVersion | null;
    draftVersion?: DishVersion | null;
    state: "PUBLISHED" | "DRAFT" | "OUT_OF_STOCK";
    scheduledPublishTime?: string | null;
    scheduledToBecomeState?: string | null;
}
