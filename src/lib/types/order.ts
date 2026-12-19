import { OrderStatus } from "../enums/order.enum";
import { ProductSize } from "../enums/product.enum";
import { Product } from "./product";


export interface OrderItemInput {
    itemQuantity: number;
    itemPrice: number;
    productId: string;
    productSize: ProductSize;
    productColor: string;
    orderId?: string;
}

export interface Order {
    _id: string;
    orderTotal: number;
    orderDelivery: number;
    orderStatus: OrderStatus;
    createdAt: Date;
    updatedAt: Date;

    /**from Aggregate */
    orderItems: OrderItem[];
    productData: Product[];
}

export interface OrderItem {
    _id: string;
    itemQuantity: number;
    itemPrice: number;
    orderId: string;
    productId: string;
    productSize: ProductSize;
    productColor: string;
    itemStatus?: OrderStatus;
    itemCancelReason?: string;
    createdAt: Date;
    updatedAt: Date;

}


export interface OrderInquiry {
    page: number;
    limit: number;
    orderStatus: OrderStatus;
}

export interface OrderUpdateInput {
    orderId: string,
    orderStatus: OrderStatus
}

export interface OrderItemUpdateInput {
    orderItemId: string,
    itemCancelReason: string
}