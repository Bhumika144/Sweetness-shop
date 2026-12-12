
import {
    createContext,
    useContext,
    useEffect,
    useState,
    useCallback,
} from "react";

import { useAuth } from "./AuthContext";

import {
    getCart,
    addToCart as addToCartAPI,
    updateCartItem as updateCartItemAPI,
    removeCartItem as removeCartItemAPI,
    clearCart as clearCartAPI,
} from "../services/cartService";

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {

    const { user, isAuthenticated } = useAuth();

    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Load cart from backend
    const fetchCart = useCallback(async () => {

        if (!isAuthenticated) {
            setCartItems([]);
            return;
        }

        try {
            setLoading(true);
            setError("");

            const cartData = await getCart();

            setCartItems(cartData.items || []);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load your cart."
            );
        } finally {
            setLoading(false);
        }

    }, [isAuthenticated, user?.userId]);

    // Load cart whenever authentication changes
    useEffect(() => {

        fetchCart();

    }, [fetchCart]);

    // Add product to cart
    const addToCart = async (product) => {

        try {
            setError("");

            const cartData = await addToCartAPI(
                product.id,
                1
            );

            setCartItems(cartData.items || []);

            return true;

        } catch (err) {
            const message =
                err.response?.data?.message ||
                "Unable to add this product to your cart.";

            setError(message);
            throw new Error(message);
        }
    };

    // Update product quantity
    const updateQuantity = async (cartItemId, quantity) => {

        if (quantity < 1) {
            return removeFromCart(cartItemId);
        }

        try {
            setError("");

            const cartData = await updateCartItemAPI(
                cartItemId,
                quantity
            );

            setCartItems(cartData.items || []);

        } catch (err) {
            const message =
                err.response?.data?.message ||
                "Unable to update the quantity.";

            setError(message);
            throw new Error(message);
        }
    };

    // Remove product from cart
    const removeFromCart = async (cartItemId) => {

        try {
            setError("");

            const cartData = await removeCartItemAPI(
                cartItemId
            );

            setCartItems(cartData.items || []);

        } catch (err) {
            const message =
                err.response?.data?.message ||
                "Unable to remove this product.";

            setError(message);
            throw new Error(message);
        }
    };

    // Clear entire cart
    const clearCart = async () => {

        try {
            setError("");

            const cartData = await clearCartAPI();

            setCartItems(cartData.items || []);

        } catch (err) {
            const message =
                err.response?.data?.message ||
                "Unable to clear your cart.";

            setError(message);
            throw new Error(message);
        }
    };

    // Total number of products
    const cartCount = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );

    // Total cart price
    const cartTotal = cartItems.reduce(
        (total, item) =>
            total + Number(item.subtotal),
        0
    );

    const value = {
        cartItems,
        cartCount,
        cartTotal,
        loading,
        error,
        fetchCart,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
    };

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {

    const context = useContext(CartContext);

    if (!context) {
        throw new Error(
            "useCart must be used inside a CartProvider"
        );
    }

    return context;
};
