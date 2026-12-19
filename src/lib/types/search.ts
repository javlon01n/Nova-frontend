import { ProductSize } from "../enums/product.enum";

export interface CartItem {
    _id: string;
    name: string;
    price: number;
    quantity: number;
    image: string;
    size: ProductSize;
    color: string;
    colorHex: string;
    maxStock: number;
}