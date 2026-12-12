
import { Link, useLocation, Navigate } from "react-router-dom";
import { CheckCircle, Package, ShoppingBag } from "lucide-react";
import "../styles/OrderSuccess.css";

function OrderSuccess() {
    const location = useLocation();
    const order = location.state?.order;

    if (!order) {
        return <Navigate to="/shop" replace />;
    }

    const formatPrice = (price) =>
        `₹${Number(price).toLocaleString("en-IN")}`;

    return (
        <div className="success-page">
            <div className="success-card">

                <div className="success-icon">
                    <CheckCircle size={48} />
                </div>

                <p className="success-eyebrow">THANK YOU FOR YOUR ORDER</p>

                <h1>Your Order is Placed!</h1>

                <p className="success-message">
                    Thank you for choosing The Cake Shop.
                    Your sweet treats will be prepared with love.
                </p>

                <div className="success-order-number">
                    <span>ORDER NUMBER</span>
                    <strong>{order.orderNumber}</strong>
                </div>

                <div className="success-details">
                    <div>
                        <Package size={19} />
                        <span>Order Status</span>
                        <strong>{order.status}</strong>
                    </div>

                    <div>
                        <ShoppingBag size={19} />
                        <span>Payment Method</span>
                        <strong>
                            {order.paymentMethod === "CASH_ON_DELIVERY"
                                ? "Cash on Delivery"
                                : order.paymentMethod}
                        </strong>
                    </div>
                </div>

                <div className="success-total">
                    <span>Order Total</span>
                    <strong>{formatPrice(order.totalAmount)}</strong>
                </div>

                <p className="success-delivery-note">
                    We will deliver your order to:
                    <br />
                    <strong>
                        {order.shippingName}, {order.addressLine1},
                        {order.city}, {order.state} - {order.postalCode}
                    </strong>
                </p>

                <Link to="/shop" className="success-shop-button">
                    Continue Shopping
                </Link>

            </div>
        </div>
    );
}

export default OrderSuccess;
