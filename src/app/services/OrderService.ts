import axios from "axios";
import { serverApi } from "../../lib/config";

import { CartItem } from "../../lib/types/search";
import {
    Order,
    OrderInquiry,
    OrderItem,
    OrderItemInput,
    OrderItemUpdateInput,
    OrderUpdateInput,
} from "../../lib/types/order";

class OrderService {
    private readonly path: string;

    constructor() {
        this.path = serverApi;
    }

    public async createOrder(input: CartItem[]): Promise<Order> {
        try {

            const orderItems: OrderItemInput[] = input.map((cartItem: CartItem) => {
                return {
                    itemQuantity: cartItem.quantity,
                    itemPrice: cartItem.price,
                    productId: cartItem._id,
                    productSize: cartItem.size,
                    productColor: cartItem.color,
                };
            });




            const url = `${this.path}/order/create`;
            const result = await axios.post(url, orderItems, {
                withCredentials: true,
            });

            console.log("createOrder:", result);
            return result.data;
        } catch (err) {
            console.log("Error. createOrder:", err);
            throw err;
        }
    }

    public async getMyOrders(input: OrderInquiry): Promise<Order[]> {
        try {
            // axios.defaults.withCredentials = true;


            const url = `${this.path}/order/all`;
            const query = `?page=${input.page}&limit=${input.limit}&orderStatus=${input.orderStatus}`;

            const result = await axios.get(url + query, { withCredentials: true });
            console.log("getMyOrders:", result);

            return result.data;
        } catch (err) {
            console.log("Error. getMyOrders:", err);
            throw err;
        }
    }

    public async updateOrder(input: OrderUpdateInput): Promise<Order> {
        try {
            const url = `${this.path}/order/update`;
            const result = await axios.post(url, input, { withCredentials: true });
            console.log("updateOrder:", result);

            return result.data;
        } catch (err) {
            console.log("Error. updateOrder:", err);
            throw err;
        }
    }

    public async returnOrderItem(input: OrderItemUpdateInput): Promise<OrderItem> {
        try {
            const url = `${this.path}/order/item/return`;
            const result = await axios.post(url, input, { withCredentials: true });
            console.log("returnOrderItem:", result);

            return result.data;
        } catch (err) {
            console.log("Error. returnOrderItem:", err);
            throw err;
        }
    }

    public async deleteOrderItem(orderItemId: string): Promise<OrderItem> {
        try {
            const url = `${this.path}/order/item/delete`;
            const result = await axios.post(url, { orderItemId }, { withCredentials: true });
            console.log("deleteOrderItem:", result);

            return result.data;
        } catch (err) {
            console.log("Error. deleteOrderItem:", err);
            throw err;
        }
    }

}

export default OrderService;