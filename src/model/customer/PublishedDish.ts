export interface PublishedDish {
    dishId: string;
    foodMenuId: string;
    name: string;
    description: string;
    price: number;
    pictureUrl?: string;
    tags: string;
    dishType: string;
    dishState: string;
}
