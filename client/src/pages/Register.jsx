import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../services/authService";

function Register() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: ""
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    function handleChange(e) {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    }

    async function handleSubmit(e) {
        e.preventDefault();

        setError("");
        setSuccess("");

        try {
            setLoading(true);

            const data = await registerUser(formData);

            setSuccess(
                data.message || "Registration successful!"
            );

            // Go to login page after successful registration
            setTimeout(() => {
                navigate("/login");
            }, 1000);

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Registration failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="auth-page">

            <form
                className="auth-card"
                onSubmit={handleSubmit}
            >

                <span className="hero-label">
                    JOIN MOVIEHUB
                </span>

                <h1>Create Account</h1>

                <p>
                    Join the community of movie lovers.
                </p>


                {/* Error Message */}
                {error && (
                    <div className="error-box">
                        {error}
                    </div>
                )}


                {/* Success Message */}
                {success && (
                    <div className="success-box">
                        {success}
                    </div>
                )}


                {/* Name */}
                <label htmlFor="name">
                    Full Name
                </label>

                <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />


                {/* Email */}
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
                    required
                />


                {/* Password */}
                <label htmlFor="password">
                    Password
                </label>

                <input
                    type="password"
                    id="password"
                    name="password"
                    placeholder="At least 8 characters"
                    value={formData.password}
                    onChange={handleChange}
                    minLength={8}
                    required
                />


                {/* Submit */}
                <button
                    type="submit"
                    className="primary-button full-button"
                    disabled={loading}
                >
                    {loading
                        ? "Creating Account..."
                        : "Create Account"
                    }
                </button>


                {/* Login */}
                <p className="auth-switch">
                    Already registered?{" "}
                    <Link to="/login">
                        Login
                    </Link>
                </p>

            </form>

        </main>
    );
}

export default Register;