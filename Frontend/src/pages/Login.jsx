
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, CakeSlice, ArrowLeft } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import "../styles/Login.css";

function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            setLoading(true);

            const authData = await login({
                email: formData.email,
                password: formData.password,
            });

            if (authData.role === "ADMIN") {
                navigate("/admin/dashboard");
            } else {
                navigate("/shop");
            }
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Login failed. Please check your email and password."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">

            <div className="login-container">

                {/* LEFT SIDE - LOGIN FORM */}
                <section className="login-form-section">

                    {/* <Link to="/" className="login-back-link">
                        <ArrowLeft size={17} />
                        Back to home
                    </Link> */}

                    <div className="login-form-content">

                        <Link to="/" className="login-brand">
                            <img
                                src="/images/sweetness-logo.png"
                                alt="Sweetness Cake Shop"
                            />
                        </Link>

                        <div className="login-welcome">
                            <span className="login-eyebrow">
                                WELCOME BACK
                            </span>

                            <h1>
                                A little sweetness
                                <span> awaits you.</span>
                            </h1>

                            <p>
                                Sign in to discover your favourites
                                and make every celebration special.
                            </p>
                        </div>

                        {error && (
                            <div className="login-error">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="login-form">

                            <div className="login-input-group">
                                <label htmlFor="email">
                                    Email Address
                                </label>

                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    placeholder="you@example.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                    autoComplete="email"
                                    required
                                />
                            </div>

                            <div className="login-input-group">
                                <div className="login-password-label">
                                    <label htmlFor="password">
                                        Password
                                    </label>
                                </div>

                                <div className="login-password-wrapper">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        id="password"
                                        name="password"
                                        placeholder="Enter your password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        autoComplete="current-password"
                                        required
                                    />

                                    <button
                                        type="button"
                                        className="password-toggle"
                                        onClick={() =>
                                            setShowPassword(!showPassword)
                                        }
                                        aria-label={
                                            showPassword
                                                ? "Hide password"
                                                : "Show password"
                                        }
                                    >
                                        {showPassword
                                            ? <EyeOff size={19} />
                                            : <Eye size={19} />
                                        }
                                    </button>
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="login-button"
                                disabled={loading}
                            >
                                {loading ? "Signing In..." : "Sign In"}
                                {!loading && <CakeSlice size={18} />}
                            </button>

                        </form>

                        <div className="login-divider">
                            <span>NEW TO SWEETNESS?</span>
                        </div>

                        <p className="login-register-link">
                            Don't have an account?{" "}
                            <Link to="/register">
                                Create an account
                            </Link>
                        </p>

                    </div>

                    <p className="login-copyright">
                        © 2026 SWEETNESS CAKE SHOP. Made with love.
                    </p>

                </section>

                {/* RIGHT SIDE - CAKE IMAGE */}
                <section className="login-image-section">

                    <img
                        className="login-cake-image"
                        src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1200&q=85"
                        alt="Beautiful chocolate celebration cake"
                    />

                    <div className="login-image-overlay"></div>

                    <div className="login-image-content">
                        <span className="login-image-tag">
                            FRESHLY BAKED WITH LOVE
                        </span>

                        <h2>
                            Every cake tells
                            <br />
                            a sweeter story.
                        </h2>

                        <p>
                            From little celebrations to life's biggest
                            moments, there's always room for something sweet.
                        </p>

                        <div className="login-image-decoration">
                            <span></span>
                            <CakeSlice size={22} />
                            <span></span>
                        </div>
                    </div>

                    <div className="login-image-bottom">
                        Baked fresh. Shared with happiness.
                    </div>

                </section>

            </div>

        </div>
    );
}

export default Login;
