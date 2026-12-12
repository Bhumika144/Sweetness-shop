
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "../styles/Cart.css";

function Cart() {
    const {
        cartItems,
        cartTotal,
        cartCount,
        loading,
        error,
        updateQuantity,
        removeFromCart,
        clearCart,
    } = useCart();

    const formatPrice = (price) =>
        `₹${Number(price || 0).toLocaleString("en-IN")}`;

    const handleAction = async (action) => {
        try {
            await action();
        } catch (err) {
            alert(err.message);
        }
    };

    return (
        <div className="cart-page">

            {/* Sweetness Logo - Top Left */}
            <div className="cart-top-logo">
                <Link to="/shop">
                    <img
                        src="/images/sweetness-logo.png"
                        alt="Sweetness Cake Shop"
                    />
                </Link>
            </div>

            <main className="cart-container">

                <div className="cart-heading">
                    <div>
                        <p className="cart-eyebrow">
                            YOUR SELECTION
                        </p>

                        <h1>Your Shopping Cart</h1>

                        <p className="cart-subtitle">
                            A little sweetness is on its way.
                        </p>
                    </div>

                    {cartItems.length > 0 && !loading && (
                        <button
                            type="button"
                            className="clear-cart-button"
                            onClick={() => handleAction(clearCart)}
                        >
                            Clear Cart
                        </button>
                    )}
                </div>

                {error && (
                    <div className="cart-error-message">
                        {error}
                    </div>
                )}

                {loading ? (
                    <div className="empty-cart">
                        <h2>Loading your cart...</h2>
                    </div>
                ) : cartItems.length === 0 ? (
                    <div className="empty-cart">
                        <div className="empty-cart-icon">
                            ♡
                        </div>

                        <h2>
                            Your cart is looking a little empty
                        </h2>

                        <p>
                            Discover something delicious and add
                            your favourite cakes to your cart.
                        </p>

                        <Link
                            to="/shop"
                            className="browse-cakes-button"
                        >
                            Explore Our Cakes
                        </Link>
                    </div>
                ) : (
                    <div className="cart-layout">

                        {/* Cart Items */}
                        <section className="cart-items-section">

                            <div className="cart-items-header">
                                <h2>Cart Items</h2>

                                <span>
                                    {cartCount}{" "}
                                    {cartCount === 1 ? "item" : "items"}
                                </span>
                            </div>

                            {cartItems.map((item) => (
                                <article
                                    className="cart-item"
                                    key={item.cartItemId}
                                >
                                    <img
                                        src={item.imageUrl}
                                        alt={item.productName}
                                        className="cart-item-image"
                                    />

                                    <div className="cart-item-details">
                                        <h3>{item.productName}</h3>

                                        <p className="cart-item-price">
                                            {formatPrice(item.price)}
                                        </p>

                                        <div className="cart-item-actions">

                                            <div className="quantity-control">
                                                <button
                                                    type="button"
                                                    disabled={item.quantity <= 1}
                                                    onClick={() =>
                                                        handleAction(() =>
                                                            updateQuantity(
                                                                item.cartItemId,
                                                                item.quantity - 1
                                                            )
                                                        )
                                                    }
                                                    aria-label="Decrease quantity"
                                                >
                                                    −
                                                </button>

                                                <span>{item.quantity}</span>

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        handleAction(() =>
                                                            updateQuantity(
                                                                item.cartItemId,
                                                                item.quantity + 1
                                                            )
                                                        )
                                                    }
                                                    aria-label="Increase quantity"
                                                >
                                                    +
                                                </button>
                                            </div>

                                            <button
                                                type="button"
                                                className="remove-item-button"
                                                onClick={() =>
                                                    handleAction(() =>
                                                        removeFromCart(
                                                            item.cartItemId
                                                        )
                                                    )
                                                }
                                            >
                                                Remove
                                            </button>

                                        </div>
                                    </div>

                                    <div className="cart-item-subtotal">
                                        {formatPrice(item.subtotal)}
                                    </div>
                                </article>
                            ))}

                        </section>

                        {/* Order Summary */}
                        <aside className="order-summary">
                            <h2>Order Summary</h2>

                            <div className="summary-row">
                                <span>Items ({cartCount})</span>
                                <span>{formatPrice(cartTotal)}</span>
                            </div>

                            <div className="summary-row">
                                <span>Delivery</span>
                                <span>Calculated at checkout</span>
                            </div>

                            <div className="summary-divider"></div>

                            <div className="summary-total">
                                <span>Subtotal</span>
                                <strong>{formatPrice(cartTotal)}</strong>
                            </div>

                            <p className="summary-note">
                                Delivery charges and final order details
                                will be confirmed at checkout.
                            </p>

                            <Link
                                to="/checkout"
                                className="checkout-button"
                            >
                                Proceed to Checkout
                            </Link>

                            <Link
                                to="/shop"
                                className="back-to-shop-link"
                            >
                                Continue Shopping
                            </Link>
                        </aside>

                    </div>
                )}

            </main>
        </div>
    );
}

export default Cart;
