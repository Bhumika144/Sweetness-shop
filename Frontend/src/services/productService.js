
import api from "./api";

// Get all available products
export const getAllProducts = async () => {
    const response = await api.get("/customer/products");
    return response.data;
};

// Get products by category
export const getProductsByCategory = async (category) => {
    const response = await api.get(
        `/customer/products/category/${encodeURIComponent(category)}`
    );

    return response.data;
};

// Search products by name
export const searchProducts = async (name) => {
    const response = await api.get(
        "/customer/products/search",
        {
            params: { name },
        }
    );

    return response.data;
};

// Get a product by ID
export const getProductById = async (productId) => {
    const response = await api.get(
        `/customer/products/${productId}`
    );

    return response.data;
};
