
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
    ArrowLeft,
    Package,
    MapPin,
    CreditCard,
    CalendarDays,
    ShoppingBag
} from "lucide-react";

import { getOrderById } from "../services/orderService";
import "../styles/OrderDetails.css";

function OrderDetails() {
    const { orderId } = useParams();

    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchOrder = async () => {
            try {
                setLoading(true);
                setError("");

                const data = await getOrderById(orderId);
                setOrder(data);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load order details. Please try again."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchOrder();
    }, [orderId]);

    const formatPrice = (price) =>
        `₹${Number(price || 0).toLocaleString("en-IN")}`;

    const formatDate = (date) => {
        if (!date) return "Date unavailable";

        return new Date(date).toLocaleString("en-IN", {
            day: "numeric",
            month: "long",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        });
    };

    const formatStatus = (status) =>
        status
            ?.replaceAll("_", " ")
            .toLowerCase()
            .replace(/\b\w/g, (letter) => letter.toUpperCase());

    if (loading) {
        return (
            <div className="order-details-message">
                Loading your order details...
            </div>
        );
    }

    if (error || !order) {
        return (
            <div className="order-details-message">
                <p>{error || "Order not found."}</p>
                <Link to="/orders">Back to My Orders</Link>
            </div>
        );
    }

    const trackingSteps = [
        {
            status: "PLACED",
            title: "Order Placed",
            description: "We've received your order."
        },
        {
            status: "CONFIRMED",
            title: "Confirmed",
            description: "Your order has been confirmed."
        },
        {
            status: "PREPARING",
            title: "Preparing",
            description: "Your cake is being prepared."
        },
        {
            status: "OUT_FOR_DELIVERY",
            title: "Out for Delivery",
            description: "Your cake is on its way."
        },
        {
            status: "DELIVERED",
            title: "Delivered",
            description: "Your cake has been delivered."
        }
    ];

    const currentIndex = trackingSteps.findIndex(
        (step) => step.status === order.status
    );

    return (
        <div className="order-details-page">

            {/* Logo at the top-left corner */}
            <div className="order-details-top-logo">
                <Link to="/shop">
                    <img
                        src="/images/sweetness-logo.png"
                        alt="Sweetness Cake Shop"
                    />
                </Link>
            </div>

            <main className="order-details-container">

                <header className="order-details-heading">
                    <p>YOUR SWEET JOURNEY</p>
                    <h1>Order Details</h1>
                    <span>Here's everything about your order.</span>
                </header>

                <section className="order-details-card">

                    <div className="order-details-top">
                        <div>
                            <span className="details-label">
                                ORDER NUMBER
                            </span>

                            <h2>{order.orderNumber}</h2>

                            <p>
                                <CalendarDays size={15} />
                                {formatDate(order.createdAt)}
                            </p>
                        </div>

                        <span
                            className={`details-status status-${order.status?.toLowerCase()}`}
                        >
                            {formatStatus(order.status)}
                        </span>
                    </div>

                    <div className="details-divider" />

                    {/* Items Ordered */}
                    <section className="details-section">
                        <h3>
                            <Package size={19} />
                            Items Ordered
                        </h3>

                        {order.items?.map((item) => (
                            <div
                                className="details-item"
                                key={item.orderItemId}
                            >
                                {item.imageUrl ? (
                                    <img
                                        src={item.imageUrl}
                                        alt={item.productName}
                                    />
                                ) : (
                                    <div className="details-item-placeholder">
                                        <ShoppingBag size={22} />
                                    </div>
                                )}

                                <div className="details-item-info">
                                    <h4>{item.productName}</h4>
                                    <p>Quantity: {item.quantity}</p>
                                    <span>
                                        {formatPrice(item.price)} each
                                    </span>
                                </div>

                                <strong>
                                    {formatPrice(item.subtotal)}
                                </strong>
                            </div>
                        ))}
                    </section>

                    <div className="details-divider" />

                    {/* Delivery Address */}
                    <section className="details-section">
                        <h3>
                            <MapPin size={19} />
                            Delivery Address
                        </h3>

                        <div className="details-address">
                            <strong>{order.shippingName}</strong>

                            <p>{order.addressLine1}</p>

                            {order.addressLine2 && (
                                <p>{order.addressLine2}</p>
                            )}

                            <p>
                                {order.city}, {order.state} - {order.postalCode}
                            </p>

                            <p>Phone: {order.phone}</p>

                            {order.deliveryInstructions && (
                                <p>
                                    Instructions: {order.deliveryInstructions}
                                </p>
                            )}
                        </div>
                    </section>

                    <div className="details-divider" />

                    {/* Payment Information */}
                    <section className="details-section">
                        <h3>
                            <CreditCard size={19} />
                            Payment Information
                        </h3>

                        <div className="details-payment-row">
                            <span>Payment Method</span>

                            <strong>
                                {order.paymentMethod === "CASH_ON_DELIVERY"
                                    ? "Cash on Delivery"
                                    : order.paymentMethod}
                            </strong>
                        </div>

                        <div className="details-payment-row">
                            <span>Payment Status</span>

                            <strong>
                                {formatStatus(order.paymentStatus)}
                            </strong>
                        </div>
                    </section>

                    <div className="details-divider" />

                    {/* Order Tracking */}
                    <section className="details-section tracking-section">
                        <h3>
                            <Package size={19} />
                            Order Tracking
                        </h3>

                        <div className="tracking-timeline">
                            {trackingSteps.map((step, index) => {
                                const completed =
                                    currentIndex >= 0 && index <= currentIndex;

                                const current = index === currentIndex;

                                return (
                                    <div
                                        className={`tracking-step ${
                                            completed ? "completed" : ""
                                        } ${current ? "current" : ""}`}
                                        key={step.status}
                                    >
                                        <div className="tracking-marker">
                                            {completed ? "✓" : index + 1}
                                        </div>

                                        <div className="tracking-step-content">
                                            <h4>{step.title}</h4>
                                            <p>{step.description}</p>

                                            {current && (
                                                <span className="tracking-current-label">
                                                    CURRENT STATUS
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </section>

                    <div className="details-divider" />

                    {/* Price Summary */}
                    <section className="details-price-summary">
                        <div>
                            <span>Subtotal</span>
                            <strong>
                                {formatPrice(order.subtotal)}
                            </strong>
                        </div>

                        <div>
                            <span>Delivery Fee</span>
                            <strong>
                                {formatPrice(order.deliveryFee)}
                            </strong>
                        </div>

                        <div className="details-grand-total">
                            <span>Total Amount</span>
                            <strong>
                                {formatPrice(order.totalAmount)}
                            </strong>
                        </div>
                    </section>

                </section>

                <Link to="/orders" className="details-back-button">
                    <ArrowLeft size={17} />
                    Back to My Orders
                </Link>

            </main>
        </div>
    );
}

export default OrderDetails;
