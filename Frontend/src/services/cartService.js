
import api from "./api";

// Get the logged-in customer's cart
export const getCart = async () => {
    const response = await api.get("/customer/cart");
    return response.data;
};

// Add a product to the cart
export const addToCart = async (productId, quantity = 1) => {
    const response = await api.post(
        "/customer/cart/items",
        {
            productId,
            quantity,
        }
    );

    return response.data;
};

// Update cart item quantity
export const updateCartItem = async (cartItemId, quantity) => {
    const response = await api.put(
        `/customer/cart/items/${cartItemId}`,
        {
            quantity,
        }
    );

    return response.data;
};

// Remove a product from the cart
export const removeCartItem = async (cartItemId) => {
    const response = await api.delete(
        `/customer/cart/items/${cartItemId}`
    );

    return response.data;
};

// Clear the entire cart
export const clearCart = async () => {
    const response = await api.delete("/customer/cart");
    return response.data;
};
