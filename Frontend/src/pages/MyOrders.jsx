
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    ArrowLeft,
    Package,
    ShoppingBag,
    CalendarDays,
    Eye,
    MapPin,
    CreditCard,
    CakeSlice
} from "lucide-react";

import { getMyOrders } from "../services/orderService";
import "../styles/MyOrders.css";

function MyOrders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                setLoading(true);
                setError("");

                const data = await getMyOrders();
                setOrders(data);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load your orders. Please try again."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, []);

    const formatPrice = (price) =>
        `₹${Number(price || 0).toLocaleString("en-IN")}`;

    const formatDate = (date) => {
        if (!date) return "Date unavailable";

        return new Date(date).toLocaleString("en-IN", {
            day: "numeric",
            month: "long",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    const formatStatus = (status) => {
        return status
            ?.replaceAll("_", " ")
            .toLowerCase()
            .replace(/\b\w/g, (letter) => letter.toUpperCase());
    };

    return (
        <div className="my-orders-page">

            {/* NAVBAR */}
            <nav className="my-orders-navbar">
                <Link to="/shop" className="my-orders-logo">
                    <img
                        src="/images/sweetness-logo.png"
                        alt="Sweetness Cake Shop"
                    />
                </Link>

                <Link to="/shop" className="my-orders-back">
                    <ArrowLeft size={17} />
                    Continue Shopping
                </Link>
            </nav>

            <main className="my-orders-container">

                {/* PAGE HEADING */}
                <header className="my-orders-heading">
                    <span className="my-orders-eyebrow">
                        YOUR SWEET JOURNEY
                    </span>

                    <h1>My Orders</h1>

                    <p>
                        Every sweet order has a story. Keep track of yours here!
                    </p>

                    <div className="heading-decoration">
                        <span></span>
                        <CakeSlice size={20} />
                        <span></span>
                    </div>
                </header>

                {/* LOADING */}
                {loading && (
                    <div className="orders-message">
                        <div className="orders-spinner"></div>
                        <p>Gathering your sweet orders...</p>
                    </div>
                )}

                {/* ERROR */}
                {!loading && error && (
                    <div className="orders-error">
                        <Package size={24} />
                        <p>{error}</p>
                    </div>
                )}

                {/* EMPTY ORDERS */}
                {!loading && !error && orders.length === 0 && (
                    <div className="orders-empty">
                        <div className="orders-empty-icon">
                            <ShoppingBag size={42} />
                        </div>

                        <span className="empty-eyebrow">
                            SOMETHING SWEET IS MISSING
                        </span>

                        <h2>No orders yet!</h2>

                        <p>
                            Your next favourite cake is waiting to make
                            your day a little sweeter.
                        </p>

                        <Link to="/shop" className="orders-shop-button">
                            Explore Cakes
                        </Link>
                    </div>
                )}

                {/* ORDER LIST */}
                {!loading && !error && orders.length > 0 && (
                    <div className="orders-list">

                        <div className="orders-list-heading">
                            <div>
                                <h2>Your Order History</h2>
                                <p>
                                    Here's everything you've ordered from us.
                                </p>
                            </div>

                            <span className="orders-count">
                                {orders.length}{" "}
                                {orders.length === 1 ? "Order" : "Orders"}
                            </span>
                        </div>

                        {orders.map((order) => (
                            <article
                                className="order-card"
                                key={order.orderId}
                            >

                                {/* ORDER HEADER */}
                                <div className="order-card-header">

                                    <div className="order-number-block">
                                        <span className="order-label">
                                            ORDER NUMBER
                                        </span>

                                        <h3>{order.orderNumber}</h3>
                                    </div>

                                    <span
                                        className={`order-status status-${order.status?.toLowerCase()}`}
                                    >
                                        <span className="status-dot"></span>
                                        {formatStatus(order.status)}
                                    </span>

                                </div>

                                {/* ORDER INFORMATION */}
                                <div className="order-card-meta">

                                    <div>
                                        <CalendarDays size={17} />
                                        <span>{formatDate(order.createdAt)}</span>
                                    </div>

                                    <div>
                                        <Package size={17} />
                                        <span>
                                            {order.items?.length || 0} different cakes
                                        </span>
                                    </div>

                                </div>

                                {/* ORDER ITEMS */}
                                <div className="order-card-items">

                                    <h4 className="items-heading">
                                        Your Sweet Selection
                                    </h4>

                                    {order.items?.map((item) => (
                                        <div
                                            className="order-history-item"
                                            key={item.orderItemId}
                                        >

                                            {item.imageUrl ? (
                                                <img
                                                    src={item.imageUrl}
                                                    alt={item.productName}
                                                />
                                            ) : (
                                                <div className="order-item-placeholder">
                                                    <ShoppingBag size={23} />
                                                </div>
                                            )}

                                            <div className="order-history-item-info">
                                                <h4>{item.productName}</h4>
                                                <p>Quantity: {item.quantity}</p>
                                            </div>

                                            <strong className="item-subtotal">
                                                {formatPrice(item.subtotal)}
                                            </strong>

                                        </div>
                                    ))}

                                </div>

                                {/* PAYMENT AND TOTAL */}
                                <div className="order-card-footer">

                                    <div className="order-payment-info">
                                        <CreditCard size={19} />

                                        <div>
                                            <span>Payment Method</span>
                                            <strong>
                                                {order.paymentMethod === "CASH_ON_DELIVERY"
                                                    ? "Cash on Delivery"
                                                    : order.paymentMethod?.replaceAll("_", " ")}
                                            </strong>
                                        </div>
                                    </div>

                                    <div className="order-total-info">
                                        <span>Total Amount</span>
                                        <strong>
                                            {formatPrice(order.totalAmount)}
                                        </strong>
                                    </div>

                                </div>

                                {/* DELIVERY ADDRESS */}
                                <div className="order-delivery-address">
                                    <div className="delivery-address-heading">
                                        <MapPin size={18} />
                                        <strong>Delivery Address</strong>
                                    </div>

                                    <p>
                                        {order.shippingName}, {order.addressLine1}
                                        {order.addressLine2
                                            ? `, ${order.addressLine2}`
                                            : ""}
                                        , {order.city}, {order.state} - {order.postalCode}
                                    </p>
                                </div>

                                {/* DETAILS BUTTON */}
                                <div className="order-card-details-link">
                                    <Link to={`/orders/${order.orderId}`}>
                                        View Order Details
                                        <Eye size={17} />
                                    </Link>
                                </div>

                            </article>
                        ))}

                    </div>
                )}

            </main>
        </div>
    );
}

export default MyOrders;
