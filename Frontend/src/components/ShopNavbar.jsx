
import { Link } from "react-router-dom";
import { ShoppingCart, Package } from "lucide-react";

import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import LogoutButton from "./LogoutButton";

import "../styles/ShopNavbar.css";

function ShopNavbar() {
    const { user } = useAuth();
    const { cartCount } = useCart();

    return (
        <nav className="shop-navbar">

            {/* Logo */}
            <Link to="/shop" className="shop-navbar-logo">
                <img
                    src="/images/sweetness-logo.png"
                    alt="Sweetness Cake Shop"
                />
            </Link>

            {/* Center welcome */}
            <div className="shop-navbar-greeting">
                <img
                    src="/images/cake-chef.gif"
                    alt="Cute baker saying hello"
                    className="shop-navbar-chef"
                />

                <div className="shop-navbar-greeting-text">
                    <span className="greeting-hello">Hellooo...</span>
                    <span className="greeting-name">
{user?.name?.trim().split(/\s+/)[0] || "Sweet Customer"}!                    </span>
                </div>
            </div>

            {/* Navbar actions */}
            <div className="shop-navbar-actions">

                <Link to="/orders" className="shop-navbar-orders">
                    <Package size={19} />
                    <span>My Orders</span>
                </Link>

                <Link to="/cart" className="shop-navbar-cart">
                    <ShoppingCart size={20} />
                    <span>Cart</span>

                    {cartCount > 0 && (
                        <span className="cart-count-badge">
                            {cartCount}
                        </span>
                    )}
                </Link>

                <LogoutButton />

            </div>

        </nav>
    );
}

export default ShopNavbar;
