
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, UserRoundPlus } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import "../styles/Register.css";

function Register() {
    const { register } = useAuth();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (formData.password !== formData.confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        if (formData.password.length < 8) {
            setError("Password must contain at least 8 characters.");
            return;
        }

        try {
            setLoading(true);

            await register({
                name: formData.name,
                email: formData.email,
                password: formData.password,
            });

            navigate("/shop");

        } catch (err) {
            const responseData = err.response?.data;

            setError(
                responseData?.message ||
                "Registration failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="register-page">

            <div className="register-card">

                {/* <Link to="/" className="register-home-link">
                    ← Back to home
                </Link> */}

                <div className="register-content">

                    <Link to="/" className="register-brand">
                        <img
                            src="/images/sweetness-logo.png"
                            alt="Sweetness Cake Shop"
                        />
                    </Link>

                    <div className="register-heading">
                        <span className="register-eyebrow">
                            JOIN OUR SWEET FAMILY
                        </span>

                        <h1>
                            Create your
                            <span> sweet account.</span>
                        </h1>

                        <p>
                            Sign up and make every celebration
                            a little more delicious.
                        </p>
                    </div>

                    {error && (
                        <div className="register-error">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="register-form">

                        <div className="register-input-group">
                            <label htmlFor="name">Full Name</label>

                            <input
                                type="text"
                                id="name"
                                name="name"
                                placeholder="Enter your full name"
                                value={formData.name}
                                onChange={handleChange}
                                maxLength={100}
                                autoComplete="name"
                                required
                            />
                        </div>

                        <div className="register-input-group">
                            <label htmlFor="email">Email Address</label>

                            <input
                                type="email"
                                id="email"
                                name="email"
                                placeholder="you@example.com"
                                value={formData.email}
                                onChange={handleChange}
                                maxLength={150}
                                autoComplete="email"
                                required
                            />
                        </div>

                        <div className="register-input-group">
                            <label htmlFor="password">Password</label>

                            <div className="register-password-wrapper">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    id="password"
                                    name="password"
                                    placeholder="Create a password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    minLength={8}
                                    maxLength={72}
                                    autoComplete="new-password"
                                    required
                                />

                                <button
                                    type="button"
                                    className="register-password-toggle"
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
                                        ? <EyeOff size={18} />
                                        : <Eye size={18} />
                                    }
                                </button>
                            </div>
                        </div>

                        <div className="register-input-group">
                            <label htmlFor="confirmPassword">
                                Confirm Password
                            </label>

                            <div className="register-password-wrapper">
                                <input
                                    type={
                                        showConfirmPassword
                                            ? "text"
                                            : "password"
                                    }
                                    id="confirmPassword"
                                    name="confirmPassword"
                                    placeholder="Confirm your password"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    minLength={8}
                                    maxLength={72}
                                    autoComplete="new-password"
                                    required
                                />

                                <button
                                    type="button"
                                    className="register-password-toggle"
                                    onClick={() =>
                                        setShowConfirmPassword(
                                            !showConfirmPassword
                                        )
                                    }
                                    aria-label={
                                        showConfirmPassword
                                            ? "Hide password"
                                            : "Show password"
                                    }
                                >
                                    {showConfirmPassword
                                        ? <EyeOff size={18} />
                                        : <Eye size={18} />
                                    }
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="register-button"
                            disabled={loading}
                        >
                            {loading
                                ? "Creating Account..."
                                : "Create My Account"}

                            {!loading && <UserRoundPlus size={18} />}
                        </button>

                    </form>

                    <div className="register-divider">
                        <span>ALREADY A MEMBER?</span>
                    </div>

                    <p className="register-login-link">
                        Already have an account?{" "}
                        <Link to="/login">Login here</Link>
                    </p>

                </div>

                <p className="register-copyright">
                    © 2026 SWEETNESS CAKE SHOP. Made with love.
                </p>

            </div>

        </div>
    );
}

export default Register;
