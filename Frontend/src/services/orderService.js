
import api from "./api";

// Place a new order
export const placeOrder = async (checkoutData) => {
    const response = await api.post(
        "/customer/orders/checkout",
        checkoutData
    );

    return response.data;
};

// Get all orders of the logged-in customer
export const getMyOrders = async () => {
    const response = await api.get("/customer/orders");
    return response.data;
};

// Get details of one order
export const getOrderById = async (orderId) => {
    const response = await api.get(
        `/customer/orders/${orderId}`
    );

    return response.data;
};
