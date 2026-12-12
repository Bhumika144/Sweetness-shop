
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { MapPin, ShoppingBag } from "lucide-react";

import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { placeOrder } from "../services/orderService";

import "../styles/Checkout.css";

function Checkout() {
    const navigate = useNavigate();

    const { user } = useAuth();
    const { cartItems, cartTotal } = useCart();

    const deliveryFee = 50;
    const grandTotal = cartTotal + deliveryFee;

    const [formData, setFormData] = useState({
        shippingName: user?.name || "",
        phone: "",
        addressLine1: "",
        addressLine2: "",
        city: "",
        state: "",
        postalCode: "",
        deliveryInstructions: "",
        paymentMethod: "CASH_ON_DELIVERY",
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const formatPrice = (price) =>
        `₹${Number(price).toLocaleString("en-IN")}`;

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value,
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (cartItems.length === 0) {
            setError("Your cart is empty.");
            return;
        }

        try {
            setLoading(true);
            setError("");

            const order = await placeOrder(formData);

            navigate("/order-success", {
                state: { order },
            });
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to place your order. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="checkout-page">

            {/* SWEETNESS LOGO */}
            <div className="checkout-top-logo">
                <Link to="/shop">
                    <img
                        src="/images/sweetness-logo.png"
                        alt="Sweetness Cake Shop"
                    />
                </Link>
            </div>

            <main className="checkout-container">

                {/* Page Heading */}
                <header className="checkout-header">
                    <p className="checkout-eyebrow">
                        ALMOST THERE
                    </p>

                    <h1>Complete Your Order</h1>

                    <p>
                        Just a few details before we deliver
                        something sweet to your doorstep.
                    </p>

                    <Link to="/cart" className="checkout-back-link">
                        ← Back to Cart
                    </Link>
                </header>

                <form
                    className="checkout-layout"
                    onSubmit={handleSubmit}
                >

                    {/* Delivery Form */}
                    <section className="checkout-form-section">

                        <div className="checkout-section-heading">
                            <MapPin size={21} />
                            <h2>Delivery Information</h2>
                        </div>

                        <div className="checkout-form-grid">

                            <div className="checkout-field full-width">
                                <label htmlFor="shippingName">
                                    Recipient Name *
                                </label>

                                <input
                                    id="shippingName"
                                    type="text"
                                    name="shippingName"
                                    value={formData.shippingName}
                                    onChange={handleChange}
                                    placeholder="Enter recipient name"
                                    maxLength={100}
                                    required
                                />
                            </div>

                            <div className="checkout-field full-width">
                                <label htmlFor="phone">
                                    Mobile Number *
                                </label>

                                <input
                                    id="phone"
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    placeholder="10-digit mobile number"
                                    pattern="[6-9][0-9]{9}"
                                    maxLength={10}
                                    required
                                />
                            </div>

                            <div className="checkout-field full-width">
                                <label htmlFor="addressLine1">
                                    Address Line 1 *
                                </label>

                                <input
                                    id="addressLine1"
                                    type="text"
                                    name="addressLine1"
                                    value={formData.addressLine1}
                                    onChange={handleChange}
                                    placeholder="House number, building, street"
                                    maxLength={255}
                                    required
                                />
                            </div>

                            <div className="checkout-field full-width">
                                <label htmlFor="addressLine2">
                                    Address Line 2
                                </label>

                                <input
                                    id="addressLine2"
                                    type="text"
                                    name="addressLine2"
                                    value={formData.addressLine2}
                                    onChange={handleChange}
                                    placeholder="Landmark, area (optional)"
                                    maxLength={255}
                                />
                            </div>

                            <div className="checkout-field">
                                <label htmlFor="city">City *</label>

                                <input
                                    id="city"
                                    type="text"
                                    name="city"
                                    value={formData.city}
                                    onChange={handleChange}
                                    placeholder="City"
                                    maxLength={100}
                                    required
                                />
                            </div>

                            <div className="checkout-field">
                                <label htmlFor="state">State *</label>

                                <input
                                    id="state"
                                    type="text"
                                    name="state"
                                    value={formData.state}
                                    onChange={handleChange}
                                    placeholder="State"
                                    maxLength={100}
                                    required
                                />
                            </div>

                            <div className="checkout-field full-width">
                                <label htmlFor="postalCode">
                                    PIN Code *
                                </label>

                                <input
                                    id="postalCode"
                                    type="text"
                                    name="postalCode"
                                    value={formData.postalCode}
                                    onChange={handleChange}
                                    placeholder="6-digit PIN code"
                                    pattern="[1-9][0-9]{5}"
                                    maxLength={6}
                                    required
                                />
                            </div>

                            <div className="checkout-field full-width">
                                <label htmlFor="deliveryInstructions">
                                    Delivery Instructions
                                </label>

                                <textarea
                                    id="deliveryInstructions"
                                    name="deliveryInstructions"
                                    value={formData.deliveryInstructions}
                                    onChange={handleChange}
                                    placeholder="Any special instructions? (optional)"
                                    rows="3"
                                    maxLength={500}
                                />
                            </div>

                        </div>

                        {/* Payment Method */}
                        <div className="checkout-payment-section">

                            <div className="checkout-section-heading">
                                <ShoppingBag size={21} />
                                <h2>Payment Method</h2>
                            </div>

                            <label className="payment-option">
                                <input
                                    type="radio"
                                    name="paymentMethod"
                                    value="CASH_ON_DELIVERY"
                                    checked={
                                        formData.paymentMethod ===
                                        "CASH_ON_DELIVERY"
                                    }
                                    onChange={handleChange}
                                />

                                <span>
                                    <strong>Cash on Delivery</strong>
                                    <small>
                                        Pay when your order arrives.
                                    </small>
                                </span>
                            </label>

                        </div>

                    </section>

                    {/* Order Summary */}
                    <aside className="checkout-summary">

                        <h2>Order Summary</h2>

                        <p className="checkout-items-count">
                            {cartItems.length} different{" "}
                            {cartItems.length === 1 ? "cake" : "cakes"}
                        </p>

                        <div className="checkout-summary-items">
                            {cartItems.map((item) => (
                                <div
                                    className="checkout-summary-item"
                                    key={item.cartItemId}
                                >
                                    <div>
                                        <h4>{item.productName}</h4>
                                        <p>Qty: {item.quantity}</p>
                                    </div>

                                    <strong>
                                        {formatPrice(item.subtotal)}
                                    </strong>
                                </div>
                            ))}
                        </div>

                        <div className="checkout-summary-divider"></div>

                        <div className="checkout-summary-row">
                            <span>Subtotal</span>
                            <span>{formatPrice(cartTotal)}</span>
                        </div>

                        <div className="checkout-summary-row">
                            <span>Delivery Fee</span>
                            <span>{formatPrice(deliveryFee)}</span>
                        </div>

                        <div className="checkout-summary-divider"></div>

                        <div className="checkout-summary-total">
                            <span>Total Amount</span>
                            <strong>{formatPrice(grandTotal)}</strong>
                        </div>

                        {error && (
                            <div className="checkout-error">
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            className="place-order-button"
                            disabled={loading || cartItems.length === 0}
                        >
                            {loading
                                ? "Placing Your Order..."
                                : "Place Order"}
                        </button>

                        <p className="checkout-secure-note">
                            Your order details will be securely
                            processed.
                        </p>

                    </aside>

                </form>
            </main>
        </div>
    );
}

export default Checkout;
