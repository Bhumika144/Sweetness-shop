
import { Link } from "react-router-dom";
import {
    Search,
    ShoppingBag,
    UserRound,
    Menu,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

import "../styles/Navbar.css";

function Navbar() {
    const { isAuthenticated } = useAuth();

    return (
        <nav className="navbar">

            <div className="navbar-logo">
                <Link to="/" className="navbar-brand">
                    <img
                        src="/images/sweetness-logo.png"
                        alt="Sweetness Cake Shop Logo"
                    />

                  
                </Link>
            </div>

            <div className="navbar-links">
                <Link to="/">Home</Link>

                <Link to={isAuthenticated ? "/shop" : "/login"}>
                    Shop Now
                </Link>

                <Link to="/about">About</Link>
                <Link to="/contact">Contact</Link>
            </div>

            <div className="navbar-icons">

                <button type="button" aria-label="Search">
                    <Search />
                </button>

                <Link
                    to={isAuthenticated ? "/cart" : "/login"}
                    aria-label="Shopping bag"
                >
                    <ShoppingBag />
                </Link>

                <Link to="/login" aria-label="Login">
                    <UserRound />
                </Link>

                {!isAuthenticated && (
                    <>
                        <Link
                            to="/login"
                            className="navbar-auth-link"
                        >
                            Login
                        </Link>

                        <Link
                            to="/register"
                            className="navbar-register-link"
                        >
                            Create Account
                        </Link>
                    </>
                )}

                <button
                    className="menu-icon"
                    aria-label="Menu"
                    type="button"
                >
                    <Menu />
                </button>

            </div>

        </nav>
    );
}

export default Navbar;
