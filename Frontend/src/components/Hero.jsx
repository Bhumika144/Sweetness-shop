
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import "../styles/Hero.css";

function Hero() {
    return (
        <section className="hero">

            <div className="hero-content">

                <div className="hero-tag">
                    <span></span>
                    BAKED WITH LOVE, MADE TO DELIGHT
                </div>

                <h1>
                    A little sweetness
                    <br />
                    goes a <span>long way.</span>
                </h1>

                <p className="hero-description">
                    Discover beautifully handcrafted cakes made with
                    the finest ingredients and a whole lot of love.
                    Every celebration deserves something special.
                </p>

                <div className="hero-buttons">

                    <Link to="/login" className="hero-primary-btn">
                        Explore Cakes
                        <ArrowRight size={18} />
                    </Link>

                    <Link to="/about" className="hero-secondary-btn">
                        Our Story
                    </Link>

                </div>

                <div className="hero-note">
                    <span>♡</span>
                    Made fresh. Served with love.
                </div>

            </div>

            <div className="hero-image">

                <div className="hero-image-frame">
                    <img
                        src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1200"
                        alt="Beautiful chocolate celebration cake"
                    />
                </div>

                <div className="hero-floating-card">
                    <span className="hero-heart">♡</span>
                    <div>
                        <strong>Made with Love</strong>
                        <small>Sweet moments start here</small>
                    </div>
                </div>

            </div>

        </section>
    );
}

export default Hero;
