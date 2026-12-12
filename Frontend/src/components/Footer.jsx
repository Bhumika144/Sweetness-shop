
import {
    Mail,
    Phone,
    MapPin,
    ArrowUpRight,
} from "lucide-react";

import { Link } from "react-router-dom";
import "../styles/Footer.css";

function Footer() {
    return (
        <footer className="footer">

            <div className="footer-main">

                {/* BRAND */}
                <div className="footer-brand">

                    <Link to="/" className="footer-logo">
                        <img
                            src="/images/sweetness-logo.png"
                            alt="Sweetness Cake Shop"
                        />
                    </Link>

                    <p>
                        Creating little moments of happiness with
                        beautifully handcrafted cakes and sweet treats.
                        Every bite is made with love!
                    </p>

                    <div className="footer-socials">

                        <a
                            href="https://instagram.com"
                            aria-label="Instagram"
                            target="_blank"
                            rel="noreferrer"
                        >
                            <span className="instagram-icon">◎</span>
                        </a>

                        <a
                            href="https://facebook.com"
                            aria-label="Facebook"
                            target="_blank"
                            rel="noreferrer"
                        >
                            <span className="facebook-icon">f</span>
                        </a>

                    </div>

                </div>

                {/* EXPLORE */}
                <div className="footer-links">
                    <h3>Explore</h3>

                    <Link to="/">Home</Link>
                    <Link to="/shop">Shop Cakes</Link>
                    <Link to="/about">Our Story</Link>
                    <Link to="/contact">Contact Us</Link>
                </div>

                {/* CUSTOMER CARE */}
                <div className="footer-links">
                    <h3>Customer Care</h3>

                    <Link to="/faq">FAQs</Link>
                    <Link to="/shipping">Delivery Information</Link>
                    <Link to="/privacy">Privacy Policy</Link>
                    <Link to="/terms">Terms & Conditions</Link>
                </div>

                {/* CONTACT */}
                <div className="footer-contact">
                    <h3>Get in Touch</h3>

                    <p>
                        <Mail />
                        hello@thecakeshop.com
                    </p>

                    <p>
                        <Phone />
                        +91 98765 43210
                    </p>

                    <p>
                        <MapPin />
                        Nashik, Maharashtra, India
                    </p>
                </div>

            </div>

            {/* FOOTER BOTTOM */}
            <div className="footer-bottom">

                <p>
                    © 2026 SWEETNESS CAKE SHOP. All rights reserved.
                </p>

                <Link to="/" className="back-to-top">
                    Back to top
                    <ArrowUpRight size={15} />
                </Link>

            </div>

        </footer>
    );
}

export default Footer;
